document.getElementById('confirmBtn').addEventListener('click', () => {
  const nombre = document.getElementById('nombre').value.trim();
  const destino = document.getElementById('destinoSelect').value;
  const fecha = document.getElementById('fecha').value;

  if (!nombre || !destino || !fecha) {
    showToast('Completa todos los campos.');
    return;
  }

  const destName = destinos.find(d => d.id === destino).name;
  showToast(`Reserva simulada: ${nombre} → ${destName} (${fecha})`);
  document.getElementById('reservaForm').reset();
});
