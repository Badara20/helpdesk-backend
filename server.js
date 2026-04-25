require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

/* =========================
   DEBUG (IMPORTANT)
========================= */
console.log("MONGO_URI:", process.env.MONGO_URI);

/* =========================
   MONGOOSE MODEL
========================= */
const ticketSchema = new mongoose.Schema({
  name: String,
  issue: String,
  status: String,
  priority: String,
  category: String,
  time: String
});

const Ticket = mongoose.model("Ticket", ticketSchema);

/* =========================
   DB CONNECTION
========================= */
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log("Mongo error:", err.message));

/* =========================
   ROUTES
========================= */

app.get("/api/tickets", async (req, res) => {
  const tickets = await Ticket.find();
  res.json(tickets);
});

app.post("/api/tickets", async (req, res) => {
  const ticket = await Ticket.create(req.body);
  res.json(ticket);
});

app.delete("/api/tickets/:id", async (req, res) => {
  await Ticket.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});

app.get("/", (req, res) => {
  res.send("Helpdesk API is running 🚀");
});

app.listen(PORT, () => {
  console.log("Server running on port", PORT);
});