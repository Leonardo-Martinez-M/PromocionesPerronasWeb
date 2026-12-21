/**
 * Texto que rueda hacia arriba al pasar el mouse por el botón (el padre debe tener la clase `group`).
 * La copia es solo visual; el lector de pantalla oye el texto una vez.
 */
export function RollText({ children }: { children: string }) {
  return (
    <span className="roll">
      <span>{children}</span>
      <span aria-hidden="true">{children}</span>
    </span>
  );
}
