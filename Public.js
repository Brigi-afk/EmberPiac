import Termek from "./Termek.js";

export default class Public {
    #lista = [];

    constructor(lista, szuloElem) {
        this.#lista = lista;
        this.szuloElem = szuloElem;
        this.szuroSor = document.querySelector("#szuro-sor");

        this.szuroLetrehozas();
        this.megjelenit(this.#lista);
    }

    szuroLetrehozas() {

        const input = document.createElement("input");
        input.type = "text";
        input.placeholder = "🔍 Keresés név szerint...";
        input.className = "form-control w-auto";
        input.style.minWidth = "250px";

        const btn = document.createElement("button");
        btn.textContent = "Szűrés";
        btn.className = "btn btn-dark";

        const resetBtn = document.createElement("button");
        resetBtn.textContent = "✕ Törlés";
        resetBtn.className = "btn btn-outline-secondary";

        const szur = () => {
            const kereses = input.value.trim().toLowerCase();
            const szurt = kereses === ""
                ? this.#lista
                : this.#lista.filter(e => e.nev.toLowerCase().includes(kereses));
            this.szuloElem.innerHTML = "";
            this.megjelenit(szurt);
        };

        input.addEventListener("keydown", (e) => {
            if (e.key === "Enter") szur();
        });

        btn.addEventListener("click", szur);

        resetBtn.addEventListener("click", () => {
            input.value = "";
            this.szuloElem.innerHTML = "";
            this.megjelenit(this.#lista);
        });

        this.szuroSor.appendChild(input);
        this.szuroSor.appendChild(btn);
        this.szuroSor.appendChild(resetBtn);
    }

    megjelenit(lista) {
        lista.forEach((elem, index) => {
            new Termek(elem, index, this.szuloElem);
        });
    }
}