---
description: >-
  ExecutableItems 物品功能完整列表：了解如何配置物品的激活器、名称、Lore、附魔、属性、耐久、Custom model
  data、Hiders、Usage、变量、物品识别、Food、Consumable、Tool Rules、冷却以及各类特殊物品的专属设置。
source_hash: c5f39c19c8bc6025
translated_at: '2026-12-04T21:40:43.393Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
import CustomTag from '@site/src/components/CustomTag';

# 物品功能

物品功能列表，这些是你在物品上首先应该设置的内容。

高级功能带有以下标签：<CustomTag type="premium" />

### Activators

* 非常重要的功能，可为你的物品添加各种能力
* 此功能的专属 Wiki：[EI Activators list](../activator-configuration/list-of-the-activators.md) 和 [EI Activators features](/executableitems/configurations/activator-configuration/activators-features.md)


### 物品的 Material

* 说明：Executable Item 所使用的 Minecraft 物品的 material
* 示例：如果我希望 ExecutableItem 的基础物品为 DIAMOND，则写法如下

```yaml
material: DIAMOND
```

* 你可以通过此链接查看 material 列表信息：[Material list](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/Material.html)
* 如果你想把自定义头颅设置为物品的 material，请查看此链接：[Head settings](/executableitems/configurations/item-configuration/item-features#head-settings)。

### 物品的名称或 DisplayName

* 说明：物品的显示名称，即可见的名称。
* 示例：如果我希望物品的显示名称是红色标题 "Epic Sword"，则写法如下

```yaml
name: '&cEpic Sword'
```

* 如果你想在显示名称中使用 HEX 颜色，可以这样做：
  * 你需要前往一个可以帮助你选择颜色并获取十六进制颜色代码的网站。我们推荐 [https://htmlcolorcodes.com/](https://htmlcolorcodes.com/)
  * 然后选择你喜欢的颜色，并记下或复制它的十六进制颜色代码。[参考](https://imgur.com/a/tNWtA0a)
  * 拿到该十六进制颜色代码后，你需要在开头加上 "#"，并把它放在你想要着色的文字之前。#\<HEX\_COLOR\_CODE>\<What you want to color>
  * 最终你会得到类似 **`#DB6725&lPractice`** 的内容，它会以你所选的颜色[在游戏中](https://imgur.com/a/7umxduF)显示。

### 物品的 Lore 或描述

* 说明：物品的 Lore 或描述
* 示例：

```yaml
lore:
- '&7Insta-Boom Bomb'
- ''
- '&f&lABILITIES:'
- '&f&l - &a&lInsta-Boom &f&l(&3&lRIGHT-CLICK&f&l)'
- '&fRight-Click on a block to use. Can only'
- '&fharvest blocks mined using your bare hands.'
- '&fBlows up a 5x5x5 area from where you used'
- '&fthe bomb. Will mostly blow up the type of block'
- '&fthat you clicked and sometimes the blocks around it.'
```

* 你可以在 Lore 中使用占位符。请注意：如果你在插件之外使用占位符，之后又向 Lore 添加了新的内容（例如自定义附魔、自定义文本），那么一旦其中某个占位符刷新，所有在 Ssomar 插件之外添加的内容都会被删除。为避免这种情况，你需要不刷新 Lore，但这意味着占位符不会被更新。你需要自行选择更适合的方式。总结：Lore 中有额外内容就意味着不刷新，也就意味着 Lore 中不要使用 EI 的自定义占位符。

:::info
若想在 Lore 行之间留出空行，可以在配置文件中添加 ''。如果你是通过自定义 GUI 在 Minecraft 内编辑 Lore，则需要使用 '\&f'。
:::

:::info
免费版 ExecutableItems 中有一行 "Made with ExecutableItems"：它无法移除，这是将物品数量上限从 25 提高到 500 的更新所对应的代价。
:::

### 发光效果（附魔光效）

* 说明：布尔值，用于选择是否让 executable item 拥有发光/附魔光效的外观。
* 示例：

```yaml
glow: true
```

### 禁用附魔光效 <CustomTag type="version" version="1.20.5" />

* 说明：布尔值，即使物品已被附魔，也强制让它不显示发光效果。
* 示例：

```yaml
disableEnchantGlow : true
```

:::info
提示：你也可以移除某些原版物品的发光效果，例如下界之星。
:::

### 在物品 Lore 中显示条件

* 说明：允许你在物品的 Lore 中显示条件。
* 示例：

```yaml
displayConditions:
  playerConditions:
    ifSneaking: true
  worldConditions: {}
  itemConditions: {}
  placeholdersConditions: {}
  enableFeature: true
```

### 物品的耐久

* 说明：选择物品的耐久值。
  * 对于 1.20.5 及以下版本：耐久值必须小于或等于所选物品的原版最大耐久。
  * 示例：
```yaml
durability: 150
```
  * 对于 1.20.5++ 版本：耐久选项可以自定义，从而启用新功能，例如让 ExecutableItem 的使用次数与耐久值同步，并允许设置自定义最大耐久。
  * 示例：
```yaml
isDurabilityBasedOnUsage: true
maxDurability: 20 
durability: 19
```

### 物品的附魔

* 说明：设置 executable item 在被给予时初始拥有的附魔。
* 示例：

```yaml
enchantments:
  enchantment1: #ID Of this enchantment, you can add as many as you want
    enchantment: sharpness
    level: 1
```

### Unbreakable

* 说明：布尔值，用于选择 executable item 是否不可破坏
* 示例：

```yaml
unbreakable: true
```

### Attributes <CustomTag type="version" version="1.12" />

* 说明：你可以选择 ExecutableItem 的属性。
  * `attribute`：属性的类型。列表见此处：[Attribute list](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/attribute/Attribute.html)
  * `uuid`：Minecraft 分配属性修饰符所需的代码。你可以忽略它。
  * `name`：Attribute Modifier 的显示名称。它便于你记录该修饰符的作用，除了在 GUI 中显示之外不会产生任何影响。
  * `operation`：AttributeModifier 所执行的运算类型。列表见此处：[Operations](https://hub.spigotmc.org/javadocs/spigot/org/bukkit/attribute/AttributeModifier.Operation.html)
  * `amount`：AttributeModifier 的值，它会使用所选的运算应用到该属性上。
  * `slot`：AttributeModifier 生效的槽位。
  * 示例：

```yaml
attributes:
  attribute1: #Id of this attribute, you can add as many as you want
    attribute: GENERIC_ARMOR
    name: '&#x26;eDefault name'
    uuid: 8d6b9b6a-c84d-4c76-9b4d-81a1f44a04a0
    amount: 1.0
    operation: ADD_NUMBER
    slot: HAND
```

:::info
**如果你使用的是 1.12 版本，则需要按照以下步骤操作：**

* 此流程需要 EI 的高级版 <CustomTag type="premium" />
* 在网站上生成带有属性的物品。我们推荐 [https://mapmaking.fr/give1.12/](https://mapmaking.fr/give1.12/)
* 然后在 Minecraft 内把该物品给予自己
* 手持该物品时，运行 /ei create \<id> 命令
* 这样就完成了！你的 EI 现在已自动导入这些属性。
:::

#### **保留默认属性**

* 说明：布尔值，用于选择是否保留物品的默认属性。
* 示例：

```yaml
keepDefaultAttributes: true
ignoreKeepDefaultAttributesFeature: false
```

:::warning
在 1.21+ 中，没有自身属性且缺少这两行的物品**会失去其 material 的默认属性**：剑的攻击效果像拳头一样，盔甲不提供任何护甲值。ExecutableItems 会在每次加载后于控制台中列出这些物品。要一次性修复你所有的物品：`/ei util-set-keepdefaultattributes-all-ei true`。
:::

:::info 锻造台
使用 `keepDefaultAttributes: true` 时，在锻造台上升级的物品（钻石升级为下界合金）会获得其新 material 的默认属性（下界合金盔甲、盔甲韧性和击退抗性）。物品自身的属性会被保留。
:::

* 此链接中有关于属性及其功能的教程。

<iframe width="560" height="315" src="https://www.youtube.com/embed/HqyF0QBYIY4" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>


#### **ignoreKeepDefaultAttributesFeature:**

* 说明：它会忽略 keep default attributes 的设置。对于此表格说明中的第三种情况很有用：
* 示例：

```yaml
ignoreKeepDefaultAttributesFeature: true
```

### Custom model data <CustomTag type="version" version="1.14" />

* 说明：
  * 对于 1.21.4 之前的 Minecraft 版本：用整数设置物品的 customModelData 功能的值。可用于为同一物品创建不同的材质。
  * 自 Minecraft 1.21.4 版本起，你还可以添加文本和布尔值。
* 示例：

```yaml
# For the Minecraft version before 1.21.4
customModelData: 2232

# Since the 1.21.4
# Use ; to separate your data
customModelData: 1.0;true;hello;5.0;false;true;my text 2

# A vanilla item like this : /give @p brick[custom_model_data={floats:[1.0],flags:[true],strings:["hello"]}] 1
# Will look like this in EI : 
customModelData: 1.0;true;hello
```

* 教程：[https:/.ssomar.com/executableitems/questions-or-guides/premium-custom-textures](https:/.ssomar.com/executableitems/questions-or-guides/premium-custom-textures)

### Item Rarity 功能 <CustomTag type="version" version="1.20.5" />

* 说明：Rarity 是应用于物品和方块的原版属性，用于表示它们的价值和获取难度。它对游戏玩法没有任何影响。共有四个稀有度等级：Common、Uncommon、Rare 和 Epic。
  * `enableRarity`：布尔值，表示该功能是否启用
  * `rarity`：稀有度类型
* 示例：

```yaml
itemRarity:
  enableRarity: false
  rarity: COMMON
```

### Equippable 功能 <CustomTag type="version" version="1.21.2" />

* 说明：此部分用于配置可装备物品的行为。启用后，物品可以被装备到指定槽位，并可选择触发音效。你还可以为已装备的物品指定自定义模型，定义穿戴者受伤时物品是否会损耗，并设置允许或限制交换和丢弃的标志。此外，你还可以限制哪些实体可以装备该物品。
  * `enable`：设为 true 以启用此物品的装备功能
  * `slot`：物品被装备的装备槽位（例如 CHEST、HEAD、LEGS、FEET）
  * `enableSound`：布尔值，表示装备物品时是否播放音效
  * `sound`：装备时播放的音效
  * `equipModel`：（可选）已装备物品的自定义模型（例如 "mynamespace:mymodel"）
  * `cameraOverlay`：（可选）装备物品时显示的自定义视角覆盖层
  * `damageableOnHurt`：布尔值，用于选择穿戴者受伤时物品是否损失耐久
  * `dispensable`：布尔值，用于选择物品是否可以被处置（移除/丢弃）
  * `swappable`：布尔值，用于选择物品是否可以通过右键装备（会与该槽位上已穿戴的物品交换）
  * `allowedEntities`：允许装备此物品的实体列表
* 示例：

```yaml
equippableFeatures:
    enable: false
    slot: CHEST
    enableSound: false
    sound: ITEM_ARMOR_EQUIP_DIAMOND

    equipModel: "" # Example: "mynamespace:mymodel"
    cameraOverlay: "" # Example: "mynamespace:mymodel"

    damageableOnHurt: false
    dispensable: true
    swappable: true

    allowedEntities:
     - PLAYER
```

### Repairable 功能 <CustomTag type="version" version="1.21.2" />

* 说明：与 ExecutableItem 被修复时相关的功能。
  * `enable`：布尔值，用于选择该功能是否启用
  * `repairCost`：整数值，表示在铁砧上修复它的花费
* 示例：

```yaml
repairableFeatures:
    enable: false
    repairCost: 2 
```

### Glider <CustomTag type="version" version="1.21.2" />

* 说明：此功能允许你使用该物品滑翔，就像使用原版物品 "elytra" 一样。
* 示例：

```yaml
glider: false
```

### itemModel <CustomTag type="version" version="1.21.2" />

* 说明：材质包中自定义物品模型的路径，格式为 \<mynamespace\:model\_id>，它将指向 assets/\<mynamespace>/models/item/\<model\_id>。
* 示例：

```yaml
itemModel: "" # "mynamespace:mymodel"
```

### tooltipModel <CustomTag type="premium" /> <CustomTag type="version" version="1.21.2" />

* 说明：材质包中自定义提示框模型的路径，格式为 \<mynamespace\:model\_id>，它将指向 /assets/\<mynamespace>/textures/gui/sprites/tooltip/\<id>\_frame
* 示例：

```yaml
tootipModel: "" # "mynamespace:mymodel"
```

### 与掉落物品相关的功能

在这里你将了解仅在物品掉落在地面上时才可见的功能。

#### 掉落时发光

* 说明：物品掉落时会有发光效果
* 示例：

```yaml
dropFeatures:
  glowDrop: false
```

#### 掉落时的发光颜色

* 说明：如果物品启用了 glowEffect，则可以选择其掉落时发光效果的颜色。
* 可用颜色：[Color reference](https://hub.spigotmc.org/javadocs/spigot/org/bukkit/ChatColor.html)
* 示例：

```yaml
dropFeatures:
  glowDrop: false
  glowDropColor: WHITE
```

#### 物品掉落时的显示名称

* 说明：选择物品掉落时是否以悬浮文字的形式显示其显示名称。
* 示例：

```yaml
dropFeatures:
  displayNameDrop: true
```

### NBT Tags

* 说明：需要插件 [**NBTAPI**](https://www.spigotmc.org/resources/nbt-api.7939/)，可在 Spigot 上获取。
此功能允许你在 ExecutableItem 中添加自定义 nbt 标签。
  * `type`：你所存储的值的类型，例如：
    * BOOLEAN: true | false
    * STRING: car
    * INTEGER: 6
    * DOUBLE: 17.6
    * COMPOUND: 示例见下方，具体取决于你的需求和想要添加的内容。
  * `key`：表示该 nbt 存储的字符串键
  * `value`：你要添加的 NBT Tag 的值
* 示例：

```yaml
nbt:
 '1': #Id of this nbt, you can add as many as you want
    type: INT
    key: 'MyKeyTag'
    value: 3
 '2': #Id of this nbt, you can add as many as you want
    type: STRING
    key: 'MyOtherKey'
    value: 'myValue'
 '3': #Id of this nbt, you can add as many as you want
    type: BOOLEAN
    key: 'KeyKeyKeykey'
    value: true
 '4': #Id of this nbt, you can add as many as you want
    type: DOUBLE
    key: 'KeyKeyKeykeykeykey'
    value: 0.5
 '5': #Id of this nbt, you can add as many as you want
    type: BYTE
    key: 'IsCustom'
    value: 1
 '6': #Id of this nbt, you can add as many as you want
    key: ExtraAttributes
    type: COMPOUND
    value:
      nbt:
        '0':
          key: id
          type: STRING
          value: TRIAL_OF_THE_SUN_GOD
 '7': #Id of this nbt, you can add as many as you want
    key: CanDestroy
    type: STRING_LIST
    value:
    - minecraft:stone
 '8':
    key: PublicBukkitValues
    type: COMPOUND
    value:
      nbt:
        '0':
          key: auraskills:item_modifiers
          type: COMPOUND_LIST
          value:
            '0':
              key: comp0
              nbt:
                '0':
                  type: COMPOUND
                  value:
                    nbt:
                      '0':
                        key: auraskills:stat
                        type: STRING
                        value: auraskills/wisdom
                      '1':
                        key: auraskills:value
                        type: DOUBLE
                        value: '%rand:1|10000%'
                      '2':
                        key: auraskills:operation
                        type: STRING
                        value: add
```

### Bukkit tags

* 说明：你可以为 ExecutableItem 添加 bukkit tag 值。
* 示例：

```yaml
tags:
 - mytag:blabla1
 - myothertag:blabla2
```

在游戏中，它会显示在 PublicBukkitValues 中，如下所示

```yaml
"executableitems:mytag":"blabla1"
"executableitems:myothertag":"blabla2"
```

你也可以在 NBT 的 value 字段中写入 %rand% 占位符。仅适用于 STRING、INTEGER 和 DOUBLE 数据类型
```yaml
nbt:
 '1': #Id of this nbt, you can add as many as you want
    type: INT
    key: 'MyKeyTag'
    value: '%rand:-100|100%'
```
在游戏内编辑器中同样适用
```
INTEGER::foo::%rand:1|2%
```  
  
如果你愿意，也可以将 nbt 保存到 PDC（Persistent Data Container）。
* 游戏内示例：`integer::take::0::true`
* 物品配置：
```yml
nbt:
  '0':
    key: take
    saveInPDC: true
    type: INT
    value: 0
```

### Hiders 功能

* 说明：与隐藏 ExecutableItem 上通常会显示的功能相关的设置。即使这些功能被隐藏，它们仍然可以正常运作。
  * `hideEnchantments`：布尔值，表示 ExecutableItem 上的附魔是否显示在 Lore 中。
  * `hideUnbreakable`：布尔值，表示 unbreakable 的描述是否显示在 Lore 中。
  * `hideAttributes`：布尔值，表示 ExecutableItem 的属性是否显示在 Lore 中。
  * `hidePotionEffects`：布尔值，表示 ExecutableItem 的药水效果是否显示在 Lore 中。在 1.20.5 或更高版本中请使用 hideAdditionalTooltip。
  *   hideAdditionalTooltip（仅适用于 1.20.5++）

      用于显示/隐藏药水效果、书与烟花信息、地图提示、旗帜图案以及附魔书的附魔的设置。它取代了旧的 hidePotionEffects

  * `hideUsage`：布尔值，表示 ExecutableItem 插件中物品自身的 Usage 自定义功能是否显示在 Lore 中。
    * 你可以在编辑 Lore 时添加 %usage% 占位符来手动显示 usage。
  * `hideDye`：布尔值，表示 ExecutableItem 的染色颜色（#\<color>）是否显示在 Lore 中。
  * `hideArmorTrim`：布尔值，表示 ExecutableItem 的盔甲纹饰是否显示在 Lore 中。
  * `hidePlacedOn`：布尔值，表示 ExecutableItem 的 NBT Tag "Can be placed on: \[...]" 是否显示在 Lore 中。
  * `hideDestroys`：布尔值，表示 ExecutableItem 的 NBT Tag "Can destroy: \[...]" 是否显示在 Lore 中。
  * `hideToolTip`：布尔值，表示是否隐藏提示框。（仅适用于 1.20.5++）
* 示例：

```yaml
hiders:
  hideEnchantments: false
  hideUnbreakable: false
  hideAttributes: false
  hidePotionEffects: false
  hideAdditionalTooltip: false
  hideUsage: false
  hideDye: false
  hideArmorTrim: false
  hidePlacedOn: false
  hideDestroys: false
  hideToolTip: false
```

### Usage 功能

本节将说明什么是 usage 及其功能。

#### Usage

* 说明：Usage 是存储在 ExecutableItem 内部的整数值，可以通过激活器中的 usageModification 或命令来修改。但它不只是一个存储的值，它被设计用来表示 ExecutableItem 的"自定义耐久系统"，也就是说，一旦 usage 降到 0，你的物品就会被删除。
* 示例：
  * usage 为 1 并不意味着物品只有 1 点耐久，正如前面所说，这是一个自定义的耐久系统。只要 usage 没有降到 0，物品就会一直存在。例如，如果你给物品添加了一个带有 usageModification 功能且值为 "-1" 的激活器，那么该激活器触发一次后，你的物品就消失了。
  * 沿用同样的思路，如果 usage 为 1，且没有任何激活器改变物品的 usage，那么物品将无限期持续存在，直到再次通过某个命令或新添加到物品上的激活器，把 usage 修改为小于或等于 0 的值，物品才会被删除。
    * ```yaml
      usage: 1
      ```
  * 正如我们所说，不要把 usage 仅仅看作耐久系统，因为它也可以增加！例如，如果有一个激活器的 usageModification 不是负值而是正值，那么该激活器每触发一次，usage 就会增加 ^^
  * 现在，如果你希望物品的 usage 既不增加也不减少，也就是基本不使用这个自定义值存储，可以把 usage 设置为 -1。
    * ```yaml
      usage: -1
      ```

#### Usage limit <CustomTag type="premium" />

* 说明：整数值，用于限制 usage 能达到的上限。（该值不能为 0）
* 示例：

```yaml
usageLimit: 600 #Usage will not be able to go up more than this value, -1 to don't take it into account
```

#### Uses per day

* 说明：限制你每天（现实时间）可以使用该物品的次数
* 示例：

```yaml
usePerDay:
  maxUsePerDay: 200 # -1 to ignore it
  messageIfMaxReached: '&4&l[ERROR] &c&oYou have reached the max use per day'
  cancelEventIfMaxReached: false
```

### Food 功能 <CustomTag type="version" version="1.20.5" />

* 说明：此功能允许你自定义与 ExecutableItem 相关的食物设置
  * `nutrition`：整数值，表示吃下该物品后会为玩家恢复多少"半格饥饿值"
    * 为便于理解：玩家的营养值上限为 20，在游戏中显示为 10 个饥饿图标，每个图标可以分成 2 份。
  * `saturation`：整数值，表示吃下该物品后玩家获得的饱和度。
  * `isMeat`：布尔值，会使物品被视为食物。此设置为强制应用，也就是说，如果你把该值设为 true，任何物品（甚至包括本来无法食用的物品）都会被视为食物，因此都可以被食用。
  * `canAlwaysEat`：布尔值，表示即使玩家的饥饿条已满，该物品是否也始终可以被食用。
*  示例：

```yaml
foodFeatures:
  nutrition: 1
  saturation: 1
  isMeat: false
  canAlwaysEat: true
```

### Consumable 功能 <CustomTag type="version" version="1.21.4" />

* 说明：与可消耗物品相关的功能，允许你自定义可消耗物品的选项，与 food 功能较为接近。
  * `enable`：布尔值，表示启用或禁用 consumable 功能
  * `animation`：吃下/消耗 ExecutableItem 时播放的 ANIMATION\_TYPE
  * `sound`：物品被吃下/消耗时播放的 SOUND
  * `hasConsumeParticles`：布尔值，表示物品被吃下时是否产生粒子
  * `consumeSeconds`：吃下/消耗该物品所需的秒数。
* 示例：

```yaml
consumableFeatures:
  enable: true
  animation: SPYGLASS
  sound: ITEM.ARMOR.EQUIP_DIAMOND
  hasConsumeParticles: false
  consumeSeconds: 3
```

### 药水设置

如果物品的 material 是药水，你可以在这里自定义 ExecutableItem 的药水功能。

#### 药水颜色

* 说明：表示颜色的 MapInfo Color 整数。请使用类似 [https://www.tydac.ch/color/](https://www.tydac.ch/color/) 的页面来获取某个颜色对应的 MapInfo 值。
* 示例：

```yaml
potionFeatures:
  potionColor: 10265481
```

#### 药水类型

* 说明：你希望药水物品成为的药水类型。它仅影响外观，不会影响药水的实际行为。列表见此处：[Potion types](https://hub.spigotmc.org/javadocs/spigot/org/bukkit/potion/PotionType.html)
* 示例：

```yaml
potionFeatures:
  potionType: WIND_CHARGED
```

#### 药水效果

* 说明：在这里你可以创建你的药水所拥有的药水效果
  * `potionEffectType`：所选的 PotionEffectType，列表见此处：[Potion effects](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/potion/PotionEffectType.html)
  * `isAmbient：布尔值，会使药水成为环境型，让药水效果产生更多的半透明粒子。
  * `duration`：以 tick 为单位的整数值（20 ticks = 1 秒），表示药水效果的持续时间。
  * `amplifier`：整数值，表示药水效果的等级/强度。Amplifier 为 0 表示 1 级，amplifier 为 1 表示 2 级，依此类推。
  * `hasParticles`：布尔值，用于启用或禁用在玩家周围显示效果粒子。
  * `hasIcon`：布尔值，用于启用或禁用在玩家屏幕右上角显示效果图标。
* 示例：

```yaml
potionFeatures:
  potionColor: 10265481
  potionType: FIRE_RESISTANCE
  potionEffects:
    pEffect0:
      isAmbient: false
      duration: 30
      potionEffectType: HEALTH_BOOST
      amplifier: 0
      hasParticles: false
      hasIcon: false
```

### 盔甲颜色

* 说明：如果你的 ExecutableItem 是皮革盔甲，那么你可以在这里选择一个 MapInfo Color 值来更改颜色，该值可从此网站获取：[https://www.tydac.ch/color/](https://www.tydac.ch/color/)。
  * <CustomTag type="version" version="1.21.3" /> 在 Paper 上，`armorColor` 也适用于其他盔甲部件（任意 material 的头盔、胸甲、护腿、靴子，以及马铠和狼铠）和鞘翅。它会设置它们的原版 `dyed_color` 组件，自定义模型（Nexo、ItemsAdder 等）使用该组件来染色：没有它，这类模型可能会不可见。`/ei create` 会保留你手中物品的这个颜色。
* 示例：

```yaml
armorColor: 7702341
```

### Head Settings

在这里你可以选择头颅设置的配置，也就是来自玩家头颅值或数据库的自定义头颅。

#### 如果你没有头颅数据库插件 <CustomTag type="version" version="1.13" />

* 如果你想在 1.13++ 中添加自定义头颅，且没有数据库插件，可以按照以下步骤操作：
  * 将 ExecutableItem 的 material 设置为 PLAYER\_HEAD
  * 访问一个自定义头颅网站，例如这个：[https://minecraft-heads.com/custom-heads](https://minecraft-heads.com/custom-heads)
  *   然后获取头颅的 Value\

      
  * 现在复制该值，并粘贴到 ExecutableItems 的 headValue 功能中
  * 示例：
  * ```yaml
    headValue: eyJ0ZXh0dXJlcyI6eyJTS0lOIjp7InVybCI6Imh0dHA6Ly90ZXh0dXJlcy5taW5lY3JhZnQubmV0L3RleHR1cmUvMTk4ZGY0MmY0NzdmMjEzZmY1ZTlkN2ZhNWE0Y2M0YTY5ZjIwZDljZWYyYjkwYzRhZTRmMjliZDE3Mjg3YjUifX19
    ```

#### 如果你拥有 Head Database 插件 <CustomTag type="version" version="1.12" />

* 如果你想在 1.12++ 中添加自定义头颅，并且你拥有 head database 插件，可以按照以下步骤操作：
  * 打开该插件的 GUI，获取你想要的头颅的 ID
  * 然后将其粘贴到 head 功能中的 headDBID 里
  * 示例：
  * ```yaml
    headDBID: 44328
    ```
* 如果你没有该插件而又想获取，这里有相关链接。
  * 付费版：[Head Database](https://www.spigotmc.org/resources/head-database.14280/)
  * 免费版：[Head DB](https://www.spigotmc.org/resources/headdb-head-menu-auto-update-free.84967/)

### whitelistedWorlds

* 说明：世界名称的字符串列表，用于禁止或允许玩家在这些世界中使用 ExecutableItem。
* 示例：

```yaml
whitelistedWorlds:
- ZombieSurvivalWorld_the_end # This allows the use of the EI in that world
- '!ApocalypseWorld' # Using ! Disables the use of the EI in that world
```

### Store item info

* 说明：布尔值，表示是否将信息存储在物品本身中。目前它存储的是 "owner" 功能。因此，如果你想使用 %owner% 占位符或与 owner 相关的条件，就必须启用它。
* 示例：

```yaml
storeItemInfo: false
```

### Owner 功能

#### canBeUsedOnlyByTheOwner

* 说明：布尔值，表示物品是否只能由所有者使用。
  * 只有开启 store item info，物品才会拥有所有者，此功能才会生效。
* 示例：

```yaml
canBeUsedOnlyByTheOwner: false
```

#### cancelEventIfNotOwner

* 说明：布尔值，表示如果物品不是由所有者使用，则取消所有事件。也就是说，如果激活器是例如 PLAYER\_BREAK\_BLOCK，当不是所有者的人尝试使用该物品时，他将无法破坏任何方块，因为所有事件都会被取消。
  * 只有开启 store item info，物品才会拥有所有者，此功能才会生效。
* 示例：

```yaml
cancelEventIfNotOwner: false
```

#### onlyOwnerBlackListedActivators

* 说明：你的 ExecutableItem 的激活器 ID 列表，这是一个黑名单，用于禁用 canBeUsedOnlyByTheOwner 所启用的功能，也就是说，此处列出的、指向 ExecutableItem 激活器的所有激活器 ID，即使 canBeUsedOnlyByTheOwner 为 true，也可以被所有人使用。
  * 只有开启 store item info，物品才会拥有所有者，此功能才会生效。
* 示例：

```yaml
onlyOwnerBlackListedActivators:
- activator0
- activator1
```

### cancelEventIfNoPermission

* 说明：布尔值，表示如果玩家没有使用该物品的权限（ei.item.\<id>），则取消所有事件。也就是说，如果激活器是例如 PLAYER\_BREAK\_BLOCK，当没有使用该物品权限的人尝试使用该物品时，他将无法破坏任何方块，因为所有事件都会被取消。

```yaml
cancelEventIfNoPermission: true
```

### 死亡时保留物品

* 说明：布尔值，表示玩家死亡后是否保留该物品。
* 示例：

```yaml
keepItemOnDeath: true
```

:::info
它兼容 WorldGuard 的 keepInventory 功能以及原版的 keepInventory 游戏规则
:::

### Disable stack <CustomTag type="premium" />

* 说明：布尔值，表示是否阻止 ExecutableItem 堆叠。将此功能设为 true 会使该物品的 customStackSize 变为 1。
* 示例：

```yaml
disableStack: true
```

### customStackSize <CustomTag type="premium" /> <CustomTag type="version" version="1.20.5" />

* 说明：整数值，用于设置该物品的堆叠大小。它会覆盖当前的堆叠数量。
* 为便于理解：原版的 diamond\_sword 堆叠大小为 1，因为它无法堆叠，使用此功能你可以提高这个值。另一方面，泥土的堆叠大小为 64，但使用此功能你可以降低它，例如降为 20。
* 示例：

```yaml
customStackSize: 32
```

### Variables Settings

* 说明：变量是在 ExecutableItem 内存储信息的一种方式。它可以用来追踪数量、存储位置，实际上你可以存储任何你想要的内容。它们有助于创建动态且可自定义的物品行为，也就是说，变量允许你通过存储和追踪特定于该物品的数据，为每个物品创建独特的行为。例如，你可以追踪玩家使用某个物品的次数，或者用它击杀了多少名玩家。
  * `variableName`：变量的名称，它将通过 %var\_\<name>% 被引用，以便在 Lore、命令等位置使用。此名称不能是 "id" 或 "usage"，也不能包含空格。
  * `type`：变量的 VariableType，可以是以下类型，并附有使用示例：
    * STRING：使用此变量类型可以存储 STRING 值，例如单词、数字、字母、字符等。例如，你可以存储最后一个被击中的玩家的名称。这种类型的变量不支持 `variableModification(type:MODIFICATION)` 来增加或减少值。除非用 `variableModification(type:SET)` 替换，否则它是静态的，替换后会覆盖旧值。
    * NUMBER：使用此变量类型可以存储 FLOAT 值，即数字。例如，如果你想存储破坏的方块数量、击杀数量，追踪某件事发生之前的秒数等。这种类型的变量支持 `variableModification(type:MODIFICATION)` 和 `variableModification(type:SET)`。
    * LIST：这是一种存储 STRING 值的列表类型变量。它适用于存储一系列内容，例如，记录被点击的方块并将它们追加到此列表中，或者在这里追加被击杀的玩家等。
  * `isRefreshableClean`：布尔值，用于启用刷新清理。这允许你添加自定义 Lore 行，并且在变量更新时不会被移除。建议将其设为 true。
  * `refreshTagDoNotEdit`：由插件自动生成。它帮助 `isRefreshableClean` 的功能正常运作，所以请不要改动它。
  * `papiParser`：字符串值，包含 PlaceholderAPI 字符串，其中带有用于解析的变量值。其目的是让你可以把变量值插入到 PlaceholderAPI 占位符中，并在 Lore 中显示结果。
    * 例如：
      * Variable ID：`level`
      * papiParser 字符串值：`%math_<VAR>*<VAR>%`
        * 字符串 `<VAR>` 表示解析时变量的当前值。如果你想把该值放在 PlaceholderAPI 占位符字符串的多个位置，只需在需要的地方输入 `<VAR>` 即可。
      * 要放入 Lore 的占位符字符串：`%var_level_papi%`
* 示例
  * ```yaml
    variables:
      var2:
        variableName: ThisVariableIsTypeIntegerAndICanDoModifications
        type: NUMBER
        default: 10.0
      var1:
        variableName: anotherVariable # This variable is type string
        type: STRING
        default: '' #It starts with no value, we can then change it from an activator or using commands
      var0:
        variableName: nameOfVariable
        type: LIST
        default:
        - value1
        - value2
        - '1'
        - '2'
    ```
* 你可以在下一页查看关于其他类型变量的更多信息：
  * [SCore variables](/tools-for-all-plugins-score/score-variables)

### Custom give first join 功能

* 说明：在这里你可以自定义玩家首次加入服务器时给予物品的功能。
  * giveFirstJoin：布尔值，表示该功能是否启用
  * giveFirstJoinAmount：整数值，表示给予玩家的该 ExecutableItem 的数量。
  * giveFirstJoinSlot：ExecutableItem 被给予玩家时所放置的槽位。
* 示例：

```yaml
giveFirstJoinFeatures:
  giveFirstJoin: false
  giveFirstJoinAmount: 1
  giveFirstJoinSlot: 0
```

### Item Recognition 功能 <CustomTag type="premium" />

* 说明：此功能允许你让不是该 ExecutableItem 的其他物品，也被当作你正在编辑的 ExecutableItem。基本思路是使用 recognitions，它是一个识别类型的列表，只要你的 ExecutableItem 与另一个物品（即使它不是 ExecutableItem）之间有其中一项匹配，ExecutableItem 所拥有的功能也会作用于另一个物品。只要它符合 recognitions 的要求被识别，此功能就会生效。
  * 可用的 recognitions 选项：
    * NAME：对所有与 ExecutableItem 的自定义名称相匹配的物品启用识别
    * MATERIAL：对所有与 ExecutableItem 的 material 相匹配的物品启用识别
    * LORE：对所有与 ExecutableItem 的 Lore 相匹配的物品启用识别
* 例如，如果你创建了一个钻石镐 ExecutableItem，它带有激活器 PLAYER\_RIGHT\_CLICK，并在命令中写有 "SEND\_MESSAGE I am a pickaxe"，那么每次右键点击它都会向 Minecraft 聊天栏发送该消息。现在，如果你对 material 启用 item recognition，那么服务器上的所有钻石镐都会触发该激活器，因此这条消息也会被显示。
* 示例：

```yaml
recognitions:
- NAME
- MATERIAL  
- LORE 
```

* 示例场景：
  * 如果某个 EI 物品只有 `MATERIAL` 的 item recognition，且它是 DIAMOND，那么服务器中存在的所有钻石都会表现得像该 EI 物品
  * 如果某个 EI 物品只有 `NAME` 的 item recognition，且名称为 "\&dAngle"，那么当你尝试使用任何名称为 "\&dAngle" 的物品时，它都会表现得像原本的 EI 物品。但如果名称是 "\&eAngle" 或其他名称，则不会生效。
  * 如果某个 EI 物品只有 `LORE` 的 item recognition，那么只有当物品的 Lore 行中的颜色代码以及每一个字母和字符的大小写都与 EI 完全一致时，该物品才会表现得像该 EI。
  * 如果某个 EI 物品只有 `MATERIAL` 和 `NAME` 的 item recognition，那么物品必须与该 EI 物品具有完全相同的 NAME 和 MATERIAL，才会被视为 EI 物品。
* 请注意，如果你的某个 ExecutableItem 在 MATERIAL 上启用了 item recognition，那么你不应该再为另一个具有相同 MATERIAL 的 ExecutableItem 使用基于 MATERIAL 的 item recognition。原因是，如果有 2 个 ExecutableItem 都启用了 MATERIAL 识别，且两者都是 DIAMOND\_BLOCK，那么当有人触发 DIAMOND\_BLOCK 时，只有按字母顺序排在第一位的那个会拥有最高优先级。

## Use cooldown 功能 <CustomTag type="version" version="1.21.2" /> <CustomTag type="premium" />

* 说明：为物品添加原版风格的使用冷却的功能，类似于末影珍珠或紫颂果上的冷却。
  * `cooldownGroup`：字符串值，用于定义冷却组。具有相同冷却组的物品将共享同一个冷却。必须为小写，并遵循 NamespacedKey 格式（例如 "mygroup" 或 "namespace:mygroup"）
  * `vanillaUseCooldown`：整数值，表示冷却持续时间，单位为秒
* 这两个键位于物品配置的根部（不在某个小节中）
* 示例：

```yaml
cooldownGroup: "custom_weapon_group"
vanillaUseCooldown: 5
```

:::info
此冷却不同于激活器的冷却系统。这是原版 Minecraft 的冷却，在冷却期间，物品会在快捷栏中显示为"变灰"。
:::


## 取决于物品类型

### Container 功能

* 说明：如果方块是容器的实例（例如箱子和木桶），你可以在这里自定义容器功能。
  * `isLocked`：布尔值，表示容器是否被锁定
  * `lockedName`：字符串值，表示容器被锁定时的钥匙名称。这是 Minecraft 的功能，如果你拥有一个与 lockedName 同名的物品，就可以打开该箱子，否则无法打开。
  * `containerContent`：放置后容器内的 material 列表，格式为 slot:\<slot>;\<material>
* 示例：

```yaml
containerFeatures:
  isLocked: true
  lockedName: thisIsTheKey
  containerContent:
  - slot:0;minecraft:loom
```

### Tool Rules <CustomTag type="version" version="1.20.5" />

说明：在这里你可以选择工具的规则。

#### Enable

* 说明：布尔值，用于选择是否启用 Tool Rules。
* 示例：

```yaml
toolRules:
  enable: true
```

#### Default mining speed

* 说明：浮点值，用于设置 ExecutableItem 的默认挖掘速度。
* 示例：

```yaml
toolRules:
  enable: true
  defaultMiningSpeed: 1.0
```

#### Damage per block break

* 说明：整数值，用于设置 ExecutableItem 破坏方块后所扣除的耐久值。
* 示例：

```yaml
toolRules:
  enable: false
  damagePerBlock: 1
```

#### Specific tool rules

* 说明：为了实现工具的自定义，你可以选择使用该 ExecutableItem 对特定方块的挖掘速度和是否掉落。
  * `miningSpeed`：浮点值，用于设置 ExecutableItem 对 tool rule 中所选方块的挖掘速度。
  * `correctForDrops`：布尔值，表示使用该 ExecutableItem 时方块是否会掉落。
  * `blocks`：应用此 tool rule 的方块（BLOCKS）列表。
* 示例：

```yaml
toolRules:
  toolRule0: #ID Of this tool rule, you can add as many as you want
    miningSpeed: 1.0
    correctForDrops: true
    blocks:
    - STONE
  enable: true
```

### chargedProjectiles

* 说明：当 ExecutableItem 是弩，并且被给予玩家时，此功能允许其已装填好弹射物。
  * material 的格式必须为 `minecraft:<id>`。目前支持原版物品。
* 示例：

```yaml
material: CROSSBOW
chargedProjectiles:
- minecraft:arrow
```

### bundleContent

* 说明：当 ExecutableItems 是捆绑包物品，并且被给予玩家时，此功能允许其已包含内容物品。
  * material 的格式必须为 `minecraft:<id>`。目前支持原版物品。
* 示例：

```yaml
material: BUNDLE
bundleContent:
- minecraft:stone
- minecraft:dirt
```

### Firework 功能

* 说明：当 ExecutableItems 是烟花物品时，此功能允许你自定义烟花的功能。
* 示例：

```yaml
fireworkFeatures:
  lifeTime: 1
  fireworkExplosions:
    explosion_0:
      colors:
      - BLUE
      fadeColors:
      - RED
      type: BALL_LARGE
      hasTrail: true
      hasTwinkle: true
    explosion_1:
      colors:
      - GREEN
      fadeColors: []
      type: CREEPER
      hasTrail: true
      hasTwinkle: true
```

对于颜色，你可以使用常规的 [Color names](https://hub.spigotmc.org/javadocs/spigot/org/bukkit/ChatColor.html) 或 `RGB-<0-255>-<0-255>-<0-255>`

### Spawner 功能 <CustomTag type="version" version="1.20.5" />

* 说明：允许你使用 ExecutableItems 创建自定义刷怪笼的功能
* 设置：
  * `spawnCount`：定义每次生成时出现多少实体
  * `spawnDelay`：定义放置刷怪笼后首次生成的延迟（以 tick 为单位，20 ticks = 1 秒）
  * `spawnRange`：生成范围
  * `requiredPlayerRange`：定义玩家必须处于多大的最大距离内才能激活刷怪笼
  * `minSpawnDelay`：每次生成之间的最小延迟（以 tick 为单位，20 ticks = 1 秒）
  * `minSpawnDelay`：每次生成之间的最大延迟（以 tick 为单位，20 ticks = 1 秒）
  * `maxNearbyEntities`：刷怪笼周围的最大实体数量
  * `addSpawnerNbtToItem`：是否将刷怪笼的 components 标签添加到物品中（最好保持为 false）。当它为 false 时，插件只会在刷怪笼被放置时添加这些标签。
  * `potentialSpawns`：定义刷怪笼带权重的 potentialSpawns

:::tip
最好先在 [MCStaker](https://mcstacker.net/?cmd=give) 中创建你的刷怪笼，然后将其给予自己到游戏中，最后手持它并执行 /ei create。\
它会自动将刷怪笼的功能导入到你的 ExecutableItems 中。
:::

* 示例：

```yaml
spawnerFeatures:
  spawnCount: 4
  spawnDelay: 20
  spawnRange: 4
  requiredPlayerRange: 16
  minSpawnDelay: 200
  maxSpawnDelay: 800
  maxNearbyEntities: 6
  potentialSpawns:
  # {THE ENTITY};the weight for this SpawnerEntry, when added to a spawner entries with higher weight will spawn more often.
  - '{BlockState:{Name:"minecraft:diorite"},id:"minecraft:falling_block"};1' 
  - '{id:"minecraft:chicken"};1' 
  addSpawnerNbtToItem: false
```

### Instrument 功能 <CustomTag type="version" version="1.20.5" />

* 说明：允许你自定义物品的山羊角声音的功能。此功能仅适用于 material 为 GOAT_HORN 的物品。
  * `enable`：布尔值，用于启用或禁用 instrument 功能
  * `instrument`：使用山羊角时播放的乐器声音。[Music Instruments](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/MusicInstrument.html)
* 示例：

```yaml
material: GOAT_HORN
instrumentFeatures:
  enable: true
  instrument: DREAM_GOAT_HORN
```

### Weapon 功能 <CustomTag type="version" version="1.21.5" /> <CustomTag type="paper" />

* 说明：允许你为物品配置武器专属战斗设置的功能。
  * `enable`：布尔值，用于启用或禁用 weapon 功能
  * `disableBlockingTime`：整数值，表示目标的盾牌在被该武器击中后被禁用的时长（单位为秒）
  * `damagePerAttack`：整数值，表示该武器每次攻击所受到的耐久损耗（默认：5）
* 示例：

```yaml
weaponFeatures:
  enable: true
  disableBlockingTime: 3
  damagePerAttack: 2
```


### Blocks attacks 功能 <CustomTag type="version" version="1.21.5" /> <CustomTag type="paper" />

* 说明：允许你配置物品如何格挡攻击的功能，类似于盾牌。这让你可以使任何物品都具备格挡伤害的能力。
  * `enable`：布尔值，用于启用或禁用 block attacks 功能
  * `blockDelay`：整数值，表示物品被使用后，再次可以格挡之前的延迟（单位为秒）
  * `blockSound`：成功格挡攻击时播放的声音
  * `disableSound`：格挡被禁用时（在被压制之后）播放的声音
  * `disableCooldownScale`：双精度值（倍数），表示被压制后格挡禁用持续的时长（默认：1.0）
  * `damageReductions`：伤害减免配置的列表，定义每种伤害类型减免多少伤害
  * `bypassedBy`：完全绕过此格挡的伤害类型
* 示例：

```yaml
blockAttacksFeatures:
  enable: true
  blockDelay: 1
  blockSound: ITEM_SHIELD_BLOCK
  disableSound: ITEM_SHIELD_BREAK
  disableCooldownScale: 1.5
  damageReductions:
    reduction_0:
      baseDamageBlocked: 2.0
      factorDamageBlocked: 0.5
      horizontalBlockingAngle: 90.0
      damageTypes:
      - ARROW
      - MOB_ATTACK
    reduction_1:
      baseDamageBlocked: 1.0
      factorDamageBlocked: 0.25
      horizontalBlockingAngle: 180.0
      damageTypes:
      - EXPLOSION
  bypassedBy: VOID
```

#### Damage Reduction Configuration

每个伤害减免条目包含以下设置：
* `baseDamageBlocked`：被格挡的基础伤害量（固定减免）
* `factorDamageBlocked`：被格挡的伤害百分比（0.5 = 减免 50%）
* `horizontalBlockingAngle`：可格挡攻击的角度，以度为单位（90 = 正前方四分之一，180 = 正前方一半，360 = 所有方向）。必须大于 0。
* `damageTypes`：此减免所适用的伤害类型列表。可用类型请参阅 [Damage Types](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/damage/DamageType.html)。

:::tip
你可以使用此功能，用不同的 material 创建自定义"盾牌"。例如，你可以制作一本能格挡魔法伤害的书，或一颗能格挡物理攻击的钻石！
:::
