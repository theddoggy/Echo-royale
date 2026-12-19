# Echo Royale

This repository hosts the Echo Royale browser game as an installable Progressive Web App.

## Publishing

GitHub Actions deploys the repository to GitHub Pages whenever a commit is pushed to `main`. In **Settings → Pages**, set the build and deployment source to **GitHub Actions**.

## Updating the game

Edit `index.html` and commit the change. Also increment the `VERSION` constant in `sw.js` for each release so installed devices can detect and cache the new version. The in-game service-worker update prompt handles available updates.

## Android

Once GitHub Pages is live, open the HTTPS site in Chrome on Android and choose **Install app**. To create a distributable Android TWA/APK, use PWABuilder with the live Pages URL and complete its Android signing and Digital Asset Links steps. Web game updates can then arrive from the hosted site; changes to the native Android wrapper require a new APK.
