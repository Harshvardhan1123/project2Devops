import express from "express";
const app = express();
app.get("/", (res, rec) => {
  res.send("hello");
});
app.listen(3000, () => {
  console.log("server is running on port 3000");
});