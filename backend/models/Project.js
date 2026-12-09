import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Project title is required"],
      trim: true,
      maxlength: 120
    },
    desc: {
      type: String,
      required: [true, "Project description is required"],
      trim: true,
      maxlength: 1000
    },
    link: {
      type: String,
      required: [true, "Project link is required"],
      trim: true
    },
    img: {
      type: String,
      required: [true, "Project image URL is required"],
      trim: true
    }
  },
  { timestamps: true }
);

const Project = mongoose.model("Project", projectSchema);

export default Project;
