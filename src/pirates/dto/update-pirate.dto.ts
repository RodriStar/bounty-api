import { PartialType } from '@nestjs/mapped-types';
import { CreatePirateDto } from './create-pirate.dto';

// PartialType hace todos los campos opcionales y hereda las validaciones
export class UpdatePirateDto extends PartialType(CreatePirateDto) {}
