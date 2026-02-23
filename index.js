// --- Classi ---
var Mezzo = /** @class */ (function () {
    function Mezzo(id, tipo, stato) {
        if (stato === void 0) { stato = 'disponibile'; }
        this.id = id;
        this.tipo = tipo;
        this.stato = stato;
    }
    Mezzo.prototype.assegnaUtente = function (utente) {
        if (this.stato === 'disponibile') {
            this.stato = 'in uso';
            console.log("Mezzo ".concat(this.id, " assegnato a ").concat(utente.nome, "."));
        }
        else {
            console.log("Questo mezzo ".concat(this.id, " \u00E8 gi\u00E0 in uso."));
        }
    };
    return Mezzo;
}());
var Utente = /** @class */ (function () {
    function Utente(nome, cognome, email, metodoPagamento) {
        this.nome = nome;
        this.cognome = cognome;
        this.email = email;
        this.metodoPagamento = metodoPagamento;
    }
    Utente.prototype.prenotaMezzo = function (mezzo) {
        mezzo.assegnaUtente(this);
    };
    return Utente;
}());
var Citta = /** @class */ (function () {
    function Citta(nomeCitta) {
        this.nomeCitta = nomeCitta;
        this.elencoMezzi = [];
    }
    Citta.prototype.aggiungiMezzo = function (mezzo) {
        this.elencoMezzi.push(mezzo);
    };
    return Citta;
}());
// --- Test! ---
var roma = new Citta("Roma");
var m1 = new Mezzo("M01", "monopattino");
var utente1 = new Utente("Francesca", "Bianchi", "francesca@email.com", "Carta");
roma.aggiungiMezzo(m1);
utente1.prenotaMezzo(m1);
