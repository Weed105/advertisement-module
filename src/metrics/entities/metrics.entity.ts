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

    @Column({ type: "int", nullable: false })
    external_user_id: number;

    @ManyToOne(() => AdvertisementEntity, {nullable: false})
    @JoinColumn({ name: "advertisement_id" })
    advertisement_id: number;

    @Column({ type: "enum", enum: ActionType, nullable: false })
    action_type: ActionType;

    @Column({ type: "jsonb", nullable: false })
    details: object;

    @Column({ type: "timestamp", nullable: false })
    action_date: Date;

    @CreateDateColumn({ type: "timestamp" })
    created_at: Date;

}