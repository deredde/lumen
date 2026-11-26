# SettingRow
La riga di un'impostazione: cosa fa, a destra il controllo.

**Cosa passi:** `ds-settings` (vetro) con `ds-settings__head` e le righe `ds-setting`: `ds-setting__text` (titolo e `t-meta`) e `ds-setting__end` (Switch, Select, valore con freccia, bottone). `ds-setting--danger` per le azioni pericolose.

**Regole**
- Il titolo dice cosa succede quando è acceso.
- Gli interruttori salvano subito con un Toast; le altre righe aprono un Sheet.
