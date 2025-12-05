import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import type { AdvertisementContent } from "./advertisement.types";

@Entity({ name: "advertisement" })
export class AdvertisementEntity {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: "varchar", nullable: false })
    description: string;

    @Column({ type: "varchar", nullable: false })
    erid: string;

    @Column({ type: "jsonb", nullable: false })
    content: AdvertisementContent;

    @Column({name: "start_date", type: "timestamp", nullable: false })
    startDate: Date;

    @Column({name: "end_date", type: "timestamp", nullable: true })
    endDate?: Date;

    @Column({ name: "is_active", type: "boolean", nullable: false, default: true })
    isActive: boolean;

    @CreateDateColumn({ name: "created_at", type: "timestamp" })
    createdAt: Date;

    @UpdateDateColumn({ name: "updated_at", type: "timestamp" })
    updatedAt: Date;


}

