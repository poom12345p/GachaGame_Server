const model = require('../models/Inventory')
const GetItems=(req,res,next)=>{
console.log("GetItems");
 console.log(req.body);
 const {username}  = req.body;
  try {
    res.status(200).json(model.GetInventory(username));

  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

const GetGaChaCoupon=(req,res,next)=>{

 const {username}  = req.body;
  try {
    res.status(200).json({count:model.GetGaChaCoupon(username).Quantity});

  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}


module.exports = {  GetItems,GetGaChaCoupon };