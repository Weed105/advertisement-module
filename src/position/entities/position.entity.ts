import { ScreenEntity } from "src/screen/entities/screen.entity";
import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity("position")
export class PositionEntity {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: "varchar", nullable: false })
    description: string;


    @ManyToOne(() => ScreenEntity, {nullable: false})
    @JoinColumn({ name: "screen_id" })
    screen_id: number;

    @Column({ type: "boolean", nullable: false, default: true })
    is_active: boolean;

    @CreateDateColumn({ type: "timestamp" })
    created_at: Date;

    @UpdateDateColumn({ type: "timestamp" })
    updated_at: Date;
}