import { AdvertisementEntity } from "src/advertisement/entities/advertisement.enitity";
import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

export enum AgeLimit{
    ZERO_PLUS = "0+",
    SIX_PLUS = "6+",
    TWELVE_PLUS = "12+",
    SIXTEEN_PLUS = "16+",
    EIGHTTEEN_PLUS = "18+"
}

@Entity({name : "display_conditions"})
export class DisplayConditionsEntity{
    @PrimaryGeneratedColumn()
    id:number;

    @ManyToOne(() => AdvertisementEntity, {nullable: false})
    @JoinColumn({name: "advertisement_id"})
    advertisement_id:AdvertisementEntity;

    @Column({type: 'enum', enum: AgeLimit, nullable: false})
    age: AgeLimit;

    @Column({type: 'timestamp', nullable:false})
    start_date: Date;

    @Column({type: 'timestamp', nullable:true})
    end_date?: Date;

    @Column({type:"boolean", nullable:false, default:true})
    is_active: boolean;
    
    @CreateDateColumn({type: "timestamp"})
    created_at: Date;

    @UpdateDateColumn({type: "timestamp"})
    updated_at: Date;
}
