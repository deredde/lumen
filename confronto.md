# Confronto con i grandi design system

La lista di partenza: cosa offrono Material 3, Carbon (IBM), Atlassian, Polaris (Shopify) e Ant Design, cosa aveva Lumen prima di questa versione e cosa è stato aggiunto. «sì» vuol dire che il sistema ha un componente dedicato, «in parte» che lo copre con un altro componente o solo come schema, «—» che non c'è.

Nella colonna **Lumen**: **c'era** (dalla prima versione), **nuovo** (aggiunto in questa versione, con il nome della scheda) oppure **dopo** (rimandato, con il motivo in fondo). Ogni voce nuova vale per telefono e desktop: dove cambia forma, la scheda lo dice.

## Azioni

| Componente | M3 | Carbon | Atlassian | Polaris | Ant | Lumen |
|---|---|---|---|---|---|---|
| Bottone primario, secondario, testo | sì | sì | sì | sì | sì | c'era · `Button` |
| Bottone grande, fantasma, su vetro, sulla luce del brand | in parte | in parte | in parte | in parte | in parte | nuovo · `Button` |
| Bottone con icona, interruttore, preferito | sì | sì | sì | sì | sì | c'era, ampliato · `IconButton` |
| Gruppo di bottoni, bottone diviso | sì | sì | sì | sì | sì | nuovo · `ButtonGroup` |
| Bottone d'azione flottante (FAB), esteso | sì | — | — | — | sì | nuovo · `Fab` |
| Contatore su icona e voce | sì | sì | sì | sì | sì | nuovo · `Count` |

## Campi e inserimento

| Componente | M3 | Carbon | Atlassian | Polaris | Ant | Lumen |
|---|---|---|---|---|---|---|
| Campo di testo con etichetta, aiuto, errore | sì | sì | sì | sì | sì | c'era · `TextField` |
| Prefisso, suffisso, icona, cancella, contatore | sì | in parte | sì | sì | sì | nuovo · `TextField` |
| Password con mostra e forza | in parte | sì | in parte | — | sì | nuovo · `PasswordField` |
| Ricerca con suggerimenti (autocompletamento) | sì | sì | sì | sì | sì | nuovo · `SearchField` |
| Tendina disegnata, combobox, scelta multipla | sì | sì | sì | sì | sì | nuovo · `Select` |
| Etichette nel campo (tag input) | sì | in parte | sì | sì | sì | nuovo · `TagInput` |
| Numero con più e meno | — | sì | — | sì | sì | nuovo · `Stepper` |
| Importo che si formatta da solo, percentuale | — | — | — | in parte | in parte | nuovo · `AmountField` |
| Telefono con prefisso del paese | — | — | — | — | — | nuovo · `PhoneField` |
| Carta di pagamento (numero, circuito, scadenza, codice) | — | — | — | — | — | nuovo · `CardField` |
| IBAN, codice fiscale, partita IVA, CAP, data | — | in parte | — | — | — | nuovo · `FormattedFields` |
| Codice a celle (OTP, PIN) | — | — | — | — | sì | nuovo · `OtpField` |
| Area di testo con contatore | sì | sì | sì | sì | sì | c'era, ampliato · `TextField` |
| Cursore singolo e doppio (range) | sì | sì | sì | sì | sì | nuovo · `Slider` |
| Voto a stelle | — | — | — | — | sì | nuovo · `Rating` |
| Caricamento file (trascina, avanzamento, errore) | — | sì | in parte | sì | sì | nuovo · `FileUpload` |
| Interruttore, casella, radio | sì | sì | sì | sì | sì | c'era · `Choices` |
| Casella a stato misto | sì | sì | sì | sì | sì | nuovo · `Choices` |

## Scelte grandi e percorsi

| Componente | M3 | Carbon | Atlassian | Polaris | Ant | Lumen |
|---|---|---|---|---|---|---|
| Schede a pillola (segmentato) | sì | sì | — | sì | sì | c'era · `Segmented` |
| Carta di selezione (radio e casella su carta) | — | sì | — | in parte | in parte | nuovo · `SelectionCard` |
| Tessere con icona, scelte con immagine | — | sì | — | — | — | nuovo · `SelectionCard` |
| Metodo di pagamento e spedizione come scelte | — | — | — | in parte | — | nuovo · `SelectionCard` |
| Piani di abbonamento | — | — | — | — | — | c'era · `PlanCard` |
| Tabella di confronto dei piani | — | — | — | — | — | nuovo · `PlanCompare` |
| Passi (stepper) orizzontali | in parte | sì | sì | — | sì | nuovo · `Steps` |
| Passi verticali con descrizione | in parte | sì | — | — | sì | nuovo · `Steps` |
| Passi compatti per il telefono («2 di 4») | in parte | — | — | — | in parte | nuovo · `Steps` |
| Percorso a passi completo (wizard) | — | in parte | — | — | — | nuovo · `CheckoutPage` |

## Date e ore

| Componente | M3 | Carbon | Atlassian | Polaris | Ant | Lumen |
|---|---|---|---|---|---|---|
| Calendario a tendina (giorno) | sì | sì | sì | sì | sì | nuovo · `DatePicker` |
| Intervallo di date con scorciatoie | sì | sì | in parte | sì | sì | nuovo · `DatePicker` |
| Calendario con prezzi o disponibilità sul giorno | — | — | — | — | in parte | nuovo · `DatePicker` |
| Ora a segmenti e a ruota | sì | sì | sì | — | sì | nuovo · `TimePicker` |
| Striscia dei giorni e fasce orarie | — | — | — | — | — | c'era · `Slots` |
| Calendario della settimana | — | — | in parte | — | sì | c'era · `WeekCalendar` |

## Navigazione

| Componente | M3 | Carbon | Atlassian | Polaris | Ant | Lumen |
|---|---|---|---|---|---|---|
| Barra in alto, logo, profilo | sì | sì | sì | sì | sì | c'era · `TopBar` |
| Barra dell'app sul telefono, titolo grande | sì | — | — | — | — | nuovo · `AppBar` |
| Navigazione in basso a pillola | sì | — | — | — | — | c'era, ampliato · `BottomNav` |
| Barra laterale, a sole icone sotto i 1024 | sì | sì | sì | sì | sì | c'era · `Sidebar` |
| Gruppi e voci annidate nella barra laterale | sì | sì | sì | sì | sì | nuovo · `Sidebar` |
| Schede sottolineate con contatori | sì | sì | sì | sì | sì | nuovo · `Tabs` |
| Briciole di pane | — | sì | sì | — | sì | nuovo · `Breadcrumb` |
| Paginazione, punti del carosello | — | sì | sì | sì | sì | nuovo · `Pagination` |
| Ricerca globale (Cmd K) | — | — | in parte | — | — | nuovo · `CommandPalette` |
| Striscia di stato (dal vivo, offline) | — | — | — | — | — | c'era · `StatusStrip` |
| Barra d'azione fissa con prezzo | — | — | — | — | — | c'era · `ActionBar` |

## Sovrapposti

| Componente | M3 | Carbon | Atlassian | Polaris | Ant | Lumen |
|---|---|---|---|---|---|---|
| Sheet dal basso | sì | — | — | — | — | c'era · `Sheet` |
| Foglio d'azione (scelte dal basso) | sì | — | — | — | — | nuovo · `Sheet` |
| Modale e conferma | sì | sì | sì | sì | sì | c'era, ampliato · `Modal` |
| Pannello laterale (drawer) | sì | in parte | sì | — | sì | nuovo · `Drawer` |
| Fumetto (popover) | in parte | sì | sì | sì | sì | nuovo · `Popover` |
| Suggerimento (tooltip) | sì | sì | sì | sì | sì | nuovo · `Popover` |
| Menu d'azione e contestuale | sì | sì | sì | sì | sì | nuovo · `Menu` |
| Toast con «Annulla» | sì | sì | sì | sì | sì | c'era · `Toast` |
| Guida al primo uso (coachmark) | — | in parte | sì | — | sì | nuovo · `Coachmark` |

## Feedback e stati

| Componente | M3 | Carbon | Atlassian | Polaris | Ant | Lumen |
|---|---|---|---|---|---|---|
| Stato a pillola, pallino | sì | sì | sì | sì | sì | c'era · `Status` |
| Avviso nella pagina (4 toni, azioni, chiudi) | — | sì | sì | sì | sì | c'era, ampliato · `Alert` |
| Banner di tutta l'app (rete, versione) | in parte | sì | sì | sì | sì | nuovo · `Banner` |
| Barra di avanzamento, indeterminata | sì | sì | sì | sì | sì | nuovo · `Progress` |
| Anello di avanzamento | sì | — | — | — | sì | nuovo · `Progress` |
| Misura (uso, capienza) | — | — | — | — | — | c'era · `Meter` |
| Scheletro, rotella | sì | sì | sì | sì | sì | c'era · `Loading` |
| Stato vuoto | — | in parte | sì | sì | sì | c'era · `EmptyState` |
| Pagina di esito (riuscito, 404, errore, offline) | — | in parte | in parte | in parte | sì | nuovo · `ResultPage` |
| Centro notifiche | — | sì | in parte | — | — | nuovo · `Notifications` |
| Conto alla rovescia di una prenotazione | — | — | — | — | — | c'era · `Hold` |

## Dati

| Componente | M3 | Carbon | Atlassian | Polaris | Ant | Lumen |
|---|---|---|---|---|---|---|
| Lista in un vetro | sì | sì | in parte | sì | sì | c'era · `List` |
| Riga che scorre con azioni (telefono) | in parte | — | — | — | — | nuovo · `List` |
| Tabella con ordinamento | — | sì | sì | sì | sì | c'era · `DataTable` |
| Selezione, azioni sulle righe scelte, filtri, righe espandibili | — | sì | sì | sì | sì | nuovo · `DataTable` |
| Fisarmonica, FAQ | — | sì | — | sì | sì | nuovo · `Accordion` |
| Elenco di dati (etichetta e valore) | — | sì | — | sì | sì | nuovo · `DescriptionList` |
| Cronologia, tracciamento | — | — | — | — | sì | nuovo · `Timeline` |
| Avatar, gruppo di avatar, anello del piano | in parte | in parte | sì | sì | sì | c'era · `Avatar` |
| Bacheca (kanban) | — | — | in parte | — | — | nuovo · `Board` |
| Conversazione e commenti | — | — | sì | — | — | nuovo · `Chat` |
| Classifica, podio, premi | — | — | — | — | — | c'era · `Leaderboard` |
| Albero | — | sì | sì | — | sì | dopo |

## Carte

| Componente | M3 | Carbon | Atlassian | Polaris | Ant | Lumen |
|---|---|---|---|---|---|---|
| Carta media con copertina e data a timbro | sì | sì | in parte | sì | sì | c'era · `MediaCard` |
| Carta orizzontale | sì | in parte | — | in parte | sì | nuovo · `HorizontalCard` |
| Carta prodotto (preferito, voto, aggiungi) | in parte | — | — | — | — | nuovo · `ProductCard` |
| Profilo con copertina e numeri | — | — | in parte | — | in parte | nuovo · `ProfileCard` |
| Carosello | sì | — | — | — | sì | nuovo · `Carousel` |
| Carta da collezione, ticket, ricevuta | — | — | — | — | — | c'era · `FeatureCard`, `Ticket` |

## Intestazioni di pagina e sezioni

| Componente | M3 | Carbon | Atlassian | Polaris | Ant | Lumen |
|---|---|---|---|---|---|---|
| Intestazione semplice con azioni | sì | sì | sì | sì | in parte | nuovo · `PageHeader` |
| Con briciole, metadati, stato e schede | — | sì | sì | sì | in parte | nuovo · `PageHeader` |
| Con copertina sulla luce del brand o su immagine | — | — | — | — | — | nuovo · `PageHeader` |
| Dettaglio di una persona (avatar grande) | — | — | in parte | in parte | in parte | nuovo · `PageHeader` |
| Saluto della dashboard con riepilogo | — | — | — | — | — | nuovo · `PageHeader` |
| Testata di sezione con «Vedi tutto» e strumenti | in parte | in parte | in parte | sì | in parte | c'era, ampliato · `SectionHeader` |
| Vetrina in pagina (hero) | — | — | — | — | — | c'era · `Hero` |
| Hero di landing (centrato, diviso) | — | in parte | — | — | — | nuovo · `LandingHero` |
| Griglia dei vantaggi, loghi, testimonianze, numeri | — | in parte | — | — | — | nuovo · `LandingSections` |
| Banda d'invito con iscrizione | — | — | — | — | — | nuovo · `LandingSections` |
| Piè di pagina | — | in parte | — | in parte | — | nuovo · `Footer` |

I cinque sistemi sono pensati per prodotti, non per pagine pubbliche: per le sezioni di landing il riferimento sono stati i kit di marketing (Carbon for IBM.com, Tailwind UI). Lumen le ha perché è il sistema con il carattere per farle.

## Grafici

| Tipo | M3 | Carbon | Atlassian | Polaris | Ant | Lumen |
|---|---|---|---|---|---|---|
| Linee e aree, con confronto tratteggiato | — | sì | — | sì | sì | nuovo · `LineChart` |
| Barre verticali, raggruppate, impilate | — | sì | — | sì | sì | nuovo · `BarChart` |
| Barre orizzontali con etichetta | — | sì | — | sì | sì | nuovo · `BarList` |
| Ciambella | — | sì | — | sì | sì | nuovo · `DonutChart` |
| Lancetta (gauge) | — | sì | — | — | sì | nuovo · `Gauge` |
| Numero con andamento (sparkline, variazione) | — | in parte | — | sì | sì | nuovo · `StatCard` |
| Mappa di calore | — | sì | — | — | sì | nuovo · `Heatmap` |
| Dispersione e bolle | — | sì | — | — | sì | nuovo · `ScatterChart` |
| Imbuto | — | in parte | — | sì | sì | nuovo · `FunnelChart` |
| Ragnatela (radar) | — | sì | — | — | sì | nuovo · `RadarChart` |
| Palette categorica e sequenziale | — | sì | — | sì | sì | nuovo · token `chart-1…8`, `chart-seq-1…5` |
| Mappe, Sankey, candele, albero a riquadri | — | sì | — | in parte | sì | dopo |

## Rimandati, e perché

- **Lista di trasferimento e cascata di scelte** (Carbon, Ant): servono ai gestionali, che sono il campo di STC. Se un progetto Lumen ne ha bisogno, si parte da `TreeView`, `List` e `Combobox` con le stesse regole.
- **Editor di testo ricco e selettore di colore libero:** dipendono dalla libreria che il progetto userà (Tiptap, Lexical). Lumen dà i colori e i campi intorno.
- **Mappe, Sankey, candele, albero a riquadri:** si fanno con una libreria di grafici (ECharts, Visx) leggendo `chart-1…8` e `chart-seq-1…5`; i tipi di base sono in `Lumen.chart`.
- **Tabella virtualizzata con migliaia di righe:** comportamento della libreria del progetto (TanStack Table); l'aspetto è quello di `DataTable`.

## Da STC

Tutto quello che STC aveva e Lumen no, rifatto con il vetro e la luce di Lumen:

- **Componenti (24):** Combobox, InlineEdit, CopyField, PinPad, ColorSwatches, DateRangePicker, WeekdayPicker, Popconfirm, HoverCard, TypeToConfirm, SaveBar, OnboardingChecklist, TreeView, ColumnMapper, StatusPath, VerticalTabs, il gruppo **Account e impostazioni** (SettingRow, NotificationMatrix, UsageMeter, UpgradeCard, IntegrationCard, PassCard, PaymentMethod) e ComboChart.
- **Pagine (2):** SettingsPage e ListPage.
- **Illustrazioni:** 68 disegni in 10 gruppi (le 66 di STC più `booking-ok` e `tickets-empty`), con `Lumen.ill`.
- **Attese:** le 38 di STC in sei famiglie, con la sfera, lo scheletro di vetro e l'avvio sulla luce del brand.

Il resto di STC c'era già in Lumen con un altro nome: Choices (interruttori, caselle, scelte), SelectionCard (scelte a schede), Stepper (quantità), DataTable (tabelle), Board (kanban), Sheet e ActionSheet, Avatar (gruppi), Status e Tag, DescriptionList, Heatmap, LineChart con area e BarChart impilato.

## Il conto

Il sistema di partenza, nato per un'app di eventi e community, aveva 38 famiglie di componenti, quasi tutte per eventi e community. Ora ne ha 114 in 13 gruppi, più le fondamenta (colore, materiali, icone), 68 illustrazioni, 38 attese e 10 pagine complete: home, dettaglio, checkout a passi, conferma, primo avvio, accesso, dashboard, landing, impostazioni ed elenco con filtri. Dei componenti che hanno almeno tre dei cinque sistemi di riferimento, manca solo la lista di trasferimento, per scelta.
