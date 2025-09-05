const express = require('express');
const gacha = require("../controllers/gacha");
const router = express.Router();

router.post("/pull",  gacha.PullGacha);

module.exports = router;