<!DOCTYPE html>
<html lang="en">
<meta charset="UTF-8">
<title>Functions</title>
<style>
body { font: 16px Arial; background: #eef4fa; padding: 18px; }
main { background: white; padding: 18px; border-radius: 10px; }
button { background: #125b8c; color: white; padding: 10px; border: 0; }
pre { white-space: pre-wrap; color: #134c3c; }
</style>
<body>
<main>
  <h2>Online shopping - calculate bill</h2>
  <button id="run">Show result</button>
  <pre id="out" aria-live="polite"></pre>
</main>
<script>
const out = document.querySelector("#out");
function show(text) { out.textContent += text + "\n"; }
document.querySelector("#run").onclick = () => {
  out.textContent = "";
  function total(price, qty) {
    return price * qty;
  }
  show("Bag: Rs. " + total(500, 2));
  show("Shoes: Rs. " + total(800, 1));
};
</script>
</body>
</html>