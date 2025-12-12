import { AdvertisementEntity } from "src/advertisement/entities/advertisement.enitity";
import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

export enum AgeLimit {
    ZERO_PLUS = "0+",
    SIX_PLUS = "6+",
    TWELVE_PLUS = "12+",
    SIXTEEN_PLUS = "16+",
    EIGHTTEEN_PLUS = "18+"
}

@Entity({ name: "display_conditions", comment: "условия для показа рекламы пользователю" })
export class DisplayConditionsEntity {
    @PrimaryGeneratedColumn({type: "integer", comment: "Уникальный ID записи"})
    id: number;

    @Column({
        name: "advertisement_id",
        type: "integer",
        nullable: false,
        comment: "Уникальный ID рекламы"
    })
    advertisementId : number;
    @ManyToOne(() => AdvertisementEntity, (advertisement) => advertisement.id)
    @JoinColumn({ name: "advertisement_id"})
    advertisement: AdvertisementEntity;

    @Column({ type: 'enum', enum: AgeLimit, nullable: false, comment: "Возрастное ограничение (0+, 6+, 12+, 16+, 18+)" })
    age: AgeLimit;

    @Column({ name: "start_date", type: 'timestamp', nullable: false, comment: "Начало периода показа (опционально)" })
    startDate: Date;

    @Column({ name: "end_date",type: 'timestamp', nullable: true, comment: "Конец периода показа (опционально)" })
    endDate: Date | null;

    @Column({ name: "is_active", type: "boolean", nullable: false, default: true, comment: "Флаг активности" })
    isActive: boolean;

    @CreateDateColumn({ name: "created_at", type: "timestamp" , comment: "Время добавления записи"})
    createdAt: Date;

    @UpdateDateColumn({ name: "updated_at", type: "timestamp" , comment:"Время последнего обновления записи"})
    updatedAt: Date;

}
