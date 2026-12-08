<!DOCTYPE html>
<html lang="en">
<meta charset="UTF-8">
<title>Variables</title>
<style>
body { font: 16px Arial; background: #eef4fa; padding: 18px; }
main { background: white; padding: 18px; border-radius: 10px; }
button { background: #125b8c; color: white; padding: 10px; border: 0; }
pre { white-space: pre-wrap; color: #134c3c; }
</style>
<body>
<main>
  <h2>Shopping cart - update quantity</h2>
  <button id="run">Show result</button>
  <pre id="out" aria-live="polite"></pre>
</main>
<script>
const out = document.querySelector("#out");
function show(text) { out.textContent += text + "\n"; }
document.querySelector("#run").onclick = () => {
  out.textContent = "";
  var product = "Bag";
  let quantity = 1;
  const price = 500;
  quantity = quantity + 1;
  show(product + " quantity: " + quantity);
  show("Total: Rs. " + quantity * price);
};
</script>
</body>
</html>