<!DOCTYPE html>
<html lang="en">
<meta charset="UTF-8">
<title>Closures</title>
<style>
body { font: 16px Arial; background: #eef4fa; padding: 18px; }
main { background: white; padding: 18px; border-radius: 10px; }
button { background: #125b8c; color: white; padding: 10px; border: 0; }
pre { white-space: pre-wrap; color: #134c3c; }
</style>
<body>
<main>
  <h2>Messaging - unread message counter</h2>
  <button id="run">Receive message</button>
  <pre id="out" aria-live="polite"></pre>
</main>
<script>
const out = document.querySelector("#out");
function show(text) { out.textContent += text + "\n"; }
function createCounter() {
  let count = 0;
  return function () { return ++count; };
}
const unread = createCounter();
document.querySelector("#run").onclick = () => {
  show("Unread messages: " + unread());
};
</script>
</body>
</html>