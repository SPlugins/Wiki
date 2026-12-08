---
description: >-
  Справочник команд блоков в ExecutableItems и ExecutableBlocks: AROUND,
  MINEINCUBE, VEIN_BREAKER, SETBLOCK и другие, с параметрами и примерами.
source_hash: 40b874a98f7a89ac
translated_at: '2026-12-04T21:23:19.135Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
import LinkPreview from '@site/src/components/LinkPreview';

# Block Commands

:::tip
Совместимость «multi-world» для ванильных команд.

`execute in <<NAME_OF_YOUR_WORLD>> run ...`

Пример: вы хотите призвать Zombie в мире SsomarWorld:

`execute in <<SsomarWorld>> run summon zombie 100 50 100`

Пример с плейсхолдером:

`execute in <<%block_world%>> run summon zombie 100 50 100`
:::

:::info
`In AROUND and MOB_AROUND commands, the true/false argument are not to be included in the command as they serve no purpose.`
:::

:::info
Включайте **HIDE USAGE** при использовании большого числа в **MINEINCUBE**, так как это может сократить лаги, которые часто возникают, например, при использовании `MINEINCUBE 8`
:::

## Кастомные команды

_Отсортированы в алфавитном порядке_

### &lt;+&gt; (Around Command Connector)

* Описание: позволяет добавить больше команд в одну строку команды. Хорошо работает только с `AROUND` и `MOB_AROUND`.
* Пример: 

```text
- AROUND 10 execute at %around_target% run summon lightning_bolt ~ ~ ~ <+> SENDMESSAGE &You got smited!
```

```text
- MOB_AROUND 7 STUN_ENABLE <+> DELAY 5 <+> STUN_DISABLE
```

### AROUND

* Описание: выбирает игроков в заданном радиусе и заставляет их выполнять команды
* Параметры команды
    * `{distance}`: на каком расстоянии (радиус) команда будет выбирать игроков
    * `{affectThePlayerThatActivesTheActivator}`: true/false (по умолчанию true). Если true, игрок, активировавший активатор, тоже затрагивается.
      * Пример ситуации: когда вы запускаете активатор ExecutableItem и этот активатор поддерживает команды блоков,
      с `affectThePlayerThatActivesTheActivator:false` он игнорирует игрока, активировавшего активатор. С `true` (по умолчанию) он затрагивает и вас.
    * `{throughBlocks}`: будет ли команда затрагивать мобов, находящихся за блоками
    * `{limit}`: количество целей, которые могут быть затронуты
    * `{sort}`: полезно для опции limit.
    * NEAREST : выбирает сущности, ближайшие к точке отсчета.
    * RANDOM : случайным образом выбирает любую сущность в радиусе действия команды.
    * `{regionCheck}`: true/false. Если true, команда AROUND проверит, находится ли цель либо в диких землях, либо в привате кастера (контекст плагина GriefPrevention) (скоро будет обновлено для проверки с другими плагинами приватов)
    * `{command}`: команда, которую выполнят выбранные игроки
* Пример:

```
- AROUND 20 execute at %around_target% run summon lightning_bolt
```

* Эта команда призывает молнию на игроков в радиусе 20 блоков вокруг блока, по которому кликнули.

:::info
**Количество целей:** `%around_target_count%` возвращает число игроков, выбранных командой. Оно одинаково для каждой цели и учитывает цели, оставшиеся после применения `distance`, `affectThePlayerThatActivesTheActivator`, `throughBlocks`, `regionCheck` и `limit`. `CONDITIONS(...)`, проверяемые для каждой цели, не учитываются. Поддерживается сокращение `+N` / `-N`: `%around_target_count%-1`.

Пример: `AROUND 10 SEND_MESSAGE &e%around_target_count% players are around the block`
:::

#### Вы можете добавлять условия в команду AROUND

* Условие выглядит так: AROUND \<distance> CONDITIONS(\<conditions>) \<command>
* Условия работают с плейсхолдерами, но их нужно записывать как %::\_::% вместо %\_%
  * Например, %::player\_health::%
* Чтобы добавить БОЛЬШЕ одного условия, используйте "&&" между условиями
* Пример:

```
- AROUND 10 CONDITIONS(%::player_health::%>10&&%::player_name::%=2Ssomar) SENDMESSAGE &eclick
```

:::info
Помните, что часть CONDITIONS() обрабатывает плейсхолдеры в ней для игрока, выбранного командой AROUND. Поэтому в плейсхолдерах выше на самом деле проверяется, что здоровье цели больше 10 и что выбранный командой AROUND игрок называется "2Ssomar"
:::

### APPLY\_BONEMEAL

* Описание: применяет тот же эффект, что и при использовании игроком костной муки на блок (посев)
* Без параметров команды
* Пример:

```yaml
- APPLY_BONEMEAL
```

### BREAK

* Описание: ломает целевой блок
* Без параметров команды
* Пример:

```
 - BREAK
```

### CONTENT\_ADD

* Описание: добавляет предмет в контейнер
* Параметры команды
  * \{Item\}: добавляемый предмет
  * \[Amount]: добавляемое количество (по умолчанию 1)
* Пример:

```
- CONTENT_ADD STONE 1
- CONTENT_ADD EI:Myitem 1
- CONTENT_ADD EI:test{Usage:1,Variables:{var1:"My text",var2:2}} 1
```

### CONTENT\_CLEAR

* Описание: очищает контейнер
* Без параметров команды
* Пример:

```
- CONTENT_CLEAR
```

### CONTENT\_REMOVE

* Описание: удаляет предмет из контейнера
* Параметры команды
  * \{Item\}: удаляемый предмет
  * \[Amount]: удаляемое количество (по умолчанию 1)
* Пример:

```
- CONTENT_REMOVE STONE 1
```

:::info
Команда не удалит ExecutableItems, даже если материал совпадает. Единственный способ: указать через EXECUTABLEITEMS:`{id}`
:::

### CONSOLEMESSAGE

* Описание: отправляет сообщение в консоль
* Параметр команды
  * `{text}`: текст, который будет отправлен в консоль
* Пример:

```yaml
- CONSOLEMESSAGE This is a debug message
```

### CHANGE\_BLOCK\_TYPE

* Описание: изменяет тип блока, выбранного активатором
* Параметр команды
* Пример:

```
- CHANGE_BLOCK_TYPE STONE
```

:::info
Работает с ItemsAdder
:::

```
- CHANGE_BLOCK_TYPE ITEMSADDER:MyIA
```

### CROPS\_GROWTH\_BOOST

* Описание: ускоряет рост посевов вокруг блока
* Команда: CROPS\_GROWTH\_BOOST \{radius\} \{delay between two growths in ticks\} \{total duration in ticks\} \{chance 0-100\}
* Пример:

```yaml
- CROPS_GROWTH_BOOST 5 10 100 50
```

### DROPEXECUTABLEITEM

* Описание: выбрасывает Executable Item в позиции блока
* Параметры команды
  * `{id}`: id предмета ExecutableItem
  * `{quantity}`: количество executable item, которое будет выброшено
  * `[owner]`: (необязательно) владелец выброшенного предмета (ник игрока или UUID)
  * `[itemdata]`: (необязательно) настройки данных предмета, содержащие:
    * `Usage`: задать значение использований
    * `Variables`: задать кастомные переменные (формат: `{key:value}`)
    * `Durability`: задать значение прочности
* Пример:

```
- DROPEXECUTABLEITEM epicsnowball 1
- DROPEXECUTABLEITEM id:epicsnowball amount:1 owner:Special70 itemdata:Usage:50,Variables:{level:5}
```

### DROPEXECUTABLEBLOCK

* Описание: выбрасывает Executable Block в позиции блока
* Параметры команды
  * `{id}`: id предмета ExecutableBlock
  * `{quantity}`: количество executable block, которое будет выброшено
* Пример:

```
- DROPEXECUTABLEBLOCK House 1
```

### DRAIN IN CUBE

* Описание: осушает в кубе радиусом "r" источники лавы и/или воды
* Параметры команды
  * `{radius}`: радиус в блоках (предел 9), этот предел можно обойти, добавив * перед радиусом (на ваш страх и риск).
  * `{drainType}`: LAVA или WATER (не нужно, если нужны оба)
  * `[waterlogged]`: (необязательно) (по умолчанию = false) Если true и вода осушается (`WATER` или без `{drainType}`), команда также осушает блоки с водой (waterlogged) в кубе (плиты, ступени, заборы...) и убирает блоки `KELP`, `KELP_PLANT`, `SEAGRASS`, `TALL_SEAGRASS` и `BUBBLE_COLUMN` без выпадения предметов, как это делает губка. Только для серверов 1.13+.
* Пример:

```
DRAININCUBE 4 WATER
DRAININCUBE *12 WATER
DRAININCUBE 4 WATER waterlogged:true
```

:::info
Без `waterlogged:true` блоки с водой (waterlogged) сохраняют свою воду, и она может снова затечь в осушенную область.
:::

### DROPITEM

* Описание: выбрасывает предмет в позиции блока
* Параметры команды
  * `{material}`: тип предмета.
    
<LinkPreview
  url="https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/Material.html"
  title="Material"
/>
  
* `{quantity}`: количество предметов, которое будет выброшено
* Пример:

```
- DROPITEM BEDROCK 1
```

### EXPLODE

* Описание: ломает блок, на который вы нацелились, и создает на этом месте активированный TNT
* Без параметров команды
* Пример:

```
- EXPLODE
```

### FARMINCUBE

* Описание: ломает все посевы в заданном радиусе
* Параметры команды
  * `{radius}`: радиус области посевов, которые вы хотите сломать. **(ПРЕДЕЛ 9)**
  * `{drop}`: (по умолчанию = true) выпадает ли добыча из блока
  * `{onlyMaxAge}`: (по умолчанию = true) ломаются только посевы с максимальным возрастом
  * `{replant}`: (по умолчанию = false) будет ли посев посажен заново
  * `{event}`: (по умолчанию = false, true с `runActivatorOnBlocks:true`) будет ли посев вызывать событие разрушения блока.
  * `[runActivatorOnBlocks]`: (необязательно) (по умолчанию = false) Только для ExecutableItems. Если true, посевы, сломанные командой, также запускают активатор, который ее запустил, см. [runActivatorOnBlocks](#runactivatoronblocks). Параметр можно записать в любом месте команды, и он включает `{event}`, если только `{event}` не записан как false.
* Пример:

```
- FARMINCUBE 9 true true true false
- FARMINCUBE 4 true true true runActivatorOnBlocks:true
```

### FERTILIZEINCUBE

* Описание: удобряет ближайшие посевы на 1 стадию роста, как костная мука, но растение растет в 100% случаев.
* Параметр команды
  * `{radius}`: радиус области посевов, которые вы хотите удобрить **(ПРЕДЕЛ 9)**
* Пример:

```
- FERTILIZEINCUBE 9
```

### INLINE\_MINEINCUBE

* Описание: разрушает блоки в радиусе в форме прямоугольника. Каждый блок, сломанный этой командой, считается событием разрушения блока игроком.
* Параметры команды
  * `{radius}`: размер радиуса куба
  * `{depth}`: глубина прямоугольника.
  * `{drop}`: выпадает ли добыча из блока
  * `{createBBEvent}`: будет ли плагин создавать blockBreakEvent для каждого блока, сломанного командой MINEINCUBE (по умолчанию true)
  * `[direction]`: (необязательно) (по умолчанию = направление игрока) если вы хотите принудительно задать направление. 
    * Варианты:
      * `north/n/-z` : север
      * `south/s/+z` : юг
      * `east/e/+x` : восток
      * `west/w/-x` : запад
      * `up` : вверх
      * `down` : вниз
      * `auto` : использует логику %player_direction_xz% из Player Expansion для PlaceholderAPI, чтобы определить направления `N/W/S/E`. Для логики вверх/вниз: направление `UP`, если pitch `<=` -45; направление `DOWN`, если pitch `>=` 45. 
  * `[smelt]`: (необязательно) (по умолчанию = false) использует логику команды SMELT. Если блок можно переплавить, выпадает переплавленная версия. В противном случае блок выпадает как обычно.
* Пример:

```
- INLINE_MINEINCUBE 1 4 true true
- INLINE_MINEINCUIBE radius:2 depth:4 drop:true createBBEvent:true direction:auto smelt:true
```

:::info
Поддерживается %player\_direction\_xz% из PlaceholderAPI - Player expansion\
Пример: INLINE\_MINEINCUBE 1 1 true true %player\_direction\_xz%
:::

### LAUNCH

* Описание: заставляет целевой блок выпускать снаряды
* Параметры команды
  * `{projectile}`: тип снаряда
  * `{speed}`: скорость снаряда
  * `{despawnDelay}`: задержка до исчезновения в секундах (по умолчанию 10)
* Пример:

```
- LAUNCH ARROW 2 5
```

:::info
Блок должен быть направленным (directional), чтобы корректно выпускать снаряд командой LAUNCH.

Пример: AmethystCluster, Barrel, Bed, Beehive, Bell, BigDripleaf, CalibratedSculkSensor, Campfire, Chest, ChiseledBookshelf, Cocoa, CommandBlock, Comparator, CoralWallFan, DecoratedPot, Dispenser, Door, Dripleaf, EnderChest, EndPortalFrame, Furnace, Gate, Grindstone, Hopper, Ladder, Lectern, LightningRod, Observer, PinkPetals, Piston, PistonHead, RedstoneWallTorch, Repeater, SmallDripleaf, Stairs, Switch, TechnicalPiston, TrapDoor, TripwireHook, Vault, WallHangingSign, WallSign, WallSkull
:::

### MINEINCUBE

* Описание: разрушает блоки в радиусе в форме кубоида. Каждый блок, сломанный этой командой, считается событием разрушения блока игроком.
* Параметры команды
  * `{radius}`: радиус куба блоков, которые вы хотите сломать **(ПРЕДЕЛ 9)**
  * `{droploot}`: выпадает ли добыча из блока
  * `{createEvent}`: будет ли плагин создавать blockBreakEvent для каждого блока, сломанного командой MINEINCUBE (по умолчанию true)
  * `{offsetBreak}`: начинается ли область разрушения от сломанного блока или от "центра", чтобы область действительно соответствовала выбранному "радиусу". (по умолчанию false)
  * `[smelt]`: (необязательно) (по умолчанию = false) использует логику команды SMELT. Если блок можно переплавить, выпадает переплавленная версия. В противном случае блок выпадает как обычно.
  * `[runActivatorOnBlocks]`: (необязательно) (по умолчанию = false) Только для ExecutableItems. Если true, блоки, сломанные командой, также запускают активатор, который ее запустил, см. [runActivatorOnBlocks](#runactivatoronblocks). Оставляйте `{createEvent}` равным true.
* Пример:

```
- MINEINCUBE 4 true false
- MINEINCUBE radius:3 droploot:true createEvent:true offsetBreak:false smelt:false
- MINEINCUBE radius:1 droploot:true createEvent:true runActivatorOnBlocks:true
```

### MINEINSPHERE

* Описание: разрушает блоки в радиусе в форме сферы. Каждый блок, сломанный этой командой, считается событием разрушения блока игроком.
* Параметры команды
  * `{radius}`: радиус сферы
  * `{drop}`: выпадает ли добыча из блока
  * `{create blockBreakEvent}`: будет ли плагин создавать blockBreakEvent для каждого блока, сломанного командой
  * `[smelt]`: (необязательно) (по умолчанию = false) использует логику команды SMELT. Если блок можно переплавить, выпадает переплавленная версия. В противном случае блок выпадает как обычно.
* Пример:

```
- MINEINSPHERE 4 true false
```

### MOB\_AROUND

* Описание: выбирает сущности в заданном радиусе и заставляет их выполнять команды
* Параметры команды
  * `{distance}`: на каком расстоянии (радиус) команда будет выбирать сущности
  * `{displayMsgIfNoEntity}`: (true или false) уведомлять ли пользователя предмета, если не удалось выбрать ни одного моба.
    * **Установите false, чтобы скрыть сообщение**
  * `{throughBlocks}`: будет ли команда затрагивать мобов, находящихся за блоками
  * `{safeDistance}`: если расстояние между целью и источником меньше или равно значению safeDistance, цель не будет затронута.
  * `{offsetYaw}`: направление yaw, в котором должно быть смещение (независимо от значения yaw точки отсчета)
  * `{offsetPitch}`: направление pitch, в котором должно быть смещение (независимо от значения yaw точки отсчета)
  * `{offsetDistance}`: после вычисления offsetYaw и offsetPitch это значение сдвигает позицию/центральную точку команды AROUND относительно координат xyz точки отсчета.
  * `{limit}`: количество целей, которые могут быть затронуты
  * `{sort}`: полезно для опции limit.
    * NEAREST : выбирает сущности, ближайшие к точке отсчета.
    * RANDOM : случайным образом выбирает любую сущность в радиусе действия команды.
  * `{regionCheck}`: true/false. Если true, команда AROUND проверит, находится ли цель либо в диких землях, либо в привате кастера (контекст плагина GriefPrevention) (скоро будет обновлено для проверки с другими плагинами приватов)
  * `{nonliving}`: true/false. Если true, команда будет выбирать и другие сущности, например стрелы и стойки для брони (Armor Stands). Любые баги, возникающие при выполнении команд для сущностей с включенным этим аргументом, скорее всего, будут проигнорированы из-за расползания рамок задачи (scope creep).
  * Вы можете добавить сущности в BLACKLIST или WHITELIST, указав одну из этих конструкций в любом месте команды:
    * BLACKLIST(ZOMBIE,ARMOR\_STAND)
    * WHITELIST(CHICKEN)
* Пример:

```
- MOB_AROUND 3 false BURN 10
- MOB_AROUND 5 execute at %around_target_uuid% run summon lightning_bolt
- MOB_AROUND 5 BLACKLIST(ZOMBIE,ARMORSTAND) DAMAGE 20
- MOB_AROUND 5 effect give %around_target_uuid% poison 10 10
```

Чтобы использовать NBT сущностей в поле WHITELIST/BLACKLIST, нужно установить плагин NBT API

<LinkPreview
  url="https://www.spigotmc.org/resources/nbt-api.7939/"
  title="NBTAPI Plugin"
/>

Поддерживаются NBT-теги, поэтому вы можете добавить, например, что-то вроде: `ZOMBIE{IsBaby:1}`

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

* Описание: перемещает все сущности над блоком в направлении блока (для лучшего понимания: это как работает конвейер)
* Без параметров команды
* Пример:

```
- MOVE
```

:::info
**Эта команда работает только с направленными (directional) блоками.**
:::

### MOB\_NEAREST

* Описание: выбирает ближайшего моба к игроку/цели.
* Параметры команды
    * `{max accepted distance}`:  максимальное допустимое расстояние до "сущности".
    * `{command(s)}`: команда, которая будет выполнена
* Пример:

Наносит урон ближайшему игроку

```
- MOB_NEAREST 10 DAMAGE 5
```

### NEAREST

* Описание: выбирает ближайшего игрока к игроку/цели.
* Параметры команды
    * `{max accepted distance}`: максимальное допустимое расстояние до "цели".
    * `{command}`: команда, которая будет выполнена
* Пример:

Наносит урон ближайшему игроку

```
- NEAREST 8 DAMAGE 5
```

### OPENDOOR

* Открывает или закрывает блок, который можно открыть.
* Без параметров команды
* Пример:

```
- OPENDOOR
```

### OPMESSAGE

* Описание: отправляет сообщение OP-игрокам онлайн и в консоль
* Параметр команды
  * `{text}`: текст для отправки
* Пример:

```
- OPMESSAGE This is my debug message
```

### PARTICLE

* Описание: создает частицы в позиции блока
* Параметры команды
  * `{type}`: тип частицы.

<LinkPreview
  url="https://hub.spigotmc.org/javadocs/spigot/org/bukkit/Particle.html"
  title="Particles"
/>

* `{quantity}`: количество частиц, которые появятся
* `{offset}`: радиус области, в которой частицы могут появиться в позиции блока
* `{speed}`: насколько быстрыми или крупными будут частицы
* Пример:

```
- PARTICLE COMPOSTER 10 0.1 0.5
```

### PLACELIQUID
* Описание: размещает жидкость в позиции. Если в этой позиции есть котел, наполняет его. Если есть блок, который можно залить водой (waterloggable), заливает его. В остальных случаях ничего не делает
* Параметры команды
  * `{type}`: тип жидкости (по умолчанию: WATER). Варианты: WATER/LAVA
* Пример:

```
- PLACELIQUID type:WATER
- PLACELIQUID type:LAVA
```

### PLANT\_IN\_SQUARE

* Описание: сажает растения квадратом относительно выбранного блока.
* Параметры команды
  * `{radius}`: радиус квадрата
  * `{takeFromInv}`: по умолчанию true, семена берутся из инвентаря игрока, иначе они генерируются
  * `{acceptEI}`: по умолчанию false, принимает EI для семян
  * `{cropType}`: по умолчанию принимаются все семена (семена берутся в зависимости от их порядка в инвентаре)
    * FARMLAND - WHEAT, CARROTS, BEETROOTS, POTATOES, SWEET\_BERRY\_BUSH, MELON\_STEM, PUMPKIN\_STEM, TORCHFLOWER\_CROP
    * SOUL SAND - NETHER\_WART
    * JUNGLE WOOD/LOG - COCOA
  * `{isCube}`: превращает область посадки из квадрата в куб. Полезно для посадки какао по области
* Пример:

```
- PLANT_IN_SQUARE 3
```

### REMOVEBLOCK

* Описание: удаляет блок без выпадения предметов, просто убирает
* Без параметров команды
* Пример:

```
- REMOVEBLOCK
```

### SELL\_CONTENT

* Описание: продает все содержимое сундука / печи / всех блоков, у которых есть инвентарь.
* Параметры команды
  * `{price_boost}`: множитель (float) для проданных предметов. Например, если здесь значение 2, проданные предметы принесут вам вдвое больше денег по цене продажи.
  * `{deleteUnsellable}`: булево значение, определяющее, нужно ли удалять непродаваемые предметы
* Пример:

```
- SELL_CONTENT priceBoost:1.0 deleteUnsellable:false
```

:::info
Требуются ShopGUIPlus (приоритет) & Vault & цены CMI
:::

### SETBLOCK

* Описание: заменяет целевой блок другим блоком
* Параметр команды
  * `{material}`: материал, который нужно установить
* Пример:

```
- SETBLOCK STONE
```

### SETTEMPBLOCK

* Описание: заменяет целевой блок временным блоком.
* Параметры команды
  * `{material}`: материал, который нужно установить
  * `{time}`: время в тиках (20 тиков = 1 сек)
* Пример:

```
- SETTEMPBLOCK STONE 100
```

:::warning
Команда не заменяет блоки с дополнительными данными (инвентарь, поворот и т. д.)
:::

### SET\_TEMP\_BLOCK\_POS

* Описание: заменяет целевой блок временным блоком
* Команда: SET\_TEMP\_BLOCK\_POS x:\{x\} y:\{y\} z:\{z\} material:\{material\} time:\{\} bypassProtection:\{boolean\} whitelistCurrentBlock:\{list of materials\}
* Пример:

```
- SET_TEMP_BLOCK_POS x:0.0 y:0.0 z:0.0 material:STONE time:10 bypassProtection:true whitelistCurrentBlock:SAND,DIRT
```

:::warning
Команда не заменяет блоки с дополнительными данными (инвентарь, поворот и т. д.)
:::

### SETBLOCKPOS

* Описание: устанавливает блок в определенной позиции
* Параметры команды
  * `{x}`: позиция блока по X
  * `{y}`: позиция блока по Y
  * `{z}`: позиция блока по Z
  * `{material}`: тип блока
  * `{bypassWG}`: будет ли WorldGuard препятствовать установке блока
* Пример:

```
- SETBLOCKPOS %block_x_int% %block_y_int% %block_z_int% STONE true
```

### SETEXECUTABLEBLOCK

* Описание: команда setblock, но для Executable Blocks
* Параметры команды
  * `{id}`: ID блока Executable Block
  * `{x}`: координата X
  * `{y}`: координата Y
  * `{z}`: координата Z
  * `{world}`: мир, в котором должен находиться Executable Block
  * `{replace}`: нужно ли заменять блок, существующий в этой позиции
  * `{bypassProtection}`: (по умолчанию false) нужно ли заменять блок, даже если там действует защита территории от плагина. 
  * `[ownerUUID]`: (необязательно) (по умолчанию = без владельца) uuid игрока, который станет владельцем eb
* Пример:

```
- SETEXECUTABLEBLOCK BLOCKS_001_STONE %block_x_int% %block_y_int% %block_z_int% %block_world% true
```

### SILK\_SPAWNER

* Описание: подбирает спавнер, участвующий в событии
* Без параметров команды
* Пример:

```
- SILK_SPAWNER
```

:::info
Команда SILK\_SPAWNER совместима только со следующими плагинами:

* RoseStacker
* WildStacker

И, конечно, с ванильными спавнерами.
:::

### SMELT

* Описание: переплавляет целевой блок, выбрасывая переплавленный предмет, например iron\_ore -> iron\_ingot; поддерживает удачу (fortune), если блок нельзя переплавить, ничего не произойдет. Добыча блока не изменится.
* Параметр команды
  * `[generateEvent]`: (необязательно) (по умолчанию = true) создается ли событие разрушения блока
* Пример:

```
- SMELT 
- SMELT false
```

### STRIKELIGHTNING

* Описание: бьет молнией без урона в блок, который запускает команду
* Без параметров команды
* Пример:

```
- STRIKELIGHTNING
```

### VEIN\_BREAKER

* Описание: ломает блоки жилами за одно разрушение блока
* Параметры команды
  * `{maxVeinSize}`: (по умолчанию = 10) максимальное количество блоков, которое может сломать команда
  * `[createBBEvent]`: (необязательно) (по умолчанию = true) создается ли событие разрушения блока
  * `[smelt]`: (необязательно) (по умолчанию = false) использует логику команды SMELT. Если блок можно переплавить, выпадает переплавленная версия. В противном случае блок выпадает как обычно.
  * `[runActivatorOnBlocks]`: (необязательно) (по умолчанию = false) Только для ExecutableItems. Если true, блоки жилы также запускают активатор, который запустил команду, см. [runActivatorOnBlocks](#runactivatoronblocks). Оставляйте `createBBEvent` равным true.
* Пример:

```
- VEIN_BREAKER 20
- VEIN_BREAKER maxVeinSize:10 createBBEvent:true smelt:false runActivatorOnBlocks:false
- VEIN_BREAKER maxVeinSize:16 runActivatorOnBlocks:true
```

:::info
`triggerEvent` не является параметром VEIN\_BREAKER. Старый шаблон редактора в игре записывал `VEIN_BREAKER maxVeinSize:10 triggerEvent:true`: часть `triggerEvent:true` не имеет эффекта, ее можно удалить. Чтобы выбрать, создает ли команда события разрушения блока, используйте `createBBEvent`.
:::

#### runActivatorOnBlocks

`runActivatorOnBlocks` является параметром VEIN\_BREAKER, [MINEINCUBE](#mineincube) и [FARMINCUBE](#farmincube). Его читает только ExecutableItems.

* Без него (по умолчанию `false`) блоки, сломанные командой, не запускают активатор, содержащий эту команду: именно это предотвращает цикл разрушений блоков. Другие активаторы ваших предметов (без команды разрушения) по-прежнему запускаются для этих блоков.
* С `runActivatorOnBlocks:true` каждый блок, сломанный командой, также запускает активатор, который ее запустил, как если бы игрок сломал его сам: применяются его условия, `desactiveDrops` (без ванильной добычи), его другие команды (например, `DROPITEM`), его `usageModification` и изменения его переменных для каждого блока. `cancelEvent: true` тоже применяется: тогда эти блоки не ломаются.
* Команда разрушения не запускается повторно для этих блоков, поэтому цикла нет.
* Кулдауны, использования в день и обязательные функции (`requiredItems`, `requiredExecutableItems`, `requiredMoney`...) для этих блоков не проверяются: они проверяются и списываются один раз, для блока, запустившего активатор. Иначе кулдаун остановил бы жилу после первого блока.
* Активатор получает эти блоки через их события разрушения блока: оставляйте `createBBEvent` (VEIN\_BREAKER) или `{createEvent}` (MINEINCUBE) равным `true`, это их значение по умолчанию. FARMINCUBE создает события самостоятельно с `runActivatorOnBlocks:true`, если только его аргумент `{event}` не равен `false`.
* Эти события являются разрушениями блоков, поэтому это работает только тогда, когда команда находится в активаторе PLAYER\_BLOCK\_BREAK.

Пример: каждый блок жилы выбрасывает 1 алмаз вместо ванильной добычи и тратит 1 использование.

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
