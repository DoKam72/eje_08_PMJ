import { Module } from '@nestjs/common';
import { JugadoresService } from './jugadores.service';
import { JugadoresController } from './jugadores.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Jugadore } from './entities/jugadore.entity';

@Module({
  imports:[TypeOrmModule.forFeature([Jugadore])],
  controllers: [JugadoresController],
  providers: [JugadoresService],
})
export class JugadoresModule {}
