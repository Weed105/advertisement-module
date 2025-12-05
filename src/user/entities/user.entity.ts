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

    @Column({name:"external_user_id" , type: 'varchar', nullable: false })
    externalUserId: string;

    @ManyToOne(() => ServiceEntity, { nullable: false })
    @JoinColumn({ name: "service_id", referencedColumnName: "id" })
    service: ServiceEntity;

    @Column({ type: 'varchar', nullable: true })
    phone?: string;

    @Column({name: "last_name", type: "varchar", nullable: true })
    lastName?: string;
    @Column({ name: "first_name", type: "varchar", nullable: true })
    firstName?: string;
    @Column({ type: "varchar", nullable: true })
    patronymic?: string;

    @Column({ type: 'varchar', nullable: true })
    email?: string;

    @Column({name:"birth_date", type: 'varchar', nullable: true })
    birthDate?: string;

    @Column({ type: "enum", enum: Gender, nullable: true })
    gender?: Gender;

    @Column({ name: "is_active", type: "boolean", nullable: false, default: true })
    isActive: boolean;

    @CreateDateColumn({ name: "created_at", type: "timestamp" })
    createdAt: Date;

    @UpdateDateColumn({ name: "updated_at", type: "timestamp" })
    updatedAt: Date;

}