import { Controller, Get, UseGuards } from '@nestjs/common';
import { ReportesService } from './reportes.service';
import { AuthGuard } from '@nestjs/passport';

@Controller('reportes')
@UseGuards(AuthGuard()) 
export class ReportesController {
  constructor(private readonly reportesService: ReportesService) {}

  @Get('consumo-mensual')
  getConsumo() {
    return this.reportesService.getConsumoEpidemiologico();
  }
}