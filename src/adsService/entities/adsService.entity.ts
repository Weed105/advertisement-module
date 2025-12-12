import { AdvertisementEntity } from "src/advertisement/entities/advertisement.enitity";
import { ServiceEntity } from "src/service/entities/service.entity";
import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity({ name: "ads_service", comment: "связь рекламы с сервисом" })
export class AdsServiceEntity {
    @PrimaryGeneratedColumn({ type: 'integer', comment: 'Уникальный ID записи' })
    id: number;

    @Column({
        name: "service_id",
        type: "integer",
        nullable: false,
        comment: "Уникальный ID стороннего сервиса"
    })
    serviceId: number;
    @ManyToOne(() => ServiceEntity, (service) => service.id)
    @JoinColumn({ name: "service_id" })
    service: ServiceEntity;

    @Column({ name: "display_order", type: "int", nullable: false, comment: "Порядковый номер рекламы для очередности показа пользователю (генерируемый параметр)" })
    displayOrder: number

    @Column({
        name: "advertisement_id",
        type: "integer",
        nullable: false,
        comment: "Уникальный ID рекламы"
    })
    advertisementId: number;
    @ManyToOne(() => AdvertisementEntity, (advertisement)=> advertisement.id)
    @JoinColumn({ name: "advertisement_id"})
    advertisement: AdvertisementEntity

    @Column({ name: "is_active", type: "boolean", nullable: false, default: true , comment: "Флаг активности"})
    isActive: boolean;

    @CreateDateColumn({ name: "created_at", type: "timestamp" , comment: "Время добавления записи"})
    createdAt: Date;

    @UpdateDateColumn({ name: "updated_at", type: "timestamp", comment: "Время последнего обновления записи" })
    updatedAt: Date;

}