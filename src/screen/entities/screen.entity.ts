import { ServiceEntity } from "src/service/entities/service.entity";
import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity({ name: "screen", comment: "экраны" })
export class ScreenEntity {
    @PrimaryGeneratedColumn({type: 'integer', comment: "Уникальный ID экрана"})
    id: number;

    @Column({ type: "varchar", nullable: false, comment :"Наименование экрана" })
    name: string;

    @Column({ type: "varchar", nullable: true, comment: "Ссылка на экран" })
    url: string | null;

    @Column({
        name: "service_id",
        type: 'integer',
        nullable: false,
        comment: "Уникальный ID стороннего сервиса"
    })
    serviceId : number;
    @ManyToOne(() => ServiceEntity, (service)=>service.id)
    @JoinColumn({ name: "service_id" })
    service: ServiceEntity;

    @Column({ name: "is_active", type: "boolean", nullable: false, default: true, comment: "Флаг активности" })
    isActive: boolean;

    @CreateDateColumn({ name: "created_at", type: "timestamp" , comment: "Время добавления записи"})
    createdAt: Date;

    @UpdateDateColumn({ name: "updated_at", type: "timestamp", comment: "Время последнего обновления записи" })
    updatedAt: Date;

}