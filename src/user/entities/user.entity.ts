import { ServiceEntity } from "src/service/entities/service.entity";
import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, Unique, UpdateDateColumn } from "typeorm";

export enum Gender {
    MALE = 'MALE',
    FEMALE = 'FEMALE'
}

@Entity({ name: 'user', comment: "Для связи с пользователем"})
@Unique(["externalUserId", "service"])
export class UserEntity {
    @PrimaryGeneratedColumn({type: "integer", comment: "Идентификатор записи"})
    id: number;

    @Column({name:"external_user_id" , type: "varchar", nullable: false, comment: "Идентификатор пользователя из стороннего сервиса"})
    externalUserId: string;

    @Column({
        type: "integer",
        name: "service_id",
        comment: "Идентификатор стороннего сервиса",
        nullable: false
    })
    serviceId: number;
    @ManyToOne(() => ServiceEntity, (service)=>service.id)
    @JoinColumn({ name: "service_id"})
    service: ServiceEntity;

    @Column({ type: "varchar", nullable: true, comment: "Номер телефона пользователя" })
    phone: string | null;

    @Column({name: "last_name", type: "varchar", nullable: true, comment: "Фамилия пользователя" })
    lastName: string | null;
    @Column({ name: "first_name", type: "varchar", nullable: true , comment: "Имя пользователя"})
    firstName: string | null;
    @Column({ type: "varchar", nullable: true, comment: "Отчество пользователя" })
    patronymic: string | null;

    @Column({ type: "varchar", nullable: true, comment: "Адрес электронной почты пользователя"})
    email: string | null;

    @Column({name:"birth_date", type: "varchar", nullable: true, comment: "Дата рождения пользователя" })
    birthDate: string | null;

    @Column({ type: "enum", enum: Gender, nullable: true, comment: "Пол пользователя" })
    gender: Gender | null;

    @Column({ name: "is_active", type: "boolean", nullable: false, default: true, comment: "Флаг активности" })
    isActive: boolean;

    @CreateDateColumn({ name: "created_at", type: "timestamp", comment: "Время добавления записи" })
    createdAt: Date;

    @UpdateDateColumn({ name: "updated_at", type: "timestamp", comment: "Время последнего обновления записи" })
    updatedAt: Date;

}