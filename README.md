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

## Taking stock

Press **Take stock**, search for an item, tap it and enter an amount. **Add to stock** adds to what is there; **Set as total** replaces it. You then go straight back to search. **Undo** reverses the latest entry, and can be pressed again for the one before.

## Rules for portion size

| Portion size | What happens |
| --- | --- |
| Blank, item not tagged | Ignored |
| Blank, item tagged "needs a portion size" | Saved as 0 and flagged |
| Negative (or a negative quantity or yield) | Marked pending and left out of portion counts |

Tag items one by one, from the stock list or the item's form. Changing an item's state does not change its tag.

To tag many items at once, press **Select items** in the stock list, tick them, then **Needs portion size**.

## Merging two entries

Press **Select items**, tick two entries (you can search between ticks), then **Merge two**. Choose which entry to keep, and whether to add the stock together or use one of the two amounts. **Undo** appears for a few seconds afterwards.

## Yield

- **% usable:** 6 kg at 85% with 180 g portions gives 28 portions.
- **Amount per unit:** 3 batches at 4.5 kg per batch with 200 g portions gives 67 portions.

## Updating

Upload changed files over the old ones. The new version appears the second time the app is opened.
