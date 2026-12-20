# Our 2027

A shared resolutions notebook for a small group of friends. Everyone signs in with Google, and only people on the friends list can get in.

**What's in it**
- **A page for each friend**, plus an "All of us" page. Goals can be a tick, a number (kg, days, ₹) or a list of steps, with an optional deadline month.
- **Scoreboard:** each name circled in pen, with the circle filling in as she makes progress.
- **Cheers, comments and photos on every goal.** Finishing a goal offers to post a proof photo.
- **Photo wall** with every photo from the year.
- **Recap:** pick any friend and any month, or the whole year. It shows what she finished, steps done, progress updates, brave tries, photos, a monthly check-in with a mood, and a dot for every active day of 2027.
- **Brave tries counter**: log every time you try something new or scary, with undo.
- **Friends page for admins:** add a friend, edit her name or pen colour, remove her (her history is kept), bring her back or delete her for good. You can also load the original notebook goals and download a backup.
- **A gentle nudge** if you haven't updated anything in two weeks.

To try it without setting anything up, open `index.html?demo` on any web server. Nothing in the demo is saved.

---

## Setup (about 20 minutes, all free)

### 1. Create the database (Firebase)
1. Go to **console.firebase.google.com** and click **Create a project**. Call it something like `our-2027`. Google Analytics isn't needed.
2. On the project home, click the **Web** icon (`</>`) to add a web app. Give it any nickname. You don't need Firebase Hosting.
3. Firebase shows a block of settings starting with `const firebaseConfig = {`. Keep this tab open.

### 2. Connect the app to it
1. Open `firebase-config.js` in a text editor.
2. Replace each `PASTE_HERE` value with the matching value from step 1.3.
3. Set `OWNER_EMAIL` to your Gmail address, the one you'll sign in with. You'll be the first admin.

### 3. Turn on Google sign-in
In Firebase: **Build → Authentication → Get started → Sign-in method → Google → Enable**. Choose your support email and save.

### 4. Create the database and lock it
1. **Build → Firestore Database → Create database.** Pick a location near you (for India, `asia-south1 (Mumbai)`) and start in **production mode**.
2. Open the **Rules** tab and delete what's there.
3. Paste in the whole of `firestore.rules`.
4. Replace `your.name@gmail.com` with your Gmail address, the same one as `OWNER_EMAIL`.
5. Click **Publish**.

These rules are what keep the notebook private. Without them, anyone could read your data.

### 5. Put the site on GitHub Pages
1. On GitHub, create a new repository, for example `our2027`. On a free GitHub account, Pages needs the repository to be **public**. That's fine: the code has nothing secret in it, and your data stays locked in Firebase.
2. Click **Add file → Upload files** and drag in every file from this folder. Commit.
3. Go to **Settings → Pages → Build and deployment**, choose **Deploy from a branch** with branch `main` and folder `/ (root)`, then save.
4. After a minute or two, your site is live at `https://YOUR-USERNAME.github.io/our2027/`.

### 6. Let Google sign-in work on that address
In Firebase: **Authentication → Settings → Authorized domains → Add domain**, and add `YOUR-USERNAME.github.io`.

### 7. First visit
1. Open your site and sign in with your Gmail. You're set up as admin automatically.
2. Go to **Friends → Add a friend** and add Purva and Shambhavi with the Google emails they'll sign in with. Spell their names exactly "Purva" and "Shambhavi".
3. Click **Load our notebook goals** to bring in the original list.
4. Send them the link.

---

## Day to day
- **Adding someone later:** Friends → Add a friend. She can sign in straight away. No code changes are needed.
- **Removing someone:** Friends → Remove. She's locked out right away, and her goals and photos are kept.
- **Changing the design:** edit the files (or ask Claude to) and upload them to the same repository. The site updates in a minute or two, and your goals, photos and history aren't touched, because they live in Firebase.
- **Backups:** Friends → Download a backup every few months.

## Good to know
- **Photos** are shrunk on your phone before upload (to roughly 1400 px), so the free Firebase plan holds thousands of them.
- If a photo from an iPhone won't load on a computer, upload it from the phone instead, or use a screenshot.
- **Sign-in opens a Google pop-up.** If the link was opened inside Instagram or WhatsApp and sign-in fails, open it in Safari or Chrome instead.
- **Files:** `index.html` and `styles.css` are the layout and look. `app.js` holds everything the app does. `data.js` connects to Firebase. `firestore.rules` is who can do what.
