import { Module } from '@nestjs/common';
import { EntrenadoresService } from './entrenadores.service';
import { EntrenadoresController } from './entrenadores.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Entrenadore } from './entities/entrenadore.entity';

@Module({
  imports:[TypeOrmModule.forFeature([Entrenadore])],
  controllers: [EntrenadoresController],
  providers: [EntrenadoresService],
})
export class EntrenadoresModule {}
