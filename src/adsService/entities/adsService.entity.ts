import { AdvertisementEntity } from "src/advertisement/entities/advertisement.enitity";
import { ServiceEntity } from "src/service/entities/service.entity";
import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity({ name: "ads_service" })
export class AdsServiceEntity {
    @PrimaryGeneratedColumn()
    id: number;

    @ManyToOne(() => ServiceEntity, {nullable: false})
    @JoinColumn({ name: "service_id" , referencedColumnName: "id"})
    serviceId: ServiceEntity;

    @Column({ name: "display_order", type: "int", nullable: false })
    displayOrder: number

    @ManyToOne(() => AdvertisementEntity, {nullable: false})
    @JoinColumn({ name: "advertisement_id", referencedColumnName: "id" })
    advertisementId: AdvertisementEntity

    @Column({ name: "is_active", type: "boolean", nullable: false, default: true })
    isActive: boolean;

    @CreateDateColumn({ name: "created_at", type: "timestamp" })
    createdAt: Date;

    @UpdateDateColumn({  name: "updated_at",type: "timestamp" })
    updatedAt: Date;

}