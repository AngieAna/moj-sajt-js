console.log('Moj sajt ima JavaScript! 💜');

// 1. Pozdrav po dobu dana
const sat = new Date().getHours();
const pozdravEl = document.getElementById('pozdrav');

if (sat < 12) {
  pozdravEl.textContent = 'Dobro jutro! ☀️';
} else if (sat < 18) {
  pozdravEl.textContent = 'Dobar dan! 🌤️';
} else {
  pozdravEl.textContent = 'Dobro veče! 🌙';
}
// 2. Dugme za tamnu temu
const temaDugme = document.getElementById('temaDugme');

temaDugme.addEventListener('click', () => {
  document.body.classList.toggle('tamna');

  const jeTamna = document.body.classList.contains('tamna');
  temaDugme.textContent = jeTamna ? '☀️ Svetla tema' : '🌙 Tamna tema';
});

// 3. Trake veština koje se pune
const vestine = [
  { naziv: 'HTML', procenat: 80 },
  { naziv: 'CSS', procenat: 65 },
  { naziv: 'JavaScript', procenat: 45 },
  { naziv: 'Git', procenat: 55 },
  { naziv: 'GitHub', procenat: 45 },
];

const trake = document.querySelectorAll('.napredak');

setTimeout(() => {
  trake.forEach((traka, i) => {
    traka.style.width = `${vestine[i].procenat}%`;
  });
}, 300);

// 4. Klik na karticu pokazuje procenat
const kartice = document.querySelectorAll('.vestina');

kartice.forEach((kartica, i) => {
  kartica.addEventListener('click', () => {
    const naslov = kartica.querySelector('h3');
    const izabrana = kartica.classList.toggle('izabrana');

    naslov.textContent = izabrana
      ? `${vestine[i].naziv} – ${vestine[i].procenat}%`
      : vestine[i].naziv;
  });
});