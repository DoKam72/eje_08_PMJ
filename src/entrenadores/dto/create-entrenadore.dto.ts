import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

export class CreateEntrenadoreDto {
    @Column()
    nombre:string;
    @Column()
    equipo:string;
    @Column()
    edad:number;
}
