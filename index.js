import Termek from "./Termek.js";
import { TermekLista } from "./TermekLista.js";
import Public from "./Public.js";

const szuloElem = document.querySelector("article")

//const termek = new Termek(TermekLista[0], 0, szuloElem);

const publikus = new Public(TermekLista, szuloElem); //construktor hívás, 