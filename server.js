const express = require("express");
const app = express();
const profileRoute = require("./routes/profile");
const homeRoute = require("./routes/home");
const port = process.env.port || 3000;

app.use(express.json());

app.use("/home", homeRoute);
app.use("/profile", profileRoute);

app.use((req, res, next) => {
  const error = new Error("Route not found");
  error.status = 404;
  return next(error);
});

app.use((err, req, res, next) => {
  console.error(err.message);
  res
    .status(err.status || 500)
    .json({ message: err.message || "Internal Server Error" });
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
