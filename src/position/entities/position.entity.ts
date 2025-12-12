import { ScreenEntity } from "src/screen/entities/screen.entity";
import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity({ name: "position", comment: "рекламное место на экране" })
export class PositionEntity {
    @PrimaryGeneratedColumn({ type: 'integer', comment: "Уникальный ID рекламного места на экране стороннего сервиса" })
    id: number;

    @Column({ type: "varchar", nullable: false, comment: "Название рекламного места (например: левая боковая панель, шапка страницы )" })
    description: string;

    @Column({
        name: "screen_id",
        type: "integer",
        nullable: false,
        comment: "Уникальный ID экрана"
    })
    screenId: number;
    @ManyToOne(() => ScreenEntity, (screen) => screen.id)
    @JoinColumn({ name: "screen_id" })
    screen: ScreenEntity;

    @Column({ name: "is_active", type: "boolean", nullable: false, default: true, comment: 'Флаг активности' })
    isActive: boolean;

    @CreateDateColumn({ name: "created_at", type: "timestamp", comment: "Время добавления записи" })
    createdAt: Date;

    @UpdateDateColumn({ name: "updated_at", type: "timestamp", comment: "Время последнего обновления записи" })
    updatedAt: Date;

}