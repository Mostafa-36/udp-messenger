# 🌐 UDP Chat - Network Communication Demo (Node.js)

**UDP Chat** is an educational project that demonstrates how the **UDP protocol** works through a simple **client-server chat application** built with Node.js.
The project shows how messages are exchanged as UDP packets and how to capture them using **Wireshark**.

---

## 🚀 Features

### 🔹 UDP Communication

- Client sends messages to the server
- Server responds to each client message
- Simple bidirectional chat using UDP segments

### 🔹 Wireshark Packet Analysis

- Capture client-server messages
- Inspect UDP headers and payloads
- Learn how UDP segments are transmitted

---

## 🛠️ Tech Stack

- **Node.js**
- **dgram** (built-in module)
- **readline** (built-in module)
- **Wireshark** (for packet analysis)

---

## 📸 Wireshark Captures

1. **Client Message → Server**
   ![UDP Client Message](server.png)

2. **Server Response → Client**
   ![UDP Server Response](client.png)

> Each line represents a UDP segment. You can inspect the payload to see the messages exchanged between client and server.

---

## 📂 Project Structure

```
UDPChat/
│── client.js         # UDP client
│── server.js         # UDP server
│── README.md
└── package.json
```

---

## ⚙️ Installation & Usage

1. **Clone the repository:**

```bash
git clone <repository-url>
cd <repository-folder>
```

2. **Start the server:**

```bash
node server.js
```

3. **Start the client:**

```bash
node client.js
```

4. **Use the chat:**
   Type messages in the client terminal and watch the server responses.

5. **Capture UDP packets with Wireshark:**
   Open Wireshark and apply the filter:

```
udp.port == 4004
```

---

## 👨‍💻 Author

**Mostafa Adly**

- GitHub: [@Mostafa-36](https://github.com/Mostafa-36)
- LinkedIn: [@mostafa-adly](https://www.linkedin.com/in/mostafa-adly)

⭐️ Star this project if you like it — it motivates open-source development!
