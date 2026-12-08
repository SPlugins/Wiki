---
description: >-
  Lista de comandos de bloque personalizados de ExecutableBlocks y SCore:
  AROUND, MINEINCUBE, VEIN_BREAKER, FARMINCUBE y más, con ajustes y ejemplos.
source_hash: 40b874a98f7a89ac
translated_at: '2026-12-04T21:16:32.168Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
import LinkPreview from '@site/src/components/LinkPreview';

# Comandos de bloque

:::tip
Compatibilidad "multi-world" para los comandos vanilla.

`execute in <<NAME_OF_YOUR_WORLD>> run ...`

Ejemplo: quieres invocar un Zombie en el mundo SsomarWorld:

`execute in <<SsomarWorld>> run summon zombie 100 50 100`

Ejemplo con un placeholder:

`execute in <<%block_world%>> run summon zombie 100 50 100`
:::

:::info
`In AROUND and MOB_AROUND commands, the true/false argument are not to be included in the command as they serve no purpose.`
:::

:::info
Activa **HIDE USAGE** cuando uses un número grande en **MINEINCUBE**, ya que puede reducir el lag que suele aparecer mucho cuando usas `MINEINCUBE 8`, por ejemplo
:::

## Comandos personalizados

_Ordenados alfabéticamente_

### &lt;+&gt; (Around Command Connector)

* Info: Te permite añadir más comandos en una sola línea de comando. Solo funcionará bien con `AROUND` y `MOB_AROUND`.
* Ejemplo: 

```text
- AROUND 10 execute at %around_target% run summon lightning_bolt ~ ~ ~ <+> SENDMESSAGE &You got smited!
```

```text
- MOB_AROUND 7 STUN_ENABLE <+> DELAY 5 <+> STUN_DISABLE
```

### AROUND

* Info: Selecciona jugadores en un radio específico y hace que ejecuten comandos
* Ajustes del comando
    * `{distance}`: Hasta qué distancia, en radio, el comando seleccionará jugadores
    * `{affectThePlayerThatActivesTheActivator}`: true/false (por defecto true). Si es true, el jugador que activó el activador también se ve afectado.
      * Situación de ejemplo: cuando ejecutas el activador de un ExecutableItem y ese activador admite comandos de bloque,
      con `affectThePlayerThatActivesTheActivator:false` ignora a la persona que activó el activador. Con `true` (el valor por defecto), te afecta a ti también.
    * `{throughBlocks}`: afectará o no a los mobs que están detrás de bloques
    * `{limit}`: La cantidad de objetivos que pueden verse afectados
    * `{sort}`: Útil para la opción limit.
    * NEAREST : Selecciona las entidades más cercanas al origen.
    * RANDOM : Selecciona aleatoriamente cualquier entidad dentro del alcance del comando.
    * `{regionCheck}`: true/false. Si es true, el comando AROUND comprobará si el objetivo está en zona salvaje o en el claim del lanzador (contexto del plugin GriefPrevention) (se actualizará pronto para comprobarlo con otros plugins de claims)
    * `{command}`: El comando que ejecutarán los jugadores seleccionados
* Ejemplo:

```
- AROUND 20 execute at %around_target% run summon lightning_bolt
```

* Esto invoca un rayo sobre los jugadores en un radio de 20 bloques alrededor del bloque en el que se hizo clic.

:::info
**Número de objetivos:** `%around_target_count%` da el número de jugadores seleccionados por el comando. Es el mismo para todos los objetivos y cuenta los objetivos que se mantienen después de `distance`, `affectThePlayerThatActivesTheActivator`, `throughBlocks`, `regionCheck` y `limit`. Los `CONDITIONS(...)` comprobados en cada objetivo no se tienen en cuenta. Acepta la forma abreviada `+N` / `-N`: `%around_target_count%-1`.

Ejemplo: `AROUND 10 SEND_MESSAGE &e%around_target_count% players are around the block`
:::

#### Puedes añadir condiciones al comando AROUND

* La condición tiene este aspecto: AROUND \<distance> CONDITIONS(\<conditions>) \<command>
* Las condiciones funcionan con placeholders, pero deben escribirse como %::\_::% en lugar de %\_%
  * Por ejemplo, %::player\_health::%
* Para añadir MÁS de 1 condición, usa "&&" entre las condiciones
* Ejemplo:

```
- AROUND 10 CONDITIONS(%::player_health::%>10&&%::player_name::%=2Ssomar) SENDMESSAGE &eclick
```

:::info
Ten en cuenta que la parte CONDITIONS() procesa los placeholders que contiene con el jugador seleccionado por el comando AROUND. Así que lo que ocurrió realmente en los placeholders de arriba es que se comprueba si la vida del objetivo es mayor que 10 y si el jugador seleccionado por el comando AROUND se llama "2Ssomar"
:::

### APPLY\_BONEMEAL

* Info: Aplica el mismo efecto que ocurre cuando un jugador usa polvo de hueso sobre un bloque (cultivo)
* Sin ajustes de comando
* Ejemplo:

```yaml
- APPLY_BONEMEAL
```

### BREAK

* Info: Rompe el bloque objetivo
* Sin ajustes de comando
* Ejemplo:

```
 - BREAK
```

### CONTENT\_ADD

* Info: Añade un ítem a un contenedor
* Ajustes del comando
  * \{Item\}: Ítem que se añadirá
  * \[Amount]: Cantidad que se añadirá (por defecto 1)
* Ejemplo:

```
- CONTENT_ADD STONE 1
- CONTENT_ADD EI:Myitem 1
- CONTENT_ADD EI:test{Usage:1,Variables:{var1:"My text",var2:2}} 1
```

### CONTENT\_CLEAR

* Info: Vacía un contenedor
* Sin ajustes de comando
* Ejemplo:

```
- CONTENT_CLEAR
```

### CONTENT\_REMOVE

* Info: Elimina un ítem de un contenedor
* Ajustes del comando
  * \{Item\}: Ítem que se eliminará
  * \[Amount]: Cantidad que se eliminará (por defecto 1)
* Ejemplo:

```
- CONTENT_REMOVE STONE 1
```

:::info
No eliminará ExecutableItems si el material coincide. La única forma sería especificándolo con EXECUTABLEITEMS:`{id}`
:::

### CONSOLEMESSAGE

* Info: Envía un mensaje a la consola
* Ajuste del comando
  * `{text}`: Texto que se enviará a la consola
* Ejemplo:

```yaml
- CONSOLEMESSAGE This is a debug message
```

### CHANGE\_BLOCK\_TYPE

* Info: Cambia el tipo de bloque del bloque seleccionado por el activador
* Ajuste del comando
* Ejemplo:

```
- CHANGE_BLOCK_TYPE STONE
```

:::info
Funciona con ItemsAdder
:::

```
- CHANGE_BLOCK_TYPE ITEMSADDER:MyIA
```

### CROPS\_GROWTH\_BOOST

* Info: Acelera el crecimiento de los cultivos alrededor del bloque
* Comando: CROPS\_GROWTH\_BOOST \{radius\} \{delay between two growths in ticks\} \{total duration in ticks\} \{chance 0-100\}
* Ejemplo:

```yaml
- CROPS_GROWTH_BOOST 5 10 100 50
```

### DROPEXECUTABLEITEM

* Info: Suelta un Executable Item en la ubicación del bloque
* Ajustes del comando
  * `{id}`: ID del ítem del ExecutableItem
  * `{quantity}`: La cantidad del ítem ejecutable que se soltará
  * `[owner]`: (Opcional) El propietario del ítem soltado (IGN o UUID del jugador)
  * `[itemdata]`: (Opcional) Ajustes de datos del ítem que contienen:
    * `Usage`: Establece el valor de uso
    * `Variables`: Establece variables personalizadas (formato: `{key:value}`)
    * `Durability`: Establece el valor de durabilidad
* Ejemplo:

```
- DROPEXECUTABLEITEM epicsnowball 1
- DROPEXECUTABLEITEM id:epicsnowball amount:1 owner:Special70 itemdata:Usage:50,Variables:{level:5}
```

### DROPEXECUTABLEBLOCK

* Info: Suelta un Executable Block en la ubicación del bloque
* Ajustes del comando
  * `{id}`: ID del ítem del ExecutableBlock
  * `{quantity}`: La cantidad del bloque ejecutable que se soltará
* Ejemplo:

```
- DROPEXECUTABLEBLOCK House 1
```

### DRAIN IN CUBE

* Info: drena en un cubo de radio "r" las fuentes de lava y/o agua
* Ajustes del comando
  * `{radius}`: El radio en bloques (9 es el límite). Puedes saltarte el límite añadiendo un * antes de tu radio (bajo tu propio riesgo).
  * `{drainType}`: LAVA o WATER (no hace falta si quieres ambos)
  * `[waterlogged]`: (Opcional) (por defecto = false) Si es true y se drena el agua (`WATER` o sin `{drainType}`), también seca los bloques con agua (waterlogged) del cubo (losas, escaleras, vallas...) y elimina los bloques `KELP`, `KELP_PLANT`, `SEAGRASS`, `TALL_SEAGRASS` y `BUBBLE_COLUMN` sin soltar nada, como hace una esponja. Solo para servidores 1.13+.
* Ejemplo:

```
DRAININCUBE 4 WATER
DRAININCUBE *12 WATER
DRAININCUBE 4 WATER waterlogged:true
```

:::info
Sin `waterlogged:true`, los bloques con agua (waterlogged) conservan su agua y esta puede volver a fluir hacia la zona drenada.
:::

### DROPITEM

* Info: Suelta un ítem en la ubicación del bloque
* Ajustes del comando
  * `{material}`: El tipo de ítem.
    
<LinkPreview
  url="https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/Material.html"
  title="Material"
/>
  
* `{quantity}`: La cantidad del ítem que se soltará
* Ejemplo:

```
- DROPITEM BEDROCK 1
```

### EXPLODE

* Información: Rompe el bloque que seleccionaste y genera TNT activado en esa ubicación
* Sin ajustes de comando
* Ejemplo:

```
- EXPLODE
```

### FARMINCUBE

* Información: Rompe todos los cultivos en un radio dado
* Ajustes del comando
  * `{radius}`: Radio del área de cultivos que quieres romper. **(EL LÍMITE ES 9)**
  * `{drop}`: (por defecto = true) Si el bloque suelta loot o no
  * `{onlyMaxAge}`: (por defecto = true) Solo romperá los cultivos con la edad máxima
  * `{replant}`: (por defecto = false) Si el cultivo se replantará o no
  * `{event}`: (por defecto = false, true con `runActivatorOnBlocks:true`) Si el cultivo generará o no el evento de rotura de bloque.
  * `[runActivatorOnBlocks]`: (Opcional) (por defecto = false) Solo para ExecutableItems. Si es true, los cultivos rotos por el comando también ejecutan el activador que lo lanzó, consulta [runActivatorOnBlocks](#runactivatoronblocks). Se puede escribir en cualquier parte del comando, y activa `{event}` salvo que `{event}` esté escrito como false.
* Ejemplo:

```
- FARMINCUBE 9 true true true false
- FARMINCUBE 4 true true true runActivatorOnBlocks:true
```

### FERTILIZEINCUBE

* Info: Fertiliza los cultivos cercanos 1 etapa de edad, es como aplicar polvo de hueso, pero hace crecer la planta el 100% de las veces.
* Ajuste del comando
  * `{radius}`: Radio del área de cultivos que quieres fertilizar **(EL LÍMITE ES 9)**
* Ejemplo:

```
- FERTILIZEINCUBE 9
```

### INLINE\_MINEINCUBE

* Info: Destruye bloques en un radio con forma de rectángulo. Cada bloque roto por este comando cuenta como un evento de rotura de bloque de jugador.
* Ajustes del comando
  * `{radius}`: Radio de lo grande que será el cubo
  * `{depth}`: Cuánta profundidad tendrá el rectángulo.
  * `{drop}`: Si el bloque suelta loot o no
  * `{createBBEvent}`: si el plugin generará un blockBreakEvent por cada bloque roto por el MINEINCUBE (por defecto true)
  * `[direction]`: (Opcional) (por defecto = la dirección del jugador) Si quieres forzar una dirección. 
    * Opciones:
      * `north/n/-z` : Norte
      * `south/s/+z` : Sur
      * `east/e/+x` : Este
      * `west/w/-x` : Oeste
      * `up` : Arriba
      * `down` : Abajo
      * `auto` : Usa la lógica de %player_direction_xz% de la Player Expansion de PlaceholderAPI para decidir las direcciones `N/W/S/E`. Para la lógica de Arriba/Abajo, dirección `UP` si el pitch es `<=` -45; dirección `DOWN` si el pitch es `>=` 45. 
  * `[smelt]`: (Opcional) (por defecto = false) Usa la lógica del comando SMELT. Si el bloque se puede fundir, suelta la versión fundida en su lugar. De lo contrario, soltará correctamente el bloque roto.
* Ejemplo:

```
- INLINE_MINEINCUBE 1 4 true true
- INLINE_MINEINCUIBE radius:2 depth:4 drop:true createBBEvent:true direction:auto smelt:true
```

:::info
Admite %player\_direction\_xz% de PlaceholderAPI - Player expansion\
Ejemplo: INLINE\_MINEINCUBE 1 1 true true %player\_direction\_xz%
:::

### LAUNCH

* Info: Hace que el bloque objetivo dispare proyectiles
* Ajustes del comando
  * `{projectile}`: el tipo de proyectil
  * `{speed}`: la velocidad del proyectil
  * `{despawnDelay}`: el retraso de despawn en segundos (por defecto 10)
* Ejemplo:

```
- LAUNCH ARROW 2 5
```

:::info
El bloque debe ser direccional para que LAUNCH lance el proyectil correctamente.

Ejemplo: AmethystCluster, Barrel, Bed, Beehive, Bell, BigDripleaf, CalibratedSculkSensor, Campfire, Chest, ChiseledBookshelf, Cocoa, CommandBlock, Comparator, CoralWallFan, DecoratedPot, Dispenser, Door, Dripleaf, EnderChest, EndPortalFrame, Furnace, Gate, Grindstone, Hopper, Ladder, Lectern, LightningRod, Observer, PinkPetals, Piston, PistonHead, RedstoneWallTorch, Repeater, SmallDripleaf, Stairs, Switch, TechnicalPiston, TrapDoor, TripwireHook, Vault, WallHangingSign, WallSign, WallSkull
:::

### MINEINCUBE

* Info: Destruye bloques en un radio con forma de cuboide. Cada bloque roto por este comando cuenta como un evento de rotura de bloque de jugador.
* Ajustes del comando
  * `{radius}`: Radio del cubo de bloques que quieres romper **(EL LÍMITE ES 9)**
  * `{droploot}`: Si el bloque suelta loot o no
  * `{createEvent}`: si el plugin generará un blockBreakEvent por cada bloque roto por el MINEINCUBE (por defecto true)
  * `{offsetBreak}`: Si el área de bloques empieza a romperse desde el bloque roto, o desde el "centro" para que el área funcione realmente con el "radius" seleccionado. (por defecto false)
  * `[smelt]`: (Opcional) (por defecto = false) Usa la lógica del comando SMELT. Si el bloque se puede fundir, suelta la versión fundida en su lugar. De lo contrario, soltará correctamente el bloque roto.
  * `[runActivatorOnBlocks]`: (Opcional) (por defecto = false) Solo para ExecutableItems. Si es true, los bloques rotos por el comando también ejecutan el activador que lo lanzó, consulta [runActivatorOnBlocks](#runactivatoronblocks). Mantén `{createEvent}` en true.
* Ejemplo:

```
- MINEINCUBE 4 true false
- MINEINCUBE radius:3 droploot:true createEvent:true offsetBreak:false smelt:false
- MINEINCUBE radius:1 droploot:true createEvent:true runActivatorOnBlocks:true
```

### MINEINSPHERE

* Info: Destruye bloques en un radio con forma esférica. Cada bloque roto por este comando cuenta como un evento de rotura de bloque de jugador.
* Ajustes del comando
  * `{radius}`: Radio de la esfera
  * `{drop}`: Si el bloque suelta loot o no
  * `{create blockBreakEvent}`: si el plugin generará un blockBreakEvent por cada bloque roto por el comando
  * `[smelt]`: (Opcional) (por defecto = false) Usa la lógica del comando SMELT. Si el bloque se puede fundir, suelta la versión fundida en su lugar. De lo contrario, soltará correctamente el bloque roto.
* Ejemplo:

```
- MINEINSPHERE 4 true false
```

### MOB\_AROUND

* Info: Selecciona entidades en un radio específico y hace que ejecuten comandos
* Ajustes del comando
  * `{distance}`: Hasta qué distancia, en radio, el comando seleccionará entidades
  * `{displayMsgIfNoEntity}`: (true o false) Para avisar al usuario del ítem si no consiguió seleccionar ningún mob.
    * **Pon false para ocultar el mensaje**
  * `{throughBlocks}`: afectará o no a los mobs que están detrás de bloques
  * `{safeDistance}`: Si la distancia entre el objetivo y el lanzador es menor o igual que el valor de safeDistance, el objetivo no se verá afectado.
  * `{offsetYaw}`: La dirección yaw que quieres para tu offset (independiente del valor yaw del origen)
  * `{offsetPitch}`: La dirección pitch que quieres para tu offset (independiente del valor yaw del origen)
  * `{offsetDistance}`: Después de calcular offsetYaw y offsetPitch, usando el valor de este ajuste, moverá la posición/punto central del comando AROUND desde la ubicación xyz del origen.
  * `{limit}`: La cantidad de objetivos que pueden verse afectados
  * `{sort}`: Útil para la opción limit.
    * NEAREST : Selecciona las entidades más cercanas al origen.
    * RANDOM : Selecciona aleatoriamente cualquier entidad dentro del alcance del comando.
  * `{regionCheck}`: true/false. Si es true, el comando AROUND comprobará si el objetivo está en zona salvaje o en el claim del lanzador (contexto del plugin GriefPrevention) (se actualizará pronto para comprobarlo con otros plugins de claims)
  * `{nonliving}`: true/false. Si es true, seleccionará otras entidades como flechas y armor stands. Cualquier bug que ocurra al ejecutar comandos de entidad con este argumento activado probablemente se ignorará debido al scope creep.
  * Puedes poner en BLACKLIST o WHITELIST entidades añadiendo una de estas en cualquier lugar del comando:
    * BLACKLIST(ZOMBIE,ARMOR\_STAND)
    * WHITELIST(CHICKEN)
* Ejemplo:

```
- MOB_AROUND 3 false BURN 10
- MOB_AROUND 5 execute at %around_target_uuid% run summon lightning_bolt
- MOB_AROUND 5 BLACKLIST(ZOMBIE,ARMORSTAND) DAMAGE 20
- MOB_AROUND 5 effect give %around_target_uuid% poison 10 10
```

Para usar NBT de entidad en el campo WHITELIST/BLACKLIST, necesitas instalar el plugin NBT API

<LinkPreview
  url="https://www.spigotmc.org/resources/nbt-api.7939/"
  title="NBTAPI Plugin"
/>

Admite etiquetas NBT, así que puedes añadir, por ejemplo, algo como: `ZOMBIE{IsBaby:1}`

<LinkPreview
  url="https://minecraft.fandom.com/wiki/Tutorials/Command_NBT_tags#Entities"
  title="Entities tags"
/>

```
- MOB_AROUND 7 BLACKLIST(ZOMBIE{CustomName:"Test Test"},ZOMBIE{CustomName:"Miyamoto"}) false BURN 3
- MOB_AROUND 5 WHITELIST(ZOMBIE{IsBaby:1}) DAMAGE 20
- MOB_AROUND 9 WHITELIST(WOLF{Owner:"%player%"}) HEAL 5
- MOB_AROUND 9 WHITELIST(WOLF{Owner:%player_uuid%}) HEAL 5
```

### MOVE

* Info: Mueve todas las entidades que están sobre el bloque en la dirección del bloque (para entenderlo mejor, es como lo que hace una cinta transportadora)
* Sin ajustes de comando
* Ejemplo:

```
- MOVE
```

:::info
**Este comando solo funciona en bloques direccionales.**
:::

### MOB\_NEAREST

* Info: Selecciona el mob más cercano al jugador/objetivo.
* Ajustes del comando
    * `{max accepted distance}`:  Distancia máxima aceptada a la que puede estar la "entidad".
    * `{command(s)}`: El comando que se ejecutará
* Ejemplo:

Daña al jugador más cercano

```
- MOB_NEAREST 10 DAMAGE 5
```

### NEAREST

* Info: Selecciona al jugador más cercano al jugador/objetivo.
* Ajustes del comando
    * `{max accepted distance}`: Distancia máxima aceptada a la que puede estar el "objetivo".
    * `{command}`: El comando que se ejecutará
* Ejemplo:

Daña al jugador más cercano

```
- NEAREST 8 DAMAGE 5
```

### OPENDOOR

* Abre o cierra un bloque que se pueda abrir.
* Sin ajustes de comando
* Ejemplo:

```
- OPENDOOR
```

### OPMESSAGE

* Info: Envía un mensaje a los jugadores OP conectados y a la consola
* Ajuste del comando
  * `{text}`: Texto que se enviará
* Ejemplo:

```
- OPMESSAGE This is my debug message
```

### PARTICLE

* Info: Genera partículas en la ubicación del bloque
* Ajustes del comando
  * `{type}`: El tipo de partícula.

<LinkPreview
  url="https://hub.spigotmc.org/javadocs/spigot/org/bukkit/Particle.html"
  title="Particles"
/>

* `{quantity}`: La cantidad de partículas que se generarán
* `{offset}`: El radio del área donde pueden aparecer las partículas en la ubicación del bloque
* `{speed}`: Qué tan rápidas o grandes serán las partículas
* Ejemplo:

```
- PARTICLE COMPOSTER 10 0.1 0.5
```

### PLACELIQUID
* Info: Coloca líquido en una ubicación. Si hay un caldero en esa ubicación, lo llena. Si hay un bloque que admite agua (waterloggable), lo llena de agua. De lo contrario, no hace nada
* Ajustes del comando
  * `{type}`: Tipo de líquido (por defecto: WATER). Opciones: WATER/LAVA
* Ejemplo:

```
- PLACELIQUID type:WATER
- PLACELIQUID type:LAVA
```

### PLANT\_IN\_SQUARE

* Info: Planta en un cuadrado respecto al bloque seleccionado.
* Ajustes del comando
  * `{radius}`: Radio del cuadrado
  * `{takeFromInv}`: Por defecto true, toma las semillas del inventario del jugador; de lo contrario, genera las semillas
  * `{acceptEI}`: Por defecto false, acepta EI para las semillas
  * `{cropType}`: por defecto se aceptan todas las semillas (toma las semillas según su orden en el inventario)
    * FARMLAND - WHEAT, CARROTS, BEETROOTS, POTATOES, SWEET\_BERRY\_BUSH, MELON\_STEM, PUMPKIN\_STEM, TORCHFLOWER\_CROP
    * SOUL SAND - NETHER\_WART
    * JUNGLE WOOD/LOG - COCOA
  * `{isCube}`: Convierte el área de plantación de cuadrado a cubo. Útil para plantar cacao en área
* Ejemplo:

```
- PLANT_IN_SQUARE 3
```

### REMOVEBLOCK

* Info: Elimina el bloque, sin drops, simplemente lo elimina
* Sin ajustes de comando
* Ejemplo:

```
- REMOVEBLOCK
```

### SELL\_CONTENT

* Info: Vende todo el contenido de un cofre / horno / todos los bloques que tengan un inventario.
* Ajustes del comando
  * `{price_boost}`: Multiplicador float para los ítems vendidos. Por ejemplo, si el valor aquí es 2, los ítems vendidos te darán el doble del precio de venta.
  * `{deleteUnsellable}`: Valor booleano para establecer si debe eliminar los ítems no vendibles
* Ejemplo:

```
- SELL_CONTENT priceBoost:1.0 deleteUnsellable:false
```

:::info
Requiere ShopGUIPlus (prioridad) y Vault y precios de CMI
:::

### SETBLOCK

* Info: Reemplaza el bloque objetivo por otro bloque
* Ajuste del comando
  * `{material}`: El material que se establecerá
* Ejemplo:

```
- SETBLOCK STONE
```

### SETTEMPBLOCK

* Info: Reemplaza el bloque objetivo por un bloque temporal.
* Ajustes del comando
  * `{material}`: El material que se establecerá
  * `{time}`: El tiempo en ticks (20 ticks = 1 s)
* Ejemplo:

```
- SETTEMPBLOCK STONE 100
```

:::warning
No reemplaza bloques que tengan datos extra (inventario, rotación, etc.)
:::

### SET\_TEMP\_BLOCK\_POS

* Info: Reemplaza el bloque objetivo por un bloque temporal
* Comando: SET\_TEMP\_BLOCK\_POS x:\{x\} y:\{y\} z:\{z\} material:\{material\} time:\{\} bypassProtection:\{boolean\} whitelistCurrentBlock:\{list of materials\}
* Ejemplo:

```
- SET_TEMP_BLOCK_POS x:0.0 y:0.0 z:0.0 material:STONE time:10 bypassProtection:true whitelistCurrentBlock:SAND,DIRT
```

:::warning
No reemplaza bloques que tengan datos extra (inventario, rotación, etc.)
:::

### SETBLOCKPOS

* Info: Coloca bloques (setblock) en una posición determinada
* Ajustes del comando
  * `{x}`: La posición X del bloque
  * `{y}`: La posición Y del bloque
  * `{z}`: La posición Z del bloque
  * `{material}`: El tipo de bloque
  * `{bypassWG}`: Si WorldGuard interferirá o no con la colocación del bloque
* Ejemplo:

```
- SETBLOCKPOS %block_x_int% %block_y_int% %block_z_int% STONE true
```

### SETEXECUTABLEBLOCK

* Info: Comando setblock, pero para Executable Blocks
* Ajustes del comando
  * `{id}`: ID del Executable Block
  * `{x}`: Coordenada X
  * `{y}`: Coordenada Y
  * `{z}`: Coordenada Z
  * `{world}`: El mundo en el que quieres que esté el Executable Block
  * `{replace}`: Si quieres reemplazar un bloque que exista en esa ubicación o no
  * `{bypassProtection}`: (Por defecto false) Si quieres reemplazar el bloque aunque haya una protección de terreno de un plugin allí. 
  * `[ownerUUID]`: (Opcional) (por defecto = sin propietario) El uuid del jugador que será el propietario del eb
* Ejemplo:

```
- SETEXECUTABLEBLOCK BLOCKS_001_STONE %block_x_int% %block_y_int% %block_z_int% %block_world% true
```

### SILK\_SPAWNER

* Info: Recoge el spawner implicado en el evento
* Sin ajustes de comando
* Ejemplo:

```
- SILK_SPAWNER
```

:::info
El comando SILK\_SPAWNER solo es compatible con los siguientes plugins:

* RoseStacker
* WildStacker

Y, por supuesto, los spawners vanilla.
:::

### SMELT

* Info: Funde el bloque objetivo soltando el ítem fundido, por ejemplo iron\_ore -> iron\_ingot; admite fortune, y si no se puede fundir no ocurrirá nada. El loot del bloque no cambiará.
* Ajuste del comando
  * `[generateEvent]`: (Opcional) (por defecto = true) Si genera o no un evento de rotura de bloque
* Ejemplo:

```
- SMELT 
- SMELT false
```

### STRIKELIGHTNING

* Info: Lanza un rayo sin daño sobre el bloque que ejecuta el comando
* Sin ajustes de comando
* Ejemplo:

```
- STRIKELIGHTNING
```

### VEIN\_BREAKER

* Info: Rompe bloques en vetas con una sola rotura de bloque
* Ajustes del comando
  * `{maxVeinSize}`: (por defecto = 10) Cantidad máxima de bloques que el comando puede romper
  * `[createBBEvent]`: (Opcional) (por defecto = true) Si genera o no un evento de rotura de bloque
  * `[smelt]`: (Opcional) (por defecto = false) Usa la lógica del comando SMELT. Si el bloque se puede fundir, suelta la versión fundida en su lugar. De lo contrario, soltará correctamente el bloque roto.
  * `[runActivatorOnBlocks]`: (Opcional) (por defecto = false) Solo para ExecutableItems. Si es true, los bloques de la veta también ejecutan el activador que lanzó el comando, consulta [runActivatorOnBlocks](#runactivatoronblocks). Mantén `createBBEvent` en true.
* Ejemplo:

```
- VEIN_BREAKER 20
- VEIN_BREAKER maxVeinSize:10 createBBEvent:true smelt:false runActivatorOnBlocks:false
- VEIN_BREAKER maxVeinSize:16 runActivatorOnBlocks:true
```

:::info
`triggerEvent` no es un ajuste de VEIN\_BREAKER. La plantilla antigua del editor del juego escribía `VEIN_BREAKER maxVeinSize:10 triggerEvent:true`: la parte `triggerEvent:true` no tiene ningún efecto, puedes eliminarla. Para elegir si el comando genera eventos de rotura de bloque, usa `createBBEvent`.
:::

#### runActivatorOnBlocks

`runActivatorOnBlocks` es un ajuste de VEIN\_BREAKER, [MINEINCUBE](#mineincube) y [FARMINCUBE](#farmincube). Solo lo lee ExecutableItems.

* Sin él (por defecto `false`), los bloques rotos por el comando no ejecutan el activador que contiene el comando: esto es lo que evita un bucle de roturas de bloque. Los demás activadores de tus ítems (los que no tienen un comando de rotura) siguen ejecutándose para estos bloques.
* Con `runActivatorOnBlocks:true`, cada bloque roto por el comando también ejecuta el activador que lo lanzó, como si el jugador lo hubiera roto: se aplican sus condiciones, `desactiveDrops` (sin drops vanilla), sus otros comandos (por ejemplo `DROPITEM`), su `usageModification` y las modificaciones de sus variables a cada bloque. `cancelEvent: true` también se aplica: entonces estos bloques no se rompen.
* El comando de rotura no se vuelve a ejecutar para estos bloques, así que no hay bucle.
* Los cooldowns, los usos por día y las funciones requeridas (`requiredItems`, `requiredExecutableItems`, `requiredMoney`...) no se comprueban para estos bloques: se comprueban y se aplican una sola vez, para el bloque que ejecutó el activador. De lo contrario, un cooldown detendría la veta tras el primer bloque.
* El activador recibe estos bloques a través de sus eventos de rotura de bloque: mantén `createBBEvent` (VEIN\_BREAKER) o `{createEvent}` (MINEINCUBE) en `true`, su valor por defecto. FARMINCUBE genera los eventos por sí mismo con `runActivatorOnBlocks:true`, salvo que su argumento `{event}` sea `false`.
* Estos eventos son roturas de bloque, así que solo funciona cuando el comando está en un activador PLAYER\_BLOCK\_BREAK.

Ejemplo: cada bloque de la veta suelta 1 diamante en lugar de sus drops vanilla, y cuesta 1 uso.

```yaml
activators:
  activator0:
    option: PLAYER_BLOCK_BREAK
    desactiveDrops: true
    usageModification: -1
    blockCommands:
    - VEIN_BREAKER maxVeinSize:16 runActivatorOnBlocks:true
    - DROPITEM DIAMOND 1
```
