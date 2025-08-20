// models/Project.js
import mongoose from "mongoose";

const projectSchema = new mongoose.Schema({
  title: { 
    type: String, 
    required: true,
    trim: true
  },
  description: { 
    type: String, 
    required: true
  },
  techStack: [{ 
    type: String, 
    required: true 
  }],
  github: { 
    type: String, 
    required: true
  },
  liveDemo: {
    type: String,
    default: ""
  },
  imageUrl: {
    type: String,
    default: ""
  },
  featured: {
    type: Boolean,
    default: false
  },
  createdAt: { 
    type: Date, 
    default: Date.now 
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

projectSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

const Project = mongoose.model("Project", projectSchema);
export default Project;