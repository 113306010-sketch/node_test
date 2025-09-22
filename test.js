const express = require("express");
const app = express();

app.listen(3000, () => {
  console.log("server is now listening on port 3000");
});

app.get("/", (req, res) => {
  res.send("this is my local host");
});

app.get("/about", (req, res) => {
  res.semnd("this is the about page");
});
