import express from "express"
import { executeCode } from "../controllers/codeController.js"

const codeRouter = express.Router()

codeRouter.post('/execute', executeCode)

export default codeRouter;