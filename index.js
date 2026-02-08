const express = require("express");
const os = require("os");

const app = express();
const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send(`
    <h1>🚀 Express App Running</h1>
    <p><b>Hostname:</b> ${os.hostname()}</p>
    <p><b>Time:</b> ${new Date().toLocaleString()}</p>
    <hr/>
    <p>Load Balancer is working ✅</p>
  `);
});

app.get("/health", (req, res) => {
  res.status(200).send("OK");
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
