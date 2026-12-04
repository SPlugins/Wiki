---
description: >-
  Alle Funktionen und Einstellungen von ExecutableBlocks im Überblick:
  Aktivatoren, Anzeigename, Lore, Container, Öfen, Hopper, Displays und mehr.
source_hash: 38e8949ad82d8da7
translated_at: '2026-12-04T21:31:29.443Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
import CustomTag from '@site/src/components/CustomTag';

# Block-Funktionen

Premium-Funktionen sind mit diesem Tag gekennzeichnet: <CustomTag type="premium" />


## Aktivatoren

* Sehr wichtige Funktionen, mit denen Du Deinen Blöcken Fähigkeiten hinzufügen kannst
* Eigenes Wiki für diese Funktion: [EB Activators list](/executableblocks/configurations/activator-configuration/list-of-the-activators.md) und [EB Activators features](/executableblocks/configurations/activator-configuration/activators-features.md)


## Grundeinstellungen

### CreationType

* Die Art, wie der EB erstellt wird
  * BASIC\_CREATION
  * DISPLAY\_CREATION
  * IMPORT FROM EI
  * IMPORT FROM ITEMSADDER
  * IMPORT FROM NEXO
  * IMPORT FROM ORAXEN

### MATERIAL

* Info: Das Basis-Minecraft-Item des Executable Blocks. [Material](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/Material.html)
  * Zusatzinfo: Das Item muss ein platzierbarer Block sein.

```yaml
material: DIRT
```

:::info
Spawner werden unterstützt! Wenn Du also einen Typ für Deinen Spawner festlegen möchtest, füge Folgendes hinzu:

`spawnerType: CHICKEN`

[EntityType list](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/entity/EntityType.html)
:::


### DISPLAYNAME

* Info: Der Name des Blocks
* Beispiel: 

```yaml
name: '&cEpic Sword'
```

### LORE

* Info: Die Lore des Blocks
* Beispiel:

```yaml
lore:
- §6>> §e----------- §6<<
- §aClick on this block
- §awhen it is placed !
- §aand see the custom structures !
- §6>> §e----------- §6<<
```

* Platzhalter, die Du in der Lore verwenden kannst: %player%, [%usage%](block-features.md#hide-usage-1.14+) usw.

### DROP BLOCK IF IT IS BROKEN

* Info: Legt fest, ob Dein Executable Block durch Abbauen erhältlich sein soll oder nicht
* Beispiel: 

```yaml
dropBlockIfItIsBroken: true
```

* Erforderlich: NEIN (Standard: true)

### DROP BLOCK IF IT IS BURNS

* Info: Legt fest, ob Dein Executable Block durch Abbauen erhältlich sein soll oder nicht
* Beispiel: 

```yaml
dropBlockWhenItBurns: true
```

* Erforderlich: NEIN (Standard: true)

### DROP BLOCK WHEN IT EXPLODES

* Info: Legt fest, ob Dein Executable Block erhältlich sein soll, wenn er durch eine Explosion zerstört wird
* Beispiel:

```yaml
dropBlockWhenItExplodes: true
```

* Erforderlich: NEIN (Standard: true)

### DROP TYPE

* Info: Wähle die Art des Drops, den der EB-Block haben soll
* Drop-Arten:
  * IN\_THE\_INVENTORY
  * ON\_THE\_GROUND

### ONLY BREAKABLE WITH EI

* Info: Voraussetzung, dass sich mindestens das erforderliche Executable Item in der Haupt- oder Nebenhand befindet, um den Executable Block abzubauen
* Beispiel:

```yaml
onlyBreakableWithEI:
- firework
```

* Erforderlich: NEIN (Standard: leer)

### CANBEMOVED

* Info: Legt fest, ob der Block mit einem Kolben bewegt werden kann oder nicht.
* Beispiel:

```yaml
canBeMoved: false
```

### EXECUTABLE ITEMS ID

* Info: Eine Option, mit der Du Deinen Executable Block mit einem Executable Item synchronisieren kannst.
  * Zusatzinfo: Der Executable Block übernimmt Name, Material und Lore des Executable Items. Wenn Du also versuchst, Name, Material oder Lore des EB zu bearbeiten, ändert sich nichts. Du musst Name, Material und Lore des EI bearbeiten, damit die Änderungen im EB wirksam werden
* Beispiel: 

```yaml
executableItem: hack
```

* Erforderlich: NEIN

## Titel-Funktionen <CustomTag type="premium" />

Ab Minecraft 1.20.4 ist der Titel ein Text Display des Spiels: Es wird kein Hologramm-Plugin benötigt. Um stattdessen [DecentHolograms](https://www.spigotmc.org/resources/96927/), [HolographicDisplays](https://dev.bukkit.org/projects/holographic-displays) oder [CMI](https://www.spigotmc.org/resources/3742/) zu verwenden, setze `hologramsPlugin` in der [SCore-Config](/tools-for-all-plugins-score/score/general-config.md). Bei älteren Versionen ist eines dieser drei Plugins erforderlich.

### ACTIVE TITLE 

* Info: Legt fest, ob das Titel-Hologramm aktiviert ist oder nicht
* Beispiel:

```yaml
activeTitle: false
```

* Erforderlich: NEIN

### TITLE NAME 

* Info: Der angezeigte Text des Hologramms
* Beispiel: 

```yaml
title: '&7&oDefault title'
```

* (Mit HolographicDisplay) Du kannst ein Item im Titel anzeigen mit ITEM::MATERIAL

```yaml
title: 
- '&7&oDefault title'
- 'ITEM::DIAMOND'
```

* Erforderlich: NEIN

### TITLE ADJUSTMENT 

* Info: Wie hoch oder niedrig das Titel-Hologramm in der Höhe verschoben wird
* Beispiel:

```yaml
titleAdjustment: 0.5
```

* Erforderlich: NEIN
  * Zusatzinfo: Positive Zahl für aufwärts, negative Zahl für abwärts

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

## Einstellungen für benutzerdefinierte Nutzung

#### USAGE

* Info: Der Wert, wie oft Du ihn verwenden kannst. Wird meist für die Funktion zur Änderung der Nutzung (usage) bei Aktivatoren verwendet.
* Beispiel: 

```yaml
usage: 0
```

Für unbegrenzte Blocknutzung:

```yaml
usage: -1
```

* Erforderlich: NEIN (Standard: 0)

:::info
usage: 0 entspricht usage:1, zeigt aber den Text "Remaining use:..." nicht in der Lore an.
:::

## Container-Funktionen

:::info
Item-Filter unterstützen den Tag `{CUSTOMODELDATA:X}` korrekt, sodass Du einen Hopper erstellen kannst, der nur ein Item mit einer bestimmten Textur aufnimmt
:::

### whitelistMaterials

* Hier kannst Du eine Liste von Materialien hinzufügen, die in Deinen Block gelegt werden dürfen

```
containerFeatures:
  whitelistMaterials:
  - DIRT
```

### blacklistMaterials

* Hier kannst Du eine Liste von Materialien hinzufügen, die nicht in Deinen Block gelegt werden dürfen

```
containerFeatures:
  blacklistMaterials:
  - STONE
```

:::info
Bei HOPPERN beschränken Whitelist und Blacklist die Items, die der Hopper einsaugen kann.
:::

### isLocked

* Legt fest, ob der Container gesperrt ist oder nicht

### lockedName

* Falls er gesperrt ist, musst Du den Namen des Schlüssels angeben

```
containerFeatures:
  isLocked: true
  lockedName: ThisIsMyKey
```

### inventoryTitle

* Der Inventartitel des Containers 

```
containerFeatures:
  inventoryTitle: INVENTORY TITLE
```

## Ofen-Funktionen <CustomTag type="premium" />

### furnaceSpeed

* Damit kannst Du die Geschwindigkeit Deines Ofens anpassen.
* Beispiel:

```
furnaceFeatures:
  furnaceSpeed: 2.0
```

:::info
Standard -> 1

Doppelte Standardgeschwindigkeit -> 2

Halbe Standardgeschwindigkeit -> 0.5
:::

### infiniteFuel

* Der Block benötigt keinen Brennstoff, um zu laufen

```
furnaceFeatures:
  infiniteFuel: true
```

### infiniteVisualLit

* Der Block sieht aus, als wäre er angezündet

```
furnaceFeatures:
  infiniteVisualLit: true
```

### fortuneMultiplier

* Multiplikator des Ergebnisses.

```
furnaceFeatures:
  fortuneMultiplier: 5
```

:::info
Er kann negativ sein, um Items aus dem Ergebnisspeicher zu entfernen.
:::

### fortuneChance

* Wahrscheinlichkeit, dass Fortune angewendet wird

```
furnaceFeatures:
  fortuneChance: 0.95
```

## Richtungs-Funktionen

### forceBlockFaceOnPlace

* Erzwingt, dass der Block in eine bestimmte Richtung zeigend platziert wird
* Beispiel:

```
directionalFeatures:
  forceBlockFaceOnPlace: true
```

### blockFaceOnPlace

* Legt die Seite des Blocks beim Platzieren fest
* Beispiel:

```
directionalFeatures:
  forceBlockFaceOnPlace: true
  blockFaceOnPlace: NORTH
```

:::info
`blockFaceOnPlace` wird nur angewendet, wenn `forceBlockFaceOnPlace` auf `true` steht. Ohne diese Einstellung behält der Block die Richtung, mit der er platziert wurde. Diese Optionen drehen nur gerichtete Blöcke (die Blöcke mit einem `facing`).

Der Befehl [/eb place](/executableblocks/commands-and-permissions#place-an-eb-at-a-specific-position) kann ebenfalls eine Richtung annehmen, die Vorrang vor diesen Optionen hat.
:::

## Beehive-Funktionen <CustomTag type="version" version="1.15" /> {#beehive-features}

Befüllt einen Bienenstock oder ein Bienennest vor, wenn es platziert wird. Nur für die ExecutableBlocks, deren Material `BEEHIVE` oder `BEE_NEST` ist (erstellt mit `BASIC_CREATION` oder `IMPORT_FROM_EXECUTABLE_ITEMS`); bei anderen Blöcken haben die Optionen keine Wirkung. Im Editor im Spiel erscheint der Button nur für diese beiden Materialien.

Beide Optionen sind optional: Wenn keine von ihnen gesetzt ist, wird der Block nicht verändert und es wird nichts in die Config geschrieben.

### honeyLevel

* Info: Honigstand des platzierten Blocks, von `0` (leer) bis `5` (voll, Honig kann geerntet werden). Nicht gesetzt: Der Honigstand wird nicht verändert.

### bees

* Info: Anzahl der Bienen, die in den platzierten Block gesetzt werden. Nicht gesetzt oder `0`: keine Biene. Ein Bienenstock fasst standardmäßig 3 Bienen, die überzähligen Bienen werden nicht hinzugefügt.

* Beispiel:

```yaml
material: BEE_NEST
beehiveFeatures:
  honeyLevel: 5
  bees: 2
```

:::tip
Mit einem [LOOP-Aktivator und `loopTimerPerBlock: true`](/executableblocks/configurations/activator-configuration/list-of-the-activators#loop-) kann ein abgeerntetes Bienennest eine feste Zeit nach dem Platzieren erneut platziert (und damit wieder befüllt) werden.
:::

## Brewing-Stand-Funktionen <CustomTag type="premium" />

### brewingStandSpeed

* Damit kannst Du die Geschwindigkeit Deines Brauständers anpassen
* Beispiel:

```
brewingStandFeatures:
  brewingStandSpeed: 1.0
```

:::info
Standard -> 1

Doppelte Standardgeschwindigkeit -> 2

Halbe Standardgeschwindigkeit -> 0.5
:::

## Hopper-Funktionen <CustomTag type="premium" />

### amountItemsTransferred

* Damit kannst Du die Anzahl der Items anpassen, die bei jedem Hopper-Transfer übertragen werden.
* Sie gilt sowohl, wenn der Hopper Items in den Container schiebt, auf den er zeigt, als auch (seit 26.11), wenn er Items aus dem Container über ihm zieht.
* Beispiel:

```yaml
hopperFeatures:
  amountItemsTransferred: 5
```

## Display-Funktionen

### Material

* Material des Items, das angezeigt wird
* Beispiel:

```
DisplayFeatures:
  material: PAPER
```

### Custom model data

* Custom Model Data des Materials, das angezeigt wird
* Beispiel:

```
DisplayFeatures:
  customModelData: 3
```

### Scale

* Skalierung des Displays
* Beispiel:

```
DisplayFeatures:
  scale: 1
```

### aligned

* Legt fest, ob das Display ausgerichtet sein soll
* Beispiel:

```
DisplayFeatures:
```
aligned: false

### customPitch

* Wähle den benutzerdefinierten Pitch
* Beispiel:

```
DisplayFeatures:
  customPitch: 1
```

### customY

* Wähle das benutzerdefinierte Y
* Beispiel:

```
DisplayFeatures:
  customY: 1.0
```

### Glow

* Leuchten oder nicht
* Beispiel:

```
DisplayFeatures:
  glow: false
```

### Funktionen der Interaktionszone

* Breite des Displays
* Höhe des Displays
* Kollidierbar oder nicht
* Beispiel:

```
DisplayFeatures:
  InteractionZoneFeatures:
    width: 1.0
    height: 1.0
    isCollidable: false
```

### Click to break

* Anzahl der Klicks, die nötig sind, um die Display-Kreation abzubauen
* Beispiel:

```
DisplayFeatures:
  clickToBreak: 3
```

## Chiseled Bookshelf

### occupiedSlots

* Legt fest, in welchen Slots (Index 0-5) sich ein Buch befindet

```
chiseledBookshelfFeatures:
  occupiedSlots:
  - '2'
  - '5'
```

## Cancel

### cancelLiquidDestroy

* Info: Verhindert die Zerstörung von Samen und Spielerköpfen durch Wasser/Lava
* Beispiel: 

```
cancelLiquidDestroy: true
```
