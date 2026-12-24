export const COPY_FEEDBACK_DURATION_MS = 3200;
export const COPY_CODE_EVENT = "pp:code-copied";

export interface CopyCodeEventDetail {
  code: string;
  sourceId: string;
  message?: string;
}

/**
 * Notifica a todos los botones de código y al toast flotante para que
 * compartan duración exacta y reinicien al instante cualquier estado anterior.
 */
export function dispatchCodeCopied(code: string, sourceId: string, message?: string) {
  window.dispatchEvent(
    new CustomEvent<CopyCodeEventDetail>(COPY_CODE_EVENT, {
      detail: { code, sourceId, message },
    }),
  );
}
