const express = require("express");
const Report = require("../models/Report");
const auth = require("../middleware/authMiddleware");

const router = express.Router();

// Get all reports of logged user
router.get("/", auth, async (req, res) => {
  try {
    const reports = await Report.find({ userId: req.user.id }).sort({
      createdAt: -1,
    });
    res.json(reports);
  } catch (err) {
    res.status(500).json({ message: "Error fetching reports" });
  }
});

// Get single report by ID
router.get("/:id", auth, async (req,res)=>{
  try{
    const report = await Report.findById(req.params.id);

    if(!report){
      return res.status(404).json({message:"Report not found"});
    }

    res.json(report);

  }catch{
    res.status(500).json({message:"Error fetching report"});
  }
});

module.exports = router;
