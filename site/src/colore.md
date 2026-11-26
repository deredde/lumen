## Come funziona

Lumen non ha una scala di colori scritta a mano. Ha un generatore: entra un colore, il primario delle CTA, ed escono 112 colori per tema, calcolati in OKLCH. Fondi, vetri, testi, bordi, la luce del brand, l'accento dorato, gli stati, i metalli, le otto serie dei grafici e le scale da 50 a 950. Ogni coppia di testo e fondo viene verificata al contrasto: 4,5:1 per il testo, 3:1 per bordi e grafici.

Scegli un primario qui sopra: si ricalcolano i campioni e le anteprime dei componenti, il resto del sito resta cremisi. Con **Copia token** hai il `tokens.css` completo per quel colore, scuro e chiaro.

## Nel tuo progetto

1. Metti il tuo primario in `kit/brand.config.json`.
2. Lancia `node kit/generator/generate.mjs`: scrive `tokens.css`, `tokens.json`, `tailwind.css` e il rapporto dei contrasti. Se un contrasto non regge, si ferma e te lo dice.
3. Per provare dal vivo, nel browser: `Lumen.recolor('#2563EB')`.

Il rosso dell'errore resta rosso anche con un primario rosso: si distingue per luminosità e per l'icona, mai per il solo colore. Le regole complete per cambiare marca, caratteri e immagini sono in **Adattare a un progetto**.
