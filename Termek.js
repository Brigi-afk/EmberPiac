export default class Termek {
  #obj = {};
  #index = 0;
  constructor(obj = { nev, leiras, kep, ar, ertekeles }, index, szuloElem) {
    this.szuloElem = szuloElem;
    this.#index = index;
    this.#obj = obj;
    this.megjelenit();
  }
  megjelenit() {
    let kod = `
        <div class="card" style="width:400px">
            <img class="card-img-top" src="${this.#obj.kep}" alt="">
            <div class="card-body">
            <h1 class="card-title">${this.#obj.nev}</h1>
            <p class="card-text">${this.#obj.leiras}</p>
            <p class="card-text">${this.#obj.ar}</p>
            <p class="card-text">${this.#obj.ertekeles}</p>
            <button type="button" class="btn btn-dark" id="${this.#index}">🛒</button>
            </div>
        </div>`;
    this.szuloElem.insertAdjacentHTML("beforeend", kod);
  }
}