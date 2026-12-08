---
description: >-
  Обзор функций блоков ExecutableBlocks: активаторы, базовые настройки,
  контейнеры, печи, воронки, улья, дисплеи и другие параметры блоков.
source_hash: 38e8949ad82d8da7
translated_at: '2026-12-04T21:23:49.673Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
import CustomTag from '@site/src/components/CustomTag';

# Функции блоков

Премиум-функции отмечены тегом: <CustomTag type="premium" />


## Активаторы

* Очень важные функции, позволяющие добавлять способности вашим блокам
* Отдельная вики по этой функции: [Список активаторов EB](/executableblocks/configurations/activator-configuration/list-of-the-activators.md) и [Функции активаторов EB](/executableblocks/configurations/activator-configuration/activators-features.md)


## Базовые настройки

### CreationType

* Способ создания EB
  * BASIC\_CREATION
  * DISPLAY\_CREATION
  * IMPORT FROM EI
  * IMPORT FROM ITEMSADDER
  * IMPORT FROM NEXO
  * IMPORT FROM ORAXEN

### MATERIAL

* Информация: базовый предмет Minecraft для исполняемого блока. [Material](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/Material.html)
  * Дополнительно: предмет должен быть блоком, который можно поставить.

```yaml
material: DIRT
```

:::info
Спавнеры поддерживаются! Если вы хотите задать тип для своего спавнера, добавьте:

`spawnerType: CHICKEN`

[Список EntityType](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/entity/EntityType.html)
:::


### DISPLAYNAME

* Информация: название блока
* Пример: 

```yaml
name: '&cEpic Sword'
```

### LORE

* Информация: описание (lore) блока
* Пример:

```yaml
lore:
- §6>> §e----------- §6<<
- §aClick on this block
- §awhen it is placed !
- §aand see the custom structures !
- §6>> §e----------- §6<<
```

* Плейсхолдеры, которые можно использовать в lore: %player%, [%usage%](block-features.md#hide-usage-1.14+) и т. д.

### DROP BLOCK IF IT IS BROKEN

* Информация: определяет, можно ли получить ваш Executable Block, сломав его
* Пример: 

```yaml
dropBlockIfItIsBroken: true
```

* Обязательно: НЕТ (по умолчанию: true)

### DROP BLOCK IF IT IS BURNS

* Информация: определяет, можно ли получить ваш Executable Block, сломав его
* Пример: 

```yaml
dropBlockWhenItBurns: true
```

* Обязательно: НЕТ (по умолчанию: true)

### DROP BLOCK WHEN IT EXPLODES

* Информация: определяет, можно ли получить ваш Executable Block, если он будет уничтожен любым взрывом
* Пример:

```yaml
dropBlockWhenItExplodes: true
```

* Обязательно: НЕТ (по умолчанию: true)

### DROP TYPE

* Информация: выберите тип выпадения блока EB
* Типы выпадения:
  * IN\_THE\_INVENTORY
  * ON\_THE\_GROUND

### ONLY BREAKABLE WITH EI

* Информация: требует, чтобы в основной или второй руке находился как минимум нужный Executable Item, иначе исполняемый блок не сломать
* Пример:

```yaml
onlyBreakableWithEI:
- firework
```

* Обязательно: НЕТ (по умолчанию: пусто)

### CANBEMOVED

* Информация: определяет, можно ли перемещать блок с помощью поршня.
* Пример:

```yaml
canBeMoved: false
```

### EXECUTABLE ITEMS ID

* Информация: по сути, это опция, позволяющая синхронизировать ваш исполняемый блок с исполняемым предметом.
  * Дополнительно: исполняемый блок копирует название, материал и lore исполняемого предмета, поэтому при попытке изменить название, материал или lore блока EB ничего не изменится. Чтобы изменения применились в EB, нужно изменить название, материал и lore в EI
* Пример: 

```yaml
executableItem: hack
```

* Обязательно: НЕТ

## Функции заголовка <CustomTag type="premium" />

В Minecraft 1.20.4 и выше заголовок является текстовым дисплеем самой игры: плагин голограмм не нужен. Чтобы вместо этого использовать [DecentHolograms](https://www.spigotmc.org/resources/96927/), [HolographicDisplays](https://dev.bukkit.org/projects/holographic-displays) или [CMI](https://www.spigotmc.org/resources/3742/), укажите `hologramsPlugin` в [конфиге SCore](/tools-for-all-plugins-score/score/general-config.md). В более старых версиях необходим один из этих трёх плагинов.

### ACTIVE TITLE 

* Информация: определяет, будет ли включена голограмма заголовка
* Пример:

```yaml
activeTitle: false
```

* Обязательно: НЕТ

### TITLE NAME 

* Информация: отображаемый текст голограммы
* Пример: 

```yaml
title: '&7&oDefault title'
```

* (С HolographicDisplay) В заголовке можно отображать предмет, используя ITEM::MATERIAL

```yaml
title: 
- '&7&oDefault title'
- 'ITEM::DIAMOND'
```

* Обязательно: НЕТ

### TITLE ADJUSTMENT 

* Информация: насколько выше или ниже смещается голограмма заголовка по высоте
* Пример:

```yaml
titleAdjustment: 0.5
```

* Обязательно: НЕТ
  * Дополнительно: положительное число для смещения вверх, отрицательное для смещения вниз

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

## Настройки пользовательского использования

#### USAGE

* Информация: значение, определяющее, сколько раз можно использовать блок. В основном применяется для функции изменения usage в активаторах.
* Пример: 

```yaml
usage: 0
```

Для бесконечного использования блока:

```yaml
usage: -1
```

* Обязательно: НЕТ (по умолчанию: 0)

:::info
usage: 0 равно usage:1, но текст "Remaining use:..." в lore отображаться не будет.
:::

## Функции контейнеров

:::info
Фильтры предметов корректно поддерживают тег `{CUSTOMODELDATA:X}`, поэтому вы можете создать воронку, которая забирает только предмет с определённой текстурой
:::

### whitelistMaterials

* Здесь вы можете добавить список материалов, которые можно помещать внутрь вашего блока

```
containerFeatures:
  whitelistMaterials:
  - DIRT
```

### blacklistMaterials

* Здесь вы можете добавить список материалов, которые нельзя помещать внутрь вашего блока

```
containerFeatures:
  blacklistMaterials:
  - STONE
```

:::info
В случае ВОРОНОК whitelist и blacklist ограничивают предметы, которые воронка может забирать.
:::

### isLocked

* Заблокирован ли контейнер

### lockedName

* Если контейнер заблокирован, нужно указать название ключа

```
containerFeatures:
  isLocked: true
  lockedName: ThisIsMyKey
```

### inventoryTitle

* Заголовок инвентаря контейнера 

```
containerFeatures:
  inventoryTitle: INVENTORY TITLE
```

## Функции печи <CustomTag type="premium" />

### furnaceSpeed

* Позволяет настроить скорость вашей печи.
* Пример:

```
furnaceFeatures:
  furnaceSpeed: 2.0
```

:::info
По умолчанию -> 1

В 2 раза быстрее стандартной скорости -> 2

Вполовину медленнее стандартной скорости -> 0.5
:::

### infiniteFuel

* Блок не требует топлива для работы

```
furnaceFeatures:
  infiniteFuel: true
```

### infiniteVisualLit

* Блок выглядит так, будто он горит

```
furnaceFeatures:
  infiniteVisualLit: true
```

### fortuneMultiplier

* Множитель результата.

```
furnaceFeatures:
  fortuneMultiplier: 5
```

:::info
Значение может быть отрицательным, чтобы убирать предметы из хранилища результата.
:::

### fortuneChance

* Шанс срабатывания fortune

```
furnaceFeatures:
  fortuneChance: 0.95
```

## Функции направления

### forceBlockFaceOnPlace

* Заставляет блок устанавливаться в определённом направлении
* Пример:

```
directionalFeatures:
  forceBlockFaceOnPlace: true
```

### blockFaceOnPlace

* Задаёт сторону блока при его установке
* Пример:

```
directionalFeatures:
  forceBlockFaceOnPlace: true
  blockFaceOnPlace: NORTH
```

:::info
`blockFaceOnPlace` применяется только тогда, когда `forceBlockFaceOnPlace` равно `true`. Без этого блок сохраняет направление, с которым он был поставлен. Эти опции поворачивают только направленные блоки (блоки с `facing`).

Команда [/eb place](/executableblocks/commands-and-permissions#place-an-eb-at-a-specific-position) тоже может принимать направление, и оно имеет приоритет над этими опциями.
:::

## Функции улья <CustomTag type="version" version="1.15" /> {#beehive-features}

Предварительно заполняет улей или пчелиное гнездо при его установке. Только для ExecutableBlocks, материал которых `BEEHIVE` или `BEE_NEST` (созданных с помощью `BASIC_CREATION` или `IMPORT_FROM_EXECUTABLE_ITEMS`); для остальных блоков опции ничего не делают. В игровом редакторе кнопка отображается только для этих двух материалов.

Обе опции необязательны: если ни одна из них не задана, блок не изменяется, и в конфиге ничего не записывается.

### honeyLevel

* Информация: уровень мёда в установленном блоке, от `0` (пусто) до `5` (полон, мёд можно собирать). Не задано: уровень мёда не изменяется.

### bees

* Информация: количество пчёл, помещаемых в установленный блок. Не задано или `0`: пчёл нет. По умолчанию улей вмещает 3 пчелы, лишние пчёлы не добавляются.

* Пример:

```yaml
material: BEE_NEST
beehiveFeatures:
  honeyLevel: 5
  bees: 2
```

:::tip
С помощью [активатора LOOP и `loopTimerPerBlock: true`](/executableblocks/configurations/activator-configuration/list-of-the-activators#loop-) собранное пчелиное гнездо можно поставить снова (и, следовательно, заполнить снова) через фиксированное время после его установки.
:::

## Функции варочной стойки <CustomTag type="premium" />

### brewingStandSpeed

* Позволяет настроить скорость вашей варочной стойки (brewingStand)
* Пример:

```
brewingStandFeatures:
  brewingStandSpeed: 1.0
```

:::info
По умолчанию -> 1

В 2 раза быстрее стандартной скорости -> 2

Вполовину медленнее стандартной скорости -> 0.5
:::

## Функции воронки <CustomTag type="premium" />

### amountItemsTransferred

* Позволяет настроить количество предметов, передаваемых при каждой передаче воронки.
* Применяется как тогда, когда воронка отправляет предметы в контейнер, на который она направлена, так и (начиная с 26.11) когда она забирает предметы из контейнера над ней.
* Пример:

```yaml
hopperFeatures:
  amountItemsTransferred: 5
```

## Функции дисплея

### Material

* Материал предмета, который будет отображаться
* Пример:

```
DisplayFeatures:
  material: PAPER
```

### Custom model data

* Custom model data материала, который будет отображаться
* Пример:

```
DisplayFeatures:
  customModelData: 3
```

### Scale

* Масштаб дисплея
* Пример:

```
DisplayFeatures:
  scale: 1
```

### aligned

* Если вы хотите, чтобы дисплей был выровнен
* Пример:

```
DisplayFeatures:
```
aligned: false

### customPitch

* Выберите пользовательский pitch
* Пример:

```
DisplayFeatures:
  customPitch: 1
```

### customY

* Выберите пользовательскую координату Y
* Пример:

```
DisplayFeatures:
  customY: 1.0
```

### Glow

* Светится или нет
* Пример:

```
DisplayFeatures:
  glow: false
```

### Функции зоны взаимодействия

* Ширина дисплея
* Высота дисплея
* Есть ли коллизия или нет
* Пример:

```
DisplayFeatures:
  InteractionZoneFeatures:
    width: 1.0
    height: 1.0
    isCollidable: false
```

### Click to break

* Количество кликов, необходимое для разрушения созданного дисплея
* Пример:

```
DisplayFeatures:
  clickToBreak: 3
```

## Chiseled Bookshelf

### occupiedSlots

* Задаёт, в каких слотах (индексы 0-5) будет находиться книга

```
chiseledBookshelfFeatures:
  occupiedSlots:
  - '2'
  - '5'
```

## Отмена

### cancelLiquidDestroy

* Информация: отменяет уничтожение семян и голов игроков водой или лавой
* Пример: 

```
cancelLiquidDestroy: true
```
