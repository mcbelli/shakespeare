# Wine, Cheese and Shakespeare

A planner for a group Shakespeare table read: vote on a play, cast the parts, pick wine and cheese, find a night, and follow the script together on the night.

## Setup (about 20 minutes, all free)

### 1. Put the files on GitHub Pages

Copy this whole folder into your `mcbelli.github.io` repository as a folder named `shakespeare`, then commit and push. The page will be at:

https://mcbelli.github.io/shakespeare/

At this point scripts and browsing work. Shared voting comes on after step 2.

### 2. Create the shared database (Firebase, free Spark plan)

1. Go to https://console.firebase.google.com and click **Create a project**. Any name works, for example `shakespeare-night`. You can turn Google Analytics off.
2. **Turn on anonymous sign-in.** Go to Build > Authentication > Get started > Sign-in method, then enable **Anonymous**. Friends never see a sign-in screen. This just gives each browser an ID.
3. **Create the database.** Go to Build > Firestore Database > Create database, choose a location near you (for example `us-east1`), and start in **production mode**.
4. **Paste the security rules.** In Firestore, open the **Rules** tab, replace everything with the contents of `firestore.rules` from this folder, and click **Publish**.
5. **Set your organizer code.** In Firestore, open the **Data** tab and click **Start collection**:
   - Collection ID: `meta`
   - Document ID: `secret`
   - Field: `code`, type string, value: a code only you know, for example `falstaff-2027`
6. **Register the web app.** Go to Project settings (gear icon) > General > Your apps > the `</>` web icon. Give it a nickname and skip Firebase Hosting. Firebase shows a `firebaseConfig = { ... }` block. Copy the `{ ... }` part.
7. **Paste the config.** Open `firebase-config.js` in this folder and replace `null` with what you copied, so it reads:

   ```js
   window.FIREBASE_CONFIG = { apiKey: "...", authDomain: "...", projectId: "...", storageBucket: "...", messagingSenderId: "...", appId: "..." };
   ```

   Commit and push again. These keys are meant to be public. The security rules are what protect the data.

### 3. Start the group

1. Open the page, add your name on the **Company** tab, and enter your organizer code in the "Organizer code" box. That unlocks locking the play, casting, setting the date window and picking the night. Enter the code again on each device you organize from.
2. On the **When** tab, set the date window (for example January 1 to 31, 5pm to 11pm).
3. Send friends the page link. They add a name, and no account is needed.

## Good to know

- **Each person's answers live in their browser's ID.** To use another device, they tap **Copy my link** on the Company tab and open that link on the other device.
- **Duplicates:** if someone joins twice, the organizer can remove the extra entry on the Company tab.
- **Who can change what:** anyone with the page link can vote and mark dates, which is fine for a group of friends. Only organizer devices can change the shared plan.
- **Free limits:** the Spark plan allows 20,000 database writes a day. A reading night for a dozen people uses a few hundred.
- **Business use:** GitHub Pages isn't meant for commercial sites. If this becomes a paid service, move the same files to Firebase Hosting or Netlify.

## Files

- `index.html`: the whole app
- `firebase-config.js`: your Firebase connection (null means not connected)
- `firestore.rules`: database security rules to paste into Firebase
- `plays/`: the 37 plays, from the public-domain Moby text published at shakespeare.mit.edu
