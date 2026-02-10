import { PartialType } from '@nestjs/mapped-types';
import { CreateKaracsonyiajandekokDto } from './create-karacsonyiajandekok.dto';

export class UpdateKaracsonyiajandekokDto extends PartialType(
  CreateKaracsonyiajandekokDto,
) {}
