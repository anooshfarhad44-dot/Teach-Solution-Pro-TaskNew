import mongoose from "mongoose";

const staffSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  profession: {
    type: String,
    required: true
  },
  age: {
    type: Number,
    required: true
  },
  image: {
    type: String,
    required: true
  }
});

const staffModel = mongoose.models.staff || mongoose.model("staff", staffSchema);

export default staffModel;
