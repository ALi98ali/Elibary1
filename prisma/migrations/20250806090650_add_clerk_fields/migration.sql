-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_User" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "email" TEXT NOT NULL,
    "password" TEXT,
    "name" TEXT,
    "role" TEXT NOT NULL DEFAULT 'USER',
    "verified" BOOLEAN NOT NULL DEFAULT false,
    "verificationToken" TEXT,
    "verificationTokenExpires" DATETIME,
    "verificationAttempts" INTEGER NOT NULL DEFAULT 0,
    "lastVerificationAttempt" DATETIME,
    "emailVerifiedAt" DATETIME,
    "resetToken" TEXT,
    "resetTokenExpires" DATETIME,
    "clerkId" TEXT,
    "imageUrl" TEXT,
    "firstName" TEXT,
    "lastName" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);
INSERT INTO "new_User" ("createdAt", "email", "emailVerifiedAt", "id", "lastVerificationAttempt", "name", "password", "resetToken", "resetTokenExpires", "role", "updatedAt", "verificationAttempts", "verificationToken", "verificationTokenExpires", "verified") SELECT "createdAt", "email", "emailVerifiedAt", "id", "lastVerificationAttempt", "name", "password", "resetToken", "resetTokenExpires", "role", "updatedAt", "verificationAttempts", "verificationToken", "verificationTokenExpires", "verified" FROM "User";
DROP TABLE "User";
ALTER TABLE "new_User" RENAME TO "User";
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");
CREATE UNIQUE INDEX "User_clerkId_key" ON "User"("clerkId");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
