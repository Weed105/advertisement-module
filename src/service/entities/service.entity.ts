import { ContragentEntity } from "src/contragent/entities/contragent.entity";
import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity({ name: "service" })
export class ServiceEntity {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: "varchar", nullable: false })
    name: string;

    @Column({name:"password_hash", type: "varchar", nullable: false })
    passwordHash: string;

    @ManyToOne(() => ContragentEntity, { nullable: false })
    @JoinColumn({ name: "contragent_id", referencedColumnName: "id" })
    contragentId: ContragentEntity;

    @Column({ name: "is_active", type: "boolean", nullable: false, default: true })
    isActive: boolean;

    @CreateDateColumn({ name: "created_at", type: "timestamp" })
    createdAt: Date;

    @UpdateDateColumn({ name: "updated_at", type: "timestamp" })
    updatedAt: Date;

}