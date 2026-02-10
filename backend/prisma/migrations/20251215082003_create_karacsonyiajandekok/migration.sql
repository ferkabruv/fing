-- CreateTable
CREATE TABLE `KaracsonyiAjandek` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `nev` VARCHAR(191) NOT NULL,
    `leiras` VARCHAR(191) NULL,
    `ar` DOUBLE NOT NULL,
    `keszleten` BOOLEAN NOT NULL DEFAULT true,
    `becsomagolt` BOOLEAN NOT NULL DEFAULT false,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
