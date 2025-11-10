import * as runtime from "@prisma/client/runtime/library";
import * as $Class from "./internal/class.js";
import * as Prisma from "./internal/prismaNamespace.js";
export * as $Enums from './enums.js';
export * from "./enums.js";
/**
 * ## Prisma Client
 *
 * Type-safe database client for TypeScript
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Students
 * const students = await prisma.student.findMany()
 * ```
 *
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export declare const PrismaClient: $Class.PrismaClientConstructor;
export type PrismaClient<LogOpts extends Prisma.LogLevel = never, OmitOpts extends Prisma.PrismaClientOptions["omit"] = Prisma.PrismaClientOptions["omit"], ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = $Class.PrismaClient<LogOpts, OmitOpts, ExtArgs>;
export { Prisma };
/**
 * Model Student
 *
 */
export type Student = Prisma.StudentModel;
/**
 * Model Parent
 *
 */
export type Parent = Prisma.ParentModel;
/**
 * Model StudentSubject
 *
 */
export type StudentSubject = Prisma.StudentSubjectModel;
/**
 * Model Bill
 *
 */
export type Bill = Prisma.BillModel;
/**
 * Model BillItem
 *
 */
export type BillItem = Prisma.BillItemModel;
/**
 * Model Teacher
 *
 */
export type Teacher = Prisma.TeacherModel;
/**
 * Model TeacherSubject
 *
 */
export type TeacherSubject = Prisma.TeacherSubjectModel;
/**
 * Model TeacherClass
 *
 */
export type TeacherClass = Prisma.TeacherClassModel;
//# sourceMappingURL=client.d.ts.map