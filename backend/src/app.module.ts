import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { KaracsonyiajandekokModule } from './karacsonyiajandekok/karacsonyiajandekok.module';

@Module({
  imports: [ConfigModule.forRoot({
    isGlobal: true,
  }), KaracsonyiajandekokModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
