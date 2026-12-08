---
description: >-
  Vysvětluje funkce detailedCommands a registerCommand pro aktivátory s příkazy,
  včetně registrace příkazů na serveru, v pluginu ExecutableItems.
source_hash: dd51810cf51b3bae
translated_at: '2026-12-08T14:43:53.067Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
### detailedCommands

* Info: Funkce pro aktivátory, které pracují s příkazy. Zde můžeš jako podmínku vybrat příkaz, se kterým má aktivátor běžet.
* Příklad:

```yaml
activators:  
  activator1: # Activator ID, you can create as many activator on the activators list    
    option: YOUR_ACTIVATOR_WITH_COMMAND # replace that with the correct activator name
    detailedCommands:
    - customHealCommand
    playerCommands:
    - SEND_MESSAGE &dYou have been healed !
    - REGAIN HEALTH 10
```

### registerCommand

* Info: Hodnota typu boolean, ve výchozím stavu `false`. Pouze pro `PLAYER_WRITE_COMMAND`. Bez ní aktivátor běží, ale příkaz pro server neexistuje: chatový řádek ho zobrazí červeně a server odpoví "Unknown command". S `registerCommand: true` se příkazy z `detailedCommands` zaregistrují na serveru:
  * Už žádné "Unknown command" a na 1.13+ chatový řádek příkaz už nezobrazuje červeně.
  * Doplňování názvu příkazu a slov napsaných za ním pomocí tabulátoru v `detailedCommands` (`/promo summer` a `/promo winter` navrhují `summer` a `winter`).
  * Zaregistrovaný příkaz sám o sobě nic nedělá: aktivátor se stále spustí jen jednou, stejně jako dříve.
  * Nikdy nenahradí existující příkaz (příkaz z Minecraftu nebo jiného pluginu): v konzoli se zobrazí varování, pro tento příkaz se nic nezaregistruje a aktivátor se stále spustí, když je příkaz napsán.
  * Několik aktivátorů (nebo ExecutableItems a ExecutableEvents) může používat stejný příkaz: zaregistruje se jednou.
  * Zaregistrované příkazy sledují configy: aktualizují se po reloadu, uložení v editoru nebo smazání a odeberou se, když se plugin vypne.
  * Aktivátor s `registerCommand: true`, ale bez `detailedCommands` nezaregistruje nic.
* Příklad:

```yaml
activators:
  activator1:
    option: PLAYER_WRITE_COMMAND
    detailedCommands:
    - promo summer
    - promo winter
    registerCommand: true
    playerCommands:
    - SEND_MESSAGE &aPromo: %arg1%
```
