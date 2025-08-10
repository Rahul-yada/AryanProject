import mongoose from 'mongoose';

const abuseReportSchema = new mongoose.Schema({
  reporter: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  document: { type: mongoose.Schema.Types.ObjectId, ref: 'Document' },
  reason: String,
  createdAt: { type: Date, default: Date.now }
});

const abuseReportModel = mongoose.model('AbuseReport', abuseReportSchema);
export  default abuseReportModel;
