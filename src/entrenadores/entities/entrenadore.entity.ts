import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("Entrenadores")
export class Entrenadore {
    @PrimaryGeneratedColumn()
    id:number;
    @Column()
    nombre:string;
    @Column()
    equipo:string;
    @Column() 
    edad:number;
}
