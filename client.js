import dgram from "dgram";
import readline from "readline";

const client = dgram.createSocket("udp4");
const PORT = 4004;
const HOST = "127.0.0.1";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

client.on("message", (msg) => {
  console.log(`Server reply: ${msg}`);
});

function sendMessage() {
  rl.question("Type a message: ", (message) => {
    client.send(message, PORT, HOST, (err) => {
      if (err) console.error("Error sending message:", err);
    });
    sendMessage();
  });
}

sendMessage();
