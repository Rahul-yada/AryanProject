import abuseReportModel from "../model/AbuseReport.js";
import documentModel from "../model/documentModel.js";


export const forkDocument = async (req, res) => {
  const { docId } = req.params;
  const userId = req.user?.id;

  try {
    const original = await documentModel.findById(docId);
    if (!original) {
      return res.status(404).json({ message: 'Document not found' });
    }

    const forked = new documentModel({
      name: `${original.name} (fork)`,
      owner: userId,
      collaborators: [],
      latestContent: original.latestContent,
    });

    await forked.save();

    res.status(201).json(forked);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const createDocument = async (req, res) => {
  try {
    const { name } = req.body;

    if (!name || typeof name !== 'string' || !name.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Document name is required and must be a non-empty string.'
      });
    }

    const existingDoc = await documentModel.findOne({
      name: name.trim(),
      owner: req.user?.id
    });

    if (existingDoc) {
      return res.status(400).json({
        success: false,
        message: 'You already have a document with this name.'
      });
    }

    const doc = new documentModel({
      name: name.trim(),
      owner: req.user?.id,
      latestContent: ''
    });

    await doc.save();
    
    res.status(201).json({ success: true, data: doc });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};


export const deleteDocument = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid document ID format.'
      });
    }

    const deletedDoc = await documentModel.findOneAndDelete({
      _id: id,
      owner: req.user.id
    });

    if (!deletedDoc) {
      return res.status(404).json({
        success: false,
        message: 'Document not found or you do not have permission to delete it.'
      });
    }

    res.json({ success: true, message: 'Deleted successfully.' });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};


export const getDocumentById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid document ID format.'
      });
    }

    const doc = await documentModel.findById(id);

    if (!doc) {
      return res.status(404).json({
        success: false,
        message: 'Document not found.'
      });
    }

    if (doc.owner.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'You do not have permission to view this document.'
      });
    }

    res.json({ success: true, data: doc });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};


export const addCollaborator = async (req, res) => {
  const { docId } = req.params;
  const { userId, role } = req.body;

  try {
    const doc = await documentModel.findById(docId);
    if (!doc) return res.status(404).json({ message: 'Document not found' });

    if (!doc.owner.equals(req.user.id)) {
      return res.status(403).json({success:true, message: 'Only owner can manage collaborators' });
    }

    const index = doc.collaborators.findIndex(c => c.user.equals(userId));
    if (index !== -1) {
      doc.collaborators[index].role = role;
    } else {
      doc.collaborators.push({ user: userId, role });
    }

    await doc.save();
    res.json({success:true, message: 'Collaborator updated successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const reportAbuse = async (req, res) => {
  const { reason } = req.body;
  const report = new abuseReportModel({
    reporter: req.user.id,
    document: req.params.id,
    reason,
  });
  await report.save();
  res.json({ message: 'Report submitted' });
};