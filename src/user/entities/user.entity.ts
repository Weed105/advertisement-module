import { ServiceEntity } from "src/service/entities/service.entity";
import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

export enum Gender {
    MALE = 'MALE',
    FEMALE = 'FEMALE'
}

@Entity({ name: 'user' })
export class UserEntity {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: 'varchar', nullable: false })
    external_user_id: string;

    @ManyToOne(() => ServiceEntity, {nullable: false})
    @JoinColumn({ name: "service_id" })
    service_id: ServiceEntity;

    @Column({ type: 'varchar', nullable: true })
    phone?: string;

    @Column({ type: "varchar", nullable: true })
    lastName?: string;
    @Column({ type: "varchar", nullable: true })
    firstName?: string;
    @Column({ type: "varchar", nullable: true })
    patronymic?: string;

    @Column({ type: 'varchar', nullable: true })
    email?: string;

    @Column({ type: 'varchar', nullable: true })
    birth_date: string;

    @Column({ type: "enum", enum: Gender, nullable: true })
    gender: Gender;

    @Column({ type: 'boolean', nullable: false, default: true })
    is_active: boolean;

    @CreateDateColumn({ type: "timestamp" })
    created_at: Date;

    @UpdateDateColumn({ type: "timestamp" })
    updated_at: Date;
}