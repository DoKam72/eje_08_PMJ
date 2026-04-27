import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JugadoresModule } from './jugadores/jugadores.module';
import { EntrenadoresModule } from './entrenadores/entrenadores.module';


@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'usuario',
      password: '123',
      database: 'fifa',
      autoLoadEntities: true,
      synchronize: false,
    }),
    JugadoresModule, 
    EntrenadoresModule,
  ], 
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
