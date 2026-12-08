---
description: >-
  Pełna lista komend gracza i celu w SCore: składnia, parametry i przykłady dla
  ExecutableItems, ExecutableBlocks i ExecutableEvents.
source_hash: 0ab741c02dc34406
translated_at: '2026-12-08T14:02:27.673Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
import LinkPreview from '@site/src/components/LinkPreview';
import CustomTag from '@site/src/components/CustomTag';

# Komendy gracza i celu

:::warning
Pamiętaj, że domyślnie wszystkie komendy są wykonywane przez konsolę, więc jeśli chcesz, aby komendę wykonał gracz, dodaj przed nią [**SUDO**](player-and-target-commands.md#sudo) lub [**SUDO\_OP**](player-and-target-commands.md#sudo_op). 

_(Kliknij SUDO lub SUDO\_OP, aby dowiedzieć się więcej)_

\
**Nie używaj tej opcji w przypadku komend vanilla i CUSTOM COMMANDS. Aby poprawnie używać komend vanilla, przejdź do FAQ i „How to use vanilla commands”,**
:::

:::tip
Kompatybilność „multi-world” dla komend vanilla.

`execute in <<NAME`_`OF`_`YOUR_WORLD>> run ...`

Przykład: chcesz przyzwać Zombie w świecie SsomarWorld:

`execute in <<SsomarWorld>> run summon zombie 100 50 100`

Przykład z placeholderem`:`

`execute in <<%player_world%>> run summon zombie 100 50 100`
:::

:::info
Chcesz zachować surową formę HEX w swojej komendzie? Dodaj tag **BRUT\_HEX** do komendy. Działa w dowolnym miejscu linii komendy, ale zalecamy umieszczenie go na początku komendy, aby było mniej mylące.
:::

:::info
Domyślnie żadne komendy nie są wykonywane, jeśli gracz jest offline (komendy zostaną wykonane po połączeniu się gracza).

Możesz jednak dodać tag **\[\<OFFLINE>]** do swoich komend, aby usunąć to ograniczenie.

_(Bardzo przydatne w komendach broadcast, boost, giveall itd.)_

Przykład:

* \[\<OFFLINE>] broadcast hello !
* \[\<OFFLINE>] execute at %player% run setblock %block\_x\_int%+3 %block\_y\_int%-1 %block\_z\_int%-14 minecraft\:air
:::

:::info
Możesz użyć \[\<CLEAR\_IF\_DISCONNECT>], jeśli chcesz wyczyścić komendy, gdy gracz się rozłączy.

Przykład:

* \[\<CLEAR\_IF\_DISCONNECT>] say meow
:::

## Komendy mieszane

Oprócz poniższej listy komend możesz też używać:

<LinkPreview
  url="docs/tools-for-all-plugins-score/custom-commands/mixed-commands-player-and-entity"
  title="Mixed commands (Compatible with Player and Entity)"
/>

Te komendy można stosować w komendach związanych z graczem LUB w komendach związanych z encją.

## Komendy niestandardowe

_Posortowane alfabetycznie_

### ABSORPTION

* Info: Daje graczowi efekt absorpcji
* Ustawienia komendy:
  * `{amount}`: liczba półserc absorpcji. Obsługuje wartości ujemne, aby je usunąć.
  * `{time}`: czas trwania efektu w tickach. Zostaw puste lub wpisz „0”, jeśli ma być nieskończony.
* Przykład:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - ABSORPTION amount:5 time:200 # Gives the player absorption
  activator1: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of target
    targetCommands:
    - ABSORPTION amount:5 time:200 # Gives the target absorption
```

:::warning
Wartość Twojego atrybutu MAX\_ABSORPTION musi być większa od 0!

Sprawdź wartość, wpisując: /attribute PLAYER\_NAME minecraft:max\_absorption base get

Możesz ją zwiększyć, wpisując: /attribute PLAYER\_NAME minecraft:max\_absorption base set 20
:::

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    # You can do that to temporary up the max_absorption value of the player
    - minecraft:attribute %player% minecraft:max_absorption base set 5**
    - ABSORPTION amount:5 time:200
    - DELAY_TICK 200
    - minecraft:attribute PLAYER_NAME minecraft:max_absorption base set 0
  activator1: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of target
    targetCommands:
    # You can do that to temporary up the max_absorption value of the target
    - minecraft:attribute %player% minecraft:max_absorption base set 5
    - ABSORPTION amount:5 time:200
    - DELAY_TICK 200
    - minecraft:attribute PLAYER_NAME minecraft:max_absorption base set 0
```

### ACTIONBAR

* Info: Wyświetla action bar z Twoim tekstem + pozostałym czasem (59, 58, 57...).
* Ustawienia komendy:
  * `{text}`: Twój tekst do wyświetlenia
  * `{delay}`: Czas trwania w sekundach
* Przykład:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - `ACTIONBAR &6Hey &e%player% ! 10` # Sends an ACTIONBAR to the player
  activator1: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of target
    targetCommands:
    - `ACTIONBAR &6Hey &e%player% ! 10`# Sends an ACTIONBAR to the target
```

### ADD\_ITEM\_ATTRIBUTE

* Info: Dodaje atrybut do przedmiotu jako operację sumy lub odejmowania.
* Ustawienia komendy:
  * `{slot}`: Slot, w którym zostanie zastosowana. -1 dla głównej ręki
  * `{attribute}`: Atrybut, który chcesz dodać. [Lista atrybutów](https://hub.spigotmc.org/javadocs/spigot/org/bukkit/attribute/Attribute.html)
  * `{value}`: Wartość dla operacji
  * `{equipmentSlot}`: Slot, w którym atrybut będzie aktywny. [Lista EquipmentSlot](https://hub.spigotmc.org/javadocs/spigot/org/bukkit/inventory/EquipmentSlot.html)
  * `{mode}`: wybierz tryb dodawania
    * `mode:ADD`: Dodaje atrybut do przedmiotu
    * `mode:OVERRIDE`: Usuwa obecne atrybuty tego samego typu z przedmiotu + dodaje atrybut do przedmiotu
    * `mode:STACK`: Sumuje się z atrybutem obecnym na przedmiocie, a jeśli żaden nie istnieje, dodaje go
  * affectDefaultAttributes: true or false # Gdy jest true, tryb OVERRIDE nadpisze także domyślne atrybuty, a w trybie stack pozwala na sumowanie z domyślnymi atrybutami (zielonymi)
* Przykład:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - ADD_ITEM_ATTRIBUTE slot:%slot% attribute:GENERIC_ATTACK_DAMAGE value:1.0 equipmentSlot:HAND mode:ADD # Add this attribute to the player
  activator1: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of target
    targetCommands:
    - ADD_ITEM_ATTRIBUTE slot:%slot% attribute:GENERIC_ATTACK_DAMAGE value:1.0 equipmentSlot:HAND mode:STACK affectDefaultAttributes: true # Add this attribute to the target
```

### ADD\_ITEM\_ENCHANTMENT

* Info: Dodaje zaklęcie na przedmiocie w określonym slocie z określonym poziomem
* Ustawienia komendy:
  * `{slot}`: Slot, w którym zostanie zastosowana. -1 dla głównej ręki
  * `{enchantment}`: Zaklęcie, które ma zostać zastosowane. Nie używaj spacji, używaj nazw zaklęć z Minecraft, a nie wyświetlanych. [Enchantments](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/enchantments/Enchantment.html)
  * `{level}`: Poziom zaklęcia
* Przykład:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - ADD_ITEM_ENCHANTMENT slot:-1 enchantment:unbreaking level:1 
  activator1: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of target
    targetCommands:
    - ADD_ITEM_ENCHANTMENT slot:-1 enchantment:unbreaking level:1
```

### ADD\_ITEM\_LORE

* Info: Dodaje linię lore
* Ustawienia komendy:
  * `{slot}`: Slot, w którym zostanie zastosowana. -1 dla głównej ręki
  * `{text}`: Tekst nowej linii lore
* Przykład:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - ADD_ITEM_LORE slot:%slot% text:&7Item of %player%
  activator1: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of target
    playerCommands:
    - ADD_ITEM_LORE slot:%slot% text:&7Item of %target% added by %player%
```

### BOOTS

* Info: Przenosi przedmiot z głównej ręki do slotu butów. (Nie zadziała, jeśli przedmiot ma „Curse of Binding”)
* Brak ustawień komendy
* Przykład:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - BOOTS
```

### BOSSBAR

* Info: Tworzy tekst bossbara na określony czas.
* Ustawienia komendy:
  * `{time}`: Czas trwania bossbara w tickach
  * `{color}`: Kolor tekstu bossbara
  * `{text}`: tekst na bossbarze (użyj podkreślników „_”, aby dodać spacje w argumencie.)
  * `{count}`: ile razy ma odliczać
    * jeśli ta opcja jest obecna, argument czasu przestaje mieć znaczenie
  * `{countTicks}`: true/false, czy ma odliczać w tickach, czy zamiast tego w sekundach
  * `{countOrder}`:
    * ascending: licznik odlicza od 0
    * descending: licznik odlicza od podanej wartości
  * `{overrideMode}`:
    * NO\_OVERRIDE: Nie nadpisuje innych Bossbarów
    * OVERRIDE\_ALL: Nadpisze wszystkie inne BossBary wysłane przez SCore
    * OVERRIDE\_SAME\_TEXT: Nadpisze inne Bossbary wysłane przez SCore, które zawierają ten sam tekst
  * `{barProgress}`: (domyślnie = 1.0) Początkowy postęp paska (od 0.0 do 1.0). Działa zarówno z paskami statycznymi, jak i odliczającymi (tylko descending)
* Przykład:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - BOSSBAR time:200 color:RED text:This_is_a_bossbar text
    - BOSSBAR time:20 color:BLUE text:Hello_world count:50 countTicks:true countOrder:ascending
    - BOSSBAR time:200 color:RED text:This is a bossbar text overrideMode:OVERRIDE_SAME_TEXT
    - BOSSBAR time:200 color:GREEN text:Half filled bar barProgress:0.5
```

### CANCEL\_PICKUP

* Info: Wyłącza podnoszenie przedmiotów przez gracza na określony czas
* Ustawienia komendy:
  * `{time}`: Czas w tickach, przez który gracz nie będzie mógł podnosić przedmiotów
  * `{material}`: Jeśli ustawione, gracz nie może podnosić tylko wskazanego materiału, a jeśli null, nie może podnosić niczego
* Przykład:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - CANCEL_PICKUP time:600
    - CANCEL_PICKUP time:600 material:stone
```

:::info
Jedynym sposobem na RESET tej komendy po ustawieniu czasu w tickach jest przeładowanie lub restart serwera. Jeśli chcesz mieć sposób na jej zresetowanie, zasugeruj to na kanale #suggestions na Discord.
:::

### CHAT

* Info: Wysyła wiadomość od gracza na czat
* Ustawienia komendy:
  * `{text}`: Tekst do wysłania
* Przykład:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - CHAT &6Hello !!
```

### CHESTPLATE

* Info: Przenosi przedmiot z głównej ręki do slotu napierśnika. (Nie zadziała, jeśli przedmiot ma „Curse of Binding”)
* Brak ustawień komendy
* Przykład:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - CHESTPLATE
```

### CLOSE\_INVENTORY

* Info: Zamyka graczowi ekwipunek
* Brak ustawień komendy
* Przykład:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - CLOSE_INVENTORY
```

### CROPS\_GROWTH\_BOOST

* Info: Przyspiesza wzrost upraw wokół Ciebie
* Ustawienia komendy:
  * `{radius}`: Promień przyspieszenia (domyślnie 5)
  * `{delay}`: Opóźnienie w tickach między kolejnymi przyspieszeniami wzrostu
  * `{duration}`: Całkowity czas trwania przyspieszenia w tickach
  * `{chance}`: Szansa na wzrost, jaką mają bloki przy zastosowaniu przyspieszenia
* Przykład:

Poniższa komenda wygeneruje 20 przyspieszeń wzrostu co 10 ticków.\
Wszystkie bloki w promieniu będą miały 50% szans na wzrost przy każdym zastosowaniu przyspieszenia.

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - CROPS_GROWTH_BOOST radius:5 delay:10 durations:200 chance:50
```

### DISABLE\_FLY\_ACTIVATION

* Info: Blokuje graczowi możliwość latania (szybowanie na Elytrze nie jest uznawane za latanie)
* Ustawienie komendy:
  * `{time}`: Czas trwania efektu w sekundach
* Przykład: (poniższa komenda wyłącza aktywację latania na 1 minutę)

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - DISABLE_FLY_ACTIVATION time:60
```

### DISABLE\_GLIDE\_ACTIVATION

* Info: Blokuje używanie elytry na pewien czas
* Ustawienia komendy:
  * `{time}`: Czas trwania efektu w sekundach
* Przykład: (poniższa komenda wyłącza używanie elytry na 20 sekund)

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - DISABLE_GLIDE_ACTIVATION time:20
```

### EICOOLDOWN

* Info: Nakłada cooldown na określony ExecutableItems
* Ustawienia komendy:
  * `{PLAYER}`: Gracz, którego dotyczy komenda
  * `{ID}`: ID ExecutableItem lub „all” dla wszystkich ExecutableItems
  * `{DURATION}`: Ilość czasu
  * `{boolean TICKS}`: (domyślnie: false) Jeśli false, wartość argumentu duration jest traktowana jako sekundy. Jeśli true, jest traktowana jako ticki.
  * `[optional activator id]`: (opcjonalne) Możesz zastosować go do konkretnego ID aktywatora
* Przykład: 

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - EICOOLDOWN %player% thisismyid 10 true # For the ExecutableItem thisismyid 
    - EICOOLDOWN %player% all 10 true # For all ExecutableItems
```

:::info
`EICOOLDOWN` może tylko **dodać** cooldown: gdy kilka cooldownów działa na tym samym aktywatorze, wygrywa najdłuższy. Aby skrócić lub usunąć cooldown, użyj [`EICOOLDOWN_RESET`](#eicooldown_reset).
:::

### EICOOLDOWN_RESET

* Info: Usuwa cooldown ExecutableItem dla gracza (wszystkich jego aktywatorów lub tylko jednego aktywatora). Wizualny cooldown vanilla (`enableVisualCooldown`) również jest resetowany.
* Ustawienia komendy:
  * `{PLAYER}`: Gracz, którego dotyczy komenda
  * `{ID}`: ID ExecutableItem lub „all” dla wszystkich ExecutableItems
  * `[optional activator id]`: (opcjonalne) Usuwa cooldown tylko tego aktywatora; pozostałe aktywatory zachowują swoje
* Przykład:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - EICOOLDOWN_RESET %player% thisismyid activator1 # Only activator1 of the ExecutableItem thisismyid
    - EICOOLDOWN_RESET %player% thisismyid # All the activators of thisismyid
    - EICOOLDOWN_RESET %player% all # All ExecutableItems
```

Z poziomu konsoli `/score cooldowns clear EI:{ID}:{activator id} {player}` robi to samo dla jednego aktywatora.

### EBCOOLDOWN

* Info: Nakłada cooldown na określony ExecutableBlocks
* Ustawienia komendy:
  * `{PLAYER}`: Gracz, którego dotyczy komenda
  * `{ID}`: ID ExecutableBlocks lub „all” dla wszystkich ExecutableBlocks
  * `{DURATION}`: Ilość czasu
  * `{boolean TICKS}`: (domyślnie: false) Jeśli false, wartość argumentu duration jest traktowana jako sekundy. Jeśli true, jest traktowana jako ticki.
  * `[optional activator id]`: (opcjonalne) Możesz zastosować go do konkretnego ID aktywatora
* Przykład: 

```yaml
activators:**
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - EBCOOLDOWN %player% thisismyid 10 true # For the ExecutableBlock thisismyid 
    - EBCOOLDOWN %player% all 10 true # For all ExecutableBlocks
```

### EECOOLDOWN

* Info: Nakłada cooldown na określony ExecutableItems
* Ustawienia komendy:
  * `{PLAYER}`: Gracz, którego dotyczy komenda
  * `{ID}`: ID ExecutableEvent lub „all” dla wszystkich ExecutableEvents
  * `{DURATION}`: Ilość czasu
  * `{boolean TICKS}`: (domyślnie: false) Jeśli false, wartość argumentu duration jest traktowana jako sekundy. Jeśli true, jest traktowana jako ticki.
  * `[optional activator id]`: (opcjonalne) Możesz zastosować go do konkretnego ID aktywatora
* Przykład: 

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - EECOOLDOWN %player% thisismyid 10 true # For the ExecutableEvent thisismyid 
    - EECOOLDOWN %player% all 10 true # For all ExecutableEvents
```

### FIREWORK\_BOOST
* Info: Jeśli ta komenda zostanie wykonana, gdy wykonujący szybuje na elytrze, wystrzeli rakietę fajerwerkową w sposób podobny do tego, gdy gracze
klikają prawym przyciskiem myszy fajerwerk w ręku podczas szybowania, aby zyskać dystans.
* Ustawienia komendy:
  * `{duration}`: Czas życia fajerwerku w sekundach
* Przykład:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - FIREWORK_BOOST 20
```

### FLY OFF

* Info: Wyłącza lot kreatywny gracza, a jeśli lot zostanie wyłączony w powietrzu, gracz zostanie teleportowany na możliwy blok pod nim.
* Ustawienie komendy:
  * `[teleportOnTheGround]`: (opcjonalne) (domyślnie = true) Czy gracz ma zostać teleportowany na ziemię, czy nie
* Przykład:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - FLY_OFF teleportOnTheGround:true
```

### FLY\_ON

* Info: Daje graczowi lot kreatywny
* Brak ustawień komendy
* Przykład:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - FLY_ON
```

### FORMAT\_ENCHANTMENTS

* Info: Formatuje wszystkie zaklęcia w Twoim lore
* Ustawienia komendy:
  * `{slot}`: Slot docelowy (-1 dla głównej ręki)
* Przykład:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - FORMAT_ENCHANTMENTS %slot%
```

![](https://media.ssomar.com/m/docs-img-image-393.png) -> ![](https://media.ssomar.com/m/docs-img-image-382.png)

### GIVE\_MONEY

* Info: Daje graczowi pieniądze
  * Wymaga pluginu Vault
* Ustawienia komendy:
  * amount: ilość do przyznania
* Przykład:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - GIVE_MONEY amount:50.0
```

### GRAVITY\_DISABLE

* Info: Wyłącza grawitację dla gracza, dzięki czemu gracz nie „spada” ani nie wznosi się.
* Brak ustawień komendy
* Przykład:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - GRAVITY_DISABLE
    - DELAY 5
    - GRAVITY_ENABLE
```

### GRAVITY\_ENABLE

* Info: Ponownie włącza grawitację dla gracza, więc gracz będzie spadał normalnie.
* Brak ustawień komendy
* Przykład:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - GRAVITY_DISABLE
    - DELAY 5
    - GRAVITY_ENABLE
```

### HEAD

* Info: Przenosi przedmiot z głównej ręki do slotu hełmu. (Nie zadziała, jeśli przedmiot ma „Curse of Binding”)
* Brak ustawień komendy
* Przykład:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - HEAD
```

### JOBS\_MONEY\_BOOST

* Info: Tymczasowo zwiększa zdobywane pieniądze. Dla [Jobs reborn](https://www.spigotmc.org/resources/jobs-reborn.4216/)
* Ustawienia komendy:
  * `{multiplier}`: Wartość mnożnika
  * `{time}`: Czas trwania przyspieszenia w sekundach
* Przykład:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - JOBS_MONEY_BOOST multiplier:2.0 time:10
```

:::info
Mnożnik nie wpływa na wartości z action bara Jobs. Mnożnik z tej komendy jest stosowany dopiero wtedy, gdy plugin Jobs zdecyduje się zwiększyć uzyskane pieniądze, xp i punkty.

Jeśli komenda zostanie wykonana wielokrotnie z wystarczającym czasem trwania każdego przyspieszenia, wszystkie trwające przyspieszenia mogą się kumulować.
:::

### JOBS\_XP\_BOOST

* Info: Tymczasowo mnoży zdobywane XP w pluginie Jobs. Dla [Jobs reborn](https://www.spigotmc.org/resources/jobs-reborn.4216/)
* Ustawienia komendy:
  * `{multiplier}`: Wartość mnożnika XP (np. 2.0 dla podwójnego XP)
  * `{time}`: Czas trwania w sekundach, po którym przyspieszenie wygasa
* Przykład:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - JOBS_XP_BOOST multiplier:2.0 time:10
```

:::info
Mnożnik nie wpływa na wartości z action bara Jobs. Mnożnik z tej komendy jest stosowany dopiero wtedy, gdy plugin Jobs zdecyduje się zwiększyć uzyskane pieniądze, xp i punkty.

Jeśli komenda zostanie wykonana wielokrotnie z wystarczającym czasem trwania każdego przyspieszenia, wszystkie trwające przyspieszenia mogą się kumulować.
:::

:::info
Ta komenda obsługuje kumulowanie wielu przyspieszeń multiplikatywnie.
:::

### LAUNCH

* Info: Wystrzeliwuje niestandardowy pocisk. [Reference](/ExecutableItems/wiki/%E2%9E%A4-Custom-Projectiles#type)
* Lista: 
<details>
<summary>Projectile Types</summary>
* ARROW
* DRAGONFIREBALL
* EGG
* ENDERPEARL
* FIREBALL
* LARGEFIREBALL
* LINGENRINGPOTION
* LLAMASPIT
* SHULKERBULLET (dostępne tylko w 1.12+)
* SIZEDFIREBALL
* SNOWBALL
* TRIDENT
* WITHERSKULL
</details>

* Ustawienia komendy:
  * `{projectile}`: typ pocisku lub ID niestandardowego pocisku z SCore ( [Reference](/ExecutableItems/wiki/%E2%9E%A4-Custom-Projectiles#type) )
  * `[angleRotationVertical]`: (opcjonalne) (domyślnie = 0) (w stopniach) Określa kierunek, w którym zostanie wystrzelona encja
  * `[angleRotationHorizontal]`: (opcjonalne) (domyślnie = 0) (w stopniach) Określa kierunek, w którym zostanie wystrzelona encja
  * `[velocity]`: (opcjonalne) (domyślnie = 1) Pozwala dostosować prędkość pocisku (działa także w 1.8 do 1.12)
  * `[name]`: (opcjonalne) Niestandardowa nazwa nadana wystrzelonemu pociskowi, na przykład aby rozpoznać go później w warunku (`name:&cFire_ball`).
  * `[strictYaw]`: (opcjonalne) (w stopniach) Poziomy kierunek wystrzału, używany zamiast kierunku, w którym patrzy gracz (`0` = południe, `90` = zachód, `180` = północ, `-90` = wschód). Ustawienia `angleRotation...` są do niego dodawane.
  * `[strictPitch]`: (opcjonalne) (w stopniach) Pionowy kierunek wystrzału, używany zamiast kierunku, w którym patrzy gracz (`0` = prosto przed siebie, `-90` = w górę, `90` = w dół). Ustawienia `angleRotation...` są do niego dodawane.
    * <CustomTag type="version" version="1.20.5" /> Zmienia także prędkość kul ognia (FIREBALL, SIZEDFIREBALL, LARGEFIREBALL, DRAGONFIREBALL, WITHERSKULL): `velocity:2` leci dwa razy szybciej, `velocity:1` zachowuje prędkość vanilla. Przed 1.20.5 zachowują swoją prędkość vanilla.
* Przykład:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - LAUNCH projectile:My_Custom_Proj velocity:5
```

* Przykład wielu strzałów:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - LAUNCH projectile:WITHERSKULL
    - LAUNCH projectile:WITHERSKULL angleRotationVertical:20
    - LAUNCH projectile:WITHERSKULL angleRotationVertical:-20
```

* Przykład: zawsze rzucaj prosto przed siebie (poziomo), niezależnie od tego, czy gracz patrzy w górę, czy w dół, z nazwanym pociskiem:

```yaml
activators:
  activator0:
    option: PLAYER_RIGHT_CLICK
    playerCommands:
    - LAUNCH projectile:SNOWBALL strictPitch:0 name:Frost_Ball
```

:::info
Jeśli użyjesz komendy LAUNCH w aktywatorze PLAYER\_LAUNCH\_PROJECTILE, a pocisk został wystrzelony z łuku, pocisk wystrzelony niestandardową komendą LAUNCH zachowa tę samą prędkość.
:::

:::info
Jeśli użyjesz SHULKERBULLET jako typu pocisku, jako cel wybierze kursor wykonującego. W przeciwnym razie wybierze najbliższą encję względem wykonującego.
:::

:::warning
Aktualne problemy:  
- Shulker Bullets nie mogą być używane w 1.9.4, 1.10.2, 1.11.2. Od 1.12 wzwyż nie powinno być komplikacji, poza koniecznością stworzenia pocisku SCore, aby nadać Shulker Bullet odpowiednią prędkość lotu.
:::

### LEGGINGS

* Info: Przenosi przedmiot z głównej ręki do slotu spodni. (Nie zadziała, jeśli przedmiot ma „Curse of Binding”)
* Brak ustawień komendy
* Przykład:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - LEGGINGS
```

### LOCATED\_LAUNCH

* Info: Wystrzeliwuje pocisk w określonym miejscu
* Ustawienia komendy:
  * `{projectileType}`: typ pocisku lub ID niestandardowego pocisku z SCore ( [Reference](/ExecutableItems/wiki/%E2%9E%A4-Custom-Projectiles#type) )
  * `[frontValue]`: (opcjonalne) (domyślnie = 0) dodatnie = przód, ujemne = tył, pozycja przód/tył. Na przykład, jeśli chcesz, aby pocisk pojawił się 5 bloków przed Tobą, użyj wyższej wartości dodatniej
  * `[rightValue]`: (opcjonalne) (domyślnie = 0) prawo = dodatnie, lewo = ujemne, pozycja prawo/lewo. Na przykład, jeśli chcesz, aby pocisk pojawił się po Twojej lewej stronie, użyj wyższej wartości ujemnej
  * `[yValue]`: (opcjonalne) (domyślnie = 0) Jak wysoko nad Twoją pozycją Y pojawi się pocisk.
  * `[velocity]`: (opcjonalne) (domyślnie = 1) Jak szybko pocisk poleci. Ustaw wartość 0, aby pocisk spadał w dół po pojawieniu się.
  * `[angleRotationVertical]`: (opcjonalne) (domyślnie = 0) <CustomTag type="version" version="1.14" /> możesz dodać pionowy obrót pocisku (w stopniach)
  * `[angleRotationHorizontal]`: (opcjonalne) (domyślnie = 0) <CustomTag type="version" version="1.14" /> możesz dodać poziomy obrót pocisku (w stopniach)
* Przykład:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - LOCATED_LAUNCH projectile:ARROW frontValue:0 rightValue:0 yValue:0 velocity:1 angleRotationVertical:0 angleRotationHorizontal:0
```

### MINECART\_BOOST

* Info: Przyspiesza Cię podczas jazdy wagonikiem (efekt zbliżony do wjechania na zasilane szyny)
* Ustawienie komendy:
  * `{boost}`: Prędkość przyspieszenia
* Przykład:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - MINECART_BOOST boost:10
```

### MIX\_HOTBAR

* Info: Miesza hotbar gracza
* Brak ustawień komendy
* Przykład:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - MIX_HOTBAR
```

### MODIFY\_DURABILITY

* Modyfikuje wytrzymałość określonego przedmiotu w określonym slocie
* Ustawienia komendy:
  * `{modification}`: Wartość dodatnia zwiększa wytrzymałość. Wartość ujemna zmniejsza wytrzymałość
  * `{slot}`: Numer slotu przedmiotu (-1 dla trzymanego slotu)
![](https://media.ssomar.com/m/docs-img-slots-info.png)
  * `{supportUnbreaking}`: (true lub false) Czy obsługuje zaklęcie unbreaking, czy nie
* Przykład:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - MODIFY_DURABILITY modification:-1 slot:%slot% supportUnbreaking:true
```

### OPEN\_CHEST

* Info: Otwiera skrzynię lub beczkę w wybranej lokalizacji
* Ustawienia komendy:
  * `{world}`: Nazwa świata
  * `{x}`: Współrzędna X
  * `{y}`: Współrzędna Y
  * `{z}`: Współrzędna Z
  * `[bypassProtections]`: (opcjonalne) (domyślnie = false) Czy skrzynia zostanie otwarta mimo to, nawet jeśli jest chroniona
* Przykład:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - OPENCHEST VanillaWorld 100 100 100
```

### OPEN\_ENDERCHEST

* Info: Otwiera skrzynię Endu graczowi, który uruchamia aktywator
* Brak ustawień komendy
* Przykład:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - OPEN_ENDERCHEST
```

### OPEN\_WORKBENCH

* Info: Otwiera stół rzemieślniczy graczowi, który uruchamia aktywator
* Brak ustawień komendy
* Przykład:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - OPEN_WORKBENCH
```

### OXYGEN

* Info: Daje tlen celowi
* Ustawienie komendy:
  * `{time}`: Czas trwania tlenu w tickach, który chcesz dać
* Przykład:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - OXYGEN time:200
```

### PROJECTILE\_CUSTOMDASH1

* Info: Podobna do CUSTOMDASH1, ale xyz zostaną zastąpione współrzędnymi xyz najbliższego pocisku względem Ciebie.
* Ustawienia komendy:
  * `{fallDamage}`: Czy otrzymasz obrażenia od upadku, czy nie (jeśli zapomnisz ustawić true lub false, domyślnie będzie false. Aby otrzymać obrażenia od upadku, ustaw true)
* Przykład:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - PROJECTILE_CUSTOMDASH1 fallDamage:false
```

### REGAIN\_FOOD

* Info: Daje Ci określoną ilość jedzenia/nasycenia
* Ustawienia komendy:
  * `{amount}`: Liczba punktów nasycenia, które chcesz zyskać. Użyj wartości ujemnych, aby zmniejszyć punkty głodu
* Przykład:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - REGAIN_FOOD amount:5
```

### REGAIN\_MAGIC

* Info: Daje graczowi określone wartości określonej magii z [Ecoskills](https://www.spigotmc.org/resources/ecoskills-%E2%AD%95-addictive-mmorpg-skills-%E2%9C%85-create-skills-stats-effects-mana-%E2%9C%A8-plug-play.95541/).  
* Ustawienia komendy:
  * `{ecoSkillsMagicID}`: ID magii z Ecoskills.
  * `{amount}`: Ilość do zdobycia.
* Przykład:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - REGAIN_MAGIC ecoSkillsMagicID:mana amount:15
```

:::info
Obsługuje wartości ujemne.
:::

### REGAIN\_SATURATION

* Info: Daje Ci określoną ilość nasycenia
* Ustawienia komendy:
  * `{amount}`: Ilość nasycenia, którą chcesz dać
* Przykład:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - REGAIN_SATURATION amount:10
```

### REMOVE\_ENCHANTMENT

* Info: Usuwa zaklęcie ze slotu
* Ustawienia komendy:
  * `{slot}`: Slot, z którego usunąć zaklęcie (-1 dla trzymanego slotu)
![](https://media.ssomar.com/m/docs-img-slots-info.png)
  * `{enchantment}`: Zaklęcie do usunięcia (ALL dla każdego zaklęcia)
* Przykład:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - REMOVE_ENCHANTMENT slot:-1 enchantment:ALL
```

### REMOVE\_LORE

* Info: Usuwa linię lore
* Ustawienia komendy:
  * `{slot}`: Slot, z którego usunąć lore (-1 dla trzymanego slotu)
![](https://media.ssomar.com/m/docs-img-slots-info.png)
  * `{line}`: Linia, którą chcesz usunąć
* Przykład:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - REMOVE_LORE slot:1 line:5
```

### REPLACE\_BLOCK

* Info: Zastępuje blok, na który patrzy gracz, innym blokiem
* Ustawienia komendy:
  * `{material}`: ID bloku (obsługiwane są stany bloków)
* Przykład:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - REPLACE_BLOCK STONE_BRICKS
    - REPLACE_BLOCK WATER[LEVEL=0]
```

### SEND\_BLANK\_MESSAGE

* Info: Wysyła Ci pustą wiadomość
* Brak ustawień komendy
* Przykład:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - SEND_BLANK_MESSAGE
```

### SEND\_MESSAGE

* Info: Wysyła Ci wiadomość
  * Obsługuje [MiniMessage](https://docs.papermc.io/adventure/minimessage/format/)
* Ustawienia komendy:
  * `{message}`: wiadomość, którą chcesz wysłać
* Przykład:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    playerCommands:
    - SEND_MESSAGE text:&fThis is a somewhat random text.
    - SEND_MESSAGE text:<yellow>Hello </yellow><blue>World</blue><yellow>!</yellow> # MiniMessage Suported, but dont use MiniMessage + vanilla at the same time
```

### SEND\_CENTERED\_MESSAGE

* Info: Wysyła Ci wiadomość wyśrodkowaną na czacie
  * Obsługuje [MiniMessage](https://docs.papermc.io/adventure/minimessage/format/)
* Ustawienia komendy:
  * `{message}`: wiadomość, którą chcesz wysłać
* Przykład:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - SEND_CENTERED_MESSAGE text:&fThis is a somewhat random text.
    - SEND_CENTERED_MESSAGE text:<yellow>Hello </yellow><blue>World</blue><yellow>!</yellow> # MiniMessage Suported, but dont use MiniMessage + vanilla at the same time
```


### SET\_ARMOR\_TRIM

* Info: Ustawia określony armor trim z określonym wzorem dla wskazanego slotu
* Ustawienia komendy:
  * `{slot}`: Slot, w którym zastosować komendę (slot -1 dla głównej ręki)
![](https://media.ssomar.com/m/docs-img-slots-info.png)
  * `{pattern}`: Wzór trimu (jeśli „null” lub „remove”, usunie obecny wzór). [Lista TrimPattern](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/inventory/meta/trim/TrimPattern.html)
  * `{patternMaterial}`: Materiał wzoru. [Lista TrimMaterial](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/inventory/meta/trim/TrimMaterial.html)
* Przykład:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - SET_ARMOR_TRIM slot:38 pattern:vex patternMaterial:netherite
    - SET_ARMOR_TRIM slot:38 pattern:null #to clear the armor trim
```


### SET\_BLOCK

* Info: Stawia blok na bloku wskazanym przez gracza
* Ustawienia komendy:
  * `{blockface}`: Możesz określić lub nie blockFace, aby na przykład wymusić postawienie powyżej. [BlockFaces](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/block/BlockFace.html)
  * `{material}`: ID bloku (obsługiwane są stany bloków) 
  * `{bypassProtection}`: Czy blok zostanie postawiony, nawet jeśli gracz nie ma uprawnienia
  * `[whitelistCurrentBlock]`: (opcjonalne) (domyślnie = można ustawić na każdym typie bloku) Lista bloków, z którymi obecny blok musi się zgadzać, aby został zastąpiony
    * Przykłady:
    * AIR, WATER
    * !STONE, !COBBLESTONE
* Przykład:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - SET_BLOCK blockface:UP material:OAK_WOOD
    - SET_BLOCK material:FURNACE[LIT=TRUE]
    - SET_BLOCK material:GOLD_BLOCK whitelistCurrentBlock:SAND,DIRT
```

### SET\_BLOCK\_POS

* Info: Ustawia blok w określonej pozycji
* Ustawienia komendy:
  * `{x}`: Współrzędna X
  * `{y}`: Współrzędna Y
  * `{z}`: Współrzędna Z
  * `{material}`: materiał bloku
  * `[bypassProtection]`: (opcjonalne) (domyślnie = false), czy omija ochronę regionów, claimów i wysp
  * `[replace]`: (opcjonalne) (domyślnie = true), czy zastępuje blok, jeśli już jakiś istnieje
  * `[whitelistCurrentBlock]`: (opcjonalne) (domyślnie = można ustawić na każdym typie bloku) Lista bloków, z którymi obecny blok musi się zgadzać, aby został zastąpiony
    * Przykłady:
    * AIR, WATER
    * !STONE, !COBBLESTONE
* Przykład:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - SET_BLOCK_POS x:0 y:0 z:0 material:STONE bypassProtection:false replace:true
    - SET_BLOCK_POS x:0 y:0 z:0 material:GOLD_BLOCK whitelistCurrentBlock:SAND,DIRT
```

### SET\_EQUIPPABLE\_MODEL

* Info: Ustawia dane modelu equippable przedmiotu w określonym slocie
* Ustawienia komendy:
  * `{slot}`: Numer slotu, w którym znajduje się docelowy przedmiot
  * `{model}`: Nazwa modelu wyposażenia, którą chcesz przypisać do przedmiotu
* Przykład:

```yml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - SET_EQUIPPABLE_MODEL slot:-1 model:minecraft:diamond
```

### SET\_EXECUTABLE\_BLOCK

* Info: Setblock, ale dla Executable Blocks. **(EXECUTABLE BLOCKS MUSI BYĆ ZAINSTALOWANY)**
* Ustawienia komendy:
  * `{id}`: ID executable block, który próbujesz postawić
  * `{x}`: Współrzędna X
  * `{y}`: Współrzędna Y
  * `{z}`: Współrzędna Z
  * `{world}`: Nazwa świata
  * `[replace]`: (opcjonalne) (domyślnie = true). Czy zastąpi istniejący blok na podanych współrzędnych, czy nie
  * `[bypassProtection]`: (opcjonalne) (domyślnie = false) jeśli chcesz ominąć ochrony, takie jak WorldGuard
  * `[ownerUUID]`: (opcjonalne) (domyślnie = brak właściciela) UUID przypuszczalnego właściciela executable block
* Przykład:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - SET_EXECUTABLE_BLOCK id:Mithril_Ore x:%block_x_int% y:%block_y_int% z:%block_z_int% world:%block_world% replace:false bypassProtection:true ownerUUID:%player_uuid%
```

### SET\_ITEM\_COLOR

* Info: Ustawia określony kolor przedmiotu (przedmioty, które można kolorować, jak skórzana zbroja / gwiazda fajerwerku)
*  Ustawienia komendy:
  * `{slot}`: Slot, w którym zostanie zastosowana. (-1 dla głównej ręki)

![](https://media.ssomar.com/m/docs-img-slots-info.png)
  * `{color}`: wartość liczbowa koloru. [Strona z wyborem kolorów](https://www.tydac.ch/color/)
* Przykład:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - SET_ITEM_COLOR slot:1 color:0
```

### SET\_ITEM\_ATTRIBUTE

* Info: Ustawia atrybut przedmiotu.
* Ustawienia komendy:
  * `{slot}`: Slot, w którym zostanie zastosowana. (-1 dla głównej ręki)
![](https://media.ssomar.com/m/docs-img-slots-info.png)
  * `{attribute}`: Atrybut, który chcesz dodać. [Attributes](https://hub.spigotmc.org/javadocs/spigot/org/bukkit/attribute/Attribute.html)
  * `{value}`: Wartość dla operacji
  * `{equipmentSlot}`: Slot dla atrybutu [EquipmentSlots](https://hub.spigotmc.org/javadocs/spigot/org/bukkit/inventory/EquipmentSlot.html)
* Przykład:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - SET_ITEM_ATTRIBUTE slot:%slot% attribute:GENERIC_ARMOR value:10 equipmentSlot:CHEST
```


### SET\_ITEM\_COOLDOWN

* Nakłada na gracza/cel cooldown na przedmiot
* Ustawienia komendy:
  * `{material or group}`: Typ materiału lub grupa. [Więcej informacji o grupie](https://www.minecraft.net/en-us/article/minecraft-java-edition-1-21-2)
  * `{cooldown}`: cooldown w sekundach
* Przykład:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - SET_ITEM_COOLDOWN material:ENDER_PEARL cooldown:10
```

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - SET_ITEM_COOLDOWN group:my_cooldown_group cooldown:10
```

### SET\_ITEM\_CUSTOM\_MODEL\_DATA

* Info: Ustawia określone custom model data dla określonego przedmiotu
* Ustawienia komendy:
  * `{slot}`: Slot, w którym zostanie zastosowana. (-1 dla głównej ręki)
    ![](https://media.ssomar.com/m/docs-img-slots-info.png)
  * `{customModelData}`: wartość customModelData
* Przykład:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - SET_ITEM_CUSTOM_MODEL_DATA slot:10 customModelData:10
```

### SET\_ITEM\_LORE

* Info: Ustawia linię lore
* Ustawienia komendy:
  * `{slot}`: Numer slotu (-1 dla głównej ręki)

![](https://media.ssomar.com/m/docs-img-slots-info.png)
* `{line}` : Jeśli chcesz ustawić pierwszą linię lore, wpisz 1
* `{text}`: Tekst nowej linii
* Przykład:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - SET_ITEM_LORE slot:%slot% line:3 text:&6LEGENDARY SWORD
```

### SET\_ITEM\_MATERIAL 

<CustomTag type="version" version="1.20.5" />
* Zastępuje materiał przedmiotu innym materiałem, zachowując nbt docelowego przedmiotu
* Ustawienia komendy:
  * `{slot}`: Numer slotu (-1 dla głównej ręki)

![](https://media.ssomar.com/m/docs-img-slots-info.png)
  * `{material}`: Materiał, w który ma się zmienić przedmiot
* Przykład:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - SET_ITEM_MATERIAL slot:10 material:DIAMOND_HOE
```

### SET\_ITEM\_MODEL

* Info: Ustawia niestandardowy model dla Twojego przedmiotu w określonym slocie
* Ustawienia komendy:
  * `{slot}`: Slot, w którym zostanie zastosowana. (-1 dla głównej ręki)
    ![](https://media.ssomar.com/m/docs-img-slots-info.png)
  * `{model}`: wartość modelu, którą chcesz zastosować do docelowego przedmiotu
* Przykład:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - SET_ITEM_MODEL slot:-1 model:minecraft:stone
```

### SET\_ITEM\_NAME

* Info: Ustawia niestandardową nazwę Twojego przedmiotu w określonym slocie
* Ustawienia komendy:
  * `{slot}`: Slot, w którym zostanie zastosowana. (-1 dla głównej ręki)
    ![](https://media.ssomar.com/m/docs-img-slots-info.png)
  * `{name}`: nowa nazwa przedmiotu
* Przykład:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - SET_ITEM_NAME slot:%slot% name:&eThis is the new name of the item
```

### SET\_ITEM\_POTIONCOLOR

* Info: Ustawia niestandardowy kolor mikstury w określonym slocie
* Ustawienia komendy:
  * `{slot}`: Slot, w którym zostanie zastosowana. (-1 dla głównej ręki)
    ![](https://media.ssomar.com/m/docs-img-slots-info.png)
  * `{color}`: Kolor, który chcesz zastosować. Aby wybrać kolor, przejdź do `https://www.tydac.ch/color/` i pobierz wartość `MapInfo Color` wybranego koloru.
* Przykład:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - SET_ITEM_POTIONCOLOR slot:%slot% color:10944256
```

### SET\_ITEM\_TOOLTIPSTYLE

* Info: Ustawia niestandardowy styl tooltipa przedmiotu w slocie.
* Ustawienia komendy:
  * `{slot}`: Slot, w którym zostanie zastosowana. (-1 dla głównej ręki)
    ![](https://media.ssomar.com/m/docs-img-slots-info.png)
  * `{tooltipModel}`: (wartość domyślna: `namespace:id`) ID tooltipa.
* Przykład:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - SET_ITEM_TOOLTIPSTYLE slot:-1 tooltipModel:namespace:id
```

### SET\_PLAYER\_TIME

* Info: Ustawia czas gracza bez wpływu na czas po stronie serwera.
* Ustawienia komendy:
  * `{time}`: Wartość czasu. Wpisz `-1`, aby przywrócić czas gracza do zależności od czasu po stronie serwera.
  * `{relative}`: (wartość domyślna: false) Jeśli nie jest true, ustawi czas z perspektywy gracza dosłownie na tę wartość. Jeśli true, weźmie aktualny czas świata i doda do niego podaną wartość, aby ustawić Twój aktualny czas z perspektywy gracza.
* Przykład:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - SET_PLAYER_TIME time:6000 relative:false
```

### SET\_PLAYER\_WEATHER

* Info: Ustawia pogodę gracza bez wpływu na pogodę po stronie serwera.
* Ustawienia komendy:
  * `{weather The time value}`: Ustawia pogodę gracza z jego perspektywy
    * Opcje:
      * RESET : Przywraca pogodę po stronie serwera
      * DOWNFALL : Deszcz lub śnieg w zależności od biomu
      * CLEAR : Czysta pogoda, chmury, ale bez deszczu.
* Przykład:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - SET_PLAYER_WEATHER weather:CLEAR
```

### SET\_TEMP\_BLOCK\_POS

* Info : Ustawia tymczasowy blok
* Ustawienia komendy:
  * `{x}`: Współrzędna X
  * `{y}`: Współrzędna Y
  * `{z}`: Współrzędna Z
  * `{world}`: Nazwa świata
  * `{material}`: ID bloku
  * `{time}`: Czas w tickach
  * `[bypassProtection]`: (opcjonalne) (domyślnie = false) Czy ignorować ingerencję osób trzecich, czy nie
  * `[whitelistCurrentBlock]`: (opcjonalne) (domyślnie = można ustawić na każdym typie bloku) Lista bloków, na które trzeba uważać
    * Przykłady:
    * AIR, WATER
    * !STONE, !COBBLESTONE


```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - SET_TEMP_BLOCK_POS x:%entity_x% y:%entity_y% z:%entity_z% world:%entity_world% material:BEDROCK time:40 bypassProtection:true whitelistCurrentBlock:!AIR,!WATER
```

:::warning
Nie zastępuje bloków, które mają dodatkowe dane (ekwipunek, obrót itd.)
:::

### SPAWN\_ENTITY\_ON\_CURSOR

* Info: Przyzywa encje na Twoim kursorze
  * Możesz podać [EntityType](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/entity/EntityType.html)
  * Lub definicję encji, przykład: `{HasVisualFire:1b,id:"minecraft:bee"}` (1.21.+)
  * Lub ID MythicMob
* Ustawienia komendy:
  * `{entity}`: Specyfikacja encji
  * `{amount}`: Liczba mobów, które pojawią się w tym miejscu
  * `[maxRange]`: (opcjonalne) (domyślnie = 200) Maksymalny zasięg przyzwania
* Przykład:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - SPAWN_ENTITY_ON_CURSOR entity:CREEPER amount:1
```

```
# With EntitySnapshot
- SPAWN_ENTITY_ON_CURSOR entity:{HasVisualFire:1b,id:"minecraft:bee"} amount:1

# With MythicMob ID
- SPAWN_ENTITY_ON_CURSOR entity:MyCustomBossID amount:1
```

### SUDO

* Info: Zmusza Cię do wykonania komendy
* Ustawienie komendy:
  * `{command}`: Komenda do wykonania
* Przykład:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - SUDO sit
    - SUDO say hi
```

### SUDO\_OP

* Info: Nadaje graczowi OP, wykonuje SUDO dla gracza i odbiera mu OP
* Dodatkowe info: Podczas posiadania OP gracz może wykonać tylko komendę podaną po SUDOOP, wszystkie inne komendy są blokowane, gdy gracz ma OP, a jeśli serwer się zawiesi, nic się nie stanie. Graczowi zostanie odebrane OP po ponownym połączeniu.
* Ustawienia komendy:
  * `{command}`: Komenda do wykonania z OP
* Przykład:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - SUDO_OP summon zombie
    - SUDO_OP fly
    - SUDO_OP god
    - SUDO_OP /replacenear 20 tnt
```

:::danger
Nie zalecamy używania tej komendy **zbyt często**. Jak wyjaśniono na górze tej strony, jeśli chcesz wykonywać komendy vanilla, użyj komendy execute (wyjaśnionej w FAQ [How to use vanilla commands](/executableitems/questions-or-guides/frequently-asked-questions/how-to-use-vanilla-commands)).

Używaj SUDOOP tylko wtedy, gdy absolutnie nie ma innej opcji: powinna to być ostateczność, a nie pierwszy wybór.
:::

### SWAP\_HAND

* Info: Zamienia aktualny przedmiot z przedmiotem z drugiej ręki
* Brak ustawień komendy
* Przykład:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - SWAP_HAND
```

### TRANSFER\_ITEM

* Info: Zamienia miejscami 2 przedmioty w ekwipunku według slotów
* Ustawienia komendy:
  * `{slot of launcher}`: Slot docelowy dla slotu nr 1
  * `{slot of receiver}`: Slot docelowy dla slotu nr 2
  
![](https://media.ssomar.com/m/docs-img-slots-info.png)
  * `[boolean drop]`: (opcjonalne) (domyślnie = false) Czy slot wykonującego zostaje wyrzucony podczas zamiany, czy nie

### XP_BOOST

* Info: Zwiększa zdobywane xp na pewien czas.
* Ustawienia komendy:
  * `{multiplier}`: Wartość mnożnika XP
  * `{timeinsecs}`: Czas trwania w sekundach
* Przykład:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - XP_BOOST 2 10
```

:::info
Uważaj! Ta komenda może się kumulować, więc jeśli uruchomisz ją wielokrotnie, otrzymasz coraz większe mnożniki, jeśli czas między nimi nie wystarcza, aby ostatnie przyspieszenie wygasło.\
```yaml
- XP_BOOST 2 5
- DELAY 1
- XP_BOOST 2 5
```

Oznacza to, że XP zostanie zwiększone w tej kolejności:
* 1 sekunda: x2
* 4 sekundy: x4
* 1 sekunda: x2
:::
