const express = require("express");
const path = require("path");
const app = express();

// publicフォルダを静的配信（CSS/画像/JSもここでOK）
app.use(express.static(path.join(__dirname, "public")));

// ルートで index.html を返す（明示したい場合）
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// GET /hello
app.get("/hello", (req, res) => {
  res.json({ message: "Hello from Express" });
});

// 404（任意）
app.use((req, res) => {
  res.status(404).type("text").send("Not Found");
});

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
