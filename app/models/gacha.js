const invModel = require("./Inventory");
const { getIO } = require("../io");

function broadcastUpdate(data) {
  const io = getIO();
  io.emit("broadcast", data);
}

class WeightedRandomData {
    constructor(items, getWeight) {
        this._items = items;
        this._getWeight = getWeight;
        this._total = 0;

        for (let item of items) {
           this._total += getWeight(item);
        }
    }

    random() {
        let r = Math.random() *this. _total;

        for (let i = 0; i < this._items.length; i++) {
            if (r < this._getWeight(this._items[i])) {
                return this._items[i];
            }
            r -= this._getWeight(this._items[i]);
        }
        return this._items[this._items.length - 1]; 
    }
}

function getRandomArrayIndex(arr) {
  return  Math.floor(Math.random() * arr.length);
}
// connect to db
const db = require("../db/db");

const rows = db.prepare("SELECT Rarity, Prob FROM ItemRarity").all();

const items = rows.map(row => ({
    rarity: row.Rarity,
    weight: row.Prob
}));

// Create weighted random
let rarityRandomData = new WeightedRandomData(items, item => item.weight);

const Pull=(username,amount)=>{

    let couponCount = invModel.GetGaChaCoupon(username);
    if(couponCount.Quantity<amount) return [];

    console.log(`user ${username} gacha ${amount} ${couponCount.Quantity}=> ${couponCount.Quantity-amount}`)
    let resultlist=[];
     for (let i = 0; i < amount ; i++) {
        let rarity =rarityRandomData.random().rarity;
        
        let itemsInRare  = db.prepare("SELECT ItemID FROM GachaItemDatabase WHERE Rarity = :rarity").all({rarity:rarity});
        let items = itemsInRare.map(row => row.ItemID);
        const randomIndex = getRandomArrayIndex(items);
        let item =items[randomIndex]
        resultlist.push(item);
        invModel.AddItem(username,item,1);
       
        if(rarity === 'A')
        {
            const ItemName = db.prepare("SELECT ItemName FROM ItemDatabase WHERE ItemID = :itemid").get({itemid:item});
            broadcastUpdate({msg:`${username} ได้รับ A tier ${ItemName.ItemName}!!!`});
        }
    }
    invModel.RemoveItem(username,'Gacha_Coupon',amount);
    return resultlist;
}

module.exports = { Pull }

