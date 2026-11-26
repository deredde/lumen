# Adattare Lumen a un progetto

Lumen si divide in due parti. La **parte A** è la marca e cambia a ogni progetto: il primario, il nome, i caratteri, le immagini. La **parte B** è tutto il resto (materiali, componenti, pagine, stati, movimento, voce) e resta com'è.

## Parte A: cosa cambia

| Cosa | Dove | Se non lo riempi |
|---|---|---|
| Il primario | `brand.config.json` → `primary` (un colore qualsiasi) | Cremisi `#C0202C` |
| L'accento | `accent`: `"auto"` (oro, il colore del valore; se il primario è già vicino all'oro, il complementare) o un colore | Automatico |
| Il nome e il marchio | `name`; dentro `.ds-brand__mark` il logo in SVG a un colore | La scintilla sul primario |
| I caratteri | `font.sans`, `font.display`, `font.googleFonts` | Inter 400–800 |
| La foto di fondo | `--backdrop-image` su `.ds-backdrop` | La luce del brand (`wash-*`) |
| Copertine | `--cover` su `.ds-mcard__cover`, `.ds-ocard__img`; `--hero-image` su `.ds-hero`, `.ds-pagehead--cover`, `.ds-lhero__art` | Sfumatura del brand |
| Illustrazioni | `.ds-empty__art`, `.ds-result__art`, momenti: le 68 di `Lumen.ill` o quelle del progetto | Le illustrazioni di Lumen, colorate dal primario |
| Icone | lo sprite di `Lumen.icon` (tratto 1,75 su griglia 24, stile Lucide) o un set equivalente | Le circa 90 icone incluse |
| Testi | ovunque, in italiano, voce del README | Esempi neutri |

### Il generatore

Un solo colore entra, 112 colori per tema escono: fondi, vetri, testi, bordi, primario e accento con le loro sfumature, la luce del brand, gli stati, i metalli, otto serie e cinque passi per i grafici, le scale 50–950. Ogni coppia testo/fondo viene verificata (4,5:1 per il testo, 3:1 per i grafici e i bordi dei controlli). Se il primario non regge col suo testo, il generatore ne sposta la luminosità e lo dice. È stato provato su 5.012 primari diversi: nessuna coppia sotto la soglia.

Tre modi per usarlo:

1. **Nel browser, subito:** `Lumen.recolor('#2563EB')` ricolora la pagina dal vivo (lo usa la scheda Palette e il sito). Per provare un colore con il cliente.
2. **Da riga di comando:** `node kit/generator/generate.mjs --primary "#2563EB" dist` scrive `tokens.css`, `tokens.json`, `tailwind.css` e `contrasti.md`. Esce con errore se un contrasto non regge.
3. **A mano, in `tokens.css`:** va bene per ritocchi, non per cambiare il primario (cambierebbe un colore solo, non i 112).

### Scegliere il primario

Va bene quasi tutto. Due cose da sapere: un primario molto chiaro (giallo, lime) prende il testo scuro sopra e la luce del brand diventa più calda; un primario molto scuro (blu notte, grafite) viene schiarito quanto basta per far vedere i vetri. Successo, avviso e informazione si spostano da soli se cadono troppo vicini al primario. Il rosso dell'errore resta rosso anche con un primario rosso: si distingue per luminosità e per l'icona, mai per il solo colore.

## Parte B: cosa resta

Il vetro e la luce del brand, i raggi e le altezze dei controlli, i 114 componenti con i loro stati, le 68 illustrazioni, le 38 attese, le pagine tipo di **Pattern di pagina**, il movimento, la voce. Se un progetto ha bisogno di qualcosa che non c'è, si aggiunge a Lumen con le stesse regole (classe `ds-`, solo variabili, scheda e anteprima), non si scrive a parte.

## Lumen o STC?

| | Lumen | STC |
|---|---|---|
| Carattere | Espressivo: vetro, luce, momenti | Neutro, sobrio |
| Nasce per | App al pubblico, sul telefono | Gestionali da desktop |
| Colore | Tutto da un primario (generatore OKLCH) | Accento a scala fissa |
| Tecnica | CSS + `bundle.js` senza dipendenze | Componenti React |
| Esempi | Prenotazioni, eventi, fitness, negozi, community, landing | CRM, backoffice, contabilità |

Un progetto con due facce (app per i clienti e gestionale per lo staff) può usare Lumen per l'app e la parte desktop di Lumen (`ds-admin`, `ds-dense`) per lo staff, così la marca resta una.

## In un progetto di codice

La cartella `kit/` di questa repo contiene il generatore (`generator/`), la configurazione (`brand.config.json`), le ricette (`css/components.css`), lo script (`js/lumen.js`) e i token pronti (`dist/`). In alternativa usa direttamente `tokens.css`, `components/bundle.css` e `components/bundle.js` dalla radice della repo: sono la versione completa, con illustrazioni e attese.

1. Cambia `kit/brand.config.json` e lancia `node kit/generator/generate.mjs`.
2. Nel CSS globale importa, in quest'ordine: il font, `dist/tokens.css`, `css/components.css`.
3. Carica `js/lumen.js` (o importalo) se usi i campi con formato, i codici, i cursori o i grafici. Senza, tutto il resto funziona.
4. Avvolgi l'app in un elemento `.ds` (è il contenitore delle container query) e metti il tema sulla radice: `<html data-theme="dark">` o `light`. Di serie scuro; al primo accesso segui `prefers-color-scheme`.
5. Scrivi le pagine con le classi `ds-` e `t-` come nelle anteprime. In React, Vue o Svelte si usano le stesse classi: i componenti del progetto le avvolgono, non le riscrivono.

**Con Tailwind 4:** importa anche `dist/tailwind.css`. Espone i token come colori del tema (`bg-ground`, `text-ink-muted`, `bg-primary`…) e mappa le variabili di shadcn (`--background`, `--primary`, `--ring`…) su quelle di Lumen, così i componenti shadcn prendono gli stessi colori.

**Lumen.js in breve:** `Lumen.format.card('4242424242424242')`, `Lumen.check.iban(...)`, `Lumen.chart.line(el, {...})`, `Lumen.recolor('#0D9488')`, `Lumen.icon('calendar')`. I campi si attivano da soli con gli attributi: `data-format="card|expiry|cvc|amount|percent|phone|iban|cf|vat|cap|date|time"`, `data-strength`, `data-count`, `data-reveal`.

## In una chat di design o di codice

Passa il link della repo (https://github.com/deredde/lumen) e dì cosa cambia della parte A. Un esempio da copiare:

```
Usa il design system Lumen come base: https://github.com/deredde/lumen.
Leggi prima CLAUDE.md e regole.md e seguili.
Leggi prima il README, poi «Pattern di pagina» e «Adattare Lumen a un progetto».
Il progetto: <cosa fa, per chi>, soprattutto da telefono.
Parte A (marca), cambia solo questo:
- primario: <colore>; rigenera tutti i colori con il generatore di Lumen (non a mano) e controlla i contrasti nei due temi;
- accento: auto;
- nome: <nome>, marchio: <file SVG o «la scintilla»>;
- caratteri: <famiglia> (o Inter);
- immagini: <foto di fondo, copertine> oppure la luce del brand.
Parte B: tieni tutto com'è (vetro, luce del brand, componenti, pagine tipo, stati, testi in italiano).
Le pagine sono: <elenco, ognuna con il pattern di Lumen più vicino>.
Se una schermata chiede qualcosa che Lumen non ha, dimmelo prima di inventarlo.
```
