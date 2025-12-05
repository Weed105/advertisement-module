import { AdvertisementEntity } from "src/advertisement/entities/advertisement.enitity";
import { PositionEntity } from "src/position/entities/position.entity";
import { ScreenEntity } from "src/screen/entities/screen.entity";
import { ServiceEntity } from "src/service/entities/service.entity";
import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity({ name: "ads_position" })
export class AdsPositionEntity {
    @PrimaryGeneratedColumn()
    id: number;

    @ManyToOne(() => AdvertisementEntity, {nullable: false})
    @JoinColumn({ name: "advertisement_id", referencedColumnName: "id" })
    advertisementId: AdvertisementEntity;

    @ManyToOne(() => ScreenEntity, {nullable: false})
    @JoinColumn({ name: "screen_id", referencedColumnName: "id" })
    screenId: ScreenEntity;

    @ManyToOne(() => PositionEntity, {nullable: false})
    @JoinColumn({ name: "position_id", referencedColumnName: "id" })
    positionId: PositionEntity;

    @ManyToOne(() => ServiceEntity, {nullable: false})
    @JoinColumn({ name: "service_id", referencedColumnName: "id" })
    serviceId: ServiceEntity;

    @Column({ name: "is_active", type: "boolean", nullable: false, default: true })
    isActive: boolean;

    @CreateDateColumn({ name: "created_at", type: "timestamp" })
    createdAt: Date;

    @UpdateDateColumn({  name: "updated_at",type: "timestamp" })
    updatedAt: Date;

}