const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(bodyParser.json());
app.use(express.static("public"));

let orders = [];

// Create Order
app.post("/order", (req, res) => {
    const order = req.body;
    order.id = Date.now();

    orders.push(order);

    console.log("📦 New Order:", order);

    res.json({ message: "Order received successfully!" });
});

// View Orders (Admin)
app.get("/orders", (req, res) => {
    res.json(orders);
});

// Important: 0.0.0.0 allows access from phone/browser
app.listen(3000, "0.0.0.0", () => {
    console.log("🚀 Server running on http://localhost:3000");
});

app.get("/", (req, res) => {
    res.sendFile(__dirname + "/public/index.html");
});
