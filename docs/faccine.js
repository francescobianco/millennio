/* Easter egg: passando sulle facce compare una mano a caso, tutte con la stessa probabilità.
   Solo al primo passaggio dopo il caricamento il dito medio è escluso.
   Se esce il dito medio parte un finto avviso. Non viene registrato né inviato niente. */
(() => {
  const MANI = ["👋", "🤘", "👍", "👌", "✌️", "🖕"];
  const DITO = "🖕";

  const avviso = document.createElement("dialog");
  avviso.className = "premio avviso";
  avviso.setAttribute("aria-labelledby", "avviso-titolo");
  avviso.innerHTML = '<h2 id="avviso-titolo"></h2><p></p><div class="mani" aria-hidden="true"></div><button type="button" class="cta"></button>';
  const [titolo, testo, mani, bottone] = avviso.children;
  mani.append(...MANI.map(m => {
    const s = document.createElement("span");
    s.textContent = m;
    if (m === DITO) s.className = "scelta";
    return s;
  }));
  let confessato, primo = true;

  function accusa() {
    confessato = false;
    titolo.textContent = "Attività sospetta del mouse";
    testo.textContent = "Abbiamo registrato l'attività del tuo mouse e siamo costretti a comunicare all'interessato " +
      "l'emoji che secondo te meglio lo rappresenta:";
    mani.hidden = false;
    bottone.textContent = "Non sono stato io, è stato il mouse";
    document.body.classList.add("allarme");
    avviso.showModal();
  }
  function confessa() {
    confessato = true;
    titolo.textContent = "Ci sei cascato 🤘";
    testo.textContent = "È uno scherzo: la mano era a caso, non registriamo niente e non avvisiamo nessuno.";
    mani.hidden = true;
    bottone.textContent = "Meno male";
    document.body.classList.remove("allarme");
  }
  bottone.addEventListener("click", () => confessato ? avviso.close() : confessa());
  // Anche chi chiude con Esc deve sapere che era uno scherzo
  avviso.addEventListener("close", () => {
    if (!confessato) { confessa(); avviso.showModal(); return; }
    document.querySelectorAll(".faccia.ferma").forEach(f => f.classList.remove("ferma", "su"));
  });

  document.querySelectorAll(".people li img").forEach(img => {
    const faccia = document.createElement("span"), mano = document.createElement("span");
    faccia.className = "faccia";
    mano.className = "mano";
    mano.setAttribute("aria-hidden", "true");
    img.replaceWith(faccia);
    faccia.append(img, mano);
    let attesa;
    faccia.addEventListener("pointerenter", () => {
      clearTimeout(attesa);
      const scelte = primo ? MANI.filter(m => m !== DITO) : MANI;
      primo = false;
      mano.textContent = scelte[Math.floor(Math.random() * scelte.length)];
      faccia.classList.add("su");
      // Il dito medio resta sulla faccia finché l'avviso non si chiude
      faccia.classList.toggle("ferma", mano.textContent === DITO);
      if (mano.textContent === DITO) attesa = setTimeout(() => { if (!avviso.open) accusa(); }, 650);
    });
    faccia.addEventListener("pointerleave", () => { if (!faccia.classList.contains("ferma")) faccia.classList.remove("su"); });
  });

  document.body.append(avviso);
})();
