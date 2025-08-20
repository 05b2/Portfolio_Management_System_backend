// models/Skill.js
import mongoose from "mongoose";

const skillSchema = new mongoose.Schema({
  name: { 
    type: String, 
    required: true,
    trim: true
  },
  iconUrl: { 
    type: String, 
    required: true 
  },
  category: {
    type: String,
    enum: ['frontend', 'backend', 'database', 'tools', 'other'],
    default: 'other'
  },
  proficiency: {
    type: Number,
    min: 1,
    max: 5,
    default: 3
  },
  createdAt: { 
    type: Date, 
    default: Date.now 
  }
});

const Skill = mongoose.model("Skill", skillSchema);
export default Skill;