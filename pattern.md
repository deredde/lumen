# Pattern di pagina

Come si mettono insieme i componenti. Ogni pattern ha la sua anteprima completa nel gruppo **Pagine** (telefono o desktop). Lumen nasce per il telefono: i pattern sono scritti da lì, e dicono cosa cambia quando lo spazio cresce.

## Le regole che valgono ovunque

- **La luce del brand si usa una volta per schermata.** O la carta del giorno in home, o l'apertura di una pagina pubblica, o il momento di conferma. Mai due.
- **Il prezzo e l'azione stanno in basso, fermi.** Sul telefono ogni pagina che porta a un acquisto ha la `ActionBar`. Da desktop il riepilogo va in una colonna a destra (`ds-split`).
- **Una primaria per vista.** Le altre azioni sono secondarie, fantasma o nel menu `more`.
- **Il vetro sta sul fondo, non sul vetro.** Una carta di vetro dentro un'altra carta di vetro diventa piena (`fill-raised`).
- **Spazi:** gutter 16 sul telefono, 24 sul tablet, 32 da desktop; tra le sezioni 32 sul telefono, 48 da desktop. Il contenuto si legge in una colonna da 560 (`ds-flow`) o in un contenitore da 1120 (`ds-container`).
- **Le larghezze le decide il contenitore.** Tutto sta dentro `.ds` e reagisce con le container query (600 e 1024), non con la finestra: la stessa pagina funziona in un pannello stretto.

## Home (telefono)

`HomePage`. Dall'alto: AppBar grande con il saluto e l'avatar, StatusStrip se c'è qualcosa tra meno di un'ora, una carta sulla luce del brand con la cosa che conta oggi (abbonamento, saldo, prossimo appuntamento), poi due o tre sezioni: una fila che scorre di carte (`ds-rail` di MediaCard) e una lista (List). In fondo la BottomNav con quattro voci, mai cinque.

Da tablet in su la fila diventa una griglia (`ds-cards`, 2 e poi 3 colonne) e la BottomNav lascia il posto alla TopBar.

## Scheda di dettaglio (telefono)

`DetailPage`. Hero con stato, titolo, una riga di luogo o autore; sopra, l'AppBar trasparente con indietro, condividi e preferito in bottoni di vetro. Sotto: i fatti in pillole (data, durata, luogo), la descrizione in tre righe, chi lo tiene (riga con avatar), i posti con il Meter, le domande in Accordion. In basso la ActionBar con prezzo e «Prenota».

Se non si può prenotare la barra non sparisce: dice perché e offre l'alternativa («Esaurito · Mettiti in lista»).

## Percorso a passi (checkout, iscrizione, richiesta)

`CheckoutPage`. Sul telefono: AppBar con indietro (torna al passo prima, non chiude) e il nome del passo; sotto i tratti dei passi (`ds-progress-steps`, «Passo 2 di 3»); un argomento per passo; scelte grandi (SelectionCard) quando le opzioni sono fino a cinque; il riepilogo richiudibile; la ActionBar con il totale e «Continua». All'ultimo passo il bottone dice cosa succede: «Paga € 45,00», con il lucchetto.

Da desktop: passi orizzontali in testa (`ds-steps`), il modulo a sinistra in una colonna da 560, il riepilogo a destra fermo (`ds-split`, `aside` sticky).

Regole: al massimo cinque passi; i dati restano se si torna indietro; gli errori si mostrano al «Continua», sul campo, e la pagina scorre fino al primo; i campi di carta, IBAN, telefono e importi usano i formati di `Lumen.format` (spazi, punti e maiuscole li mette lo script, il valore salvato resta pulito).

## Conferma (il momento)

`ConfirmationPage`. Dopo un pagamento o un'iscrizione: `ds-moment` a tutto schermo, spunta, titolo corto («Ci sei!»), una riga con data e luogo, il biglietto su carta con codice e QR, «Al calendario» e condividi. È l'unica schermata tutta sulla luce del brand. Niente proposte commerciali qui.

## Primo avvio

`OnboardingPage`. Al massimo tre schermate: benvenuto (cosa fa l'app in una frase, punti di avanzamento), preferenze (tessere a scelta multipla, `ds-ocard--tile`), e solo se serve il permesso per le notifiche spiegato prima di chiederlo. «Salta» sempre in alto a destra. Le autorizzazioni di sistema si chiedono quando servono, non qui.

## Accesso

`SignInPage`. Marchio, titolo, una riga; accesso rapido (Apple, Google) sopra, «oppure», email; poi il codice a sei celle (OtpField) che avanza da solo e accetta l'incolla. Il bottone dice cosa succede («Mandami il codice»). Termini e privacy linkati sotto. Le password, se il progetto le vuole, usano PasswordField con le regole a vista.

## Dashboard (desktop)

`DashboardPage`. `ds-admin`: Sidebar a sinistra (220, sotto i 1024 diventa una barra di icone da 72), contenuto a destra. Dall'alto: saluto o PageHeader con il periodo (Segmented: 7 giorni, 30 giorni, anno) e l'azione principale; quattro StatCard; un grafico largo (LineChart, il periodo attuale pieno e quello prima tratteggiato) accanto a uno stretto (BarList o DonutChart); una DataTable con le cose da fare e «Tutte le …».

I numeri in alto rispondono a «come va?», la tabella a «cosa devo fare?». Un solo periodo per tutta la pagina. Sul telefono non si comprime la dashboard: si mostra la Home.

## Elenco con filtri (desktop)

`ListPage`. PageHeader con il conteggio e «Nuovo …»; barra degli strumenti (`ds-table-tools`) con ricerca, chip dei filtri applicati e «+ Filtro»; DataTable con selezione, testata ferma, righe espandibili; con delle righe scelte compare la barra delle azioni (`ds-bulkbar`); Pagination in fondo. Vuoto senza dati: EmptyState con l'azione che crea il primo. Vuoto con filtri: «Nessun risultato con questi filtri» e «Azzera».

Sul telefono la tabella diventa una List con la riga che scorre per le azioni (`ds-swipe`), i filtri vanno in uno Sheet.

## Pagina pubblica (landing)

`LandingPage`. TopBar (marchio, tre voci, «Accedi», una primaria); LandingHero centrata o divisa; loghi; tre funzioni; numeri; una citazione vera; prezzi (PlanCard e PlanCompare) se servono; invito finale sulla luce del brand con campo e bottone; Footer con P.IVA e link legali.

Letti in fila, i titoli dei blocchi fanno il discorso. La primaria della TopBar e quella dell'apertura fanno la stessa cosa.

## Creare, confermare, disfare

- **Creare poco** (fino a sei campi): Sheet sul telefono, Drawer da desktop. **Creare tanto:** percorso a passi.
- **Disfare** con il Toast («Annulla») tutto ciò che si può disfare. Niente dialog per quelle azioni.
- **Confermare** con Modal (desktop) o ActionSheet (telefono) solo ciò che non si disfa o tocca soldi: titolo-domanda, conseguenza, bottone con il verbo.

## Stati di ogni pagina

Ogni pagina disegna cinque stati: caricamento (scheletri della forma vera, non una rotella: vedi **Attese**), vuoto (EmptyState con l'illustrazione giusta e l'azione: vedi **Illustrazioni**), errore (ResultPage o Alert con «Riprova»), offline (Banner o StatusStrip `--offline`, i biglietti restano leggibili), pieno.

I tempi delle attese: sotto 300 ms niente; da 300 ms scheletro o rotella nel bottone; da 2 s la frase; da 10 s «Ci vuole più del solito» con «Riprova».

## Impostazioni (desktop)

`SettingsPage`. Sidebar, PageHeader, poi le sezioni in VerticalTabs a sinistra e le righe (SettingRow) a destra. Gli interruttori salvano subito con un Toast; i testi con la SaveBar. Sul telefono le sezioni sono una List e ognuna apre la sua pagina.
