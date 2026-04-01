import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
} from '@nestjs/common';
import { BountiesService } from './bounties.service';
import { CreateBountyDto } from './dto/create-bounty.dto';
import { UpdateBountyDto } from './dto/update-bounty.dto';
import { ParseMongoIdPipe } from '../common/pipes/parse-mongo-id.pipe';


@Controller('bounties')
export class BountiesController {
  constructor(private readonly bountiesService: BountiesService) {}

  /**
   * POST /bounties
   * Crea un nuevo cartel de recompensa.
   */
  @Post()
  create(@Body() createBountyDto: CreateBountyDto) {
    return this.bountiesService.create(createBountyDto);
  }

  /**
   * GET /bounties
   * Devuelve todos los carteles con los datos del pirata populados.
   */
  @Get()
  findAll() {
    return this.bountiesService.findAll();
  }

  /**
   * GET /bounties/active
   * ⚠️ IMPORTANTE: Este endpoint debe ir ANTES de `:id`
   * para que NestJS no lo interprete como un parámetro dinámico.
   * Devuelve solo los carteles con estado 'Wanted'.
   */
  @Get('active')
  findActive() {
    return this.bountiesService.findActive();
  }

  /**
   * GET /bounties/:id
   * Devuelve un cartel por ID. Lanza 404 si no existe.
   */
  @Get(':id')
  findOne(@Param('id', ParseMongoIdPipe) id: string) {
    return this.bountiesService.findOne(id);
  }

  /**
   * PATCH /bounties/:id
   * Actualiza parcialmente un cartel (ej: cambiar estado a 'Captured').
   */
  @Patch(':id')
  update(@Param('id', ParseMongoIdPipe) id: string, @Body() updateBountyDto: UpdateBountyDto) {
    return this.bountiesService.update(id, updateBountyDto);
  }

  /**
   * DELETE /bounties/:id
   * Elimina un cartel de recompensa.
   */
  @Delete(':id')
  remove(@Param('id', ParseMongoIdPipe) id: string) {
    return this.bountiesService.remove(id);
  }
}
