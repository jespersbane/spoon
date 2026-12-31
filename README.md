# Kitchen Stock

An inventory app for kitchens. It installs from the browser, works offline, and needs no server.

## Put it on GitHub Pages

1. Create a new public repository on GitHub. (Pages on a private repository needs a paid plan.)
2. Choose **Add file > Upload files** and add every file from this folder. Commit. All the files must sit together at the top level of the repository, not inside a folder.
3. Open **Settings > Pages**. Under **Build and deployment**, set Source to **Deploy from a branch**, Branch to **main** and folder to **/ (root)**. Save.
4. After a minute or two the app is live at `https://YOUR-NAME.github.io/YOUR-REPO/`.

## Install it

- **Android, Windows, Mac (Chrome or Edge):** press **Install app** at the top of the page, or open the Chrome menu and choose **Add to Home screen > Install**. If it won't install, the **Setup** tab names any missing file. Incognito tabs can't install apps.
- **iPhone, iPad:** open the page in Safari, tap Share, then **Add to Home Screen**. Do this before entering stock, because the installed app keeps its own data.

## Where the data lives

Stock is saved in the browser on each device. It is not uploaded, and it is not shared between devices.
Export a CSV regularly as a backup, and import it on another device to merge the two.

## Rules for portion size

| Portion size | What happens |
| --- | --- |
| Blank, state does not need one | Ignored |
| Blank, state needs one | Saved as 0 and flagged |
| Negative (or a negative quantity or yield) | Marked pending and left out of portion counts |

Semi-finished and Cooked need a portion size to begin with. Change this per state in **Setup**.

## Yield

- **% usable:** 6 kg at 85% with 180 g portions gives 28 portions.
- **Amount per unit:** 3 batches at 4.5 kg per batch with 200 g portions gives 67 portions.

## Updating

Upload changed files over the old ones. The new version appears the second time the app is opened.
