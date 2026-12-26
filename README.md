# Dough calculator

A dough calculator for bread, pizza and pancakes. It runs in the browser, can be installed on a phone, and works offline. Recipes stay on each person's own device, unless they sign in to sync them.

## Files

- `index.html`: the app
- `recipes.js`: the recipes new visitors start with
- `library.js`: ready-made recipes for the Search page
- `texts.js`: what the library recipes say about themselves
- `learn.js`: the texts and drawings of the Learn page
- `moves.js`: its moving drawings
- `language.js`: puts the text of `de.js`, `es.js`, `fr.js` or `it.js` over the English one. To correct a word, change it in that file
- `icons.js`: the recipe icons, and the words that pick them
- `store.js`: saves recipes on the device
- `account.js`: the optional account that syncs recipes between devices, with `firebase-config.js` (which project), `firestore.rules` (who may read what) and `vendor/firebase.js` (Google's library, only loaded for people who sign in)
- `sw.js`: makes the app work offline and picks up updates
- `manifest.webmanifest`, `icons/`: name and icon when installed
- `fonts/`: Figtree and Source Serif, both under the SIL Open Font License

## Publishing an update

    git add -A
    git commit -m "Describe the change"
    git push

GitHub Pages publishes it within a few minutes. People get it the next time they open the app while online, and keep their own recipes.
