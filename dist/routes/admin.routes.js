import express from 'express';
import { addStudentHandler, addTeachers, avilableStudents, avilableTeachers } from "../controllers/admin.controller.js";
export const adminRouter = express.Router();
// adminRouter.get('/test' ,testHandeler)
adminRouter.post("/addstudent", addStudentHandler);
adminRouter.get('/getstudents', avilableStudents);
//teacher
adminRouter.get("/getteachers", avilableTeachers);
adminRouter.post("/addteacher", addTeachers);
//# sourceMappingURL=admin.routes.js.map