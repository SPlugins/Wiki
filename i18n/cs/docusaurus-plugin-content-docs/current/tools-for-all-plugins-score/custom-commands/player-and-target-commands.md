---
description: >-
  Seznam příkazů SCore pro hráče a cíle: nastavení, parametry a příklady pro
  příkazy jako ABSORPTION, BOSSBAR, LAUNCH nebo SET_BLOCK.
source_hash: 0ab741c02dc34406
translated_at: '2026-12-08T14:37:30.418Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
import LinkPreview from '@site/src/components/LinkPreview';
import CustomTag from '@site/src/components/CustomTag';

# Příkazy pro hráče a cíle

:::warning
Měj na paměti, že ve výchozím nastavení všechny příkazy spouští konzole, takže pokud chceš, aby příkaz spustil hráč, přidej před něj [**SUDO**](player-and-target-commands.md#sudo) nebo [**SUDO\_OP**](player-and-target-commands.md#sudo_op). 

_(Klikni na SUDO nebo SUDO\_OP pro více informací)_

\
**Nepoužívej tuto možnost pro vanilla příkazy a CUSTOM COMMANDS. Pro správné použití vanilla příkazů jdi do FAQ a do „How to use vanilla commands“,**
:::

:::tip
Kompatibilita „multi-world“ pro vanilla příkazy.

`execute in <<NAME`_`OF`_`YOUR_WORLD>> run ...`

Příklad: chceš přivolat Zombie ve světě SsomarWorld:

`execute in <<SsomarWorld>> run summon zombie 100 50 100`

Příklad s placeholderem`:`

`execute in <<%player_world%>> run summon zombie 100 50 100`
:::

:::info
Chceš ve svém příkazu zachovat surový HEX tvar? Přidej do příkazu tag **BRUT\_HEX**. Funguje kdekoli na řádku příkazu, ale doporučuje se dát ho do první části příkazu, aby to bylo méně matoucí.
:::

:::info
Ve výchozím nastavení se žádné příkazy nespustí, pokud je hráč offline. (příkazy se provedou při připojení hráče)

Ale můžeš do svých příkazů přidat tag **\[\<OFFLINE>]**, čímž toto omezení zrušíš.

_(Velmi užitečné pro příkazy broadcast, boost, giveall, ...)_

Příklad:

* \[\<OFFLINE>] broadcast hello !
* \[\<OFFLINE>] execute at %player% run setblock %block\_x\_int%+3 %block\_y\_int%-1 %block\_z\_int%-14 minecraft\:air
:::

:::info
Můžeš použít \[\<CLEAR\_IF\_DISCONNECT>], pokud chceš vymazat příkazy, když se hráč odpojí.

Příklad:

* \[\<CLEAR\_IF\_DISCONNECT>] say meow
:::

## Smíšené příkazy

Kromě následujícího seznamu příkazů můžeš použít také:

<LinkPreview
  url="docs/tools-for-all-plugins-score/custom-commands/mixed-commands-player-and-entity"
  title="Mixed commands (Compatible with Player and Entity)"
/>

Tyto příkazy lze použít v příkazech týkajících se hráče NEBO v příkazech týkajících se entit.

## Vlastní příkazy

_Seřazeno abecedně_

### ABSORPTION

* Info: Dá hráči efekt absorpce
* Nastavení příkazu:
  * `{amount}`: počet půlsrdcí absorpce. Podporuje záporné hodnoty pro odebrání.
  * `{time}`: doba trvání efektu v tickech. Nech prázdné nebo zadej „0“, pokud má být nekonečný.
* Příklad:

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
Hodnota tvého atributu MAX\_ABSORPTION musí být vyšší než 0!

Hodnotu zkontroluješ zadáním: /attribute PLAYER\_NAME minecraft:max\_absorption base get

A zvýšit ji můžeš zadáním: /attribute PLAYER\_NAME minecraft:max\_absorption base set 20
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

* Info: Zobrazí action bar s tvým textem + zbývajícím časem (59, 58, 57...).
* Nastavení příkazu:
  * `{text}`: Tvůj text k zobrazení
  * `{delay}`: Doba trvání v sekundách
* Příklad:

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

* Info: Přidá předmětu atribut jako operaci sčítání nebo odčítání.
* Nastavení příkazu:
  * `{slot}`: Slot, na který se příkaz aplikuje. -1 pro hlavní ruku
  * `{attribute}`: Atribut, který chceš přidat. [Seznam atributů](https://hub.spigotmc.org/javadocs/spigot/org/bukkit/attribute/Attribute.html)
  * `{value}`: Hodnota operace
  * `{equipmentSlot}`: Slot, ve kterém bude atribut aktivní. [Seznam EquipmentSlot](https://hub.spigotmc.org/javadocs/spigot/org/bukkit/inventory/EquipmentSlot.html)
  * `{mode}`: vyber režim přidání
    * `mode:ADD`: Přidá atribut k předmětu
    * `mode:OVERRIDE`: Odstraní stávající atributy stejného typu z předmětu + přidá atribut k předmětu
    * `mode:STACK`: Sloučí se s atributem přítomným na předmětu, pokud žádný neexistuje, přidá ho
  * affectDefaultAttributes: true nebo false # Když je true, režim OVERRIDE přepíše také výchozí atributy a pro režim stack umožňuje sloučení s výchozími atributy (zelenými)
* Příklad:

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

* Info: Přidá očarování na předmět ve zvoleném slotu s určitou úrovní
* Nastavení příkazu:
  * `{slot}`: Slot, na který se příkaz aplikuje. -1 pro hlavní ruku
  * `{enchantment}`: Očarování, které se má aplikovat. Nepoužívej mezery, použij minecraft názvy očarování, ne zobrazované. [Očarování](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/enchantments/Enchantment.html)
  * `{level}`: Úroveň očarování
* Příklad:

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

* Info: Přidá řádek lore
* Nastavení příkazu:
  * `{slot}`: Slot, na který se příkaz aplikuje. -1 pro hlavní ruku
  * `{text}`: Text nového řádku lore
* Příklad:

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

* Info: Umístí předmět z tvé hlavní ruky do slotu bot. (Nebude fungovat, pokud má předmět „Curse of Binding“)
* Žádné nastavení příkazu
* Příklad:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - BOOTS
```

### BOSSBAR

* Info: Vytvoří text bossbaru na určitou dobu.
* Nastavení příkazu:
  * `{time}`: Doba trvání bossbaru v tickech
  * `{color}`: Barva textu bossbaru
  * `{text}`: text na bossbaru (Použij podtržítka „_“ pro přidání mezer do argumentu.)
  * `{count}`: kolikrát chceš, aby odpočítával
    * pokud je tato možnost přítomna, argument času už nehraje roli
  * `{countTicks}`: true/false, zda chceš, aby počítal v tickech, nebo místo toho v sekundách
  * `{countOrder}`:
    * ascending: časovač počítá od 0
    * descending: časovač počítá od zadané hodnoty
  * `{overrideMode}`:
    * NO\_OVERRIDE: Nepřepíše ostatní Bossbary
    * OVERRIDE\_ALL: Přepíše všechny ostatní BossBary odeslané pomocí SCore
    * OVERRIDE\_SAME\_TEXT: Přepíše ostatní Bossbary odeslané pomocí SCore, které obsahují stejný text
  * `{barProgress}`: (výchozí = 1.0) Počáteční průběh lišty (0.0 až 1.0). Funguje se statickými i odpočítávacími lištami (pouze sestupné odpočítávání)
* Příklad:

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

* Info: Zakáže hráči sbírání předmětů na nastavenou dobu
* Nastavení příkazu:
  * `{time}`: Doba v tickech, po kterou hráč nebude moci znovu sbírat předměty
  * `{material}`: Pokud je nastaveno, hráč nemůže sbírat pouze zadaný materiál, pokud je null, nemůže sbírat vůbec nic
* Příklad:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - CANCEL_PICKUP time:600
    - CANCEL_PICKUP time:600 material:stone
```

:::info
Jediný způsob, jak tento příkaz RESETOVAT po nastavení času v tickech, je reload nebo restart serveru. Pokud potřebuješ způsob, jak ho resetovat, navrhni ho v kanálu #suggestions na Discordu.
:::

### CHAT

* Info: Pošle zprávu od hráče do chatu
* Nastavení příkazu:
  * `{text}`: Text k odeslání
* Příklad:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - CHAT &6Hello !!
```

### CHESTPLATE

* Info: Umístí předmět z tvé hlavní ruky do slotu náprsníku. (Nebude fungovat, pokud má předmět „Curse of Binding“)
* Žádné nastavení příkazu
* Příklad:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - CHESTPLATE
```

### CLOSE\_INVENTORY

* Info: Zavře hráči inventář
* Žádné nastavení příkazu
* Příklad:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - CLOSE_INVENTORY
```

### CROPS\_GROWTH\_BOOST

* Info: Urychlí růst plodin kolem tebe
* Nastavení příkazu:
  * `{radius}`: Poloměr boostu (výchozí 5)
  * `{delay}`: Prodleva v tickech mezi jednotlivými boosty růstu
  * `{duration}`: Celková doba trvání boostu v tickech
  * `{chance}`: Šance na růst, kterou mají bloky při aplikaci boostu
* Příklad:

Následující příkaz vygeneruje 20 boostů růstu každých 10 ticků.\
Všechny bloky v poloměru budou mít při aplikaci boostu 50% šanci na růst.

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - CROPS_GROWTH_BOOST radius:5 delay:10 durations:200 chance:50
```

### DISABLE\_FLY\_ACTIVATION

* Info: Zakáže hráči používání létání (Klouzání na elytře se nepovažuje za létání)
* Nastavení příkazu:
  * `{time}`: Doba trvání efektu v sekundách
* Příklad: (Příkaz níže zakáže aktivaci létání na 1 minutu)

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - DISABLE_FLY_ACTIVATION time:60
```

### DISABLE\_GLIDE\_ACTIVATION

* Info: Zakáže používání elytry na určitou dobu
* Nastavení příkazu:
  * `{time}`: Doba trvání efektu v sekundách
* Příklad: (příkaz níže zakáže používání elytry na 20 sekund)

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - DISABLE_GLIDE_ACTIVATION time:20
```

### EICOOLDOWN

* Info: Aplikuje cooldown na konkrétní ExecutableItems
* Nastavení příkazu:
  * `{PLAYER}`: Hráč, na kterého se příkaz zacílí
  * `{ID}`: ID ExecutableItem nebo „all“ pro všechny ExecutableItems
  * `{DURATION}`: Délka doby
  * `{boolean TICKS}`: (Výchozí: false) Pokud je false, hodnota argumentu duration se bere jako sekundy. Pokud je true, bere se jako ticky.
  * `[optional activator id]`: (Volitelné) Můžeš ho aplikovat na konkrétní ID aktivátoru
* Příklad: 

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - EICOOLDOWN %player% thisismyid 10 true # For the ExecutableItem thisismyid 
    - EICOOLDOWN %player% all 10 true # For all ExecutableItems
```

:::info
`EICOOLDOWN` může cooldown pouze **přidat**: když na stejném aktivátoru běží několik cooldownů, vyhrává ten nejdelší. Pro zkrácení nebo odstranění cooldownu použij [`EICOOLDOWN_RESET`](#eicooldown_reset).
:::

### EICOOLDOWN_RESET

* Info: Odstraní hráči cooldown ExecutableItem (všech jeho aktivátorů, nebo jen jednoho aktivátoru). Vanilla vizuální cooldown (`enableVisualCooldown`) se také resetuje.
* Nastavení příkazu:
  * `{PLAYER}`: Hráč, na kterého se příkaz zacílí
  * `{ID}`: ID ExecutableItem nebo „all“ pro všechny ExecutableItems
  * `[optional activator id]`: (Volitelné) Odstraní cooldown pouze tohoto aktivátoru; ostatní aktivátory si ponechají svůj
* Příklad:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - EICOOLDOWN_RESET %player% thisismyid activator1 # Only activator1 of the ExecutableItem thisismyid
    - EICOOLDOWN_RESET %player% thisismyid # All the activators of thisismyid
    - EICOOLDOWN_RESET %player% all # All ExecutableItems
```

Z konzole dělá `/score cooldowns clear EI:{ID}:{activator id} {player}` totéž pro jeden aktivátor.

### EBCOOLDOWN

* Info: Aplikuje cooldown na konkrétní ExecutableBlocks
* Nastavení příkazu:
  * `{PLAYER}`: Hráč, na kterého se příkaz zacílí
  * `{ID}`: ID ExecutableBlocks nebo „all“ pro všechny ExecutableBlocks
  * `{DURATION}`: Délka doby
  * `{boolean TICKS}`: (Výchozí: false) Pokud je false, hodnota argumentu duration se bere jako sekundy. Pokud je true, bere se jako ticky.
  * `[optional activator id]`: (Volitelné) Můžeš ho aplikovat na konkrétní ID aktivátoru
* Příklad: 

```yaml
activators:**
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - EBCOOLDOWN %player% thisismyid 10 true # For the ExecutableBlock thisismyid 
    - EBCOOLDOWN %player% all 10 true # For all ExecutableBlocks
```

### EECOOLDOWN

* Info: Aplikuje cooldown na konkrétní ExecutableItems
* Nastavení příkazu:
  * `{PLAYER}`: Hráč, na kterého se příkaz zacílí
  * `{ID}`: ID ExecutableEvent nebo „all“ pro všechny ExecutableEvents
  * `{DURATION}`: Délka doby
  * `{boolean TICKS}`: (Výchozí: false) Pokud je false, hodnota argumentu duration se bere jako sekundy. Pokud je true, bere se jako ticky.
  * `[optional activator id]`: (Volitelné) Můžeš ho aplikovat na konkrétní ID aktivátoru
* Příklad: 

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - EECOOLDOWN %player% thisismyid 10 true # For the ExecutableEvent thisismyid 
    - EECOOLDOWN %player% all 10 true # For all ExecutableEvents
```

### FIREWORK\_BOOST
* Info: Pokud je tento příkaz spuštěn, zatímco se ten, kdo ho spustil, vznáší na elytře, vytvoří ohňostrojovou raketu způsobem podobným tomu, jako když hráči
při klouzání kliknou pravým tlačítkem na ohňostroj v ruce, aby získali vzdálenost.
* Nastavení příkazu:
  * `{duration}`: Doba života ohňostroje v sekundách
* Příklad:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - FIREWORK_BOOST 20
```

### FLY OFF

* Info: Vypne hráči kreativní létání a pokud je let vypnut ve vzduchu, hráč bude teleportován na nejbližší možný blok pod ním.
* Nastavení příkazu:
  * `[teleportOnTheGround]`: (Volitelné) (výchozí = true) Zda bude hráč teleportován na zem, nebo ne
* Příklad:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - FLY_OFF teleportOnTheGround:true
```

### FLY\_ON

* Info: Dá hráči kreativní létání
* Žádné nastavení příkazu
* Příklad:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - FLY_ON
```

### FORMAT\_ENCHANTMENTS

* Info: Naformátuje všechna očarování v tvém lore
* Nastavení příkazu:
  * `{slot}`: Slot, který se má zacílit (-1 pro hlavní ruku)
* Příklad:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - FORMAT_ENCHANTMENTS %slot%
```

![](https://media.ssomar.com/m/docs-img-image-393.png) -> ![](https://media.ssomar.com/m/docs-img-image-382.png)

### GIVE\_MONEY

* Info: Dá hráči peníze
  * Vyžaduje plugin Vault
* Nastavení příkazu:
  * amount: množství, které se má dát
* Příklad:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - GIVE_MONEY amount:50.0
```

### GRAVITY\_DISABLE

* Info: Zastaví hráči gravitaci, takže hráč nebude „padat“ dolů ani stoupat nahoru.
* Žádné nastavení příkazu
* Příklad:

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

* Info: Znovu zapne hráči gravitaci, takže hráč bude padat normálně.
* Žádné nastavení příkazu
* Příklad:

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

* Info: Umístí předmět z tvé hlavní ruky do slotu hlavy. (Nebude fungovat, pokud má předmět „Curse of Binding“)
* Žádné nastavení příkazu
* Příklad:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - HEAD
```

### JOBS\_MONEY\_BOOST

* Info: Dočasně zvýší získané peníze. Pro [Jobs reborn](https://www.spigotmc.org/resources/jobs-reborn.4216/)
* Nastavení příkazu:
  * `{multiplier}`: Hodnota násobitele
  * `{time}`: Doba trvání boostu v sekundách
* Příklad:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - JOBS_MONEY_BOOST multiplier:2.0 time:10
```

:::info
Násobitel neovlivňuje hodnoty v actionbaru z Jobs. Násobitel z tohoto příkazu se uplatní až ve chvíli, kdy plugin Jobs rozhodne o navýšení získaných peněz, xp a bodů.

Pokud je příkaz spuštěn vícekrát a každý boost má dostatečnou dobu trvání, všechny probíhající boosty se mohou sčítat.
:::

### JOBS\_XP\_BOOST

* Info: Dočasně násobí zisky XP z pluginu Jobs. Pro [Jobs reborn](https://www.spigotmc.org/resources/jobs-reborn.4216/)
* Nastavení příkazu:
  * `{multiplier}`: Hodnota násobitele XP (např. 2.0 pro dvojnásobné XP)
  * `{time}`: Doba v sekundách, než boost vyprší
* Příklad:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - JOBS_XP_BOOST multiplier:2.0 time:10
```

:::info
Násobitel neovlivňuje hodnoty v actionbaru z Jobs. Násobitel z tohoto příkazu se uplatní až ve chvíli, kdy plugin Jobs rozhodne o navýšení získaných peněz, xp a bodů.

Pokud je příkaz spuštěn vícekrát a každý boost má dostatečnou dobu trvání, všechny probíhající boosty se mohou sčítat.
:::

:::info
Tento příkaz podporuje násobné skládání více boostů.
:::

### LAUNCH

* Info: Vystřelí vlastní projektil. [Reference](/ExecutableItems/wiki/%E2%9E%A4-Custom-Projectiles#type)
* Seznam: 
<details>
<summary>Typy projektilů</summary>
* ARROW
* DRAGONFIREBALL
* EGG
* ENDERPEARL
* FIREBALL
* LARGEFIREBALL
* LINGENRINGPOTION
* LLAMASPIT
* SHULKERBULLET (Dostupné pouze pro 1.12+)
* SIZEDFIREBALL
* SNOWBALL
* TRIDENT
* WITHERSKULL
</details>

* Nastavení příkazu:
  * `{projectile}`: typ projektilu nebo ID vlastního projektilu ze SCore ( [Reference](/ExecutableItems/wiki/%E2%9E%A4-Custom-Projectiles#type) )
  * `[angleRotationVertical]`: (Volitelné) (výchozí = 0) (ve stupních) Určuje směr, kterým bude entita vystřelena
  * `[angleRotationHorizontal]`: (Volitelné) (výchozí = 0) (ve stupních) Určuje směr, kterým bude entita vystřelena
  * `[velocity]`: (Volitelné) (výchozí = 1) Pro úpravu rychlosti projektilu (funguje i na 1.8 až 1.12)
  * `[name]`: (Volitelné) Vlastní jméno přiřazené vystřelenému projektilu, například pro jeho pozdější rozpoznání v podmínce (`name:&cFire_ball`).
  * `[strictYaw]`: (Volitelné) (ve stupních) Horizontální směr vystřelení, použitý místo směru, kterým se hráč dívá (`0` = jih, `90` = západ, `180` = sever, `-90` = východ). Nastavení `angleRotation...` se k němu přičítají.
  * `[strictPitch]`: (Volitelné) (ve stupních) Vertikální směr vystřelení, použitý místo směru, kterým se hráč dívá (`0` = přímo vpřed, `-90` = nahoru, `90` = dolů). Nastavení `angleRotation...` se k němu přičítají.
    * <CustomTag type="version" version="1.20.5" /> Mění také rychlost ohnivých koulí (FIREBALL, SIZEDFIREBALL, LARGEFIREBALL, DRAGONFIREBALL, WITHERSKULL): `velocity:2` letí dvakrát rychleji, `velocity:1` zachovává vanilla rychlost. Před 1.20.5 si zachovávají vanilla rychlost.
* Příklad:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - LAUNCH projectile:My_Custom_Proj velocity:5
```

* Příklad více výstřelů:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - LAUNCH projectile:WITHERSKULL
    - LAUNCH projectile:WITHERSKULL angleRotationVertical:20
    - LAUNCH projectile:WITHERSKULL angleRotationVertical:-20
```

* Příklad: vždy vystřelit rovně vpřed (vodorovně), ať se hráč dívá nahoru nebo dolů, s pojmenovaným projektilem:

```yaml
activators:
  activator0:
    option: PLAYER_RIGHT_CLICK
    playerCommands:
    - LAUNCH projectile:SNOWBALL strictPitch:0 name:Frost_Ball
```

:::info
Pokud použiješ příkaz LAUNCH v aktivátoru PLAYER\_LAUNCH\_PROJECTILE a projektil byl vystřelen lukem, projektil vystřelený vlastním příkazem LAUNCH zachová stejnou rychlost.
:::

:::info
Pokud jako typ projektilu použiješ SHULKERBULLET, jako cíl si vybere kurzor toho, kdo příkaz spustil. Jinak zacílí nejbližší entitu od toho, kdo příkaz spustil.
:::

:::warning
Aktuální problémy:  
- Shulker Bullets nelze použít ve verzích 1.9.4, 1.10.2, 1.11.2. Od verze 1.12 by nemělo docházet k žádným komplikacím, kromě nutnosti vytvořit projektil SCore, aby Shulker Bullet dostal správnou rychlost letu.
:::

### LEGGINGS

* Info: Umístí předmět z tvé hlavní ruky do slotu kalhot. (Nebude fungovat, pokud má předmět „Curse of Binding“)
* Žádné nastavení příkazu
* Příklad:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - LEGGINGS
```

### LOCATED\_LAUNCH

* Info: Vystřelí projektil na konkrétní místo
* Nastavení příkazu:
  * `{projectileType}`: typ projektilu nebo ID vlastního projektilu ze SCore ( [Reference](/ExecutableItems/wiki/%E2%9E%A4-Custom-Projectiles#type) )
  * `[frontValue]`: (Volitelné) (výchozí = 0) kladná=vpředu, záporná=vzadu - Pozice vpředu/vzadu. Například pokud chceš, aby se projektil objevil 5 bloků daleko tam, kam se díváš, použij vyšší kladnou hodnotu
  * `[rightValue]`: (Volitelné) (výchozí = 0) vpravo=kladná, záporná=vlevo - Pozice vpravo/vlevo. Například pokud chceš, aby se projektil objevil nalevo od tebe, použij vyšší zápornou hodnotu
  * `[yValue]`: (Volitelné) (výchozí = 0) Jak vysoko od tvé pozice Y se projektil objeví.
  * `[velocity]`: (Volitelné) (výchozí = 1) Jak rychle bude projektil letět. Nastav hodnotu 0, aby projektil po vytvoření padal dolů.
  * `[angleRotationVertical]`: (Volitelné) (výchozí = 0) <CustomTag type="version" version="1.14" /> můžeš přidat vertikální rotaci projektilu (ve stupních)
  * `[angleRotationHorizontal]`: (Volitelné) (výchozí = 0) <CustomTag type="version" version="1.14" /> můžeš přidat horizontální rotaci projektilu (ve stupních)
* Příklad:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - LOCATED_LAUNCH projectile:ARROW frontValue:0 rightValue:0 yValue:0 velocity:1 angleRotationVertical:0 angleRotationHorizontal:0
```

### MINECART\_BOOST

* Info: Zrychlí tě při jízdě v minecartu (efekt podobný tomu, když najedeš na powered rail)
* Nastavení příkazu:
  * `{boost}`: Rychlost boostu
* Příklad:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - MINECART_BOOST boost:10
```

### MIX\_HOTBAR

* Info: Zamíchá hráči hotbar
* Žádné nastavení příkazu
* Příklad:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - MIX_HOTBAR
```

### MODIFY\_DURABILITY

* Upraví odolnost konkrétního předmětu v konkrétním slotu
* Nastavení příkazu:
  * `{modification}`: Kladná hodnota odolnost zvýší. Záporná hodnota odolnost sníží
  * `{slot}`: Číslo slotu předmětu (-1 pro slot v ruce)
![](https://media.ssomar.com/m/docs-img-slots-info.png)
  * `{supportUnbreaking}`: (true nebo false) Zda podporuje očarování Unbreaking, nebo ne
* Příklad:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - MODIFY_DURABILITY modification:-1 slot:%slot% supportUnbreaking:true
```

### OPEN\_CHEST

* Info: Otevře truhlu nebo sud na vybrané pozici
* Nastavení příkazu:
  * `{world}`: Název světa
  * `{x}`: Souřadnice X
  * `{y}`: Souřadnice Y
  * `{z}`: Souřadnice Z
  * `[bypassProtections]`: (Volitelné) (výchozí = false) Zda se truhla otevře i v případě, že je chráněná
* Příklad:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - OPENCHEST VanillaWorld 100 100 100
```

### OPEN\_ENDERCHEST

* Info: Otevře ender truhlu hráči, který spouští aktivátor
* Žádné nastavení příkazu
* Příklad:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - OPEN_ENDERCHEST
```

### OPEN\_WORKBENCH

* Info: Otevře pracovní stůl hráči, který spouští aktivátor
* Žádné nastavení příkazu
* Příklad:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - OPEN_WORKBENCH
```

### OXYGEN

* Info: Dá cíli kyslík
* Nastavení příkazu:
  * `{time}`: Doba kyslíku v tickech, kterou chceš dát
* Příklad:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - OXYGEN time:200
```

### PROJECTILE\_CUSTOMDASH1

* Info: Podobné jako CUSTOMDASH1, ale xyz bude nahrazeno souřadnicemi xyz nejbližšího projektilu od tebe.
* Nastavení příkazu:
  * `{fallDamage}`: Zda dostaneš poškození pádem, nebo ne (Pokud zapomeneš nastavit true nebo false, výchozí hodnota bude false. Chceš-li dostat poškození pádem, nastav true)
* Příklad:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - PROJECTILE_CUSTOMDASH1 fallDamage:false
```

### REGAIN\_FOOD

* Info: Dá ti konkrétní množství jídla/sytosti
* Nastavení příkazu:
  * `{amount}`: Množství bodů sytosti, které chceš získat. Použij záporné hodnoty pro snížení bodů hladu
* Příklad:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - REGAIN_FOOD amount:5
```

### REGAIN\_MAGIC

* Info: Dá hráči konkrétní hodnoty konkrétní magie z [Ecoskills](https://www.spigotmc.org/resources/ecoskills-%E2%AD%95-addictive-mmorpg-skills-%E2%9C%85-create-skills-stats-effects-mana-%E2%9C%A8-plug-play.95541/).  
* Nastavení příkazu:
  * `{ecoSkillsMagicID}`: ID magie z Ecoskills.
  * `{amount}`: Množství, které se má získat.
* Příklad:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - REGAIN_MAGIC ecoSkillsMagicID:mana amount:15
```

:::info
Podporuje záporné hodnoty.
:::

### REGAIN\_SATURATION

* Info: Dá ti konkrétní množství sytosti
* Nastavení příkazu:
  * `{amount}`: Množství sytosti, které chceš dát
* Příklad:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - REGAIN_SATURATION amount:10
```

### REMOVE\_ENCHANTMENT

* Info: Odebere očarování ze slotu
* Nastavení příkazu:
  * `{slot}`: Slot, ze kterého se očarování odebere (-1 pro slot v ruce)
![](https://media.ssomar.com/m/docs-img-slots-info.png)
  * `{enchantment}`: Očarování k odebrání (ALL pro všechna očarování)
* Příklad:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - REMOVE_ENCHANTMENT slot:-1 enchantment:ALL
```

### REMOVE\_LORE

* Info: Odebere řádek lore
* Nastavení příkazu:
  * `{slot}`: Slot, ze kterého se lore odebere (-1 pro slot v ruce)
![](https://media.ssomar.com/m/docs-img-slots-info.png)
  * `{line}`: Řádek, který chceš odebrat
* Příklad:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - REMOVE_LORE slot:1 line:5
```

### REPLACE\_BLOCK

* Info: Nahradí blok, na který se hráč dívá, jiným
* Nastavení příkazu:
  * `{material}`: ID bloku (Podporovány jsou stavy bloku)
* Příklad:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - REPLACE_BLOCK STONE_BRICKS
    - REPLACE_BLOCK WATER[LEVEL=0]
```

### SEND\_BLANK\_MESSAGE

* Info: Pošle ti prázdnou zprávu
* Žádné nastavení příkazu
* Příklad:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - SEND_BLANK_MESSAGE
```

### SEND\_MESSAGE

* Info: Pošle ti zprávu
  * Podporuje [MiniMessage](https://docs.papermc.io/adventure/minimessage/format/)
* Nastavení příkazu:
  * `{message}`: zpráva, kterou chceš poslat
* Příklad:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    playerCommands:
    - SEND_MESSAGE text:&fThis is a somewhat random text.
    - SEND_MESSAGE text:<yellow>Hello </yellow><blue>World</blue><yellow>!</yellow> # MiniMessage Suported, but dont use MiniMessage + vanilla at the same time
```

### SEND\_CENTERED\_MESSAGE

* Info: Pošle ti zprávu vycentrovanou v chatu
  * Podporuje [MiniMessage](https://docs.papermc.io/adventure/minimessage/format/)
* Nastavení příkazu:
  * `{message}`: zpráva, kterou chceš poslat
* Příklad:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - SEND_CENTERED_MESSAGE text:&fThis is a somewhat random text.
    - SEND_CENTERED_MESSAGE text:<yellow>Hello </yellow><blue>World</blue><yellow>!</yellow> # MiniMessage Suported, but dont use MiniMessage + vanilla at the same time
```


### SET\_ARMOR\_TRIM

* Info: Nastaví konkrétní armor trim s konkrétním vzorem pro zadaný slot
* Nastavení příkazu:
  * `{slot}`: Slot, na který se příkaz aplikuje (slot -1 pro hlavní ruku)
![](https://media.ssomar.com/m/docs-img-slots-info.png)
  * `{pattern}`: Vzor trimu (pokud je „null“ nebo „remove“, odebere se aktuální vzor). [Seznam TrimPattern](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/inventory/meta/trim/TrimPattern.html)
  * `{patternMaterial}`: Materiál vzoru. [Seznam TrimMaterial](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/inventory/meta/trim/TrimMaterial.html)
* Příklad:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - SET_ARMOR_TRIM slot:38 pattern:vex patternMaterial:netherite
    - SET_ARMOR_TRIM slot:38 pattern:null #to clear the armor trim
```


### SET\_BLOCK

* Info: Umístí blok na blok, na který se hráč zaměřuje
* Nastavení příkazu:
  * `{blockface}`: Můžeš, ale nemusíš zadat blockFace, abys například vynutil umístění nahoře. [BlockFaces](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/block/BlockFace.html)
  * `{material}`: ID bloku (Podporovány jsou stavy bloku) 
  * `{bypassProtection}`: Zda se blok umístí i v případě, že hráč nemá oprávnění
  * `[whitelistCurrentBlock]`: (Volitelné) (výchozí = lze nastavit na všechny typy bloků) Seznam bloků, kterým musí aktuální blok odpovídat, aby byl nahrazen
    * Příklady:
    * AIR, WATER
    * !STONE, !COBBLESTONE
* Příklad:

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

* Info: Nastaví blok na konkrétní pozici
* Nastavení příkazu:
  * `{x}`: Souřadnice X
  * `{y}`: Souřadnice Y
  * `{z}`: Souřadnice Z
  * `{material}`: materiál bloku
  * `[bypassProtection]`: (Volitelné) (výchozí = false), zda obchází ochranu regionu, claimu nebo ostrova
  * `[replace]`: (Volitelné) (výchozí = true), zda nahradí blok, pokud už nějaký existuje
  * `[whitelistCurrentBlock]`: (Volitelné) (výchozí = lze nastavit na všechny typy bloků) Seznam bloků, kterým musí aktuální blok odpovídat, aby byl nahrazen
    * Příklady:
    * AIR, WATER
    * !STONE, !COBBLESTONE
* Příklad:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - SET_BLOCK_POS x:0 y:0 z:0 material:STONE bypassProtection:false replace:true
    - SET_BLOCK_POS x:0 y:0 z:0 material:GOLD_BLOCK whitelistCurrentBlock:SAND,DIRT
```

### SET\_EQUIPPABLE\_MODEL

* Info: Nastaví equippable model data předmětu v konkrétním slotu
* Nastavení příkazu:
  * `{slot}`: Číslo slotu, kde se cílový předmět nachází
  * `{model}`: Název modelu vybavení, který chceš předmětu přiřadit
* Příklad:

```yml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - SET_EQUIPPABLE_MODEL slot:-1 model:minecraft:diamond
```

### SET\_EXECUTABLE\_BLOCK

* Info: Setblock, ale pro Executable Blocks. **(MUSÍ BÝT NAINSTALOVÁN EXECUTABLEBLOCKS)**
* Nastavení příkazu:
  * `{id}`: ID executable blocku, který se snažíš umístit
  * `{x}`: Souřadnice X
  * `{y}`: Souřadnice Y
  * `{z}`: Souřadnice Z
  * `{world}`: Název světa
  * `[replace]`: (Volitelné) (výchozí = true). Zda nahradí existující blok na uvedených souřadnicích, nebo ne
  * `[bypassProtection]`: (Volitelné) (výchozí = false) pokud chceš obejít ochrany jako WorldGuard
  * `[ownerUUID]`: (Volitelné) (výchozí = bez vlastníka) UUID údajného vlastníka executable blocku
* Příklad:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - SET_EXECUTABLE_BLOCK id:Mithril_Ore x:%block_x_int% y:%block_y_int% z:%block_z_int% world:%block_world% replace:false bypassProtection:true ownerUUID:%player_uuid%
```

### SET\_ITEM\_COLOR

* Info: Nastaví předmětu konkrétní barvu (barvitelné předměty jako kožené brnění / ohňostrojová hvězda)
*  Nastavení příkazu:
  * `{slot}`: Slot, na který se příkaz aplikuje. (-1 pro hlavní ruku)

![](https://media.ssomar.com/m/docs-img-slots-info.png)
  * `{color}`: číselná hodnota barvy. [Web pro výběr barev](https://www.tydac.ch/color/)
* Příklad:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - SET_ITEM_COLOR slot:1 color:0
```

### SET\_ITEM\_ATTRIBUTE

* Info: Nastaví předmětu atribut.
* Nastavení příkazu:
  * `{slot}`: Slot, na který se příkaz aplikuje. (-1 pro hlavní ruku)
![](https://media.ssomar.com/m/docs-img-slots-info.png)
  * `{attribute}`: Atribut, který chceš přidat. [Atributy](https://hub.spigotmc.org/javadocs/spigot/org/bukkit/attribute/Attribute.html)
  * `{value}`: Hodnota operace
  * `{equipmentSlot}`: Slot pro atribut [EquipmentSlots](https://hub.spigotmc.org/javadocs/spigot/org/bukkit/inventory/EquipmentSlot.html)
* Příklad:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - SET_ITEM_ATTRIBUTE slot:%slot% attribute:GENERIC_ARMOR value:10 equipmentSlot:CHEST
```


### SET\_ITEM\_COOLDOWN

* Dá hráči/cíli cooldown na předmět
* Nastavení příkazu:
  * `{material or group}`: Typ materiálu nebo skupina. [Více informací o skupině](https://www.minecraft.net/en-us/article/minecraft-java-edition-1-21-2)
  * `{cooldown}`: cooldown v sekundách
* Příklad:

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

* Info: Nastaví konkrétní custom model data konkrétnímu předmětu
* Nastavení příkazu:
  * `{slot}`: Slot, na který se příkaz aplikuje. (-1 pro hlavní ruku)
    ![](https://media.ssomar.com/m/docs-img-slots-info.png)
  * `{customModelData}`: hodnota customModelData
* Příklad:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - SET_ITEM_CUSTOM_MODEL_DATA slot:10 customModelData:10
```

### SET\_ITEM\_LORE

* Info: Nastaví řádek lore
* Nastavení příkazu:
  * `{slot}`: Číslo slotu (-1 pro hlavní ruku)

![](https://media.ssomar.com/m/docs-img-slots-info.png)
* `{line}` : Pokud chceš nastavit lore prvního řádku, zadej 1
* `{text}`: Text nového řádku
* Příklad:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - SET_ITEM_LORE slot:%slot% line:3 text:&6LEGENDARY SWORD
```

### SET\_ITEM\_MATERIAL 

<CustomTag type="version" version="1.20.5" />
* Nahradí materiál předmětu jiným materiálem při zachování NBT cílového předmětu
* Nastavení příkazu:
  * `{slot}`: Číslo slotu (-1 pro hlavní ruku)

![](https://media.ssomar.com/m/docs-img-slots-info.png)
  * `{material}`: Materiál, kterým se má předmět stát
* Příklad:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - SET_ITEM_MATERIAL slot:10 material:DIAMOND_HOE
```

### SET\_ITEM\_MODEL

* Info: Nastaví vlastní model pro tvůj předmět v konkrétním slotu
* Nastavení příkazu:
  * `{slot}`: Slot, na který se příkaz aplikuje. (-1 pro hlavní ruku)
    ![](https://media.ssomar.com/m/docs-img-slots-info.png)
  * `{model}`: hodnota modelu, kterou chceš aplikovat na cílový předmět
* Příklad:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - SET_ITEM_MODEL slot:-1 model:minecraft:stone
```

### SET\_ITEM\_NAME

* Info: Nastaví vlastní jméno pro tvůj předmět v konkrétním slotu
* Nastavení příkazu:
  * `{slot}`: Slot, na který se příkaz aplikuje. (-1 pro hlavní ruku)
    ![](https://media.ssomar.com/m/docs-img-slots-info.png)
  * `{name}`: nové jméno předmětu
* Příklad:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - SET_ITEM_NAME slot:%slot% name:&eThis is the new name of the item
```

### SET\_ITEM\_POTIONCOLOR

* Info: Nastaví vlastní barvu lektvaru předmětu v konkrétním slotu
* Nastavení příkazu:
  * `{slot}`: Slot, na který se příkaz aplikuje. (-1 pro hlavní ruku)
    ![](https://media.ssomar.com/m/docs-img-slots-info.png)
  * `{color}`: Barva, kterou chceš použít. Pro barvu přejdi na `https://www.tydac.ch/color/` a zjisti hodnotu `MapInfo Color` barvy podle svého výběru.
* Příklad:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - SET_ITEM_POTIONCOLOR slot:%slot% color:10944256
```

### SET\_ITEM\_TOOLTIPSTYLE

* Info: Nastaví vlastní styl tooltipu předmětu ve slotu.
* Nastavení příkazu:
  * `{slot}`: Slot, na který se příkaz aplikuje. (-1 pro hlavní ruku)
    ![](https://media.ssomar.com/m/docs-img-slots-info.png)
  * `{tooltipModel}`: (Výchozí hodnota: `namespace:id`) ID tooltipu.
* Příklad:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - SET_ITEM_TOOLTIPSTYLE slot:-1 tooltipModel:namespace:id
```

### SET\_PLAYER\_TIME

* Info: Nastaví hráči čas bez ovlivnění času na straně serveru.
* Nastavení příkazu:
  * `{time}`: Hodnota času. Zadej `-1`, aby se čas hráče opět řídil časem serveru.
  * `{relative}`: (Výchozí hodnota: false) Pokud není true, nastaví čas z pohledu uživatele doslova na tuto hodnotu. Pokud je ale true, vezme aktuální čas světa, přičte k němu zadanou hodnotu a tím nastaví tvůj aktuální čas z pohledu hráče.
* Příklad:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - SET_PLAYER_TIME time:6000 relative:false
```

### SET\_PLAYER\_WEATHER

* Info: Nastaví hráči počasí bez ovlivnění času na straně serveru.
* Nastavení příkazu:
  * `{weather The time value}`: Nastaví počasí hráče z jeho pohledu
    * Možnosti:
      * RESET : Obnoví počasí na straně serveru
      * DOWNFALL : Prší nebo sněží podle biomu
      * CLEAR : Jasné počasí, mraky, ale bez deště.
* Příklad:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - SET_PLAYER_WEATHER weather:CLEAR
```

### SET\_TEMP\_BLOCK\_POS

* Info : Nastaví dočasný blok
* Nastavení příkazu:
  * `{x}`: Souřadnice X
  * `{y}`: Souřadnice Y
  * `{z}`: Souřadnice Z
  * `{world}`: Název světa
  * `{material}`: ID bloku
  * `{time}`: Čas v tickech
  * `[bypassProtection]`: (Volitelné) (výchozí = false) Zda ignorovat zásah třetích stran, nebo ne
  * `[whitelistCurrentBlock]`: (Volitelné) (výchozí = lze nastavit na všechny typy bloků) Seznam bloků, na které si dát pozor
    * Příklady:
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
Nenahrazuje bloky, které mají dodatečná data (inventář, rotace atd.)
:::

### SPAWN\_ENTITY\_ON\_CURSOR

* Info: Vytvoří entity na tvém kurzoru
  * Můžeš zadat [EntityType](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/entity/EntityType.html)
  * Nebo definici entity, příklad: `{HasVisualFire:1b,id:"minecraft:bee"}` (1.21.+)
  * Nebo ID MythicMob
* Nastavení příkazu:
  * `{entity}`: Specifikace entity
  * `{amount}`: Počet mobů, kteří se na tomto místě objeví
  * `[maxRange]`: (Volitelné) (výchozí = 200) Maximální dosah spawnu
* Příklad:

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

* Info: Donutí tě spustit příkaz
* Nastavení příkazu:
  * `{command}`: Příkaz ke spuštění
* Příklad:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - SUDO sit
    - SUDO say hi
```

### SUDO\_OP

* Info: Dá hráči OP, provede SUDO a poté mu OP odebere (DEOP)
* Další informace: Během OP může hráč spustit pouze příkaz zadaný za SUDOOP, všechny ostatní příkazy jsou zablokovány, dokud je hráč OP, a pokud server spadne, nevadí. Hráč dostane DEOP, až se znovu připojí.
* Nastavení příkazu:
  * `{command}`: Příkaz ke spuštění s OP
* Příklad:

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
Nedoporučuje se to používat **často**. Jak je vysvětleno nahoře na této stránce, pokud chceš spouštět vanilla příkazy, použij příkaz execute (vysvětleno ve FAQ [How to use vanilla commands](/executableitems/questions-or-guides/frequently-asked-questions/how-to-use-vanilla-commands)).

Používej SUDOOP, jen pokud neexistuje absolutně žádná jiná možnost: mělo by to být tvé poslední řešení, ne první volba.
:::

### SWAP\_HAND

* Info: Vymění aktuální předmět s předmětem ve vedlejší ruce
* Žádné nastavení příkazu
* Příklad:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - SWAP_HAND
```

### TRANSFER\_ITEM

* Info: Vymění 2 předměty v inventáři podle slotu
* Nastavení příkazu:
  * `{slot of launcher}`: Cílový slot pro slot č. 1
  * `{slot of receiver}`: Cílový slot pro slot č. 2
  
![](https://media.ssomar.com/m/docs-img-slots-info.png)
  * `[boolean drop]`: (Volitelné) (výchozí = false) Zda se slot spouštěče během výměny zahodí, nebo ne

### XP_BOOST

* Info: Zvýší zisk xp na určitou dobu.
* Nastavení příkazu:
  * `{multiplier}`: Hodnota násobitele XP
  * `{timeinsecs}`: Doba trvání v sekundách
* Příklad:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - XP_BOOST 2 10
```

:::info
Pozor! Tento příkaz se může sčítat, takže pokud ho spustíš vícekrát, získáš stále větší násobitele, pokud mezi nimi není dost času, aby předchozí boost zmizel.\
```yaml
- XP_BOOST 2 5
- DELAY 1
- XP_BOOST 2 5
```

To znamená, že XP bude boostováno v tomto pořadí:
* 1 sekunda: x2
* 4 sekundy: x4
* 1 sekunda: x2
:::
