---
description: >-
  Dowiedz się, jak działają playerCommands, playerConditions i placeholdery
  gracza w aktywatorach przedmiotów ExecutableItems.
source_hash: 6c1515db5b50e18e
translated_at: '2026-12-08T14:10:46.881Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
import CustomTag from '@site/src/components/CustomTag';

### playerCommands

playerCommands to lista komend uruchamianych z konsoli, gdy aktywator zostanie wywołany i spełnia wszystkie warunki oraz wymagania. Możesz tu używać komend vanilla, komend SCore i komend innych pluginów.

* Wszystkie linie komend z tej listy są najpierw parsowane przez placeholdery z Ssomar Plugins, a następnie przez PAPI.
  * Zalecamy sprawdzić [Listę placeholderów](/tools-for-all-plugins-score/placeholders), aby zobaczyć, jakich placeholderów możesz użyć w każdym aktywatorze.

* Info: Player commands to lista komend, które zwykle są wykonywane na graczu, gdy aktywator zostaje wywołany.
  * Oznacza to, że jeśli znajduje się tu komenda SCore, na przykład DAMAGE 5, obrażenia zostaną zadane użytkownikowi ExecutableItem.
    * Dostępne [komendy gracza](/tools-for-all-plugins-score/custom-commands/player-and-target-commands.md) z SCore
  * Możesz też uruchamiać komendy z innych pluginów lub komendy vanilla. Te komendy zostaną wykonane przez konsolę.
    * `minecraft:say Hey`
    * `money give %player% 500`
* Przykład:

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

* Info: Możesz używać tych warunków we wszystkich typach aktywatorów
* [Warunki gracza](/tools-for-all-plugins-score/custom-conditions/player-and-target-conditions.md)

### Placeholdery gracza

Gdy głównym aktorem zdarzenia jest gracz, możesz użyć w konfiguracji aktywatora (komendy, warunki i inne) [placeholderów gracza](/tools-for-all-plugins-score/placeholders#player-placeholders)
