# Dough calculator

A dough calculator for bread, pizza and pancakes. It runs in the browser, can be installed on a phone, and works offline. Recipes stay on each person's own device.

## Files

- `index.html`: the app
- `recipes.js`: the recipes new visitors start with
- `store.js`: saves recipes on the device
- `sw.js`: makes the app work offline and picks up updates
- `manifest.webmanifest`, `icons/`: name and icon when installed
- `fonts/`: Figtree, under the SIL Open Font License

## Publishing an update

    git add -A
    git commit -m "Describe the change"
    git push

GitHub Pages publishes it within a few minutes. People get it the next time they open the app while online, and keep their own recipes.
