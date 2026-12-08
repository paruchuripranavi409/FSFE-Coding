<!DOCTYPE html>
<html lang="en">
<meta charset="UTF-8">
<title>ES6+</title>
<style>
body { font: 16px Arial; background: #eef4fa; padding: 18px; }
main { background: white; padding: 18px; border-radius: 10px; }
button { background: #125b8c; color: white; padding: 10px; border: 0; }
pre { white-space: pre-wrap; color: #134c3c; }
</style>
<body>
<main>
  <h2>Messaging - default recipient</h2>
  <button id="run">Send message</button>
  <pre id="out" aria-live="polite"></pre>
</main>
<script>
const out = document.querySelector("#out");
function show(text) { out.textContent += text + "\n"; }
document.querySelector("#run").onclick = () => {
  out.textContent = "";
  function send(to = "Everyone") {
    return "Message for " + to;
  }
  const message = send();
  show(message);
  show(send("Anu"));
};
</script>
</body>
</html>