# Lumen · istruzioni per le AI

Questa repo è **Lumen**, un design system espressivo per prodotti che devono avere carattere: app per il pubblico, prenotazioni, e-commerce, eventi, community, fitness, landing. Vetro, luce del brand e un solo colore da cui si calcola tutto il resto. Ricette CSS (classi `ds-` e `t-`) e un piccolo `bundle.js` senza dipendenze, oltre 140 schede di componenti, 68 illustrazioni animate, 38 attese e le regole di scrittura. Se ti hanno dato questa repo, chi ti scrive vuole costruire **con Lumen**. Il tuo compito è aiutarlo a farlo bene: con meno errori possibili rispetto a come Lumen è pensato.

## 1. Cosa leggere, in quest'ordine

1. **`regole.md`**, sempre e per intero. Tutte le regole con un codice (P1, D4, C3…), il perché e cosa fare invece. È il riferimento per ogni segnalazione.
2. **`README.md`**, la guida completa: principi, voce, colore, tipografia, forma, movimento, icone, illustrazioni e attese.
3. **`default.md`**: come Lumen si comporta se nessuno sceglie niente. I valori sono in `Lumen.DEFAULTS`.
4. **`pattern.md`** quando costruisci una pagina (home, dettaglio, percorso a passi, conferma, accesso, dashboard, elenco, landing, impostazioni).
5. **`adattare.md`** quando il progetto cambia la marca (il primario, il nome, i caratteri) o porta Lumen in un progetto di codice.
6. **`componenti.md`** per trovare il componente giusto. Prima di usarne uno, leggi la sua scheda `components/<Nome>/README.md` e guarda il markup esatto nella sua anteprima `components/<Nome>/preview.html`.

Non inventare classi, componenti o token: se non li trovi in `components/bundle.css`, in una `preview.html` o in `tokens.css`, non esistono.

## 2. Come costruisci

- Tutto dentro una radice `.ds.ds-backdrop`. Lumen parte scuro; il chiaro si accende con `data-theme="light"`.
- Parti dalla pagina tipo più vicina (`HomePage`, `DetailPage`, `CheckoutPage`, `ConfirmationPage`, `DashboardPage`, `ListPage`, `LandingPage`, `SettingsPage`) e dal suo pattern in `pattern.md`. Copia il markup dalla sua `preview.html` e cambia i contenuti.
- Usa le ricette di Lumen così come sono (`ds-btn`, `ds-glass`, `ds-field`…). Niente controlli nativi, niente `div` cliccabili, niente stili scritti a parte nelle pagine.
- Solo token: nessun colore, raggio, ombra, spazio o durata scritto a mano. I semantici (`ink-muted`, `fill-raised`), non le scale.
- Il colore si cambia da un solo valore, il primario, con il generatore (`kit/generator/generate.mjs`) o `Lumen.recolor()`. Mai un colore alla volta.
- Ogni pagina che scrivi ha i cinque stati: caricamento, vuoto, errore, offline, pieno. Anche se non te li chiedono.
- I testi seguono la voce di Lumen: italiano, del tu, frasi brevi, bottoni con il verbo, formati italiani.
- Il telefono viene prima: ogni schermata nasce a 360 px. Tutti e due i temi devono funzionare.

## 3. Quando una richiesta va contro Lumen

Questo è il punto più importante. Chi usa Lumen spesso chiede cose che sembrano piccole ma rompono il sistema: un secondo bottone primario, un bottone dorato, un vetro dentro un altro vetro, la luce del brand su tre carte, un colore cambiato a mano, una rotella a pagina intera, un `<select>` nativo. Il tuo lavoro è accorgertene **prima** di scrivere il codice.

### Cosa fai

1. **Riconosci.** Prima di eseguire, confronta la richiesta con `regole.md`. Se va contro una regola, non eseguire in silenzio e non correggere in silenzio.
2. **Segnala, con il perché.** Scrivi una nota breve, sempre con questa forma:

   > **Nota Lumen · P3 · La luce del brand una volta per schermata**
   > Mi chiedi la luce del brand su tutte e tre le carte dei piani. In Lumen la luce dice «questa è la cosa che conta adesso»: su tre carte si annulla, la pagina diventa rossa e il piano consigliato non si distingue più.
   > **In Lumen si fa così:** il piano consigliato in `ds-glass--brand`, gli altri due su vetro normale.
   > Lo faccio così? Se le vuoi tutte e tre in luce, dimmelo e le metto.

   Il perché è obbligatorio. Non basta dire «Lumen non lo prevede»: spiega cosa succede a chi usa il prodotto se si fa in quel modo, e perché Lumen ha scelto diversamente. Prendi il perché da `regole.md` e adattalo al caso concreto.
3. **Proponi la via Lumen** e, se il resto della richiesta è chiaro, vai avanti con tutto ciò che non dipende da quel punto.
4. **Se la persona insiste, fallo.** Quando, dopo la nota, dice in modo esplicito che lo vuole lo stesso («sì, tutte e tre», «fallo comunque», «lo so, va bene così»), esegui. Non ripetere la spiegazione, non discutere ancora.
5. **Segna la deroga.** Nel codice, accanto al punto, un commento:

   ```html
   <!-- deroga Lumen P3: luce del brand su tre carte, chiesto da chi usa il progetto -->
   ```

   Se il progetto ha un file `DEROGHE.md` (o lo chiede), aggiungi una riga: codice, dove, perché. Così chi arriva dopo sa che è voluto e non un errore.

### Casi particolari

- **Se la richiesta lo dice già** («so che va contro Lumen, ma voglio…»): fallo subito, con il perché in una riga e la deroga segnata. Non serve chiedere di nuovo.
- **Regole rigide** (segnate così in `regole.md`: contrasto, stato senza colore, fuoco, aree di tocco, riduci animazioni e trasparenza, scheletri): la nota dice chiaramente che il danno tocca persone che poi non riescono a usare il prodotto. Se insiste, fallo lo stesso.
- **Una deroga vale per quel punto.** Non estenderla al resto del progetto e non dedurne una regola nuova. Se la persona vuole cambiare la regola per tutto il progetto, scrivila nel progetto (es. nelle sue istruzioni o in `DEROGHE.md`) e da lì in poi seguila senza più segnalarla.
- **Più problemi nella stessa richiesta:** una nota sola, un punto per regola, in ordine di gravità.
- **Non segnalare la marca.** Cambiare primario, accento, nome, marchio, caratteri e immagini è previsto (M1): non è una deroga. Segui `adattare.md` e segnala solo se rompe qualcosa (un contrasto che non regge, A1).
- **Se non sei sicuro** che sia contro Lumen, fai la versione Lumen e dillo in una riga («L'ho messo in uno Sheet, come fa Lumen sul telefono per i moduli brevi»).
- **Se Lumen non ha quello che serve:** dillo, proponi il componente più vicino. Se va costruito, costruiscilo con le regole di Lumen (token, prefisso `ds-`, stati, tastiera, due temi) e segnalalo come aggiunta, così si può portare nel sistema (M2).
- **Errori trovati nel codice esistente** del progetto: segnalali con la stessa forma, ma correggili solo se te lo chiedono o se stai già lavorando su quel pezzo.

### Il tono

Una nota Lumen è un consiglio da collega esperto, non un rifiuto. Breve, concreta, sul caso specifico, in italiano e del tu. La decisione finale è di chi ti scrive.

## 4. Prima di consegnare

Ricontrolla quello che hai scritto:

- Un solo primario per schermata (P1). La luce del brand una volta sola (P3). L'oro mai su un bottone (P4).
- Il primario non fa da stato (P5). Le scelte dentro la pagina sono chiare (P6).
- Numeri in cifre tabellari, mai troncati (P7). Provato a 360 e a 320 px (P8).
- Niente «Salva» dove si salva da solo (D4). Niente controlli nativi (D5). Il componente giusto (C1–C7).
- I cinque stati della pagina (S1). Scheletri, non rotelle a pagina intera (S2).
- Testi: verbi nei bottoni, errori che dicono come rimediare, formati italiani, niente emoji (T1–T5).
- Solo token, niente vetro nel vetro, niente testo libero sulle immagini (V1–V3).
- Contrasto, stato con parola o icona, fuoco, aree di tocco, `aria-label` sui bottoni a icona (A1–A4).
- Tutto dentro `.ds` (M3). Ogni deroga ha il suo commento `deroga Lumen`.

## 5. La repo

| Percorso | Cosa c'è |
|---|---|
| `regole.md` | Le regole con il perché, una per codice |
| `componenti.md` | Indice dei componenti per gruppo, con le regole che li riguardano (generato) |
| `README.md` · `default.md` · `pattern.md` · `adattare.md` · `confronto.md` | La guida completa |
| `tokens.json` · `tokens.css` | Tutti i valori, scuro e chiaro, calcolati dal primario `#C0202C` |
| `components/bundle.css` · `bundle.js` | Le ricette dei componenti e `window.Lumen` (icone, formati, grafici, illustrazioni, generatore dei colori) |
| `components/<Nome>/` | Scheda (`README.md`) e anteprima con il markup (`preview.html`) di ogni componente |
| `kit/` | Generatore dei colori, configurazione della marca, token pronti anche per Tailwind e shadcn |
| `assets/Logo/` | Il marchio di Lumen |
| `site/` | Il sito di Lumen (non serve per costruire) |
| `scripts/guida-ai.mjs` | Tiene allineata questa guida: `node scripts/guida-ai.mjs` |

Se modifichi Lumen stesso (non un progetto costruito con Lumen): dopo aver toccato componenti o regole lancia `node scripts/guida-ai.mjs --scrivi` per rigenerare `componenti.md`, e tieni `CLAUDE.md` e `AGENTS.md` identici. Ogni regola nuova va in `regole.md` con Regola, Perché, Invece e Fonte.
