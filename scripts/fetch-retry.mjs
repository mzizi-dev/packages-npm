/**
 * fetch(), tried again when the server is briefly not there: a network error
 * or a 5xx (raw.githubusercontent.com answers 503 now and then, and a CI check
 * that compares files must not fail on that). A 4xx is an answer and comes
 * back at once; after the last try, about a minute on, the caller sees what the
 * server said.
 */
export async function fetchRetry(url, init, { tries = 7, wait = 1000 } = {}) {
  for (let attempt = 1; ; attempt++) {
    try {
      const res = await fetch(url, init);
      if (res.status < 500 || attempt === tries) return res;
      await res.body?.cancel();
    } catch (error) {
      if (attempt === tries) throw error;
    }
    await new Promise((done) => setTimeout(done, wait * 2 ** (attempt - 1)));
  }
}
