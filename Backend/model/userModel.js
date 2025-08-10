import mongoose from "mongoose";
const userSchema = new mongoose.Schema({
  username: String,
  email: String,
  password: String,
  role: { type: String, enum: ['owner', 'editor', 'viewer'], default: 'viewer' }
});

const userModel = mongoose.model('User', userSchema)

export default userModel