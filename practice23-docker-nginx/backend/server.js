const express = require("express");

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const serverId = process.env.SERVER_ID || "backend-unknown";

app.get("/", (req, res) => {
  res.json({ server: serverId });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`${serverId} listening on 0.0.0.0:${PORT}`);
});
