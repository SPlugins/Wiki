---
description: >-
  Lista mieszanych komend SCore działających na graczu i encji: AROUND, DAMAGE,
  TELEPORT, CUSTOMDASH i inne, z ustawieniami i przykładami.
source_hash: 85a12e51973cc62f
translated_at: '2026-12-08T14:03:44.737Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
# Mieszane komendy (gracz i encja)

:::info
Te niestandardowe komendy działają dla gracza, ale także dla encji

Czyli w:
* playerCommands
* targetCommands
* entityCommands
* ownerCommands
* ...
:::

_Posortowane alfabetycznie_

### ADD\_TEMPORARY\_ATTRIBUTE

* Info: Dodaje tymczasowe atrybuty graczowi/encji
* Ustawienia komendy:
    * `{attribute}` : [Lista atrybutów](https://hub.spigotmc.org/javadocs/spigot/org/bukkit/attribute/Attribute.html#field-summary)
    * `{amount}` : Wartość typu double, którą będzie miał tymczasowy atrybut
    * `{operation}` : [Lista operacji](https://hub.spigotmc.org/javadocs/spigot/org/bukkit/attribute/AttributeModifier.Operation.html#enum-constant-summary)
    * `{time in ticks}` : Czas, po którym atrybut wygaśnie
* Przykład:
  * `ADD_TEMPORARY_ATTRIBUTE GRAVITY 2 ADD_NUMBER 5`
  * `ADD_TEMPORARY_ATTRIBUTE attribute:SCALE amount:1.2 operation:ADD_NUMBER timeinticks:120`

### ALL\_PLAYERS

* Info: Wybiera wszystkich graczy.
* Ustawienie komendy: 
  * `{command}`: Komenda, która zostanie wykonana
* Przykład:

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - ALL_PLAYERS SEND_MESSAGE Hello %parseother_`{%around_target%}`_`{player_name}`%
  activator1: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of target
    targetCommands:
    - ALL_PLAYERS SEND_MESSAGE %target% has been hit by %player%
  activator2: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of entity
    entityCommands:
    - ALL_PLAYERS SEND_MESSAGE %entity% has been hit by %player%
```

Uruchomienie wielu komend: daj losowy przedmiot wszystkim graczom, nie wszyscy gracze dostaną ten sam.

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - ALL_PLAYERS RANDOM_RUN selectionCount:1 <+> ei give %around_target% candy1 1 <+> ei give %around_target% candy2 1 <+> ei give %around_target% candy3 1 <+> RANDOM_END
  activator1: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of target
    targetCommands:
    - ALL_PLAYERS RANDOM_RUN selectionCount:1 <+> ei give %around_target% candy1 1 <+> ei give %around_target% candy2 1 <+> ei give %around_target% candy3 1 <+> RANDOM_END
  activator2: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of entity
    entityCommands:
    - ALL_PLAYERS RANDOM_RUN selectionCount:1 <+> ei give %around_target% candy1 1 <+> ei give %around_target% candy2 1 <+> ei give %around_target% candy3 1 <+> RANDOM_END
```

### ALL\_MOBS

* Info: Wybiera wszystkich graczy.
* Ustawienie komendy: 
    * `{command(s)}`: Komenda, która zostanie wykonana
* Przykład:

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - ALL_MOBS DAMAGE 5
    - ALL_MOBS BLACKLIST(ZOMBIE,ARMORSTAND) DAMAGE 20
    - ALL_MOBS WHITELIST(ZOMBIE) DAMAGE 20
  activator1: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of target
    targetCommands:
    - ALL_MOBS DAMAGE 5
    - ALL_MOBS BLACKLIST(ZOMBIE,ARMORSTAND) DAMAGE 20
    - ALL_MOBS WHITELIST(ZOMBIE) DAMAGE 20
  activator2: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of entity
    entityCommands:
    - ALL_MOBS DAMAGE 5
    - ALL_MOBS BLACKLIST(ZOMBIE,ARMORSTAND) DAMAGE 20
    - ALL_MOBS WHITELIST(ZOMBIE) DAMAGE 20

```

Uruchomienie wielu playerCommands:

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - ALL_MOBS DAMAGE 5 <+> effect give %around_target_uuid% strength 10 1
  activator1: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of target
    targetCommands:
    - ALL_MOBS DAMAGE 5 <+> effect give %around_target_uuid% strength 10 1
  activator2: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of entity
    entityCommands:
    - ALL_MOBS DAMAGE 5 <+> effect give %around_target_uuid% strength 10 1

```

:::info
Obsługuje blacklist i whitelist
:::

### AROUND

* Info: Wybiera graczy w określonym promieniu i sprawia, że wykonują komendy
* Ustawienia komendy:
  * `{distance}`: Jak daleko w promieniu komenda będzie wybierać graczy (domyślnie 3)
  * `{displayMsgIfNoPlayer}`: (true lub false) Informuje użytkownika przedmiotu, czy udało się wybrać graczy, czy nie (domyślnie true)
  * `{throughBlocks}`: Określa, czy komenda obejmie graczy znajdujących się za blokami, czy nie (domyślnie true)
  * `{safeDistance}`: Jeśli odległość między celem a wywołującym jest mniejsza lub równa wartości safeDistance, cel nie zostanie objęty komendą. (domyślnie 0)
  * `{offsetYaw}`: Kierunek yaw, w którym ma być przesunięcie (niezależnie od wartości yaw punktu początkowego)
  * `{offsetPitch}`: Kierunek pitch, w którym ma być przesunięcie (niezależnie od wartości yaw punktu początkowego)
  * `{offsetDistance}`: Po obliczeniu offsetYaw i offsetPitch, przy użyciu tej wartości przesuwa pozycję/punkt środkowy komendy AROUND względem współrzędnych xyz punktu początkowego.
  * `{limit}`: Liczba celów, które mogą zostać objęte komendą 
  * `{sort}`: Przydatne przy opcji limit. 
    * NEAREST : Wybiera encje najbliższe punktu początkowego.
    * RANDOM : Losowo wybiera dowolną encję w zasięgu komendy.
  * `{regionCheck}`: true/false. Jeśli true, komenda AROUND sprawdzi, czy cel znajduje się na dziczy albo w claimie rzucającego (w kontekście pluginu GriefPrevention) (wkrótce zostanie zaktualizowana o sprawdzanie z innymi pluginami do claimów)
  * `{commands}`: Komendy, które zostaną wykonane dla wybranych graczy.

:::tip
Możesz dodać **wiele komend**! Użyj separatora `<+>`

Przykład: `SEND_MESSAGE &cYou will be damaged in 5 seconds <+> DELAY 5 <+> DAMAGE 5`
:::

:::info
**Placeholdery:** Placeholdery są takie same jak [Player Placeholders](https://splugins.net/docs/tools-for-all-plugins-score/placeholders#player-placeholders), ale musisz zamienić „player” na „around\_target”

Przykład: %around\_target%, %around\_target\_uuid%
:::

:::info
**Liczba celów:** `%around_target_count%` podaje liczbę graczy wybranych przez komendę. Jest taka sama dla każdego celu i uwzględnia cele pozostałe po `distance`, `safeDistance`, `throughBlocks` oraz `regionCheck` i `limit`. `CONDITIONS(...)` sprawdzane na każdym celu nie są brane pod uwagę. Obsługuje skrót `+N` / `-N`: `%around_target_count%-1`.

Przykład: `AROUND distance:10 displayMsgIfNoPlayer:false SEND_MESSAGE &eYou are one of the %around_target_count% players hit !`
:::

* Przykłady:

To przywołuje piorun na graczy w promieniu 20 bloków

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - AROUND distance:20 displayMsgIfNoPlayer:false execute at %around_target% run summon lightning_bolt
```

Wyślij wiadomość do graczy znajdujących się między 5 a 10 blokami

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - AROUND distance:10 displayMsgIfNoPlayer:true throughBlocks:true safeDistance:5 SENDMESSAGE &eIt is a test !
```

:::warning
Możesz zagnieżdżać AROUND z komendami: AROUND, IF, NEAREST, ALL\_PLAYERS

Jeśli to zrobisz, separator i placeholdery będą się zmieniać w zależności od poziomu zagnieżdżenia.

separator komendy bazowej : `<+>`

pierwsza zagnieżdżona komenda : `<+::step1>`

... : `<+::step2>`; , `<+::step3>`, ...

placeholder bazowy : %around\_target%

pierwsza zagnieżdżona komenda : %around\_target::step1%

... : %around\_target::step2%, %around\_target::step3%, ...
:::

Przykłady:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - AROUND distance:5 displayMsgIfNoPlayer:false say &a(0)&e%around_target% <+> DELAY 3 <+> AROUND distance:5 displayMsgIfNoPlayer:false say &a(1)&e%around_target::step1% <+::step1> DELAY 3 <+::step1> AROUND distance:5 displayMsgIfNoPlayer:false say &a(2)&e%around_target::step2%
```

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - AROUND say &a(0)&e%around_target% <+> DELAY 3 <+> NEAREST 10 say &a(1)&e%around_target::step1%
```

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - AROUND distance:10 throughBlocks:false displayMsgIfNoPlayer:false say &a(0)&e%around_target% <+> DELAY 3 <+> AROUND distance:5 displayMsgIfNoPlayer:false say &a(1)&e%around_target::step1% and x &c%around_target_x::step1% <+::step1> IF %around_target_x::step1%>10 say &aThe target &e%around_target_x::step2% <+::step2> effect give %around_target::step2% slowness 20
```

:::info
Możesz dodać niestandardowe **warunki** z placeholderami, aby dostosować wybieranych graczy

Format:  AROUND \<settings> CONDITIONS(\<conditions>) \<command>

     \<settings>  to ustawienia komendy

     \<conditions> to warunki

Format warunków:  CONDITIONS(%::\<my\_placeholder\_name>::%\<comparator>\<value>)

      \<my\_placeholder\_name> to nazwa placeholdera

      \<comparator> Komparator: „`<`”, „`<=`”, „`=`”, „`>`”, „`>=`”

      \<value> wartość

 Możesz dodać wiele warunków, używając separatora „&&”
:::

* Przykłady:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - 'AROUND distance:10 CONDITIONS(%::player_health::%>10&#x26;&#x26;%::player_name::%=2Ssomar) SEND_MESSAGE &#x26;eclick'
```

:::info
Pamiętaj, że część CONDITIONS() parsuje zawarte w niej placeholdery względem gracza wybranego przez komendę AROUND. Dlatego w powyższych placeholderach sprawdzane jest, czy zdrowie celu jest większe niż 10 oraz czy gracz wybrany przez komendę AROUND nazywa się „2Ssomar”
:::

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - AROUND distance:10 displayMsgIfNoPlayer:false CONDITIONS(%::parseother_`{%player%}`_`{betterteams_name}`::%!=%::betterteams_name::%) effect give %around_target% weakness 10 10 true
```

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - 'AROUND distance:2 CONDITIONS(%::player_name::%!=%player%) DAMAGE 15'
```

:::info
Placeholdery pochodzące z pluginów takich jak ExecutableItems, ExecutableBlocks nie będą parsowane względem gracza objętego komendą AROUND.

Na przykład w ExecutableBlocks CONDITIONS(%var\_faction%=%::factionsuuid\_faction\_name::%) sprawdza, czy wartość zmiennej factions bloku jest równa frakcji wybranego gracza\
Źródło placeholderów: [PlaceholderAPI](https://factions.support/placeholderapi/))
:::

### BACK\_DASH

* Info: Wyrzuca gracza/cel w kierunku przeciwnym do tego, w którym patrzy **(NIE MOŻNA ZOSTAĆ WYRZUCONYM W POWIETRZU)**
* Ustawienie komendy:
  * `{amount}`: Wartość określająca siłę wyrzutu
* Przykład:

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - BACK_DASH 5
  activator1: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of target
    targetCommands:
    - BACK_DASH 5
  activator2: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of entity
    entityCommands:
    - BACK_DASH 5
```

### BURN

* Info: Podpala gracza/cel
* Ustawienie komendy:
 * `{timeinsecs}`: Czas palenia w sekundach
* Przykład:

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - BURN 200
  activator1: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of target
    targetCommands:
    - BURN 200
  activator2: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of entity
    entityCommands:
    - BURN 200
```

### CONSOLE\_MESSAGE

* Info: Wysyła wiadomość do konsoli
* Ustawienie komendy:
  * `{text}`: Tekst wysyłany do konsoli
* Przykład:

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - CONSOLE_MESSAGE This is a debug message sent to the %player%
  activator1: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of target
    targetCommands:
    - CONSOLE_MESSAGE This is a debug message sent to the %player% triggered by %target%
  activator2: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of entity
    entityCommands:
    - CONSOLE_MESSAGE This is a debug message sent to the %player% triggered by %entity%
```

### COPY\_EFFECTS

* Info: Kopiuje efekty celu
* Ustawienie komendy:
  * `[limitDuration]`: (opcjonalne) (domyślnie = bez limitu) oznacza, że jeśli cel ma na przykład 3 minuty efektu trucizny, a ustawisz limit na 5 sekund, otrzymasz efekt trucizny tylko na 5 sekund
* Przykład:

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - COPY_EFFECTS 5 # Using this will copy the player's own effects
  activator1: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of target
    targetCommands:
    - COPY_EFFECTS 5 # Using this will copy the target effects into the player
  activator2: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of entity
    entityCommands:
    - COPY_EFFECTS 5 # Using this will copy the entity effects into the player 
```

### CUSTOMDASH1

* Info: Wyrzuca cię w określone miejsce
* Ustawienia komendy:
  * `{x}`: Współrzędna X
  * `{y}`: Współrzędna Y
  * `{z}`: Współrzędna Z
  * `{fallDamage}`: true lub false. Określa, czy gracz otrzyma obrażenia od upadku po wyrzuceniu przez komendę.
* Przykład:

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - CUSTOMDASH1 %player_x% %player_y%+5 %player_z% true # This will dash up the player
  activator1: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of target
    targetCommands:
    - CUSTOMDASH1 %target_x% %target_y%+5 %target_z% true # This will dash up the target
  activator2: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of entity
    entityCommands:
    - CUSTOMDASH1 %entity_x% %entity_y% %entity_z% true # This will dash up the entity
```

Jeśli masz aktywatory powiązane z dwoma typami celów, możesz zrobić tak

* Przykład 1 | Instancja gracz - encja | Dash gracza w stronę encji

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    option: # Activator instance of player and entity
    playerCommands:
    - CUSTOMDASH1 %entity_x% %entity_y% %entity_z% true
    entityCommands: []
```

* Przykład 2 | Instancja gracz - encja | Dash encji w stronę gracza

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    option: # Activator instance of player and entity
    playerCommands: []
    entityCommands: 
    - CUSTOMDASH1 %player_x% %player_y% %player_z% true
```

* Przykład 3 | Instancja gracz - blok | Dash gracza w stronę bloku

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    option: # Activator instance of player and block
    playerCommands: 
    - CUSTOMDASH1 %block_x% %block_y% %block_z% true
    blockCommands: []
```

Możesz zwiększyć siłę komendy, uruchamiając ją wiele razy (ale nie w tym samym ticku, muszą być rozdzielone w czasie, w przeciwnym razie nie ma to sensu, ponieważ gracz wykonuje dash z tej samej pozycji względem lokalizacji), przykłady:

* Ręczne uruchomienie wiele razy

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - CUSTOMDASH1 %player_x% %player_y%+5 %player_z% true # This will dash up the player
    - DELAYTICK 1
    - CUSTOMDASH1 %player_x% %player_y%+5 %player_z% true # This will dash up the player
    - DELAYTICK 1
    - CUSTOMDASH1 %player_x% %player_y%+5 %player_z% true # This will dash up the player
```

* Użycie komendy narzędziowej LOOP START

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - 'LOOP START: 3'
    - CUSTOMDASH1 %player_x% %player_y%+5 %player_z% true # This will dash up the player
    - DELAYTICK 1
    - LOOP END
```

### CUSTOMDASH2

* Info: Wyrzuca cię z dala od określonego miejsca
* Ustawienia komendy:
  * `{x}`: Współrzędna X
  * `{y}`: Współrzędna Y
  * `{z}`: Współrzędna Z
  * `{strength}`: Siła dasha
* Przykład:

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - CUSTOMDASH2 %player_x% %player_y%+5 %player_z% 5 # This will dash down the player with strength 5
  activator1: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of target
    targetCommands:
    - CUSTOMDASH2 %target_x% %target_y%+5 %target_z% 5 # This will dash down the target with strength 5
  activator2: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of entity
    entityCommands:
    - CUSTOMDASH2 %entity_x% %entity_y% %entity_z% 5 # This will dash down the entity with strength 5
```

Jeśli masz aktywatory powiązane z dwoma typami celów, możesz zrobić tak

* Przykład 1 | Instancja gracz - encja | Dash gracza z dala od encji

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    option: # Activator instance of player and entity
    playerCommands:
    - CUSTOMDASH1 %entity_x% %entity_y% %entity_z% 5
    entityCommands: []
```

* Przykład 2 | Instancja gracz - encja | Dash encji z dala od gracza

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    option: # Activator instance of player and entity
    playerCommands: []
    entityCommands: 
    - CUSTOMDASH1 %player_x% %player_y% %player_z% 5
```

* Przykład 3 | Instancja gracz - blok | Dash gracza z dala od bloku

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    option: # Activator instance of player and block
    playerCommands: 
    - CUSTOMDASH1 %block_x% %block_y% %block_z% 5
    blockCommands: []
```

### CUSTOMDASH3

* Info: Wykonuje dash celu zgodnie z określoną funkcją matematyczną
* Ustawienia komendy:
  * `{function}`: Funkcja matematyczna do zastosowania. [Strona z kalkulatorem funkcji](https://www.geogebra.org/calculator)
  * `{max x value}`: Maksymalna wartość x funkcji
  * `{front z}`: Czy dash jest do przodu, czy do tyłu
* Przykład:

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - CUSTOMDASH3 cosx 10 true
  activator1: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of target
    targetCommands:
    - CUSTOMDASH3 cosx 10 true
  activator2: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of entity
    entityCommands:
    - CUSTOMDASH3 cosx 10 true
```

### DAMAGE

* Info: Zadaje graczowi określoną ilość obrażeń. (Obrażenia zadane za pomocą tej komendy są liczone jako obrażenia gracza)
  * Ta komenda wyzwala aktywatory związane z obrażeniami z ExecutableItems i ExecutableEvents
  *   Typ obrażeń Spigot to ENTITY\_ATTACK, jeśli w aktywatorze uczestniczy gracz.

      W przeciwnym razie typ obrażeń Spigot to CUSTOM
* Ustawienia komendy:
  * `{amount}`: Ilość obrażeń w punktach życia (nie w sercach)
  * `ifStr:` (domyślnie false): true lub false, wzmacniane efektem Strength, Strength 1 -> + 1.5 obrażeń, ....
  * `ifAttr:` (domyślnie false): true lub false, wzmacniane atrybutem ataku: pobiera sumę wszystkich twoich istniejących atrybutów ATTACK_DAMAGE z operatorem `MULTIPLY_SCALAR_1`, mnoży ją na podstawie twoich aktualnych obrażeń ataku (wraz z efektem strength, jeśli jest włączony)
  <br/>
  :::info
  Wzór:  
  `total damage` = (`amount` * `strength effect`) * (`sum of all of your attack damage attributes with the operator (add_multiplied_total/MULTIPLY_SCALAR_1)`+1) 
  :::
  * `type:` Typ obrażeń, przykład `type:MAGIC` -> [Lista DamageType](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/damage/DamageType.html)
* Przykład:

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - DAMAGE 20 true true # Apply 20 of damage to the player
  activator1: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of target
    targetCommands:
    - DAMAGE 20 true true # Apply 20 of damage to the target
  activator2: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of entity
    entityCommands:
    - DAMAGE 20 true true # Apply 20 of damage to the entity 
```

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - DAMAGE 25% # Will apply 25% of the max health of the player as damage
  activator1: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of target
    targetCommands:
    - DAMAGE 25% # Will apply 25% of the max health of the target as damage
  activator2: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of entity
    entityCommands:
    - DAMAGE 25% # Will apply 25% of the max health of the entity as damage
```

:::info
Aby zadać prawdziwe obrażenia, możesz użyć:\
\- 1.20.5++ użyj komendy /minecraft\:damage, na przykład\
minecraft\:damage %target% 10 by %player%\
\
\- 1.20.5-- użyj komendy REGAIN HEALTH, nie jest to najlepsze rozwiązanie, ale działa jako obejście.
:::

### DAMAGE\_NO\_KNOCKBACK

* Info: Zadaje graczowi określoną ilość obrażeń bez odrzutu. (Obrażenia zadane za pomocą tej komendy nie są liczone jako obrażenia gracza, a raczej jako obrażenia pośrednie)
  * Ta komenda wyzwala aktywatory związane z obrażeniami z ExecutableItems i ExecutableEvents
  *   Typ obrażeń Spigot to ENTITY\_ATTACK, jeśli w aktywatorze uczestniczy gracz.

      W przeciwnym razie typ obrażeń Spigot to CUSTOM
* Ustawienia komendy:
  * `{amount}`: Ilość obrażeń w punktach życia (nie w sercach)
  * `ifStr:` (domyślnie false): true lub false, wzmacniane efektem Strength, Strength 1 -> + 1.5 obrażeń, ....
  * `ifAttr:` (domyślnie false): true lub false, wzmacniane atrybutem ataku: dla gracza z 500% bonusu do obrażeń komenda zada 5 x „\<damage>”.
* Przykład:

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - DAMAGE_NO_KNOCKBACK 20 true true # Apply 20 of damage to the player
  activator1: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of target
    targetCommands:
    - DAMAGE_NO_KNOCKBACK 20 true true # Apply 20 of damage to the target
  activator2: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of entity
    entityCommands:
    - DAMAGE_NO_KNOCKBACK 20 true true # Apply 20 of damage to the entity 
```

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - DAMAGE_NO_KNOCKBACK 25% # Will apply 25% of the max health of the player as damage
  activator1: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of target
    targetCommands:
    - DAMAGE_NO_KNOCKBACK 25% # Will apply 25% of the max health of the target as damage
  activator2: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of entity
    entityCommands:
    - DAMAGE_NO_KNOCKBACK 25% # Will apply 25% of the max health of the entity as damage
```

### DAMAGE\_BOOST

* Info: Pozwala nadać sobie niestandardowy bonus do obrażeń
  * Ta komenda zwiększa także obrażenia niestandardowych komend, np. (DAMAGE, DAMAGE\_NO\_KNOCKBACK)
  * Ta komenda nie zwiększa obrażeń pocisków
* Ustawienia komendy:
  * `{modification in percentage example 100}`: Wartość bonusu. Przykład poniżej:
    * 50 = Zadajesz +50% obrażeń
    * -80 = Zadajesz -80% obrażeń
  * `{timeinticks}`: Czas trwania niestandardowego bonusu do obrażeń
* Przykład: (Poniższa komenda daje ci +50% zadawanych obrażeń przez 10 s)

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - DAMAGE_BOOST 50 200 # This will boost the damage of the player
  activator1: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of target
    targetCommands:
    - DAMAGE_BOOST 50 200 # This will boost the damage of the target
  activator2: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of entity
    entityCommands:
    - DAMAGE_BOOST 50 200 # This will boost the damage of the entity

```

Tej komendy można użyć wiele razy, a bonusy będą się kumulować. W tym przykładzie w przedziale \[0-10] sekund gracz zadaje 50% więcej obrażeń, w przedziale \[10-20] sekund zadaje 100% więcej obrażeń, a w przedziale \[20-30] sekund znów 50% więcej obrażeń, ponieważ w przedziale \[10-20] nałożyły się dwie komendy DAMAGE\_BOOST.

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - DAMAGE_BOOST 50 200 # This will boost the damage of the player by 50% for 200 ticks (10 seconds)
    - DELAY 10 # Delay of 10 seconds
    - DAMAGE_BOOST 50 200 # This will boost the damage of the player by 50% for 200 ticks (10 seconds)
```

### DAMAGE\_RESISTANCE

* Info: Pozwala nadać sobie niestandardową odporność na obrażenia, dając sobie niestandardowe mnożniki otrzymywanych obrażeń
* Ustawienia komendy:
  * `{modification in percentage example 100}`: Wartość mnożnika. Przykład poniżej:
    * 50 = Otrzymujesz +50% obrażeń\
      -80 = Otrzymujesz -80% obrażeń
  * `{timeinticks}`: Czas trwania niestandardowej odporności na obrażenia
* Przykład: (Poniższa komenda sprawia, że otrzymujesz +50% obrażeń przez 10 s)

```yaml
- DAMAGE_RESISTANCE 50 200
```

### EQUIPMENT\_VISUAL\_REPLACE

* Info: Zamienia WIZUALNIE (bez ryzyka utraty przedmiotów) slot wyposażenia na określony materiał
  * Wymaga [ProtocolLib](https://www.spigotmc.org/resources/protocollib.1997/).
  * Wizualna zmiana jest widoczna dla graczy, którzy widzą gracza / encję (oraz dla samego gracza). Gracz, który zbliży się później, również ją zobaczy.
  * Encja ma jedną wizualną zmianę na slot: nowa komenda EQUIPMENT\_VISUAL\_REPLACE na tym samym slocie zastępuje poprzednią, z nowym czasem. Wizualna zmiana kończy się po `{timeinticks}`, po użyciu EQUIPMENT\_VISUAL\_CANCEL albo gdy encja zginie, zniknie lub gracz opuści serwer.
* Ustawienia komendy:
  * `{EquipmentSlot}`: Slot
    * Opcje:
      * -1
      * 40
      * 36
      * 37
      * 38
      * 39
  * `{material}`: ID przedmiotu materiału, na który chcesz zamienić, lub ID EI
  * `{amount}`: Liczba przedmiotów w stosie 
  * `{timeinticks}`: Jak długo będzie trwać przebranie. (20 ticków = 1 sek.)
*   Przykład: 

```yaml
- EQUIPMENT_VISUAL_REPLACE 39 CARVED_PUMPKIN 1 100
```

```yaml
- EQUIPMENT_VISUAL_REPLACE 39 EI:test 1 100
```

### EQUIPMENT\_VISUAL\_CANCEL

* Info: Anuluje komendę EQUIPMENT\_VISUAL\_REPLACE
  * Działa na graczach i na mobach: gracze, którzy widzą encję, odzyskują w tym slocie jej prawdziwy przedmiot.
* Ustawienie komendy:
  * `{EquipmentSlot}`: Slot
    * Opcje:
      * -1
      * 40
      * 36
      * 37
      * 38
      * 39
* Przykład:

```yaml
- EQUIPMENT_VISUAL_CANCEL 39
```

### FORCE\_DROP

* Aliasy: `FORCEDROP`, `DROPSPECIFICEI`
* Info: Zmusza gracza/encję do upuszczenia przedmiotu. Obsługuje dwa tryby:
  * **Tryb slotu**: upuszcza przedmiot z podanego slotu ekwipunku
  * **Tryb EI ID**: upuszcza z ekwipunku wszystkie przedmioty pasujące do podanego ID ExecutableItem (tylko gracz)
* Ustawienia komendy:
  * `slot:`: liczba, -1 dla głównej ręki (domyślnie: -1). Zobacz obrazek ze slotami poniżej.
  * `ei_id:`: ID ExecutableItem do upuszczenia (nadpisuje tryb slotu, jeśli zostanie podane)

![](https://media.ssomar.com/m/docs-img-slots-info.png)

* Przykłady:

```yaml
# Drop the item in main hand
- FORCE_DROP slot:-1

# Drop the item in slot 5
- FORCE_DROP slot:5

# Drop all items with the EI id "excalibursword" from the player's inventory
- FORCE_DROP ei_id:excalibursword
```

### FRONTDASH

* Info: Wyrzuca gracza/cel w kierunku, w którym patrzy
* Ustawienia komendy:
  * `{number}`: Wartość określająca siłę wyrzutu
  * `{custom_y}` : Ustawia pionowe wzmocnienie (radzę ustawić małą wartość, np. 0.5 - 1, jeśli nie chcesz wysokiego skoku.)
  * `{falldamage}`: włącza lub wyłącza obrażenia od upadku
* Przykład:

```yaml
- FRONTDASH 5 0.5 false
```

### GLACIAL\_FREEZE

* Info: Nakłada zamrożenie ze śniegu z Minecraft 1.18
* Ustawienie komendy:
 * `{time in ticks}`: Czas zamrożenia w tickach. (20 ticków = 1 sek.)
* Przykład:

```yaml
- GLACIAL_FREEZE 160
```

### GLOWING

* Info: Nakłada na gracza efekt świecenia
* Ustawienia komendy:
  * `{time in ticks}`: Czas trwania świecenia w tickach
  * `{color}`: Jaki kolor będzie miało świecenie. [Odniesienie do kolorów](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/Color.html)
* Przykład:

```yaml
- GLOWING 100 BLUE
```

### HITSCAN\_ENTITIES

* Info: Pozwala uruchomić komendę w określonym kierunku na encjach
* Ustawienia komendy:
  * `{range}`: Jak daleko może znajdować się encja, aby została wybrana przez komendę HITSCAN
  * `{radiusOfHitscan}`: Jak SZEROKI jest walec. To w zasadzie różnica między strzałem kulą a strzałem kulą armatnią.
  * `{pitch}`: W jakim kierunku strzelać, względem pitch gracza
  * `{yaw}`: To samo co Pitch, ale dla yaw
  * `{leftRightShift}`:
    * -5 = hitscan ZACZYNA się 5 bloków na lewo.
    * 0 = Hitscan jest wyśrodkowany na graczu.
    * 5 = hitscan ZACZYNA się 5 bloków na prawo od gracza. 
  * `{yShift}`: To samo co lewo/prawo, ale dla innej osi. 
  * `{throughEntities}`: Boolean: Czy HITSCAN może przechodzić przez encje.
  * `{throughBlocks}`: Boolean: Czy HITSCAN może przechodzić przez bloki.
  * `{limit}`: Liczba celów, które mogą zostać objęte komendą
  * `{sort}`: Przydatne przy opcji limit.
    * NEAREST : Wybiera encje najbliższe punktu początkowego.
    * RANDOM : Losowo wybiera dowolną encję w zasięgu komendy.
  * `{regionCheck}`: true/false. Jeśli true, komenda AROUND sprawdzi, czy cel znajduje się na dziczy albo w claimie rzucającego (w kontekście pluginu GriefPrevention) (wkrótce zostanie zaktualizowana o sprawdzanie z innymi pluginami do claimów)
  * `{command(s)}`: Tak samo jak w komendach AROUND, możesz wpisać `command1 <+> command2` ... i użyć placeholdera %around\_target%
* Przykład:

```yaml
HITSCAN_ENTITIES range:5 radius:0 pitch:0 yaw:0 leftRightShift:0 yShift:0 throughBlocks:true throughEntities:true HEAL 10 <+> BACKDASH 5
```

:::info
Komendy po `HITSCAN_ENTITIES` (i po każdym `<+>`) są wykonywane na **każdej trafionej encji**, tak jak komendy encji: `REGAIN_HEALTH 4` leczy trafioną encję, a nie rzucającego. Aby zadziałać na rzucającego, użyj zwykłej komendy vanilla z `%player%`, na przykład `HITSCAN_ENTITIES range:8 DAMAGE 4 <+> effect give %player% instant_health 1 0 true`.
:::
* Obrazek ułatwiający zrozumienie:
![](https://media.ssomar.com/m/docs-img-hitscan-entities.png)

### HITSCAN\_PLAYERS

* Info: Pozwala uruchomić komendę w określonym kierunku na graczach
* Ustawienia komendy:
  * `{range}`: Jak daleko może znajdować się encja, aby została wybrana przez komendę HITSCAN
  * `{radiusOfHitscan}`: Jak SZEROKI jest walec. To w zasadzie różnica między strzałem kulą a strzałem kulą armatnią.
  * `{pitch}`: W jakim kierunku strzelać, względem pitch gracza
  * `{yaw}`: To samo co Pitch, ale dla yaw
  * `{leftRightShift}`:
    * -5 = hitscan ZACZYNA się 5 bloków na lewo.
    * 0 = Hitscan jest wyśrodkowany na graczu.
    * 5 = hitscan ZACZYNA się 5 bloków na prawo od gracza.
  * `{yShift}`: To samo co lewo/prawo, ale dla innej osi.
  * `{throughEntities}`: Boolean: Czy HITSCAN może przechodzić przez encje.
  * `{throughBlocks}`: Boolean: Czy HITSCAN może przechodzić przez bloki.
  * `{limit}`: Liczba celów, które mogą zostać objęte komendą
  * `{sort}`: Przydatne przy opcji limit.
    * NEAREST : Wybiera encje najbliższe punktu początkowego.
    * RANDOM : Losowo wybiera dowolną encję w zasięgu komendy.
  * `{regionCheck}`: true/false. Jeśli true, komenda AROUND sprawdzi, czy cel znajduje się na dziczy albo w claimie rzucającego (w kontekście pluginu GriefPrevention) (wkrótce zostanie zaktualizowana o sprawdzanie z innymi pluginami do claimów)
  * `{command(s)}`: Tak samo jak w komendach AROUND, możesz wpisać `command1 <+> command2` ... i użyć placeholdera %around\_target%
* Przykład:

```yaml
- HITSCAN_PLAYERS range:5 radius:0 pitch:0 yaw:0 leftRightShift:0 yShift:0 throughBlocks:true throughEntities:true DAMAGE 5 <+> JUMP 5
```
* Obrazek ułatwiający zrozumienie:
  ![](https://media.ssomar.com/m/docs-img-hitscan-players.png)

### INVULNERABILITY

* Info: Ustawia gracza jako nieśmiertelnego na określony czas
* Ustawienie komendy:
 * `{ticks}`: Czas nieśmiertelności w tickach. (20 ticków = 1 sek.)
  * Obsługuje wartości ujemne, aby skrócić czas nieśmiertelności, takiej jak ta po otrzymaniu ciosu.
* Przykład:

```yaml
- INVULNERABILITY 60
```

### JUMP

* Info: Wyrzuca gracza w powietrze
* Ustawienia komendy:
  * `{number}`: Jak silny będzie wyrzut
  * `{fall damage}`: (opcjonalne) (domyślnie = false) Wybierz, czy komenda ma powodować obrażenia od upadku.
* Przykład:

```yaml
- JUMP 20
```

### LAUNCH\_ENTITY

* Info: Wystrzeliwuje encję w twoim kierunku
* Ustawienia komendy:
  * `{entityType}`: Mob ID wystrzelonej encji (WIELKIMI LITERAMI) [Lista EntityType](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/entity/EntityType.html)
  * `{speed}`: (liczba, Double) Określa prędkość encji
  * `[angle rotation y]`: (tylko dla 1.14 i nowszych) (opcjonalne) (domyślnie = 0) (w stopniach) Określa kierunek, w którym encja zostanie wystrzelona
* Przykład:

```yaml
- LAUNCH_ENTITY PIG 2
```

* Przykład potrójnego strzału:

```yaml
- LAUNCH_ENTITY PIG 2
- LAUNCH_ENTITY PIG 2 15
- LAUNCH_ENTITY PIG 2 -15
```

### MLIB\_DAMAGE

* Info: Zadaje obrażenia celowi, ale typ obrażeń pochodzi głównie z pluginu MythicLib
* Ustawienia komendy:
  * `{number}`: Obrażenia zadawane celom (domyślnie: 10)
  * `{damage_type}`: Typ zadawanych obrażeń (domyślnie: PHYSICAL)
    * Przykład: MAGIC, PHYSICAL, WEAPON, SKILL, PROJECTILE, UNARMED, ON\_HIT, MINION, DOT;
  * `{knockback}`: true/false, czy cel zostanie odrzucony (domyślnie: false)
  * `{element}`: Określa, jakiego żywiołu jest atak (domyślnie: FIRE)
    * Odniesienie: [Lista żywiołów MythicLib](https://gitlab.com/phoenix-dvpmt/mythiclib/-/blob/master/mythiclib-plugin/src/main/resources/default/elements.yml?ref_type=heads)
  * `{crit}`: true/false, czy `CRITICAL_STRIKE_POWER` atakującego jest dodawane do równania obrażeń, czy nie (domyślnie: false)
    * Równanie: `number * (number * (total critical_strike_power/100))`
* Przykład:

```yaml
- MLIB_DAMAGE 10 PHYSICAL false FIRE true
```

### MOB\_AROUND

* Info: Wybiera encje w określonym promieniu i sprawia, że wykonują komendy
  * Dostępne encje -> [Lista LivingEntity](https://hub.spigotmc.org/javadocs/spigot/org/bukkit/entity/LivingEntity.html)
* Ustawienia komendy:
  * `{distance}`: Jak daleko w promieniu komenda będzie wybierać encje
  * `{displayMsgIfNoEntity}`: (true lub false) Informuje użytkownika przedmiotu, jeśli nie udało się wybrać żadnych mobów.
    * **Ustaw na false, aby ukryć wiadomość**
  * `{throughBlocks}`: Określa, czy komenda obejmie moby znajdujące się za blokami, czy nie
  * `{safeDistance}`: Jeśli odległość między celem a wywołującym jest mniejsza lub równa wartości safeDistance, cel nie zostanie objęty komendą.
  * `{offsetYaw}`: Kierunek yaw, w którym ma być przesunięcie (niezależnie od wartości yaw punktu początkowego)
  * `{offsetPitch}`: Kierunek pitch, w którym ma być przesunięcie (niezależnie od wartości yaw punktu początkowego)
  * `{offsetDistance}`: Po obliczeniu offsetYaw i offsetPitch, przy użyciu tej wartości przesuwa pozycję/punkt środkowy komendy AROUND względem współrzędnych xyz punktu początkowego.
  * `{limit}`: Liczba celów, które mogą zostać objęte komendą
  * `{sort}`: Przydatne przy opcji limit.
    * NEAREST : Wybiera encje najbliższe punktu początkowego.
    * RANDOM : Losowo wybiera dowolną encję w zasięgu komendy.
  * `{regionCheck}`: true/false. Jeśli true, komenda AROUND sprawdzi, czy cel znajduje się na dziczy albo w claimie rzucającego (w kontekście pluginu GriefPrevention) (wkrótce zostanie zaktualizowana o sprawdzanie z innymi pluginami do claimów)
  * `{nonliving}`: true/false. Jeśli true, komenda będzie wybierać także inne encje, takie jak strzały i armor stands. Wszelkie błędy występujące przy uruchamianiu komend encji z włączonym tym argumentem zostaną najprawdopodobniej zignorowane ze względu na rozrost zakresu projektu.
  * Możesz dodać do BLACKLIST lub WHITELIST encje, dodając jedną z poniższych konstrukcji w dowolnym miejscu komendy:
    * BLACKLIST(ZOMBIE,ARMOR\_STAND)
    * WHITELIST(CHICKEN)

:::tip
Możesz dodać **wiele komend**! Użyj separatora `<+>`

Przykład: `minecraft:effect give .. <+> DELAY 5 <+>  DAMAGE 5`
:::

:::info
**Placeholdery:** Placeholdery są takie same jak [Entity Placeholders](https://splugins.net/docs/tools-for-all-plugins-score/placeholders#entity-placeholders), ale musisz zamienić „player” na „around\_target”

Przykład: %around\_target%, %around\_target\_uuid%
:::

:::info
**Liczba celów:** `%around_target_count%` podaje liczbę encji wybranych przez komendę. Jest taka sama dla każdego celu i uwzględnia cele pozostałe po `distance`, `safeDistance`, `throughBlocks`, `regionCheck` oraz `WHITELIST(...)` / `BLACKLIST(...)` i `limit`. `CONDITIONS(...)` sprawdzane na każdym celu nie są brane pod uwagę. Obsługuje skrót `+N` / `-N`: `%around_target_count%-1`.

Przykład: `MOB_AROUND distance:8 WHITELIST(ZOMBIE) DAMAGE %around_target_count%`
:::

* Przykłady:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - MOB_AROUND distance:3 displayMsgIfNoEntity:true throughBlocks:true safeDistance:0 [conditions] COMMAND1 <+> COMMAND2 <+> ...
    - MOB_AROUND distance:3 displayMsgIfNoEntity:false BURN 10
    - MOB_AROUND distance:5 execute at %around_target_uuid% run summon lightning_bolt
    - MOB_AROUND distance:5 BLACKLIST(ZOMBIE,ARMOR_STAND) DAMAGE 20
    - MOB_AROUND distance:5 displayMsgIfNoEntity:false effect give %around_target_uuid% poison 10 10
    - MOB_AROUND distance:10 WHITELIST(ZOMBIE`{CustomName:"*"}`) say HELLO
```

Aby użyć NBT encji w polu WHITELIST/BLACKLIST, musisz zainstalować plugin [NBT API](https://www.spigotmc.org/resources/nbt-api.7939/)

Obsługuje [NBT Tags](https://minecraft.fandom.com/wiki/Tutorials/Command_NBT_tags#Entities), więc możesz dodać na przykład coś takiego: `ZOMBIE{IsBaby:1}` 

Przykłady:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - MOB_AROUND distance:7 BLACKLIST(ZOMBIE`{CustomName:"Test Test"}`,ZOMBIE`{CustomName:"Miyamoto"}`) false BURN 3
    - MOB_AROUND distance:5 WHITELIST(ZOMBIE`{IsBaby:1}`) DAMAGE 20
    - MOB_AROUND distance:9 WHITELIST(WOLF`{Owner:"%player%"}`) HEAL 5
    - MOB_AROUND distance:9 WHITELIST(WOLF`{Owner:%player_uuid%}`) HEAL 5
```

:::warning
Możesz zagnieżdżać MOB\_AROUND z komendami: MOB\_AROUND, IF, MOB\_NEAREST, ALL\_MOBS

Jeśli to zrobisz, separator i placeholdery będą się zmieniać w zależności od poziomu zagnieżdżenia.\

separator komendy bazowej : `<+>`

pierwsza zagnieżdżona komenda : `<+::step1>`

... : `<+::step2>` , `<+::step3>`, ...

\
placeholder bazowy : %around\_target%

pierwsza zagnieżdżona komenda : %around\_target::step1%

... : %around\_target::step2%, %around\_target::step3%, ...
:::

### MOB\_NEAREST

* Info: Wybiera najbliższego moba od gracza/celu.
* Ustawienia komendy:
    * `{max accepted distance}`:  Maksymalna akceptowana odległość, w jakiej może znajdować się „encja”.
    * `{command(s)}`: Komendy, które zostaną wykonane

:::tip
Możesz dodać **wiele komend**! Użyj separatora `<+>`

Przykład: `minecraft:effect give .. <+> DELAY 5 <+> DAMAGE 5`
:::

:::info
**Placeholdery:** Placeholdery są takie same jak [Entity Placeholders](/tools-for-all-plugins-score/placeholders#entity-placeholders), ale musisz zamienić „player” na „around\_target”

Przykład: %around\_target%, %around\_target\_uuid%
:::

* Przykład:

Zadaje obrażenia najbliższemu graczowi

```yaml
- MOB_NEAREST 10 DAMAGE 5
```

:::warning
Możesz zagnieżdżać MOB\_NEAREST z komendami: MOB\_AROUND, IF, MOB\_NEAREST, ALL\_MOBS

Jeśli to zrobisz, separator i placeholdery będą się zmieniać w zależności od poziomu zagnieżdżenia.\

separator komendy bazowej : `<+>`

pierwsza zagnieżdżona komenda : `<+::step1>`

... : `<+::step2>` , `<+::step3>`, ...

\
placeholder bazowy : %around\_target%

pierwsza zagnieżdżona komenda : %around\_target::step1%

... : %around\_target::step2%, %around\_target::step3%, ...
:::

### NEAREST

* Info: Wybiera najbliższego gracza od gracza/celu.
* Ustawienia komendy:
    * `{max accepted distance}`: Maksymalna akceptowana odległość, w jakiej może znajdować się „cel”.
    * `{command}`: Komenda, która zostanie wykonana

:::tip
Możesz dodać **wiele komend**! Użyj separatora `<+>`

Przykład: `SEND_MESSAGE &cYou will be damaged in 5 seconds <+> DELAY 5 <+> DAMAGE 5`
:::

:::info
**Placeholdery:** Placeholdery są takie same jak [Player Placeholders](/tools-for-all-plugins-score/placeholders#player-placeholders), ale musisz zamienić „player” na „around\_target”

Przykład: %around\_target%, %around\_target\_uuid%
:::

* Przykład:

Zadaje obrażenia najbliższemu graczowi

```yaml
- NEAREST 8 DAMAGE 5
```

:::warning
Możesz zagnieżdżać NEAREST z komendami: AROUND, IF, NEAREST, ALL\_PLAYERS

Jeśli to zrobisz, separator i placeholdery będą się zmieniać w zależności od poziomu zagnieżdżenia.\

separator komendy bazowej : `<+>`

pierwsza zagnieżdżona komenda : `<+::step1>`

... : `<+::step2>` , `<+::step3>`, ...

\
placeholder bazowy : %around\_target%

pierwsza zagnieżdżona komenda : %around\_target::step1%

... : %around\_target::step2%, %around\_target::step3%, ...
:::

### OPMESSAGE

* Info: Wysyła wiadomość do graczy OP będących online oraz do konsoli
* Ustawienie komendy:
  * `{text}`: Tekst do wysłania
* Przykład:

```yaml
- OPMESSAGE This is my debug message
```

### PARTICLE

* Info: Tworzy cząsteczki w lokalizacji gracza/celu. [Lista cząsteczek](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/Particle.html)

* Ustawienia komendy:
  * `{type}`: Typ cząsteczki (WIELKIMI LITERAMI)
  * `{quantity}`: Liczba cząsteczek, które się pojawią
  * `{offset}`: Promień obszaru, w którym cząsteczki mogą się pojawić w lokalizacji gracza/celu
  * `{speed}`: Jak szybkie lub jak duże będą cząsteczki
* Przykład:

```yaml
- PARTICLE FIREWORKS_SPARK 10 0.1 0.5
```

### REGAIN\_HEALTH

* Info: Daje ci określoną ilość HP
* Ustawienie komendy:
  * `{amount}`: Ilość HP, którą chcesz zyskać
   * Obsługuje wartości ujemne, jeśli chcesz zadać „true damage”. 
* Przykład:

```yaml
- REGAIN_HEALTH 10
- REGAIN_HEALTH -5
```

### REMOVE\_BURN

* Info: Gasi cię, jeśli płoniesz
* Brak ustawień komendy
* Przykład:

```yaml
- REMOVE_BURN
```

### REMOVE\_GLOW

* Info: Usuwa efekt świecenia określonego koloru z gracza | celu.
* Ustawienie komendy:
 * `[color]`: (opcjonalne) (domyślnie = WHITE) Kolor do usunięcia. [Odniesienie do kolorów](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/ChatColor.html)
* Przykład:

```yaml
- REMOVE_GLOW BLACK
```

### SET\_GLOW

* Info: Dodaje efekt świecenia o określonym kolorze graczowi | celowi.
* Ustawienie komendy:
 * `[color]`: (opcjonalne) (domyślnie = WHITE) Kolor do usunięcia. [Odniesienie do kolorów](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/ChatColor.html)
* Przykład:

```yaml
- SET_GLOW BLACK
```

:::info
Kompatybilne z pluginem TAB przy użyciu -> %score\_cmd-glow%
:::

### SET\_HEALTH

* Info: Ustawia twoje zdrowie na określoną wartość
* Ustawienie komendy:
  * `{amount}`: Wartość zdrowia, na którą chcesz je ustawić
* Przykład:

```yaml
SET_HEALTH 10
```

### SET\_PITCH

* Info: Zmusza gracza do patrzenia w określonym położeniu pitch (-90/90 stopni, kierunek góra-dół)
* Ustawienia komendy:
  * `{pitch_number}`: Liczba, którą chcesz wpisać. Placeholdery także działają
  * `{keepVelocity}`: Pozwala zachować prędkość gracza
* Przykład:

```yaml
- SET_PITCH 0 false
- SET_PITCH %target_pitch% false
```

### SET\_YAW

* Info: Zmusza gracza do patrzenia w określonym położeniu yaw (360 stopni, kierunek lewo-prawo)
* Ustawienia komendy:
  * `{yaw_number}`: Liczba, którą chcesz wpisać. Placeholdery także działają
  * `{keepVelocity}`: Pozwala zachować prędkość gracza
* Przykład:

```yaml
- SET_YAW 10 false
```

### SPIN

* Info: Obraca cel
* Ustawienia komendy:
  * `{duration ticks}`: Czas trwania obrotu
  * `{velocity}`: Prędkość obrotu
* Przykład:

```yaml
- SPIN 20 1
```

:::info
P: Jak zamrozić cele/graczy/moby?

O: uruchom na przykład **`SPIN {duration} 0`**
:::

### STEAL

* Info: Kradnie przedmiot z ekwipunku celu
* Ustawienia komendy:
  * `{slot}`: -1 dla głównej ręki. Sprawdź obrazek ze slotami poniżej.
  * `[remove item]`: (opcjonalne) (domyślnie = true)
* Przykład:

```yaml
- STEAL 10
```

![](https://media.ssomar.com/m/docs-img-slots-info.png)

### STRIKELIGHTNING

* Info: Uderza piorunem bez obrażeń w tego, kto uruchamia komendę
* Brak ustawień komendy 
* Przykład:

```yaml
- STRIKELIGHTNING
```

:::info
To nie jest to samo co komenda smite z Essentials. Jeśli chcesz użyć smite na swoich celach, umieść ją w target commands lub entity commands wraz z odpowiednimi aktywatorami, na przykład `PLAYER_CLICK_ON_PLAYER`.
:::

### STUN ENABLE/DISABLE

* Info: Włącza lub wyłącza ogłuszenie gracza (kładzie cię na ziemi i blokuje poruszanie kamerą)
* Komendy:
  * STUN\_ENABLE
  * STUN\_DISABLE
* Przykład:

```yaml
- STUN_ENABLE
- DELAY 5
- STUN_DISABLE
```

### TELEPORT

* Info: Teleportuje gracza/encję do lokalizacji
* Ustawienia komendy:
  * `{world}`: Świat lokalizacji, do której nastąpi teleportacja
  * `{x}`: Współrzędna x lokalizacji, do której nastąpi teleportacja.
  * `{y}`: Współrzędna y lokalizacji, do której nastąpi teleportacja.
  * `{z}`: Współrzędna z lokalizacji, do której nastąpi teleportacja.
  * `[pitch]`: (opcjonalne) (domyślnie = zachowuje pitch gracza) pitch lokalizacji teleportacji
  * `[yaw]`: (opcjonalne) (domyślnie = zachowuje yaw gracza) yaw lokalizacji teleportacji
  * `[keepVelocity]`: (opcjonalne) (domyślnie = true) Pozwala nie zatrzymywać prędkości gracza.
* Przykład:

```yaml
- TELEPORT ApocalypseWorld 70 70 70
```

### TELEPORT\_ON\_CURSOR

* Info: Teleportuje cię na miejsce, w które celuje kursor
* Ustawienia komendy:
  * `{range}`: Jak daleko chcesz się teleportować
  * `{acceptAir}`: Aby móc teleportować się nawet w powietrzu, musisz ustawić to na true
* Przykład:

```yaml
- TELEPORT_ON_CURSOR 8 true
```

### TRANSFER\_ITEM

* Info: Przenosi przedmiot w ekwipunku
* Ustawienia komendy:
  * `{slot of launcher}`: Slot przedmiotu, który zostanie przeniesiony
  * `{slot of receiver}`: Slot, w którym przedmiot wyląduje
  ![](https://media.ssomar.com/m/docs-img-slots-info.png)
* Przykład:

```yaml
- TRANSFER_ITEM 38 40
```

### UNSAFE\_TELEPORT\_ON\_CURSOR

* Info: Teleportuje cię na miejsce, w które celuje kursor, bez uwzględniania tego, że możesz wylądować w niemożliwych miejscach
* Ustawienie komendy:
  * `[maxRange]`: (opcjonalne) (domyślnie = 200) Jak daleko chcesz się teleportować
* Przykład:

```yaml
UNSAFE_TELEPORT_ON_CURSOR 20
```

### WORLD\_TELEPORT

* Info: Teleportuje do świata w to samo miejsce
* Ustawienie komendy:
 * `{world}`: Nazwa świata, do którego chcesz teleportować gracza/cel.
* Przykład:

```yaml
- WORLD_TELEPORT spawn_end
```

## Komendy animacji

* BREAK\_BOOTS\_ANIMATION
* BREAK\_CHESTPLATE\_ANIMATION
* BREAK\_HELMET\_ANIMATION
* BREAK\_LEGGINGS\_ANIMATION
* BREAK\_MAIN\_HAND\_ANIMATION
* BREAK\_OFF\_HAND\_ANIMATION
* HURT\_ANIMATION
* SWING\_MAIN\_HAND
* SWING\_OFF\_HAND
* TELEPORT\_ENDER\_ANIMATION
* TOTEM\_ANIMATION
