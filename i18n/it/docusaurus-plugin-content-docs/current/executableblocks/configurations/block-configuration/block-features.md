---
description: >-
  Scopri tutte le funzionalità dei blocchi di ExecutableBlocks: attivatori,
  impostazioni base, contenitori, fornaci, display, alveari e molto altro.
source_hash: 38e8949ad82d8da7
translated_at: '2026-12-04T21:35:34.097Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
import CustomTag from '@site/src/components/CustomTag';

# Funzionalità dei blocchi

Le funzionalità premium sono contrassegnate dal tag: <CustomTag type="premium" />


## Attivatori

* Funzionalità molto importanti che ti permettono di aggiungere abilità ai tuoi blocchi
* Wiki dedicata a questa funzionalità: [EB Activators list](/executableblocks/configurations/activator-configuration/list-of-the-activators.md) e [EB Activators features](/executableblocks/configurations/activator-configuration/activators-features.md)


## Impostazioni di base

### CreationType

* Il modo in cui creare l'EB
  * BASIC\_CREATION
  * DISPLAY\_CREATION
  * IMPORT FROM EI
  * IMPORT FROM ITEMSADDER
  * IMPORT FROM NEXO
  * IMPORT FROM ORAXEN

### MATERIAL

* Info: L'item base Minecraft del blocco eseguibile. [Material](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/Material.html)
  * Info extra: L'item deve essere un blocco piazzabile.

```yaml
material: DIRT
```

:::info
Supporta gli spawner! Quindi, se vuoi definire un tipo per il tuo spawner, aggiungi:

`spawnerType: CHICKEN`

[EntityType list](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/entity/EntityType.html)
:::


### DISPLAYNAME

* Info: Il nome del blocco
* Esempio: 

```yaml
name: '&cEpic Sword'
```

### LORE

* Info: La lore del blocco
* Esempio:

```yaml
lore:
- §6>> §e----------- §6<<
- §aClick on this block
- §awhen it is placed !
- §aand see the custom structures !
- §6>> §e----------- §6<<
```

* Placeholder che puoi usare nella lore: %player%, [%usage%](block-features.md#hide-usage-1.14+), ecc.

### DROP BLOCK IF IT IS BROKEN

* Info: Se vuoi che il tuo Executable Block sia ottenibile rompendolo oppure no
* Esempio: 

```yaml
dropBlockIfItIsBroken: true
```

* Richiesto: NO (Default: true)

### DROP BLOCK IF IT IS BURNS

* Info: Se vuoi che il tuo Executable Block sia ottenibile rompendolo oppure no
* Esempio: 

```yaml
dropBlockWhenItBurns: true
```

* Richiesto: NO (Default: true)

### DROP BLOCK WHEN IT EXPLODES

* Info: Se vuoi che il tuo Executable Block sia ottenibile quando viene distrutto da una qualsiasi esplosione
* Esempio:

```yaml
dropBlockWhenItExplodes: true
```

* Richiesto: NO (Default: true)

### DROP TYPE

* Info: Seleziona il tipo di drop che avrà il blocco EB
* Tipi di drop:
  * IN\_THE\_INVENTORY
  * ON\_THE\_GROUND

### ONLY BREAKABLE WITH EI

* Info: Requisito per avere almeno l'Executable Item richiesto nella mano principale o nella mano secondaria per rompere il blocco eseguibile
* Esempio:

```yaml
onlyBreakableWithEI:
- firework
```

* Richiesto: NO (Default: vuoto)

### CANBEMOVED

* Info: Se il blocco può essere spostato con un pistone oppure no.
* Esempio:

```yaml
canBeMoved: false
```

### EXECUTABLE ITEMS ID

* Info: È un'opzione che ti permette di sincronizzare il tuo blocco eseguibile con un executable item.
  * Info extra: Il blocco eseguibile copia il nome, il materiale e la lore dell'executable item, quindi se provi a modificare il nome, il materiale o la lore dell'eb, non cambierà nulla. Devi modificare il nome, il materiale e la lore dell'ei affinché le modifiche si riflettano sull'eb
* Esempio: 

```yaml
executableItem: hack
```

* Richiesto: NO

## Funzionalità del titolo <CustomTag type="premium" />

Su Minecraft 1.20.4 e versioni successive il titolo è un text display del gioco: non serve alcun plugin di ologrammi. Per usare invece [DecentHolograms](https://www.spigotmc.org/resources/96927/), [HolographicDisplays](https://dev.bukkit.org/projects/holographic-displays) o [CMI](https://www.spigotmc.org/resources/3742/), imposta `hologramsPlugin` nella [config di SCore](/tools-for-all-plugins-score/score/general-config.md). Sulle versioni precedenti è necessario uno di questi tre plugin.

### ACTIVE TITLE 

* Info: Se l'ologramma del titolo sarà attivo oppure no
* Esempio:

```yaml
activeTitle: false
```

* Richiesto: NO

### TITLE NAME 

* Info: Il testo mostrato dall'ologramma
* Esempio: 

```yaml
title: '&7&oDefault title'
```

* (Con HolographicDisplay) Puoi mostrare un item nel titolo con il tipo ITEM::MATERIAL

```yaml
title: 
- '&7&oDefault title'
- 'ITEM::DIAMOND'
```

* Richiesto: NO

### TITLE ADJUSTMENT 

* Info: Quanto in alto o in basso viene regolata l'altezza dell'ologramma del titolo
* Esempio:

```yaml
titleAdjustment: 0.5
```

* Richiesto: NO
  * Info extra: Numero positivo verso l'alto, numero negativo verso il basso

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

## Impostazioni di utilizzo personalizzate

#### USAGE

* Info: Il valore che indica quante volte puoi usarlo. Usato soprattutto per la funzione di modifica dell'utilizzo degli attivatori.
* Esempio: 

```yaml
usage: 0
```

Per un blocco a uso infinito:

```yaml
usage: -1
```

* Richiesto: NO (Default: 0)

:::info
usage: 0 equivale a usage:1, ma non mostrerà il testo «Remaining use:...» nella lore.
:::

## Funzionalità dei contenitori

:::info
I filtri degli item supportano correttamente il tag `{CUSTOMODELDATA:X}`, quindi puoi creare una hopper che prende solo un item con una texture specifica
:::

### whitelistMaterials

* Qui puoi aggiungere un elenco di materiali che possono essere inseriti nel tuo blocco

```
containerFeatures:
  whitelistMaterials:
  - DIRT
```

### blacklistMaterials

* Qui puoi aggiungere un elenco di materiali che non possono essere inseriti nel tuo blocco

```
containerFeatures:
  blacklistMaterials:
  - STONE
```

:::info
Nel caso degli HOPPER, whitelist e blacklist limitano gli item che la hopper può aspirare.
:::

### isLocked

* Se il contenitore è bloccato oppure no

### lockedName

* Se è bloccato, devi selezionare il nome della chiave

```
containerFeatures:
  isLocked: true
  lockedName: ThisIsMyKey
```

### inventoryTitle

* Il titolo dell'inventario del contenitore 

```
containerFeatures:
  inventoryTitle: INVENTORY TITLE
```

## Funzionalità della fornace <CustomTag type="premium" />

### furnaceSpeed

* Ti permette di personalizzare la velocità della tua fornace.
* Esempio:

```
furnaceFeatures:
  furnaceSpeed: 2.0
```

:::info
Default -> 1

2 volte la velocità predefinita -> 2

Metà della velocità predefinita -> 0.5
:::

### infiniteFuel

* Fa sì che il blocco non richieda combustibile per funzionare

```
furnaceFeatures:
  infiniteFuel: true
```

### infiniteVisualLit

* Fa sì che il blocco appaia acceso

```
furnaceFeatures:
  infiniteVisualLit: true
```

### fortuneMultiplier

* Moltiplicatore del risultato.

```
furnaceFeatures:
  fortuneMultiplier: 5
```

:::info
Può essere negativo per rimuovere item dall'inventario dei risultati.
:::

### fortuneChance

* Probabilità che si applichi la fortuna

```
furnaceFeatures:
  fortuneChance: 0.95
```

## Funzionalità direzionali

### forceBlockFaceOnPlace

* Forza il blocco a essere piazzato rivolto in una certa direzione
* Esempio:

```
directionalFeatures:
  forceBlockFaceOnPlace: true
```

### blockFaceOnPlace

* Imposta la faccia del blocco quando viene piazzato
* Esempio:

```
directionalFeatures:
  forceBlockFaceOnPlace: true
  blockFaceOnPlace: NORTH
```

:::info
`blockFaceOnPlace` viene applicato solo quando `forceBlockFaceOnPlace` è `true`. Senza di esso, il blocco mantiene la direzione con cui è stato piazzato. Queste opzioni ruotano solo i blocchi direzionali (i blocchi con un `facing`).

Anche il comando [/eb place](/executableblocks/commands-and-permissions#place-an-eb-at-a-specific-position) può accettare una direzione, che ha la precedenza su queste opzioni.
:::

## Funzionalità dell'alveare <CustomTag type="version" version="1.15" /> {#beehive-features}

Pre-riempie un alveare o un nido d'api quando viene piazzato. Solo per gli ExecutableBlocks il cui materiale è `BEEHIVE` o `BEE_NEST` (creati con `BASIC_CREATION` o `IMPORT_FROM_EXECUTABLE_ITEMS`): le opzioni non fanno nulla sugli altri blocchi. Nell'editor in gioco, il pulsante compare solo per questi due materiali.

Entrambe le opzioni sono facoltative: quando nessuna delle due è impostata, il blocco non viene modificato e nulla viene scritto nella config.

### honeyLevel

* Info: Livello di miele del blocco piazzato, da `0` (vuoto) a `5` (pieno, il miele può essere raccolto). Se non è impostato: il livello di miele non viene modificato.

### bees

* Info: Numero di api inserite nel blocco piazzato. Se non è impostato o è `0`: nessuna ape. Un alveare ne contiene 3 per impostazione predefinita, le api in più non vengono aggiunte.

* Esempio:

```yaml
material: BEE_NEST
beehiveFeatures:
  honeyLevel: 5
  bees: 2
```

:::tip
Con un [attivatore LOOP e `loopTimerPerBlock: true`](/executableblocks/configurations/activator-configuration/list-of-the-activators#loop-), un nido d'api raccolto può essere piazzato di nuovo (e quindi riempito di nuovo) dopo un tempo fisso da quando è stato piazzato.
:::

## Funzionalità del distillatore <CustomTag type="premium" />

### brewingStandSpeed

* Ti permette di personalizzare la velocità del tuo brewingStand
* Esempio:

```
brewingStandFeatures:
  brewingStandSpeed: 1.0
```

:::info
Default -> 1

2 volte la velocità predefinita -> 2

Metà della velocità predefinita -> 0.5
:::

## Funzionalità della hopper <CustomTag type="premium" />

### amountItemsTransferred

* Ti permette di personalizzare la quantità di item trasferiti a ogni trasferimento della hopper.
* Si applica sia quando la hopper spinge gli item nel contenitore verso cui è rivolta, sia (dalla 26.11) quando preleva gli item dal contenitore sopra di essa.
* Esempio:

```yaml
hopperFeatures:
  amountItemsTransferred: 5
```

## Funzionalità del display

### Material

* Materiale dell'item che verrà mostrato
* Esempio:

```
DisplayFeatures:
  material: PAPER
```

### Custom model data

* Custom model data del materiale che verrà mostrato
* Esempio:

```
DisplayFeatures:
  customModelData: 3
```

### Scale

* Scala del display
* Esempio:

```
DisplayFeatures:
  scale: 1
```

### aligned

* Se vuoi che il display sia allineato
* Esempio:

```
DisplayFeatures:
```
aligned: false

### customPitch

* Seleziona il pitch personalizzato
* Esempio:

```
DisplayFeatures:
  customPitch: 1
```

### customY

* Seleziona la Y personalizzata
* Esempio:

```
DisplayFeatures:
  customY: 1.0
```

### Glow

* Con bagliore oppure no
* Esempio:

```
DisplayFeatures:
  glow: false
```

### Funzionalità della zona di interazione

* Larghezza del display
* Altezza del display
* Collidibile oppure no
* Esempio:

```
DisplayFeatures:
  InteractionZoneFeatures:
    width: 1.0
    height: 1.0
    isCollidable: false
```

### Click to break

* Numero di click necessari per rompere la creazione display
* Esempio:

```
DisplayFeatures:
  clickToBreak: 3
```

## Chiseled Bookshelf

### occupiedSlots

* Imposta quali slot (indice 0-5) conterranno un libro

```
chiseledBookshelfFeatures:
  occupiedSlots:
  - '2'
  - '5'
```

## Annulla

### cancelLiquidDestroy

* Info: Annulla la distruzione di semi e teste di giocatore da parte di acqua/lava
* Esempio: 

```
cancelLiquidDestroy: true
```
