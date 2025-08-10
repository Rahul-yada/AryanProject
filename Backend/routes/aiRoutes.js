import express from "express"
import { completeCode, explainBug, suggestRefactor, summarizeFunction } from "../controllers/aiController.js";

const aiRouter = express.Router();

aiRouter.post('/complete', completeCode)
aiRouter.post('/explain', explainBug)
aiRouter.post('/refactor', suggestRefactor)
aiRouter.post('/summarize', summarizeFunction)

export default aiRouter;