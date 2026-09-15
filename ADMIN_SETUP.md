# Admin Console Setup

The admin console lives at `/admin` and is restricted to a Firestore-based
allowlist — there's no separate "role" checkbox anywhere; access is entirely
determined by whether your signed-in email has a matching document in the
`admins` collection.

## 1. Deploy Firestore rules + indexes

The app uses Firestore for bookings, volunteer applications, anonymous
carbon-calculator attempts, safaris, guides, admin-added projects, and
per-user preferences. One-time setup in the [Firebase
console](https://console.firebase.google.com/):

1. Firestore Database → **Create database** (production mode) if you haven't already.
2. Deploy the rules and composite indexes in [firestore.rules](firestore.rules) / [firestore.indexes.json](firestore.indexes.json):
   ```bash
   npm run deploy:firestore
   ```
   (This runs `firebase-tools deploy --only firestore`; make sure `.firebaserc` points at the right project first, e.g. `npx firebase-tools use --add`.) The indexes back the "My Bookings" / "My Carbon Score" queries on the profile page — until they're deployed, those two lists will fail to load (logged to the console, not a hard crash).

## 2. Add yourself as an admin

There is deliberately **no in-app way** to grant admin access (that would be
a hole an attacker could walk through). Add it by hand:

1. Firebase console → Firestore Database → **Start collection** → collection ID `admins`.
2. Document ID: your exact sign-in email (e.g. `phinah.mahoro10@gmail.com`, all lowercase — Firebase Auth normalizes emails to lowercase).
3. Add any field to the document, e.g. `role: "admin"` — its value isn't checked, only that the document exists.
4. Save. Sign in on the site with that account (email/password or Google) and open `/admin`, or click the **Admin** button that now appears in the header.

To revoke access later, delete that document.

## 3. Add your safaris

Safaris used to be hardcoded in `GetInvolvedPage.tsx`; they now come entirely
from Firestore via `/admin/safaris`, so **the public "Book Safaris" tab
starts empty** until you add some there. The three that used to ship by
default (Congo-Nile Ridge Cycling Tour, Volcanoes Bird Walk, Karongi
Shade-Coffee Homestead Stay) aren't auto-migrated — re-add whichever of them
you still want, plus a guide via `/admin/guides` first if you want one
attached.

## How it's secured

- `firestore.rules` lets a signed-in user read *only the admin document whose
  ID matches their own email* — nobody can list the `admins` collection or
  read someone else's status, and nobody can create/update/delete an admin
  doc from the client at all.
- `bookings` and `scoreAttempts` accept public `create`s (so the site's forms
  keep working for anonymous visitors) but `read` is limited to admins and,
  for a doc carrying their own `userId`, the traveler who created it; `update`
  and `delete` stay admin-only.
- `scoreAttempts` writes are rejected outright by the rules if they ever
  contain a `name` or `email` field — the calculator only ever logs flight
  scale, sitting class, passenger count, CO2, trees needed, and (only when
  the visitor is signed in) their own uid, so they can see their own history.
- `safaris` and `projects` are publicly readable (they're content shown on
  the live site) but only admins can write them.
- `guides` holds **names only** and is publicly readable, because the booking
  form lets travelers pick their preferred guide. Phone and email live in a
  separate `guideContacts` collection under the same document id, which is
  admin-only — so a public read can never surface a guide's contact details.
- `users/{uid}` (display-name lives in Firebase Auth; this doc only holds
  notification prefs) is readable/writable only by that same uid — not even
  an admin can see another user's preferences.

## What the admin console shows

- **Dashboard** (`/admin`) — totals and a live breakdown for bookings, volunteer applications, and calculator activity, plus the estimated-trees rollup.
- **Bookings** (`/admin/bookings`) — every tour reservation request with a status control (pending / confirmed / declined).
- **Volunteers** (`/admin/volunteers`) — every volunteer application with the same status control.
- **Score Insights** (`/admin/scores`) — the anonymous calculator data: totals, flight-scale and sitting-class breakdowns, a CO2 range distribution, and the **"Trees Needed to Offset All Attempts"** panel, which sums `treesNeeded` across every logged attempt (broken down by flight scale) as the running estimate of tree-planting demand.
- **Projects** (`/admin/projects`) — add/edit/remove projects layered onto a Focus Area's public "Active Projects" list; creating one is what triggers the "new project" notification on signed-in visitors' profiles.
- **Safaris** (`/admin/safaris`) — add/edit (name, description, cost)/remove the tours travelers can book, and optionally assign a lead guide to each.
- **Guides** (`/admin/guides`) — add/edit/remove guides (name, phone, email) to assign to safaris. Names are public so travelers can choose a preferred guide when booking; contacts stay admin-only in `guideContacts`.

## What signed-in visitors see on `/profile`

- Their name (editable) and email (read-only, tied to their sign-in method).
- Their own tour bookings and calculator score history — matched by their
  uid, never exposed to other visitors.
- New-project alerts: a toggle (on by default) and a live list of projects
  added since they last checked, with a "mark all as read" action.
