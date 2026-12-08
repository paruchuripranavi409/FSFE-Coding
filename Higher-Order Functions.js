<!DOCTYPE html>
<html lang="en">
<meta charset="UTF-8">
<title>Higher-Order Functions</title>
<style>
body { font: 16px Arial; background: #eef4fa; padding: 18px; }
main { background: white; padding: 18px; border-radius: 10px; }
button { background: #125b8c; color: white; padding: 10px; border: 0; }
pre { white-space: pre-wrap; color: #134c3c; }
</style>
<body>
<main>
  <h2>Shopping - flexible discount offers</h2>
  <button id="run">Show result</button>
  <pre id="out" aria-live="polite"></pre>
</main>
<script>
const out = document.querySelector("#out");
function show(text) { out.textContent += text + "\n"; }
document.querySelector("#run").onclick = () => {
  out.textContent = "";
  function applyOffer(price, rule) {
    return rule(price);
  }
  const festive = p => p * 0.8;
  const member = p => p - 50;
  show("Festival: Rs. " + applyOffer(500, festive));
  show("Member: Rs. " + applyOffer(500, member));
};
</script>
</body>
</html>