/*
  Warnings:

  - A unique constraint covering the columns `[codigo_identificacion]` on the table `mascotas` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[microchip]` on the table `mascotas` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `codigo_identificacion` to the `mascotas` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "mascotas" ADD COLUMN     "codigo_identificacion" VARCHAR(30) NOT NULL,
ADD COLUMN     "microchip" VARCHAR(30);

-- CreateIndex
CREATE UNIQUE INDEX "mascotas_codigo_identificacion_key" ON "mascotas"("codigo_identificacion");

-- CreateIndex
CREATE UNIQUE INDEX "mascotas_microchip_key" ON "mascotas"("microchip");
