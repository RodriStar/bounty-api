import { PartialType } from '@nestjs/mapped-types';
import { CreateBountyDto } from './create-bounty.dto';

// PartialType hereda todas las validaciones de CreateBountyDto
// y hace cada campo opcional para actualizaciones parciales (PATCH)
export class UpdateBountyDto extends PartialType(CreateBountyDto) {}
