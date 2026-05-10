const express = require("express");
const os = require("os");

const app = express();
const PORT = Number(process.env.PORT) || 3000;
// 0.0.0.0 — чтобы к процессам в WSL мог подключиться nginx на Windows (иначе только loopback WSL).
const HOST = process.env.LISTEN_HOST || "0.0.0.0";

app.get("/", (req, res) => {
  res.json({
    message: "Response from backend server",
    port: PORT,
    hostname: os.hostname(),
  });
});

app.listen(PORT, HOST, () => {
  console.log(`Backend listening on http://${HOST}:${PORT}`);
});
