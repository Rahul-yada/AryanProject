import express from 'express';
import { compareVersions, createVersion, getHistory, revertVersion } from '../controllers/versionController.js';
import verifyToken from '../middleware/authMiddleware.js';

const versionRouter = express.Router();

versionRouter.post('/commit', verifyToken, createVersion);
versionRouter.get('/history/:documentId', verifyToken, getHistory);
versionRouter.post('/revert/:versionId', verifyToken, revertVersion);
versionRouter.get('/compare', verifyToken, compareVersions)

export default versionRouter;
