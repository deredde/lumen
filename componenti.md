# Componenti di Lumen

<!-- File generato da scripts/guida-ai.mjs --scrivi: non modificarlo a mano. -->

Tutti i 145 componenti, per gruppo, con cosa sono e le regole di `regole.md` che li riguardano. Prima di usarne uno leggi la sua scheda (`components/<Nome>/README.md`); il markup esatto sta nella sua anteprima (`components/<Nome>/preview.html`).

## Fondamenta

| Componente | Cos'è | Regole |
|---|---|---|
| [`Icons`](components/Icons/README.md) | Il set di icone di base: tratto 1,75 su griglia 24, stile Lucide. **Quando:** ovunque serva un'icona. Nei progetti veri si usa Lucide con lo stesso tratto. | V5 |
| [`Materials`](components/Materials/README.md) | I materiali: vetro sottile, vetro spesso, vetro del brand, pieno, pozzetto, rialzo, carta, metallo e il momento. **Quando:** `ds-glass` per carte e liste; `ds-glass--thick` per navigazione, sheet, modali, menu e tendine; `ds-glass--brand` per l'oggetto in evidenza (uno per schermata); `ds-paper` per ticket e ricevute; `ds-metal--gold/silver/bronze` per premi e posizioni; `ds-moment` per le schermate di festa. | V2 |
| [`Palette`](components/Palette/README.md) | Il generatore dal vivo: scegli un primario e tutta l'anteprima si ricalcola, con i contrasti verificati. **Quando:** per provare un colore di marca prima di rigenerare i token (vedi `adattare.md`). | P2 |

## Pagine

| Componente | Cos'è | Regole |
|---|---|---|
| [`CheckoutPage`](components/CheckoutPage/README.md) | Un percorso a passi: acquisto, iscrizione, richiesta. Qui l'acquisto in tre passi. | C2 |
| [`ConfirmationPage`](components/ConfirmationPage/README.md) | Il momento dopo il pagamento: la conferma su tutta la luce del brand, poi il biglietto. | S5 |
| [`DashboardPage`](components/DashboardPage/README.md) | La pagina di apertura di un gestionale, da desktop: barra laterale, saluto, numeri, andamento, ultime cose da fare. | — |
| [`DetailPage`](components/DetailPage/README.md) | La scheda di una cosa da prenotare o comprare: evento, corso, prodotto, luogo. | — |
| [`HomePage`](components/HomePage/README.md) | La home di un'app di prenotazione o di servizio, sul telefono. | — |
| [`LandingPage`](components/LandingPage/README.md) | La pagina pubblica di un prodotto o di un servizio, da desktop (si impila sul telefono). | — |
| [`ListPage`](components/ListPage/README.md) | L'elenco con filtri da desktop: cerca, filtra, scegli, agisci. | — |
| [`OnboardingPage`](components/OnboardingPage/README.md) | Il primo avvio: cosa fa l'app in una schermata, poi le preferenze con scelte a tessera. | — |
| [`SettingsPage`](components/SettingsPage/README.md) | Impostazioni da desktop: sezioni a sinistra, righe a destra, il salvataggio in basso. | — |
| [`SignInPage`](components/SignInPage/README.md) | Accesso e verifica: email, poi codice a celle. Niente password da ricordare, se si può. | — |

## Azioni

| Componente | Cos'è | Regole |
|---|---|---|
| [`Button`](components/Button/README.md) | Il bottone: un verbo che dice cosa succede («Prenota», «Paga € 36,00»). **Quando:** ogni azione che cambia qualcosa. Per andare altrove si usa un link o una voce di navigazione. | P1 · P4 · T2 |
| [`ButtonGroup`](components/ButtonGroup/README.md) | Bottoni uniti in un solo blocco, e il bottone diviso (azione più menu). **Quando:** il gruppo per scelte di vista o di formato con 2–4 opzioni brevi («Lista · Griglia · Mappa»); il bottone diviso quando l'azione principale ha varianti («Pubblica» · «Pianifica»). | P6 · C3 |
| [`Count`](components/Count/README.md) | Il contatore: un numero (o un pallino) su un'icona, una voce o un avatar. **Quando:** solo per ciò che aspetta un'azione (messaggi non letti, notifiche, articoli nel carrello). | — |
| [`Fab`](components/Fab/README.md) | Il bottone d'azione flottante: l'azione che crea, sul telefono. **Quando:** una sola azione di creazione che serve da ogni punto della lista («Nuovo ordine», «Scrivi»). Sul desktop diventa un `ds-btn--primary` nell'intestazione. | — |
| [`IconButton`](components/IconButton/README.md) | Il bottone con sola icona, tondo da 44 (36 con `--sm`). **Quando:** chiudi, indietro, condividi, preferito, altro (⋯). | A4 |

## Campi

| Componente | Cos'è | Regole |
|---|---|---|
| [`AmountField`](components/AmountField/README.md) | L'importo che si formatta mentre si scrive: punto per le migliaia, virgola per i decimali. **Quando:** prezzi, donazioni, ricariche, budget, percentuali. | T4 |
| [`CardField`](components/CardField/README.md) | I dati della carta: numero a gruppi con il circuito riconosciuto, scadenza MM/AA, codice di sicurezza, nome. **Quando:** pagamento con carta, quando il progetto non usa i campi del fornitore (Stripe Elements e simili prendono lo stesso aspetto passando i token). | — |
| [`Choices`](components/Choices/README.md) | Interruttore, casella e radio, con l'etichetta che si tocca. **Quando:** l'interruttore per ciò che vale subito (notifiche, visibilità); la casella per una scelta che si conferma dopo; la radio per una tra poche, quando non servono le carte. | D5 |
| [`ColorSwatches`](components/ColorSwatches/README.md) | La scelta di un colore da una tavolozza: etichette, calendari, profili. | — |
| [`Combobox`](components/Combobox/README.md) | Il campo che suggerisce mentre scrivi: una scelta sola, o più scelte come pillole. **Quando:** liste lunghe (più di 7 voci) dove si sa cosa cercare: città, istruttori, clienti, tag. Fino a 7 voci basta Select. | C3 |
| [`CopyField`](components/CopyField/README.md) | Un valore da copiare con un tocco: codice invito, IBAN, link, codice sconto. | — |
| [`FileUpload`](components/FileUpload/README.md) | Il caricamento di file: l'area da trascinare (o toccare) e le righe con l'avanzamento. **Quando:** documenti, foto, allegati. | — |
| [`FormattedFields`](components/FormattedFields/README.md) | I campi con un formato fisso: IBAN, codice fiscale, partita IVA, CAP, data e ora. **Quando:** dati amministrativi e di fatturazione. | T4 |
| [`InlineEdit`](components/InlineEdit/README.md) | Il testo che si modifica dove sta, senza aprire un modulo. **Quando:** nomi e titoli brevi in una scheda: il nome di una lista, il titolo di un evento, un'etichetta. | — |
| [`OtpField`](components/OtpField/README.md) | Il codice a celle: verifica via SMS o email, PIN. **Quando:** codici brevi a cifre (4–8). | — |
| [`PasswordField`](components/PasswordField/README.md) | La password con «mostra» e, quando la si crea, la forza e le regole. **Quando:** accesso (solo «mostra») e creazione o cambio password (forza e regole). | — |
| [`PhoneField`](components/PhoneField/README.md) | Il telefono con il prefisso del paese a sinistra e il numero a gruppi. **Quando:** ogni numero di telefono. | — |
| [`PinPad`](components/PinPad/README.md) | Il tastierino per il PIN dell'app o della cassa. **Quando:** sblocco dell'app, conferma di un pagamento in sede, accesso del personale al totem. | — |
| [`Rating`](components/Rating/README.md) | Il voto a stelle: da dare (cinque bottoni) o da leggere (piccolo, con il numero). **Quando:** recensioni, valutazioni dopo un servizio. | — |
| [`SearchField`](components/SearchField/README.md) | La ricerca a pillola con i suggerimenti sotto, divisi per gruppo, con la parte trovata in evidenza. **Quando:** in cima alle liste e nella barra in alto. Per la ricerca in tutta l'app usa `CommandPalette`. | — |
| [`Select`](components/Select/README.md) | La tendina disegnata: scelta singola, con ricerca (combobox) o multipla con le caselle. **Quando:** da 5 opzioni in su. Fino a 4 usa `Segmented` o `SelectionCard`; per una scelta che crea etichette usa `TagInput`. | D5 · C3 |
| [`Slider`](components/Slider/README.md) | Il cursore: un valore o un intervallo, con il numero sopra il manico. **Quando:** valori approssimati in un intervallo noto (prezzo da–a, distanza, volume). Per un valore esatto aggiungi i campi accanto. | D5 |
| [`Stepper`](components/Stepper/README.md) | La quantità: meno, numero, più. **Quando:** numeri piccoli e interi (biglietti, ospiti, articoli nel carrello). Per numeri grandi o con decimali usa un campo con `AmountField`. | — |
| [`TagInput`](components/TagInput/README.md) | Le etichette dentro il campo: destinatari, parole chiave, scelte multiple brevi. **Quando:** valori liberi o scelti da un elenco lungo, in numero variabile. | — |
| [`TextField`](components/TextField/README.md) | Il campo di testo: etichetta sopra, aiuto o errore sotto, alto 48. **Quando:** ogni dato scritto. Per i dati con un formato (carta, importo, IBAN, telefono, data) usa le schede dedicate: sono lo stesso campo con `data-format`. | — |

## Scelte e percorsi

| Componente | Cos'è | Regole |
|---|---|---|
| [`PlanCard`](components/PlanCard/README.md) | Il piano di abbonamento: nome, prezzo, vantaggi e un'azione. Il consigliato ha il bordo d'accento. **Quando:** pagine dei piani e upgrade. | — |
| [`PlanCompare`](components/PlanCompare/README.md) | La tabella di confronto dei piani, con la colonna consigliata in evidenza. **Quando:** sotto le `PlanCard`, quando i piani hanno più di 4–5 differenze. | — |
| [`Segmented`](components/Segmented/README.md) | Le schede a pillola: scegliere una vista o un filtro dentro la pagina. **Quando:** 2–4 opzioni brevi che cambiano ciò che si vede sotto («Prossimi · Passati», «Mensile · Annuale»). Per le sezioni di una pagina usa `Tabs`; per i filtri cumulabili i `ds-chip`. | C3 · C4 |
| [`SelectionCard`](components/SelectionCard/README.md) | La scelta grande: tutta la carta è il bersaglio, con titolo, descrizione e prezzo. Radio o casella vera dentro. **Quando:** quando ogni opzione ha bisogno di spiegazione o di un prezzo: spedizione, metodo di pagamento, piano, tipo di account, interessi all'iscrizione, varianti di prodotto. | C3 |
| [`Steps`](components/Steps/README.md) | I passi di un percorso: orizzontali da tablet in su, compatti sul telefono, verticali in una colonna. **Quando:** percorsi da 3 a 6 passi (checkout, iscrizione, configurazione, onboarding). Oltre i 6, raggruppa. | — |

## Date e ore

| Componente | Cos'è | Regole |
|---|---|---|
| [`DatePicker`](components/DatePicker/README.md) | Il calendario: un giorno o un intervallo, con le scorciatoie e, se serve, il prezzo o la disponibilità sotto il giorno. **Quando:** date vicine o in un intervallo (prenotazioni, viaggi, report). Per le date lontane note (nascita) il campo scritto basta (`FormattedFields`). | D5 · T4 |
| [`DateRangePicker`](components/DateRangePicker/README.md) | Un periodo: dal giorno al giorno, con le scorciatoie. **Quando:** report, filtri, soggiorni, pause dell'abbonamento. | — |
| [`Slots`](components/Slots/README.md) | La striscia dei giorni e le fasce orarie con la disponibilità. **Quando:** prenotare un posto, una lezione, un appuntamento. | — |
| [`TimePicker`](components/TimePicker/README.md) | L'ora: a segmenti nel campo (desktop) o a ruota (telefono). Per gli orari a disponibilità usa `Slots`. **Quando:** un'ora libera (sveglia, promemoria, inizio di un evento). | D5 |
| [`WeekCalendar`](components/WeekCalendar/README.md) | La settimana a colonne con i blocchi: eventi, sessioni, prenotazioni, chiusure. **Quando:** agende, sale, turni, palinsesti. Sul telefono diventa la striscia dei giorni e la lista del giorno. | — |
| [`WeekdayPicker`](components/WeekdayPicker/README.md) | I giorni della settimana, per ripetere qualcosa. | — |

## Navigazione

| Componente | Cos'è | Regole |
|---|---|---|
| [`ActionBar`](components/ActionBar/README.md) | La barra d'azione fissa in basso nei dettagli: prezzo a sinistra, un bottone a destra. Su desktop diventa la carta del prezzo nella colonna laterale. **Quando:** pagine di dettaglio con un acquisto o una prenotazione. | C6 |
| [`AppBar`](components/AppBar/README.md) | La barra delle pagine interne sul telefono: indietro, titolo, azioni. Grande: il titolo da 28 sotto, che si riduce nella barra quando si scorre. **Quando:** ogni pagina che non è una delle voci della navigazione in basso. | — |
| [`BottomNav`](components/BottomNav/README.md) | La navigazione in basso a pillola sul telefono, da 3 a 5 voci, con la striscia di stato sopra quando serve. **Quando:** app con sezioni principali; sopra i 1024 diventa `ds-topnav` o `Sidebar`. | A4 |
| [`Breadcrumb`](components/Breadcrumb/README.md) | Le briciole di pane: dove sei, su desktop, sopra il titolo. **Quando:** gerarchie da tre livelli in su (catalogo, impostazioni, documenti). Sul telefono basta l'indietro dell'`AppBar`. | — |
| [`CommandPalette`](components/CommandPalette/README.md) | La ricerca globale (⌘K o «/»): pagine, azioni e oggetti in un posto solo. **Quando:** app con molte sezioni o molti oggetti; si apre da ogni pagina. | — |
| [`Pagination`](components/Pagination/README.md) | La paginazione delle liste lunghe su desktop, e i punti dei caroselli. **Quando:** tabelle e risultati oltre le 50 righe. Sul telefono si carica a scorrimento con «Carica altri». | — |
| [`Sidebar`](components/Sidebar/README.md) | La barra laterale dei pannelli su desktop: marca, voci a gruppi, voci annidate, chi sei in fondo. Sotto i 1024 si riduce a sole icone (72). **Quando:** pannelli di gestione, app con molte sezioni. | — |
| [`StatusPath`](components/StatusPath/README.md) | Il percorso di una cosa che passa di stato in stato: richiesta, ordine, pratica. | — |
| [`StatusStrip`](components/StatusStrip/README.md) | La striscia di stato: ciò che sta succedendo ora, sopra la navigazione in basso (telefono) o sotto la barra (desktop). **Quando:** qualcosa dal vivo o imminente (un evento tra poco, una consegna in arrivo, una sessione in corso), oppure la rete assente. | C5 · S1 · S5 |
| [`Tabs`](components/Tabs/README.md) | Le schede di una pagina, con i contatori di ciò che aspetta. La scheda scelta è una pillola di vetro con dietro due luci del primario che scorrono lente (variante «Deriva»); cambiando scheda la pillola scivola. **Quando:** sotto l'intestazione di una pagina di dettaglio o di una sezione («Panoramica · Ordini 3 · Documenti · Note»). Per filtrare una lista usa `Segmented`. | P6 · C4 |
| [`TopBar`](components/TopBar/README.md) | La barra in alto a pillola, che galleggia: marca a sinistra, profilo a destra; su desktop la navigazione al centro. **Quando:** in ogni pagina principale. | — |
| [`VerticalTabs`](components/VerticalTabs/README.md) | Le sezioni di una pagina lunga in colonna: impostazioni, profilo, scheda di un cliente. | — |

## Intestazioni e sezioni

| Componente | Cos'è | Regole |
|---|---|---|
| [`Footer`](components/Footer/README.md) | Il piede delle pagine pubbliche: marchio, colonne di collegamenti, note legali. | — |
| [`Greeting`](components/Greeting/README.md) | L'apertura di una dashboard o di una home personale: data, saluto, la cosa da sapere oggi. **Quando:** la prima schermata dopo l'accesso. Una volta sola per pagina. | — |
| [`Hero`](components/Hero/README.md) | L'apertura di una pagina di contenuto (evento, luogo, prodotto) sul telefono: immagine o luce del brand che sfuma nello sfondo, titolo sopra. | V3 |
| [`LandingHero`](components/LandingHero/README.md) | La prima sezione di una pagina pubblica: promessa, prova, azione. | — |
| [`LandingSections`](components/LandingSections/README.md) | I blocchi di una pagina pubblica dopo l'apertura, nell'ordine in cui di solito servono. | — |
| [`PageHeader`](components/PageHeader/README.md) | La testata di una pagina interna: dove sei, come si chiama, cosa puoi fare. **Quando:** in cima a ogni pagina di un gestionale o di un'area personale. Sul telefono il suo posto lo prende AppBar. | — |
| [`SectionHeader`](components/SectionHeader/README.md) | Il titolo di un blocco dentro la pagina, con un rimando o gli strumenti del blocco. | — |

## Carte

| Componente | Cos'è | Regole |
|---|---|---|
| [`Carousel`](components/Carousel/README.md) | Il carosello: diapositive a tutta larghezza che scorrono a scatti, punti e frecce sotto. **Quando:** vetrine in cima a una home, galleria di un prodotto. Mai per contenuti che tutti devono vedere. | — |
| [`FeatureCard`](components/FeatureCard/README.md) | La carta da collezione verticale (63:88) con la cornice di metallo: l'oggetto in evidenza, una per schermata. **Quando:** la tessera del cliente, il premio del mese, il prodotto del giorno. | — |
| [`HorizontalCard`](components/HorizontalCard/README.md) | La carta orizzontale: miniatura a sinistra, testo e prezzo a destra. Per liste ricche dove la copertina grande è troppo. **Quando:** risultati di ricerca, carrello, articoli, ricette, alloggi in lista. | — |
| [`MediaCard`](components/MediaCard/README.md) | La carta media: copertina 16:7 che sfuma nel corpo, la data a timbro di carta, le pillole, il prezzo. **Quando:** liste di eventi, corsi, luoghi, articoli. Sul telefono a colonna o in una fila che scorre (`ds-rail`). | V3 |
| [`ProductCard`](components/ProductCard/README.md) | La carta prodotto: immagine quadrata con il preferito, nome, voto, varianti di colore, prezzo e aggiunta rapida. **Quando:** cataloghi, vetrine, consigliati. Griglia a 2 colonne sul telefono, 4 su desktop. | — |
| [`ProfileCard`](components/ProfileCard/README.md) | Il profilo: copertina, avatar sovrapposto con l'anello del piano, nome, una riga, i numeri, le azioni. **Quando:** persone pubbliche nell'app (istruttori, venditori, creator), il proprio profilo. | — |
| [`Ticket`](components/Ticket/README.md) | Il ticket di carta: QR, codice, timbro, taglio tratteggiato con le mezzelune; e il mezzo ticket in lista. **Quando:** biglietti, ricevute, prenotazioni, buoni, carte d'imbarco. | — |

## Sovrapposti

| Componente | Cos'è | Regole |
|---|---|---|
| [`Coachmark`](components/Coachmark/README.md) | La guida al primo uso: un fumetto sulla luce del brand che indica una cosa nuova, con i passi. **Quando:** al massimo 3 passi, la prima volta che una funzione compare. Mai per spiegare l'ovvio. | — |
| [`Drawer`](components/Drawer/README.md) | Il pannello laterale su desktop (440), a tutto schermo sul telefono: dettagli e modifiche senza lasciare la pagina. **Quando:** aprire una riga di una tabella, modificare qualcosa, un carrello rapido. | D6 · C2 |
| [`HoverCard`](components/HoverCard/README.md) | L'anteprima di una persona o di una cosa, al passaggio del mouse o a lungo tocco. **Quando:** nomi di istruttori, clienti, luoghi dentro tabelle e commenti. | — |
| [`Menu`](components/Menu/README.md) | Il menu d'azione (dal ⋯ o da un bottone) e il menu contestuale (tasto destro, pressione lunga). **Quando:** azioni secondarie su un oggetto. Le prime due restano a vista, il resto qui. | D6 |
| [`Modal`](components/Modal/README.md) | La finestra al centro su desktop, larga 480; e la conferma per ciò che non si disfa. **Quando:** conferme, piccoli moduli, accesso. Sul telefono diventa `Sheet`. | D6 · C1 |
| [`Popconfirm`](components/Popconfirm/README.md) | La conferma piccola, attaccata al bottone che l'ha chiesta. **Quando:** azioni che non si disfano ma pesano poco: togliere un membro, rimuovere un metodo di pagamento. Per i soldi o le cose grosse, Modal o ActionSheet. | C1 |
| [`Popover`](components/Popover/README.md) | Il fumetto (un po' di contenuto attaccato a un elemento) e il suggerimento (una riga, al passaggio o al fuoco). **Quando:** il fumetto per spiegazioni con un link o per piccole scelte; il suggerimento solo per dare un nome a un'icona o una scorciatoia. | D6 |
| [`Sheet`](components/Sheet/README.md) | Il pannello dal basso sul telefono, sopra un velo sfocato; e il foglio d'azione per scegliere tra poche azioni. **Quando:** scelte rapide, filtri, accesso quando serve, dettagli brevi. Su desktop diventa `Modal` o `Popover`. | D6 · C2 |
| [`Toast`](components/Toast/README.md) | Il messaggio breve dopo un'azione, con «Annulla» se si può disfare. **Quando:** esito di ciò che si è appena fatto. Per ciò che blocca usa `Alert`, per ciò che riguarda tutta l'app `Banner`. | D4 · C1 · C5 |

## Feedback

| Componente | Cos'è | Regole |
|---|---|---|
| [`Alert`](components/Alert/README.md) | L'avviso dentro la pagina: qualcosa che riguarda questa schermata o questo modulo. **Quando:** un problema che blocca (pagamento rifiutato), un'attenzione (documento in scadenza), un'informazione utile, una conferma che resta. | C5 · S1 · T3 |
| [`Banner`](components/Banner/README.md) | Il banner di tutta l'app, in cima, a tutta larghezza: rete, nuova versione, manutenzione, una promozione. **Quando:** ciò che non riguarda una sola pagina. Uno per volta. | C5 · S1 · S5 |
| [`EmptyState`](components/EmptyState/README.md) | Il vuoto: cosa non c'è, dove comparirà, un'uscita. Di serie con l'illustrazione animata. **Quando:** liste vuote, ricerche senza risultati, filtri troppo stretti. | S1 · S4 |
| [`Hold`](components/Hold/README.md) | Il conto alla rovescia di una cosa tenuta per te (un posto, un carrello, un prezzo). **Quando:** durante il pagamento, quando la cosa scade. | — |
| [`Loading`](components/Loading/README.md) | Lo scheletro della pagina vera e la rotella per le attese brevi. **Quando:** lo scheletro mentre arrivano i dati di una lista o di una carta; la rotella dentro bottoni e righe. | S1 · S2 |
| [`Meter`](components/Meter/README.md) | La misura: quanto è usato un beneficio, quanto è pieno un posto. **Quando:** capienza, crediti, ospiti gratis, spazio. Per un'azione in corso usa `Progress`. | — |
| [`Notifications`](components/Notifications/README.md) | Il centro notifiche: un `Popover` largo su desktop, una pagina sul telefono. **Quando:** ciò che è successo mentre si era altrove. | — |
| [`OnboardingChecklist`](components/OnboardingChecklist/README.md) | I primi passi da fare, con quanto manca. **Quando:** nella home dei primi giorni, finché non è tutto fatto. Poi sparisce da sola. | — |
| [`Progress`](components/Progress/README.md) | L'avanzamento: la barra (determinata o no) e l'anello. **Quando:** caricamenti, invii, traguardi (profilo completo al 64%, 3 lezioni su 5). | — |
| [`ResultPage`](components/ResultPage/README.md) | La pagina di esito: riuscito, errore, pagina inesistente, senza rete, senza permesso. **Quando:** la fine di un percorso o una pagina che non può mostrare il suo contenuto. | S1 |
| [`SaveBar`](components/SaveBar/README.md) | La barra che compare quando ci sono modifiche non salvate. **Quando:** impostazioni e schede lunghe, dove si salva tutto insieme. Se il salvataggio è automatico, al suo posto lo stato «Salvo / Salvato» (vedi le attese). | D4 |
| [`Status`](components/Status/README.md) | Lo stato a pillola e lo stato a pallino. **Quando:** la pillola su carte e righe (uno per carta); il pallino nelle tabelle dense. | A2 |
| [`TypeToConfirm`](components/TypeToConfirm/README.md) | La conferma più forte: si scrive il nome di ciò che si cancella. **Quando:** solo per cancellazioni enormi e definitive: l'account, uno spazio con tutti i dati, una sede. | — |

## Dati

| Componente | Cos'è | Regole |
|---|---|---|
| [`Accordion`](components/Accordion/README.md) | La fisarmonica: domande frequenti, dettagli che si aprono, sezioni lunghe sul telefono. **Quando:** contenuti che non servono a tutti. Mai per nascondere ciò che serve a decidere. | — |
| [`Avatar`](components/Avatar/README.md) | La persona: iniziali o foto, con l'anello che dice il piano; e il gruppo con «+14». **Quando:** chi ha fatto cosa, chi partecipa. | — |
| [`Board`](components/Board/README.md) | La bacheca a colonne (kanban): ordini da preparare, richieste, candidature, progetti. **Quando:** cose che passano da uno stato all'altro e si spostano a mano. Sul telefono una colonna per volta con `Segmented` sopra. | — |
| [`Chat`](components/Chat/README.md) | La conversazione: bolle, giorno, «sta scrivendo», scrittura; e i commenti. **Quando:** messaggi tra persone, assistenza, commenti su un oggetto. | — |
| [`ColumnMapper`](components/ColumnMapper/README.md) | Nell'import da file: quale colonna del file va in quale campo. | — |
| [`DataTable`](components/DataTable/README.md) | La tabella dei pannelli: ricerca e filtri sopra, selezione, ordinamento, righe espandibili, barra delle azioni sulle righe scelte, paginazione sotto. **Quando:** dati da confrontare in colonne, su desktop. Sul telefono la stessa lista diventa `List` con le colonne essenziali. | — |
| [`DescriptionList`](components/DescriptionList/README.md) | L'elenco di dati: etichetta e valore, una coppia per riga (o a griglia). **Quando:** riepiloghi, dettagli di un ordine, contatti, specifiche di un prodotto. | — |
| [`Leaderboard`](components/Leaderboard/README.md) | La classifica: podio di metallo, righe con le bandierine dei primi tre, la propria riga in evidenza, i premi. **Quando:** sfide, community, gamification, vendite di un team. | C7 |
| [`List`](components/List/README.md) | La lista in un solo vetro, con le righe divise da un filo; sul telefono le righe scorrono per rivelare le azioni. **Quando:** elenchi di cose omogenee (ordini, eventi, contatti, impostazioni). | P7 |
| [`Timeline`](components/Timeline/README.md) | La cronologia: tracciamento di un ordine, attività su un oggetto, storia di un account. **Quando:** sequenze di eventi datati. | — |
| [`TreeView`](components/TreeView/README.md) | Cose dentro altre cose: cartelle, sedi e sale, categorie. | — |

## Grafici

| Componente | Cos'è | Regole |
|---|---|---|
| [`BarChart`](components/BarChart/README.md) | Confronto tra categorie o periodi: barre verticali semplici, raggruppate o impilate. | — |
| [`BarList`](components/BarList/README.md) | Classifica con barre orizzontali dietro l'etichetta: sorgenti di traffico, prodotti più venduti, motivi di disdetta. | — |
| [`ChartColors`](components/ChartColors/README.md) | I colori dei grafici vengono dal generatore, come tutto il resto: otto serie distinte e cinque passi di una scala. | — |
| [`ComboChart`](components/ComboChart/README.md) | Due misure diverse sullo stesso tempo: barre per le quantità, linea per il tasso. **Quando:** incassi e tasso di presenza, ordini e valore medio. Due unità diverse, due assi. | — |
| [`DonutChart`](components/DonutChart/README.md) | Parti di un totale, quando le parti sono poche (fino a cinque). Il totale sta al centro. | — |
| [`FunnelChart`](components/FunnelChart/README.md) | I passi di un percorso con quanti arrivano in fondo: dalla visita all'acquisto. | — |
| [`Gauge`](components/Gauge/README.md) | Un valore rispetto a un obiettivo o a un massimo: occupazione, punteggio, obiettivo del mese. | — |
| [`Heatmap`](components/Heatmap/README.md) | Intensità su una griglia: presenze per giorno, ore di punta per giorno della settimana. | — |
| [`LineChart`](components/LineChart/README.md) | Andamento nel tempo: una o più linee, con area sotto, tratteggio per previsioni e confronti. | — |
| [`RadarChart`](components/RadarChart/README.md) | Un profilo su più dimensioni, confrontato con un riferimento: valutazione di un atleta, di un fornitore, di un piano. | — |
| [`ScatterChart`](components/ScatterChart/README.md) | Relazione tra due misure, con la terza nella dimensione della bolla: prezzo e prenotazioni, durata e voto. | — |
| [`StatCard`](components/StatCard/README.md) | Il numero chiave con il suo andamento: valore, variazione, linea minima. | — |

## Account e impostazioni

| Componente | Cos'è | Regole |
|---|---|---|
| [`IntegrationCard`](components/IntegrationCard/README.md) | Un servizio esterno da collegare, con il suo stato. | — |
| [`NotificationMatrix`](components/NotificationMatrix/README.md) | Quali avvisi arrivano e dove: una riga per avviso, una colonna per canale. | — |
| [`PassCard`](components/PassCard/README.md) | La tessera socio: chi sei, che livello, il codice da mostrare all'ingresso. | — |
| [`PaymentMethod`](components/PaymentMethod/README.md) | I metodi di pagamento salvati. | — |
| [`SettingRow`](components/SettingRow/README.md) | La riga di un'impostazione: cosa fa, a destra il controllo. | D4 |
| [`UpgradeCard`](components/UpgradeCard/README.md) | L'invito a passare al piano dopo, sulla luce del brand. **Quando:** quando un limite è vicino o si tocca una funzione del piano dopo. Mai più di una per pagina, mai in un percorso a passi. | — |
| [`UsageMeter`](components/UsageMeter/README.md) | Quanto del piano è stato usato. | — |

## Illustrazioni

| Componente | Cos'è | Regole |
|---|---|---|
| [`IllAccesso`](components/IllAccesso/README.md) | 7 illustrazioni. Si usano con `<div data-ill="nome" data-size="120"></div>` (Lumen.js le disegna) o con `Lumen.ill.render(nome, misura)` (animata di serie). | — |
| [`IllCalendario`](components/IllCalendario/README.md) | 6 illustrazioni. Si usano con `<div data-ill="nome" data-size="120"></div>` (Lumen.js le disegna) o con `Lumen.ill.render(nome, misura)` (animata di serie). | — |
| [`IllDati`](components/IllDati/README.md) | 3 illustrazioni. Si usano con `<div data-ill="nome" data-size="120"></div>` (Lumen.js le disegna) o con `Lumen.ill.render(nome, misura)` (animata di serie). | — |
| [`IllDocumenti`](components/IllDocumenti/README.md) | 12 illustrazioni. Si usano con `<div data-ill="nome" data-size="120"></div>` (Lumen.js le disegna) o con `Lumen.ill.render(nome, misura)` (animata di serie). | — |
| [`IllEsiti`](components/IllEsiti/README.md) | 9 illustrazioni. Si usano con `<div data-ill="nome" data-size="120"></div>` (Lumen.js le disegna) o con `Lumen.ill.render(nome, misura)` (animata di serie). | — |
| [`IllMessaggi`](components/IllMessaggi/README.md) | 9 illustrazioni. Si usano con `<div data-ill="nome" data-size="120"></div>` (Lumen.js le disegna) o con `Lumen.ill.render(nome, misura)` (animata di serie). | — |
| [`IllOrdini`](components/IllOrdini/README.md) | 5 illustrazioni. Si usano con `<div data-ill="nome" data-size="120"></div>` (Lumen.js le disegna) o con `Lumen.ill.render(nome, misura)` (animata di serie). | — |
| [`IllPersone`](components/IllPersone/README.md) | 6 illustrazioni. Si usano con `<div data-ill="nome" data-size="120"></div>` (Lumen.js le disegna) o con `Lumen.ill.render(nome, misura)` (animata di serie). | — |
| [`IllRicerca`](components/IllRicerca/README.md) | 4 illustrazioni. Si usano con `<div data-ill="nome" data-size="120"></div>` (Lumen.js le disegna) o con `Lumen.ill.render(nome, misura)` (animata di serie). | — |
| [`IllSistema`](components/IllSistema/README.md) | 7 illustrazioni. Si usano con `<div data-ill="nome" data-size="120"></div>` (Lumen.js le disegna) o con `Lumen.ill.render(nome, misura)` (animata di serie). | — |
| [`Illustrations`](components/Illustrations/README.md) | 68 disegni per stati vuoti, esiti e messaggi, in 10 gruppi. Vetro smerigliato sopra un alone chiaro del brand: prendono tutto dai token, quindi cambiano con il primario e con il tema. | D1 |

## Attese

| Componente | Cos'è | Regole |
|---|---|---|
| [`WaitFullscreen`](components/WaitFullscreen/README.md) | Solo nei passaggi grandi: aprire l'app, entrare, cambiare sede, pagare. Mai una rotella sola a schermo intero. | — |
| [`WaitInPage`](components/WaitInPage/README.md) | Quando una parte aspetta e il resto si può già usare. | — |
| [`WaitProblems`](components/WaitProblems/README.md) | L'attesa che si allunga, la rete che cade, il lavoro fermato. Mai una pagina bianca. | — |
| [`WaitProgress`](components/WaitProgress/README.md) | Quando si sa quanto manca, lo si dice: percentuale, righe, file, passaggi. | — |
| [`Waits`](components/Waits/README.md) | Le 38 attese di STC, rifatte con il vetro e la luce di Lumen, in sei famiglie: indicatori piccoli, dentro la pagina, scheletri, avanzamento, schermo intero, quando qualcosa non va. | S1 · S3 |
| [`WaitSkeletons`](components/WaitSkeletons/README.md) | Il primo caricamento di una pagina. Ricalcano la forma vera, così niente salta quando arrivano i dati. La luce passa ogni 1,6 s. | — |
| [`WaitSmall`](components/WaitSmall/README.md) | Dentro un controllo o accanto a un testo. Mai più grandi di 24 px, mai da soli in mezzo a una pagina. | — |
