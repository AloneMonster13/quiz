const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
  },
  score: {
    type: Number,
    default: null,
  },
  hasPlayed: {
    type: Boolean,
    default: false,
  },
  answers: {
    type: Array,
    default: [],
  },
}, { timestamps: true });

module.exports = mongoose.model("User", UserSchema);
