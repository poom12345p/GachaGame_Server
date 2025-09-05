const userModel = require('../models/user')
const invModel = require('../models/Inventory')
const login=(req,res,next)=>{
 const {username}  = req.body;
  try {

    userModel.TryLogin(username);
    console.log(`User ${username} Login`)
    const Response = {
    username:userModel.GetUserData(username)[0].Name,
    inventory: invModel.GetInventory(username)
  };
    res.status(200).json(Response);

  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

// const logout=(req,res,next)=>{

//  const {username}  = req.body;
//   try {

//     userModel.Logout(username);
//     console.log(`User ${username} Logout`)
//     res.status(200).send(`Logout sucsses`);

//   } catch (err) {
//     res.status(400).json({ error: err.message });
//   }
// }

const GetAllUsers=(req,res,next)=>{

  try {
    res.status(200).json(userModel.GetAllUserData());

  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

const GetUser=(req,res,next)=>{

 const {username}  = req.body;
  try {

    userModel.Logout(username);
    console.log(`User ${username} Logout`)
    res.status(200).send(`Logout sucsses`);

  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

module.exports = { login ,GetAllUsers, GetUser};