import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { UsersModule } from './users/users.module';
import { CinemaModule } from './cinema/cinema.module';
import { FilmeModule } from './filme/filme.module';
import { SessaoModule } from './sessao/sessao.module';

@Module({
  imports: [PrismaModule, UsersModule, CinemaModule, FilmeModule, SessaoModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
