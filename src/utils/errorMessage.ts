import { InvalidPayloadError } from '@/models/Account';
import { HttpError, TimeoutError } from '@/services/http';

const MESSAGES = {
  offline: 'No hay conexión. Revisa tu red e inténtalo de nuevo.',
  timeout: 'El servidor tardó demasiado en responder.',
  unauthorized: 'Tu sesión expiró. Vuelve a iniciar sesión.',
  notFound: 'No encontramos el recurso solicitado.',
  server: 'El servicio no está disponible en este momento.',
  payload: 'Recibimos datos con un formato inesperado.',
  unknown: 'Ocurrió un error inesperado. Inténtalo de nuevo.',
} as const;

const HTTP_STATUS = {
  unauthorized: 401,
  forbidden: 403,
  notFound: 404,
  serverError: 500,
} as const;

export function toUserMessage(error: Error | null): string {
  if (!error) {
    return MESSAGES.unknown;
  }

  if (error instanceof TimeoutError || error.name === 'AbortError') {
    return MESSAGES.timeout;
  }

  if (error instanceof InvalidPayloadError) {
    return MESSAGES.payload;
  }

  if (error instanceof HttpError) {
    if (error.status === HTTP_STATUS.unauthorized || error.status === HTTP_STATUS.forbidden) {
      return MESSAGES.unauthorized;
    }
    if (error.status === HTTP_STATUS.notFound) {
      return MESSAGES.notFound;
    }
    if (error.status >= HTTP_STATUS.serverError) {
      return MESSAGES.server;
    }
    return MESSAGES.unknown;
  }

  if (error instanceof TypeError) {
    return MESSAGES.offline;
  }

  return MESSAGES.unknown;
}
