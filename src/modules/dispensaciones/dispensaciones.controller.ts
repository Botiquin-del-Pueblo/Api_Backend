import { Controller, Post, Body, Get, Param, ParseIntPipe, Patch, Delete } from '@nestjs/common';
import { DispensacionesService } from './dispensaciones.service';

@Controller('dispensaciones') 
export class DispensacionesController { 
  constructor(private readonly dispensacionesService: DispensacionesService) {}

  @Post()
  create(@Body() data: any) {
    return this.dispensacionesService.create(data);
  }

  @Get()
  findAll() {
    return this.dispensacionesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.dispensacionesService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() updateData: any) {
    return this.dispensacionesService.update(id, updateData);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.dispensacionesService.remove(id);
  }
} 