import { AdvertisementEntity } from "src/advertisement/entities/advertisement.enitity";
import { ServiceEntity } from "src/service/entities/service.entity";
import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity({ name: "ads_service" })
export class AdsServiceEntity {
    @PrimaryGeneratedColumn()
    id: number;

    @ManyToOne(() => ServiceEntity, {nullable: false})
    @JoinColumn({ name: "sevice_id" })
    service_id: ServiceEntity;

    @Column({ type: "int", nullable: false })
    display_order: number

    @ManyToOne(() => AdvertisementEntity, {nullable: false})
    @JoinColumn({ name: "advertisement_id" })
    advertisement_id: AdvertisementEntity

    @Column({ type: "boolean", nullable: false, default: true })
    is_active: boolean;
    
    @CreateDateColumn({ type: "timestamp" })
    created_at: Date;

    @UpdateDateColumn({ type: "timestamp" })
    updated_at: Date;

}