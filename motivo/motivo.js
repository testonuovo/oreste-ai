/* ===============================
   Motivo.js v2.0
   Libreria motivazionale autonoma
   Autore: Oreste De Chiara
================================ */

const Motivo = (function () {

    /* MESSAGGI */
    const messaggi = [
        "Non ti arrendere",
        "Credi in te stesso",
        "Il tuo valore non dipende dagli altri",
        "Anche oggi resisti",
        "Sei più forte di quanto pensi",
        "Quando tutto sembra finito, è lì che inizi davvero",
        "Rimani autentico",
        "Il silenzio è forza",
        "Abbi fede e continua"
    ];

    /* MESSAGGIO CASUALE */
    function messaggioRandom() {
        return messaggi[Math.floor(Math.random() * messaggi.length)];
    }

    /* DATA E ORA */
    function dataOra() {
        const t = new Date();

        return t.toLocaleDateString("it-IT") + " " +
               t.toLocaleTimeString("it-IT");
    }

    /* MOSTRA MESSAGGIO */
    function mostra(idMessaggio, idOrario) {

        const elMsg = document.getElementById(idMessaggio);
        const elTime = document.getElementById(idOrario);

        if (!elMsg) {
            console.error("Motivo.js: elemento messaggio non trovato");
            return;
        }

        elMsg.textContent = messaggioRandom();

        if (elTime) {
            elTime.textContent = dataOra();
        }
    }

    /* AGGIORNA OROLOGIO */
    function avviaOrologio(idOrario) {

        const el = document.getElementById(idOrario);

        if (!el) {
            console.error("Motivo.js: elemento orologio non trovato");
            return;
        }

        el.textContent = dataOra();

        setInterval(() => {
            el.textContent = dataOra();
        }, 1000);
    }

    /* AGGIUNGI MESSAGGIO */
    function aggiungiMessaggio(testo) {

        if (typeof testo !== "string" || !testo.trim()) {
            console.error("Motivo.js: messaggio non valido");
            return false;
        }

        messaggi.push(testo.trim());

        return true;
    }

    /* LETTURA VOCALE */
    function speak(testo) {

        if (!("speechSynthesis" in window)) {
            console.error("Motivo.js: sintesi vocale non supportata");
            return;
        }

        if (typeof testo !== "string" || !testo.trim()) {
            return;
        }

        window.speechSynthesis.cancel();

        const voce = new SpeechSynthesisUtterance(testo);

        voce.lang = "it-IT";

        window.speechSynthesis.speak(voce);
    }

    /* FERMA VOCE */
    function fermaVoce() {

        if ("speechSynthesis" in window) {
            window.speechSynthesis.cancel();
        }
    }

    /* API PUBBLICA */
    return {

        mostra,
        avviaOrologio,
        aggiungiMessaggio,
        speak,
        fermaVoce,

        versione: "2.0"

    };

})();

/* ESPORTAZIONE GLOBALE */
window.Motivo = Motivo