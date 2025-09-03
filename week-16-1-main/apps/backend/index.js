import express from "express"

const app = express();

app.post("/api", (req, res) => {
  console.log('hi there');
  return res.json({msg: "hi there"});
});
