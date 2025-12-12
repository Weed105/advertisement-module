import { AdvertisementEntity } from "src/advertisement/entities/advertisement.enitity";
import { UserEntity } from "src/user/entities/user.entity";
import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";

export enum ActionType {
    VIEW = "VIEW",
    CLICK = "CLICK"
}

@Entity({ name: "metrics" ,comment:"метрики событий"})
export class MetricsEntity {
    @PrimaryGeneratedColumn({type: "integer", comment: "Уникальный ID события"})
    id: number;

    @Column({name:"external_user_id", type: "int", nullable: false , comment: "Идентификатор пользователя из стороннего сервиса"})
    externalUserId: number;

    @Column({
        name: "advertisement_id",
        type: "integer",
        nullable: false,
        comment: "Уникальный ID рекламы"
    })
    advertisementId : number;
    @ManyToOne(() => AdvertisementEntity,(advertisement)=> advertisement.id)
    @JoinColumn({ name: "advertisement_id" })
    advertisement: AdvertisementEntity;

    @Column({name:"action_type",  type: "enum", enum: ActionType, nullable: false, comment: "Тип действия пользователя (показ, нажатие)" })
    actionType: ActionType;

    @Column({ type: "jsonb", nullable: false, comment: "Запрос и ответ" })
    details: object;

    @Column({name: "action_date", type: "timestamp", nullable: false, comment: "Время события" })
    actionDate: Date;

    @CreateDateColumn({ type: "timestamp", comment: "Время добавления записи" })
    createdAt: Date;

}