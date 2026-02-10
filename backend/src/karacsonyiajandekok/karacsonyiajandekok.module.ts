import { Module } from '@nestjs/common';
import { KaracsonyiajandekokService } from './karacsonyiajandekok.service';
import { KaracsonyiajandekokController } from './karacsonyiajandekok.controller';
import { PrismaService } from 'src/prisma.service';

@Module({
  controllers: [KaracsonyiajandekokController],
  providers: [KaracsonyiajandekokService, PrismaService],
})
export class KaracsonyiajandekokModule {}
