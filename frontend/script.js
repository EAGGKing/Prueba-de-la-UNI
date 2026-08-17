// Configuración: Cambia esta URL por la de tu backend cuando esté en la nube
// Mientras pruebas local, déjala así:
const API_URL = 'http://localhost:5000/api';

// Cuando subas el backend a Render, cambia esta línea por la URL de Render
// Ejemplo: const API_URL = 'https://turismo-backend.onrender.com/api';

// Esperar a que cargue la página
document.addEventListener('DOMContentLoaded', () => {
  cargarDestinos();
  configurarBuscador();
});

// 1. Función para cargar destinos desde el backend
async function cargarDestinos() {
  const contenedor = document.getElementById('destinosContainer');
  contenedor.innerHTML = '<p class="cargando">🌐 Cargando destinos...</p>';

  try {
    const respuesta = await fetch(`${API_URL}/destinos`);
    if (!respuesta.ok) throw new Error('Error al obtener datos');
    
    const destinos = await respuesta.json();
    mostrarDestinos(destinos, contenedor);
  } catch (error) {
    console.error('Error:', error);
    contenedor.innerHTML = `<p class="cargando">❌ No se pudieron cargar los destinos. ¿El backend está corriendo?</p>`;
  }
}

// 2. Función para pintar las tarjetas en la pantalla
function mostrarDestinos(destinos, contenedor) {
  if (destinos.length === 0) {
    contenedor.innerHTML = '<p class="cargando">📭 No hay destinos registrados aún.</p>';
    return;
  }

  let html = '';
  destinos.forEach(d => {
    html += `
      <div class="tarjeta" data-id="${d._id}">
        <img src="${d.imagen || 'https://via.placeholder.com/400x200?text=Sin+Imagen'}" alt="${d.nombre}">
        <div class="info">
          <h3>${d.nombre}</h3>
          <div class="region">📍 ${d.region || 'Paraguay'}</div>
          <p>${d.descripcion || 'Descripción no disponible.'}</p>
          <span class="precio">💰 ${d.precio_promedio ? 'Gs. ' + d.precio_promedio.toLocaleString() : 'Precio bajo consulta'}</span>
        </div>
        <div class="acciones">
          <button class="ver" onclick="verDestino('${d._id}')">Ver más</button>
          <button onclick="agregarReseña('${d._id}')">⭐ Reseñar</button>
        </div>
      </div>
    `;
  });
  contenedor.innerHTML = html;
}

// 3. Buscador en tiempo real
function configurarBuscador() {
  const input = document.getElementById('searchInput');
  input.addEventListener('input', function() {
    const termino = this.value.toLowerCase();
    const tarjetas = document.querySelectorAll('.tarjeta');
    tarjetas.forEach(tarjeta => {
      const texto = tarjeta.textContent.toLowerCase();
      tarjeta.style.display = texto.includes(termino) ? 'block' : 'none';
    });
  });
}

// 4. Función "Ver más" (simula ver detalles)
function verDestino(id) {
  alert(`🔍 Mostrando detalles del destino ID: ${id}\n(En una versión final, aquí abriríamos una pantalla con más info, mapa y reseñas.)`);
}

// 5. Función para agregar reseña (simulada con prompt)
async function agregarReseña(destinoId) {
  const usuario = prompt('📝 Tu nombre:') || 'Anónimo';
  const comentario = prompt('💬 Deja tu comentario:');
  const puntuacion = parseInt(prompt('⭐ Puntuación (1 a 5):')) || 5;

  if (!comentario) return;

  try {
    const respuesta = await fetch(`${API_URL}/resenas`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        destinoId,
        usuario,
        comentario,
        puntuacion
      })
    });

    if (respuesta.ok) {
      alert('✅ ¡Gracias por tu reseña!');
    } else {
      alert('❌ Error al guardar la reseña.');
    }
  } catch (error) {
    alert('❌ Error de conexión.');
  }
}
// Registrar el Service Worker para la PWA
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/sw.js')
    .then(() => console.log('📱 Service Worker registrado con éxito'))
    .catch(err => console.log('❌ Error SW:', err));
}