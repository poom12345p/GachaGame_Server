const express = require('express');
const userCtrl = require("../controllers/user");
const invCtrl = require("../controllers/Inventory");
const router = express.Router();

router.post("/login",  userCtrl.login);
//router.post("/logout",  userCtrl.logout);
router.get("/all",  userCtrl.GetAllUsers);
router.post("/items",  invCtrl.GetItems);
router.post("/couponCount",  invCtrl.GetGaChaCoupon);

module.exports = router;