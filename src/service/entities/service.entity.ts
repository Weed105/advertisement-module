import { ContragentEntity } from "src/contragent/entities/contragent.entity";
import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity({ name: "service" , comment: "сторонние сервисы"})
export class ServiceEntity {
    @PrimaryGeneratedColumn({type: "integer", comment: "Уникальный ID стороннего сервиса"})
    id: number;

    @Column({ type: "varchar", nullable: false, comment: "Наименование стороннего сервиса" })
    name: string;

    @Column({name:"password_hash", type: "varchar", nullable: false , comment: 'Пароль стороннего сервиса'})
    passwordHash: string;

    @Column({
        name: "contragent_id",
        type: "integer",
        nullable: false,
        comment: "Уникальный ID контрагента"
    })
    contragentId:number;

    @ManyToOne(() => ContragentEntity, (contragent)=> contragent.id)
    @JoinColumn({ name: "contragent_id" })
    contragent: ContragentEntity;

    @Column({ name: "is_active", type: "boolean", nullable: false, default: true , comment: "Флаг активности"})
    isActive: boolean;

    @CreateDateColumn({ name: "created_at", type: "timestamp", comment: "Время добавления записи" })
    createdAt: Date;

    @UpdateDateColumn({ name: "updated_at", type: "timestamp", comment: "Время последнего обновления записи" })
    updatedAt: Date;

}