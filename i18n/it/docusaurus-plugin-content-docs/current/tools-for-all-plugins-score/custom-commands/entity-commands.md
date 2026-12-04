---
description: >-
  Scopri tutti i comandi per le entità di ExecutableItems: KILL, HEAL, SET_AI,
  CHANGE_TO, teletrasporto e drop di item, con impostazioni ed esempi.
source_hash: 20cc92d7a18a26a5
translated_at: '2026-12-04T21:35:29.603Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
import LinkPreview from '@site/src/components/LinkPreview';

# Comandi entità

:::tip
Compatibilità "multi-world" per i comandi vanilla.

`execute in <<NAME_OF_YOUR_WORLD>> run ...`

Esempio: vuoi evocare uno Zombie nel mondo SsomarWorld:

`execute in <<SsomarWorld>> run summon zombie 100 50 100`

Esempio con un placeholder`:`

`execute in <<%entity_world%>> run summon zombie 100 50 100`
:::

:::info
I comandi per le entità supportano gli NPC di Citizens
:::

## Comandi misti

Oltre al seguente elenco di comandi puoi usare anche:

<LinkPreview
  url="docs/tools-for-all-plugins-score/custom-commands/mixed-commands-player-and-entity"
  title="Mixed commands (Compatible with Player and Entity)"
/>

Questi comandi possono essere usati nei comandi relativi al giocatore O nei comandi relativi all'entità.

## Comandi personalizzati

_In ordine alfabetico_

### ANGRY\_AT

* Info: Imposta come bersaglio dell'entità uno specifico UUID
* Impostazione del comando:
  * `{entityUUID}`: L'UUID dell'entità bersaglio
* Esempio:

```
- ANGRY_AT entityUUID:%player_uuid%
# To reset the angry set null
- ANGRY_AT entityUUID:null
```

### AWARENESS

* Info: Imposta se questo mob è consapevole di ciò che lo circonda. I mob non consapevoli si muovono comunque se vengono spinti, attaccati, ecc., ma non si muovono né eseguono azioni di propria iniziativa. Nei mob non consapevoli possono essere disattivati anche altri comportamenti non specificati, come l'annegamento.

:::info
funziona solo dalla 1.16.5 in poi
:::

* Impostazione del comando:
  * `{value}`: true o false
* Esempio:

```
- AWARENESS value:true
```

### CHANGE\_INTO\_ITEM

* Info: Sostituisce un item lasciato cadere (un'entità item a terra o in aria) con un item vanilla o un ExecutableItem. L'entità rimane la stessa, cambia solo l'item che trasporta.
* Pensato per l'attivatore `PLAYER_FISH_FISH` di ExecutableItems: lì, l'entità presa di mira da `entityCommands` è l'item pescato. Viene cambiato prima di essere recuperato con la canna, quindi il giocatore mantiene la normale animazione di pesca e riceve il tuo item al posto del pesce. Non servono né `/ei give`, né `DELAYTICK`, né `data merge`.
  * In ExecutableEvents (ogni canna da pesca del server), scrivilo nel `targetEntityCommands` di `PLAYER_FISH_FISH`.
* Impostazioni del comando:
  * `item`: Un materiale (`DIAMOND`) o l'id di un ExecutableItem (`my_custom_fish`).
  * `amount`: (Opzionale) La quantità del nuovo item. Predefinito: 1
* Esempio:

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
* Se un ExecutableItem e un materiale hanno lo stesso nome, viene usato l'ExecutableItem. Scrivi `EI:my_id` per accettare solo un ExecutableItem.
* L'ExecutableItem viene creato per il giocatore che ha attivato l'attivatore (proprietario, placeholder dell'item).
* Il comando non fa nulla se l'entità bersaglio non è un item lasciato cadere (un mob, un giocatore...) e stampa un messaggio nella console se `item` non è né un materiale né un ExecutableItem caricato.
* Esempio completo con una loot table casuale: [Custom fishing loot](/executableitems/questions-or-guides/methods-or-template/custom-fishing-loot)
:::

### CHANGE\_TO

* Info: Sostituisce il mob con un'entità di un altro tipo. Mantiene la velocità attuale dell'entità corrente.
  * Puoi specificare un [EntityType](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/entity/EntityType.html)
  * Oppure una definizione di entità, ad esempio: `{HasVisualFire:1b,id:"minecraft:bee"}` (1.21.+)
  * Oppure un ID di MythicMob
* Impostazione del comando:
  * `{entity}`: La specifica dell'entità
* Esempio:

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

* Info: Fa cadere un ExecutableItem nella posizione dell'entità
* Impostazioni del comando:
  * `{id}`: L'id dell'item dell'ExecutableItem
  * `{quantity}`: La quantità di ExecutableItem che verrà lasciata cadere
  * `[owner]`: (Opzionale) Il proprietario dell'item lasciato cadere (IGN o UUID del giocatore)
  * `[itemdata]`: (Opzionale) Impostazioni dei dati dell'item, che contengono:
    * `Usage`: Imposta il valore di utilizzo
    * `Variables`: Imposta le variabili personalizzate (formato: `{key:value}`)
    * `Durability`: Imposta il valore di durabilità
* Esempio:

```
- DROPEXECUTABLEITEM ElytraTrail 1
- DROPEXECUTABLEITEM id:ElytraTrail amount:1 owner:Special70 itemdata:Usage:50,Variables:{level:5}
```

### DROPEXECUTABLEBLOCK

* Info: Fa cadere un ExecutableBlock nella posizione dell'entità
* Impostazioni del comando:
  * `{id}`: L'id dell'item dell'ExecutableBlock
  * `{quantity}`: La quantità di ExecutableBlock che verrà lasciata cadere
* Esempio:

```
- DROPEXECUTABLEBLOCK House 1
```

### DROPITEM

* Info: Fa cadere un item nella posizione dell'entità
* Impostazioni del comando:
  * `{material}`: Il tipo di item. [Riferimento](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/Material.html) **(DEVE ESSERE TUTTO IN MAIUSCOLO)**
  * `{quantity}`: La quantità di item che verrà lasciata cadere
* Esempio:

```
- DROPITEM DIAMOND 1
```

### HEAL

* Info: Cura l'entità di una quantità specifica; se non viene specificata, cura completamente l'entità.
* Impostazione del comando:
  * `{amount}`: La quantità di cura
* Esempio:

```
# Full heal
- HEAL
# Amount specific heal
- HEAL amount:5
# Remove heal
- HEAL amount:-5
```

### KILL

* Info: Uccide il mob senza l'animazione di morte
* Nessuna impostazione del comando
* Esempio:

```
- KILL
```

### PLAYER\_RIDE\_ON\_ENTITY

* Info: Fa cavalcare al giocatore l'entità presa di mira.
* Impostazioni del comando:
  * `{control}`: true/false, indica se puoi controllare manualmente l'entità oppure no
  * `{speed}`: quanto velocemente può andare l'entità mentre la cavalchi
* Esempio:

```yaml
- PLAYER_RIDE_ON_ENTITY control:true speed:1.0
```

### SET\_AI

* Info: Imposta lo stato dell'IA dell'entità
* Impostazioni del comando:
  * `{value}`: true per attivare l'IA dell'entità e false per disattivarla.
* Esempio:

```
- SET_AI value:false
```

### SET\_ADULT

* Info: Imposta l'entità nel suo stato "adulto"
* Nessuna impostazione del comando
* Esempio:

```
- SET_ADULT
```

* Situazione di esempio:
  * Se questo comando viene eseguito su un pulcino, questo si trasformerà nella sua forma adulta.

### SET\_BABY

* Info: Imposta l'entità nel suo stato "cucciolo"
* Nessuna impostazione del comando
* Esempio:

```
- SET_BABY
```

* Situazione di esempio:
  * Se questo comando viene eseguito su una gallina adulta, questa si trasformerà nella sua forma da pulcino.

### SET\_ENTITY\_NAME

* Info: Imposta forzatamente il nome dell'entità
* Impostazione del comando:
  * `{name}`: il nuovo nome dell'entità
* Esempio:

```
- SET_ENTITY_NAME name:&6Final &cBoss
```

### SHEAR

* Info: Tosa l'entità
* Nessuna impostazione del comando
* Esempio:

```
- SHEAR
```

### TELEPORT\_ENTITY\_TO\_PLAYER

* Info: Teletrasporta l'entità dall'utilizzatore dell'item
* Nessuna impostazione del comando
* Esempio:

```
- TELEPORT_ENTITY_TO_PLAYER
```

### TELEPORT\_PLAYER\_TO\_ENTITY

* Info: Teletrasporta l'utilizzatore dell'item dall'entità
* Nessuna impostazione del comando
* Esempio:

```
- TELEPORT_PLAYER_TO_ENTITY
```

### TELEPORT\_POSITION

* Info: Teletrasporta l'entità in una posizione specifica
* Impostazioni del comando:
  * `{x}`: Coordinata X
  * `{y}`: Coordinata Y
  * `{z}`: Coordinata Z
* Esempio:

```
- TELEPORT_POSITION x:%target_x% y:%target_y% z:%target_z%
```
