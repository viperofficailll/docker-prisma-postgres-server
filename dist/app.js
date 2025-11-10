import express from "express";
import cors from "cors";
import { adminRouter } from "./routes/admin.routes.js";
export const app = express();
//middlewares
app.use(cors());
app.use(express.json());
//routes
app.use("/api/v1/smsadmin", adminRouter);
//# sourceMappingURL=app.js.map