import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
} from '@nestjs/common';
import { MedicamentosService } from './medicamentos.service';
import {
  CreateCategoriaDto,
  UpdateCategoriaDto,
  CreateMedicamentoDto,
  UpdateMedicamentoDto,
} from './dto';

@Controller('medicamentos')
export class MedicamentosController {
  constructor(private readonly medicamentosService: MedicamentosService) {}

  // Endpoints para Categorias
  @Post('categorias')
  createCategoria(@Body() createCategoriaDto: CreateCategoriaDto) {
    return this.medicamentosService.createCategoria(createCategoriaDto);
  }

  @Get('categorias')
  findAllCategorias() {
    return this.medicamentosService.findAllCategorias();
  }

  @Get('categorias/:id')
  findOneCategoria(@Param('id') id: string) {
    return this.medicamentosService.findOneCategoria(+id);
  }

  @Patch('categorias/:id')
  updateCategoria(
    @Param('id') id: string,
    @Body() updateCategoriaDto: UpdateCategoriaDto,
  ) {
    return this.medicamentosService.updateCategoria(+id, updateCategoriaDto);
  }

  @Delete('categorias/:id')
  removeCategoria(@Param('id') id: string) {
    return this.medicamentosService.removeCategoria(+id);
  }

  // Endpoints para Medicamentos
  @Post()
  createMedicamento(@Body() createMedicamentoDto: CreateMedicamentoDto) {
    return this.medicamentosService.createMedicamento(createMedicamentoDto);
  }

  @Get()
  findAllMedicamentos(@Query('search') search?: string) {
    return this.medicamentosService.findAllMedicamentos(search);
  }

  @Get(':id')
  findOneMedicamento(@Param('id') id: string) {
    return this.medicamentosService.findOneMedicamento(+id);
  }

  @Patch(':id')
  updateMedicamento(
    @Param('id') id: string,
    @Body() updateMedicamentoDto: UpdateMedicamentoDto,
  ) {
    return this.medicamentosService.updateMedicamento(
      +id,
      updateMedicamentoDto,
    );
  }

  @Delete(':id')
  removeMedicamento(@Param('id') id: string) {
    return this.medicamentosService.removeMedicamento(+id);
  }
}
