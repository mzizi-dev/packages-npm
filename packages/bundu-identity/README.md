# @bundu/identity

A person's own **Profile** and **Settings** pages for React apps in the Bundu Ecosystem, built
from the Identity node (N13) of the [Mzizi](https://mzizi.dev) design system.

> A person is the same person in every app, and what others see is theirs to choose.

Every app that uses it gets the same pages. Only the app's colour, its mark and its own tab differ.
It holds **no sign-in and stores nothing**: your app passes a person's details in, and is told what
they changed.

```sh
pnpm add @bundu/identity
```

## Set up the styles

The package needs React 19 and Tailwind CSS 4 (its text fields use Tailwind classes). In your
global stylesheet:

```css
@import "tailwindcss";
@import "@bundu/ui/styles/theme.css";
@import "@bundu/ui/styles/globals.css";
@import "@bundu/identity/styles/with-bundu-ui.css";
@import "@bundu/identity/styles/mzizi-profile.css";

/* The path from this file to node_modules. */
@source "../node_modules/@bundu/identity/dist";
```

An app that does not use `@bundu/ui` replaces its two lines and `with-bundu-ui.css` with `tokens.css`, `floor.css` and
`mzizi-theme.css` from `@bundu/identity/styles/`, and gives Tailwind the colours and the
`h-field` height that the text field names. The top of `mzizi-profile.css` lists the tokens it reads.

## A Profile page

```tsx
"use client";

import { useState } from "react";
import {
  ActivityPicker,
  InterestPicker,
  MziziProfileCard,
  MziziProfileTabs,
} from "@bundu/identity";

export function ProfilePage({ person, interests, saveName, saveChoice }) {
  const [tab, setTab] = useState("interests");
  return (
    <>
      <MziziProfileCard
        name={person?.name}
        email={person?.email}
        signIn={person ? undefined : { href: "/sign-in" }}
        switchHref="/settings"
        onNameSave={saveName}
        nameSavedText="Saved. Every Bundu app shows this name."
      />
      <MziziProfileTabs
        tabs={[
          { id: "interests", label: "Interests" },
          { id: "activities", label: "Activities" },
        ]}
        activeTab={tab}
        onTabChange={setTab}
      >
        {tab === "interests" ? (
          <InterestPicker
            interests={interests}
            selected={person?.interests}
            onToggle={saveChoice}
          />
        ) : (
          <ActivityPicker
            groups={interests}
            interests={person?.interests}
            selected={person?.activities}
            onToggle={saveChoice}
            onAddInterest={() => setTab("interests")}
          />
        )}
      </MziziProfileTabs>
    </>
  );
}
```

Settings is the same card with `view="settings"` and the same tabs, holding `ThemeChoice`,
`DeviceList`, `OrganizationList` and `AppList`.

| Part                                            | What it is for                                                |
| ----------------------------------------------- | ------------------------------------------------------------- |
| `MziziProfileCard`                              | Photo, name, one line about the person; or "Sign in"          |
| `MziziProfileTabs`                              | Up to four tabs, and a section opened from a row              |
| `InterestPicker`, `ActivityPicker`              | One shared list of choices, always on a tab, never in a popup |
| `ThemeChoice`                                   | Device, light or dark                                         |
| `DeviceList`, `OrganizationList`, `AddressForm` | Where someone is signed in, who they belong to, their places  |
| `AppList`                                       | The other apps they can move to                               |
| `WelcomeStep`                                   | Asking for a name and a photo the first time                  |

A handler that saves may return a promise. The part says "Saved" when it resolves, and says that the
change was not saved when it rejects. Parts that show something fetched take `loading`, `failed`
and `onRetry`.

## The rules, on a server

`@bundu/identity/rules` has no React in it, so an API can give the same answer as the screens:

```ts
import {
  canSeeProfile,
  isChild,
  personName,
  profileVisibility,
} from "@bundu/identity/rules";

const visibility = profileVisibility(person.visibility, {
  // Not knowing someone's age counts as a child here. That is your app's decision.
  child: isChild(person.birthdate, new Date()) ?? true,
  whenUnset: "private",
});
canSeeProfile(visibility, "anyone"); // false
personName(person); // the one name every app shows
```

## Where it comes from

Everything in `src/registry/` and `styles/` is written by `pnpm registry:sync` from
[`mzizi-dev/mzizi-registry`](https://github.com/mzizi-dev/mzizi-registry). Change it there.

MIT, by Nyuchi Africa (Pvt) Ltd.
