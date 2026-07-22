import { DomainException } from './domain.exception';

export class OrdenNoEncontradaException extends DomainException {
  constructor(ordenId: string) {
    super(
      `La orden con id '${ordenId}' no fue encontrada`,
      'ORDEN_NO_ENCONTRADA',
    );
  }
}
