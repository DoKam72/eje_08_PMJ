import { Injectable } from '@nestjs/common';
import { CreateJugadoreDto } from './dto/create-jugadore.dto';
import { UpdateJugadoreDto } from './dto/update-jugadore.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Jugadore } from './entities/jugadore.entity';
import { Repository } from 'typeorm';

@Injectable()
export class JugadoresService {
constructor(@InjectRepository(Jugadore) private repoJugador:Repository<Jugadore>){

}

  create(createJugadoreDto: CreateJugadoreDto):Promise<Jugadore> {
    const jugador = this.repoJugador.create(createJugadoreDto)
    return this.repoJugador.save(jugador);
  }

  findAll():Promise<Jugadore[]> {
    return this.repoJugador.find();
  }

  findOne(id: number):Promise<Jugadore | null> {
    return this.repoJugador.findOneBy({id});
  }

  async update(id: number, updateJugadoreDto: UpdateJugadoreDto):Promise <Jugadore | null> {
    await this.repoJugador.update(id, updateJugadoreDto);
    return this.findOne(id);
  }

  async remove(id: number):Promise <void> {
    await this.repoJugador.delete(id);
  }
}
