import { korpa } from './podatak.js';
let proizvodi = [...korpa];

import {
  lista,
  dugme,
  dodaj,
  ulaz,
  ulazCena,
  zbir,
  search,
  sve,
  sortj,
  sorts
}
from './elementi.js'
const prikazi = (niz) => {
  lista.innerHTML = ``;
  niz.forEach((niz, index) => {
    lista.innerHTML += `<div class="kutija">
    <span id="nazivpro">Proizvod: ${niz.proizvod}</span>
    <p>Cena: ${niz.cena}</p>
    <button id="brisanje" onclick="obrisi(${niz.id})">Izbrisi</button>
    </div>`
  })
  let ukupan = niz.reduce((ukupno, stavka) => ukupno + stavka.cena, 0);
  zbir.textContent = `Ukupno: ${ukupan} din`;
}

window.obrisi = function(id) {
  proizvodi = proizvodi.filter(stavka => stavka.id !== id);
  localStorage.setItem("mojaKorpaV3", JSON.stringify(proizvodi));
  prikazi(proizvodi);
};




prikazi(proizvodi);
dugme.addEventListener("click", function(){
  const ispod = proizvodi.filter(stavka => stavka.cena < 5000);
  prikazi(ispod);
})


dodaj.addEventListener("click", function(){
  if (ulaz.value === "" || ulazCena.value === "") return;
  proizvodi.push({id: Date.now(), proizvod: ulaz.value, cena: Number(ulazCena.value), naStanju: true});
  ulaz.value = "";
  ulazCena.value = "";
  localStorage.setItem("mojaKorpaV3", JSON.stringify(proizvodi));
  prikazi(proizvodi);
})

search.addEventListener("input", () => {
    const rezultat = proizvodi.filter(stavka => stavka.proizvod.toLowerCase().includes(search.value.toLowerCase()));
    prikazi(rezultat);
})

sve.addEventListener("click", () => {
    prikazi(proizvodi);
})

sortj.addEventListener("click", () => {
  let odjef= [...proizvodi].sort((a, b) => a.cena - b.cena);
  prikazi(odjef);
})
sorts.addEventListener("click", () => {
  let odskup= [...proizvodi].sort((a, b) => b.cena - a.cena);
  prikazi(odskup);
})