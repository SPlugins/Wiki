---
description: >-
  Přehled smíšených příkazů pro hráče i entity v pluginu ExecutableItems:
  nastavení, příklady, vnořování příkazů AROUND a placeholdery.
source_hash: 85a12e51973cc62f
translated_at: '2026-12-08T14:38:07.640Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
# Smíšené příkazy (Player & Entity)

:::info
Tyto vlastní příkazy fungují pro Player, ale také pro Entity

Tedy v:
* playerCommands
* targetCommands
* entityCommands
* ownerCommands
* ...
:::

_Seřazeno abecedně_

### ADD\_TEMPORARY\_ATTRIBUTE

* Info: Přidá hráči/entitě dočasné atributy
* Nastavení příkazu:
    * `{attribute}` : [Seznam atributů](https://hub.spigotmc.org/javadocs/spigot/org/bukkit/attribute/Attribute.html#field-summary)
    * `{amount}` : Desetinná hodnota, kterou bude dočasný atribut mít
    * `{operation}` : [Seznam operací](https://hub.spigotmc.org/javadocs/spigot/org/bukkit/attribute/AttributeModifier.Operation.html#enum-constant-summary)
    * `{time in ticks}` : Doba, než atribut vyprší
* Příklad:
  * `ADD_TEMPORARY_ATTRIBUTE GRAVITY 2 ADD_NUMBER 5`
  * `ADD_TEMPORARY_ATTRIBUTE attribute:SCALE amount:1.2 operation:ADD_NUMBER timeinticks:120`

### ALL\_PLAYERS

* Info: Cílí na všechny hráče.
* Nastavení příkazu: 
  * `{command}`: Příkaz, který bude proveden
* Příklad:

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

Spuštění více příkazů: každému hráči se dá náhodný předmět, všichni hráči nedostanou stejný.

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

* Info: Cílí na všechny hráče.
* Nastavení příkazu: 
    * `{command(s)}`: Příkaz, který bude proveden
* Příklad:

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

Spuštění více playerCommands:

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
Podporuje blacklist a whitelist
:::

### AROUND

* Info: Cílí na hráče v určitém poloměru a nechá je spouštět příkazy
* Nastavení příkazu:
  * `{distance}`: Do jaké vzdálenosti (poloměru) příkaz vybírá hráče (výchozí 3)
  * `{displayMsgIfNoPlayer}`: (true nebo false) Zda se uživateli předmětu oznámí, že se podařilo zacílit hráče, nebo ne (výchozí true)
  * `{throughBlocks}`: Zda se příkaz projeví i na hráčích, kteří jsou za bloky, nebo ne (výchozí true)
  * `{safeDistance}`: Pokud je vzdálenost mezi cílem a spouštěčem menší nebo rovna hodnotě safeDistance, cíl nebude ovlivněn. (výchozí 0)
  * `{offsetYaw}`: Směr yaw, do kterého chceš posunout offset (nezávisle na hodnotě yaw počátku)
  * `{offsetPitch}`: Směr pitch, do kterého chceš posunout offset (nezávisle na hodnotě yaw počátku)
  * `{offsetDistance}`: Po vypočtení offsetYaw a offsetPitch se podle této hodnoty posune pozice/střed příkazu AROUND od souřadnic xyz počátku.
  * `{limit}`: Počet cílů, které mohou být ovlivněny 
  * `{sort}`: Užitečné pro možnost limit. 
    * NEAREST : Vybere entity nejbližší k počátku.
    * RANDOM : Náhodně vybere libovolnou entitu v dosahu příkazu.
  * `{regionCheck}`: true/false. Pokud je true, příkaz AROUND zkontroluje, zda je cíl buď v divočině, nebo v claimu kouzlícího (v kontextu pluginu GriefPrevention) (Brzy bude aktualizováno, aby kontrola fungovala i s dalšími claim pluginy)
  * `{commands}`: Příkazy, které budou provedeny pro cílové hráče.

:::tip
Můžeš přidat **více příkazů** ! Použij oddělovač `<+>`

Příklad: `SEND_MESSAGE &cYou will be damaged in 5 seconds <+> DELAY 5 <+> DAMAGE 5`
:::

:::info
**Placeholdery:** Placeholdery jsou stejné jako [Player Placeholders](https://splugins.net/docs/tools-for-all-plugins-score/placeholders#player-placeholders), ale „player“ musíš nahradit za „around\_target“

Příklad: %around\_target%, %around\_target\_uuid%
:::

:::info
**Počet cílů:** `%around_target_count%` udává počet hráčů vybraných příkazem. Je stejný pro každý cíl a počítá cíle, které zůstaly po `distance`, `safeDistance`, `throughBlocks` a `regionCheck` a `limit`. `CONDITIONS(...)` kontrolované u každého cíle se nezapočítávají. Přijímá zkrácený zápis `+N` / `-N`: `%around_target_count%-1`.

Příklad: `AROUND distance:10 displayMsgIfNoPlayer:false SEND_MESSAGE &eYou are one of the %around_target_count% players hit !`
:::

* Příklady:

Vyvolá blesk na hráčích v poloměru 20 bloků

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - AROUND distance:20 displayMsgIfNoPlayer:false execute at %around_target% run summon lightning_bolt
```

Pošle zprávu hráčům ve vzdálenosti 5 až 10 bloků

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - AROUND distance:10 displayMsgIfNoPlayer:true throughBlocks:true safeDistance:5 SENDMESSAGE &eIt is a test !
```

:::warning
AROUND můžeš vnořit s příkazy: AROUND, IF, NEAREST, ALL\_PLAYERS

Pokud to uděláš, oddělovač a placeholdery se mění podle vnořeného kroku.

oddělovač základního příkazu : `<+>`

první vnořený příkaz : `<+::step1>`

... : `<+::step2>`; , `<+::step3>`, ...

základní placeholder : %around\_target%

první vnořený příkaz : %around\_target::step1%

... : %around\_target::step2%, %around\_target::step3%, ...
:::

Příklady:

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
Můžeš přidat vlastní **podmínky** s placeholdery, kterými upravíš, na které hráče se cílí

Formát:  AROUND \<settings> CONDITIONS(\<conditions>) \<command>

     \<settings>  jsou nastavení příkazu

     \<conditions> jsou podmínky

Formát podmínek:  CONDITIONS(%::\<my\_placeholder\_name>::%\<comparator>\<value>)

      \<my\_placeholder\_name> je název placeholderu

      \<comparator> Porovnávač: „`<`“, „`<=`“, „`=`“, „`>`“, „`>=`“

      \<value> hodnota

 Pomocí oddělovače „&&“ můžeš přidat více podmínek
:::

* Příklady:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - 'AROUND distance:10 CONDITIONS(%::player_health::%>10&#x26;&#x26;%::player_name::%=2Ssomar) SEND_MESSAGE &#x26;eclick'
```

:::info
Pamatuj, že část CONDITIONS() zpracovává placeholdery v ní s hráčem vybraným příkazem AROUND. Ve výše uvedených placeholderech se tedy ve skutečnosti kontroluje, zda je zdraví cíle větší než 10 a zda se hráč vybraný příkazem AROUND jmenuje „2Ssomar“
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
Placeholdery pocházející z pluginů jako ExecutableItems, ExecutableBlocks nebudou zpracovány hráčem ovlivněným příkazem AROUND.

Například u ExecutableBlocks CONDITIONS(%var\_faction%=%::factionsuuid\_faction\_name::%) funguje tak, že kontroluje, zda je hodnota proměnné factions bloku rovna frakci cílového hráče\
Zdroj placeholderů: [PlaceholderAPI](https://factions.support/placeholderapi/))
:::

### BACK\_DASH

* Info: Vymrští hráče/cíl opačným směrem, než se dívá **(NELZE BÝT VYMRŠTĚN VE VZDUCHU)**
* Nastavení příkazu:
  * `{amount}`: Hodnota určující, jak silné bude vymrštění
* Příklad:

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

* Info: Zapálí hráče/cíl
* Nastavení příkazu:
 * `{timeinsecs}`: Doba hoření v sekundách
* Příklad:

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

* Info: Pošle zprávu do konzole
* Nastavení příkazu:
  * `{text}`: Text, který se pošle do konzole
* Příklad:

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

* Info: Zkopíruje efekty cíle
* Nastavení příkazu:
  * `[limitDuration]`: (Volitelné) (výchozí = bez limitu) Znamená to, že pokud má cíl například 3 minuty efektu poison a limit nastavíš na 5 sekund, dostaneš efekt poison jen na 5 sekund
* Příklad:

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

* Info: Vymrští tě na konkrétní místo
* Nastavení příkazu:
  * `{x}`: Souřadnice X
  * `{y}`: Souřadnice Y
  * `{z}`: Souřadnice Z
  * `{fallDamage}`: true nebo false. Zda hráč po vymrštění utrpí zranění pádem, nebo ne.
* Příklad:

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

Pokud máš aktivátory, které jsou propojeny mezi dvěma typy cílů, můžeš udělat

* Příklad 1 | Instance player - entity | Vymrští hráče směrem k entitě

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    option: # Activator instance of player and entity
    playerCommands:
    - CUSTOMDASH1 %entity_x% %entity_y% %entity_z% true
    entityCommands: []
```

* Příklad 2 | Instance player - entity | Vymrští entitu směrem k hráči

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    option: # Activator instance of player and entity
    playerCommands: []
    entityCommands: 
    - CUSTOMDASH1 %player_x% %player_y% %player_z% true
```

* Příklad 3 | Instance player - block | Vymrští hráče směrem k bloku

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    option: # Activator instance of player and block
    playerCommands: 
    - CUSTOMDASH1 %block_x% %block_y% %block_z% true
    blockCommands: []
```

Sílu příkazu můžeš zvýšit jeho opakovaným spuštěním (ne však ve stejném ticku, musí být časově odděleny, jinak to nebude dávat smysl, protože hráče vymršťuješ ze stejné pozice ke stejnému místu), příklady:

* Ruční spuštění vícekrát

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

* Použití příkazu LOOP START Utility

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

* Info: Vymrští tě pryč od konkrétního místa
* Nastavení příkazu:
  * `{x}`: Souřadnice X
  * `{y}`: Souřadnice Y
  * `{z}`: Souřadnice Z
  * `{strength}`: Síla vymrštění
* Příklad:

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

Pokud máš aktivátory, které jsou propojeny mezi dvěma typy cílů, můžeš udělat

* Příklad 1 | Instance player - entity | Vymrští hráče pryč od entity

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    option: # Activator instance of player and entity
    playerCommands:
    - CUSTOMDASH1 %entity_x% %entity_y% %entity_z% 5
    entityCommands: []
```

* Příklad 2 | Instance player - entity | Vymrští entitu pryč od hráče

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    option: # Activator instance of player and entity
    playerCommands: []
    entityCommands: 
    - CUSTOMDASH1 %player_x% %player_y% %player_z% 5
```

* Příklad 3 | Instance player - block | Vymrští hráče pryč od bloku

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    option: # Activator instance of player and block
    playerCommands: 
    - CUSTOMDASH1 %block_x% %block_y% %block_z% 5
    blockCommands: []
```

### CUSTOMDASH3

* Info: Vymrští cíl podle konkrétní matematické funkce
* Nastavení příkazu:
  * `{function}`: Matematická funkce, kterou se řídit. [Web s kalkulačkou funkcí](https://www.geogebra.org/calculator)
  * `{max x value}`: Maximální hodnota x funkce
  * `{front z}`: Zda je vymrštění dopředu, nebo dozadu
* Příklad:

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

* Info: Způsobí hráči konkrétní množství poškození. (Poškození způsobené pomocí tohoto příkazu se počítá jako poškození od hráče)
  * Tento příkaz spouští aktivátory související s poškozením v ExecutableItems a ExecutableEvents
  *   Typ poškození ve Spigot je ENTITY\_ATTACK, pokud je v aktivátoru zapojen hráč.

      Jinak je typ poškození ve Spigot CUSTOM
* Nastavení příkazu:
  * `{amount}`: Množství poškození v hitpointech (ne v srdcích)
  * `ifStr:` (výchozí false): true nebo false, zesílené efektem Strength, Strength 1 -> + 1.5 poškození, ....
  * `ifAttr:` (výchozí false): true nebo false, zesílené atributem útoku: vezme součet všech tvých existujících atributů ATTACK_DAMAGE s operátorem `MULTIPLY_SCALAR_1` a vynásobí ho podle tvého aktuálního poškození útokem (včetně efektu Strength, pokud je zapnutý)
  <br/>
  :::info
  Vzorec:  
  `total damage` = (`amount` * `strength effect`) * (`sum of all of your attack damage attributes with the operator (add_multiplied_total/MULTIPLY_SCALAR_1)`+1) 
  :::
  * `type:` Typ poškození, příklad `type:MAGIC` -> [Seznam DamageType](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/damage/DamageType.html)
* Příklad:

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
Pro způsobení skutečného poškození můžeš použít:\
\- 1.20.5++ použij příkaz /minecraft\:damage, například\
minecraft\:damage %target% 10 by %player%\
\
\- 1.20.5-- použij příkaz REGAIN HEALTH, není to nejlepší řešení, ale je to náhradní postup.
:::

### DAMAGE\_NO\_KNOCKBACK

* Info: Způsobí hráči konkrétní množství poškození bez odhození. (Poškození způsobené pomocí tohoto příkazu se nepočítá jako poškození od hráče, je to spíše nepřímé poškození)
  * Tento příkaz spouští aktivátory související s poškozením v ExecutableItems a ExecutableEvents
  *   Typ poškození ve Spigot je ENTITY\_ATTACK, pokud je v aktivátoru zapojen hráč.

      Jinak je typ poškození ve Spigot CUSTOM
* Nastavení příkazu:
  * `{amount}`: Množství poškození v hitpointech (ne v srdcích)
  * `ifStr:` (výchozí false): true nebo false, zesílené efektem Strength, Strength 1 -> + 1.5 poškození, ....
  * `ifAttr:` (výchozí false): true nebo false, zesílené atributem útoku: u hráče s 500% bonusovým poškozením příkaz způsobí 5 x „\<damage>“.
* Příklad:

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

* Info: Umožňuje dát si vlastní zesílení poškození
  * Tento příkaz zesiluje i poškození vlastních příkazů, např. (DAMAGE, DAMAGE\_NO\_KNOCKBACK)
  * Tento příkaz nezesiluje poškození projektilů
* Nastavení příkazu:
  * `{modification in percentage example 100}`: Velikost zesílení. Příklad níže:
    * 50 = Způsobuješ +50 % poškození
    * -80 = Způsobuješ -80 % poškození
  * `{timeinticks}`: Doba trvání vlastního zesílení poškození
* Příklad: (Příkaz níže ti dá +50 % způsobeného poškození na 10 s)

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

Tento příkaz lze použít vícekrát a zesílení se sčítá. V tomto příkladu uvidíš, že v \[0-10] sekundách bude hráč způsobovat o 50 % větší poškození, poté v \[10-20] sekundách o 100 % větší poškození a poté v \[20-30] sekundách o 50 % větší poškození, protože v \[10-20] byly sečteny dva příkazy DAMAGE\_BOOST.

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

* Info: Umožňuje dát si vlastní odolnost proti poškození pomocí upravených násobků přijatého poškození
* Nastavení příkazu:
  * `{modification in percentage example 100}`: Velikost násobku. Příklad níže:
    * 50 = Přijímáš +50 % poškození\
      -80 = Přijímáš -80 % poškození
  * `{timeinticks}`: Doba trvání vlastní odolnosti proti poškození
* Příklad: (Příkaz níže ti dá +50 % přijatého poškození na 10 s)

```yaml
- DAMAGE_RESISTANCE 50 200
```

### EQUIPMENT\_VISUAL\_REPLACE

* Info: VIZUÁLNĚ nahradí slot vybavení určitým materiálem (nehrozí ztráta předmětů)
  * Vyžaduje [ProtocolLib](https://www.spigotmc.org/resources/protocollib.1997/).
  * Vizuál vidí hráči, kteří vidí hráče / entitu (i samotný hráč). Hráč, který se přiblíží později, ho také uvidí.
  * Entita má jeden vizuál na slot: nový EQUIPMENT\_VISUAL\_REPLACE na stejném slotu nahradí předchozí, s novou dobou. Vizuál skončí po `{timeinticks}`, pomocí EQUIPMENT\_VISUAL\_CANCEL, nebo když entita zemře, zmizí nebo hráč odejde.
* Nastavení příkazu:
  * `{EquipmentSlot}`: Slot
    * Možnosti:
      * -1
      * 40
      * 36
      * 37
      * 38
      * 39
  * `{material}`: ID předmětu materiálu, kterým chceš nahrazovat, nebo EI id
  * `{amount}`: Počet kusů ve stacku 
  * `{timeinticks}`: Jak dlouho bude převlek trvat. (20 ticků = 1 s)
*   Příklad: 

```yaml
- EQUIPMENT_VISUAL_REPLACE 39 CARVED_PUMPKIN 1 100
```

```yaml
- EQUIPMENT_VISUAL_REPLACE 39 EI:test 1 100
```

### EQUIPMENT\_VISUAL\_CANCEL

* Info: Zruší příkaz EQUIPMENT\_VISUAL\_REPLACE
  * Funguje na hráčích i na mobech: hráči, kteří entitu vidí, dostanou v tomto slotu zpět její skutečný předmět.
* Nastavení příkazu:
  * `{EquipmentSlot}`: Slot
    * Možnosti:
      * -1
      * 40
      * 36
      * 37
      * 38
      * 39
* Příklad:

```yaml
- EQUIPMENT_VISUAL_CANCEL 39
```

### FORCE\_DROP

* Aliasy: `FORCEDROP`, `DROPSPECIFICEI`
* Info: Přinutí hráče/entitu zahodit předmět. Podporuje dva režimy:
  * **Režim slotu**: zahodí předmět v zadaném slotu inventáře
  * **Režim EI ID**: zahodí z inventáře všechny předměty odpovídající zadanému ID ExecutableItem (pouze hráč)
* Nastavení příkazu:
  * `slot:`: číslo, -1 pro hlavní ruku (výchozí: -1). Viz obrázek slotů níže.
  * `ei_id:`: ID ExecutableItem, který se má zahodit (pokud je zadáno, přepíše režim slotu)

![](https://media.ssomar.com/m/docs-img-slots-info.png)

* Příklady:

```yaml
# Drop the item in main hand
- FORCE_DROP slot:-1

# Drop the item in slot 5
- FORCE_DROP slot:5

# Drop all items with the EI id "excalibursword" from the player's inventory
- FORCE_DROP ei_id:excalibursword
```

### FRONTDASH

* Info: Vymrští hráče/cíl směrem, kterým se dívá
* Nastavení příkazu:
  * `{number}`: Hodnota určující, jak silné bude vymrštění
  * `{custom_y}` : Nastavení svislého posunu (doporučuji nastavit malou hodnotu, například 0.5 - 1, pokud nechceš velký skok.)
  * `{falldamage}`: nastavení pro zapnutí nebo vypnutí zranění pádem
* Příklad:

```yaml
- FRONTDASH 5 0.5 false
```

### GLACIAL\_FREEZE

* Info: Aplikuje zmrznutí ze sněhu z Minecraftu 1.18
* Nastavení příkazu:
 * `{time in ticks}`: Doba zmrznutí v tickách. (20 ticků = 1 s)
* Příklad:

```yaml
- GLACIAL_FREEZE 160
```

### GLOWING

* Info: Aplikuje na hráče záři (glowing)
* Nastavení příkazu:
  * `{time in ticks}`: Doba trvání záře v tickách
  * `{color}`: Jakou barvu bude záře mít. [Přehled barev](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/Color.html)
* Příklad:

```yaml
- GLOWING 100 BLUE
```

### HITSCAN\_ENTITIES

* Info: Umožňuje spustit příkaz v určitém směru na entity
* Nastavení příkazu:
  * `{range}`: Jak daleko může být entita, aby na ni příkaz HITSCAN zacílil
  * `{radiusOfHitscan}`: Jak ŠIROKÝ je válec. V podstatě je to rozdíl mezi výstřelem kulky a výstřelem dělové koule.
  * `{pitch}`: Jakým směrem vystřelit, relativně k pitch hráče
  * `{yaw}`: Totéž jako Pitch, ale s yaw
  * `{leftRightShift}`:
    * -5 = hitscan ZAČÍNÁ 5 bloků vlevo.
    * 0 = Hitscan je vycentrován na hráče.
    * 5 = hitscan ZAČÍNÁ 5 bloků vpravo od hráče. 
  * `{yShift}`: Totéž jako vlevo, vpravo, jen s jinou osou. 
  * `{throughEntities}`: Boolean: Zda HITSCAN může procházet entitami, nebo ne.
  * `{throughBlocks}`: Boolean: Zda HITSCAN může procházet bloky, nebo ne.
  * `{limit}`: Počet cílů, které mohou být ovlivněny
  * `{sort}`: Užitečné pro možnost limit.
    * NEAREST : Vybere entity nejbližší k počátku.
    * RANDOM : Náhodně vybere libovolnou entitu v dosahu příkazu.
  * `{regionCheck}`: true/false. Pokud je true, příkaz AROUND zkontroluje, zda je cíl buď v divočině, nebo v claimu kouzlícího (v kontextu pluginu GriefPrevention) (Brzy bude aktualizováno, aby kontrola fungovala i s dalšími claim pluginy)
  * `{command(s)}`: Stejné jako u příkazů AROUND, můžeš napsat `command1 <+> command2` ... a použít placeholder %around\_target%
* Příklad:

```yaml
HITSCAN_ENTITIES range:5 radius:0 pitch:0 yaw:0 leftRightShift:0 yShift:0 throughBlocks:true throughEntities:true HEAL 10 <+> BACKDASH 5
```

:::info
Příkazy za `HITSCAN_ENTITIES` (a za každým `<+>`) se spouštějí na **každou zasaženou entitu**, stejně jako entity commands: `REGAIN_HEALTH 4` vyléčí zasaženou entitu, ne kouzlícího. Pro působení na kouzlícího použij vanilla příkaz s `%player%`, například `HITSCAN_ENTITIES range:8 DAMAGE 4 <+> effect give %player% instant_health 1 0 true`.
:::
* Obrázek pro lepší pochopení:
![](https://media.ssomar.com/m/docs-img-hitscan-entities.png)

### HITSCAN\_PLAYERS

* Info: Umožňuje spustit příkaz v určitém směru na hráče
* Nastavení příkazu:
  * `{range}`: Jak daleko může být entita, aby na ni příkaz HITSCAN zacílil
  * `{radiusOfHitscan}`: Jak ŠIROKÝ je válec. V podstatě je to rozdíl mezi výstřelem kulky a výstřelem dělové koule.
  * `{pitch}`: Jakým směrem vystřelit, relativně k pitch hráče
  * `{yaw}`: Totéž jako Pitch, ale s yaw
  * `{leftRightShift}`:
    * -5 = hitscan ZAČÍNÁ 5 bloků vlevo.
    * 0 = Hitscan je vycentrován na hráče.
    * 5 = hitscan ZAČÍNÁ 5 bloků vpravo od hráče.
  * `{yShift}`: Totéž jako vlevo, vpravo, jen s jinou osou.
  * `{throughEntities}`: Boolean: Zda HITSCAN může procházet entitami, nebo ne.
  * `{throughBlocks}`: Boolean: Zda HITSCAN může procházet bloky, nebo ne.
  * `{limit}`: Počet cílů, které mohou být ovlivněny
  * `{sort}`: Užitečné pro možnost limit.
    * NEAREST : Vybere entity nejbližší k počátku.
    * RANDOM : Náhodně vybere libovolnou entitu v dosahu příkazu.
  * `{regionCheck}`: true/false. Pokud je true, příkaz AROUND zkontroluje, zda je cíl buď v divočině, nebo v claimu kouzlícího (v kontextu pluginu GriefPrevention) (Brzy bude aktualizováno, aby kontrola fungovala i s dalšími claim pluginy)
  * `{command(s)}`: Stejné jako u příkazů AROUND, můžeš napsat `command1 <+> command2` ... a použít placeholder %around\_target%
* Příklad:

```yaml
- HITSCAN_PLAYERS range:5 radius:0 pitch:0 yaw:0 leftRightShift:0 yShift:0 throughBlocks:true throughEntities:true DAMAGE 5 <+> JUMP 5
```
* Obrázek pro lepší pochopení:
  ![](https://media.ssomar.com/m/docs-img-hitscan-players.png)

### INVULNERABILITY

* Info: Nastaví hráče jako nezranitelného na určitou dobu
* Nastavení příkazu:
 * `{ticks}`: Doba nezranitelnosti v tickách. (20 ticků = 1 s)
  * Podporuje záporné hodnoty pro zkrácení doby nezranitelnosti, například té po zásahu.
* Příklad:

```yaml
- INVULNERABILITY 60
```

### JUMP

* Info: Vymrští hráče do vzduchu
* Nastavení příkazu:
  * `{number}`: Jak silné bude vymrštění
  * `{fall damage}`: (Volitelné) (výchozí = false) Vyber, zda má příkaz způsobovat zranění pádem.
* Příklad:

```yaml
- JUMP 20
```

### LAUNCH\_ENTITY

* Info: Vystřelí entitu směrem, kterým se díváš
* Nastavení příkazu:
  * `{entityType}`: Mob ID vystřelené entity (VELKÁ PÍSMENA) [Seznam EntityType](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/entity/EntityType.html)
  * `{speed}`: (číslo, Double) Určuje rychlost entity
  * `[angle rotation y]`: (pouze pro 1.14 a novější) (Volitelné) (výchozí = 0) (ve stupních) Určuje směr, ve kterém bude entita vystřelena
* Příklad:

```yaml
- LAUNCH_ENTITY PIG 2
```

* Příklad pro tři výstřely najednou (tri-shoot):

```yaml
- LAUNCH_ENTITY PIG 2
- LAUNCH_ENTITY PIG 2 15
- LAUNCH_ENTITY PIG 2 -15
```

### MLIB\_DAMAGE

* Info: Způsobí cíli poškození, ale typ poškození pochází především z pluginu MythicLib
* Nastavení příkazu:
  * `{number}`: Poškození způsobené cílům (výchozí: 10)
  * `{damage_type}`: Způsobený typ poškození (výchozí: PHYSICAL)
    * Příklad: MAGIC, PHYSICAL, WEAPON, SKILL, PROJECTILE, UNARMED, ON\_HIT, MINION, DOT;
  * `{knockback}`: true/false, zda cíl odhodí, nebo ne (výchozí: false)
  * `{element}`: Určuje, o jaký druh elementu útok je (výchozí: FIRE)
    * Reference: [Seznam elementů MythicLib](https://gitlab.com/phoenix-dvpmt/mythiclib/-/blob/master/mythiclib-plugin/src/main/resources/default/elements.yml?ref_type=heads)
  * `{crit}`: true/false, zda se `CRITICAL_STRIKE_POWER` útočníka přidá do rovnice poškození, nebo ne (výchozí: false)
    * Rovnice: `number * (number * (total critical_strike_power/100))`
* Příklad:

```yaml
- MLIB_DAMAGE 10 PHYSICAL false FIRE true
```

### MOB\_AROUND

* Info: Cílí na entity v určitém poloměru a nechá je spouštět příkazy
  * Dostupné entity -> [Seznam LivingEntity](https://hub.spigotmc.org/javadocs/spigot/org/bukkit/entity/LivingEntity.html)
* Nastavení příkazu:
  * `{distance}`: Do jaké vzdálenosti (poloměru) příkaz vybírá entity
  * `{displayMsgIfNoEntity}`: (true nebo false) Zda se uživateli předmětu oznámí, že se nepodařilo zacílit žádné moby.
    * **Nastav na false pro skrytí zprávy**
  * `{throughBlocks}`: Zda se příkaz projeví i na mobech, kteří jsou za bloky, nebo ne
  * `{safeDistance}`: Pokud je vzdálenost mezi cílem a spouštěčem menší nebo rovna hodnotě safeDistance, cíl nebude ovlivněn.
  * `{offsetYaw}`: Směr yaw, do kterého chceš posunout offset (nezávisle na hodnotě yaw počátku)
  * `{offsetPitch}`: Směr pitch, do kterého chceš posunout offset (nezávisle na hodnotě yaw počátku)
  * `{offsetDistance}`: Po vypočtení offsetYaw a offsetPitch se podle této hodnoty posune pozice/střed příkazu AROUND od souřadnic xyz počátku.
  * `{limit}`: Počet cílů, které mohou být ovlivněny
  * `{sort}`: Užitečné pro možnost limit.
    * NEAREST : Vybere entity nejbližší k počátku.
    * RANDOM : Náhodně vybere libovolnou entitu v dosahu příkazu.
  * `{regionCheck}`: true/false. Pokud je true, příkaz AROUND zkontroluje, zda je cíl buď v divočině, nebo v claimu kouzlícího (v kontextu pluginu GriefPrevention) (Brzy bude aktualizováno, aby kontrola fungovala i s dalšími claim pluginy)
  * `{nonliving}`: true/false. Pokud je true, bude cílit i na jiné entity, například šípy a armor standy. Případné chyby, které nastanou při spouštění entity příkazů se zapnutým tímto argumentem, budou s největší pravděpodobností ignorovány kvůli rozšiřování rozsahu projektu (scope creep).
  * Entity můžeš zařadit na BLACKLIST nebo WHITELIST přidáním jednoho z těchto zápisů kamkoli do příkazu:
    * BLACKLIST(ZOMBIE,ARMOR\_STAND)
    * WHITELIST(CHICKEN)

:::tip
Můžeš přidat **více příkazů** ! Použij oddělovač `<+>`

Příklad: `minecraft:effect give .. <+> DELAY 5 <+>  DAMAGE 5`
:::

:::info
**Placeholdery:** Placeholdery jsou stejné jako [Entity Placeholders](https://splugins.net/docs/tools-for-all-plugins-score/placeholders#entity-placeholders), ale „player“ musíš nahradit za „around\_target“

Příklad: %around\_target%, %around\_target\_uuid%
:::

:::info
**Počet cílů:** `%around_target_count%` udává počet entit vybraných příkazem. Je stejný pro každý cíl a počítá cíle, které zůstaly po `distance`, `safeDistance`, `throughBlocks`, `regionCheck` a po `WHITELIST(...)` / `BLACKLIST(...)` a `limit`. `CONDITIONS(...)` kontrolované u každého cíle se nezapočítávají. Přijímá zkrácený zápis `+N` / `-N`: `%around_target_count%-1`.

Příklad: `MOB_AROUND distance:8 WHITELIST(ZOMBIE) DAMAGE %around_target_count%`
:::

* Příklady:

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

Pro použití NBT entity v poli WHITELIST/BLACKLIST musíš nainstalovat plugin [NBT API](https://www.spigotmc.org/resources/nbt-api.7939/)

Podporuje [NBT Tags](https://minecraft.fandom.com/wiki/Tutorials/Command_NBT_tags#Entities), takže můžeš přidat například něco jako: `ZOMBIE{IsBaby:1}` 

Příklady:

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
MOB\_AROUND můžeš vnořit s příkazy: MOB\_AROUND, IF, MOB\_NEAREST, ALL\_MOBS

Pokud to uděláš, oddělovač a placeholdery se mění podle vnořeného kroku.\

oddělovač základního příkazu : `<+>`

první vnořený příkaz : `<+::step1>`

... : `<+::step2>` , `<+::step3>`, ...

\
základní placeholder : %around\_target%

první vnořený příkaz : %around\_target::step1%

... : %around\_target::step2%, %around\_target::step3%, ...
:::

### MOB\_NEAREST

* Info: Cílí na nejbližšího moba od hráče/cíle.
* Nastavení příkazu:
    * `{max accepted distance}`:  Maximální přijatelná vzdálenost „entity“.
    * `{command(s)}`: Příkazy, které budou provedeny

:::tip
Můžeš přidat **více příkazů** ! Použij oddělovač `<+>`

Příklad: `minecraft:effect give .. <+> DELAY 5 <+> DAMAGE 5`
:::

:::info
**Placeholdery:** Placeholdery jsou stejné jako [Entity Placeholders](/tools-for-all-plugins-score/placeholders#entity-placeholders), ale „player“ musíš nahradit za „around\_target“

Příklad: %around\_target%, %around\_target\_uuid%
:::

* Příklad:

Zraní nejbližšího hráče

```yaml
- MOB_NEAREST 10 DAMAGE 5
```

:::warning
MOB\_NEAREST můžeš vnořit s příkazy: MOB\_AROUND, IF, MOB\_NEAREST, ALL\_MOBS

Pokud to uděláš, oddělovač a placeholdery se mění podle vnořeného kroku.\

oddělovač základního příkazu : `<+>`

první vnořený příkaz : `<+::step1>`

... : `<+::step2>` , `<+::step3>`, ...

\
základní placeholder : %around\_target%

první vnořený příkaz : %around\_target::step1%

... : %around\_target::step2%, %around\_target::step3%, ...
:::

### NEAREST

* Info: Cílí na nejbližšího hráče od hráče/cíle.
* Nastavení příkazu:
    * `{max accepted distance}`: Maximální přijatelná vzdálenost „cíle“.
    * `{command}`: Příkaz, který bude proveden

:::tip
Můžeš přidat **více příkazů** ! Použij oddělovač `<+>`

Příklad: `SEND_MESSAGE &cYou will be damaged in 5 seconds <+> DELAY 5 <+> DAMAGE 5`
:::

:::info
**Placeholdery:** Placeholdery jsou stejné jako [Player Placeholders](/tools-for-all-plugins-score/placeholders#player-placeholders), ale „player“ musíš nahradit za „around\_target“

Příklad: %around\_target%, %around\_target\_uuid%
:::

* Příklad:

Zraní nejbližšího hráče

```yaml
- NEAREST 8 DAMAGE 5
```

:::warning
NEAREST můžeš vnořit s příkazy: AROUND, IF, NEAREST, ALL\_PLAYERS

Pokud to uděláš, oddělovač a placeholdery se mění podle vnořeného kroku.\

oddělovač základního příkazu : `<+>`

první vnořený příkaz : `<+::step1>`

... : `<+::step2>` , `<+::step3>`, ...

\
základní placeholder : %around\_target%

první vnořený příkaz : %around\_target::step1%

... : %around\_target::step2%, %around\_target::step3%, ...
:::

### OPMESSAGE

* Info: Pošle zprávu online OP hráčům a konzoli
* Nastavení příkazu:
  * `{text}`: Text, který se pošle
* Příklad:

```yaml
- OPMESSAGE This is my debug message
```

### PARTICLE

* Info: Vytvoří částice na pozici hráče/cíle. [Seznam částic](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/Particle.html)

* Nastavení příkazu:
  * `{type}`: Typ částice (VELKÁ PÍSMENA)
  * `{quantity}`: Počet částic, které se vytvoří
  * `{offset}`: Poloměr oblasti, ve které se mohou částice objevit kolem pozice hráče/cíle
  * `{speed}`: Jak rychlé nebo jak velké budou částice
* Příklad:

```yaml
- PARTICLE FIREWORKS_SPARK 10 0.1 0.5
```

### REGAIN\_HEALTH

* Info: Dá ti konkrétní množství HP
* Nastavení příkazu:
  * `{amount}`: Množství HP, které chceš získat
   * Podporuje záporné hodnoty, pokud chceš způsobit „true damage“. 
* Příklad:

```yaml
- REGAIN_HEALTH 10
- REGAIN_HEALTH -5
```

### REMOVE\_BURN

* Info: Uhasí tě, pokud hoříš
* Bez nastavení příkazu
* Příklad:

```yaml
- REMOVE_BURN
```

### REMOVE\_GLOW

* Info: Odebere hráči | cíli efekt záře konkrétní barvy.
* Nastavení příkazu:
 * `[color]`: (Volitelné) (výchozí = WHITE) Barva, která se má odebrat. [Přehled barev](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/ChatColor.html)
* Příklad:

```yaml
- REMOVE_GLOW BLACK
```

### SET\_GLOW

* Info: Přidá hráči | cíli efekt záře konkrétní barvy.
* Nastavení příkazu:
 * `[color]`: (Volitelné) (výchozí = WHITE) Barva, která se má odebrat. [Přehled barev](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/ChatColor.html)
* Příklad:

```yaml
- SET_GLOW BLACK
```

:::info
Kompatibilní s pluginem TAB pomocí -> %score\_cmd-glow%
:::

### SET\_HEALTH

* Info: Nastaví tvé zdraví na konkrétní hodnotu
* Nastavení příkazu:
  * `{amount}`: Hodnota zdraví, na kterou se má nastavit
* Příklad:

```yaml
SET_HEALTH 10
```

### SET\_PITCH

* Info: Přinutí hráče dívat se v určité pozici pitch (-90/90 stupňů, směr nahoru a dolů)
* Nastavení příkazu:
  * `{pitch_number}`: Číslo, které chceš zadat. Placeholdery také fungují
  * `{keepVelocity}`: Umožňuje zachovat rychlost hráče
* Příklad:

```yaml
- SET_PITCH 0 false
- SET_PITCH %target_pitch% false
```

### SET\_YAW

* Info: Přinutí hráče dívat se v určité pozici yaw (360 stupňů, směr doleva a doprava)
* Nastavení příkazu:
  * `{yaw_number}`: Číslo, které chceš zadat. Placeholdery také fungují
  * `{keepVelocity}`: Umožňuje zachovat rychlost hráče
* Příklad:

```yaml
- SET_YAW 10 false
```

### SPIN

* Info: Roztočí cíl
* Nastavení příkazu:
  * `{duration ticks}`: Doba trvání otáčení
  * `{velocity}`: Rychlost otáčení
* Příklad:

```yaml
- SPIN 20 1
```

:::info
Otázka: Jak zmrazit cíle/hráče/moby ?

Odpověď: spusť například **`SPIN {duration} 0`**
:::

### STEAL

* Info: Ukradne předmět z inventáře cíle
* Nastavení příkazu:
  * `{slot}`: -1 pro hlavní ruku. Sloty najdeš na obrázku níže.
  * `[remove item]`: (Volitelné) (výchozí = true)
* Příklad:

```yaml
- STEAL 10
```

![](https://media.ssomar.com/m/docs-img-slots-info.png)

### STRIKELIGHTNING

* Info: Seslá blesk bez poškození na toho, kdo příkaz spustí
* Bez nastavení příkazu 
* Příklad:

```yaml
- STRIKELIGHTNING
```

:::info
Není to totéž jako příkaz smite z Essentials. Pokud chceš své cíle zasáhnout bleskem (smite), dej ho do target commands nebo entity commands spolu s vhodnými aktivátory, například `PLAYER_CLICK_ON_PLAYER`.
:::

### STUN ENABLE/DISABLE

* Info: Zapne nebo vypne omráčení hráče (položí tě na zem a zablokuje otáčení kamery)
* Příkazy:
  * STUN\_ENABLE
  * STUN\_DISABLE
* Příklad:

```yaml
- STUN_ENABLE
- DELAY 5
- STUN_DISABLE
```

### TELEPORT

* Info: Teleportuje hráče/entitu na pozici
* Nastavení příkazu:
  * `{world}`: Svět pozice, na kterou se teleportovat
  * `{x}`: Souřadnice x pozice, na kterou se teleportovat.
  * `{y}`: Souřadnice y pozice, na kterou se teleportovat.
  * `{z}`: Souřadnice z pozice, na kterou se teleportovat.
  * `[pitch]`: (Volitelné) (výchozí = zachová pitch hráče) pitch cílové pozice teleportu
  * `[yaw]`: (Volitelné) (výchozí = zachová yaw hráče) yaw cílové pozice teleportu
  * `[keepVelocity]`: (Volitelné) (výchozí = true) Umožňuje nezastavit rychlost hráče.
* Příklad:

```yaml
- TELEPORT ApocalypseWorld 70 70 70
```

### TELEPORT\_ON\_CURSOR

* Info: Teleportuje tě na pozici kurzoru
* Nastavení příkazu:
  * `{range}`: Jak daleko se chceš teleportovat
  * `{acceptAir}`: Abys se mohl teleportovat i ve vzduchu, musíš toto nastavit na true
* Příklad:

```yaml
- TELEPORT_ON_CURSOR 8 true
```

### TRANSFER\_ITEM

* Info: Přesune předmět v inventáři
* Nastavení příkazu:
  * `{slot of launcher}`: Slot předmětu, který se přesune
  * `{slot of receiver}`: Slot, kam předmět dopadne
  ![](https://media.ssomar.com/m/docs-img-slots-info.png)
* Příklad:

```yaml
- TRANSFER_ITEM 38 40
```

### UNSAFE\_TELEPORT\_ON\_CURSOR

* Info: Teleportuje tě na pozici kurzoru bez ohledu na to, že můžeš skončit na nemožných místech
* Nastavení příkazu:
  * `[maxRange]`: (Volitelné) (výchozí = 200) Jak daleko se chceš teleportovat
* Příklad:

```yaml
UNSAFE_TELEPORT_ON_CURSOR 20
```

### WORLD\_TELEPORT

* Info: Teleportuje do světa na stejnou pozici
* Nastavení příkazu:
 * `{world}`: Název světa, do kterého chceš teleportovat hráče/cíl.
* Příklad:

```yaml
- WORLD_TELEPORT spawn_end
```

## Animační příkazy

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
