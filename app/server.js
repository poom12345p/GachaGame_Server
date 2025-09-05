const http = require("http");
const { initIO } = require("./io");
var fs = require('fs');
const app = require("./app");
const server = http.createServer(app);
const io = initIO(server);

app.get("/", (req, res) => {
  res.send('Hello world');
});
// Get all users
// app.get("/users", (req, res) => {
//   const users = db.prepare("SELECT * FROM users").all();
//   res.json(users);
// });

// app.get("/items", (req, res) => {
//   const users = db.prepare("SELECT * FROM ItemDatabase").all();
//   res.json(users);
// });


// // Add user
// app.post("/users", (req, res) => {
//   const { name, email } = req.body;
//   try {
//     const stmt = db.prepare("INSERT INTO users (name, email) VALUES (?, ?)");
//     const result = stmt.run(name, email);
//     res.json({ id: result.lastInsertRowid, name, email });
//   } catch (err) {
//     res.status(400).json({ error: err.message });
//   }
// });

io.on("connection", (socket) => {
  console.log("Client connected:", socket.id);

  socket.emit("welcome", { msg: "Hello, you are connected!" });

  socket.on("messageFromUnity", (data) => {
    console.log("Message from Unity:", data);
  });

  socket.on("disconnect", () => {
    console.log("Client disconnected:", socket.id);
  });
});

function broadcastData(data) {
  io.emit("update", data);
}
module.exports = { broadcastData};

const PORT = 3000;
server.listen(PORT,"0.0.0.0", () => {
  console.log(`🚀 Server running at https://0.0.0.0:${PORT}`);
});