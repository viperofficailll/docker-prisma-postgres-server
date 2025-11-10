import * as runtime from "@prisma/client/runtime/index-browser";
export type * from '../models.js';
export type * from './prismaNamespace.js';
export declare const Decimal: typeof runtime.Decimal;
export declare const NullTypes: {
    DbNull: (new (secret: never) => typeof runtime.objectEnumValues.instances.DbNull);
    JsonNull: (new (secret: never) => typeof runtime.objectEnumValues.instances.JsonNull);
    AnyNull: (new (secret: never) => typeof runtime.objectEnumValues.instances.AnyNull);
};
/**
 * Helper for filtering JSON entries that have `null` on the database (empty on the db)
 *
 * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
 */
export declare const DbNull: {
    "__#private@#private": any;
    _getNamespace(): string;
    _getName(): string;
    toString(): string;
};
/**
 * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
 *
 * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
 */
export declare const JsonNull: {
    "__#private@#private": any;
    _getNamespace(): string;
    _getName(): string;
    toString(): string;
};
/**
 * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
 *
 * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
 */
export declare const AnyNull: {
    "__#private@#private": any;
    _getNamespace(): string;
    _getName(): string;
    toString(): string;
};
export declare const ModelName: {
    readonly Student: "Student";
    readonly Parent: "Parent";
    readonly StudentSubject: "StudentSubject";
    readonly Bill: "Bill";
    readonly BillItem: "BillItem";
    readonly Teacher: "Teacher";
    readonly TeacherSubject: "TeacherSubject";
    readonly TeacherClass: "TeacherClass";
};
export type ModelName = (typeof ModelName)[keyof typeof ModelName];
export declare const TransactionIsolationLevel: {
    readonly ReadUncommitted: "ReadUncommitted";
    readonly ReadCommitted: "ReadCommitted";
    readonly RepeatableRead: "RepeatableRead";
    readonly Serializable: "Serializable";
};
export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel];
export declare const StudentScalarFieldEnum: {
    readonly id: "id";
    readonly idNumber: "idNumber";
    readonly firstName: "firstName";
    readonly middleName: "middleName";
    readonly lastName: "lastName";
    readonly dateOfBirth: "dateOfBirth";
    readonly gender: "gender";
    readonly admissionNumber: "admissionNumber";
    readonly classId: "classId";
    readonly parentId: "parentId";
    readonly ledgerAccountId: "ledgerAccountId";
};
export type StudentScalarFieldEnum = (typeof StudentScalarFieldEnum)[keyof typeof StudentScalarFieldEnum];
export declare const ParentScalarFieldEnum: {
    readonly id: "id";
    readonly idNumber: "idNumber";
    readonly fullName: "fullName";
    readonly relation: "relation";
    readonly phoneNumber: "phoneNumber";
    readonly email: "email";
    readonly address: "address";
    readonly userId: "userId";
};
export type ParentScalarFieldEnum = (typeof ParentScalarFieldEnum)[keyof typeof ParentScalarFieldEnum];
export declare const StudentSubjectScalarFieldEnum: {
    readonly id: "id";
    readonly studentId: "studentId";
    readonly subjectId: "subjectId";
    readonly classId: "classId";
    readonly isNotRevoke: "isNotRevoke";
};
export type StudentSubjectScalarFieldEnum = (typeof StudentSubjectScalarFieldEnum)[keyof typeof StudentSubjectScalarFieldEnum];
export declare const BillScalarFieldEnum: {
    readonly id: "id";
    readonly billNumber: "billNumber";
    readonly studentId: "studentId";
    readonly billType: "billType";
    readonly billingDate: "billingDate";
    readonly isPaid: "isPaid";
    readonly remarks: "remarks";
};
export type BillScalarFieldEnum = (typeof BillScalarFieldEnum)[keyof typeof BillScalarFieldEnum];
export declare const BillItemScalarFieldEnum: {
    readonly id: "id";
    readonly billId: "billId";
    readonly description: "description";
    readonly amount: "amount";
};
export type BillItemScalarFieldEnum = (typeof BillItemScalarFieldEnum)[keyof typeof BillItemScalarFieldEnum];
export declare const TeacherScalarFieldEnum: {
    readonly id: "id";
    readonly idNumber: "idNumber";
    readonly fullName: "fullName";
    readonly gender: "gender";
    readonly phoneNumber: "phoneNumber";
    readonly email: "email";
    readonly address: "address";
    readonly userId: "userId";
    readonly hireDate: "hireDate";
};
export type TeacherScalarFieldEnum = (typeof TeacherScalarFieldEnum)[keyof typeof TeacherScalarFieldEnum];
export declare const TeacherSubjectScalarFieldEnum: {
    readonly id: "id";
    readonly teacherId: "teacherId";
    readonly subjectId: "subjectId";
};
export type TeacherSubjectScalarFieldEnum = (typeof TeacherSubjectScalarFieldEnum)[keyof typeof TeacherSubjectScalarFieldEnum];
export declare const TeacherClassScalarFieldEnum: {
    readonly id: "id";
    readonly teacherId: "teacherId";
    readonly classId: "classId";
};
export type TeacherClassScalarFieldEnum = (typeof TeacherClassScalarFieldEnum)[keyof typeof TeacherClassScalarFieldEnum];
export declare const SortOrder: {
    readonly asc: "asc";
    readonly desc: "desc";
};
export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder];
export declare const QueryMode: {
    readonly default: "default";
    readonly insensitive: "insensitive";
};
export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode];
export declare const NullsOrder: {
    readonly first: "first";
    readonly last: "last";
};
export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder];
//# sourceMappingURL=prismaNamespaceBrowser.d.ts.map