-- CreateTable
CREATE TABLE "Student" (
    "id" SERIAL NOT NULL,
    "idNumber" TEXT NOT NULL,
    "firstName" TEXT NOT NULL,
    "middleName" TEXT,
    "lastName" TEXT NOT NULL,
    "dateOfBirth" TIMESTAMP(3),
    "gender" TEXT,
    "admissionNumber" TEXT,
    "classId" INTEGER,
    "parentId" INTEGER,
    "ledgerAccountId" INTEGER,

    CONSTRAINT "Student_pkey" PRIMARY KEY ("id")
);
