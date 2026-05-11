import { MigrationInterface, QueryRunner } from "typeorm";

export class MigrationName1777480569963 implements MigrationInterface {
    name = 'MigrationName1777480569963'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "brands" ALTER COLUMN "origin_country" SET NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "brands" ALTER COLUMN "origin_country" DROP NOT NULL`);
    }

}
