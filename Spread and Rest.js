<!DOCTYPE html>
<html lang="en">
<meta charset="UTF-8">
<title>Spread and Rest</title>
<style>
body { font: 16px Arial; background: #eef4fa; padding: 18px; }
main { background: white; padding: 18px; border-radius: 10px; }
button { background: #125b8c; color: white; padding: 10px; border: 0; }
pre { white-space: pre-wrap; color: #134c3c; }
</style>
<body>
<main>
  <h2>Shopping - add products and total</h2>
  <button id="run">Show result</button>
  <pre id="out" aria-live="polite"></pre>
</main>
<script>
const out = document.querySelector("#out");
function show(text) { out.textContent += text + "\n"; }
document.querySelector("#run").onclick = () => {
  out.textContent = "";
  const cart = ["Bag", "Shoes"];
  const updated = [...cart, "Watch"]; // spread
  function total(...prices) { // rest
    return prices.reduce((sum, p) => sum + p, 0);
  }
  show(updated.join(", "));
  show("Total: Rs. " + total(500, 800, 700));
};
</script>
</body>
</html>