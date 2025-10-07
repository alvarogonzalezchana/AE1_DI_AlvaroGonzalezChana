const offersList = document.getElementById('offers-list');

function renderOfertas() {
  offersList.innerHTML = '';
  const promos = [
    { title: '2x1 en Ginebra', snippet: 'Viaja en pareja, paga uno.', img: destinos[0].img, price: 'Promo' },
    { title: '10% Cruceros', snippet: 'Descuento especial verano.', img: destinos[1].img, price: '10% OFF' }
  ];

  promos.forEach(p => {
    const clone = tplCard.content.cloneNode(true);
    clone.querySelector('.dest-image').style.backgroundImage = `url('${p.img}')`;
    clone.querySelector('.dest-title').textContent = p.title;
    clone.querySelector('.dest-sub').textContent = p.snippet;
    clone.querySelector('.price').textContent = p.price;
    offersList.appendChild(clone);
  });
}
