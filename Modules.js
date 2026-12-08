<!DOCTYPE html>
<html lang="en">
<meta charset="UTF-8">
<title>Modules</title>
<style>
body { font: 16px Arial; background: #eef4fa; padding: 18px; }
main { background: white; padding: 18px; border-radius: 10px; }
button { background: #125b8c; color: white; padding: 10px; border: 0; }
pre { white-space: pre-wrap; color: #134c3c; }
</style>
<body>
<main>
  <h2>Shopping - reusable billing function</h2>
  <button id="run">Show result</button>
  <pre id="out" aria-live="polite"></pre>
</main>
<script type="module">
import { total } from "./bill.js";
const out = document.querySelector("#out");
function show(text) { out.textContent += text + "\n"; }
document.querySelector("#run").onclick = () => {
  out.textContent = "";
  show("Total: Rs. " + total(500, 2));
};
</script>
</body>
</html>
// bill.js
export function total(price, qty) { return price * qty; }