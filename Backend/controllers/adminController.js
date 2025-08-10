import abuseReportModel from "../model/AbuseReport.js";
import documentModel from "../model/documentModel.js";
import userModel from "../model/userModel.js";

export const getAllUsers = async (req, res) => {
  try {
    const users = await userModel.find().select('-password');
    res.json({success:true ,users});
  } catch (error) {
    res.status(500).json({success:false,  error: error.message });
  }
};

export const getAllDocuments = async (req, res) => {
  try {
    const docs = await documentModel.find().populate('owner', 'username');
    res.json({success:true, docs});
  } catch (error) {
    res.status(500).json({success:false, error: error.message });
  }
};

export const getAbuseReports = async (req, res) => {
  const reports = await abuseReportModel.find()
    .populate('reporter', 'username email')
    .populate('document', 'name owner');
  res.json(reports);
};

