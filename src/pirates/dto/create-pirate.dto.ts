import { IsBoolean, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreatePirateDto {
  @IsString()
  @IsNotEmpty({ message: 'El nombre del pirata no puede estar vacío.' })
  nombre: string;

  @IsString()
  @IsNotEmpty({ message: 'La tripulación no puede estar vacía.' })
  tripulacion: string;

  @IsBoolean()
  @IsOptional()
  tieneFrutaDelDiablo?: boolean;
}
