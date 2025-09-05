const db = require("../db/db");
const invModel = require("./Inventory");
//#region Login
const IsUserExist = (username) => {
    const user = db.prepare(`SELECT * FROM Users WHERE Name = :name`).get({ name: username });
    return !!user;
}

const Login = (username) => {
    StamTimeUserActivity(username);
}

// const Logout = (username) => {

//     const IsExists = IsUserExist(username);
//     if (!IsExists) return;
//     const Is_Online = db.prepare(`SELECT Is_Online FROM Users WHERE Name = :name`).get({ name: username });
//     if (Is_Online.Is_Online == false) return;
//     db.prepare(`UPDATE Users SET Is_Online = false WHERE Name = :name`).run({ name: username });
//     StamTimeUserActivity(username);
// }

const StamTimeUserActivity = (username) => {
    const dateObject = new Date(); // Current date and time

    const year = dateObject.getFullYear();
    const month = String(dateObject.getMonth() + 1).padStart(2, '0');
    const day = String(dateObject.getDate()).padStart(2, '0');
    const hours = String(dateObject.getHours()).padStart(2, '0');
    const minutes = String(dateObject.getMinutes()).padStart(2, '0');
    const seconds = String(dateObject.getSeconds()).padStart(2, '0');

    const formattedDateTime = `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
    db.prepare(`UPDATE Users SET Last_Activity= :datetime WHERE Name = :name`).run({ datetime: formattedDateTime, name: username });
}

const CrateUser = (username) => {
    console.log(`Try Create User ${username}`);
    const stmt = db.prepare("INSERT INTO Users (Name) VALUES (:name)");
    stmt.run({ name: username });
    invModel.InitUserInventory(username);

}


const TryLogin = (username) => {
    console.log(`Try login User ${username}`);
    const IsExists = IsUserExist(username);
    if (!IsExists) {
           CrateUser(username);
    }
    Login(username);
}
//#endregion

const GetAllUserData = () => {
    console.log("GetAllUserData");
    const users = db.prepare("SELECT * FROM Users").all();
    return users;

}
const GetUserData = (username) => {
    console.log("GetUserData");
    const IsExists = IsUserExist(username);
    if (!IsExists) new Error("User not exist.");

    const user = db.prepare("SELECT * FROM Users WHERE Name = :name").all({ name: username });
    return user;

}



module.exports = { TryLogin, GetAllUserData, GetUserData }