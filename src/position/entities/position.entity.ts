import { ScreenEntity } from "src/screen/entities/screen.entity";
import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity("position")
export class PositionEntity {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: "varchar", nullable: false })
    description: string;


    @ManyToOne(() => ScreenEntity, { nullable: false })
    @JoinColumn({ name: "screen_id", referencedColumnName: "id" })
    screenId: ScreenEntity;

    @Column({ name: "is_active", type: "boolean", nullable: false, default: true })
    isActive: boolean;

    @CreateDateColumn({ name: "created_at", type: "timestamp" })
    createdAt: Date;

    @UpdateDateColumn({ name: "updated_at", type: "timestamp" })
    updatedAt: Date;

}