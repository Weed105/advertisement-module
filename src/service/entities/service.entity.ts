import { ContragentEntity } from "src/contragent/entities/contragent.entity";
import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity({name: "service"})
export class ServiceEntity {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: "varchar", nullable: false })
    name: string;

    @Column({ type: "varchar", nullable: false })
    passwordHash : string;

    @ManyToOne(() => ContragentEntity, {nullable: false})
    @JoinColumn({ name: "contragent_id" })
    contragent_id: ContragentEntity;
    
    @Column({ type: "boolean", nullable: false, default: true})
    is_active: boolean;

    @CreateDateColumn({ type: "timestamp" })
    created_at: Date;

    @UpdateDateColumn({ type: "timestamp" })
    updated_at: Date;
}