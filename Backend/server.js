import express from "express";
import "dotenv/config";
import cors from "cors";
import connectDb from "./config/db.js";
import authRouter from "./routes/authRoutes.js";
import aiRouter from "./routes/aiRoutes.js";
import versionRouter from "./routes/versionRoutes.js";
import adminRouter from "./routes/adminRoutes.js";
import codeRouter from "./routes/codeRoutes.js";
import documentRouter from "./routes/documentRoutes.js";
import { getUserDashboard } from "./controllers/userController.js";
import { Server } from "socket.io";
import { createServer } from "http";

const app = express();

const server = createServer(app);


const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173", 
    methods: ["GET", "POST"],
    credentials: true,
  },
});


app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.use(express.json());


app.use("/api/auth", authRouter);
app.use("/api/code", codeRouter);
app.use("/api/ai", aiRouter);
app.use("/api/version", versionRouter);
app.use("/api/admin", adminRouter);
app.use("/api/document", documentRouter);
app.use("/api/user", getUserDashboard);


io.on("connection", (socket) => {
  console.log("New client connected:", socket.id);

  socket.on("join-room", (docId) => {
    socket.join(docId);
    console.log(`📂 Socket ${socket.id} joined room ${docId}`);
  });

  socket.on("code-change", ({ docId, value }) => {
    socket.to(docId).emit("code-update", value);
  });

  socket.on("disconnect", () => {
    console.log(" Client disconnected:", socket.id);
  });
});

// ✅ DB Connection & Server Start
const PORT = 4000;
connectDb().then(() => {
  server.listen(PORT, () => {
    console.log(`🚀 Server running at http://localhost:${PORT}`);
  });
});
