import type { Request, Response } from "express";
export declare const testHandler: (req: Request, res: Response) => void;
export declare const addStudentHandler: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const avilableStudents: (req: Request, res: Response) => Promise<void>;
export declare const avilableTeachers: (req: Request, res: Response) => Promise<void>;
export declare const addTeachers: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
//# sourceMappingURL=admin.controller.d.ts.map