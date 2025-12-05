import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity({ name: "contragent" })
export class ContragentEntity {
    @PrimaryGeneratedColumn()
    id: number;
    @Column({ name: "full_name", type: "varchar", nullable: false })
    fullName: string;
    @Column({ name: "short_name", type: "varchar", nullable: true })
    shortName?: string;
    @Column({ name: "contact_info", type: "jsonb", nullable: true })
    contactInfo: object;
    @Column({ name: "is_active", type: "boolean", nullable: false, default: true })
    isActive: boolean;

    @CreateDateColumn({ name: "created_at", type: "timestamp" })
    createdAt: Date;

    @UpdateDateColumn({ name: "updated_at", type: "timestamp" })
    updatedAt: Date;

}