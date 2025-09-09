import dgram from "dgram";

const server = dgram.createSocket("udp4");

const PORT = 4004;
const HOST = "127.0.0.1";

server.on("message", (msg, rinfo) => {
  console.log(`Received: ${msg} from ${rinfo.address}:${rinfo.port}`);

  const response = `Server got your message: "${msg}"`;
  server.send(response, rinfo.port, rinfo.address, (err) => {
    if (err) console.error("Error sending response:", err);
  });
});

server.on("listening", () => {
  const address = server.address();
  console.log(`UDP Server listening on ${address.address}:${address.port}`);
});

server.bind(PORT, HOST);
