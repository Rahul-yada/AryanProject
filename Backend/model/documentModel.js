import mongoose from "mongoose";

const collaboratorSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  role: { type: String, enum: ['editor', 'viewer'], required: true },
});

const documentSchema = new mongoose.Schema({
  name: String,
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  latestContent: String,
  collaborators: [collaboratorSchema],
}, { timestamps: true });

const documentModel = mongoose.model('Document', documentSchema)

export default documentModel;
