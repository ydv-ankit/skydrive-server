import express from "express";

const PORT = process.env.PORT || 8888;

const app = express();

app.get("/", (req, res) => {
  res.send("hello");
});

app.listen(PORT, () => {
  console.log(`Server is running on port: ${PORT}`);
});
