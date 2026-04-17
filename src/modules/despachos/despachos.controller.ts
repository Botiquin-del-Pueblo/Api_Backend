import { Body, Controller, Post } from '@nestjs/common';
import { Auth } from '../auth/decorators/auth.decorator';
import { ValidRoles } from '../auth/interfaces';
import { CreateDespachoDto } from './dto/create-despacho.dto';
import { DespachosService } from './despachos.service';

@Controller('despachos')
export class DespachosController {
    constructor(private readonly despachosService: DespachosService) { }

    @Post()
    @Auth(ValidRoles.admin_centro)
    crearDespacho(@Body() createDespachoDto: CreateDespachoDto) {
        return this.despachosService.crearDespacho(createDespachoDto);
    }
}
