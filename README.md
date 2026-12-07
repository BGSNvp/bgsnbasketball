# BGSN Basketball Scoreboard

OBS overlay + controller for BGSN basketball. Completely separate from the football scoreboard.

## Pages
- **Controller:** `index.html`
- **OBS overlay (1920×1080 browser source):** `bgsn-bb-overlay.html`

All game data lives in one Firestore document, `basketball/live`, in the basketball Firebase project (`firebase-config.js`).

## Sign-in (who can change the game)
The controller (`index.html`) and Clock Cam (`bb-clockcam.html`) ask for an email and password once per phone (`bb-auth.js`). The overlay never signs in, because it only reads.

The real lock is `firestore.rules`: anyone can read, but only a signed-in phone can save to `basketball/live` or send Clock Cam video offers. The overlay can still answer the Clock Cam and report its status.

Setup, in the Firebase console for project `bgsnbasketball`:
1. **Authentication → Get started → Email/Password → Enable → Save.**
2. **Authentication → Users → Add user**: your email and a password.
3. **Authentication → Settings → User actions**: uncheck **Enable create (sign-up)** and save, so nobody else can make their own account.
4. Sign in on every controller and Clock Cam phone.
5. **Firestore Database → Rules**: copy the old rules somewhere safe (to undo), paste `firestore.rules`, then **Publish**.
