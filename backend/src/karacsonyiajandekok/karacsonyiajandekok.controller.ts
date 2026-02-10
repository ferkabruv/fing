import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { KaracsonyiajandekokService } from './karacsonyiajandekok.service';
import { CreateKaracsonyiajandekokDto } from './dto/create-karacsonyiajandekok.dto';
import { UpdateKaracsonyiajandekokDto } from './dto/update-karacsonyiajandekok.dto';

@Controller('karacsonyiajandekok')
export class KaracsonyiajandekokController {
  constructor(private readonly karacsonyiajandekokService: KaracsonyiajandekokService) {}

  @Post()
  create(@Body() createKaracsonyiajandekokDto: CreateKaracsonyiajandekokDto) {
    return this.karacsonyiajandekokService.create(createKaracsonyiajandekokDto);
  }

  @Get()
  findAll() {
    return this.karacsonyiajandekokService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.karacsonyiajandekokService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateKaracsonyiajandekokDto: UpdateKaracsonyiajandekokDto) {
    return this.karacsonyiajandekokService.update(+id, updateKaracsonyiajandekokDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.karacsonyiajandekokService.remove(+id);
  }
}
