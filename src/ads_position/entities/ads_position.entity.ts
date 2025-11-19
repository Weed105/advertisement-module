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
    @JoinColumn({ name: "advertisement_id" })
    advertisement_id: number;

    @ManyToOne(() => ScreenEntity, {nullable: false})
    @JoinColumn({ name: "screen_id" })
    screen_id: number;

    @ManyToOne(() => PositionEntity, {nullable: false})
    @JoinColumn({ name: "position_id" })
    position_id: number;

    @ManyToOne(() => ServiceEntity, {nullable: false})
    @JoinColumn({ name: "service_id" })
    service_id: number;

    @Column({ type: "boolean", nullable: false, default: true })
    is_active: boolean;

    @CreateDateColumn({ type: "timestamp" })
    created_at: Date;

    @UpdateDateColumn({ type: "timestamp" })
    updated_at: Date;

}