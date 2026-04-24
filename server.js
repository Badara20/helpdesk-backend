import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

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
  .catch(err => console.log("Mongo error:", err));

/* =========================
   ROUTES
========================= */

// GET all tickets
app.get("/api/tickets", async (req, res) => {
  const tickets = await Ticket.find();
  res.json(tickets);
});

// CREATE ticket
app.post("/api/tickets", async (req, res) => {
  const ticket = await Ticket.create(req.body);
  res.json(ticket);
});

// DELETE ticket
app.delete("/api/tickets/:id", async (req, res) => {
  await Ticket.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});

// HEALTH CHECK
app.get("/", (req, res) => {
  res.send("Helpdesk API is running 🚀");
});

/* =========================
   START SERVER
========================= */
app.listen(PORT, () => {
  console.log("Server running on port", PORT);
});