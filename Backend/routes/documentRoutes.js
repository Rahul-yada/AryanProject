import express from 'express';
import verifyToken from '../middleware/authMiddleware.js';
import { addCollaborator, createDocument, deleteDocument, forkDocument, getDocumentById } from '../controllers/documentController.js';

const documentRouter = express.Router();

documentRouter.post('/fork/:docId', verifyToken, forkDocument);
documentRouter.post('/create', verifyToken, createDocument);
documentRouter.delete('/:id', verifyToken, deleteDocument);
documentRouter.get('/:id',verifyToken, getDocumentById)
documentRouter.post('/collaborators/:docId', verifyToken, addCollaborator);

export default documentRouter;
