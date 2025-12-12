import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity({ name: "contragent" , comment :"контрагенты"})
export class ContragentEntity {
    @PrimaryGeneratedColumn({ type: "integer", comment: "Уникальный ID контрагента"})
    id: number;
    @Column({ name: "full_name", type: "varchar", nullable: false, comment:"Полное наименование контрагента" })
    fullName: string;
    @Column({ name: "short_name", type: "varchar", nullable: true, comment: "Краткое наименование контрагента" })
    shortName: string | null;
    @Column({ name: "contact_info", type: "jsonb", nullable: true, comment: "Данные организации" })
    contactInfo: object     | null;
    @Column({ name: "is_active", type: "boolean", nullable: false, default: true, comment: "Флаг активности"})
    isActive: boolean;

    @CreateDateColumn({ name: "created_at", type: "timestamp" , comment: "Время добавления записи"})
    createdAt: Date;

    @UpdateDateColumn({ name: "updated_at", type: "timestamp", comment: "Время последнего обновления записи"})
    updatedAt: Date;

}