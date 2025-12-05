import { AdvertisementEntity } from "src/advertisement/entities/advertisement.enitity";
import { UserEntity } from "src/user/entities/user.entity";
import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";

export enum ActionType {
    VIEW = "VIEW",
    CLICK = "CLICK"
}

@Entity({ name: "metrics" })
export class MetricsEntity {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({name:"external_user_id", type: "int", nullable: false })
    externalUserId: number;

    @ManyToOne(() => AdvertisementEntity, {nullable: false})
    @JoinColumn({ name: "advertisement_id", referencedColumnName: "id" })
    advertisementId: AdvertisementEntity;

    @Column({name:"action_type",  type: "enum", enum: ActionType, nullable: false })
    actionType: ActionType;

    @Column({ type: "jsonb", nullable: false })
    details: object;

    @Column({name: "action_date", type: "timestamp", nullable: false })
    actionDate: Date;

    @CreateDateColumn({ type: "timestamp" })
    createdAt: Date;

}