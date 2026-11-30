import CustomTag from '@site/src/components/CustomTag';

# Block Features

Premium features are labeled with the tag: <CustomTag type="premium" />


## Activators

* Very important features that allow you to add abilities on your blocks
* Dedicated Wiki for this feature : [EB Activators list](/executableblocks/configurations/activator-configuration/list-of-the-activators.md) and [EB Activators features](/executableblocks/configurations/activator-configuration/activators-features.md)


## Basic Settings

### CreationType

* The way to create the EB
  * BASIC\_CREATION
  * DISPLAY\_CREATION
  * IMPORT FROM EI
  * IMPORT FROM ITEMSADDER
  * IMPORT FROM NEXO
  * IMPORT FROM ORAXEN

### MATERIAL

* Info: The base minecraft item of the executable block. [Material](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/Material.html)
  * Extra Info: The item has to be a placeable block.

```yaml
material: DIRT
```

:::info
It support spawners ! so if you want define a type for your spawner add:

`spawnerType: CHICKEN`

[EntityType list](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/entity/EntityType.html)
:::


### DISPLAYNAME

* Info: The name of the block
* Example: 

```yaml
name: '&cEpic Sword'
```

### LORE

* Info: The lore of the block
* Example:

```yaml
lore:
- §6>> §e----------- §6<<
- §aClick on this block
- §awhen it is placed !
- §aand see the custom structures !
- §6>> §e----------- §6<<
```

* Placeholders that you can use in the lore, %player%, [%usage%](block-features.md#hide-usage-1.14+), etc.

### DROP BLOCK IF IT IS BROKEN

* Info: Whether if you want to make your Executable Block to be obtainable by breaking or not
* Example: 

```yaml
dropBlockIfItIsBroken: true
```

* Required: NO (Default: true)

### DROP BLOCK IF IT IS BURNS

* Info: Whether if you want to make your Executable Block to be obtainable by breaking or not
* Example: 

```yaml
dropBlockWhenItBurns: true
```

* Required: NO (Default: true)

### DROP BLOCK WHEN IT EXPLODES

* Info: Whether if you want to make your Executable Block to be obtainable by getting destroyed from any explosion
* Example:

```yaml
dropBlockWhenItExplodes: true
```

* Required: NO (Default: true)

### DROP TYPE

* Info: Select the type of drop the EB block will have
* Type of drops:
  * IN\_THE\_INVENTORY
  * ON\_THE\_GROUND

### ONLY BREAKABLE WITH EI

* Info: Requirements to at least have the required Executable Item into your main hand or offhand to break the executable block
* Example:

```yaml
onlyBreakableWithEI:
- firework
```

* Required: NO (Default: empty)

### CANBEMOVED

* Info: Whether if the block can be moved used a piston or not.
* Example:

```yaml
canBeMoved: false
```

### EXECUTABLE ITEMS ID

* Info: It's basically an option that allows you to sync your executable block into an executable item.
  * Extra Info: The executable block copies the name, material and lore of the executable item so when you attempt to edit the name, material or lore of the eb, nothing will change. You have to edit the name, material and lore of the ei for the changes in eb to take place
* Example: 

```yaml
executableItem: hack
```

* Required: NO

## Title Features <CustomTag type="premium" />

On Minecraft 1.20.4 and above the title is a text display of the game: no hologram plugin is needed. To use [DecentHolograms](https://www.spigotmc.org/resources/96927/), [HolographicDisplays](https://dev.bukkit.org/projects/holographic-displays) or [CMI](https://www.spigotmc.org/resources/3742/) instead, set `hologramsPlugin` in the [SCore config](/tools-for-all-plugins-score/score/general-config.md). On older versions one of these three plugins is required.

### ACTIVE TITLE 

* Info: Whether the title hologram would be enabled or not
* Example:

```yaml
activeTitle: false
```

* Required: NO

### TITLE NAME 

* Info: The displayed text of the hologram
* Example: 

```yaml
title: '&7&oDefault title'
```

* (With HolographicDisplay) You can display item in the title type ITEM::MATERIAL

```yaml
title: 
- '&7&oDefault title'
- 'ITEM::DIAMOND'
```

* Required: NO

### TITLE ADJUSTMENT 

* Info: How high or low is the adjustment of the elevation of the title hologram
* Example:

```yaml
titleAdjustment: 0.5
```

* Required: NO
  * Extra Info: Positive number for upwards, Negative number for downwards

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

## Custom usage Settings

#### USAGE

* Info: The value of how many times you can use it. Mostly used for the usage modification function of activators.
* Example: 

```yaml
usage: 0
```

For infinite block use:

```yaml
usage: -1
```

* Required: NO (Default: 0)

:::info
usage: 0 equals to usage:1 , but it will not display the text "Remaining use:..." in the lore.
:::

## Container features

:::info
Items filters support correctly the tag `{CUSTOMODELDATA:X}` so you can create a hopper that takes only an item with a specific texture
:::

### whitelistMaterials

* Here you can add a list of materials that can be placed inside your block

```
containerFeatures:
  whitelistMaterials:
  - DIRT
```

### blacklistMaterials

* Here you can add a list of materials that can't be placed inside your block

```
containerFeatures:
  blacklistMaterials:
  - STONE
```

:::info
In case of HOPPERS whitelist and blacklist restrict the items that the hopper can suck.
:::

### isLocked

* If the container is locked or not

### lockedName

* In case it is locked you have to select the name of the key

```
containerFeatures:
  isLocked: true
  lockedName: ThisIsMyKey
```

### inventoryTitle

* The inventory title of the container 

```
containerFeatures:
  inventoryTitle: INVENTORY TITLE
```

## Furnace features <CustomTag type="premium" />

### furnaceSpeed

* It allows to customize the speed of your furnace.
* Example:

```
furnaceFeatures:
  furnaceSpeed: 2.0
```

:::info
Default -> 1

2 times default velocity -> 2

Half speed of default -> 0.5
:::

### infiniteFuel

* Makes the block not require fuel to run

```
furnaceFeatures:
  infiniteFuel: true
```

### infiniteVisualLit

* Makes the block look like it's lit

```
furnaceFeatures:
  infiniteVisualLit: true
```

### fortuneMultiplier

* Multiplier of the result.

```
furnaceFeatures:
  fortuneMultiplier: 5
```

:::info
It can be negative to remove items from the result storage.
:::

### fortuneChance

* Chance that the fortune applies

```
furnaceFeatures:
  fortuneChance: 0.95
```

## Directional features

### forceBlockFaceOnPlace

* It forces the block to be placed looking at certain direction
* Example:

```
directionalFeatures:
  forceBlockFaceOnPlace: true
```

### blockFaceOnPlace

* It sets the face of the block when its placed
* Example:

```
directionalFeatures:
  forceBlockFaceOnPlace: true
  blockFaceOnPlace: NORTH
```

:::info
`blockFaceOnPlace` is only applied when `forceBlockFaceOnPlace` is `true`. Without it, the block keeps the direction it was placed with. These options turn the directional blocks only (the blocks with a `facing`).

The command [/eb place](/executableblocks/commands-and-permissions#place-an-eb-at-a-specific-position) can also take a direction, which wins over these options.
:::

## Beehive features <CustomTag type="version" version="1.15" /> {#beehive-features}

Pre-fill a beehive or a bee nest when it is placed. Only for the ExecutableBlocks whose material is `BEEHIVE` or `BEE_NEST` (created with `BASIC_CREATION` or `IMPORT_FROM_EXECUTABLE_ITEMS`), the options do nothing on the other blocks. In the in-game editor, the button only shows up for these two materials.

Both options are optional: when none of them is set, the block is not modified and nothing is written in the config.

### honeyLevel

* Info: Honey level of the placed block, from `0` (empty) to `5` (full, honey can be harvested). Not set: the honey level is not modified.

### bees

* Info: Number of bees put inside the placed block. Not set or `0`: no bee. A hive holds 3 bees by default, the extra bees are not added.

* Example:

```yaml
material: BEE_NEST
beehiveFeatures:
  honeyLevel: 5
  bees: 2
```

:::tip
With a [LOOP activator and `loopTimerPerBlock: true`](/executableblocks/configurations/activator-configuration/list-of-the-activators#loop-), a harvested bee nest can be placed again (and so filled again) a fixed time after it was placed.
:::

## Brewing stand features <CustomTag type="premium" />

### brewingStandSpeed

* It allows to customize the speed of your brewingStand
* Example:

```
brewingStandFeatures:
  brewingStandSpeed: 1.0
```

:::info
Default -> 1

2 times default velocity -> 2

Half speed of default -> 0.5
:::

## Hopper features <CustomTag type="premium" />

### amountItemsTransferred

* It allows you to customize the amount of items transferred at each hopper transfer.
* It applies both when the hopper pushes items into the container it faces and (since 26.11) when it pulls items from the container above it.
* Example:

```yaml
hopperFeatures:
  amountItemsTransferred: 5
```

## Display features

### Material

* Material of the item that will be displayed
* Example:

```
DisplayFeatures:
  material: PAPER
```

### Custom model data

* Custom model data of the material that will be displayed
* Example:

```
DisplayFeatures:
  customModelData: 3
```

### Scale

* Scale of the display
* Example:

```
DisplayFeatures:
  scale: 1
```

### aligned

* If you want the display to be aligned
* Example:

```
DisplayFeatures:
```
aligned: false

### customPitch

* Select the custom pitch
* Example:

```
DisplayFeatures:
  customPitch: 1
```

### customY

* Select the custom Y
* Example:

```
DisplayFeatures:
  customY: 1.0
```

### Glow

* Glow or not
* Example:

```
DisplayFeatures:
  glow: false
```

### Interaction zone features

* Width of the display
* Height of the display
* Collidable or not
* Example:

```
DisplayFeatures:
  InteractionZoneFeatures:
    width: 1.0
    height: 1.0
    isCollidable: false
```

### Click to break

* Amount of clicks needed to break the display creation
* Example:

```
DisplayFeatures:
  clickToBreak: 3
```

## Chiseled Bookshelf

### occupiedSlots

* Sets which slots (Index 0-5) would have a book in it

```
chiseledBookshelfFeatures:
  occupiedSlots:
  - '2'
  - '5'
```

## Cancel

### cancelLiquidDestroy

* Info: It will cancel the destruction of seeds, player heads by water/lava
* Example: 

```
cancelLiquidDestroy: true
```
