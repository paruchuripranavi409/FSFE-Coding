<!DOCTYPE html>
<html lang="en">
<meta charset="UTF-8">
<title>Destructuring</title>
<style>
body { font: 16px Arial; background: #eef4fa; padding: 18px; }
main { background: white; padding: 18px; border-radius: 10px; }
button { background: #125b8c; color: white; padding: 10px; border: 0; }
pre { white-space: pre-wrap; color: #134c3c; }
</style>
<body>
<main>
  <h2>Shopping - order details</h2>
  <button id="run">Show result</button>
  <pre id="out" aria-live="polite"></pre>
</main>
<script>
const out = document.querySelector("#out");
function show(text) { out.textContent += text + "\n"; }
document.querySelector("#run").onclick = () => {
  out.textContent = "";
  const order = { name: "Shoes", price: 800 };
  const { name, price } = order;
  const [city, pin] = ["Hyderabad", "500001"];
  show(name + " : Rs. " + price);
  show("Deliver to: " + city + " " + pin);
};
</script>
</body>
</html>