// models/About.js
import mongoose from "mongoose";

const aboutSchema = new mongoose.Schema({
  bio: { type: String, required: true },
  interests: [{ type: String, required: true }],
  experience: {type: String,default: ""  },
  education: { type: String, default: "" },
  location: { type: String, default: "" },
  resumeUrl: { type: String, default: "" },
  updatedAt: { type: Date, default: Date.now },
});

aboutSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

const About = mongoose.model("About", aboutSchema);
export default About;