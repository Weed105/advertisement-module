import { ServiceEntity } from "src/service/entities/service.entity";
import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity({ name: "screen" })
export class ScreenEntity {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: "varchar", nullable: false })
    name: string;
    
    @Column({ type: "varchar", nullable: true })
    url?: string;

    @ManyToOne(() => ServiceEntity)
    @JoinColumn({ name: "service_id" })
    service_id: ServiceEntity;

    @Column({ type: "boolean", nullable: false, default: true })
    is_active: boolean;

    @CreateDateColumn({ type: "timestamp" })
    created_at: Date;

    @UpdateDateColumn({ type: "timestamp" })
    updated_at: Date;
}