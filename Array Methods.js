<!DOCTYPE html>
<html lang="en">
<meta charset="UTF-8">
<title>Array Methods</title>
<style>
body { font: 16px Arial; background: #eef4fa; padding: 18px; }
main { background: white; padding: 18px; border-radius: 10px; }
button { background: #125b8c; color: white; padding: 10px; border: 0; }
pre { white-space: pre-wrap; color: #134c3c; }
</style>
<body>
<main>
  <h2>Shopping - search and filter products</h2>
  <button id="run">Show result</button>
  <pre id="out" aria-live="polite"></pre>
</main>
<script>
const out = document.querySelector("#out");
function show(text) { out.textContent += text + "\n"; }
document.querySelector("#run").onclick = () => {
  out.textContent = "";
  const prices = [200, 500, 800];
  show("Discount: " + prices.map(p => p * 0.9));
  show("Under 600: " + prices.filter(p => p < 600));
  show("Total: " + prices.reduce((s, p) => s+p, 0));
  show("Find: " + prices.find(p => p > 400));
  show("Any > 700: " + prices.some(p => p > 700));
  show("All > 0: " + prices.every(p => p > 0));
  prices.forEach(p => show("Price: " + p));
};
</script>
</body>
</html>