import { AdvertisementEntity } from "src/advertisement/entities/advertisement.enitity";
import { PositionEntity } from "src/position/entities/position.entity";
import { ScreenEntity } from "src/screen/entities/screen.entity";
import { ServiceEntity } from "src/service/entities/service.entity";
import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity({ name: "ads_position", comment: "связь рекламы с рекламным местом" })
export class AdsPositionEntity {
    @PrimaryGeneratedColumn({type: "integer",comment: "Уникальный ID связи"})
    id: number;

    @Column({
        type: 'integer',
        name: 'advertisement_id',
        nullable: false,
        comment: "Уникальный ID рекламы"
    })
    advertisementId: number;
    @ManyToOne(() => AdvertisementEntity, (advertisement) => advertisement.id)
    @JoinColumn({ name: "advertisement_id"})
    advertisement: AdvertisementEntity;

    @Column({
        type: 'integer',
        name: 'screen_id',
        nullable: false,
        comment: "Идентификатор экрана из стороннего сервиса"
    })
    screenId: number;
    @ManyToOne(() => ScreenEntity, (screen)=>screen.id)
    @JoinColumn({ name: "screen_id" })
    screen: ScreenEntity;

    @Column({
        type: 'integer',
        name: 'position_id',
        nullable: false,
        comment: "Идентификатор рекламного места на экране стороннего сервиса"
    })
    positionId: number;
    @ManyToOne(() => PositionEntity, (position)=> position.id)
    @JoinColumn({ name: "position_id" })
    position: PositionEntity;

    @Column({
        type: 'integer',
        name: 'service_id',
        nullable: false,
        comment: "Идентификатор стороннего сервиса"
    })
    serviceId: number;
    @ManyToOne(() => ServiceEntity, (service)=>service.id)
    @JoinColumn({ name: "service_id"})
    service: ServiceEntity;

    @Column({ name: "is_active", type: "boolean", nullable: false, default: true, comment: "Флаг активности"})
    isActive: boolean;

    @CreateDateColumn({ name: "created_at", type: "timestamp" , comment:"Время создания записи"})
    createdAt: Date;

    @UpdateDateColumn({ name: "updated_at", type: "timestamp", comment: "Время последнего обновления записи" })
    updatedAt: Date;

}