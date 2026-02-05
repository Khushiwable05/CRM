const express = require("express");
const router = express.Router();
const Lead = require("../models/Lead");

// CREATE LEAD
router.post("/", async (req, res) => {
  try {
    const lead = new Lead(req.body);
    await lead.save();
    res.status(201).json(lead);
  } catch (err) {
    res.status(500).json(err);
  }
});

// GET ALL LEADS
router.get("/", async (req, res) => {
  const leads = await Lead.find().sort({ createdAt: -1 });
  res.json(leads);
});

// UPDATE LEAD
router.put("/:id", async (req, res) => {
  const updatedLead = await Lead.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(updatedLead);
});

module.exports = router;
