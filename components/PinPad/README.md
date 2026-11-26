# PinPad
Il tastierino per il PIN dell'app o della cassa.

**Quando:** sblocco dell'app, conferma di un pagamento in sede, accesso del personale al totem.

**Cosa passi:** `ds-pindots` (quattro `<i>`, con un `id`) e `ds-pinpad` con `data-pin="id"` e i bottoni `data-k` (0–9 e `del`). Nella demo il PIN giusto è 2580.

**Regole**
- PIN sbagliato: i punti si scuotono e si svuotano, sotto «PIN non corretto, ti restano 2 tentativi».
- Sempre una via d'uscita: «Usa il Face ID» o «Ho dimenticato il PIN».
