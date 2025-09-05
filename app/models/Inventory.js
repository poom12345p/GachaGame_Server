const db = require("../db/db");

const  GetItemQtt = (username,itemid)=>{
        const qtt = db.prepare(`SELECT Quantity FROM Inventory WHERE UserName = :name AND ItemID = :item`).get({ name: username ,item:itemid});
        return  qtt ;
    }

const GetInventory = (username)=>{
    const items = db.prepare(`SELECT ItemID,Quantity FROM Inventory WHERE UserName = :name`).all({ name: username });
    return items;
}

const GetGaChaCoupon = (username)=>{

    const items =GetItemQtt(username,'Gacha_Coupon');// db.prepare(`SELECT (Quantity) FROM Inventory WHERE UserName = :name AND ItemID = :itemid`).get({ name: username ,itemid: 'Gacha_Coupon'});
    return items;
}

const AddItem = (username,itemid,qtt)=>{
    db.prepare(`
    INSERT INTO Inventory (UserName,  ItemID,  Quantity)
    VALUES (:name , :itemid, :qtt)
    ON CONFLICT(UserName,ItemID) DO UPDATE SET
       Quantity = Quantity + excluded.Quantity
  `).run({ name: username ,itemid:itemid,qtt:qtt});
}

const RemoveItem = (username,itemid,qtt)=>{
    db.prepare(`
    UPDATE Inventory SET Quantity = Quantity - :qtt WHERE  UserName = :name AND ItemID = :itemid
  `).run({ name: username ,itemid:itemid,qtt:qtt});
}

const InitUserInventory = (username)=>{
    AddItem(username,'Gacha_Coupon',10);
}
module.exports = {GetInventory,GetGaChaCoupon,AddItem,  RemoveItem,InitUserInventory}