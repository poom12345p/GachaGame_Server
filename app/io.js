let ioInstance = null;

function initIO(server) {
  const { Server } = require("socket.io");
  ioInstance = new Server(server, { cors: { origin: "*" } });
  return ioInstance;
}

function getIO() {
  if (!ioInstance) throw new Error("Socket.io not initialized!");
  return ioInstance;
}

module.exports = { initIO, getIO };