---
description: >-
  Přehled všech funkcí a nastavení bloků v ExecutableBlocks: aktivátory,
  kontejnery, pec, násypka, display, titulky a další s příklady konfigurace.
source_hash: 38e8949ad82d8da7
translated_at: '2026-12-08T14:42:30.689Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
import CustomTag from '@site/src/components/CustomTag';

# Funkce bloků

Prémiové funkce jsou označeny tagem: <CustomTag type="premium" />


## Aktivátory

* Velmi důležité funkce, které ti umožňují přidávat bloky schopnosti
* Vyhrazená wiki pro tuto funkci: [Seznam aktivátorů EB](/executableblocks/configurations/activator-configuration/list-of-the-activators.md) a [Funkce aktivátorů EB](/executableblocks/configurations/activator-configuration/activators-features.md)


## Základní nastavení

### CreationType

* Způsob vytvoření EB
  * BASIC\_CREATION
  * DISPLAY\_CREATION
  * IMPORT FROM EI
  * IMPORT FROM ITEMSADDER
  * IMPORT FROM NEXO
  * IMPORT FROM ORAXEN

### MATERIAL

* Info: Základní předmět Minecraftu pro executable block. [Material](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/Material.html)
  * Další info: Předmět musí být blok, který lze umístit.

```yaml
material: DIRT
```

:::info
Podporuje spawnery! Pokud chceš pro svůj spawner určit typ, přidej:

`spawnerType: CHICKEN`

[Seznam EntityType](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/entity/EntityType.html)
:::


### DISPLAYNAME

* Info: Název bloku
* Příklad: 

```yaml
name: '&cEpic Sword'
```

### LORE

* Info: Lore bloku
* Příklad:

```yaml
lore:
- §6>> §e----------- §6<<
- §aClick on this block
- §awhen it is placed !
- §aand see the custom structures !
- §6>> §e----------- §6<<
```

* Placeholdery, které můžeš v lore použít: %player%, [%usage%](block-features.md#hide-usage-1.14+) atd.

### DROP BLOCK IF IT IS BROKEN

* Info: Určuje, zda půjde tvůj Executable Block získat jeho rozbitím, nebo ne
* Příklad: 

```yaml
dropBlockIfItIsBroken: true
```

* Povinné: NE (výchozí: true)

### DROP BLOCK IF IT IS BURNS

* Info: Určuje, zda půjde tvůj Executable Block získat jeho rozbitím, nebo ne
* Příklad: 

```yaml
dropBlockWhenItBurns: true
```

* Povinné: NE (výchozí: true)

### DROP BLOCK WHEN IT EXPLODES

* Info: Určuje, zda půjde tvůj Executable Block získat, když je zničen jakýmkoli výbuchem
* Příklad:

```yaml
dropBlockWhenItExplodes: true
```

* Povinné: NE (výchozí: true)

### DROP TYPE

* Info: Vyber typ dropu, který bude mít blok EB
* Typy dropů:
  * IN\_THE\_INVENTORY
  * ON\_THE\_GROUND

### ONLY BREAKABLE WITH EI

* Info: Požadavek, aby měl hráč k rozbití executable blocku v hlavní ruce nebo ve vedlejší ruce alespoň požadovaný Executable Item
* Příklad:

```yaml
onlyBreakableWithEI:
- firework
```

* Povinné: NE (výchozí: prázdné)

### CANBEMOVED

* Info: Určuje, zda lze blok přesouvat pomocí pístu, nebo ne.
* Příklad:

```yaml
canBeMoved: false
```

### EXECUTABLE ITEMS ID

* Info: Jde v podstatě o možnost, která umožňuje synchronizovat tvůj executable block s executable itemem.
  * Další info: Executable block zkopíruje název, materiál a lore executable itemu, takže když se pokusíš upravit název, materiál nebo lore u EB, nic se nezmění. Aby se změny v EB projevily, musíš upravit název, materiál a lore u EI
* Příklad: 

```yaml
executableItem: hack
```

* Povinné: NE

## Title Features <CustomTag type="premium" />

Na Minecraftu 1.20.4 a novějším je titulek textový display hry: žádný plugin pro hologramy není potřeba. Pokud chceš místo toho použít [DecentHolograms](https://www.spigotmc.org/resources/96927/), [HolographicDisplays](https://dev.bukkit.org/projects/holographic-displays) nebo [CMI](https://www.spigotmc.org/resources/3742/), nastav `hologramsPlugin` v [configu SCore](/tools-for-all-plugins-score/score/general-config.md). Na starších verzích je potřeba jeden z těchto tří pluginů.

### ACTIVE TITLE 

* Info: Určuje, zda bude hologram titulku zapnutý, nebo ne
* Příklad:

```yaml
activeTitle: false
```

* Povinné: NE

### TITLE NAME 

* Info: Zobrazený text hologramu
* Příklad: 

```yaml
title: '&7&oDefault title'
```

* (S HolographicDisplay) V titulku můžeš zobrazit předmět pomocí typu ITEM::MATERIAL

```yaml
title: 
- '&7&oDefault title'
- 'ITEM::DIAMOND'
```

* Povinné: NE

### TITLE ADJUSTMENT 

* Info: O kolik výš nebo níž se upraví výška hologramu titulku
* Příklad:

```yaml
titleAdjustment: 0.5
```

* Povinné: NE
  * Další info: Kladné číslo posune nahoru, záporné číslo dolů

```yaml
titleFeatures:
  # Active the title
  activeTitle: true
  # The title
  title:
   - Hello
   - &6It's support color
   - and %placeholder%
  titleAdjustment: 0.5
```

## Nastavení vlastního použití

#### USAGE

* Info: Hodnota udávající, kolikrát lze blok použít. Používá se hlavně pro funkci úpravy usage u aktivátorů.
* Příklad: 

```yaml
usage: 0
```

Pro nekonečné použití bloku:

```yaml
usage: -1
```

* Povinné: NE (výchozí: 0)

:::info
usage: 0 odpovídá usage:1, ale v lore se nezobrazí text „Remaining use:...“.
:::

## Funkce kontejnerů

:::info
Filtry předmětů správně podporují tag `{CUSTOMODELDATA:X}`, takže můžeš vytvořit násypku, která bere jen předmět s konkrétní texturou
:::

### whitelistMaterials

* Zde můžeš přidat seznam materiálů, které lze vložit do tvého bloku

```
containerFeatures:
  whitelistMaterials:
  - DIRT
```

### blacklistMaterials

* Zde můžeš přidat seznam materiálů, které do tvého bloku vložit nelze

```
containerFeatures:
  blacklistMaterials:
  - STONE
```

:::info
U NÁSYPEK whitelist a blacklist omezují předměty, které násypka může nasávat.
:::

### isLocked

* Určuje, zda je kontejner zamčený, nebo ne

### lockedName

* Pokud je zamčený, musíš zvolit název klíče

```
containerFeatures:
  isLocked: true
  lockedName: ThisIsMyKey
```

### inventoryTitle

* Název inventáře kontejneru 

```
containerFeatures:
  inventoryTitle: INVENTORY TITLE
```

## Funkce pece <CustomTag type="premium" />

### furnaceSpeed

* Umožňuje upravit rychlost tvé pece.
* Příklad:

```
furnaceFeatures:
  furnaceSpeed: 2.0
```

:::info
Výchozí -> 1

Dvojnásobná výchozí rychlost -> 2

Poloviční výchozí rychlost -> 0.5
:::

### infiniteFuel

* Blok nepotřebuje ke spuštění palivo

```
furnaceFeatures:
  infiniteFuel: true
```

### infiniteVisualLit

* Blok vypadá, jako by byl zapnutý

```
furnaceFeatures:
  infiniteVisualLit: true
```

### fortuneMultiplier

* Násobitel výsledku.

```
furnaceFeatures:
  fortuneMultiplier: 5
```

:::info
Může být záporný, aby se z úložiště výsledku odebíraly předměty.
:::

### fortuneChance

* Šance, že se fortune uplatní

```
furnaceFeatures:
  fortuneChance: 0.95
```

## Směrové funkce

### forceBlockFaceOnPlace

* Vynutí, aby byl blok umístěn směrem do určité strany
* Příklad:

```
directionalFeatures:
  forceBlockFaceOnPlace: true
```

### blockFaceOnPlace

* Nastaví stranu bloku při jeho umístění
* Příklad:

```
directionalFeatures:
  forceBlockFaceOnPlace: true
  blockFaceOnPlace: NORTH
```

:::info
`blockFaceOnPlace` se použije jen tehdy, když `forceBlockFaceOnPlace` je `true`. Bez toho si blok ponechá směr, se kterým byl umístěn. Tyto možnosti otáčejí pouze směrové bloky (bloky s `facing`).

Příkaz [/eb place](/executableblocks/commands-and-permissions#place-an-eb-at-a-specific-position) může také přijmout směr, který má přednost před těmito možnostmi.
:::

## Funkce úlu <CustomTag type="version" version="1.15" /> {#beehive-features}

Předem naplní úl nebo včelí hnízdo při jeho umístění. Pouze pro ExecutableBlocks, jejichž materiál je `BEEHIVE` nebo `BEE_NEST` (vytvořené pomocí `BASIC_CREATION` nebo `IMPORT_FROM_EXECUTABLE_ITEMS`), u ostatních bloků tyto možnosti nic nedělají. V editoru ve hře se tlačítko zobrazí jen pro tyto dva materiály.

Obě možnosti jsou volitelné: pokud není nastavena žádná z nich, blok se neupraví a do configu se nic nezapíše.

### honeyLevel

* Info: Úroveň medu umístěného bloku, od `0` (prázdný) do `5` (plný, med lze sklidit). Pokud není nastaveno: úroveň medu se nemění.

### bees

* Info: Počet včel vložených do umístěného bloku. Pokud není nastaveno nebo je `0`: žádná včela. Úl pojme ve výchozím stavu 3 včely, přebývající včely se nepřidají.

* Příklad:

```yaml
material: BEE_NEST
beehiveFeatures:
  honeyLevel: 5
  bees: 2
```

:::tip
S [LOOP aktivátorem a `loopTimerPerBlock: true`](/executableblocks/configurations/activator-configuration/list-of-the-activators#loop-) lze sklizené včelí hnízdo znovu umístit (a tím znovu naplnit) po pevně stanovené době od jeho umístění.
:::

## Funkce varného stojanu <CustomTag type="premium" />

### brewingStandSpeed

* Umožňuje upravit rychlost tvého brewingStandu
* Příklad:

```
brewingStandFeatures:
  brewingStandSpeed: 1.0
```

:::info
Výchozí -> 1

Dvojnásobná výchozí rychlost -> 2

Poloviční výchozí rychlost -> 0.5
:::

## Funkce násypky <CustomTag type="premium" />

### amountItemsTransferred

* Umožňuje upravit počet předmětů přenesených při každém přenosu násypky.
* Platí jak když násypka vkládá předměty do kontejneru, na který směřuje, tak (od 26.11) když bere předměty z kontejneru nad sebou.
* Příklad:

```yaml
hopperFeatures:
  amountItemsTransferred: 5
```

## Funkce displaye

### Material

* Materiál předmětu, který se bude zobrazovat
* Příklad:

```
DisplayFeatures:
  material: PAPER
```

### Custom model data

* Custom model data materiálu, který se bude zobrazovat
* Příklad:

```
DisplayFeatures:
  customModelData: 3
```

### Scale

* Měřítko displaye
* Příklad:

```
DisplayFeatures:
  scale: 1
```

### aligned

* Určuje, zda má být display zarovnaný
* Příklad:

```
DisplayFeatures:
```
aligned: false

### customPitch

* Vyber vlastní pitch
* Příklad:

```
DisplayFeatures:
  customPitch: 1
```

### customY

* Vyber vlastní Y
* Příklad:

```
DisplayFeatures:
  customY: 1.0
```

### Glow

* Svítí, nebo ne
* Příklad:

```
DisplayFeatures:
  glow: false
```

### Funkce interaction zone

* Šířka displaye
* Výška displaye
* Kolidovatelný, nebo ne
* Příklad:

```
DisplayFeatures:
  InteractionZoneFeatures:
    width: 1.0
    height: 1.0
    isCollidable: false
```

### Click to break

* Počet kliknutí potřebných k rozbití vytvořeného displaye
* Příklad:

```
DisplayFeatures:
  clickToBreak: 3
```

## Chiseled Bookshelf

### occupiedSlots

* Nastaví, které sloty (index 0-5) budou obsahovat knihu

```
chiseledBookshelfFeatures:
  occupiedSlots:
  - '2'
  - '5'
```

## Zrušení

### cancelLiquidDestroy

* Info: Zruší ničení semínek a hlav hráčů vodou/lávou
* Příklad: 

```
cancelLiquidDestroy: true
```
