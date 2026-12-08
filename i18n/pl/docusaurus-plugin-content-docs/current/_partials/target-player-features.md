---
description: >-
  Dowiedz się, jak działają targetCommands, targetConditions i placeholdery
  gracza docelowego w aktywatorach ExecutableItems.
source_hash: 8f10e4518745e33e
translated_at: '2026-12-08T14:11:11.480Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
import CustomTag from '@site/src/components/CustomTag';

### targetCommands

targetCommands to lista komend uruchamianych z konsoli, gdy aktywator spełni wszystkie warunki i wymagania. Możesz tu używać komend vanilla, komend SCore i komend innych pluginów.

* Wszystkie linie komend z tej listy są najpierw parsowane przez placeholdery z pluginów Ssomar, a następnie przez PAPI.
  * Zalecamy sprawdzić [Placeholders](/tools-for-all-plugins-score/placeholders), aby zobaczyć, jakie placeholdery możesz uruchomić w każdym aktywatorze.
* Komendy mają trzy typy celów będących encjami
  * Player: gracz/użytkownik, który wywołał aktywator na ExecutableItem
  * Target: gracz będący celem/przeciwnik zaangażowany w aktywator.
  * Entity: encja/mob/przeciwnik zaangażowany w aktywator.
* Info: targetCommands to lista komend, które normalnie są uruchamiane na celu, gdy aktywator się wywoła.
  * Oznacza to, że jeśli znajduje się w niej komenda SCore DAMAGE 5 w targetCommands, obrażenia zostaną zadane celowi/przeciwnikowi zaangażowanemu w aktywator.
  * Komendy są „normalnie uruchamiane na graczu", ponieważ dotyczy to komend SCore. Pamiętaj, że możesz używać komend innych pluginów lub komend vanilla, więc jeśli dodasz „effect give %player% strength 5 5", to mimo że znajduje się w targetCommands, parsowanie placeholderów zastosuje cooldown do %player%. Jeśli chcesz zastosować tę komendę do celu, użyj %target%. Więcej informacji w [Placeholders](/tools-for-all-plugins-score/placeholders)
  * Listę targetCommands znajdziesz tutaj -> [Player & Target commands](/tools-for-all-plugins-score/custom-commands/player-and-target-commands)
* Przykład:

```yaml
activators:  
  activator1: # Activator ID, you can create as many activators on the activator    
    option: PLAYER_HIT_PLAYER
    targetCommands:
    - SEND_MESSAGE &eHey %target% you have been hit by %player%
    - effect give %target% slowness 5 5 true
    - SEND_MESSAGE &7Your feets are heavier than before, eh ?
```

* Ważne, aby pamiętać, że jeśli Twój aktywator ma również gracza, możesz użyć playerCommands, dzięki czemu możemy mieć na przykład:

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

* Typ kategorii aktywatora: PLAYER\_TARGET
* Info: Funkcja dla aktywatorów, w których występuje gracz będący celem. Tutaj możesz ustawić warunki dla zaangażowanego gracza docelowego.
* [Target conditions](/tools-for-all-plugins-score/custom-conditions/player-and-target-conditions.md)

### Target player placeholders

Gdy drugim uczestnikiem zdarzenia jest gracz, możesz użyć w konfiguracji aktywatora (komendy, warunki, inne...) [placeholderów gracza docelowego](/tools-for-all-plugins-score/placeholders#-player-placeholders)
