# SettingsPage
Impostazioni da desktop: sezioni a sinistra, righe a destra, il salvataggio in basso.

**Come è fatta:** `ds-admin` con la Sidebar; nel contenuto PageHeader, poi due colonne: VerticalTabs (`ds-vtabs--auto`) e una pila di `ds-settings`. In fondo la SaveBar compare solo con modifiche da salvare.

**Sul telefono:** le sezioni sono una List; ogni sezione apre la sua pagina con AppBar e le righe.

**Regole**
- Gli interruttori salvano subito; i campi di testo con la SaveBar.
- Le azioni pericolose in fondo all'ultima sezione, in rosso, con TypeToConfirm.
