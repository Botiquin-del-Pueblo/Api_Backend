import { Body, Controller, Post } from '@nestjs/common';
import { Auth } from '../auth/decorators/auth.decorator';
import { ValidRoles } from '../auth/interfaces';
import { IngresoLoteDto } from './dto';
import { LotesService } from './lotes.service';

@Controller('lotes')
export class LotesController {
  constructor(private readonly lotesService: LotesService) {}

  @Post('ingreso')
  @Auth(ValidRoles.admin_sistema)
  ingresoInicial(@Body() ingresoLoteDto: IngresoLoteDto) {
    return this.lotesService.ingresoInicial(ingresoLoteDto);
  }
}
