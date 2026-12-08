---
description: >-
  Zjisti, jak v ExecutableItems fungují targetCommands, targetConditions a
  placeholdery cílového hráče u aktivátorů s hráčem jako cílem.
source_hash: 8f10e4518745e33e
translated_at: '2026-12-08T14:45:14.520Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
import CustomTag from '@site/src/components/CustomTag';

### targetCommands

Commands je seznam příkazů, které se spouští z konzole, když aktivátor splní všechny podmínky a požadavky. Můžeš zde používat vanilla příkazy, příkazy SCore i příkazy jiných pluginů.

* Všechny řádky příkazů v tomto seznamu příkazů se nejprve zpracují placeholdery z pluginů Ssomar a potom přes PAPI.
  * Doporučuje se podívat na [Placeholders](/tools-for-all-plugins-score/placeholders), abys zjistil, jaké placeholdery můžeš použít u jednotlivých aktivátorů.
* U příkazů existují tři typy cílů entit
  * Player: je to hráč/uživatel, který spustil aktivátor na ExecutableItem.
  * Target: je to hráč, který je cílem/nepřítelem zapojeným do aktivátoru.
  * Entity: je to entita/mob/nepřítel zapojený do aktivátoru.
* Info: Target commands je seznam příkazů, které se za normálních okolností spouští proti cíli, když se aktivátor spustí.
  * To znamená, že pokud obsahuje příkaz SCore DAMAGE 5 a je v targetCommands, poškození se aplikuje na cíl/nepřítele zapojeného do aktivátoru.
  * Je to „za normálních okolností spouštěno proti hráči“, protože to platí pro příkazy SCore. Pamatuj, že můžeš použít i příkazy jiných pluginů nebo vanilla příkazy, takže pokud přidáš „effect give %player% strength 5 5“, i když je v targetCommands, zpracování placeholderů aplikuje cooldown na %player%. Pokud chceš tento příkaz aplikovat na cíl, použij %target%. Více informací najdeš v [Placeholders](/tools-for-all-plugins-score/placeholders)
  * Seznam targetCommands najdeš zde -> [Příkazy pro hráče a cíl](/tools-for-all-plugins-score/custom-commands/player-and-target-commands)
* Příklad:

```yaml
activators:  
  activator1: # Activator ID, you can create as many activators on the activator    
    option: PLAYER_HIT_PLAYER
    targetCommands:
    - SEND_MESSAGE &eHey %target% you have been hit by %player%
    - effect give %target% slowness 5 5 true
    - SEND_MESSAGE &7Your feets are heavier than before, eh ?
```

* Je důležité pochopit, že pokud má tvůj aktivátor také hráče, můžeš použít playerCommands, takže můžeme mít například:

```yaml
activators:  
  activator1: # Activator ID, you can create as many activators on the activator    
    option: PLAYER_HIT_PLAYER
    playerCommands:
    - SEND_MESSAGE &eYou have hit %target%, he cant pick up items in 5 seconds
    targetCommands:
    - SEND_MESSAGE &eHey %target% you have been hit by %player%, in 5 seconds you can't pick up items
    - CANCEL_PICKUP time:100
```

### targetConditions

* Typ kategorie aktivátoru: PLAYER\_TARGET
* Info: Funkce pro aktivátory, které zahrnují cílového hráče. Zde můžeš nastavit podmínky pro zapojeného cílového hráče.
* [Podmínky cíle](/tools-for-all-plugins-score/custom-conditions/player-and-target-conditions.md)

### Target player placeholders

Pokud je druhým účastníkem události hráč, můžeš v konfiguraci svého aktivátoru (příkazy, podmínky a další) použít [placeholdery cílového hráče](/tools-for-all-plugins-score/placeholders#-player-placeholders)
