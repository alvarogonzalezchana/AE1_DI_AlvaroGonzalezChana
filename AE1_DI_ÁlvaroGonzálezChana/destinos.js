const destinos = [
  { id: 'paris', name: 'París', desc: 'La ciudad del amor.', img: 'https://images.unsplash.com/photo-1508057198894-247b23fe5ade?auto=format&fit=crop&w=800&q=60', price: '399' },
  { id: 'San Francisco', name: 'San Francisco', desc: 'Dinámica y brumosa.', img: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=800&q=60', price: '349' },
  { id: 'Abu Dabi', name: 'Abu Dabi', desc: 'La ciudad que nunca duerme.', img: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=60', price: '599' }
];

const destList = document.getElementById('dest-list');
const tplCard = document.getElementById('tpl-dest-card');
const destinoSelect = document.getElementById('destinoSelect');

function renderDestinos() {
  destList.innerHTML = '';
  destinos.forEach(d => {
    const clone = tplCard.content.cloneNode(true);
    clone.querySelector('.dest-image').style.backgroundImage = `url('${d.img}')`;
    clone.querySelector('.dest-title').textContent = d.name;
    clone.querySelector('.dest-sub').textContent = d.desc;
    clone.querySelector('.price').textContent = `€${d.price}`;
    clone.querySelector('.ver-btn').addEventListener('click', () => {
      destinoSelect.value = d.id;
      showToast(`Has elegido ${d.name}.`);
      showView('reservas');
    });
    destList.appendChild(clone);
  });
}

function fillDestinoSelect() {
  destinos.forEach(d => {
    const opt = document.createElement('option');
    opt.value = d.id;
    opt.textContent = d.name;
    destinoSelect.appendChild(opt);
  });
}
