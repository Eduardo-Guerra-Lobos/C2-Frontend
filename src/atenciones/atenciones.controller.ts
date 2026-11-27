import { Controller, Get, Param, NotFoundException } from '@nestjs/common';
import { Atencion } from '../dto/atencion';
import { AtencionesService } from './atenciones.service';
import { AtencionesMapper } from '../utils/atenciones-mapper';

@Controller('atenciones')
export class AtencionesController {
  constructor(private readonly atencionesService: AtencionesService) {}

  @Get('/')
  async getAtenciones(): Promise<Atencion[]> {
    const atencionesApi = await this.atencionesService.getAtenciones();
    const mapper = new AtencionesMapper();
    const atenciones = atencionesApi.map((item) => mapper.toAtencion(item));
    return atenciones;
  }

  @Get('/:id')
  async getAtencionById(@Param('id') id: string): Promise<Atencion> {
    const atencionApi = await this.atencionesService.getAtencionById(id);
    if (!atencionApi) {
      throw new NotFoundException('Atención médica no encontrada');
    }
    const mapper = new AtencionesMapper();
    return mapper.toAtencion(atencionApi);
  }
}
