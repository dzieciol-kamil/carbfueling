// Loops over whatever data-<code>-target attributes renderPage.mjs put on this script tag,
// instead of one hardcoded `else if` per language — a new language needs no edit here, only
// a new dataset entry from renderPage.mjs's langRedirectTargets (itself derived from LANGS).
// A plain data-target is the fallback for a language with no entry of its own (the short
// distance pages, /100km/); either way the query and fragment travel with the visitor, so a
// tracked link keeps its UTM parameters.
var lang = navigator.language.toLowerCase();
var dataset = document.currentScript.dataset;
var rest = location.search + location.hash;
var go = dataset.target;
for (var key in dataset) {
  var match = /^(.+)Target$/.exec(key);
  if (match && lang.startsWith(match[1])) {
    go = dataset[key];
    break;
  }
}
if (go) location.replace(go + rest);
