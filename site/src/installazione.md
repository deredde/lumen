## Prendi la repo

```bash
git clone https://github.com/deredde/lumen
```

Dentro trovi il README con tutte le regole, `adattare.md` per cambiare marca e colore, `pattern.md` per le pagine tipo, `default.md` per le regole di partenza e `regole.md` con il perché di ognuna.

## Mettilo nel progetto

1. Copia `tokens.css` e la cartella `components/` nel progetto.
2. Carica i due CSS una volta sola, in cima: prima i token, poi le ricette.
3. Carica `bundle.js` se usi icone, campi con formato, grafici o illustrazioni. Non dipende da niente: niente React, niente build.

```html
<link rel="stylesheet" href="lumen/tokens.css">
<link rel="stylesheet" href="lumen/components/bundle.css">
<script src="lumen/components/bundle.js"></script>
```

Poi scrivi le pagine con le classi `ds-` e `t-`, come nelle anteprime. Il markup di ogni componente è nella scheda **Codice**.

```html
<div class="ds ds-backdrop">
  <div class="ds-glass ds-pad-lg">
    <span class="t-label">Giovedì 27 novembre</span>
    <h1 class="t-title-page">Pilates · 18:30</h1>
    <p class="t-meta">Sala B · 6 posti liberi</p>
    <button class="ds-btn ds-btn--primary">Prenota</button>
  </div>
  <div data-ill="tickets-empty"></div>
</div>
```

## In React, Vue o Svelte

Le stesse classi. I componenti del progetto avvolgono le ricette, non le riscrivono: un `<Button>` del progetto mette `ds-btn` e i suoi modificatori. Dopo un cambio di pagina chiama `Lumen.enhance(radice)` per attivare campi e grafici nuovi, e `Lumen.ill.mount(radice)` per le illustrazioni.

## Con Tailwind 4 e shadcn

Importa anche `kit/dist/tailwind.css`: espone i token come colori del tema (`bg-ground`, `text-ink-muted`, `bg-primary`) e mappa le variabili di shadcn su quelle di Lumen.

## Tema scuro e chiaro

Il tema si sceglie con un attributo sulla radice: senza niente è scuro, `data-theme="light"` accende il chiaro. Tutte le ricette lo seguono da sole.
