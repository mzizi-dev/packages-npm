import { beforeAll, describe, expect, test } from "vite-plus/test";

import { toBase64Url } from "./base64url.js";
import {
  authkitOrigin,
  AuthkitDomainError,
  createM2MVerifier,
  m2mConfig,
  m2mDenied,
  type M2MConfig,
} from "./m2m.js";
import { problem, problemBody } from "./problem.js";

const ISSUER = "https://env.authkit.app";
const AUD = "client_m2m";
const NOW = 1_800_000_000_000;
const RS256 = { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" } as const;

let keyA: CryptoKeyPair;
let keyB: CryptoKeyPair;
let jwkA: JsonWebKey;
let jwkB: JsonWebKey;

beforeAll(async () => {
  const gen = () =>
    crypto.subtle.generateKey(
      {
        ...RS256,
        modulusLength: 2048,
        publicExponent: new Uint8Array([1, 0, 1]),
      },
      true,
      ["sign", "verify"],
    );
  keyA = await gen();
  keyB = await gen();
  jwkA = await crypto.subtle.exportKey("jwk", keyA.publicKey);
  jwkB = await crypto.subtle.exportKey("jwk", keyB.publicKey);
});

const enc = (v: unknown) =>
  toBase64Url(new TextEncoder().encode(JSON.stringify(v)));

async function sign(
  claims: Record<string, unknown>,
  opts: { kid?: string; alg?: string; key?: CryptoKey } = {},
): Promise<string> {
  const head = enc({
    alg: opts.alg ?? "RS256",
    kid: opts.kid ?? "a",
    typ: "JWT",
  });
  const body = enc(claims);
  const sig = await crypto.subtle.sign(
    RS256,
    opts.key ?? keyA.privateKey,
    new TextEncoder().encode(`${head}.${body}`),
  );
  return `${head}.${body}.${toBase64Url(new Uint8Array(sig))}`;
}

const good = (extra: Record<string, unknown> = {}) => ({
  iss: ISSUER,
  aud: AUD,
  sub: "client_caller",
  exp: NOW / 1000 + 300,
  iat: NOW / 1000,
  ...extra,
});

function jwksFetch(keys: () => Array<JsonWebKey & { kid: string }>) {
  const calls: string[] = [];
  const f = (async (input: RequestInfo | URL) => {
    calls.push(String(input));
    return new Response(JSON.stringify({ keys: keys() }), {
      headers: { "content-type": "application/json" },
    });
  }) as typeof fetch;
  return { f, calls };
}

const cfg: M2MConfig = { issuer: ISSUER, audience: [AUD] };

describe("authkitOrigin", () => {
  test("accepts a bare host or an https origin, and drops the path", () => {
    expect(authkitOrigin("Env.AuthKit.app")).toBe(ISSUER);
    expect(authkitOrigin("https://env.authkit.app/oauth2/")).toBe(ISSUER);
  });
  test("refuses blank, http, other schemes and credentials", () => {
    for (const v of [
      undefined,
      " ",
      "http://env.authkit.app",
      "ftp://x",
      "https://u:p@x.app",
    ]) {
      expect(() => authkitOrigin(v)).toThrow(AuthkitDomainError);
    }
  });
});

describe("m2mConfig", () => {
  test("reads the usual names", () => {
    expect(
      m2mConfig({
        WORKOS_AUTHKIT_DOMAIN: "env.authkit.app",
        WORKOS_M2M_CLIENT_ID: "a, b",
        WORKOS_ALLOWED_ORG_IDS: "org_1",
      }),
    ).toEqual({
      issuer: ISSUER,
      audience: ["a", "b"],
      allowedOrgIds: ["org_1"],
    });
  });
  test("an audience override wins", () => {
    expect(
      m2mConfig(
        { WORKOS_AUTHKIT_DOMAIN: ISSUER, WORKOS_M2M_CLIENT_ID: "a" },
        "z",
      )?.audience,
    ).toEqual(["z"]);
  });
  test("is null when unusable, so the caller answers 503", () => {
    expect(m2mConfig({ WORKOS_M2M_CLIENT_ID: "a" })).toBeNull();
    expect(
      m2mConfig({
        WORKOS_AUTHKIT_DOMAIN: "http://x",
        WORKOS_M2M_CLIENT_ID: "a",
      }),
    ).toBeNull();
    expect(m2mConfig({ WORKOS_AUTHKIT_DOMAIN: ISSUER })).toBeNull();
  });
});

describe("createM2MVerifier", () => {
  test("accepts a good token and returns its claims", async () => {
    const { f, calls } = jwksFetch(() => [{ ...jwkA, kid: "a" }]);
    const v = createM2MVerifier({ fetch: f, now: () => NOW });
    const r = await v.verifyToken(await sign(good({ org_id: "org_1" })), cfg);
    expect(r).toMatchObject({
      ok: true,
      claims: { sub: "client_caller", org_id: "org_1" },
    });
    expect(calls).toEqual([`${ISSUER}/oauth2/jwks`]);
    // Cached: a second token does not refetch.
    await v.verifyToken(await sign(good()), cfg);
    expect(calls).toHaveLength(1);
  });

  test("accepts aud as an array containing an expected id", async () => {
    const { f } = jwksFetch(() => [{ ...jwkA, kid: "a" }]);
    const v = createM2MVerifier({ fetch: f, now: () => NOW });
    const r = await v.verifyToken(
      await sign(good({ aud: ["other", AUD] })),
      cfg,
    );
    expect(r.ok).toBe(true);
  });

  const refusals: Array<[string, () => Promise<string>, string, number?]> = [
    [
      "a forged signature",
      () => sign(good(), { key: keyB.privateKey }),
      "bad signature",
    ],
    [
      "another issuer",
      () => sign(good({ iss: "https://evil.authkit.app" })),
      "wrong issuer",
    ],
    [
      "another audience",
      () => sign(good({ aud: "someone_else" })),
      "wrong audience",
    ],
    [
      "an expired token",
      () => sign(good({ exp: NOW / 1000 - 61 })),
      "token expired",
    ],
    [
      "a token from the future",
      () => sign(good({ nbf: NOW / 1000 + 120 })),
      "token not yet valid",
    ],
    ["no expiry", () => sign(good({ exp: undefined })), "token has no expiry"],
    ["alg none", () => sign(good(), { alg: "none" }), "unsupported algorithm"],
    ["HS256", () => sign(good(), { alg: "HS256" }), "unsupported algorithm"],
    [
      "an unknown key id",
      () => sign(good(), { kid: "zz" }),
      "unknown signing key",
    ],
  ];
  for (const [name, make, error] of refusals) {
    test(`refuses ${name}`, async () => {
      const { f } = jwksFetch(() => [{ ...jwkA, kid: "a" }]);
      const v = createM2MVerifier({ fetch: f, now: () => NOW });
      expect(await v.verifyToken(await make(), cfg)).toEqual({
        ok: false,
        status: 401,
        error,
      });
    });
  }

  test("allows the configured clock leeway", async () => {
    const { f } = jwksFetch(() => [{ ...jwkA, kid: "a" }]);
    const v = createM2MVerifier({ fetch: f, now: () => NOW });
    const r = await v.verifyToken(
      await sign(good({ exp: NOW / 1000 - 30 })),
      cfg,
    );
    expect(r.ok).toBe(true);
  });

  test("refuses malformed tokens without fetching", async () => {
    const { f, calls } = jwksFetch(() => []);
    const v = createM2MVerifier({ fetch: f, now: () => NOW });
    for (const t of ["", "a.b", "a.b.c.d", "!!.@@.##"]) {
      expect((await v.verifyToken(t, cfg)).ok).toBe(false);
    }
    expect(calls).toHaveLength(0);
  });

  test("enforces the org allowlist with 403", async () => {
    const { f } = jwksFetch(() => [{ ...jwkA, kid: "a" }]);
    const v = createM2MVerifier({ fetch: f, now: () => NOW });
    const c = { ...cfg, allowedOrgIds: ["org_1"] };
    expect(
      await v.verifyToken(await sign(good({ org_id: "org_2" })), c),
    ).toEqual({
      ok: false,
      status: 403,
      error: "organization not allowed",
    });
    expect(await v.verifyToken(await sign(good()), c)).toMatchObject({
      status: 403,
    });
    expect(
      (await v.verifyToken(await sign(good({ org_id: "org_1" })), c)).ok,
    ).toBe(true);
  });

  test("picks up a rotated key, but refetches at most once per cooldown", async () => {
    let published = [{ ...jwkA, kid: "a" }];
    const { f, calls } = jwksFetch(() => published);
    let t = NOW;
    const v = createM2MVerifier({
      fetch: f,
      now: () => t,
      refetchCooldownMs: 30_000,
    });
    expect((await v.verifyToken(await sign(good()), cfg)).ok).toBe(true);

    published = [
      { ...jwkA, kid: "a" },
      { ...jwkB, kid: "b" },
    ];
    const rotated = await sign(good(), { kid: "b", key: keyB.privateKey });
    // Inside the cooldown the new kid is unknown, and nothing is fetched.
    expect(await v.verifyToken(rotated, cfg)).toMatchObject({
      error: "unknown signing key",
    });
    expect(calls).toHaveLength(1);
    t += 31_000;
    expect((await v.verifyToken(rotated, cfg)).ok).toBe(true);
    expect(calls).toHaveLength(2);
  });

  test("an unreachable JWKS refuses, never accepts", async () => {
    const f = (async () =>
      new Response("down", { status: 503 })) as typeof fetch;
    const v = createM2MVerifier({ fetch: f, now: () => NOW });
    expect(await v.verifyToken(await sign(good()), cfg)).toEqual({
      ok: false,
      status: 503,
      error: "signing keys unavailable",
    });
  });

  test("a failed fetch is not retried inside the cooldown", async () => {
    let n = 0;
    const f = (async () => {
      n++;
      return new Response("down", { status: 503 });
    }) as typeof fetch;
    let t = NOW;
    const v = createM2MVerifier({
      fetch: f,
      now: () => t,
      refetchCooldownMs: 30_000,
    });
    const token = await sign(good());
    for (let i = 0; i < 5; i++) await v.verifyToken(token, cfg);
    expect(n).toBe(1);
    t += 31_000;
    await v.verifyToken(token, cfg);
    expect(n).toBe(2);
  });

  test("keeps cached keys through a failed refresh, up to maxStale", async () => {
    let up = true;
    const f = (async () =>
      up
        ? new Response(JSON.stringify({ keys: [{ ...jwkA, kid: "a" }] }))
        : new Response("down", { status: 503 })) as typeof fetch;
    let t = NOW;
    const v = createM2MVerifier({
      fetch: f,
      now: () => t,
      jwksTtlMs: 60_000,
      maxStaleMs: 3_600_000,
    });
    const at = () => sign(good({ exp: t / 1000 + 300, iat: t / 1000 }));
    expect((await v.verifyToken(await at(), cfg)).ok).toBe(true);
    up = false;
    t += 120_000; // past the TTL, refresh fails, cached set still serves
    expect((await v.verifyToken(await at(), cfg)).ok).toBe(true);
    t += 3_600_000; // past maxStale
    expect(await v.verifyToken(await at(), cfg)).toMatchObject({
      status: 503,
    });
  });

  test("refuses a token with a crit header", async () => {
    const { f } = jwksFetch(() => [{ ...jwkA, kid: "a" }]);
    const v = createM2MVerifier({ fetch: f, now: () => NOW });
    const head = enc({ alg: "RS256", kid: "a", crit: ["exp"], exp: 1 });
    const body = enc(good());
    const sig = await crypto.subtle.sign(
      RS256,
      keyA.privateKey,
      new TextEncoder().encode(`${head}.${body}`),
    );
    const r = await v.verifyToken(
      `${head}.${body}.${toBase64Url(new Uint8Array(sig))}`,
      cfg,
    );
    expect(r).toMatchObject({ ok: false, status: 401 });
  });

  test("verifyRequest reads the bearer header", async () => {
    const { f } = jwksFetch(() => [{ ...jwkA, kid: "a" }]);
    const v = createM2MVerifier({ fetch: f, now: () => NOW });
    const token = await sign(good());
    const ok = await v.verifyRequest(
      new Request("https://x/", {
        headers: { authorization: `bearer ${token}` },
      }),
      cfg,
    );
    expect(ok.ok).toBe(true);
    expect(await v.verifyRequest(new Request("https://x/"), cfg)).toEqual({
      ok: false,
      status: 401,
      error: "missing bearer token",
    });
  });
});

describe("problem", () => {
  test("is RFC 9457 JSON with the problem content type", async () => {
    const r = problem(422, "Out of scope", "Kweli covers Africa only", {
      extensions: { field: "lat", status: 200, title: "x" },
      headers: { "Retry-After": "5" },
    });
    expect(r.status).toBe(422);
    expect(r.headers.get("content-type")).toBe("application/problem+json");
    expect(r.headers.get("retry-after")).toBe("5");
    expect(await r.json()).toEqual({
      type: "about:blank",
      title: "Out of scope",
      status: 422,
      detail: "Kweli covers Africa only",
      field: "lat",
    });
  });
  test("refuses a non-error status", () => {
    expect(() => problemBody(200, "ok")).toThrow(RangeError);
    expect(() => problemBody(600, "x")).toThrow(RangeError);
  });
  test("m2mDenied carries a bearer challenge", async () => {
    const r = m2mDenied({ status: 401, error: "token expired" });
    expect(r.status).toBe(401);
    expect(r.headers.get("www-authenticate")).toBe(
      'Bearer error="invalid_token"',
    );
    expect(await r.json()).toMatchObject({
      title: "Unauthorized",
      detail: "token expired",
    });
    expect(
      m2mDenied({ status: 403, error: "x" }).headers.get("www-authenticate"),
    ).toContain("insufficient_scope");
  });
  test("m2mDenied 503 retries, with no bearer challenge", async () => {
    const r = m2mDenied({ status: 503, error: "signing keys unavailable" });
    expect(r.status).toBe(503);
    expect(r.headers.get("www-authenticate")).toBeNull();
    expect(r.headers.get("retry-after")).toBe("30");
    expect(await r.json()).toMatchObject({ title: "Service Unavailable" });
  });
  test("a __proto__ extension is data, not a prototype", () => {
    const body = problemBody(400, "x", undefined, {
      extensions: JSON.parse('{"__proto__": {"polluted": true}}'),
    }) as Record<string, unknown>;
    expect(Object.getPrototypeOf(body)).toBe(Object.prototype);
    expect((body as { polluted?: unknown }).polluted).toBeUndefined();
    expect(Object.hasOwn(body, "__proto__")).toBe(true);
  });
});
