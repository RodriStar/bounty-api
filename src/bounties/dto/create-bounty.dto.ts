import {
  IsEnum,
  IsMongoId,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  Min,
  IsPositive,
} from 'class-validator';
import { BountyStatus } from '../../common/enums/bounty-status.enum';

export class CreateBountyDto {
  @IsNumber()
  @IsPositive({ message: 'La cantidad de Bellys debe ser un número positivo.' })
  @Min(0, { message: 'La cantidad de Bellys no puede ser negativa.' })
  cantidadBellys: number;

  @IsEnum(BountyStatus, {
    message: `El estado debe ser uno de: ${Object.values(BountyStatus).join(', ')}.`,
  })
  @IsOptional()
  estado?: BountyStatus;

  @IsMongoId({ message: 'El ID del pirata debe ser un ObjectId válido.' })
  @IsNotEmpty({ message: 'El campo pirata no puede estar vacío.' })
  pirata: string;
}
