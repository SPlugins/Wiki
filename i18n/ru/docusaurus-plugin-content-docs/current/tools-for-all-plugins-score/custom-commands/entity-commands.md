---
description: >-
  Список команд для сущностей в ExecutableItems: параметры, описания и примеры,
  включая CHANGE_INTO_ITEM, HEAL, KILL, SET_AI и телепортацию.
source_hash: 20cc92d7a18a26a5
translated_at: '2026-12-04T21:23:52.526Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
import LinkPreview from '@site/src/components/LinkPreview';

# Команды для сущностей

:::tip
«Мультимировая» совместимость для ванильных команд.

`execute in <<NAME_OF_YOUR_WORLD>> run ...`

Пример: вы хотите призвать Zombie в мире SsomarWorld:

`execute in <<SsomarWorld>> run summon zombie 100 50 100`

Пример с плейсхолдером`:`

`execute in <<%entity_world%>> run summon zombie 100 50 100`
:::

:::info
Команды для сущностей поддерживают NPC из Citizens
:::

## Смешанные команды

Помимо следующего списка команд вы также можете использовать:

<LinkPreview
  url="docs/tools-for-all-plugins-score/custom-commands/mixed-commands-player-and-entity"
  title="Mixed commands (Compatible with Player and Entity)"
/>

Эти команды можно использовать как в командах, связанных с игроком, ИЛИ в командах, связанных с сущностью.

## Кастомные команды

_В алфавитном порядке_

### ANGRY\_AT

* Информация: Устанавливает целью сущности конкретный UUID
* Параметр команды:
  * `{entityUUID}`: UUID сущности-цели
* Пример:

```
- ANGRY_AT entityUUID:%player_uuid%
# To reset the angry set null
- ANGRY_AT entityUUID:null
```

### AWARENESS

* Информация: Определяет, осознаёт ли моб окружающую обстановку. Неосознающие мобы по-прежнему двигаются, если их толкнуть, атаковать и т. д., но не двигаются и не совершают никаких действий самостоятельно. У неосознающих мобов также могут быть отключены другие не уточнённые модели поведения, например утопление.

:::info
работает только на версиях 1.16.5+
:::

* Параметр команды:
  * `{value}`: true или false
* Пример:

```
- AWARENESS value:true
```

### CHANGE\_INTO\_ITEM

* Информация: Заменяет выброшенный предмет (сущность предмета на земле или в воздухе) на ванильный предмет или ExecutableItem. Сущность остаётся той же, меняется только предмет, который она несёт.
* Создана для активатора `PLAYER_FISH_FISH` плагина ExecutableItems: там сущность, на которую нацелена `entityCommands`, является пойманным предметом. Она заменяется до того, как предмет будет вытащен, поэтому игрок сохраняет обычную анимацию рыбалки и получает ваш предмет вместо рыбы. Не нужны ни `/ei give`, ни `DELAYTICK`, ни `data merge`.
  * В ExecutableEvents (каждая удочка на сервере) укажите её в `targetEntityCommands` у `PLAYER_FISH_FISH`.
* Параметры команды:
  * `item`: Материал (`DIAMOND`) или id ExecutableItem (`my_custom_fish`).
  * `amount`: (Необязательно) Количество нового предмета. По умолчанию: 1
* Пример:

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
* Если ExecutableItem и материал имеют одинаковое название, используется ExecutableItem. Напишите `EI:my_id`, чтобы принимался только ExecutableItem.
* ExecutableItem создаётся для игрока, который запустил активатор (владелец, плейсхолдеры предмета).
* Команда ничего не делает, если целевая сущность не является выброшенным предметом (моб, игрок и т. д.), и выводит сообщение в консоль, если `item` не является ни материалом, ни загруженным ExecutableItem.
* Полный пример со случайной таблицей добычи: [Кастомная добыча при рыбалке](/executableitems/questions-or-guides/methods-or-template/custom-fishing-loot)
:::

### CHANGE\_TO

* Информация: Заменяет моба сущностью другого типа. Текущая скорость сущности сохраняется.
  * Можно указать [EntityType](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/entity/EntityType.html)
  * Или пример определения сущности: `{HasVisualFire:1b,id:"minecraft:bee"}` (1.21.+)
  * Или ID MythicMob
* Параметр команды:
  * `{entity}`: Спецификация сущности
* Пример:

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

* Информация: Выбрасывает Executable Item в позиции сущности
* Параметры команды:
  * `{id}`: id предмета ExecutableItem
  * `{quantity}`: Количество executable item, которое будет выброшено
  * `[owner]`: (Необязательно) Владелец выброшенного предмета (ник игрока или UUID)
  * `[itemdata]`: (Необязательно) Настройки данных предмета, содержащие:
    * `Usage`: Задаёт значение использований
    * `Variables`: Задаёт пользовательские переменные (формат: `{key:value}`)
    * `Durability`: Задаёт значение прочности
* Пример:

```
- DROPEXECUTABLEITEM ElytraTrail 1
- DROPEXECUTABLEITEM id:ElytraTrail amount:1 owner:Special70 itemdata:Usage:50,Variables:{level:5}
```

### DROPEXECUTABLEBLOCK

* Информация: Выбрасывает Executable Block в позиции сущности
* Параметры команды:
  * `{id}`: id предмета ExecutableBlock
  * `{quantity}`: Количество executable block, которое будет выброшено
* Пример:

```
- DROPEXECUTABLEBLOCK House 1
```

### DROPITEM

* Информация: Выбрасывает предмет в позиции сущности
* Параметры команды:
  * `{material}`: Тип предмета. [Справка](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/Material.html) **(ДОЛЖЕН БЫТЬ ЗАГЛАВНЫМИ БУКВАМИ)**
  * `{quantity}`: Количество предметов, которое будет выброшено
* Пример:

```
- DROPITEM DIAMOND 1
```

### HEAL

* Информация: Лечит сущность на указанное количество здоровья, если оно не указано, сущность будет вылечена полностью.
* Параметр команды:
  * `{amount}`: Количество восстанавливаемого здоровья
* Пример:

```
# Full heal
- HEAL
# Amount specific heal
- HEAL amount:5
# Remove heal
- HEAL amount:-5
```

### KILL

* Информация: Убивает моба без анимации смерти
* Без параметров команды
* Пример:

```
- KILL
```

### PLAYER\_RIDE\_ON\_ENTITY

* Информация: Заставляет игрока сесть верхом на целевую сущность.
* Параметры команды:
  * `{control}`: true/false, можно ли управлять сущностью вручную
  * `{speed}`: с какой скоростью сущность может двигаться, пока вы на ней едете
* Пример:

```yaml
- PLAYER_RIDE_ON_ENTITY control:true speed:1.0
```

### SET\_AI

* Информация: Устанавливает состояние ИИ сущности
* Параметры команды:
  * `{value}`: true, чтобы включить ИИ сущности, и false, чтобы отключить.
* Пример:

```
- SET_AI value:false
```

### SET\_ADULT

* Информация: Переводит сущность во «взрослое» состояние
* Без параметров команды
* Пример:

```
- SET_ADULT
```

* Пример ситуации:
  * Если эта команда будет выполнена на цыплёнке, он превратится во взрослую курицу.

### SET\_BABY

* Информация: Переводит сущность в «детское» состояние
* Без параметров команды
* Пример:

```
- SET_BABY
```

* Пример ситуации:
  * Если эта команда будет выполнена на взрослой курице, она превратится в цыплёнка.

### SET\_ENTITY\_NAME

* Информация: Принудительно задаёт имя сущности
* Параметр команды:
  * `{name}`: новое имя сущности
* Пример:

```
- SET_ENTITY_NAME name:&6Final &cBoss
```

### SHEAR

* Информация: Стрижёт сущность
* Без параметров команды
* Пример:

```
- SHEAR
```

### TELEPORT\_ENTITY\_TO\_PLAYER

* Информация: Телепортирует сущность к пользователю предмета
* Без параметров команды
* Пример:

```
- TELEPORT_ENTITY_TO_PLAYER
```

### TELEPORT\_PLAYER\_TO\_ENTITY

* Информация: Телепортирует пользователя предмета к сущности
* Без параметров команды
* Пример:

```
- TELEPORT_PLAYER_TO_ENTITY
```

### TELEPORT\_POSITION

* Информация: Телепортирует сущность в указанную позицию
* Параметры команды:
  * `{x}`: Координата X
  * `{y}`: Координата Y
  * `{z}`: Координата Z
* Пример:

```
- TELEPORT_POSITION x:%target_x% y:%target_y% z:%target_z%
```
