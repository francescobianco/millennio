/* Easter egg: quattro lettere agli angoli dello schermo.
   La lettera cliccata sale di uno, le altre tre scendono di uno.
   Con 26 lettere si raggiungerebbe solo una combinazione su otto: il simbolo "_"
   dopo la Z porta l'alfabeto a 27, che è dispari, e così si raggiungono tutte. */
(() => {
  const ALFABETO = "ABCDEFGHIJKLMNOPQRSTUVWXYZ_";
  const PAROLE = ("YAFB CODE ABCD ROOT HACK SUDO BASH GREP UNIX PERL RUBY LISP JAVA NULL VOID BYTE FORK EXIT ECHO " +
    "PING LOOP DATA NERD GEEK HTTP HTML JSON YAML WIFI NEO_ C_64 VI__").split(" ");
  const VIDEO = "_-5a_DoDPGI";          // Mr. Robot, il discorso sulla società
  const MESCOLATE = 7;                  // clic casuali di distanza da una parola

  const N = ALFABETO.length;
  const caso = n => Math.floor(Math.random() * n);
  const muovi = (s, i, verso = 1) => s.map((v, k) => (v + (k === i ? verso : -verso) + N) % N);

  // Una parola vale letta per righe, oppure in cerchio: in senso orario o antiorario, da qualsiasi angolo
  const CERCHIO = [0, 1, 3, 2], POSTI = [0, 1, 2, 3];
  const LETTURE = [POSTI, ...POSTI.flatMap(da => [1, 3].map(passo => POSTI.map(i => CERCHIO[(da + passo * i) % 4])))];
  const trova = s => LETTURE.map(posti => posti.map(i => ALFABETO[s[i]]).join("")).find(p => PAROLE.includes(p));

  // Si parte da una parola e si torna indietro a caso: sembra casuale, ma la soluzione è vicina
  let stato;
  do {
    stato = [...PAROLE[caso(PAROLE.length)]].map(c => ALFABETO.indexOf(c));
    for (let i = 0; i < MESCOLATE; i++) stato = muovi(stato, caso(4), -1);
  } while (trova(stato));

  const ANGOLI = ["in alto a sinistra", "in alto a destra", "in basso a sinistra", "in basso a destra"];
  const gioco = document.createElement("div");
  gioco.className = "gioco";
  const caselle = ANGOLI.map((_, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.addEventListener("click", () => { stato = muovi(stato, i); mostra(); controlla(); });
    gioco.append(b);
    return b;
  });
  const mostra = () => caselle.forEach((b, i) => {
    b.textContent = ALFABETO[stato[i]];
    b.setAttribute("aria-label", `Lettera ${ALFABETO[stato[i]]}, ${ANGOLI[i]}`);
  });

  const premio = document.createElement("dialog");
  premio.className = "premio";
  premio.setAttribute("aria-label", "Hai trovato una parola");
  premio.innerHTML = '<p></p><div></div><form method="dialog"><button class="cta">Chiudi</button></form>';
  premio.addEventListener("close", () => {
    premio.querySelector("div").replaceChildren();   // ferma il video
    gioco.classList.remove("vinto");
  });

  function controlla() {
    const p = trova(stato);
    if (!p) return;
    gioco.classList.add("vinto");
    premio.querySelector("p").textContent = p;
    const v = document.createElement("iframe");
    v.src = `https://www.youtube-nocookie.com/embed/${VIDEO}?autoplay=1&rel=0`;
    v.title = "Mr. Robot, il discorso sulla società";
    v.allow = "autoplay; encrypted-media; fullscreen";
    v.referrerPolicy = "strict-origin-when-cross-origin";
    premio.querySelector("div").replaceChildren(v);
    premio.showModal();
  }

  mostra();
  document.body.append(gioco, premio);
  console.log("Quattro lettere, 27 simboli. Una sale, tre scendono. Trova una parola: per esempio YAFB.");
})();
