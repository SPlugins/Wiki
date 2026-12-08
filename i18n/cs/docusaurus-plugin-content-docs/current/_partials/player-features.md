---
description: >-
  Vysvětluje playerCommands, playerConditions a placeholdery hráče v
  aktivátorech pluginu ExecutableItems včetně příkazů spouštěných z konzole.
source_hash: 6c1515db5b50e18e
translated_at: '2026-12-08T14:44:46.195Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
import CustomTag from '@site/src/components/CustomTag';

### playerCommands

Commands je seznam příkazů, které se spouštějí z konzole, když se aktivátor spustí a splní všechny podmínky a požadavky. Můžeš zde používat vanilla příkazy, příkazy SCore i příkazy jiných pluginů.

* Ve všech řádcích příkazů z tohoto seznamu se nejprve zpracují placeholdery z Ssomar Plugins a poté se zpracují přes PAPI.
  * Doporučujeme podívat se na [Seznam placeholderů](/tools-for-all-plugins-score/placeholders), kde zjistíš, které placeholdery lze použít u jednotlivých aktivátorů.

* Info: Player commands je seznam příkazů, které se normálně spouštějí na hráči, když se aktivátor spustí.
  * To znamená, že pokud obsahuje příkaz SCore, například: DAMAGE 5, poškození se aplikuje na uživatele ExecutableItem.
    * Dostupné vlastní [příkazy hráče](/tools-for-all-plugins-score/custom-commands/player-and-target-commands.md) ze SCore
  * Můžeš také spouštět příkazy z jiných pluginů nebo vanilla příkazy. Tyto příkazy provede konzole.
    * `minecraft:say Hey`
    * `money give %player% 500`
* Příklad:

```yaml
activators:  
  activator1: # Activator ID, you can create as many activators on the activator    
    option: PLAYER_RIGHT_CLICK
    playerCommands:
    - SEND_MESSAGE &eHey ! I am a message and the player who triggered this activator
      can see it ^^
    - effect give %player% regeneration 5 5 true
    - SEND_MESSAGE &dYou received regeneration :P
```

### playerConditions

* Info: Tyto podmínky můžeš použít u všech typů aktivátorů
* [Podmínky hráče](/tools-for-all-plugins-score/custom-conditions/player-and-target-conditions.md)

### Placeholdery hráče

Když je hlavním aktérem události hráč, můžeš v konfiguraci aktivátoru (příkazy, podmínky a další) použít [placeholdery hráče](/tools-for-all-plugins-score/placeholders#player-placeholders)
