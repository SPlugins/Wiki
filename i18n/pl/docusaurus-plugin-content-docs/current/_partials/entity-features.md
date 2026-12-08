---
description: >-
  Dowiedz się, jak działają entityCommands, detailedEntities, entityConditions i
  placeholdery encji w aktywatorach ExecutableItems od Ssomar.
source_hash: 54a0eb1b19c50558
translated_at: '2026-12-08T14:10:27.405Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
import CustomTag from '@site/src/components/CustomTag';

### entityCommands

entityCommands to lista komend uruchamianych z konsoli, gdy aktywator spełni wszystkie warunki i wymagania. Możesz tu używać komend vanilla, komend SCore oraz komend innych pluginów.

* Wszystkie linie komend z tej listy są najpierw parsowane przez placeholdery z pluginów Ssomar, a następnie przez PAPI.
  * Zalecamy sprawdzić [Placeholders](/tools-for-all-plugins-score/placeholders), aby zobaczyć, jakich placeholderów możesz używać w każdym aktywatorze.
* Komendy mają trzy typy celów:
  * Player: gracz/użytkownik, który wywołał aktywator na ExecutableItem.
  * Target: gracz będący celem/przeciwnik zaangażowany w aktywator.
  * Entity: encja/mob/przeciwnik zaangażowany w aktywator.
* Kategoria aktywatora: PLAYER\_ENTITY
* Info: lista komend, które są normalnie wykonywane na encji, gdy aktywator się wyzwoli.
  * Przez encję rozumiemy encję/moba/przeciwnika zaangażowanego w aktywator.
  * Wiemy, że gracz również jest encją, ale encją zaangażowaną w aktywatory jest tylko mob/przeciwnik biorący udział w zdarzeniu.
  * Listę komend encji znajdziesz tutaj: [Entity commands](/tools-for-all-plugins-score/custom-commands/entity-commands)
* Przykład:

```yaml
activators:
  activator1: # Activator ID, you can create as many activator on the activators list    
    option: YOUR_ACTIVATOR_WITH_AN_ENTITY # replace that with the correct activator name
    entityCommands:
    - DAMAGE 10
    - BURN 5
```

* Ważne: jeśli Twój aktywator ma też gracza, możesz użyć playerCommands, dzięki czemu możesz mieć na przykład:

```yaml
activators:
  activator1: # Activator ID, you can create as many activator on the activators list    
    option: YOUR_ACTIVATOR_WITH_AN_ENTITY  # replace that with the correct activator name
    playerCommands:
    - SEND_MESSAGE &cThe power of the fire will rise in 5 seconds on the entity
    entityCommands:
    - DELAY 5
    - DAMAGE 10
    - BURN 2
```

### detailedEntities

* Info: w aktywatorach, które dotyczą encji, możesz za pomocą tej funkcji wybrać jako warunek typ(y) encji, na które ten aktywator ma się wyzwalać.
  * Możesz wybrać encję z vanilla Minecraft (info: [EntityType list](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/entity/EntityType.html)), na przykład:
    * "ZOMBIE"
  * <CustomTag type="premium" /> Wymaga [NBTAPI Plugin](https://modrinth.com/plugin/nbtapi). Możesz wybrać moba z vanilla Minecraft z NBT (info: [NBT Tags of entities](https://minecraft.fandom.com/wiki/Tutorials/Command_NBT_tags#Entities)), na przykład:
    *  `ZOMBIE{isBaby:1}`
    * `ZOMBIE{CustomName:"*"}`
  * Możesz wybrać moba z MythicMobs, na przykład:
    * "MM-\<ID>"
  * Możesz dodać moba do czarnej listy, używając !, na przykład:
    * !SKELETON

```yaml
activators:  
  activator1: # Activator ID, you can create as many activator on the activators list    
    option: YOUR_ACTIVATOR_WITH_AN_ENTITY  # replace that with the correct activator name
    detailedEntities:
    - MM-Giant
    - MM-MyMob
    - '!SKELETON'
    - ZOMBIE{CustomName:"*"}
    - ZOMBIE{IsBaby:1}
```

### entityConditions

* Info: funkcja dla aktywatorów, które dotyczą encji. Tutaj możesz ustawić warunki dla zaangażowanej encji.
* [Entity conditions](/tools-for-all-plugins-score/custom-conditions/entity-conditions.md)

### Entity placeholders

Gdy głównym uczestnikiem zdarzenia jest encja, możesz używać w konfiguracji aktywatora (komendy, warunki i inne) [placeholderów encji](/tools-for-all-plugins-score/placeholders#entity-placeholders).
