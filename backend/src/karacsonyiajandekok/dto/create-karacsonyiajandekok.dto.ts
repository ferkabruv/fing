import {
  IsBoolean,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';

export class CreateKaracsonyiajandekokDto {
  @IsString()
  @IsNotEmpty()
  nev: string;

  @IsString()
  @IsOptional()
  leiras?: string;

  @IsNumber()
  @Min(0)
  ar: number;

  @IsBoolean()
  @IsOptional()
  keszleten?: boolean;

  @IsBoolean()
  @IsOptional()
  becsomagolt?: boolean;
  
}
