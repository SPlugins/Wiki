---
description: >-
  Lista de comandos de entidad de ExecutableItems: ANGRY_AT, CHANGE_TO, HEAL,
  KILL, SET_AI, TELEPORT_POSITION y más, con su configuración y ejemplos.
source_hash: 20cc92d7a18a26a5
translated_at: '2026-12-04T21:17:26.796Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
import LinkPreview from '@site/src/components/LinkPreview';

# Comandos de entidad

:::tip
Compatibilidad "multi-world" para los comandos vanilla.

`execute in <<NAME_OF_YOUR_WORLD>> run ...`

Ejemplo: quieres invocar un Zombie en el mundo SsomarWorld:

`execute in <<SsomarWorld>> run summon zombie 100 50 100`

Ejemplo con un placeholder`:`

`execute in <<%entity_world%>> run summon zombie 100 50 100`
:::

:::info
Los comandos de entidad son compatibles con los NPC de Citizens
:::

## Comandos mixtos

Además de la siguiente lista de comandos, también puedes usar:

<LinkPreview
  url="docs/tools-for-all-plugins-score/custom-commands/mixed-commands-player-and-entity"
  title="Mixed commands (Compatible with Player and Entity)"
/>

Estos comandos se pueden usar en los comandos relacionados con el jugador O en los comandos relacionados con la entidad.

## Comandos personalizados

_Ordenados por orden alfabético_

### ANGRY\_AT

* Info: Establece el objetivo de la entidad en un UUID específico
* Configuración del comando:
  * `{entityUUID}`: El UUID de la entidad objetivo
* Ejemplo:

```
- ANGRY_AT entityUUID:%player_uuid%
# To reset the angry set null
- ANGRY_AT entityUUID:null
```

### AWARENESS

* Info: Establece si este mob es consciente de su entorno. Los mobs no conscientes seguirán moviéndose si los empujan, los atacan, etc., pero no se moverán ni realizarán ninguna acción por sí mismos. Los mobs no conscientes también pueden tener desactivados otros comportamientos no especificados, como ahogarse.

:::info
solo funciona en 1.16.5+
:::

* Configuración del comando:
  * `{value}`: true o false
* Ejemplo:

```
- AWARENESS value:true
```

### CHANGE\_INTO\_ITEM

* Info: Reemplaza un ítem soltado (una entidad de ítem en el suelo o en el aire) por un ítem vanilla o un ExecutableItem. La entidad sigue siendo la misma, solo cambia el ítem que lleva.
* Hecho para el activador `PLAYER_FISH_FISH` de ExecutableItems: ahí, la entidad objetivo de `entityCommands` es el ítem pescado. Se cambia antes de recogerlo con la caña, así que el jugador conserva la animación de pesca normal y recibe tu ítem en lugar del pez. No necesitas `/ei give`, `DELAYTICK` ni `data merge`.
  * En ExecutableEvents (todas las cañas de pescar del servidor), escríbelo en el `targetEntityCommands` de `PLAYER_FISH_FISH`.
* Configuraciones del comando:
  * `item`: Un material (`DIAMOND`) o el id de un ExecutableItem (`my_custom_fish`).
  * `amount`: (Opcional) La cantidad del nuevo ítem. Por defecto: 1
* Ejemplo:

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
* Si un ExecutableItem y un material tienen el mismo nombre, se usa el ExecutableItem. Escribe `EI:my_id` para aceptar solo un ExecutableItem.
* El ExecutableItem se construye para el jugador que activó el activador (propietario, placeholders del ítem).
* El comando no hace nada si la entidad objetivo no es un ítem soltado (un mob, un jugador...), y muestra un mensaje en la consola si `item` no es ni un material ni un ExecutableItem cargado.
* Ejemplo completo con una tabla de botín aleatoria: [Botín de pesca personalizado](/executableitems/questions-or-guides/methods-or-template/custom-fishing-loot)
:::

### CHANGE\_TO

* Info: Reemplaza el mob por una entidad de otro tipo. Conservará la velocidad actual de la entidad actual.
  * Puedes especificar un [EntityType](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/entity/EntityType.html)
  * O un ejemplo de definición de entidad: `{HasVisualFire:1b,id:"minecraft:bee"}` (1.21.+)
  * O un ID de MythicMob
* Configuración del comando:
  * `{entity}`: La especificación de la entidad
* Ejemplo:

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

* Info: Suelta un ExecutableItem en la ubicación de la entidad
* Configuraciones del comando:
  * `{id}`: ID del ítem del ExecutableItem
  * `{quantity}`: La cantidad del ExecutableItem que se soltará
  * `[owner]`: (Opcional) El propietario del ítem soltado (nombre del jugador o UUID)
  * `[itemdata]`: (Opcional) Configuración de los datos del ítem, que contiene:
    * `Usage`: Establece el valor de uso
    * `Variables`: Establece variables personalizadas (formato: `{key:value}`)
    * `Durability`: Establece el valor de durabilidad
* Ejemplo:

```
- DROPEXECUTABLEITEM ElytraTrail 1
- DROPEXECUTABLEITEM id:ElytraTrail amount:1 owner:Special70 itemdata:Usage:50,Variables:{level:5}
```

### DROPEXECUTABLEBLOCK

* Info: Suelta un ExecutableBlock en la ubicación de la entidad
* Configuraciones del comando:
  * `{id}`: ID del ítem del ExecutableBlock
  * `{quantity}`: La cantidad del ExecutableBlock que se soltará
* Ejemplo:

```
- DROPEXECUTABLEBLOCK House 1
```

### DROPITEM

* Info: Suelta un ítem en la ubicación de la entidad
* Configuraciones del comando:
  * `{material}`: El tipo de ítem. [Referencia](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/Material.html) **(DEBE ESTAR TODO EN MAYÚSCULAS)**
  * `{quantity}`: La cantidad del ítem que se soltará
* Ejemplo:

```
- DROPITEM DIAMOND 1
```

### HEAL

* Info: Cura a la entidad con una cantidad específica; si no se especifica, la curará por completo.
* Configuración del comando:
  * `{amount}`: La cantidad de curación
* Ejemplo:

```
# Full heal
- HEAL
# Amount specific heal
- HEAL amount:5
# Remove heal
- HEAL amount:-5
```

### KILL

* Info: Mata al mob sin la animación de muerte
* Sin configuración del comando
* Ejemplo:

```
- KILL
```

### PLAYER\_RIDE\_ON\_ENTITY

* Info: Hace que el jugador monte la entidad objetivo.
* Configuraciones del comando:
  * `{control}`: true/false, si puedes controlar manualmente la entidad o no
  * `{speed}`: la velocidad a la que puede ir la entidad mientras la montas
* Ejemplo:

```yaml
- PLAYER_RIDE_ON_ENTITY control:true speed:1.0
```

### SET\_AI

* Info: Establece el estado de la IA de la entidad
* Configuraciones del comando:
  * `{value}`: true para activar la IA de la entidad y false para desactivarla.
* Ejemplo:

```
- SET_AI value:false
```

### SET\_ADULT

* Info: Establece la entidad en su estado "adulto"
* Sin configuración del comando
* Ejemplo:

```
- SET_ADULT
```

* Situación de ejemplo:
  * Si este comando se ejecuta sobre una gallina bebé, se convertirá en su forma adulta.

### SET\_BABY

* Info: Establece la entidad en su estado "bebé"
* Sin configuración del comando
* Ejemplo:

```
- SET_BABY
```

* Situación de ejemplo:
  * Si este comando se ejecuta sobre una gallina adulta, se convertirá en su forma bebé.

### SET\_ENTITY\_NAME

* Info: Establece a la fuerza el nombre de la entidad
* Configuración del comando:
  * `{name}`: el nuevo nombre de la entidad
* Ejemplo:

```
- SET_ENTITY_NAME name:&6Final &cBoss
```

### SHEAR

* Info: Esquila la entidad
* Sin configuración del comando
* Ejemplo:

```
- SHEAR
```

### TELEPORT\_ENTITY\_TO\_PLAYER

* Info: Teletransporta la entidad al usuario del ítem
* Sin configuración del comando
* Ejemplo:

```
- TELEPORT_ENTITY_TO_PLAYER
```

### TELEPORT\_PLAYER\_TO\_ENTITY

* Info: Teletransporta al usuario del ítem a la entidad
* Sin configuración del comando
* Ejemplo:

```
- TELEPORT_PLAYER_TO_ENTITY
```

### TELEPORT\_POSITION

* Info: Teletransporta la entidad a una ubicación específica
* Configuraciones del comando:
  * `{x}`: Coordenada X
  * `{y}`: Coordenada Y
  * `{z}`: Coordenada Z
* Ejemplo:

```
- TELEPORT_POSITION x:%target_x% y:%target_y% z:%target_z%
```
