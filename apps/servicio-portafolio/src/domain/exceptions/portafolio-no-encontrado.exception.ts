import { DomainException } from './domain.exception';

export class PortafolioNoEncontradoException extends DomainException {
  constructor(portafolioId: string) {
    super(
      `El portafolio con id '${portafolioId}' no fue encontrado`,
      'PORTAFOLIO_NO_ENCONTRADO',
    );
  }
}
