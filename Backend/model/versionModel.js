import mongoose from "mongoose";

const versionSchema = new mongoose.Schema({
  documentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Document',
    required: true
  },
  content: {
    type: String,
    required: true
  },
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  message: String,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const versionModel = mongoose.model('Version', versionSchema)

export default versionModel;
