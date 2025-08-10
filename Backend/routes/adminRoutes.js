import express from 'express';
import { getAbuseReports, getAllDocuments, getAllUsers } from '../controllers/adminController.js';
import verifyToken from '../middleware/authMiddleware.js';
import verifyAdmin from '../middleware/adminMiddleware.js';


const adminRouter = express.Router();

adminRouter.get('/documents', verifyToken, getAllDocuments);
adminRouter.get('/users', verifyToken, verifyAdmin, getAllUsers);
adminRouter.get('/reports', verifyToken, verifyAdmin, getAbuseReports);

export default adminRouter;
