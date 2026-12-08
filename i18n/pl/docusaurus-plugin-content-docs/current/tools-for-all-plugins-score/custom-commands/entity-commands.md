---
description: >-
  Lista komend encji w SCore: ANGRY_AT, CHANGE_INTO_ITEM, HEAL, KILL, SET_AI i
  inne, z opisem ustawień i przykładami użycia w ExecutableItems.
source_hash: 20cc92d7a18a26a5
translated_at: '2026-12-08T14:09:05.712Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
import LinkPreview from '@site/src/components/LinkPreview';

# Komendy encji

:::tip
Kompatybilność „multi-world” dla komend vanilla.

`execute in <<NAME_OF_YOUR_WORLD>> run ...`

Przykład: chcesz przywołać Zombie w świecie SsomarWorld:

`execute in <<SsomarWorld>> run summon zombie 100 50 100`

Przykład z placeholderem`:`

`execute in <<%entity_world%>> run summon zombie 100 50 100`
:::

:::info
Komendy encji obsługują NPC z Citizens
:::

## Komendy mieszane

Oprócz poniższej listy komend możesz też użyć:

<LinkPreview
  url="docs/tools-for-all-plugins-score/custom-commands/mixed-commands-player-and-entity"
  title="Mixed commands (Compatible with Player and Entity)"
/>

Te komendy mogą być używane w komendach dotyczących gracza LUB w komendach dotyczących encji.

## Komendy niestandardowe

_Posortowane alfabetycznie_

### ANGRY\_AT

* Info: Ustawia cel encji na konkretny UUID
* Ustawienie komendy:
  * `{entityUUID}`: UUID encji będącej celem
* Przykład:

```
- ANGRY_AT entityUUID:%player_uuid%
# To reset the angry set null
- ANGRY_AT entityUUID:null
```

### AWARENESS

* Info: Określa, czy ten mob jest świadomy otoczenia. Nieświadome moby nadal poruszają się, gdy zostaną popchnięte, zaatakowane itp., ale nie poruszają się ani nie wykonują żadnych akcji na własną rękę. Nieświadome moby mogą mieć też wyłączone inne, nieokreślone zachowania, na przykład tonięcie.

:::info
działa tylko od wersji 1.16.5+
:::

* Ustawienie komendy:
  * `{value}`: true lub false
* Przykład:

```
- AWARENESS value:true
```

### CHANGE\_INTO\_ITEM

* Info: Zastępuje upuszczony przedmiot (encję przedmiotu leżącą na ziemi lub w powietrzu) przedmiotem vanilla albo ExecutableItem. Encja pozostaje ta sama, zmienia się tylko przedmiot, który niesie.
* Stworzona dla aktywatora `PLAYER_FISH_FISH` w ExecutableItems: tam encją wskazaną przez `entityCommands` jest złowiony przedmiot. Zmienia się ją przed wyciągnięciem, więc gracz zachowuje normalną animację łowienia i zamiast ryby otrzymuje Twój przedmiot. Nie potrzeba `/ei give`, `DELAYTICK` ani `data merge`.
  * W ExecutableEvents (każda wędka na serwerze) wpisz ją w `targetEntityCommands` w `PLAYER_FISH_FISH`.
* Ustawienia komendy:
  * `item`: Materiał (`DIAMOND`) lub id ExecutableItem (`my_custom_fish`).
  * `amount`: (Opcjonalne) Ilość nowego przedmiotu. Domyślnie: 1
* Przykład:

```yaml
activators:
  activator0:
    option: PLAYER_FISH_FISH
    entityCommands:
    - CHANGE_INTO_ITEM item:my_custom_fish amount:1
```

```
- CHANGE_INTO_ITEM item:DIAMOND amount:3
- CHANGE_INTO_ITEM item:EI:my_custom_fish
```

:::info
* Jeśli ExecutableItem i materiał mają tę samą nazwę, używany jest ExecutableItem. Wpisz `EI:my_id`, aby zaakceptować wyłącznie ExecutableItem.
* ExecutableItem jest tworzony dla gracza, który uruchomił aktywator (właściciel, placeholdery przedmiotu).
* Komenda nic nie robi, jeśli encja docelowa nie jest upuszczonym przedmiotem (mob, gracz...), a w konsoli wyświetla komunikat, jeśli `item` nie jest ani materiałem, ani załadowanym ExecutableItem.
* Pełny przykład z losową tabelą łupów: [Niestandardowy loot z łowienia](/executableitems/questions-or-guides/methods-or-template/custom-fishing-loot)
:::

### CHANGE\_TO

* Info: Zastępuje moba encją innego typu. Zachowuje aktualną prędkość obecnej encji.
  * Możesz podać [EntityType](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/entity/EntityType.html)
  * Lub przykładową definicję encji: `{HasVisualFire:1b,id:"minecraft:bee"}` (1.21.+)
  * Lub ID MythicMob
* Ustawienie komendy:
  * `{entity}`: Specyfikacja encji
* Przykład:

```
# With EntityType
- CHANGE_TO entity:CHICKEN

# With EntitySnapshot
- CHANGE_TO entity:{HasVisualFire:1b,id:"minecraft:bee"}

# Or using variable
- CHANGE_TO entity:%var_myvar%

# With MythicMob ID
- CHANGE_TO entity:MyCustomBossID
```

### DROPEXECUTABLEITEM

* Info: Upuszcza ExecutableItem w lokalizacji encji
* Ustawienia komendy:
  * `{id}`: Id przedmiotu ExecutableItem
  * `{quantity}`: Ilość ExecutableItem, która zostanie upuszczona
  * `[owner]`: (Opcjonalne) Właściciel upuszczonego przedmiotu (nick gracza lub UUID)
  * `[itemdata]`: (Opcjonalne) Ustawienia danych przedmiotu zawierające:
    * `Usage`: Ustawia wartość użyć
    * `Variables`: Ustawia zmienne niestandardowe (format: `{key:value}`)
    * `Durability`: Ustawia wartość wytrzymałości
* Przykład:

```
- DROPEXECUTABLEITEM ElytraTrail 1
- DROPEXECUTABLEITEM id:ElytraTrail amount:1 owner:Special70 itemdata:Usage:50,Variables:{level:5}
```

### DROPEXECUTABLEBLOCK

* Info: Upuszcza ExecutableBlock w lokalizacji encji
* Ustawienia komendy:
  * `{id}`: Id przedmiotu ExecutableBlock
  * `{quantity}`: Ilość ExecutableBlock, która zostanie upuszczona
* Przykład:

```
- DROPEXECUTABLEBLOCK House 1
```

### DROPITEM

* Info: Upuszcza przedmiot w lokalizacji encji
* Ustawienia komendy:
  * `{material}`: Typ przedmiotu. [Źródło](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/Material.html) **(MUSI BYĆ WIELKIMI LITERAMI)**
  * `{quantity}`: Ilość przedmiotu, która zostanie upuszczona
* Przykład:

```
- DROPITEM DIAMOND 1
```

### HEAL

* Info: Leczy encję o podaną ilość, a jeśli nie podano, w pełni ją leczy.
* Ustawienie komendy:
  * `{amount}`: Ilość leczenia
* Przykład:

```
# Full heal
- HEAL
# Amount specific heal
- HEAL amount:5
# Remove heal
- HEAL amount:-5
```

### KILL

* Info: Zabija moba bez animacji śmierci
* Brak ustawień komendy
* Przykład:

```
- KILL
```

### PLAYER\_RIDE\_ON\_ENTITY

* Info: Sprawia, że gracz jedzie na wskazanej encji.
* Ustawienia komendy:
  * `{control}`: true/false, czy możesz ręcznie kontrolować encję, czy nie
  * `{speed}`: jak szybko encja może się poruszać, gdy na niej jedziesz
* Przykład:

```yaml
- PLAYER_RIDE_ON_ENTITY control:true speed:1.0
```

### SET\_AI

* Info: Ustawia stan AI encji
* Ustawienia komendy:
  * `{value}`: true, aby włączyć AI encji, a false, aby je wyłączyć.
* Przykład:

```
- SET_AI value:false
```

### SET\_ADULT

* Info: Ustawia encję w stanie „dorosłym”
* Brak ustawień komendy
* Przykład:

```
- SET_ADULT
```

* Przykładowa sytuacja:
  * Jeśli ta komenda zostanie wykonana na kurczaku w wersji młodej, zmieni się on w swoją dorosłą formę.

### SET\_BABY

* Info: Ustawia encję w stanie „młodym”
* Brak ustawień komendy
* Przykład:

```
- SET_BABY
```

* Przykładowa sytuacja:
  * Jeśli ta komenda zostanie wykonana na dorosłym kurczaku, zmieni się on w swoją młodą formę.

### SET\_ENTITY\_NAME

* Info: Wymusza ustawienie nazwy encji
* Ustawienie komendy:
  * `{name}`: nowa nazwa encji
* Przykład:

```
- SET_ENTITY_NAME name:&6Final &cBoss
```

### SHEAR

* Info: Strzyże encję
* Brak ustawień komendy
* Przykład:

```
- SHEAR
```

### TELEPORT\_ENTITY\_TO\_PLAYER

* Info: Teleportuje encję do użytkownika przedmiotu
* Brak ustawień komendy
* Przykład:

```
- TELEPORT_ENTITY_TO_PLAYER
```

### TELEPORT\_PLAYER\_TO\_ENTITY

* Info: Teleportuje użytkownika przedmiotu do encji
* Brak ustawień komendy
* Przykład:

```
- TELEPORT_PLAYER_TO_ENTITY
```

### TELEPORT\_POSITION

* Info: Teleportuje encję w konkretne miejsce
* Ustawienia komendy:
  * `{x}`: Współrzędna X
  * `{y}`: Współrzędna Y
  * `{z}`: Współrzędna Z
* Przykład:

```
- TELEPORT_POSITION x:%target_x% y:%target_y% z:%target_z%
```
