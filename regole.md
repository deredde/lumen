# Regole di Lumen, con il perché

Tutte le regole di Lumen in un posto solo. Ognuna ha un codice, la regola, **perché** Lumen la vuole così e cosa fare **invece** quando una richiesta va contro.

Questo file serve soprattutto alle AI che costruiscono con Lumen (vedi `CLAUDE.md` e `AGENTS.md`), ma vale per tutti. Quando una richiesta va contro una regola, si cita il codice e si spiega il perché. Se chi chiede insiste, si fa, e si segna la deroga.

- **Fonte** dice dove la regola è scritta per intero.
- Le regole segnate **rigida** toccano accessibilità o leggibilità: una deroga lì fa danni a chi usa il prodotto, non solo all'aspetto. Si possono derogare lo stesso, ma l'avviso va dato con più chiarezza.
- La **marca** (primario, nome, marchio, caratteri, immagini) si cambia liberamente: non è una deroga. Vedi M1.

Codici: **P** principi · **D** di serie e comportamenti · **C** quale componente · **S** stati · **T** testi e formati · **V** aspetto e materiali · **A** accessibilità · **M** marca e codice.

---

## P · Principi

### P1 · Un solo bottone primario per schermata
- **Regola:** un solo `ds-btn--primary` per schermata: l'azione per cui la schermata esiste. Le altre sono secondarie piatte (`ds-btn`), fantasma o testo. In una fila il primario va per ultimo, a destra; sul telefono in fondo, a tutta larghezza.
- **Perché:** in Lumen il primario è l'unico riempimento con la sua luce: è il punto più caldo della pagina. Con due primari la luce si divide, l'occhio non sa dove andare e la persona si ferma a leggere invece di agire. Su un telefono, dove si decide col pollice, un'esitazione è una prenotazione persa.
- **Invece:** scegli l'azione principale; le altre in `ds-btn` o `ds-btn--ghost`, quelle rare nel menu ⋯. La primaria della barra in alto e quella dell'apertura fanno la stessa cosa.
- **Fonte:** README › Principi 2 · `components/Button/README.md`

### P2 · Un colore, tutto il sistema
- **Regola:** il progetto sceglie solo il primario. Fondi, testi, vetri, bordi, stati, metalli, grafici e ombre si calcolano da lì con il generatore, mai a mano.
- **Perché:** i 112 colori di ogni tema sono legati tra loro e verificati al contrasto, coppia per coppia. Se ne cambi uno a mano (un fondo «un po' più caldo», un testo «un po' più chiaro»), rompi l'equilibrio che il generatore ha controllato e nessuno se ne accorge finché qualcuno non riesce più a leggere.
- **Invece:** cambia `primary` in `kit/brand.config.json` e lancia il generatore, oppure prova dal vivo con `Lumen.recolor('#…')`. Vedi `Palette`.
- **Fonte:** README › Principi 1 · `adattare.md` › Il generatore

### P3 · La luce del brand una volta per schermata
- **Regola:** `ds-glass--brand`, `ds-moment` e le copertine sulla luce segnano una sola cosa per schermata: la carta del giorno, l'apertura, il momento di conferma.
- **Perché:** la luce del brand è il modo in cui Lumen dice «questa è la cosa che conta adesso». Se ce ne sono due, si annullano: la pagina diventa rossa e basta, e la cosa importante non si distingue più dal resto.
- **Invece:** scegli l'oggetto in evidenza; gli altri su vetro normale (`ds-glass`). In una landing la luce va o nell'apertura o nell'invito finale.
- **Fonte:** README › Principi 4 · `pattern.md` › Le regole che valgono ovunque

### P4 · L'accento è il valore, non un'azione
- **Regola:** `accent` (l'oro) segna ciò che ha valore: premi, piano consigliato, stelle, l'oggetto del cliente. Mai su un bottone, mai per testo lungo.
- **Perché:** l'oro accanto al cremisi è il secondo segnale del sistema. Se finisce su un bottone, compete col primario e la persona non capisce quale delle due cose deve premere; se colora un paragrafo, si legge male e perde il suo senso di «speciale».
- **Invece:** azioni con `ds-btn--primary` o secondarie; per il valore l'accento come testo (`accent`) o come pieno (`accent-fill` con `on-accent`).
- **Fonte:** README › Colore · `components/Button/README.md`

### P5 · Il primario non è uno stato
- **Regola:** il primario resta a navigazione, CTA, carte di selezione scelte e cose dal vivo. Non dice «errore», «attivo» o «pagato».
- **Perché:** con un primario rosso la tentazione è forte: «tanto è rosso, lo uso per gli errori». Ma allora ogni bottone sembra un avviso e ogni avviso sembra un bottone. Gli stati hanno i loro colori, icone e parole (A2).
- **Invece:** `ds-alert` (di serie è l'avviso d'errore) e `ds-status--bad`, con icona e parola. Il rosso d'errore si distingue dal primario per luminosità e icona.
- **Fonte:** README › Principi 5 · README › Colore

### P6 · Ciò che si sceglie dentro una pagina è chiaro
- **Regola:** filtri, giorni, gruppi di bottoni: la scelta fatta è un pieno `ink` su `ground` (crema sullo scuro, scuro sul chiaro). Le schede (`Tabs`) sono l'eccezione: pillola di vetro con la luce del primario dietro.
- **Perché:** se anche le scelte dentro la pagina diventano rosse, il primario non vuol dire più «agisci qui». Il pieno chiaro si vede benissimo, non compete con la CTA e funziona in tutti e due i temi.
- **Invece:** `aria-pressed="true"` su `ds-chip` e `ButtonGroup`: lo stile lo mette la ricetta.
- **Fonte:** README › Principi 5 · `components/ButtonGroup/README.md`

### P7 · I numeri sono numeri
- **Regola:** prezzi, orari, codici e conteggi hanno le cifre tabellari (`tnum`, `t-num-*`, `t-code`). Non si troncano mai: in una riga cede prima il titolo.
- **Perché:** un prezzo tagliato («€ 1.2…») è peggio di nessun prezzo: la persona deve aprire la scheda per sapere quanto spende, o peggio legge un numero sbagliato. Le cifre tabellari tengono i numeri allineati e confrontabili a colpo d'occhio.
- **Invece:** il titolo con i puntini, il numero intero; `t-num-row` nelle liste, `t-num-total` nei totali.
- **Fonte:** README › Principi 7 · `components/List/README.md`

### P8 · Il telefono viene prima
- **Regola:** ogni schermata nasce a 360 px e si allarga. Sul desktop si aggiungono colonne, non si cambia linguaggio. Ogni schermata si prova anche a 320 px.
- **Perché:** le persone che usano un prodotto Lumen (prenotano, comprano, si iscrivono) lo fanno quasi sempre dal telefono, spesso in piedi e con una mano. Una pagina pensata per il desktop e «stretta» dopo ha i bottoni nel posto sbagliato e i testi che vanno a capo male.
- **Invece:** parti dal pattern per telefono in `pattern.md`; da 600 e da 1024 aggiungi colonne con le container query della radice `.ds`.
- **Fonte:** README › Principi 8 · `pattern.md`

---

## D · Di serie e comportamenti

### D1 · Le illustrazioni si muovono
- **Regola:** `data-ill` e `Lumen.ill.render` disegnano illustrazioni già animate. Si fermano solo con `data-play="false"` o con «riduci animazioni»; `data-play="hover"` le muove al passaggio.
- **Perché:** il movimento lento è ciò che fa sentire viva una schermata vuota: dice «non è rotto, qui comparirà qualcosa». Un disegno fermo in un vuoto sembra un errore di caricamento.
- **Invece:** lascia il default. Fermala solo in una lista che ripete la stessa illustrazione piccola su ogni riga.
- **Fonte:** `default.md` §1 · `components/Illustrations/README.md`

### D2 · La variante di serie è quella giusta
- **Regola:** ogni componente ha la sua variante di serie (bottone secondario, vuoto con illustrazione, toast in basso sul telefono e in alto su desktop, modale da 480, illustrazione da 120, tema scuro). Si cambia solo nei casi scritti in `default.md`.
- **Perché:** la variante di serie è quella che funziona nel caso più comune. Cambiarla «per gusto» in un punto rende quel punto diverso da tutti gli altri, e la persona impara due modi per la stessa cosa.
- **Invece:** usa la ricetta senza modificatori; cambia variante solo per il motivo indicato nella tabella di `default.md`.
- **Fonte:** `default.md` §2 · `Lumen.DEFAULTS`

### D3 · Si parte scuri, sulla luce del brand
- **Regola:** senza attributo vale il tema scuro, con la radice `.ds.ds-backdrop`, vetro per carte e navigazione, Inter per testo e titoli. Il chiaro si accende con `data-theme="light"`.
- **Perché:** il vetro e la luce del brand danno il meglio sul fondo scuro: è lì che Lumen ha il suo carattere. Il chiaro c'è ed è curato, ma il sistema parte da dove è più se stesso. La persona poi sceglie dal suo interruttore.
- **Invece:** lascia il default e offri l'interruttore; al primo accesso puoi seguire `prefers-color-scheme`.
- **Fonte:** `default.md` §4 · README › Come si usa

### D4 · Si salva da solo
- **Regola:** campi, interruttori e scelte valgono subito, con un `Toast` che lo conferma. «Salva» compare solo quando si crea qualcosa di nuovo o in un modulo lungo (`SaveBar`).
- **Perché:** con un «Salva» in fondo, chi cambia un'impostazione e chiude la pagina perde la modifica senza accorgersene. Il salvataggio immediato col toast toglie il dubbio «l'ho salvato?».
- **Invece:** `SettingRow` con l'interruttore; `SaveBar` solo per testi lunghi e moduli.
- **Fonte:** `default.md` §6 · `pattern.md` › Impostazioni

### D5 · Niente controlli nativi a vista
- **Regola:** niente `<select>`, `<input type="date">`, `<input type="time">`, caselle o cursori del browser. Si usano `Select`, `DatePicker`, `TimePicker`, `Choices`, `Slider`.
- **Perché:** i controlli nativi cambiano aspetto in ogni browser, non seguono il vetro né il tema, non leggono i formati italiani e rompono il ritmo delle altezze (48, 40, 56). Quelli di Lumen funzionano da tastiera come i nativi e hanno lo stesso aspetto ovunque.
- **Invece:** il componente Lumen equivalente.
- **Fonte:** `default.md` §6 · README › Cosa non si fa

### D6 · Gli overlay escono animati e tengono il fuoco
- **Regola:** `Modal`, `Drawer`, `Sheet`, `Popover` e `Menu` entrano ed escono animati, tengono il fuoco dentro finché sono aperti e lo restituiscono a chi li ha aperti.
- **Perché:** un overlay che sparisce di colpo fa perdere il segno: la persona non sa dove è finita. Il fuoco che torna al bottone di partenza permette a chi usa la tastiera o un lettore di schermo di continuare da dove era.
- **Invece:** usa le ricette e `Lumen.enhance`; non costruire overlay a parte.
- **Fonte:** `default.md` §6 · `components/Modal/README.md`

---

## C · Quale componente

### C1 · Confermare solo ciò che non si disfa
- **Regola:** `Modal` su desktop o un foglio d'azione sul telefono solo per ciò che non si disfa o tocca soldi. Ciò che si può disfare si fa subito e il `Toast` offre «Annulla».
- **Perché:** una conferma per ogni azione abitua a premere «Sì» senza leggere, e il giorno che conta la conferma non protegge più nessuno. Disfare dopo è più veloce e più sicuro che confermare prima.
- **Invece:** azione immediata + `Toast` con «Annulla»; `Modal` con titolo-domanda e bottone col verbo solo per rimborsi, cancellazioni definitive, blocchi. Per una conferma piccola sul posto, `Popconfirm`.
- **Fonte:** `default.md` §3 · `pattern.md` › Creare, confermare, disfare

### C2 · Lavorare su una cosa senza lasciare la pagina
- **Regola:** per creare poco (fino a sei campi) o lavorare su una cosa: `Drawer` da desktop, `Sheet` sul telefono. Per creare tanto: un percorso a passi (`CheckoutPage`).
- **Perché:** aprire una pagina nuova per tre campi fa perdere il contesto (la lista, il filtro, il punto in cui si era). Un percorso a passi invece divide le cose lunghe in pezzi che si capiscono.
- **Invece:** `Drawer` o `Sheet`; oltre sei campi, passi (al massimo cinque).
- **Fonte:** `default.md` §3 · `pattern.md` › Percorso a passi

### C3 · Scegliere: quanti sono e quanto contano
- **Regola:** da 2 a 4 opzioni brevi `Segmented`; da 5 in su `Select` o `Combobox`; scelte che contano (piano, metodo di pagamento, biglietto) `SelectionCard`.
- **Perché:** quattro opzioni in una tendina obbligano ad aprirla per sapere cosa c'è; venti opzioni in un segmentato non ci stanno. Una scelta che costa soldi merita lo spazio per leggere cosa si compra.
- **Invece:** il componente della misura giusta.
- **Fonte:** `default.md` §3 · `components/ButtonGroup/README.md`

### C4 · Sezioni con Tabs, filtri con Segmented
- **Regola:** le sezioni di una pagina si cambiano con `Tabs`; filtri e viste della stessa lista con `Segmented` o i chip.
- **Perché:** le schede cambiano contenuto («Dettagli», «Recensioni»), il segmentato cambia il modo di guardare la stessa cosa («Oggi», «Settimana»). Se si scambiano, la persona non capisce se ha cambiato pagina o solo filtro.
- **Invece:** `Tabs` per le sezioni, `Segmented` per le viste.
- **Fonte:** `default.md` §2 · `components/Tabs/README.md`

### C5 · Il messaggio giusto per la cosa giusta
- **Regola:** `Toast` per l'esito di ciò che hai appena fatto, `Alert` per ciò che blocca questa pagina, `Banner` per ciò che riguarda tutta l'app, `StatusStrip` per ciò che succede ora (tra 20 minuti, offline).
- **Perché:** un errore che blocca il pagamento in un toast sparisce prima che la persona lo legga; una conferma in un banner resta lì per sempre. Ogni messaggio ha la durata della cosa che racconta.
- **Invece:** scegli in base a quanto dura il problema e a chi riguarda.
- **Fonte:** `default.md` §3

### C6 · Prezzo e azione in basso, fermi
- **Regola:** sul telefono ogni pagina che porta a un acquisto ha la `ActionBar` con il prezzo e un solo bottone. Da desktop il riepilogo va in una colonna a destra (`ds-split`).
- **Perché:** il prezzo è la domanda che la persona si fa per prima. Se scorre via, deve risalire per ritrovarlo; se il bottone è a metà pagina, il pollice non lo raggiunge.
- **Invece:** `ActionBar` sul telefono, `aside` fermo da desktop. Se non si può comprare, la barra lo dice e offre l'alternativa.
- **Fonte:** `pattern.md` › Le regole che valgono ovunque · `components/ActionBar/README.md`

### C7 · Feste solo dove si festeggia
- **Regola:** momenti (`ds-moment`), illustrazioni grandi e scintille stanno nelle schermate per il pubblico: conferme, traguardi, vuoti. Nei pannelli di lavoro (`ds-admin`, `ds-dense`) niente feste.
- **Perché:** chi lavora tutto il giorno in un pannello vede la stessa festa cento volte: alla seconda dà fastidio, alla decima rallenta. Lumen è caldo, non rumoroso.
- **Invece:** nei pannelli `ds-dense`, tabelle, stati con icona e parola.
- **Fonte:** README › Cosa non si fa · `components/Leaderboard/README.md`

---

## S · Stati

### S1 · Cinque stati per ogni pagina
- **Regola:** ogni pagina disegna caricamento, vuoto, errore, offline e pieno. Anche se non te li chiedono.
- **Perché:** il pieno è lo stato che si vede meno: la prima volta è vuoto, sul treno è offline, ogni tanto è in errore. Una pagina bianca in uno di questi momenti fa pensare che l'app sia rotta, e la persona chiude.
- **Invece:** `Loading` e `Waits` per il caricamento, `EmptyState` per il vuoto, `ResultPage` o `Alert` con «Riprova» per l'errore, `Banner` o `StatusStrip` per l'offline.
- **Fonte:** `default.md` §5 · `pattern.md` › Stati di ogni pagina

### S2 · Scheletri, non rotelle · rigida
- **Regola:** si aspetta con lo scheletro di vetro della forma vera. La rotella sta solo dentro bottoni e righe. Mai una rotella sola a schermo intero.
- **Perché:** lo scheletro dice cosa arriva e dove: la persona legge già la struttura e l'attesa sembra più corta. Una rotella a schermo intero non dice niente, blocca tutto e, se dura, sembra un blocco. Chi usa un lettore di schermo deve poter sapere che si sta caricando.
- **Invece:** `ds-skel` con la forma della lista o della carta; nel bottone `.is-loading` con il gerundio.
- **Fonte:** `default.md` §3 · `components/Loading/README.md`

### S3 · Le attese hanno i loro tempi
- **Regola:** sotto 300 ms niente; da 300 ms lo scheletro o la rotella nel bottone; da 2 s la frase; da 10 s «Ci vuole più del solito» con «Riprova».
- **Perché:** un lampo di scheletro per 100 ms è peggio dell'attesa: la pagina sembra tremare. Oltre i 10 secondi, invece, la persona ha bisogno di sapere che non è bloccata e di poter fare qualcosa.
- **Invece:** le attese del gruppo **Attese**, con i loro tempi.
- **Fonte:** `default.md` §1 · `components/Waits/README.md`

### S4 · Il vuoto ha sempre un'uscita
- **Regola:** `EmptyState` con illustrazione, una frase che dice cosa non c'è e dove comparirà, e un'azione. Con dei filtri: «Nessun risultato con questi filtri» e «Azzera i filtri».
- **Perché:** un vuoto senza uscita è un vicolo cieco: la persona non sa se ha sbagliato qualcosa o se deve aspettare. L'azione la riporta dove può fare qualcosa.
- **Invece:** `.ds-empty__art` lasciato vuoto prende `folder-empty`; scegli l'illustrazione giusta dal gruppo **Illustrazioni** e aggiungi il bottone.
- **Fonte:** `default.md` §2 · `components/EmptyState/README.md`

### S5 · Offline si legge lo stesso
- **Regola:** senza connessione resta leggibile tutto ciò che è già caricato: biglietti, prenotazioni, tessere. Lo dice un `Banner` o una `StatusStrip`.
- **Perché:** il biglietto serve proprio all'ingresso, dove il segnale non c'è. Se offline la pagina diventa un errore, la persona resta fuori dalla porta con il telefono in mano.
- **Invece:** mostra i dati salvati con lo stato «offline»; disabilita solo ciò che ha bisogno della rete.
- **Fonte:** `pattern.md` › Stati di ogni pagina · `components/ConfirmationPage/README.md`

---

## T · Testi e formati

### T1 · Del tu, frasi brevi, dalla parte di chi usa
- **Regola:** italiano, del tu, frasi brevi, scritte dalla parte di chi usa il prodotto. Lumen è caldo: può festeggiare un traguardo, mai a voce alta.
- **Perché:** chi prenota o paga dal telefono legge di corsa. Una frase lunga o scritta dal punto di vista dell'azienda («La sua richiesta è stata presa in carico») si salta, e si perde l'informazione.
- **Invece:** «Ci vediamo venerdì alle 18:30», non «Prenotazione registrata con successo».
- **Fonte:** README › Voce e testi · `default.md` §7

### T2 · Bottoni con il verbo
- **Regola:** il bottone dice cosa succede: «Prenota», «Paga € 36,00», «Aggiungi al carrello». In attesa il gerundio: «Ti porto al pagamento…». Mai «OK», «Invia», «Conferma» da soli.
- **Perché:** «OK» non dice cosa succede dopo il tocco. «Paga € 36,00» sì: la persona sa quanto spende prima di premere, e non ha sorprese.
- **Invece:** il verbo dell'azione, con l'importo quando ci sono soldi.
- **Fonte:** README › Voce e testi · `components/Button/README.md`

### T3 · Errori che dicono come rimediare
- **Regola:** un errore dice cosa non va e come rimediare: «La carta è stata rifiutata. Prova con un'altra carta o chiama la tua banca». Mai «Errore» da solo, mai «Qualcosa è andato storto».
- **Perché:** «Errore» lascia la persona senza strada: riprova a caso o abbandona. La frase che dice cosa fare la riporta a finire quello che stava facendo.
- **Invece:** il fatto, poi il rimedio, poi il bottone che lo fa.
- **Fonte:** README › Voce e testi · `components/Alert/README.md`

### T4 · Formati italiani
- **Regola:** date `gg/mm/aaaa`, ore a 24 ore `18:30`, importi `€ 1.240,00`, settimana da lunedì. I campi formattano da soli (`Lumen.format`, `data-format`).
- **Perché:** «11/12» può essere l'11 dicembre o il 12 novembre; «6:30 PM» in un'app italiana fa fermare a fare il conto. I formati sbagliati fanno sbagliare le prenotazioni.
- **Invece:** `FormattedFields`, `AmountField`, `DatePicker`; il valore salvato resta pulito, lo script mette spazi e punti.
- **Fonte:** `default.md` §7 · `components/FormattedFields/README.md`

### T5 · Niente emoji, un punto esclamativo al massimo
- **Regola:** niente emoji nell'interfaccia; per vuoti ed esiti ci sono le illustrazioni. Un solo punto esclamativo, nel titolo di un momento, se proprio.
- **Perché:** le emoji cambiano aspetto in ogni sistema, non seguono il primario né il tema e fanno sembrare l'app un messaggio a un amico. I punti esclamativi a raffica tolgono valore al momento che conta davvero.
- **Invece:** un'illustrazione del gruppo **Illustrazioni**; per festeggiare, `t-lead` con una frase sola.
- **Fonte:** README › Voce e testi

---

## V · Aspetto e materiali

### V1 · Solo token
- **Regola:** nei componenti nessun colore, raggio, ombra, spazio o durata scritto a mano. Si usano le variabili di `tokens.css` e le classi `ds-` e `t-`.
- **Perché:** un valore scritto a mano non cambia con il primario né con il tema: con un altro colore o in chiaro diventa una macchia sbagliata. E il contrasto non è più controllato da nessuno.
- **Invece:** il token semantico (`ink-muted`, `fill-raised`, `radius-card`, `dur-…`), mai le scale `primary-50…950` per l'interfaccia.
- **Fonte:** README › Come si usa

### V2 · Niente vetro dentro il vetro
- **Regola:** al massimo 3 o 4 vetri per schermata, mai un vetro dentro un vetro. Dentro il vetro campi e righe sono piatti (`ds-well`, `ds-raised`). Una lista è un solo vetro con i divisori.
- **Perché:** il vetro funziona perché lascia vedere la luce dietro. Due vetri uno sull'altro sfocano due volte: diventano una macchia grigia, il testo perde contrasto e la profondità sparisce.
- **Invece:** un vetro che contiene, dentro superfici piatte.
- **Fonte:** README › Principi 3 · `components/Materials/README.md`

### V3 · Niente testo libero sulle immagini
- **Regola:** le immagini stanno sotto il velo; il testo sta in un vetro o nella metà bassa, sotto la sfumatura (`Hero`, `MediaCard`).
- **Perché:** il testo su una foto si legge solo su quella foto. Con un'altra immagine (più chiara, più mossa) diventa illeggibile, e succede sempre con le foto caricate dai clienti.
- **Invece:** `ds-hero` con il testo in basso, copertine con `--cover`, bottoni `--glass` sopra le immagini.
- **Fonte:** README › Cosa non si fa · `components/Hero/README.md`

### V4 · Movimento senza molle
- **Regola:** pressione a 0,97 in 80 ms, dissolvenze 150, aperture 220 con `ease-out`, pagine 300 con `ease-move`. Niente molle né rimbalzi.
- **Perché:** il rimbalzo diverte la prima volta e stanca dalla seconda; rallenta ogni gesto di qualche centinaio di millisecondi. Lumen si muove come una luce, non come una palla.
- **Invece:** le durate `dur-*` e le curve dei token.
- **Fonte:** README › Forma, spazio e movimento

### V5 · Icone a tratto, che ereditano il colore
- **Regola:** icone a tratto 1,75 su griglia 24, stile Lucide: `Lumen.icon('nome')` o `<svg class="i"><use href="#i-nome"/></svg>`. Ereditano il colore del testo. Misure 24 e 18.
- **Perché:** icone di set diversi (piene, a tratto grosso, colorate) fanno sembrare la schermata incollata da pezzi. Un colore scritto a mano sull'icona non segue il tema.
- **Invece:** le icone di `Icons`; se manca, una di Lucide con lo stesso tratto.
- **Fonte:** README › Iconografia · `components/Icons/README.md`

---

## A · Accessibilità

### A1 · Contrasto verificato · rigida
- **Regola:** `ink` 7:1 su ogni fondo, `ink-muted` 4,5:1, bordi dei controlli e serie dei grafici 3:1. `ink-faint` solo per segnaposto e disabilitato.
- **Perché:** sotto queste soglie una parte delle persone non legge, e al sole sul telefono non legge quasi nessuno. Il generatore controlla ogni coppia: un colore scritto a mano esce dal controllo.
- **Invece:** i token di testo nel loro ruolo; per un primario nuovo, il generatore (P2).
- **Fonte:** README › Colore · `adattare.md` › Il generatore

### A2 · Lo stato si legge senza colore · rigida
- **Regola:** ogni stato ha una parola o un'icona oltre alla tinta.
- **Perché:** una persona su dodici distingue male rosso e verde, e con un primario rosso il rischio di confusione è ancora più alto. Se lo stato è solo un pallino colorato, qualcuno lo legge sbagliato.
- **Invece:** `ds-status` con icona e parola («Confermata»), `ds-alert` con icona e titolo.
- **Fonte:** README › Principi 6 · `components/Status/README.md`

### A3 · Il fuoco si vede · rigida
- **Regola:** ogni elemento che si raggiunge da tastiera ha l'anello di fuoco (`focus-ring`: 2 px di stacco, 2 px di `focus`). Mai `outline: none` senza sostituto.
- **Perché:** chi usa la tastiera o un sistema di accesso naviga a occhio sul fuoco. Senza anello non sa dove si trova, e non può usare il prodotto.
- **Invece:** lascia l'anello delle ricette.
- **Fonte:** README › Forma, spazio e movimento · `default.md` §6

### A4 · Aree di tocco e nomi · rigida
- **Regola:** aree di tocco da almeno 44 (`tap-min`); ogni bottone con sola icona ha `aria-label`; le etichette della `BottomNav` sono parole, mai solo icone.
- **Perché:** sotto i 44 px il pollice sbaglia bersaglio; un bottone senza nome per un lettore di schermo è «bottone» e basta.
- **Invece:** `IconButton` con `aria-label`; `BottomNav` con quattro voci di una parola.
- **Fonte:** README › Forma, spazio e movimento · `components/IconButton/README.md`

### A5 · Riduci animazioni e riduci trasparenza · rigida
- **Regola:** con «riduci animazioni» restano solo le dissolvenze brevi e le illustrazioni si fermano; con «riduci trasparenza» i vetri diventano pieni (`glass-solid`).
- **Perché:** per alcune persone il movimento provoca nausea o mal di testa, e il vetro rende il testo più difficile da leggere a chi vede poco. Le preferenze di sistema vanno sempre rispettate.
- **Invece:** lascia le ricette di Lumen, che lo fanno già; non forzare animazioni con JavaScript.
- **Fonte:** README › Forma, spazio e movimento · `default.md` §1

---

## M · Marca e codice

### M1 · La marca si cambia, il resto resta
- **Regola:** primario, accento automatico o scelto, nome, marchio, caratteri, foto di fondo e copertine si cambiano liberamente (parte A di `adattare.md`). Materiali, componenti, pagine, stati, movimento e voce restano (parte B).
- **Perché:** è così che Lumen serve progetti diversi senza perdere quello che funziona. Cambiare la marca non è una deroga; cambiare il resto sì.
- **Invece:** segui `adattare.md`; segnala solo se la marca rompe qualcosa (contrasto, A1).
- **Fonte:** `adattare.md` › Parte A · Parte B

### M2 · Un componente che manca si aggiunge al sistema
- **Regola:** se serve qualcosa che Lumen non ha, si costruisce con le regole di Lumen (classe `ds-`, solo variabili, stati, tastiera, due temi) e si segnala come aggiunta. Non si scrive a parte nella pagina.
- **Perché:** un pezzo scritto a parte non segue il primario, non ha gli stati e nessuno lo ritrova la volta dopo. Aggiunto al sistema, serve a tutti i progetti.
- **Invece:** guarda il componente più vicino e fai lo stesso; di' che è un'aggiunta.
- **Fonte:** README › Come si usa · `adattare.md` › Parte B

### M3 · Tutto dentro la radice .ds
- **Regola:** ogni pagina sta dentro una radice `.ds` (meglio `.ds.ds-backdrop`). Il layout risponde alla larghezza della radice con le container query (600 e 1024), non alla finestra.
- **Perché:** fuori dalla radice le ricette non hanno il loro contesto: niente font, niente fondo, niente container query. Con le container query la stessa pagina funziona in un pannello stretto come a schermo intero.
- **Invece:** `<div class="ds ds-backdrop">` attorno all'app; il tema sulla radice o su `html`.
- **Fonte:** README › Come si usa · `adattare.md` › In un progetto di codice
