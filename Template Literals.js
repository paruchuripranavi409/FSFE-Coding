<!DOCTYPE html>
<html lang="en">
<meta charset="UTF-8">
<title>Template Literals</title>
<style>
body { font: 16px Arial; background: #eef4fa; padding: 18px; }
main { background: white; padding: 18px; border-radius: 10px; }
button { background: #125b8c; color: white; padding: 10px; border: 0; }
pre { white-space: pre-wrap; color: #134c3c; }
</style>
<body>
<main>
  <h2>Messaging - order confirmation</h2>
  <button id="run">Send message</button>
  <pre id="out" aria-live="polite"></pre>
</main>
<script>
const out = document.querySelector("#out");
function show(text) { out.textContent += text + "\n"; }
document.querySelector("#run").onclick = () => {
  out.textContent = "";
  const name = "Anu";
  const item = "Bag";
  const amount = 500;
  show(`Hi ${name}, your ${item} is ordered.`);
  show(`Amount paid: Rs. ${amount}`);
};
</script>
</body>
</html>