const express = require('express');
const app = express();
const port = 3000;  
const userRoute = require("./routes/userRoute")
const DBConnect = require ("./config/db")

app.use(express.json());
DBConnect();

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.use("/api/users", userRoute);

app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});