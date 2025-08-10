import express from "express"
import verifyToken from "../middleware/authMiddleware";
const userRouter = express.Router()

userRouter.get('/dashboard', verifyToken , getUserDashboard)

export default userRouter;