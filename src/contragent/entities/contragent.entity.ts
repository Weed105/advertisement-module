import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity({ name: "contragent" })
export class ContragentEntity {
    @PrimaryGeneratedColumn()
    id: number;
    @Column({ type: "varchar", nullable: false })
    full_name: string;
    @Column({ type: "varchar", nullable: true })
    short_name?: string;
    @Column({ type: "jsonb", nullable: true })
    contact_info: object;
    @Column({ type: "boolean", nullable: false, default:true })
    is_active: boolean;

    @CreateDateColumn({ type: "timestamp" })
    created_at: Date;
    @UpdateDateColumn({ type: "timestamp" })
    updated_at: Date;
}