const express = require("express");
const app = express();
const port = 3000;

app.use(express.json());

app.get("/jsonFile", (req, res) => {
  res.sendFile(__dirname + "/million-items.json");
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
