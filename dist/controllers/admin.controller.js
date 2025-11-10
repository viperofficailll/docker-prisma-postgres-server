import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();
// ✅ Test handler
export const testHandler = (req, res) => {
    res.status(200).json("working");
};
// ✅ Add Student handler
export const addStudentHandler = async (req, res) => {
    try {
        const { idNumber, firstName, middleName, lastName, dateOfBirth, gender, admissionNumber, classId, parentId, ledgerAccountId, } = req.body;
        // Simple validation
        if (!idNumber || !firstName || !lastName) {
            return res
                .status(400)
                .json({ message: "idNumber, firstName, and lastName are required." });
        }
        const newStudent = await prisma.student.create({
            data: {
                idNumber,
                firstName,
                middleName,
                lastName,
                dateOfBirth: dateOfBirth ? new Date(dateOfBirth) : null,
                gender,
                admissionNumber,
                classId,
                parentId,
                ledgerAccountId,
            },
        });
        res.status(201).json({
            message: "Student created successfully.",
            student: newStudent,
        });
    }
    catch (error) {
        console.error("Error creating student:", error);
        res.status(500).json({ message: "Internal Server Error", error });
    }
};
export const avilableStudents = async (req, res) => {
    const avilablestudents = await prisma.student.findMany();
    res.json(avilablestudents).status(200);
};
////teachers
export const avilableTeachers = async (req, res) => {
    const avilableTeachers = await prisma.teacher.findMany();
    res.json(avilableTeachers).status(200);
};
import { z, ZodError } from "zod";
// Zod schema for teacher validation
const addTeacherSchema = z.object({
    idNumber: z.string().min(1, "ID Number is required").trim(),
    fullName: z.string().min(1, "Full Name is required").trim(),
    gender: z.enum(["male", "female", "other"], {
        message: "Gender must be male, female, or other",
    }),
    phoneNumber: z
        .string()
        .min(1, "Phone Number is required")
        .regex(/^[0-9+\-\s()]+$/, "Invalid phone number format")
        .trim(),
    email: z.string().email("Invalid email address").toLowerCase().trim(),
    address: z.string().min(1, "Address is required").trim(),
    hireDate: z
        .string()
        .datetime({ message: "Invalid date format" })
        .or(z
        .string()
        .regex(/^\d{4}-\d{2}-\d{2}$/, "Date must be in YYYY-MM-DD format"))
        .transform((val) => new Date(val)),
    subjectIds: z
        .array(z
        .number()
        .int()
        .positive("Subject ID must be a positive integer")
        .or(z.string().regex(/^\d+$/).transform(Number)))
        .optional()
        .default([]),
    classIds: z
        .array(z
        .number()
        .int()
        .positive("Class ID must be a positive integer")
        .or(z.string().regex(/^\d+$/).transform(Number)))
        .optional()
        .default([]),
});
export const addTeachers = async (req, res) => {
    try {
        const validatedData = addTeacherSchema.parse(req.body);
        // Check if teacher with same email already exists
        const existingTeacher = await prisma.teacher.findFirst({
            where: {
                email: validatedData.email,
            },
        });
        if (existingTeacher) {
            return res.status(400).json({
                success: false,
                message: "A teacher with this email already exists",
            });
        }
        // Create teacher without related subjects and classes for now
        const newTeacher = await prisma.teacher.create({
            data: {
                idNumber: validatedData.idNumber,
                fullName: validatedData.fullName,
                gender: validatedData.gender,
                phoneNumber: validatedData.phoneNumber,
                email: validatedData.email,
                address: validatedData.address,
                hireDate: validatedData.hireDate,
                // Remove subjects and classes until models are set up
            },
        });
        return res.status(201).json({
            success: true,
            message: "Teacher added successfully",
            data: newTeacher,
        });
    }
    catch (error) {
        if (error instanceof ZodError) {
            return res.status(400).json({
                success: false,
                message: "Validation failed",
                errors: error.issues.map((issue) => ({
                    field: issue.path.join("."),
                    message: issue.message,
                })),
            });
        }
        if (error instanceof Error) {
            console.error("Error adding teacher:", error);
            return res.status(500).json({
                success: false,
                message: "Failed to add teacher",
                error: error.message,
            });
        }
        return res.status(500).json({
            success: false,
            message: "An unexpected error occurred",
        });
    }
};
//# sourceMappingURL=admin.controller.js.map