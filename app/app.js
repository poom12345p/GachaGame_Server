const express = require("express");
const app = express();  
app.use(express.json());

const gachaRoutes = require('./routers/gacha');
app.use("/gacha", gachaRoutes);

const userRoutes = require('./routers/user');
app.use("/user", userRoutes);
module.exports = app;