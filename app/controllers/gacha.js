const gachaModel= require('../models/gacha')

const  PullGacha = (req,res,next)=>{

 const {username,amount}  = req.body;
  try {

    let result=gachaModel.Pull(username,amount);
    res.status(200).json({ result: result });

  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}


module.exports = { PullGacha };