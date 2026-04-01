import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
} from '@nestjs/common';
import { PiratesService } from './pirates.service';
import { CreatePirateDto } from './dto/create-pirate.dto';
import { UpdatePirateDto } from './dto/update-pirate.dto';
import { ParseMongoIdPipe } from '../common/pipes/parse-mongo-id.pipe';

@Controller('pirates')
export class PiratesController {
  constructor(private readonly piratesService: PiratesService) {}

  /**
   * POST /pirates
   * Registra un nuevo pirata en el sistema.
   */
  @Post()
  create(@Body() createPirateDto: CreatePirateDto) {
    return this.piratesService.create(createPirateDto);
  }

  /**
   * GET /pirates
   * Devuelve la lista completa de piratas registrados.
   */
  @Get()
  findAll() {
    return this.piratesService.findAll();
  }

  /**
   * GET /pirates/:id
   * Devuelve un pirata por su ID. Lanza 404 si no existe.
   */
  @Get(':id')
  findOne(@Param('id', ParseMongoIdPipe) id: string) {
    return this.piratesService.findOne(id);
  }

  /**
   * PATCH /pirates/:id
   * Actualiza parcialmente un pirata. Lanza 404 si no existe.
   */
  @Patch(':id')
  update(@Param('id', ParseMongoIdPipe) id: string, @Body() updatePirateDto: UpdatePirateDto) {
    return this.piratesService.update(id, updatePirateDto);
  }

  /**
   * DELETE /pirates/:id
   * Elimina un pirata del registro. Lanza 404 si no existe.
   */
  @Delete(':id')
  remove(@Param('id', ParseMongoIdPipe) id: string) {
    return this.piratesService.remove(id);
  }
}
