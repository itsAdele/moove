// --- Interfaccie mezzi, utenti e città---
interface IMezzo {
    tipo: 'bici' | 'scooter' | 'monopattino';
    id: string;
    stato: 'disponibile' | 'in uso';
    assegnaUtente(utente: IUtente): void;
}

interface IUtente {
    nome: string;
    cognome: string;
    email: string;
    metodoPagamento: string;
    prenotaMezzo(mezzo: IMezzo): void;
}

interface ICitta {
    nomeCitta: string;
    elencoMezzi: IMezzo[];
    aggiungiMezzo(mezzo: IMezzo): void;
}

// --- Classi ---
class Mezzo implements IMezzo {
    constructor(
        public id: string,
        public tipo: 'bici' | 'scooter' | 'monopattino',
        public stato: 'disponibile' | 'in uso' = 'disponibile'
    ) {}

    assegnaUtente(utente: IUtente): void {
        if (this.stato === 'disponibile') {
            this.stato = 'in uso';
            console.log(`Mezzo ${this.id} assegnato a ${utente.nome}.`);
        } else {
            console.log(`Questo mezzo ${this.id} è già in uso.`);
        }
    }
}

class Utente implements IUtente {
    constructor(
        public nome: string,
        public cognome: string,
        public email: string,
        public metodoPagamento: string
    ) {}

    prenotaMezzo(mezzo: IMezzo): void {
        mezzo.assegnaUtente(this);
    }
}

class Citta implements ICitta {
    public elencoMezzi: IMezzo[] = [];
    constructor(public nomeCitta: string) {}

    aggiungiMezzo(mezzo: IMezzo): void {
        this.elencoMezzi.push(mezzo);
    }
}

// --- Test! ---
const roma = new Citta("Roma");
const m1 = new Mezzo("M01", "monopattino");
const utente1 = new Utente("Francesca", "Bianchi", "francesca@email.com", "Carta");

roma.aggiungiMezzo(m1);
utente1.prenotaMezzo(m1);