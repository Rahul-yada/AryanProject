import versionModel from "../model/versionModel.js";
import documentModel from "../model/documentModel.js";
import { canEdit, getUserRole } from "../utils/accessControl.js";


export const createVersion = async (req, res) => {
  const { documentId, content, message } = req.body;
  const userId = req.user.id;

  try {
    const version = new versionModel({
      documentId,
      content,
      message,
      author: userId,
    });

    await version.save();

    // Also update latest document
    await documentModel.findByIdAndUpdate(documentId, {
      latestContent: content,
      updatedAt: new Date(),
    });

    res.status(201).json({success:true, message: 'Version committed', version });
  } catch (err) {
    res.status(500).json({success:false , error: err.message });
  }
};

export const getHistory = async (req, res) => {
  const { documentId } = req.params;

  try {
    const versions = await versionModel.find({ documentId }).populate('author', 'username');
    res.json({success:true, versions});
  } catch (err) {
    res.status(500).json({success:false , error: err.message });
  }
};

export const revertVersion = async (req, res) => {
  const { versionId } = req.params;

  try {
    const version = await versionModel.findById(versionId);
    if (!version) {
      return res.status(404).json({ message: 'Version not found' });
    }

    await documentModel.findByIdAndUpdate(version.documentId, {
      latestContent: version.content,
      updatedAt: new Date(),
    });

    res.json({success:true, message: 'Reverted to selected version', content: version.content });
  } catch (err) {
    res.status(500).json({success:false , error: err.message });
  }
};


export const compareVersions = async (req, res) => {
  const { v1, v2 } = req.query;

  try {
    const version1 = await versionModel.findById(v1);
    const version2 = await versionModel.findById(v2);

    if (!version1 || !version2) {
      return res.status(404).json({ message: 'Versions not found' });
    }

    res.json({
      version1: version1.content,
      version2: version2.content,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


export const commitVersion = async (req, res) => {
  const { documentId, content, message } = req.body;

  try {
    const doc = await documentModel.findById(documentId);
    if (!doc) return res.status(404).json({ message: 'Document not found' });

    const role = getUserRole(doc, req.user.id);
    if (!canEdit(role)) {
      return res.status(403).json({ message: 'You do not have edit permissions.' });
    }

    const version = new versionModel({
  documentId,
  content,
  message,
  author: req.user.id,
});


    await version.save();
    doc.latestContent = content;
    await doc.save();

    res.status(201).json(version);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};