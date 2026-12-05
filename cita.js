'use strict';
document.getElementById('cita').addEventListener('submit', (e) => {
  e.preventDefault();
  const v = (id) => document.getElementById(id).value.trim();
  const medio = document.querySelector('[name=contacto]:checked')?.value;
  const cuerpo = `${v('mensaje')}\n\n${v('nombreapellido')}\n${v('correoelectronico')}\n${v('telefono')}\nContactar por: ${medio}\nHorario: ${v('horario')}`;
  // Correo de ejemplo: reemplazar por el del negocio.
  location.href = `mailto:contacto@example.com?subject=${encodeURIComponent('Solicitud de cita')}&body=${encodeURIComponent(cuerpo)}`;
  document.getElementById('estado').textContent = 'Revisa tu aplicación de correo para completar el envío.';
});
