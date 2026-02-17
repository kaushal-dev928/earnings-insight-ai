const mongoose = require("mongoose");

const reportSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    company: {
      type: String,
      required: true,
    },
    quarter: {
      type: String,
      required: true,
    },
    transcript: {
      type: String,
      required: true,
    },
    result: {
      sentiment: String,
      positives: [String],
      concerns: [String],
      guidance: [String],
      risks: [String],
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Report", reportSchema);
