import { DomainException } from './domain.exception';

export class TransicionEstadoInvalidaException extends DomainException {
  constructor(estadoActual: string, estadoDeseado: string) {
    super(
      `No se puede transicionar de '${estadoActual}' a '${estadoDeseado}'`,
      'TRANSICION_ESTADO_INVALIDA',
    );
  }
}
