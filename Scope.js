<!DOCTYPE html>
<html lang="en">
<meta charset="UTF-8">
<title>Scope</title>
<style>
body { font: 16px Arial; background: #eef4fa; padding: 18px; }
main { background: white; padding: 18px; border-radius: 10px; }
button { background: #125b8c; color: white; padding: 10px; border: 0; }
pre { white-space: pre-wrap; color: #134c3c; }
</style>
<body>
<main>
  <h2>Shopping - delivery charge</h2>
  <button id="run">Show result</button>
  <pre id="out" aria-live="polite"></pre>
</main>
<script>
const out = document.querySelector("#out");
function show(text) { out.textContent += text + "\n"; }
document.querySelector("#run").onclick = () => {
  out.textContent = "";
  const price = 500; // outer scope
  function checkout() {
    let total = price; // function scope
    if (price < 1000) {
      let delivery = 50; // block scope
      total += delivery;
    }
    return total;
  }
  show("Price: Rs. " + price);
  show("Pay: Rs. " + checkout());
};
</script>
</body>
</html>