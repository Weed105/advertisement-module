import { AdvertisementEntity } from "src/advertisement/entities/advertisement.enitity";
import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

export enum AgeLimit {
    ZERO_PLUS = "0+",
    SIX_PLUS = "6+",
    TWELVE_PLUS = "12+",
    SIXTEEN_PLUS = "16+",
    EIGHTTEEN_PLUS = "18+"
}

@Entity({ name: "display_conditions" })
export class DisplayConditionsEntity {
    @PrimaryGeneratedColumn()
    id: number;

    @ManyToOne(() => AdvertisementEntity, { nullable: false })
    @JoinColumn({ name: "advertisement_id", referencedColumnName: "id" })
    advertisementId: AdvertisementEntity;

    @Column({ type: 'enum', enum: AgeLimit, nullable: false })
    age: AgeLimit;

    @Column({ name: "start_date", type: 'timestamp', nullable: false })
    startDate: Date;

    @Column({ name: "end_date",type: 'timestamp', nullable: true })
    endDate?: Date;

    @Column({ name: "is_active", type: "boolean", nullable: false, default: true })
    isActive: boolean;

    @CreateDateColumn({ name: "created_at", type: "timestamp" })
    createdAt: Date;

    @UpdateDateColumn({ name: "updated_at", type: "timestamp" })
    updatedAt: Date;

}
