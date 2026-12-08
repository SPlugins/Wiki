---
description: >-
  本页介绍 ExecutableBlocks
  插件中自定义方块的全部功能与配置选项，包括激活器、基础设置、掉落规则、标题全息、容器、熔炉、蜂巢、酿造台、漏斗、方向、展示实体、雕纹书架和取消液体破坏，并附有详细的配置示例供你参考，帮助你快速上手。
source_hash: 38e8949ad82d8da7
translated_at: '2026-12-04T21:42:48.441Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
import CustomTag from '@site/src/components/CustomTag';

# 方块功能

高级功能带有以下标签：<CustomTag type="premium" />


## 激活器

* 非常重要的功能，可让你为方块添加各种能力
* 该功能的专门 Wiki：[EB Activators list](/executableblocks/configurations/activator-configuration/list-of-the-activators.md) 和 [EB Activators features](/executableblocks/configurations/activator-configuration/activators-features.md)


## 基础设置

### CreationType

* 创建 EB 的方式
  * BASIC\_CREATION
  * DISPLAY\_CREATION
  * IMPORT FROM EI
  * IMPORT FROM ITEMSADDER
  * IMPORT FROM NEXO
  * IMPORT FROM ORAXEN

### MATERIAL

* 说明：Executable Block 的基础 Minecraft 物品。[Material](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/Material.html)
  * 补充说明：该物品必须是可放置的方块。

```yaml
material: DIRT
```

:::info
它支持刷怪笼！如果你想为刷怪笼指定类型，请添加：

`spawnerType: CHICKEN`

[EntityType list](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/entity/EntityType.html)
:::


### DISPLAYNAME

* 说明：方块的名称
* 示例：

```yaml
name: '&cEpic Sword'
```

### LORE

* 说明：方块的 lore
* 示例：

```yaml
lore:
- §6>> §e----------- §6<<
- §aClick on this block
- §awhen it is placed !
- §aand see the custom structures !
- §6>> §e----------- §6<<
```

* 可在 lore 中使用的占位符：%player%、[%usage%](block-features.md#hide-usage-1.14+) 等。

### DROP BLOCK IF IT IS BROKEN

* 说明：是否允许通过破坏来获得你的 Executable Block
* 示例：

```yaml
dropBlockIfItIsBroken: true
```

* 必填：否（默认值：true）

### DROP BLOCK IF IT IS BURNS

* 说明：是否允许通过破坏来获得你的 Executable Block
* 示例：

```yaml
dropBlockWhenItBurns: true
```

* 必填：否（默认值：true）

### DROP BLOCK WHEN IT EXPLODES

* 说明：是否允许在 Executable Block 被任何爆炸摧毁时获得它
* 示例：

```yaml
dropBlockWhenItExplodes: true
```

* 必填：否（默认值：true）

### DROP TYPE

* 说明：选择 EB 方块的掉落类型
* 掉落类型：
  * IN\_THE\_INVENTORY
  * ON\_THE\_GROUND

### ONLY BREAKABLE WITH EI

* 说明：要求至少在主手或副手中持有所需的 Executable Item，才能破坏该 Executable Block
* 示例：

```yaml
onlyBreakableWithEI:
- firework
```

* 必填：否（默认值：空）

### CANBEMOVED

* 说明：方块是否可以被活塞推动。
* 示例：

```yaml
canBeMoved: false
```

### EXECUTABLE ITEMS ID

* 说明：这个选项基本上可以让你把 Executable Block 与 Executable Item 同步。
  * 补充说明：Executable Block 会复制 Executable Item 的名称、材质和 lore，因此当你尝试编辑 EB 的名称、材质或 lore 时，不会有任何变化。你必须编辑 EI 的名称、材质和 lore，EB 中的更改才会生效
* 示例：

```yaml
executableItem: hack
```

* 必填：否

## Title 功能 <CustomTag type="premium" />

在 Minecraft 1.20.4 及以上版本中，标题是游戏自带的文本展示实体：无需任何全息插件。如果想改用 [DecentHolograms](https://www.spigotmc.org/resources/96927/)、[HolographicDisplays](https://dev.bukkit.org/projects/holographic-displays) 或 [CMI](https://www.spigotmc.org/resources/3742/)，请在 [SCore 配置](/tools-for-all-plugins-score/score/general-config.md)中设置 `hologramsPlugin`。在更旧的版本中，必须安装这三个插件之一。

### ACTIVE TITLE 

* 说明：是否启用标题全息
* 示例：

```yaml
activeTitle: false
```

* 必填：否

### TITLE NAME 

* 说明：全息显示的文本
* 示例：

```yaml
title: '&7&oDefault title'
```

* （使用 HolographicDisplay 时）你可以在标题中显示物品，格式为 ITEM::MATERIAL

```yaml
title: 
- '&7&oDefault title'
- 'ITEM::DIAMOND'
```

* 必填：否

### TITLE ADJUSTMENT 

* 说明：标题全息的高度调整幅度
* 示例：

```yaml
titleAdjustment: 0.5
```

* 必填：否
  * 补充说明：正数表示向上，负数表示向下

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

## 自定义使用次数设置

#### USAGE

* 说明：可使用的次数。主要用于激活器的使用次数修改功能。
* 示例：

```yaml
usage: 0
```

无限次使用的方块：

```yaml
usage: -1
```

* 必填：否（默认值：0）

:::info
usage: 0 等同于 usage:1，但不会在 lore 中显示文本 "Remaining use:..."。
:::

## 容器功能

:::info
物品过滤器能够正确支持标签 `{CUSTOMODELDATA:X}`，因此你可以创建只接收具有特定材质的物品的漏斗
:::

### whitelistMaterials

* 在这里你可以添加允许放入方块中的材质列表

```
containerFeatures:
  whitelistMaterials:
  - DIRT
```

### blacklistMaterials

* 在这里你可以添加不允许放入方块中的材质列表

```
containerFeatures:
  blacklistMaterials:
  - STONE
```

:::info
对于漏斗（HOPPERS），白名单和黑名单会限制漏斗可以吸取的物品。
:::

### isLocked

* 容器是否被锁定

### lockedName

* 如果容器被锁定，你需要设置钥匙的名称

```
containerFeatures:
  isLocked: true
  lockedName: ThisIsMyKey
```

### inventoryTitle

* 容器的物品栏标题

```
containerFeatures:
  inventoryTitle: INVENTORY TITLE
```

## 熔炉功能 <CustomTag type="premium" />

### furnaceSpeed

* 可以自定义熔炉的速度。
* 示例：

```
furnaceFeatures:
  furnaceSpeed: 2.0
```

:::info
默认 -> 1

默认速度的 2 倍 -> 2

默认速度的一半 -> 0.5
:::

### infiniteFuel

* 让方块无需燃料即可运行

```
furnaceFeatures:
  infiniteFuel: true
```

### infiniteVisualLit

* 让方块看起来处于点燃状态

```
furnaceFeatures:
  infiniteVisualLit: true
```

### fortuneMultiplier

* 产出结果的倍率。

```
furnaceFeatures:
  fortuneMultiplier: 5
```

:::info
它可以为负数，用于从产出存储中移除物品。
:::

### fortuneChance

* 时运生效的几率

```
furnaceFeatures:
  fortuneChance: 0.95
```

## 方向功能

### forceBlockFaceOnPlace

* 强制方块在放置时朝向特定方向
* 示例：

```
directionalFeatures:
  forceBlockFaceOnPlace: true
```

### blockFaceOnPlace

* 设置方块在放置时的朝向
* 示例：

```
directionalFeatures:
  forceBlockFaceOnPlace: true
  blockFaceOnPlace: NORTH
```

:::info
`blockFaceOnPlace` 仅在 `forceBlockFaceOnPlace` 为 `true` 时生效。否则，方块会保持放置时的方向。这些选项只会作用于有方向的方块（带有 `facing` 的方块）。

命令 [/eb place](/executableblocks/commands-and-permissions#place-an-eb-at-a-specific-position) 也可以带上方向，其优先级高于这些选项。
:::

## 蜂巢功能 <CustomTag type="version" version="1.15" /> {#beehive-features}

在放置蜂箱或蜂巢时预先填充内容。仅适用于材质为 `BEEHIVE` 或 `BEE_NEST`（通过 `BASIC_CREATION` 或 `IMPORT_FROM_EXECUTABLE_ITEMS` 创建）的 ExecutableBlocks，这些选项对其他方块不起作用。在游戏内编辑器中，该按钮只会在这两种材质下显示。

两个选项都是可选的：如果都没有设置，则不会修改方块，配置中也不会写入任何内容。

### honeyLevel

* 说明：放置后方块的蜂蜜等级，范围从 `0`（空）到 `5`（满，可以采集蜂蜜）。未设置时：不会修改蜂蜜等级。

### bees

* 说明：放入放置后方块中的蜜蜂数量。未设置或为 `0` 时：没有蜜蜂。蜂箱默认容纳 3 只蜜蜂，多出的蜜蜂不会被加入。

* 示例：

```yaml
material: BEE_NEST
beehiveFeatures:
  honeyLevel: 5
  bees: 2
```

:::tip
通过[带有 `loopTimerPerBlock: true` 的 LOOP 激活器](/executableblocks/configurations/activator-configuration/list-of-the-activators#loop-)，被采集过的蜂巢可以在放置后经过固定时间再次被放置（从而再次被填充）。
:::

## 酿造台功能 <CustomTag type="premium" />

### brewingStandSpeed

* 可以自定义酿造台的速度
* 示例：

```
brewingStandFeatures:
  brewingStandSpeed: 1.0
```

:::info
默认 -> 1

默认速度的 2 倍 -> 2

默认速度的一半 -> 0.5
:::

## 漏斗功能 <CustomTag type="premium" />

### amountItemsTransferred

* 可以自定义漏斗每次传输的物品数量。
* 它既适用于漏斗向其所面对的容器推送物品的情况，也适用于（自 26.11 起）漏斗从上方容器拉取物品的情况。
* 示例：

```yaml
hopperFeatures:
  amountItemsTransferred: 5
```

## 展示功能

### Material

* 将要展示的物品的材质
* 示例：

```
DisplayFeatures:
  material: PAPER
```

### Custom model data

* 将要展示的材质的 Custom model data
* 示例：

```
DisplayFeatures:
  customModelData: 3
```

### Scale

* 展示实体的缩放
* 示例：

```
DisplayFeatures:
  scale: 1
```

### aligned

* 是否让展示实体对齐
* 示例：

```
DisplayFeatures:
```
aligned: false

### customPitch

* 选择自定义俯仰角
* 示例：

```
DisplayFeatures:
  customPitch: 1
```

### customY

* 选择自定义 Y 值
* 示例：

```
DisplayFeatures:
  customY: 1.0
```

### Glow

* 是否发光
* 示例：

```
DisplayFeatures:
  glow: false
```

### 交互区域功能

* 展示实体的宽度
* 展示实体的高度
* 是否可碰撞
* 示例：

```
DisplayFeatures:
  InteractionZoneFeatures:
    width: 1.0
    height: 1.0
    isCollidable: false
```

### Click to break

* 破坏该展示创建物所需的点击次数
* 示例：

```
DisplayFeatures:
  clickToBreak: 3
```

## 雕纹书架

### occupiedSlots

* 设置哪些槽位（索引 0-5）中放有书

```
chiseledBookshelfFeatures:
  occupiedSlots:
  - '2'
  - '5'
```

## 取消

### cancelLiquidDestroy

* 说明：取消水或岩浆对种子、玩家头颅的破坏
* 示例：

```
cancelLiquidDestroy: true
```
