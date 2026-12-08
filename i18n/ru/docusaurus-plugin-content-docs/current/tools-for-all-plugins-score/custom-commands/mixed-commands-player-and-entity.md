---
description: >-
  Смешанные команды плагина SCore, работающие для игроков и сущностей:
  параметры, примеры и описание AROUND, DAMAGE, TELEPORT и других.
source_hash: 85a12e51973cc62f
translated_at: '2026-12-04T21:23:02.381Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
# Смешанные команды (игрок и сущность)

:::info
Эти кастомные команды работают как для игрока, так и для сущности

То есть в:
* playerCommands
* targetCommands
* entityCommands
* ownerCommands
* ...
:::

_Отсортировано в алфавитном порядке_

### ADD\_TEMPORARY\_ATTRIBUTE

* Описание: добавляет временные атрибуты игроку/сущности
* Параметры команды:
    * `{attribute}` : [Список атрибутов](https://hub.spigotmc.org/javadocs/spigot/org/bukkit/attribute/Attribute.html#field-summary)
    * `{amount}` : значение типа double, которое будет у временного атрибута
    * `{operation}` : [Список операций](https://hub.spigotmc.org/javadocs/spigot/org/bukkit/attribute/AttributeModifier.Operation.html#enum-constant-summary)
    * `{time in ticks}` : время до окончания действия атрибута
* Пример:
  * `ADD_TEMPORARY_ATTRIBUTE GRAVITY 2 ADD_NUMBER 5`
  * `ADD_TEMPORARY_ATTRIBUTE attribute:SCALE amount:1.2 operation:ADD_NUMBER timeinticks:120`

### ALL\_PLAYERS

* Описание: нацеливается на всех игроков.
* Параметр команды: 
  * `{command}`: команда, которая будет выполнена
* Пример:

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - ALL_PLAYERS SEND_MESSAGE Hello %parseother_`{%around_target%}`_`{player_name}`%
  activator1: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of target
    targetCommands:
    - ALL_PLAYERS SEND_MESSAGE %target% has been hit by %player%
  activator2: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of entity
    entityCommands:
    - ALL_PLAYERS SEND_MESSAGE %entity% has been hit by %player%
```

Запуск нескольких команд: выдайте случайный предмет всем игрокам, у каждого игрока он будет разным.

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - ALL_PLAYERS RANDOM_RUN selectionCount:1 <+> ei give %around_target% candy1 1 <+> ei give %around_target% candy2 1 <+> ei give %around_target% candy3 1 <+> RANDOM_END
  activator1: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of target
    targetCommands:
    - ALL_PLAYERS RANDOM_RUN selectionCount:1 <+> ei give %around_target% candy1 1 <+> ei give %around_target% candy2 1 <+> ei give %around_target% candy3 1 <+> RANDOM_END
  activator2: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of entity
    entityCommands:
    - ALL_PLAYERS RANDOM_RUN selectionCount:1 <+> ei give %around_target% candy1 1 <+> ei give %around_target% candy2 1 <+> ei give %around_target% candy3 1 <+> RANDOM_END
```

### ALL\_MOBS

* Описание: нацеливается на всех игроков.
* Параметр команды: 
    * `{command(s)}`: команда, которая будет выполнена
* Пример:

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - ALL_MOBS DAMAGE 5
    - ALL_MOBS BLACKLIST(ZOMBIE,ARMORSTAND) DAMAGE 20
    - ALL_MOBS WHITELIST(ZOMBIE) DAMAGE 20
  activator1: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of target
    targetCommands:
    - ALL_MOBS DAMAGE 5
    - ALL_MOBS BLACKLIST(ZOMBIE,ARMORSTAND) DAMAGE 20
    - ALL_MOBS WHITELIST(ZOMBIE) DAMAGE 20
  activator2: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of entity
    entityCommands:
    - ALL_MOBS DAMAGE 5
    - ALL_MOBS BLACKLIST(ZOMBIE,ARMORSTAND) DAMAGE 20
    - ALL_MOBS WHITELIST(ZOMBIE) DAMAGE 20

```

Запуск нескольких playerCommands:

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - ALL_MOBS DAMAGE 5 <+> effect give %around_target_uuid% strength 10 1
  activator1: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of target
    targetCommands:
    - ALL_MOBS DAMAGE 5 <+> effect give %around_target_uuid% strength 10 1
  activator2: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of entity
    entityCommands:
    - ALL_MOBS DAMAGE 5 <+> effect give %around_target_uuid% strength 10 1

```

:::info
Поддерживаются чёрный список и белый список
:::

### AROUND

* Описание: нацеливается на игроков в заданном радиусе и заставляет их выполнять команды
* Параметры команды:
  * `{distance}`: радиус, в котором команда будет выбирать игроков (по умолчанию 3)
  * `{displayMsgIfNoPlayer}`: (true или false) уведомлять ли пользователя предмета о том, удалось ли выбрать игроков (по умолчанию true)
  * `{throughBlocks}`: будут ли затронуты игроки, находящиеся за блоками (по умолчанию true)
  * `{safeDistance}`: если расстояние между целью и тем, кто запускает команду, меньше или равно значению safeDistance, цель не будет затронута. (по умолчанию 0)
  * `{offsetYaw}`: направление по yaw, в котором должно быть смещение (не зависит от значения yaw источника)
  * `{offsetPitch}`: направление по pitch, в котором должно быть смещение (не зависит от значения yaw источника)
  * `{offsetDistance}`: после вычисления offsetYaw и offsetPitch это значение сдвигает позицию/центральную точку команды AROUND относительно координат xyz источника.
  * `{limit}`: количество целей, которые могут быть затронуты 
  * `{sort}`: полезно для параметра limit. 
    * NEAREST : выбирает сущности, ближайшие к источнику.
    * RANDOM : случайно выбирает любую сущность в радиусе действия команды.
  * `{regionCheck}`: true/false. Если true, команда AROUND проверит, находится ли цель в диких землях или в привате того, кто запускает команду (в контексте плагина GriefPrevention) (в будущем будет обновлено для проверки с другими плагинами приватов)
  * `{commands}`: команды, которые будут выполнены для выбранных игроков.

:::tip
Вы можете добавить **несколько команд**! Используйте разделитель `<+>`

Пример: `SEND_MESSAGE &cYou will be damaged in 5 seconds <+> DELAY 5 <+> DAMAGE 5`
:::

:::info
**Плейсхолдеры:** плейсхолдеры те же, что и [Плейсхолдеры игрока](https://splugins.net/docs/tools-for-all-plugins-score/placeholders#player-placeholders), но нужно заменить "player" на "around\_target"

Пример: %around\_target%, %around\_target\_uuid%
:::

:::info
**Количество целей:** `%around_target_count%` выдаёт количество игроков, выбранных командой. Оно одинаково для каждой цели и учитывает цели, оставшиеся после `distance`, `safeDistance`, `throughBlocks` и `regionCheck` и `limit`. `CONDITIONS(...)`, проверяемые для каждой цели, не учитываются. Поддерживается сокращённая запись `+N` / `-N`: `%around_target_count%-1`.

Пример: `AROUND distance:10 displayMsgIfNoPlayer:false SEND_MESSAGE &eYou are one of the %around_target_count% players hit !`
:::

* Примеры:

Призывает молнию на игроков в радиусе 20 блоков

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - AROUND distance:20 displayMsgIfNoPlayer:false execute at %around_target% run summon lightning_bolt
```

Отправляет сообщение игрокам на расстоянии от 5 до 10 блоков

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - AROUND distance:10 displayMsgIfNoPlayer:true throughBlocks:true safeDistance:5 SENDMESSAGE &eIt is a test !
```

:::warning
Вы можете вкладывать AROUND в команды: AROUND, IF, NEAREST, ALL\_PLAYERS

В этом случае разделитель и плейсхолдеры меняются в зависимости от уровня вложенности.

разделитель базовой команды : `<+>`

первая вложенная команда : `<+::step1>`

... : `<+::step2>`; , `<+::step3>`, ...

базовый плейсхолдер : %around\_target%

первая вложенная команда : %around\_target::step1%

... : %around\_target::step2%, %around\_target::step3%, ...
:::

Примеры:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - AROUND distance:5 displayMsgIfNoPlayer:false say &a(0)&e%around_target% <+> DELAY 3 <+> AROUND distance:5 displayMsgIfNoPlayer:false say &a(1)&e%around_target::step1% <+::step1> DELAY 3 <+::step1> AROUND distance:5 displayMsgIfNoPlayer:false say &a(2)&e%around_target::step2%
```

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - AROUND say &a(0)&e%around_target% <+> DELAY 3 <+> NEAREST 10 say &a(1)&e%around_target::step1%
```

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - AROUND distance:10 throughBlocks:false displayMsgIfNoPlayer:false say &a(0)&e%around_target% <+> DELAY 3 <+> AROUND distance:5 displayMsgIfNoPlayer:false say &a(1)&e%around_target::step1% and x &c%around_target_x::step1% <+::step1> IF %around_target_x::step1%>10 say &aThe target &e%around_target_x::step2% <+::step2> effect give %around_target::step2% slowness 20
```

:::info
Вы можете добавлять кастомные **условия** с плейсхолдерами, чтобы уточнить выбор игроков

Формат:  AROUND \<settings> CONDITIONS(\<conditions>) \<command>

     \<settings>  это параметры команды

     \<conditions> это условия

Формат условий:  CONDITIONS(%::\<my\_placeholder\_name>::%\<comparator>\<value>)

      \<my\_placeholder\_name> это название плейсхолдера

      \<comparator> оператор сравнения: "`<`", "`<=`", "`=`", "`>`", "`>=`"

      \<value> значение

 Вы можете добавить несколько условий, используя разделитель "&&"
:::

* Примеры:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - 'AROUND distance:10 CONDITIONS(%::player_health::%>10&#x26;&#x26;%::player_name::%=2Ssomar) SEND_MESSAGE &#x26;eclick'
```

:::info
Помните, что часть CONDITIONS() обрабатывает плейсхолдеры в ней для игрока, выбранного командой AROUND. Поэтому в приведённых выше плейсхолдерах на самом деле проверяется, что здоровье цели больше 10 и что игрок, выбранный командой AROUND, называется "2Ssomar"
:::

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - AROUND distance:10 displayMsgIfNoPlayer:false CONDITIONS(%::parseother_`{%player%}`_`{betterteams_name}`::%!=%::betterteams_name::%) effect give %around_target% weakness 10 10 true
```

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - 'AROUND distance:2 CONDITIONS(%::player_name::%!=%player%) DAMAGE 15'
```

:::info
Плейсхолдеры, пришедшие из плагинов вроде ExecutableItems, ExecutableBlocks, будут обрабатываться не для игрока, затронутого командой AROUND.

Например, с ExecutableBlocks выражение CONDITIONS(%var\_faction%=%::factionsuuid\_faction\_name::%) проверяет, равно ли значение переменной factions блока фракции выбранного игрока\
Источник плейсхолдеров: [PlaceholderAPI](https://factions.support/placeholderapi/))
:::

### BACK\_DASH

* Описание: запускает игрока/цель в направлении, противоположном тому, куда они смотрят **(ЗАПУСК В ВОЗДУХЕ НЕВОЗМОЖЕН)**
* Параметр команды:
  * `{amount}`: сила запуска
* Пример:

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - BACK_DASH 5
  activator1: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of target
    targetCommands:
    - BACK_DASH 5
  activator2: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of entity
    entityCommands:
    - BACK_DASH 5
```

### BURN

* Описание: поджигает игрока/цель
* Параметр команды:
 * `{timeinsecs}`: время горения в секундах
* Пример:

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - BURN 200
  activator1: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of target
    targetCommands:
    - BURN 200
  activator2: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of entity
    entityCommands:
    - BURN 200
```

### CONSOLE\_MESSAGE

* Описание: отправляет сообщение в консоль
* Параметр команды:
  * `{text}`: текст для отправки в консоль
* Пример:

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - CONSOLE_MESSAGE This is a debug message sent to the %player%
  activator1: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of target
    targetCommands:
    - CONSOLE_MESSAGE This is a debug message sent to the %player% triggered by %target%
  activator2: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of entity
    entityCommands:
    - CONSOLE_MESSAGE This is a debug message sent to the %player% triggered by %entity%
```

### COPY\_EFFECTS

* Описание: копирует эффекты цели
* Параметр команды:
  * `[limitDuration]`: (необязательно) (по умолчанию без ограничения) если, например, у цели эффект яда на 3 минуты, а вы ограничите его до 5 секунд, вы получите эффект яда только на 5 секунд
* Пример:

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - COPY_EFFECTS 5 # Using this will copy the player's own effects
  activator1: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of target
    targetCommands:
    - COPY_EFFECTS 5 # Using this will copy the target effects into the player
  activator2: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of entity
    entityCommands:
    - COPY_EFFECTS 5 # Using this will copy the entity effects into the player 
```

### CUSTOMDASH1

* Описание: запускает вас в заданную точку
* Параметры команды:
  * `{x}`: координата X
  * `{y}`: координата Y
  * `{z}`: координата Z
  * `{fallDamage}`: true или false. Получит ли игрок урон от падения после такого запуска.
* Пример:

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - CUSTOMDASH1 %player_x% %player_y%+5 %player_z% true # This will dash up the player
  activator1: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of target
    targetCommands:
    - CUSTOMDASH1 %target_x% %target_y%+5 %target_z% true # This will dash up the target
  activator2: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of entity
    entityCommands:
    - CUSTOMDASH1 %entity_x% %entity_y% %entity_z% true # This will dash up the entity
```

Если у вас есть активаторы, связывающие два типа целей, можно сделать так

* Пример 1 | Связка игрок - сущность | Рывок игрока к сущности

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    option: # Activator instance of player and entity
    playerCommands:
    - CUSTOMDASH1 %entity_x% %entity_y% %entity_z% true
    entityCommands: []
```

* Пример 2 | Связка игрок - сущность | Рывок сущности к игроку

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    option: # Activator instance of player and entity
    playerCommands: []
    entityCommands: 
    - CUSTOMDASH1 %player_x% %player_y% %player_z% true
```

* Пример 3 | Связка игрок - блок | Рывок игрока к блоку

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    option: # Activator instance of player and block
    playerCommands: 
    - CUSTOMDASH1 %block_x% %block_y% %block_z% true
    blockCommands: []
```

Вы можете увеличить силу команды, запустив её несколько раз (но не в одном и том же тике: запуски должны быть разнесены по времени, иначе это не имеет смысла, так как игрок будет совершать рывок из одной и той же позиции к точке), примеры:

* Запуск несколько раз вручную

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - CUSTOMDASH1 %player_x% %player_y%+5 %player_z% true # This will dash up the player
    - DELAYTICK 1
    - CUSTOMDASH1 %player_x% %player_y%+5 %player_z% true # This will dash up the player
    - DELAYTICK 1
    - CUSTOMDASH1 %player_x% %player_y%+5 %player_z% true # This will dash up the player
```

* Использование служебной команды LOOP START

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - 'LOOP START: 3'
    - CUSTOMDASH1 %player_x% %player_y%+5 %player_z% true # This will dash up the player
    - DELAYTICK 1
    - LOOP END
```

### CUSTOMDASH2

* Описание: запускает вас прочь от заданной точки
* Параметры команды:
  * `{x}`: координата X
  * `{y}`: координата Y
  * `{z}`: координата Z
  * `{strength}`: сила рывка
* Пример:

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - CUSTOMDASH2 %player_x% %player_y%+5 %player_z% 5 # This will dash down the player with strength 5
  activator1: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of target
    targetCommands:
    - CUSTOMDASH2 %target_x% %target_y%+5 %target_z% 5 # This will dash down the target with strength 5
  activator2: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of entity
    entityCommands:
    - CUSTOMDASH2 %entity_x% %entity_y% %entity_z% 5 # This will dash down the entity with strength 5
```

Если у вас есть активаторы, связывающие два типа целей, можно сделать так

* Пример 1 | Связка игрок - сущность | Рывок игрока от сущности

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    option: # Activator instance of player and entity
    playerCommands:
    - CUSTOMDASH1 %entity_x% %entity_y% %entity_z% 5
    entityCommands: []
```

* Пример 2 | Связка игрок - сущность | Рывок сущности от игрока

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    option: # Activator instance of player and entity
    playerCommands: []
    entityCommands: 
    - CUSTOMDASH1 %player_x% %player_y% %player_z% 5
```

* Пример 3 | Связка игрок - блок | Рывок игрока от блока

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    option: # Activator instance of player and block
    playerCommands: 
    - CUSTOMDASH1 %block_x% %block_y% %block_z% 5
    blockCommands: []
```

### CUSTOMDASH3

* Описание: совершает рывок цели по заданной математической функции
* Параметры команды:
  * `{function}`: математическая функция, по которой выполняется рывок. [Сайт-калькулятор функций](https://www.geogebra.org/calculator)
  * `{max x value}`: максимальное значение x функции
  * `{front z}`: рывок вперёд или назад
* Пример:

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - CUSTOMDASH3 cosx 10 true
  activator1: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of target
    targetCommands:
    - CUSTOMDASH3 cosx 10 true
  activator2: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of entity
    entityCommands:
    - CUSTOMDASH3 cosx 10 true
```

### DAMAGE

* Описание: наносит игроку заданное количество урона. (Урон, нанесённый этой командой, считается уроном от игрока)
  * Эта команда запускает активаторы ExecutableItems и ExecutableEvents, связанные с уроном
  *   Тип урона spigot: ENTITY\_ATTACK, если в активаторе участвует игрок.

      В остальных случаях тип урона spigot: CUSTOM
* Параметры команды:
  * `{amount}`: количество урона в единицах здоровья (не в сердцах)
  * `ifStr:` (по умолчанию false): true или false, усиливается эффектом Силы, Сила 1 -> + 1.5 урона, ....
  * `ifAttr:` (по умолчанию false): true или false, усиливается атрибутом атаки: берётся сумма всех ваших существующих атрибутов ATTACK_DAMAGE с оператором `MULTIPLY_SCALAR_1` и умножается исходя из вашего текущего урона атаки (включая эффект Силы, если он включён)
  <br/>
  :::info
  Формула:  
  `total damage` = (`amount` * `strength effect`) * (`sum of all of your attack damage attributes with the operator (add_multiplied_total/MULTIPLY_SCALAR_1)`+1) 
  :::
  * `type:` тип урона, например `type:MAGIC` -> [Список DamageType](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/damage/DamageType.html)
* Пример:

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - DAMAGE 20 true true # Apply 20 of damage to the player
  activator1: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of target
    targetCommands:
    - DAMAGE 20 true true # Apply 20 of damage to the target
  activator2: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of entity
    entityCommands:
    - DAMAGE 20 true true # Apply 20 of damage to the entity 
```

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - DAMAGE 25% # Will apply 25% of the max health of the player as damage
  activator1: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of target
    targetCommands:
    - DAMAGE 25% # Will apply 25% of the max health of the target as damage
  activator2: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of entity
    entityCommands:
    - DAMAGE 25% # Will apply 25% of the max health of the entity as damage
```

:::info
Чтобы нанести реальный урон, можно использовать:\
\- 1.20.5++ используйте команду /minecraft\:damage, например\
minecraft\:damage %target% 10 by %player%\
\
\- 1.20.5-- используйте команду REGAIN HEALTH, это не лучший вариант, но рабочий обходной путь.
:::

### DAMAGE\_NO\_KNOCKBACK

* Описание: наносит игроку заданное количество урона без отбрасывания. (Урон, нанесённый этой командой, не считается уроном от игрока и является скорее косвенным уроном)
  * Эта команда запускает активаторы ExecutableItems и ExecutableEvents, связанные с уроном
  *   Тип урона spigot: ENTITY\_ATTACK, если в активаторе участвует игрок.

      В остальных случаях тип урона spigot: CUSTOM
* Параметры команды:
  * `{amount}`: количество урона в единицах здоровья (не в сердцах)
  * `ifStr:` (по умолчанию false): true или false, усиливается эффектом Силы, Сила 1 -> + 1.5 урона, ....
  * `ifAttr:` (по умолчанию false): true или false, усиливается атрибутом атаки: у игрока с бонусом урона 500% команда нанесёт 5 x "\<damage>".
* Пример:

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - DAMAGE_NO_KNOCKBACK 20 true true # Apply 20 of damage to the player
  activator1: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of target
    targetCommands:
    - DAMAGE_NO_KNOCKBACK 20 true true # Apply 20 of damage to the target
  activator2: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of entity
    entityCommands:
    - DAMAGE_NO_KNOCKBACK 20 true true # Apply 20 of damage to the entity 
```

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - DAMAGE_NO_KNOCKBACK 25% # Will apply 25% of the max health of the player as damage
  activator1: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of target
    targetCommands:
    - DAMAGE_NO_KNOCKBACK 25% # Will apply 25% of the max health of the target as damage
  activator2: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of entity
    entityCommands:
    - DAMAGE_NO_KNOCKBACK 25% # Will apply 25% of the max health of the entity as damage
```

### DAMAGE\_BOOST

* Описание: позволяет выдать себе кастомное усиление урона
  * Эта команда усиливает и урон кастомных команд, например (DAMAGE, DAMAGE\_NO\_KNOCKBACK)
  * Эта команда не усиливает урон снарядов
* Параметры команды:
  * `{modification in percentage example 100}`: величина усиления. Пример ниже:
    * 50 = вы наносите на 50% больше урона
    * -80 = вы наносите на 80% меньше урона
  * `{timeinticks}`: длительность кастомного усиления урона
* Пример: (команда ниже даёт вам +50% наносимого урона на 10 с)

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - DAMAGE_BOOST 50 200 # This will boost the damage of the player
  activator1: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of target
    targetCommands:
    - DAMAGE_BOOST 50 200 # This will boost the damage of the target
  activator2: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of entity
    entityCommands:
    - DAMAGE_BOOST 50 200 # This will boost the damage of the entity

```

Эту команду можно использовать много раз, и усиление будет складываться. В этом примере в интервале \[0-10] секунд игрок наносит на 50% больше урона, затем в интервале \[10-20] секунд на 100% больше урона, а в интервале \[20-30] секунд снова на 50% больше урона, так как в интервале \[10-20] действуют две команды DAMAGE\_BOOST.

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - DAMAGE_BOOST 50 200 # This will boost the damage of the player by 50% for 200 ticks (10 seconds)
    - DELAY 10 # Delay of 10 seconds
    - DAMAGE_BOOST 50 200 # This will boost the damage of the player by 50% for 200 ticks (10 seconds)
```

### DAMAGE\_RESISTANCE

* Описание: позволяет выдать себе кастомное сопротивление урону, изменяя получаемый вами урон на заданный процент
* Параметры команды:
  * `{modification in percentage example 100}`: величина изменения. Пример ниже:
    * 50 = вы получаете на 50% больше урона\
      -80 = вы получаете на 80% меньше урона
  * `{timeinticks}`: длительность кастомного сопротивления урону
* Пример: (команда ниже даёт вам +50% получаемого урона на 10 с)

```yaml
- DAMAGE_RESISTANCE 50 200
```

### EQUIPMENT\_VISUAL\_REPLACE

* Описание: ВИЗУАЛЬНО заменяет слот экипировки определённым материалом (риска потерять предметы нет)
  * Требуется [ProtocolLib](https://www.spigotmc.org/resources/protocollib.1997/).
  * Визуальный эффект показывается игрокам, которые видят игрока / сущность (и самому игроку). Игрок, который подойдёт позже, тоже его увидит.
  * У сущности один визуальный эффект на слот: новая команда EQUIPMENT\_VISUAL\_REPLACE на том же слоте заменяет предыдущую вместе с её временем. Визуальный эффект заканчивается после `{timeinticks}`, командой EQUIPMENT\_VISUAL\_CANCEL либо когда сущность умирает, исчезает или игрок выходит.
* Параметры команды:
  * `{EquipmentSlot}`: слот
    * Варианты:
      * -1
      * 40
      * 36
      * 37
      * 38
      * 39
  * `{material}`: ID предмета материала, на который нужно заменить, или ID EI
  * `{amount}`: размер стака 
  * `{timeinticks}`: как долго продлится подмена. (20 тиков = 1 сек)
*   Пример: 

```yaml
- EQUIPMENT_VISUAL_REPLACE 39 CARVED_PUMPKIN 1 100
```

```yaml
- EQUIPMENT_VISUAL_REPLACE 39 EI:test 1 100
```

### EQUIPMENT\_VISUAL\_CANCEL

* Описание: отменяет команду EQUIPMENT\_VISUAL\_REPLACE
  * Работает на игроках и на мобах: игроки, которые видят сущность, снова видят в этом слоте настоящий предмет.
* Параметр команды:
  * `{EquipmentSlot}`: слот
    * Варианты:
      * -1
      * 40
      * 36
      * 37
      * 38
      * 39
* Пример:

```yaml
- EQUIPMENT_VISUAL_CANCEL 39
```

### FORCE\_DROP

* Псевдонимы: `FORCEDROP`, `DROPSPECIFICEI`
* Описание: заставляет игрока/сущность выбросить предмет. Поддерживаются два режима:
  * **Режим слота**: выбрасывает предмет из указанного слота инвентаря
  * **Режим EI ID**: выбрасывает из инвентаря все предметы, соответствующие указанному ID ExecutableItem (только для игрока)
* Параметры команды:
  * `slot:`: число, -1 для основной руки (по умолчанию: -1). См. изображение слотов ниже.
  * `ei_id:`: ID выбрасываемого ExecutableItem (имеет приоритет над режимом слота, если указан)

![](https://media.ssomar.com/m/docs-img-slots-info.png)

* Примеры:

```yaml
# Drop the item in main hand
- FORCE_DROP slot:-1

# Drop the item in slot 5
- FORCE_DROP slot:5

# Drop all items with the EI id "excalibursword" from the player's inventory
- FORCE_DROP ei_id:excalibursword
```

### FRONTDASH

* Описание: запускает игрока/цель в направлении, куда они смотрят
* Параметры команды:
  * `{number}`: сила запуска
  * `{custom_y}` : задаёт вертикальный импульс (рекомендую задавать небольшое значение, например 0.5 - 1, если вам не нужен большой прыжок.)
  * `{falldamage}`: включает или отключает урон от падения
* Пример:

```yaml
- FRONTDASH 5 0.5 false
```

### GLACIAL\_FREEZE

* Описание: применяет заморозку от снега из Minecraft 1.18
* Параметр команды:
 * `{time in ticks}`: время заморозки в тиках. (20 тиков = 1 сек)
* Пример:

```yaml
- GLACIAL_FREEZE 160
```

### GLOWING

* Описание: применяет свечение к игроку
* Параметры команды:
  * `{time in ticks}`: длительность свечения в тиках
  * `{color}`: какого цвета будет свечение. [Справочник цветов](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/Color.html)
* Пример:

```yaml
- GLOWING 100 BLUE
```

### HITSCAN\_ENTITIES

* Описание: позволяет запускать команду в определённом направлении для сущностей
* Параметры команды:
  * `{range}`: на каком максимальном расстоянии сущность может быть выбрана командой HITSCAN
  * `{radiusOfHitscan}`: насколько ШИРОК цилиндр. По сути это разница между выстрелом пулей и выстрелом пушечным ядром.
  * `{pitch}`: в каком направлении стрелять относительно pitch игрока
  * `{yaw}`: то же, что и Pitch, но для yaw
  * `{leftRightShift}`:
    * -5 = hitscan НАЧИНАЕТСЯ в 5 блоках слева.
    * 0 = hitscan центрирован на игроке.
    * 5 = hitscan НАЧИНАЕТСЯ в 5 блоках справа от игрока. 
  * `{yShift}`: то же, что и влево, вправо, только по другой оси. 
  * `{throughEntities}`: Boolean: может ли HITSCAN проходить сквозь сущности.
  * `{throughBlocks}`: Boolean: может ли HITSCAN проходить сквозь блоки.
  * `{limit}`: количество целей, которые могут быть затронуты
  * `{sort}`: полезно для параметра limit.
    * NEAREST : выбирает сущности, ближайшие к источнику.
    * RANDOM : случайно выбирает любую сущность в радиусе действия команды.
  * `{regionCheck}`: true/false. Если true, команда AROUND проверит, находится ли цель в диких землях или в привате того, кто запускает команду (в контексте плагина GriefPrevention) (в будущем будет обновлено для проверки с другими плагинами приватов)
  * `{command(s)}`: то же, что и в командах AROUND, вы можете написать `command1 <+> command2` ... и использовать плейсхолдер %around\_target%
* Пример:

```yaml
HITSCAN_ENTITIES range:5 radius:0 pitch:0 yaw:0 leftRightShift:0 yShift:0 throughBlocks:true throughEntities:true HEAL 10 <+> BACKDASH 5
```

:::info
Команды после `HITSCAN_ENTITIES` (и после каждого `<+>`) выполняются для **каждой задетой сущности**, как команды сущности: `REGAIN_HEALTH 4` лечит задетую сущность, а не того, кто запускает команду. Чтобы воздействовать на того, кто запускает команду, используйте ванильную команду с `%player%`, например `HITSCAN_ENTITIES range:8 DAMAGE 4 <+> effect give %player% instant_health 1 0 true`.
:::
* Изображение для наглядности:
![](https://media.ssomar.com/m/docs-img-hitscan-entities.png)

### HITSCAN\_PLAYERS

* Описание: позволяет запускать команду в определённом направлении для игроков
* Параметры команды:
  * `{range}`: на каком максимальном расстоянии сущность может быть выбрана командой HITSCAN
  * `{radiusOfHitscan}`: насколько ШИРОК цилиндр. По сути это разница между выстрелом пулей и выстрелом пушечным ядром.
  * `{pitch}`: в каком направлении стрелять относительно pitch игрока
  * `{yaw}`: то же, что и Pitch, но для yaw
  * `{leftRightShift}`:
    * -5 = hitscan НАЧИНАЕТСЯ в 5 блоках слева.
    * 0 = hitscan центрирован на игроке.
    * 5 = hitscan НАЧИНАЕТСЯ в 5 блоках справа от игрока.
  * `{yShift}`: то же, что и влево, вправо, только по другой оси.
  * `{throughEntities}`: Boolean: может ли HITSCAN проходить сквозь сущности.
  * `{throughBlocks}`: Boolean: может ли HITSCAN проходить сквозь блоки.
  * `{limit}`: количество целей, которые могут быть затронуты
  * `{sort}`: полезно для параметра limit.
    * NEAREST : выбирает сущности, ближайшие к источнику.
    * RANDOM : случайно выбирает любую сущность в радиусе действия команды.
  * `{regionCheck}`: true/false. Если true, команда AROUND проверит, находится ли цель в диких землях или в привате того, кто запускает команду (в контексте плагина GriefPrevention) (в будущем будет обновлено для проверки с другими плагинами приватов)
  * `{command(s)}`: то же, что и в командах AROUND, вы можете написать `command1 <+> command2` ... и использовать плейсхолдер %around\_target%
* Пример:

```yaml
- HITSCAN_PLAYERS range:5 radius:0 pitch:0 yaw:0 leftRightShift:0 yShift:0 throughBlocks:true throughEntities:true DAMAGE 5 <+> JUMP 5
```
* Изображение для наглядности:
  ![](https://media.ssomar.com/m/docs-img-hitscan-players.png)

### INVULNERABILITY

* Описание: делает игрока неуязвимым на определённое время
* Параметр команды:
 * `{ticks}`: время неуязвимости в тиках. (20 тиков = 1 сек)
  * Поддерживаются отрицательные значения для уменьшения времени неуязвимости, например той, что действует после получения удара.
* Пример:

```yaml
- INVULNERABILITY 60
```

### JUMP

* Описание: подбрасывает игрока в воздух
* Параметры команды:
  * `{number}`: сила запуска
  * `{fall damage}`: (необязательно) (по умолчанию = false) выберите, должна ли команда наносить урон от падения.
* Пример:

```yaml
- JUMP 20
```

### LAUNCH\_ENTITY

* Описание: запускает сущность в вашем направлении
* Параметры команды:
  * `{entityType}`: ID моба запускаемой сущности (ЗАГЛАВНЫМИ БУКВАМИ) [Список EntityType](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/entity/EntityType.html)
  * `{speed}`: (число, Double) задаёт скорость сущности
  * `[angle rotation y]`: (только для 1.14 и выше) (необязательно) (по умолчанию = 0) (в градусах) задаёт направление, в котором будет запущена сущность
* Пример:

```yaml
- LAUNCH_ENTITY PIG 2
```

* Пример тройного выстрела:

```yaml
- LAUNCH_ENTITY PIG 2
- LAUNCH_ENTITY PIG 2 15
- LAUNCH_ENTITY PIG 2 -15
```

### MLIB\_DAMAGE

* Описание: наносит урон цели, но тип урона в основном берётся из плагина MythicLib
* Параметры команды:
  * `{number}`: урон, наносимый целям (по умолчанию: 10)
  * `{damage_type}`: тип наносимого урона (по умолчанию: PHYSICAL)
    * Пример: MAGIC, PHYSICAL, WEAPON, SKILL, PROJECTILE, UNARMED, ON\_HIT, MINION, DOT;
  * `{knockback}`: true/false, отбрасывается ли цель (по умолчанию: false)
  * `{element}`: указывает, какой стихии принадлежит атака (по умолчанию: FIRE)
    * Справочник: [Список стихий MythicLib](https://gitlab.com/phoenix-dvpmt/mythiclib/-/blob/master/mythiclib-plugin/src/main/resources/default/elements.yml?ref_type=heads)
  * `{crit}`: true/false, добавляется ли `CRITICAL_STRIKE_POWER` атакующего в формулу урона (по умолчанию: false)
    * Формула: `number * (number * (total critical_strike_power/100))`
* Пример:

```yaml
- MLIB_DAMAGE 10 PHYSICAL false FIRE true
```

### MOB\_AROUND

* Описание: нацеливается на сущности в заданном радиусе и заставляет их выполнять команды
  * Доступные сущности -> [Список LivingEntity](https://hub.spigotmc.org/javadocs/spigot/org/bukkit/entity/LivingEntity.html)
* Параметры команды:
  * `{distance}`: радиус, в котором команда будет выбирать сущности
  * `{displayMsgIfNoEntity}`: (true или false) уведомлять ли пользователя предмета о том, что не удалось выбрать ни одного моба.
    * **Установите false, чтобы скрыть сообщение**
  * `{throughBlocks}`: будут ли затронуты мобы, находящиеся за блоками
  * `{safeDistance}`: если расстояние между целью и тем, кто запускает команду, меньше или равно значению safeDistance, цель не будет затронута.
  * `{offsetYaw}`: направление по yaw, в котором должно быть смещение (не зависит от значения yaw источника)
  * `{offsetPitch}`: направление по pitch, в котором должно быть смещение (не зависит от значения yaw источника)
  * `{offsetDistance}`: после вычисления offsetYaw и offsetPitch это значение сдвигает позицию/центральную точку команды AROUND относительно координат xyz источника.
  * `{limit}`: количество целей, которые могут быть затронуты
  * `{sort}`: полезно для параметра limit.
    * NEAREST : выбирает сущности, ближайшие к источнику.
    * RANDOM : случайно выбирает любую сущность в радиусе действия команды.
  * `{regionCheck}`: true/false. Если true, команда AROUND проверит, находится ли цель в диких землях или в привате того, кто запускает команду (в контексте плагина GriefPrevention) (в будущем будет обновлено для проверки с другими плагинами приватов)
  * `{nonliving}`: true/false. Если true, команда будет нацеливаться и на другие сущности, например стрелы и стойки для брони. Любые баги, возникающие при выполнении команд сущностей с включённым этим аргументом, скорее всего, будут проигнорированы из-за расползания рамок проекта (scope creep).
  * Вы можете добавить сущности в BLACKLIST или WHITELIST, указав одно из следующего в любом месте команды:
    * BLACKLIST(ZOMBIE,ARMOR\_STAND)
    * WHITELIST(CHICKEN)

:::tip
Вы можете добавить **несколько команд**! Используйте разделитель `<+>`

Пример: `minecraft:effect give .. <+> DELAY 5 <+>  DAMAGE 5`
:::

:::info
**Плейсхолдеры:** плейсхолдеры те же, что и [Плейсхолдеры сущности](https://splugins.net/docs/tools-for-all-plugins-score/placeholders#entity-placeholders), но нужно заменить "player" на "around\_target"

Пример: %around\_target%, %around\_target\_uuid%
:::

:::info
**Количество целей:** `%around_target_count%` выдаёт количество сущностей, выбранных командой. Оно одинаково для каждой цели и учитывает цели, оставшиеся после `distance`, `safeDistance`, `throughBlocks`, `regionCheck` и `WHITELIST(...)` / `BLACKLIST(...)` и `limit`. `CONDITIONS(...)`, проверяемые для каждой цели, не учитываются. Поддерживается сокращённая запись `+N` / `-N`: `%around_target_count%-1`.

Пример: `MOB_AROUND distance:8 WHITELIST(ZOMBIE) DAMAGE %around_target_count%`
:::

* Примеры:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - MOB_AROUND distance:3 displayMsgIfNoEntity:true throughBlocks:true safeDistance:0 [conditions] COMMAND1 <+> COMMAND2 <+> ...
    - MOB_AROUND distance:3 displayMsgIfNoEntity:false BURN 10
    - MOB_AROUND distance:5 execute at %around_target_uuid% run summon lightning_bolt
    - MOB_AROUND distance:5 BLACKLIST(ZOMBIE,ARMOR_STAND) DAMAGE 20
    - MOB_AROUND distance:5 displayMsgIfNoEntity:false effect give %around_target_uuid% poison 10 10
    - MOB_AROUND distance:10 WHITELIST(ZOMBIE`{CustomName:"*"}`) say HELLO
```

Чтобы использовать NBT сущности в поле WHITELIST/BLACKLIST, необходимо установить плагин [NBT API](https://www.spigotmc.org/resources/nbt-api.7939/)

Поддерживаются [теги NBT](https://minecraft.fandom.com/wiki/Tutorials/Command_NBT_tags#Entities), так что вы можете добавить, например, что-то вроде: `ZOMBIE{IsBaby:1}` 

Примеры:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - MOB_AROUND distance:7 BLACKLIST(ZOMBIE`{CustomName:"Test Test"}`,ZOMBIE`{CustomName:"Miyamoto"}`) false BURN 3
    - MOB_AROUND distance:5 WHITELIST(ZOMBIE`{IsBaby:1}`) DAMAGE 20
    - MOB_AROUND distance:9 WHITELIST(WOLF`{Owner:"%player%"}`) HEAL 5
    - MOB_AROUND distance:9 WHITELIST(WOLF`{Owner:%player_uuid%}`) HEAL 5
```

:::warning
Вы можете вкладывать MOB\_AROUND в команды: MOB\_AROUND, IF, MOB\_NEAREST, ALL\_MOBS

В этом случае разделитель и плейсхолдеры меняются в зависимости от уровня вложенности.\

разделитель базовой команды : `<+>`

первая вложенная команда : `<+::step1>`

... : `<+::step2>` , `<+::step3>`, ...

\
базовый плейсхолдер : %around\_target%

первая вложенная команда : %around\_target::step1%

... : %around\_target::step2%, %around\_target::step3%, ...
:::

### MOB\_NEAREST

* Описание: нацеливается на ближайшего моба от игрока/цели.
* Параметры команды:
    * `{max accepted distance}`:  максимально допустимое расстояние до "сущности".
    * `{command(s)}`: команды, которые будут выполнены

:::tip
Вы можете добавить **несколько команд**! Используйте разделитель `<+>`

Пример: `minecraft:effect give .. <+> DELAY 5 <+> DAMAGE 5`
:::

:::info
**Плейсхолдеры:** плейсхолдеры те же, что и [Плейсхолдеры сущности](/tools-for-all-plugins-score/placeholders#entity-placeholders), но нужно заменить "player" на "around\_target"

Пример: %around\_target%, %around\_target\_uuid%
:::

* Пример:

Наносит урон ближайшему игроку

```yaml
- MOB_NEAREST 10 DAMAGE 5
```

:::warning
Вы можете вкладывать MOB\_NEAREST в команды: MOB\_AROUND, IF, MOB\_NEAREST, ALL\_MOBS

В этом случае разделитель и плейсхолдеры меняются в зависимости от уровня вложенности.\

разделитель базовой команды : `<+>`

первая вложенная команда : `<+::step1>`

... : `<+::step2>` , `<+::step3>`, ...

\
базовый плейсхолдер : %around\_target%

первая вложенная команда : %around\_target::step1%

... : %around\_target::step2%, %around\_target::step3%, ...
:::

### NEAREST

* Описание: нацеливается на ближайшего игрока от игрока/цели.
* Параметры команды:
    * `{max accepted distance}`: максимально допустимое расстояние до "цели".
    * `{command}`: команда, которая будет выполнена

:::tip
Вы можете добавить **несколько команд**! Используйте разделитель `<+>`

Пример: `SEND_MESSAGE &cYou will be damaged in 5 seconds <+> DELAY 5 <+> DAMAGE 5`
:::

:::info
**Плейсхолдеры:** плейсхолдеры те же, что и [Плейсхолдеры игрока](/tools-for-all-plugins-score/placeholders#player-placeholders), но нужно заменить "player" на "around\_target"

Пример: %around\_target%, %around\_target\_uuid%
:::

* Пример:

Наносит урон ближайшему игроку

```yaml
- NEAREST 8 DAMAGE 5
```

:::warning
Вы можете вкладывать NEAREST в команды: AROUND, IF, NEAREST, ALL\_PLAYERS

В этом случае разделитель и плейсхолдеры меняются в зависимости от уровня вложенности.\

разделитель базовой команды : `<+>`

первая вложенная команда : `<+::step1>`

... : `<+::step2>` , `<+::step3>`, ...

\
базовый плейсхолдер : %around\_target%

первая вложенная команда : %around\_target::step1%

... : %around\_target::step2%, %around\_target::step3%, ...
:::

### OPMESSAGE

* Описание: отправляет сообщение онлайн-игрокам с правами OP и в консоль
* Параметр команды:
  * `{text}`: текст для отправки
* Пример:

```yaml
- OPMESSAGE This is my debug message
```

### PARTICLE

* Описание: создаёт частицы в месте нахождения игрока/цели. [Список частиц](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/Particle.html)

* Параметры команды:
  * `{type}`: тип частицы (ЗАГЛАВНЫМИ БУКВАМИ)
  * `{quantity}`: количество создаваемых частиц
  * `{offset}`: радиус области вокруг игрока/цели, в которой могут появляться частицы
  * `{speed}`: насколько быстрыми или крупными будут частицы
* Пример:

```yaml
- PARTICLE FIREWORKS_SPARK 10 0.1 0.5
```

### REGAIN\_HEALTH

* Описание: восстанавливает вам заданное количество HP
* Параметр команды:
  * `{amount}`: количество HP, которое вы хотите получить
   * Поддерживаются отрицательные значения, если вы хотите нанести "истинный урон". 
* Пример:

```yaml
- REGAIN_HEALTH 10
- REGAIN_HEALTH -5
```

### REMOVE\_BURN

* Описание: тушит вас, если вы горите
* Без параметров команды
* Пример:

```yaml
- REMOVE_BURN
```

### REMOVE\_GLOW

* Описание: убирает эффект свечения определённого цвета у игрока | цели.
* Параметр команды:
 * `[color]`: (необязательно) (по умолчанию = WHITE) цвет, который нужно убрать. [Справочник цветов](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/ChatColor.html)
* Пример:

```yaml
- REMOVE_GLOW BLACK
```

### SET\_GLOW

* Описание: добавляет эффект свечения определённого цвета игроку | цели.
* Параметр команды:
 * `[color]`: (необязательно) (по умолчанию = WHITE) цвет, который нужно убрать. [Справочник цветов](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/ChatColor.html)
* Пример:

```yaml
- SET_GLOW BLACK
```

:::info
Совместимо с плагином TAB при использовании -> %score\_cmd-glow%
:::

### SET\_HEALTH

* Описание: устанавливает ваше здоровье на заданное значение
* Параметр команды:
  * `{amount}`: значение здоровья, которое нужно установить
* Пример:

```yaml
SET_HEALTH 10
```

### SET\_PITCH

* Описание: заставляет игрока смотреть под определённым углом pitch (-90/90 градусов, направление вверх-вниз)
* Параметры команды:
  * `{pitch_number}`: число, которое вы хотите указать. Плейсхолдеры тоже работают
  * `{keepVelocity}`: позволяет сохранить скорость игрока
* Пример:

```yaml
- SET_PITCH 0 false
- SET_PITCH %target_pitch% false
```

### SET\_YAW

* Описание: заставляет игрока смотреть под определённым углом yaw (360 градусов, направление влево-вправо)
* Параметры команды:
  * `{yaw_number}`: число, которое вы хотите указать. Плейсхолдеры тоже работают
  * `{keepVelocity}`: позволяет сохранить скорость игрока
* Пример:

```yaml
- SET_YAW 10 false
```

### SPIN

* Описание: вращает цель
* Параметры команды:
  * `{duration ticks}`: длительность вращения
  * `{velocity}`: скорость вращения
* Пример:

```yaml
- SPIN 20 1
```

:::info
В: как заморозить цели/игроков/мобов?

О: выполните, например, **`SPIN {duration} 0`**
:::

### STEAL

* Описание: крадёт предмет из инвентаря цели
* Параметры команды:
  * `{slot}`: -1 для основной руки. Справочник слотов смотрите ниже.
  * `[remove item]`: (необязательно) (по умолчанию = true)
* Пример:

```yaml
- STEAL 10
```

![](https://media.ssomar.com/m/docs-img-slots-info.png)

### STRIKELIGHTNING

* Описание: бьёт молнией без урона по тому, кто запускает команду
* Без параметров команды 
* Пример:

```yaml
- STRIKELIGHTNING
```

:::info
Это не то же самое, что команда smite из Essentials. Если вы хотите поразить молнией свои цели, поместите её в target commands или entity commands вместе с подходящими активаторами, например `PLAYER_CLICK_ON_PLAYER`.
:::

### STUN ENABLE/DISABLE

* Описание: включает или отключает оглушение для игрока (игрок ложится и не может двигать камерой)
* Команды:
  * STUN\_ENABLE
  * STUN\_DISABLE
* Пример:

```yaml
- STUN_ENABLE
- DELAY 5
- STUN_DISABLE
```

### TELEPORT

* Описание: телепортирует игрока/сущность в указанное место
* Параметры команды:
  * `{world}`: мир, в который нужно телепортировать
  * `{x}`: координата x места телепортации.
  * `{y}`: координата y места телепортации.
  * `{z}`: координата z места телепортации.
  * `[pitch]`: (необязательно) (по умолчанию = сохранить pitch игрока) pitch в месте телепортации
  * `[yaw]`: (необязательно) (по умолчанию = сохранить yaw игрока) yaw в месте телепортации
  * `[keepVelocity]`: (необязательно) (по умолчанию = true) позволяет не обнулять скорость игрока.
* Пример:

```yaml
- TELEPORT ApocalypseWorld 70 70 70
```

### TELEPORT\_ON\_CURSOR

* Описание: телепортирует вас на место, куда указывает ваш курсор
* Параметры команды:
  * `{range}`: на какое расстояние вы хотите телепортироваться
  * `{acceptAir}`: чтобы можно было телепортироваться даже в воздух, установите true
* Пример:

```yaml
- TELEPORT_ON_CURSOR 8 true
```

### TRANSFER\_ITEM

* Описание: перемещает предмет в инвентаре
* Параметры команды:
  * `{slot of launcher}`: слот перемещаемого предмета
  * `{slot of receiver}`: слот, в который попадёт предмет
  ![](https://media.ssomar.com/m/docs-img-slots-info.png)
* Пример:

```yaml
- TRANSFER_ITEM 38 40
```

### UNSAFE\_TELEPORT\_ON\_CURSOR

* Описание: телепортирует вас на место, куда указывает курсор, не учитывая, что вы можете оказаться в невозможных местах
* Параметр команды:
  * `[maxRange]`: (необязательно) (по умолчанию = 200) на какое расстояние вы хотите телепортироваться
* Пример:

```yaml
UNSAFE_TELEPORT_ON_CURSOR 20
```

### WORLD\_TELEPORT

* Описание: телепортирует в мир в те же координаты
* Параметр команды:
 * `{world}`: название мира, в который вы хотите телепортировать игрока/цель.
* Пример:

```yaml
- WORLD_TELEPORT spawn_end
```

## Команды анимации

* BREAK\_BOOTS\_ANIMATION
* BREAK\_CHESTPLATE\_ANIMATION
* BREAK\_HELMET\_ANIMATION
* BREAK\_LEGGINGS\_ANIMATION
* BREAK\_MAIN\_HAND\_ANIMATION
* BREAK\_OFF\_HAND\_ANIMATION
* HURT\_ANIMATION
* SWING\_MAIN\_HAND
* SWING\_OFF\_HAND
* TELEPORT\_ENDER\_ANIMATION
* TOTEM\_ANIMATION
