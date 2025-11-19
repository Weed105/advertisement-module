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

    @Column({type: "jsonb", nullable: false})
    content: AdvertisementContent;

    @Column({ type: "timestamp", nullable: false })
    start_date: Date;

    @Column({ type: "timestamp", nullable: true })
    end_date?: Date;

    @Column({type: "boolean", nullable: false, default: true})
    is_active: boolean;

    @CreateDateColumn({ type: "timestamp"})
    created_at: Date;

    @UpdateDateColumn({ type: "timestamp"})
    updated_at: Date;

}

