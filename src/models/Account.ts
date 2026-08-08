export type Account = {
  id: number;
  number: string;
  type: string;
  balance: number;
};

export class InvalidPayloadError extends Error {
  constructor(detail: string) {
    super(`Respuesta inesperada del servidor: ${detail}`);
    this.name = 'InvalidPayloadError';
    Object.setPrototypeOf(this, InvalidPayloadError.prototype);
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function parseAccount(raw: unknown, index: number): Account {
  if (!isRecord(raw)) {
    throw new InvalidPayloadError(`el elemento ${index} no es un objeto`);
  }

  const { id, number, type, balance } = raw;

  if (typeof id !== 'number' || !Number.isFinite(id)) {
    throw new InvalidPayloadError(`"id" inválido en el elemento ${index}`);
  }
  if (typeof number !== 'string' || number.length === 0) {
    throw new InvalidPayloadError(`"number" inválido en el elemento ${index}`);
  }
  if (typeof type !== 'string' || type.length === 0) {
    throw new InvalidPayloadError(`"type" inválido en el elemento ${index}`);
  }
  if (typeof balance !== 'number' || !Number.isFinite(balance)) {
    throw new InvalidPayloadError(`"balance" inválido en el elemento ${index}`);
  }

  return { id, number, type, balance };
}

export function parseAccounts(payload: unknown): Account[] {
  if (!Array.isArray(payload)) {
    throw new InvalidPayloadError('se esperaba un arreglo de cuentas');
  }

  return payload.map(parseAccount);
}

export function maskAccountNumber(number: string): string {
  const VISIBLE_DIGITS = 4;

  if (number.length <= VISIBLE_DIGITS) {
    return number;
  }

  return `•••• ${number.slice(-VISIBLE_DIGITS)}`;
}
