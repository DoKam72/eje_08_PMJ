import { Injectable } from '@nestjs/common';
import { CreateEntrenadoreDto } from './dto/create-entrenadore.dto';
import { UpdateEntrenadoreDto } from './dto/update-entrenadore.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Entrenadore } from './entities/entrenadore.entity';
import { Repository } from 'typeorm';

@Injectable()
export class EntrenadoresService {
  constructor(@InjectRepository(Entrenadore) private repoEntrenador:Repository<Entrenadore>){

  }

  create(createEntrenadoreDto: CreateEntrenadoreDto):Promise<Entrenadore> {
      const entrenador = this.repoEntrenador.create(createEntrenadoreDto)
      return this.repoEntrenador.save(entrenador);
  }

  findAll():Promise<Entrenadore[]> {
    return this.repoEntrenador.find();
  }

  findOne(id: number):Promise<Entrenadore | null> {
    return this.repoEntrenador.findOneBy({id});
  }

  async update(id: number, updateEntrenadoreDto: UpdateEntrenadoreDto):Promise <Entrenadore | null> {
    await this.repoEntrenador.update(id, updateEntrenadoreDto);
    return this.findOne(id);
  }

  async remove(id: number):Promise <void> {
    await this.repoEntrenador.delete(id);
  }
}
