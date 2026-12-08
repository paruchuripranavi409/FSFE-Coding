<!DOCTYPE html>
<html lang="en">
<meta charset="UTF-8">
<title>Java Comparison</title>
<style>
body { font: 16px Arial; background: #eef4fa; padding: 18px; }
main { background: white; padding: 18px; border-radius: 10px; }
button { background: #125b8c; color: white; padding: 10px; border: 0; }
pre { white-space: pre-wrap; color: #134c3c; }
</style>
<body>
<main>
  <h2>Shopping - price data types</h2>
  <button id="run">Show result</button>
  <pre id="out" aria-live="polite"></pre>
</main>
<script>
const out = document.querySelector("#out");
function show(text) { out.textContent += text + "\n"; }
document.querySelector("#run").onclick = () => {
  out.textContent = "";
  let price = 500;
  show("Price: " + price + " (" + typeof price + ")");
  price = "Sold out";
  show("Status: " + price + " (" + typeof price + ")");
};
</script>
</body>
</html>
// Java comparison - PriceDemo.java
class PriceDemo {
  public static void main(String[] args) {
    int price = 500;
    System.out.println(price);
    // price = "Sold out"; // compile-time error
  }
}