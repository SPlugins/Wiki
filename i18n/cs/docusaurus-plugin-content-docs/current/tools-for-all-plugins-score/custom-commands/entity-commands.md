---
description: >-
  Seznam příkazů pro entity v pluginu ExecutableItems: nastavení AI, léčení,
  teleportace, změna typu entity, dropování předmětů a další.
source_hash: 20cc92d7a18a26a5
translated_at: '2026-12-08T14:43:37.809Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
import LinkPreview from '@site/src/components/LinkPreview';

# Příkazy pro entity

:::tip
Kompatibilita „multi-world“ pro vanilla příkazy.

`execute in <<NAME_OF_YOUR_WORLD>> run ...`

Příklad: chceš přivolat Zombie ve světě SsomarWorld:

`execute in <<SsomarWorld>> run summon zombie 100 50 100`

Příklad s placeholderem`:`

`execute in <<%entity_world%>> run summon zombie 100 50 100`
:::

:::info
Příkazy pro entity podporují NPC z Citizens
:::

## Smíšené příkazy

Kromě následujícího seznamu příkazů můžeš také použít:

<LinkPreview
  url="docs/tools-for-all-plugins-score/custom-commands/mixed-commands-player-and-entity"
  title="Mixed commands (Compatible with Player and Entity)"
/>

Tyto příkazy lze použít v příkazech týkajících se hráče NEBO v příkazech týkajících se entity.

## Vlastní příkazy

_Seřazeno podle abecedy_

### ANGRY\_AT

* Info: Nastaví cíl entity na konkrétní UUID
* Nastavení příkazu:
  * `{entityUUID}`: UUID entity cíle
* Příklad:

```
- ANGRY_AT entityUUID:%player_uuid%
# To reset the angry set null
- ANGRY_AT entityUUID:null
```

### AWARENESS

* Info: Nastaví, zda si je tento mob vědom svého okolí. Mobové bez povědomí se stále pohybují, pokud je někdo odstrčí, napadne apod., ale sami se nehýbou ani neprovádějí žádné akce. U mobů bez povědomí mohou být vypnuta i další blíže nespecifikovaná chování, například utonutí.

:::info
Funguje pouze od verze 1.16.5+
:::

* Nastavení příkazu:
  * `{value}`: true nebo false
* Příklad:

```
- AWARENESS value:true
```

### CHANGE\_INTO\_ITEM

* Info: Nahradí upuštěný předmět (entitu předmětu na zemi nebo ve vzduchu) vanilla předmětem nebo ExecutableItem. Entita zůstává stejná, mění se pouze předmět, který nese.
* Vytvořeno pro aktivátor `PLAYER_FISH_FISH` v ExecutableItems: tam je entitou cílenou pomocí `entityCommands` ulovený předmět. Změní se dříve, než je vytažen, takže hráč zachová běžnou animaci rybaření a místo ryby dostane tvůj předmět. Nepotřebuješ žádný `/ei give`, žádný `DELAYTICK` ani žádný `data merge`.
  * V ExecutableEvents (každý rybářský prut na serveru) ho napiš do `targetEntityCommands` v `PLAYER_FISH_FISH`.
* Nastavení příkazu:
  * `item`: Materiál (`DIAMOND`) nebo id ExecutableItem (`my_custom_fish`).
  * `amount`: (Volitelné) Množství nového předmětu. Výchozí: 1
* Příklad:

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
* Pokud mají ExecutableItem a materiál stejný název, použije se ExecutableItem. Napiš `EI:my_id`, aby se přijal pouze ExecutableItem.
* ExecutableItem je vytvořen pro hráče, který spustil aktivátor (vlastník, placeholdery předmětu).
* Příkaz nic neudělá, pokud cílová entita není upuštěný předmět (mob, hráč...), a vypíše zprávu do konzole, pokud `item` není ani materiál, ani načtený ExecutableItem.
* Kompletní příklad s náhodnou tabulkou kořisti: [Vlastní rybářský loot](/executableitems/questions-or-guides/methods-or-template/custom-fishing-loot)
:::

### CHANGE\_TO

* Info: Nahradí mob entitou jiného typu. Zachová aktuální rychlost pohybu současné entity.
  * Můžeš zadat [EntityType](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/entity/EntityType.html)
  * Nebo příklad definice entity: `{HasVisualFire:1b,id:"minecraft:bee"}` (1.21.+)
  * Nebo ID MythicMob
* Nastavení příkazu:
  * `{entity}`: Specifikace entity
* Příklad:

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

* Info: Upustí Executable Item na pozici entity
* Nastavení příkazu:
  * `{id}`: Id předmětu ExecutableItem
  * `{quantity}`: Množství executable itemu, které se upustí
  * `[owner]`: (Volitelné) Vlastník upuštěného předmětu (IGN hráče nebo UUID)
  * `[itemdata]`: (Volitelné) Nastavení dat předmětu, které obsahuje:
    * `Usage`: Nastaví hodnotu použití
    * `Variables`: Nastaví vlastní proměnné (formát: `{key:value}`)
    * `Durability`: Nastaví hodnotu odolnosti
* Příklad:

```
- DROPEXECUTABLEITEM ElytraTrail 1
- DROPEXECUTABLEITEM id:ElytraTrail amount:1 owner:Special70 itemdata:Usage:50,Variables:{level:5}
```

### DROPEXECUTABLEBLOCK

* Info: Upustí Executable Block na pozici entity
* Nastavení příkazu:
  * `{id}`: Id předmětu ExecutableBlock
  * `{quantity}`: Množství executable blocku, které se upustí
* Příklad:

```
- DROPEXECUTABLEBLOCK House 1
```

### DROPITEM

* Info: Upustí předmět na pozici entity
* Nastavení příkazu:
  * `{material}`: Typ předmětu. [Reference](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/Material.html) **(MUSÍ BÝT VELKÝMI PÍSMENY)**
  * `{quantity}`: Množství předmětu, které se upustí
* Příklad:

```
- DROPITEM DIAMOND 1
```

### HEAL

* Info: Vyléčí entitu o konkrétní množství, pokud není zadáno, entitu plně vyléčí.
* Nastavení příkazu:
  * `{amount}`: Množství léčení
* Příklad:

```
# Full heal
- HEAL
# Amount specific heal
- HEAL amount:5
# Remove heal
- HEAL amount:-5
```

### KILL

* Info: Zabije mob bez animace smrti
* Bez nastavení příkazu
* Příklad:

```
- KILL
```

### PLAYER\_RIDE\_ON\_ENTITY

* Info: Přiměje hráče jezdit na cílené entitě.
* Nastavení příkazu:
  * `{control}`: true/false, zda můžeš entitu ovládat ručně, nebo ne
  * `{speed}`: jak rychle může entita jet, když na ní jezdíš
* Příklad:

```yaml
- PLAYER_RIDE_ON_ENTITY control:true speed:1.0
```

### SET\_AI

* Info: Nastaví stav AI entity
* Nastavení příkazu:
  * `{value}`: true pro zapnutí AI entity a false pro vypnutí.
* Příklad:

```
- SET_AI value:false
```

### SET\_ADULT

* Info: Nastaví entitu do „dospělého“ stavu
* Bez nastavení příkazu
* Příklad:

```
- SET_ADULT
```

* Ukázková situace:
  * Pokud je tento příkaz proveden na kuřátku, promění se v dospělou podobu.

### SET\_BABY

* Info: Nastaví entitu do „mláděcího“ stavu
* Bez nastavení příkazu
* Příklad:

```
- SET_BABY
```

* Ukázková situace:
  * Pokud je tento příkaz proveden na dospělé slepici, promění se v mládě.

### SET\_ENTITY\_NAME

* Info: Vynuceně nastaví jméno entity
* Nastavení příkazu:
  * `{name}`: nové jméno entity
* Příklad:

```
- SET_ENTITY_NAME name:&6Final &cBoss
```

### SHEAR

* Info: Ostříhá entitu
* Bez nastavení příkazu
* Příklad:

```
- SHEAR
```

### TELEPORT\_ENTITY\_TO\_PLAYER

* Info: Teleportuje entitu k uživateli předmětu
* Bez nastavení příkazu
* Příklad:

```
- TELEPORT_ENTITY_TO_PLAYER
```

### TELEPORT\_PLAYER\_TO\_ENTITY

* Info: Teleportuje uživatele předmětu k entitě
* Bez nastavení příkazu
* Příklad:

```
- TELEPORT_PLAYER_TO_ENTITY
```

### TELEPORT\_POSITION

* Info: Teleportuje entitu na konkrétní pozici
* Nastavení příkazu:
  * `{x}`: Souřadnice X
  * `{y}`: Souřadnice Y
  * `{z}`: Souřadnice Z
* Příklad:

```
- TELEPORT_POSITION x:%target_x% y:%target_y% z:%target_z%
```
