import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { AtencionApi } from '../dto/atencion-api';
import axios from 'axios';

@Injectable()
export class AtencionesService {
  async getAtenciones(): Promise<AtencionApi[]> {
    try {
      const response = await axios.get<AtencionApi[]>('http://localhost:3001/api/atenciones');
      return response.data;
    } catch (ex) {
      throw new InternalServerErrorException('Error al consultar el servicio hospitalario');
    }
  }

  async getAtencionById(id: string): Promise<AtencionApi | null> {
    try {
      const response = await axios.get<AtencionApi>(`http://localhost:3001/api/atenciones/${id}`);
      return response.data;
    } catch (ex: any) {
      if (ex?.response?.status === 404) {
        return null;
      }
      throw new InternalServerErrorException('Error al consultar el servicio hospitalario');
    }
  }
}
