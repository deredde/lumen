<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/Logo/logo-scuro.svg">
    <img src="assets/Logo/logo-chiaro.svg" alt="Lumen" width="220">
  </picture>
</p>

# Lumen

Design system espressivo per prodotti che devono avere carattere: vetro, luce del brand e un solo colore da cui si calcola tutto il resto. Ricette CSS, un piccolo script senza dipendenze, illustrazioni animate, attese e regole di scrittura. Tema scuro e chiaro, in italiano.

Sito e documentazione dal vivo: **https://lumen-ds.pages.dev**

## Cosa c'è

| Percorso | Contenuto |
| --- | --- |
| `tokens.json` · `tokens.css` | Tutti i valori (112 colori per tema calcolati dal primario, tipografia, spazi, raggi, vetri, movimento), scuro e chiaro |
| `components/bundle.css` | Le ricette dei componenti: classi `ds-` e stili di testo `t-` |
| `components/bundle.js` | `window.Lumen`: icone, campi con formato, grafici SVG, illustrazioni, generatore dei colori. Nessuna dipendenza |
| `components/<Nome>/` | Scheda (`README.md`) e anteprima con il markup (`preview.html`) di ogni componente |
| `kit/` | Generatore dei colori da riga di comando, `brand.config.json`, token pronti anche per Tailwind 4 e shadcn |
| `assets/Logo/` | Il marchio di Lumen in SVG |
| `adattare.md` · `pattern.md` · `default.md` · `confronto.md` | Adattare Lumen a un progetto, pattern di pagina, regole di default, confronto con i grandi design system |
| `regole.md` · `componenti.md` | Tutte le regole con il perché; indice dei componenti con le regole che li riguardano |
| `CLAUDE.md` · `AGENTS.md` · `llms.txt` | Istruzioni per Claude e le altre AI che costruiscono con Lumen |

## Prova veloce

```html
<link rel="stylesheet" href="tokens.css">
<link rel="stylesheet" href="components/bundle.css">
<script src="components/bundle.js"></script>

<div class="ds ds-backdrop" style="min-height:100vh;padding:24px">
  <div class="ds-glass ds-pad-lg">
    <h1 class="t-title-page">Pilates · giovedì 18:30</h1>
    <p class="t-meta">Sala B · 6 posti liberi</p>
    <button class="ds-btn ds-btn--primary">Prenota</button>
  </div>
</div>
```

Il tema scuro è quello di base; per il chiaro metti `data-theme="light"` sulla radice. Per cambiare colore: `Lumen.recolor('#2563EB')` dal vivo, oppure `node kit/generator/generate.mjs --primary "#2563EB"` per i token definitivi.

## Costruire con Claude o un'altra AI

Lumen ha le istruzioni per le AI già pronte: `CLAUDE.md` (per Claude) e `AGENTS.md` (lo stesso testo, per Cursor, Codex, Copilot e le altre). Dicono cosa leggere, come costruire e cosa fare quando una richiesta va contro Lumen: l'AI lo segnala con il codice della regola e il perché (da `regole.md`), propone la via Lumen e, se insisti, lo fa e segna la deroga nel codice.

- **Claude Code, Cursor, Codex:** clona la repo nel progetto o accanto. `CLAUDE.md` e `AGENTS.md` si leggono da soli.
- **Progetto Claude (claude.ai):** aggiungi la repo da GitHub alle conoscenze del progetto, con almeno `CLAUDE.md`, `regole.md`, `componenti.md`, `README.md`, `default.md`, `pattern.md`, `adattare.md` e le `preview.html` dei componenti che usi. Poi incolla questo nelle istruzioni del progetto:

```
Costruiamo con il design system Lumen, che è nelle conoscenze del progetto.
Prima di tutto leggi CLAUDE.md e seguilo: leggi regole.md per intero e usa solo
classi, componenti e token che esistono in Lumen.
Se ti chiedo qualcosa che va contro una regola di Lumen, prima di farlo dimmelo
con il codice della regola, il perché e la soluzione Lumen. Se insisto, fallo e
segna la deroga nel codice con un commento «deroga Lumen <codice>».
```

---

## Guida

Lumen è il design system espressivo della libreria: vetro, luce del brand e un solo colore che decide tutto il resto. Serve per prodotti che devono avere carattere: app per il pubblico, e-commerce, prenotazioni, eventi, community, fitness, landing di prodotto, pannelli che restano belli anche quando sono densi. Per i gestionali neutri c'è STC.

Leggi questo file per intero prima di disegnare o scrivere codice. Le altre sezioni: **Confronto con i grandi design system** (`confronto.md`, la lista di ciò che c'è e di ciò che manca), **Pattern di pagina** (`pattern.md`) **Adattare Lumen a un progetto** (`adattare.md`) e **Regole di default** (`default.md`), cioè come si parte appena installato. Ogni componente ha la sua scheda in `components/<Nome>/README.md` e un'anteprima dal vivo.

## Come si usa

- Se non scrivi niente vale quanto dice **Regole di default**: tema scuro sulla luce del brand, illustrazioni animate, vuoti con l'illustrazione, toast in basso sul telefono e in alto su desktop. I valori sono in `Lumen.DEFAULTS`.
- I valori stanno in `tokens.json` (compilati in `tokens.css`). Le ricette dei componenti stanno in `components/bundle.css`: classi con prefisso `ds-`, stili di testo con prefisso `t-`. Nei componenti non si scrive mai un colore, un raggio o una durata a mano: si usa il token.
- `components/bundle.js` assegna `window.Lumen`: le icone (`Lumen.icon('search')`), la formattazione dei campi (`data-format="card"` e simili, vedi `TextField`), i grafici SVG (`Lumen.chart.line(...)`), il generatore dei colori (`Lumen.palette.generate({ primary })`) e `Lumen.recolor('#2563EB')` per ricolorare una pagina dal vivo. Non dipende da niente.
- Ogni pagina sta dentro una radice `.ds` (meglio `.ds.ds-backdrop`). La radice è un contenitore CSS: il layout risponde alla sua larghezza, che nella pagina è la finestra.
- Il tema scuro è quello di base. Il chiaro si accende con `data-theme="light"` sulla radice o su `html`. Le pagine piene di vetro e di luce danno il meglio nello scuro.
- Per un progetto di codice c'è il kit in `kit/`: generatore dei colori, `components.css`, `lumen.js` e i token pronti, anche per Tailwind e shadcn (`kit/dist/tailwind.css`). I passi sono in **Adattare Lumen a un progetto**.
- Quando una regola qui non basta, guarda come lo fa il componente più vicino e fai lo stesso. Se manca qualcosa, si aggiunge al sistema con le stesse regole, non si scrive a parte.

## Principi

1. **Un colore, tutto il sistema.** Il progetto sceglie solo il primario delle CTA. Fondi, testi, vetri, bordi, stati, metalli, grafici e ombre si calcolano da lì in OKLCH e ogni coppia viene verificata al contrasto (generatore in `adattare.md`).
2. **Una sola azione primaria per schermata.** Il primario è un riempimento con la sua luce (`ds-btn--primary`); le altre azioni sono secondarie piatte o testo.
3. **Il vetro contiene, dentro il vetro tutto è piatto.** Al massimo 3 o 4 vetri per schermata, mai un vetro dentro un vetro. Una lista è un solo vetro con i divisori.
4. **La luce del brand è per ciò che conta.** `ds-glass--brand`, `ds-moment` e le copertine sulla luce segnano l'oggetto in evidenza, il momento, la cosa che sta succedendo ora. Una per schermata.
5. **Ciò che si sceglie dentro una pagina è chiaro.** Filtri, giorni, gruppi di bottoni: pieno `ink` su `ground` (crema su scuro, scuro su chiaro). Le schede (`Tabs`) sono l'eccezione: la scelta è una pillola di vetro con la luce del primario che scorre lenta dietro. Il primario resta a navigazione, CTA, carte di selezione scelte e cose dal vivo.
6. **Lo stato si legge senza colore.** Ogni stato ha una parola o un'icona oltre alla tinta.
7. **I numeri sono numeri.** Prezzi, orari, codici e conteggi hanno le cifre tabellari (`tnum`, `t-num-*`); non si troncano mai, cede prima il titolo.
8. **Il telefono viene prima.** Ogni componente nasce a 360 px e si allarga; sul desktop si aggiungono colonne, non si cambia linguaggio.

## Voce e testi

Si scrive dalla parte di chi usa il prodotto, con frasi brevi e del tu. Lumen è caldo: può festeggiare un traguardo, mai a voce alta.

- **Bottoni:** il verbo di ciò che succede: «Prenota», «Paga € 36,00», «Aggiungi al carrello». Durante l'attesa il gerundio: «Ti porto al pagamento…».
- **Titoli:** il nome della cosa. Sopra, se serve, un'etichetta maiuscola piccola (`t-label`) con il contesto: «Giovedì 27 novembre».
- **Errori:** cosa non va e come rimediare: «La carta è stata rifiutata. Prova con un'altra carta o chiama la tua banca». Mai «Errore» da solo.
- **Momenti:** una frase sola, in `t-lead`: «Ci vediamo venerdì alle 18:30». Niente punti esclamativi a raffica: uno nel titolo del momento, se proprio.
- **Vuoti:** cosa non c'è, dove comparirà, un'uscita: «Nessun ordine ancora. I tuoi ordini compaiono qui» e «Scopri il catalogo».
- **Formati in italiano:** `gg/mm/aaaa`, ore a 24 ore `18:30`, importi `€ 1.240,00`, settimana da lunedì. I campi formattano da soli (`Lumen.format`).
- Niente emoji nell'interfaccia; per vuoti ed esiti ci sono le illustrazioni di Lumen, o quelle del progetto negli stessi slot (vedi `adattare.md`).

## Colore

Due temi con gli stessi nomi. I valori in `tokens.json` sono quelli del primario di partenza (`#C0202C`, un cremisi): con un altro primario si rigenerano tutti.

- **Fondi:** `ground` dietro tutto; `base` per le schermate piene; `layer-1…3` per strati pieni (menu, righe al passaggio, scheletri). `wash-1…3` sono la luce del brand dietro le pagine senza immagine (`ds-backdrop`).
- **Vetro:** `glass-thin-*` per carte e liste (`ds-glass`), `glass-thick-*` per navigazione, sheet, modali, menu e tendine (`ds-glass--thick`), `glass-solid` quando la trasparenza è spenta, `glass-brand-*` per l'oggetto in evidenza (`ds-glass--brand`). Il bordo del vetro prende luce in alto a sinistra (`edge-light`, dall'accento) e va in ombra in basso a destra (`edge-shade`, dal primario).
- **Piatto nel vetro:** `fill-well` per i pozzetti dei campi, `fill-raised` per secondari, chip e carte di selezione, `fill-hover`, `fill-selected`; divisori `line`, bordi `line-subtle`, bordi dei campi `line-control` (3:1).
- **Testo:** `ink` (7:1 su ogni fondo), `ink-muted` (4,5:1), `ink-faint` solo per segnaposto e disabilitato, `ink-accent` per link e anello di fuoco.
- **Azione:** `primary` con `primary-hi`/`primary-lo` per la sfumatura dei bottoni, `primary-deep` per le grandi campiture e il rosso «distruttivo», `primary-soft` per le scelte fatte, `primary-text` quando il primario deve essere testo, `on-primary` per il testo sopra.
- **Accento:** ciò che ha valore (premi, piano consigliato, stelle, l'oggetto del cliente). `accent` come testo, `accent-fill` come riempimento con `on-accent`. Mai sui bottoni, mai testo lungo.
- **Brand:** `glow-dark`, `glow-mid`, `glow-hot` e `on-brand`: uguali nei due temi, testo sempre chiaro sopra.
- **Carta:** `paper`, `paper-ink`, `paper-accent` per gli oggetti fisici: ticket, ricevute, date a timbro, codici.
- **Metalli:** `gold`, `silver`, `bronze` con `-hi` e `-lo`: podio, posizioni, piani, anelli dell'avatar. Fissi per ogni marca.
- **Stati:** `success`, `warning`, `danger`, `info` (testo e icona), `-fill` (pieno con `on-status`), `-soft` (fondo tenue). Il rosso d'errore resta rosso anche con un primario rosso: si distingue perché è un testo chiaro con l'icona, non un riempimento.
- **Grafici:** `chart-1…8` per le serie (le prime cinque a luminosità uguale, le altre tre più chiare nello scuro e più scure nel chiaro, così non contano sulla sola tinta); `chart-seq-1…5` per le intensità (mappe di calore, imbuti). Ogni serie regge 3:1 sui fondi.
- **Scale libere:** `primary-50…950` e `neutral-50…950` per illustrazioni e casi non previsti.

## Tipografia

Un solo sans serif in due ruoli: `--font-sans` per il testo e `--font-display` per titoli e numeri grandi (di serie Inter per entrambi; per i titoli si può mettere un altro sans, per esempio Manrope o Inter Tight). Gli stili sono classi: `t-display` 40/44 800 per i momenti e la pagina su desktop, `t-title-page` 28/32 700 (uno per pagina), `t-title-section` 20/26 700, `t-card-title` 16/22 600, `t-body` 15/22, `t-meta` 13/18 in `ink-muted`, `t-label` 11/14 maiuscolo spaziato per etichette e intestazioni di tabella, `t-num-hero` 48, `t-num-total` 32, `t-num-row` 17 per i numeri, `t-code` per codici e ID, `t-lead` 22/30 per la frase dei momenti. Le sezioni delle landing usano titoli fino a 60 px (`ds-lhero__title`).

Il testo più piccolo è 11 px. Ogni schermata si prova anche a 320 px. In una riga il testo lungo si tronca coi puntini; prezzi e numeri no. Impaginazione con proprietà logiche, pronta per le lingue da destra a sinistra.

## Forma, spazio e movimento

- **Griglia da 4:** `space-1` 4 · `2` 8 · `3` 12 · `4` 16 · `6` 24 · `8` 32 · `12` 48 · `16` 64.
- **Raggi morbidi:** `radius-xs` 6 · `sm` 10 · `tile` 12 · `btn` 14 (bottoni e campi) · `card` 20 · `sheet` 28 · `pill`. Le barre (navigazione, barra in alto, strisce) sono pillole che galleggiano.
- **Misure:** aree di tocco da 44 (`tap-min`), campi e bottoni da 48 (`control-h`), 40 piccoli, 56 grandi; righe da 68 (44 nei pannelli densi `ds-dense`).
- **Layout:** telefono fino a 599 a 4 colonne con margini 16; tablet da 600 a 8 colonne con margini 24; desktop da 1024 a 12 colonne dentro 1120 con margini 32. Colonna di lettura `flow-max` 560, colonna laterale `side-max` 360, modale 480.
- **Movimento:** pressione a 0,97 in 80 ms (`dur-clack`), dissolvenze in 150, aperture in 220 con `ease-out`, pagine in 300 con `ease-move`, liste a cascata di 30 ms. Niente molle né rimbalzi. Con «riduci animazioni» restano solo le dissolvenze brevi; con «riduci trasparenza» i vetri diventano pieni.
- **Fuoco:** 2 px di stacco nel colore del fondo, poi 2 px pieni di `focus` (`focus-ring`), su ogni elemento che si raggiunge da tastiera.

## Iconografia

Icone a tratto da 1,75 su griglia 24, angoli tondi, nello stile di Lucide (consigliato nei progetti veri). `bundle.js` porta un set di base disegnato su quello stile: `<svg class="i"><use href="#i-search"/></svg>`, oppure `Lumen.icon('search')`. Misure: 24 (`icon`) e 18 (`icon-sm`, classe `i--sm`). Le icone ereditano il colore del testo. Niente emoji come icone.

## Illustrazioni e attese

- **Illustrazioni:** 68 disegni per vuoti, esiti e messaggi (gruppo **Illustrazioni**), animati di serie. Vetro smerigliato sopra un alone chiaro e tenue del brand, bollino di primario, scintille d'accento negli esiti belli. Prendono tutto dai token: cambiano con il primario e con il tema. `<div data-ill="search-empty" data-size="120"></div>` oppure `Lumen.ill.render(nome, misura)`; `data-play="false"` le ferma. Tre misure: 120, 88, 56.
- **Attese:** 38 modi di aspettare in sei famiglie (gruppo **Attese**). Sotto 300 ms niente; da 300 ms lo scheletro di vetro o la rotella nel bottone; da 2 s la frase; da 10 s «Ci vuole più del solito». Il segno di Lumen è la sfera (`ds-orb`): un nucleo di primario che respira in un anello di luce.

## Cosa non si fa

- Testo libero su un'immagine: le immagini stanno sotto il velo, il contenuto in un vetro o sotto la sfumatura.
- Il primario come colore di stato, l'accento su un bottone, due oggetti in luce di brand nella stessa schermata.
- Feste nei pannelli di lavoro: niente momenti, niente illustrazioni dove si lavora; densità alta con `ds-dense`.
- Controlli nativi a vista dove il sistema ne ha uno disegnato (tendine, calendari, cursori, caselle).
