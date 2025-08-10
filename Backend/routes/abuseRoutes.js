import express from "express"
import verifyToken from "../middleware/authMiddleware";
import { reportAbuse } from "../controllers/documentController";

const abuseRouter = express.Router();

abuseRouter.post('/report/:id', verifyToken, reportAbuse);

export default abuseRouter;
