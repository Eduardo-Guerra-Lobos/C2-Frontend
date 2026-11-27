import { Atencion } from '../dto/atencion';
import { AtencionApi } from '../dto/atencion-api';

export class AtencionesMapper {
  public toAtencion(api: AtencionApi): Atencion {
    const atencion = new Atencion();
    atencion.id = api?.id;

    const pNombre = api?.pacienteNombre?.trim() ?? '';
    const pApellido = api?.pacienteApellido?.trim() ?? '';
    atencion.paciente = pNombre.length > 0 ? `${pNombre.charAt(0).toUpperCase()}. ${pApellido}` : pApellido;

    const mNombre = api?.medicoNombre?.trim() ?? '';
    const mApellido = api?.medicoApellido?.trim() ?? '';
    atencion.medico = mNombre.length > 0 ? `${mNombre.charAt(0).toUpperCase()}. ${mApellido}` : mApellido;

    atencion.especialidad = api?.especialidad?.toLowerCase();
    atencion.fechaHora = api?.fechaHora;
    atencion.prevision = api?.prevision;
    atencion.estado = api?.estado;

    const total = api?.valorConsulta ?? 0;
    const prev = api?.prevision?.toUpperCase();
    if (prev === 'FONASA') {
      atencion.copago = total * 0.2;
    } else if (prev === 'ISAPRE') {
      atencion.copago = total * 0.3;
    } else if (prev === 'PARTICULAR') {
      atencion.copago = total * 1.0;
    } else {
      atencion.copago = total;
    }

    return atencion;
  }
}
