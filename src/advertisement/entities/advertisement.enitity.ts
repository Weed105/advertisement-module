import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import type { AdvertisementContent } from "./advertisement.types";

@Entity({ name: "advertisement", comment: "рекламный банер" })
export class AdvertisementEntity {
    @PrimaryGeneratedColumn({ type: "integer", comment: "advertisementDb"})
    id: number;

    @Column({ type: "varchar", nullable: false , comment: "Текст описания рекламы"})
    description: string;

    @Column({ type: "varchar", nullable: false, comment:"Уникальный код рекламного объявления в интернете" })
    erid: string;

    @Column({ type: "jsonb", nullable: false,comment:"Данные рекламы для генерации рекламы" })
    content: AdvertisementContent;

    @Column({name: "start_date", type: "timestamp", nullable: false, comment: "Время начала действия рекламы" })
    startDate: Date;

    @Column({name: "end_date", type: "timestamp", nullable: true, comment:"Время конца действия рекламы" })
    endDate: Date | null;

    @Column({ name: "is_active", type: "boolean", nullable: false, default: true, comment: "Флаг активности" })
    isActive: boolean;

    @CreateDateColumn({ name: "created_at", type: "timestamp", comment: "Время добавления записи"  })
    createdAt: Date;

    @UpdateDateColumn({ name: "updated_at", type: "timestamp", comment: "Время последнего обновления записи"  })
    updatedAt: Date;


}

