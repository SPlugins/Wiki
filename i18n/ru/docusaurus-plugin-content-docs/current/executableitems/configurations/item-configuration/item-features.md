---
description: >-
  Полный список функций предметов ExecutableItems: материал, название, лор,
  прочность, атрибуты, NBT, переменные, Hiders, владелец и опознавание
  предметов.
source_hash: c5f39c19c8bc6025
translated_at: '2026-12-04T21:22:12.601Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
import CustomTag from '@site/src/components/CustomTag';

# Функции предметов

Список функций предметов: это первое, что нужно настроить на вашем предмете.

Премиум-функции отмечены тегом:  <CustomTag type="premium" />

### Активаторы

* Очень важные функции, которые позволяют добавлять способности вашему предмету
* Отдельная вики для этой функции: [Список активаторов EI](../activator-configuration/list-of-the-activators.md) и [Функции активаторов EI](/executableitems/configurations/activator-configuration/activators-features.md)


### Материал предмета

* Описание: материал предмета Minecraft для ExecutableItem
* Пример: если вы хотите, чтобы базовым предметом ExecutableItem был DIAMOND, то настройка будет такой

```yaml
material: DIAMOND
```

* Список материалов можно посмотреть по этой ссылке: [Список материалов](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/Material.html)
* Если вы хотите задать в качестве материала предмета кастомную голову, посмотрите эту ссылку: [Настройки головы](/executableitems/configurations/item-configuration/item-features#head-settings).

### Name или DisplayName предмета

* Описание: отображаемое название предмета. Это видимое имя.
* Пример: если вы хотите, чтобы у предмета было отображаемое название «Epic Sword» красного цвета, то настройка будет такой

```yaml
name: '&cEpic Sword'
```

* Если вы хотите использовать в отображаемом названии HEX-цвета, сделайте следующее:
  * Зайдите на сайт, который поможет выбрать цвет и получить его hex-код. Мы рекомендуем [https://htmlcolorcodes.com/](https://htmlcolorcodes.com/)
  * Затем выберите нужный цвет и запишите / скопируйте его hex-код. [Справка](https://imgur.com/a/tNWtA0a)
  * К этому hex-коду нужно добавить «#» в начале, и это нужно поставить перед тем, что вы хотите покрасить. #\<HEX\_COLOR\_CODE>\<What you want to color>
  * В итоге у вас получится что-то вроде **`#DB6725&lPractice`**, и текст будет выглядеть выбранным цветом [в игре](https://imgur.com/a/7umxduF).

### Lore или описание предмета

* Описание: лор, или описание предмета
* Пример:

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

* В лоре можно использовать плейсхолдеры. Учтите только, что если вы используете плейсхолдеры вне плагина, а затем добавляете в лор новое содержимое, например кастомные зачарования или кастомный текст, то при обновлении любого из плейсхолдеров всё, что было добавлено вне плагинов Ssomar, будет удалено. Чтобы этого избежать, лор не должен обновляться, но тогда плейсхолдеры не будут обновляться. Нужно выбрать, что для вас предпочтительнее. Итого: ДОПОЛНИТЕЛЬНЫЕ ВЕЩИ В ЛОРЕ означают ОТСУТСТВИЕ ОБНОВЛЕНИЯ, то есть никаких кастомных плейсхолдеров EI в лоре, пожалуйста.

:::info
Чтобы оставить пустую строку между строками лора, добавьте '' в файле конфигурации. Если вы редактируете лор прямо в Minecraft через кастомный GUI, то нужно использовать '\&f'.
:::

:::info
В бесплатной версии ExecutableItems есть строка «Made with ExecutableItems»: её нельзя убрать, это плата за обновление, увеличившее количество предметов с 25 до 500.
:::

### Эффект свечения (зачарованное свечение)

* Описание: булево значение, которое определяет, будет ли у executable item эффект свечения / зачарованный вид.
* Пример: 

```yaml
glow: true
```

### Отключение зачарованного свечения <CustomTag type="version" version="1.20.5" />

* Описание: булево значение, которое принудительно убирает у предмета эффект свечения, даже если он зачарован. 
* Пример: 

```yaml
disableEnchantGlow : true
```

:::info
СОВЕТ: вы также можете убрать эффект свечения у некоторых ванильных предметов, например у звезды Нижнего мира.
:::

### Отображение условий в лоре предмета

* Описание: позволяет отображать условия в лоре предмета.
* Пример: 

```yaml
displayConditions:
  playerConditions:
    ifSneaking: true
  worldConditions: {}
  itemConditions: {}
  placeholdersConditions: {}
  enableFeature: true
```

### Прочность предмета

* Описание: выберите значение прочности предмета.
  * Для версий 1.20.5 и ниже: значение прочности должно быть не больше максимальной ванильной прочности выбранного предмета.
  * Пример: 
```yaml
durability: 150
```
  * Для версий 1.20.5++: опцию прочности можно настраивать, что даёт новые возможности, например синхронизацию использования ExecutableItem со значением прочности. Также можно выбрать кастомную максимальную прочность.
  * Пример:
```yaml
isDurabilityBasedOnUsage: true
maxDurability: 20 
durability: 19
```

### Зачарования предмета

* Описание: задаёт начальные зачарования, которые будут у executable item при выдаче.
* Пример:

```yaml
enchantments:
  enchantment1: #ID Of this enchantment, you can add as many as you want
    enchantment: sharpness
    level: 1
```

### Unbreakable

* Описание: булево значение, которое определяет, будет ли executable item неразрушимым.
* Пример: 

```yaml
unbreakable: true
```

### Атрибуты <CustomTag type="version" version="1.12" />

* Описание: вы можете выбрать атрибуты для ExecutableItem.
  * `attribute`: тип атрибута. Список здесь: [Список атрибутов](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/attribute/Attribute.html)
  * `uuid`: код, который Minecraft использует для назначения модификаторов атрибутов. Его можно игнорировать.
  * `name`: отображаемое имя модификатора атрибута. Оно нужно, чтобы вы могли записать, что он делает. Оно ни на что не влияет, кроме отображения в GUI.
  * `operation`: тип операции, которую выполняет AttributeModifier. Список здесь: [Операции](https://hub.spigotmc.org/javadocs/spigot/org/bukkit/attribute/AttributeModifier.Operation.html)
  * `amount`: значение для AttributeModifier, оно будет применено к атрибуту с помощью выбранной операции.
  * `slot`: слот, в котором будет работать AttributeModifier.
  * Пример:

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
**Если вы используете версию 1.12, вам нужно выполнить следующие шаги:**

* Для этого процесса требуется премиум-версия EI <CustomTag type="premium" />
* Создайте предмет с атрибутами на сайте. Мы рекомендуем [https://mapmaking.fr/give1.12/](https://mapmaking.fr/give1.12/)
* Затем выдайте предмет себе внутри Minecraft
* Держа его в руке, выполните команду /ei create \<id>
* Вот и всё! Теперь атрибуты автоматически импортированы в ваш EI.
:::

#### **Сохранение атрибутов по умолчанию**

* Описание: булево значение, которое определяет, сохранять ли атрибуты предмета по умолчанию.
* Пример:

```yaml
keepDefaultAttributes: true
ignoreKeepDefaultAttributesFeature: false
```

:::warning
На 1.21+ предмет без собственных атрибутов, у которого нет этих двух строк, **теряет атрибуты по умолчанию своего материала**: меч бьёт как кулак, часть брони не даёт защиты. ExecutableItems выводит такие предметы в консоль после каждой загрузки. Чтобы исправить все предметы сразу: `/ei util-set-keepdefaultattributes-all-ei true`.
:::

:::info Smithing table
С `keepDefaultAttributes: true` предмет, улучшенный на кузнечном столе (алмаз до незерита), получает атрибуты по умолчанию своего нового материала (броня, твёрдость и сопротивление отбрасыванию незерита). Собственные атрибуты предмета сохраняются.
:::

* По этой ссылке есть руководство по атрибутам и их функциям.

<iframe width="560" height="315" src="https://www.youtube.com/embed/HqyF0QBYIY4" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>


#### **ignoreKeepDefaultAttributesFeature:** 

* Описание: игнорирует настройку сохранения атрибутов по умолчанию. Полезно для третьего случая из объяснения в этой таблице:
* Пример:

```yaml
ignoreKeepDefaultAttributesFeature: true
```

### Custom model data <CustomTag type="version" version="1.14" />

* Описание: 
  * Для версий Minecraft до 1.21.4: целое число, задающее значение функции customModelData предмета. Полезно для создания разных текстур одного предмета.
  * Начиная с версии Minecraft 1.21.4 можно добавлять также текст и булевы значения.
* Пример: 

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

* Руководство: [https:/.ssomar.com/executableitems/questions-or-guides/premium-custom-textures](https:/.ssomar.com/executableitems/questions-or-guides/premium-custom-textures)

### Функции редкости предмета <CustomTag type="version" version="1.20.5" />

* Описание: редкость (rarity) это ванильная характеристика предметов и блоков, показывающая их ценность и сложность получения. Она никак не влияет на игровой процесс. Существует четыре уровня редкости: Common, Uncommon, Rare и Epic.
  * `enableRarity`: булево значение, показывающее, включена ли функция
  * `rarity`: тип редкости
* Пример:

```yaml
itemRarity:
  enableRarity: false
  rarity: COMMON
```

### Функции Equippable <CustomTag type="version" version="1.21.2" />

* Описание: этот раздел настраивает поведение экипируемого предмета. Когда функция включена, предмет можно надеть в указанный слот, при этом можно воспроизводить звуковой эффект. Вы также можете указать кастомную модель для надетого предмета, определить, получает ли он урон, когда носитель ранен, и задать флаги, разрешающие или запрещающие замену и выбрасывание. Кроме того, можно ограничить, каким сущностям разрешено надевать предмет.
  * `enable`: установите true, чтобы включить экипировку для этого предмета
  * `slot`: слот экипировки (например, CHEST, HEAD, LEGS, FEET), в который надевается предмет
  * `enableSound`: булево значение, определяющее, воспроизводить ли звук при надевании предмета
  * `sound`: звуковой эффект, который воспроизводится при надевании
  * `equipModel`: (необязательно) кастомная модель для надетого предмета (например, "mynamespace:mymodel")
  * `cameraOverlay`: (необязательно) кастомное наложение на камеру, когда предмет надет
  * `damageableOnHurt`: булево значение, определяющее, теряет ли предмет прочность, когда носитель ранен
  * `dispensable`: булево значение, определяющее, можно ли избавиться от предмета (снять/выбросить)
  * `swappable`: булево значение, определяющее, можно ли надеть предмет правым кликом (он меняется местами с предметом, надетым в этом слоте)
  * `allowedEntities`: список сущностей, которым разрешено надевать этот предмет
* Пример:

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

### Функции Repairable <CustomTag type="version" version="1.21.2" />

* Описание: функции, связанные с ремонтом ExecutableItem.
  * `enable`: булево значение, определяющее, включена ли функция
  * `repairCost`: целое число, обозначающее стоимость ремонта на наковальне
* Пример:

```yaml
repairableFeatures:
    enable: false
    repairCost: 2 
```

### Glider <CustomTag type="version" version="1.21.2" />

* Описание: функция, позволяющая планировать с предметом так же, как с ванильными элитрами.
* Пример:

```yaml
glider: false
```

### itemModel <CustomTag type="version" version="1.21.2" />

* Описание: путь к кастомной модели предмета в текстурпаке в формате \<mynamespace\:model\_id>, который указывает на assets/\<mynamespace>/models/item/\<model\_id>.
* Пример:

```yaml
itemModel: "" # "mynamespace:mymodel"
```

### tooltipModel <CustomTag type="premium" /> <CustomTag type="version" version="1.21.2" />

* Описание: путь к кастомной модели подсказки в текстурпаке в формате \<mynamespace\:model\_id>, который указывает на /assets/\<mynamespace>/textures/gui/sprites/tooltip/\<id>\_frame
* Пример:

```yaml
tootipModel: "" # "mynamespace:mymodel"
```

### Функции выброшенного предмета

Здесь вы узнаете о функциях, которые видны только тогда, когда предмет лежит на земле.

#### Свечение при выбрасывании

* Описание: когда предмет выброшен, у него есть эффект свечения
* Пример: 

```yaml
dropFeatures:
  glowDrop: false
```

#### Цвет свечения при выбрасывании

* Описание: если у предмета включён glowEffect, можно выбрать цвет свечения при выбрасывании.
* Возможные цвета: [Справка по цветам](https://hub.spigotmc.org/javadocs/spigot/org/bukkit/ChatColor.html)
* Пример:

```yaml
dropFeatures:
  glowDrop: false
  glowDropColor: WHITE
```

#### Отображаемое имя выброшенного предмета

* Описание: выберите, будет ли предмет показывать своё отображаемое имя в виде плавающего текста, когда он выброшен.
* Пример: 

```yaml
dropFeatures:
  displayNameDrop: true
```

###  NBT-теги

* Описание: требуется плагин [**NBTAPI**](https://www.spigotmc.org/resources/nbt-api.7939/), доступный на Spigot.
Эта функция позволяет добавлять собственные nbt-теги в ваш ExecutableItem.
  * `type`: тип значения, которое вы сохраняете, например:
    * BOOLEAN: true | false
    * STRING: car
    * INTEGER: 6
    * DOUBLE: 17.6
    * COMPOUND: пример ниже, зависит от ваших потребностей и от того, что вы хотите добавить.
  * `key`: строковый ключ, представляющий это nbt-хранилище
  * `value`: значение NBT-тега, который вы добавляете
* Пример:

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

### Теги Bukkit

* Описание: вы можете добавлять в ExecutableItem значения тегов bukkit.
* Пример:

```yaml
tags:
 - mytag:blabla1
 - myothertag:blabla2
```

В игре это будет представлено в PublicBukkitValues, вот так

```yaml
"executableitems:mytag":"blabla1"
"executableitems:myothertag":"blabla2"
```

Вы также можете писать плейсхолдеры %rand% в поле значения NBT. Работает только для типов данных STRING, INTEGER и DOUBLE
```yaml
nbt:
 '1': #Id of this nbt, you can add as many as you want
    type: INT
    key: 'MyKeyTag'
    value: '%rand:-100|100%'
```
Также работает во внутриигровом редакторе
```
INTEGER::foo::%rand:1|2%
```  
  
Вы также можете сохранять nbt в PDC (Persistent Data Container), если хотите.
* Пример в игре: `integer::take::0::true`
* Конфиг предмета:
```yml
nbt:
  '0':
    key: take
    saveInPDC: true
    type: INT
    value: 0
```

### Функции Hiders

* Описание: настройки, связанные со скрытием функций, которые обычно показываются на вашем ExecutableItem. Все функции, даже скрытые, продолжают работать.
  * `hideEnchantments`: булево значение, определяющее, будут ли зачарования ExecutableItem отображаться в лоре.
  * `hideUnbreakable`: булево значение, определяющее, будет ли описание неразрушимости показано в лоре.
  * `hideAttributes`: булево значение, определяющее, будут ли атрибуты ExecutableItem отображаться в лоре.
  * `hidePotionEffects`: булево значение, определяющее, будут ли эффекты зелий ExecutableItem отображаться в лоре. В версиях 1.20.5 и выше используйте hideAdditionalTooltip.
  *   hideAdditionalTooltip (доступно только в 1.20.5++) 

      Настройка показа/скрытия эффектов зелий, информации о книгах и фейерверках, подсказок карт, узоров знамён и зачарований зачарованных книг. Заменяет старую hidePotionEffects
  * `hideUsage`: булево значение, определяющее, будет ли кастомная функция Usage плагина ExecutableItem для самого предмета отображаться в лоре.
    * Вы можете отобразить usage вручную с помощью плейсхолдера %usage%, добавив его при редактировании лора.
  * `hideDye`: булево значение, определяющее, будет ли цвет красителя (#\<color>) ExecutableItem отображаться в лоре.
  * `hideArmorTrim`: булево значение, определяющее, будет ли отделка брони ExecutableItem отображаться в лоре.
  * `hidePlacedOn`: булево значение, определяющее, будет ли NBT-тег «Can be placed on: \[...]» ExecutableItem отображаться в лоре.
  * `hideDestroys`: булево значение, определяющее, будет ли NBT-тег «Can destroy: \[...]» ExecutableItem отображаться в лоре.
  * `hideToolTip`: булево значение, определяющее, скрыта ли подсказка. (Доступно только в 1.20.5++)
* Пример:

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

### Функции Usage

В этом разделе объясняется, что такое usage и его функции.

#### Usage

* Описание: usage это целое число, хранящееся внутри вашего ExecutableItem, его можно изменять через usageModification внутри активатора или командами. Но это не просто сохранённое значение: оно создано, чтобы представлять «кастомную систему прочности» вашего ExecutableItem, то есть если usage каким-то образом достигает 0, ваш предмет удаляется.
* Пример: 
  * Usage, равный 1, не означает, что у предмета одна единица прочности: как мы объяснили выше, это кастомная система прочности. Предмет будет служить, пока usage не достигнет 0. Например, если вы добавите предмету активатор с функцией usageModification со значением "-1", то после одного срабатывания активатора ваш предмет исчезнет.
  * Продолжая ту же мысль: если usage равен 1 и нет активаторов, меняющих usage предмета, предмет будет служить бесконечно, пока опять же каким-либо образом команда или новый активатор, добавленный к предмету, не изменит usage на значение, равное 0 или меньше, и тогда предмет будет удалён.
    * ```yaml
      usage: 1
      ```
  * Как мы уже говорили, не думайте об usage только как о системе прочности, ведь он может и расти! Например, если у нас есть активатор, у которого в usageModification не отрицательное, а положительное значение, то usage будет увеличиваться при каждом срабатывании активатора ^^
  * Теперь, если вы хотите, чтобы предмет не увеличивался и не уменьшался, то есть вообще не использовал это кастомное хранилище значения, установите usage равным -1.
    * ```yaml
      usage: -1
      ```

#### Usage limit <CustomTag type="premium" />

* Описание: целое число, ограничивающее верхнее значение, которого может достигать usage. (Значение не может быть 0)
* Пример: 

```yaml
usageLimit: 600 #Usage will not be able to go up more than this value, -1 to don't take it into account
```

#### Uses per day

* Описание: ограничивает, сколько раз в день в реальной жизни можно использовать предмет
* Пример: 

```yaml
usePerDay:
  maxUsePerDay: 200 # -1 to ignore it
  messageIfMaxReached: '&4&l[ERROR] &c&oYou have reached the max use per day'
  cancelEventIfMaxReached: false
```

### Функции Food <CustomTag type="version" version="1.20.5" />

* Описание: эта функция позволяет настраивать параметры еды для вашего ExecutableItem
  * `nutrition`: целое число, обозначающее количество «половинок еды», которое восполнится у игрока после поедания предмета
    * Для лучшего понимания: у игрока максимум 20 единиц сытости, и в игре это отображается как 10 иконок голода, каждая из которых делится на 2.
  * `saturation`: целое число, обозначающее насыщение, которое игрок получит после поедания предмета.
  * `isMeat`: булево значение, которое заставляет считать предмет едой. Это применяется принудительно: если вы установите true, любой предмет, даже тот, который нельзя съесть, будет считаться едой и, следовательно, станет употребляемым.
  * `canAlwaysEat`: булево значение, определяющее, можно ли всегда есть предмет, даже когда шкала голода игрока заполнена.
*  Пример:

```yaml
foodFeatures:
  nutrition: 1
  saturation: 1
  isMeat: false
  canAlwaysEat: true
```

### Функции Consumable <CustomTag type="version" version="1.21.4" />

* Описание: функции, связанные с употребляемыми предметами, позволяют настраивать параметры потребления, это близко к функции food.
  * `enable`: булево значение, включающее или отключающее функции consumable
  * `animation`: ANIMATION\_TYPE, который будет воспроизводиться при поедании/употреблении ExecutableItem
  * `sound`: SOUND, который будет воспроизводиться при поедании/употреблении предмета
  * `hasConsumeParticles`: булево значение, определяющее, будут ли при поедании от предмета отлетать частицы
  * `consumeSeconds`: количество секунд, за которое предмет съедается/употребляется.
* Пример:

```yaml
consumableFeatures:
  enable: true
  animation: SPYGLASS
  sound: ITEM.ARMOR.EQUIP_DIAMOND
  hasConsumeParticles: false
  consumeSeconds: 3
```

### Настройки зелий

Здесь вы можете настроить функции зелий вашего ExecutableItem, если материал предмета является зельем.

#### Цвет зелья

* Описание: целое число цвета MapInfo, представляющее цвет. Используйте страницу вроде [https://www.tydac.ch/color/](https://www.tydac.ch/color/), чтобы получить значение MapInfo для нужного цвета.
* Пример:

```yaml
potionFeatures:
  potionColor: 10265481
```

#### Тип зелья

* Описание: тип зелья (Potion Type), которым вы хотите сделать предмет-зелье. Это только визуальная функция, она не влияет на реальное поведение зелья. Список доступен здесь: [Типы зелий](https://hub.spigotmc.org/javadocs/spigot/org/bukkit/potion/PotionType.html)
* Пример:

```yaml
potionFeatures:
  potionType: WIND_CHARGED
```

#### Эффекты зелья

* Описание: здесь вы можете создать эффекты зелья, которые будут у вашего предмета
  * `potionEffectType`: выбранный PotionEffectType, список доступен здесь: [Эффекты зелий](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/potion/PotionEffectType.html)
  * `isAmbient: булево значение, которое делает эффект зелья фоновым (ambient), из-за чего эффект зелья создаёт больше полупрозрачных частиц.
  * `duration`: целое число тиков (20 тиков = 1 секунда), обозначающее длительность эффекта зелья.
  * `amplifier`: целое число, обозначающее уровень/степень/силу эффекта зелья. Amplifier 0 означает уровень 1, amplifier 1 означает уровень 2 и так далее.
  * `hasParticles`: булево значение, включающее или отключающее показ частиц эффекта вокруг игрока.
  * `hasIcon`: булево значение, включающее или отключающее показ иконки эффекта в правом верхнем углу экрана игрока.
* Пример:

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

### Цвет брони

* Описание: если ваш ExecutableItem является экземпляром кожаной брони, то здесь вы можете выбрать значение цвета MapInfo, которое можно получить на сайте [https://www.tydac.ch/color/](https://www.tydac.ch/color/), чтобы изменить цвет.
  * <CustomTag type="version" version="1.21.3" /> На Paper `armorColor` также доступен для остальных частей брони (шлем, нагрудник, поножи, ботинки из любого материала, броня для лошади и волка) и для элитр. Он задаёт их ванильный компонент `dyed_color`, который кастомные модели (Nexo, ItemsAdder...) используют для своего оттенка: без него такая модель может быть невидимой. `/ei create` сохраняет этот цвет с предмета в вашей руке.
* Пример:

```yaml
armorColor: 7702341
```

### Настройки головы

Здесь вы можете выбрать конфигурацию головы, то есть кастомную голову по значению головы игрока или из базы данных.

#### Если у вас нет плагина базы данных голов <CustomTag type="version" version="1.13" />

* Если вы хотите добавить кастомную голову для 1.13++ без плагина базы данных, выполните следующие шаги:
  * Установите материал ExecutableItem как PLAYER\_HEAD
  * Зайдите на страницу с кастомными головами, например [https://minecraft-heads.com/custom-heads](https://minecraft-heads.com/custom-heads)
  *   Затем получите Value головы\

      
  * Теперь скопируйте это значение и вставьте его в функцию headValue плагина ExecutableItems
  * Пример:
  * ```yaml
    headValue: eyJ0ZXh0dXJlcyI6eyJTS0lOIjp7InVybCI6Imh0dHA6Ly90ZXh0dXJlcy5taW5lY3JhZnQubmV0L3RleHR1cmUvMTk4ZGY0MmY0NzdmMjEzZmY1ZTlkN2ZhNWE0Y2M0YTY5ZjIwZDljZWYyYjkwYzRhZTRmMjliZDE3Mjg3YjUifX19
    ```

#### Если у вас есть плагин Head Database <CustomTag type="version" version="1.12" />

* Если вы хотите добавить кастомную голову для 1.12++ и у вас есть плагин базы данных голов, выполните следующие шаги:
  * Откройте GUI вашего плагина и получите ID нужной головы
  * Затем вставьте его в функции головы в headDBID
  * Пример:
  * ```yaml
    headDBID: 44328
    ```
* Вот ссылки на случай, если плагина у вас нет и вы хотите его получить.
  * Премиум-версия: [Head Database](https://www.spigotmc.org/resources/head-database.14280/)
  * Бесплатная версия: [Head DB](https://www.spigotmc.org/resources/headdb-head-menu-auto-update-free.84967/)

### whitelistedWorlds

* Описание: список строк с названиями миров, в которых вы хотите запретить или разрешить игрокам использовать ExecutableItem.
* Пример:

```yaml
whitelistedWorlds:
- ZombieSurvivalWorld_the_end # This allows the use of the EI in that world
- '!ApocalypseWorld' # Using ! Disables the use of the EI in that world
```

### Store item info

* Описание: булево значение, определяющее, сохраняется ли информация в самом предмете. Сейчас сохраняется функция «owner». Поэтому, если вы хотите использовать плейсхолдер %owner% или условия, связанные с владельцем, эта опция должна быть включена.
* Пример:

```yaml
storeItemInfo: false
```

### Функции Owner

#### canBeUsedOnlyByTheOwner

* Описание: булево значение, определяющее, может ли предмет использоваться только владельцем.
  * Это работает, только если включён store item info, чтобы у предмета был владелец.
* Пример: 

```yaml
canBeUsedOnlyByTheOwner: false
```

#### cancelEventIfNotOwner

* Описание: булево значение, определяющее, отменяются ли все события, если предмет использует не владелец. Это означает, что если активатор, например, PLAYER\_BREAK\_BLOCK, и кто-то, кроме владельца, попытается использовать этот предмет, он не сможет сломать ни один блок, так как все события будут отменены.
  * Это работает, только если включён store item info, чтобы у предмета был владелец.
* Пример: 

```yaml
cancelEventIfNotOwner: false
```

#### onlyOwnerBlackListedActivators

* Описание: список ID активаторов вашего ExecutableItem, это чёрный список, который отключает действие canBeUsedOnlyByTheOwner, то есть все указанные здесь ID активаторов ExecutableItem смогут использовать все, даже если canBeUsedOnlyByTheOwner установлен в true.
  * Это работает, только если включён store item info, чтобы у предмета был владелец.
* Пример: 

```yaml
onlyOwnerBlackListedActivators:
- activator0
- activator1
```

### cancelEventIfNoPermission

* Описание: булево значение, определяющее, отменяются ли все события, если у игрока нет права (ei.item.\<id>) на использование предмета. Это означает, что если активатор, например, PLAYER\_BREAK\_BLOCK, и кто-то без права на использование этого предмета попытается его использовать, он не сможет сломать ни один блок, так как все события будут отменены.

```yaml
cancelEventIfNoPermission: true
```

### Сохранение предмета после смерти

* Описание: булево значение, определяющее, сохранит ли игрок предмет после смерти.
* Пример: 

```yaml
keepItemOnDeath: true
```

:::info
Совместимо с функцией keepInventory в WorldGuard и с ванильным gamerule keepInventory
:::

### Disable stack <CustomTag type="premium" />

* Описание: булево значение, определяющее, запрещено ли ExecutableItem складываться в стопки. Установка этой функции в true сделает customStackSize этого предмета равным 1.
* Пример: 

```yaml
disableStack: true
```

### customStackSize <CustomTag type="premium" /> <CustomTag type="version" version="1.20.5" />

* Описание: целое число, задающее размер стопки этого предмета. Оно переопределит текущий размер стопки.
* Для лучшего понимания: у ванильного diamond\_sword размер стопки равен 1, так как он не складывается, и с помощью этой функции вы можете увеличить это значение. С другой стороны, у земли размер стопки 64, но с помощью этой функции вы можете уменьшить его, например до 20.
* Пример: 

```yaml
customStackSize: 32
```

### Настройки переменных

* Описание: переменные это способ хранить информацию внутри вашего ExecutableItem. Они позволяют отслеживать количество, хранить позиции, по сути, вы можете хранить что угодно. Они помогают создавать динамичное и настраиваемое поведение предметов, то есть переменные позволяют создавать уникальное поведение для каждого предмета, сохраняя и отслеживая данные, специфичные для этого предмета. Например, можно отслеживать, сколько раз игрок использовал конкретный предмет или скольких игроков он убил с его помощью.
  * `variableName`: имя переменной, оно будет использоваться как ссылка через %var\_\<name>% для использования в лоре, внутри команд и так далее. Это имя не может быть "id" или "usage" и не может содержать пробелы.
  * `type`: VariableType переменной, возможны следующие типы с примерами использования:
    * STRING: с помощью этого типа переменной можно хранить значения STRING, такие как слова, числа, буквы, символы и так далее. Например, можно хранить имя последнего игрока, которого ударили. Этот тип переменной не поддерживает `variableModification(type:MODIFICATION)` для увеличения или уменьшения значения. Он статичен, пока его не заменит `variableModification(type:SET)`, который перезапишет старое значение.
    * NUMBER: с помощью этого типа переменной можно хранить значения FLOAT, то есть числа. Например, если вы хотите хранить количество сломанных блоков, количество убийств, отслеживать секунды до какого-то события и так далее. Этот тип переменной поддерживает `variableModification(type:MODIFICATION)` и `variableModification(type:SET)`.
    * LIST: эта переменная является списком и хранит значения STRING. Она полезна для хранения списка чего-либо, например, для отслеживания кликнутых блоков с добавлением их в этот список или для добавления сюда убитых игроков и так далее.
  * `isRefreshableClean`: булево значение, включающее очистку при обновлении. Это позволяет добавлять кастомные строки лора, которые не будут удаляться при обновлении переменной. Рекомендуется установить true.
  * `refreshTagDoNotEdit`: автоматически генерируется плагином. Помогает функциям `isRefreshableClean` работать правильно. Так что просто не трогайте его.
  * `papiParser`: строковое значение, содержащее строку PlaceholderAPI, в которой находится значение переменной для разбора. Его цель: позволить вставлять значения переменных внутрь плейсхолдеров PlaceholderAPI и отображать результаты в лоре. 
    * Пример:
      * ID переменной: `level`
      * Строковое значение papiParser: `%math_<VAR>*<VAR>%`
        * Строка `<VAR>` представляет текущее значение переменной при разборе. Если вы хотите расположить значение в нескольких частях строки плейсхолдера PlaceholderAPI, просто напишите `<VAR>` в тех местах, где оно должно находиться.
      * Строка плейсхолдера для вставки в лор: `%var_level_papi%`
* Пример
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
* Больше информации о других типах переменных можно найти на следующей странице:
  * [Переменные SCore](/tools-for-all-plugins-score/score-variables)

### Функции выдачи предмета при первом входе

* Описание: здесь вы можете настроить функцию выдачи предмета, когда игрок впервые заходит на сервер.
  * giveFirstJoin: булево значение, определяющее, включена ли функция
  * giveFirstJoinAmount: целое число, обозначающее, сколько предметов этого ExecutableItem будет выдано игроку.
  * giveFirstJoinSlot: слот, в который будет выдан ExecutableItem игроку.
* Пример:

```yaml
giveFirstJoinFeatures:
  giveFirstJoin: false
  giveFirstJoinAmount: 1
  giveFirstJoinSlot: 0
```

### Функция Item Recognition <CustomTag type="premium" />

* Описание: эта функция позволяет сделать так, чтобы другие предметы, не являющиеся ExecutableItem, вели себя как редактируемый вами ExecutableItem. Идея в том, чтобы работать с распознаваниями (recognitions): это список типов распознавания, и если один из них совпадает между вашим ExecutableItem и другим предметом (даже не ExecutableItem), функции ExecutableItem будут работать и на этом другом предмете. Это действует, пока предмет распознаётся по требованиям распознавания.
  * Доступные варианты распознавания:
    * NAME:  включает распознавание для всех предметов, совпадающих с кастомным названием ExecutableItem
    * MATERIAL: включает распознавание для всех предметов, совпадающих с материалом ExecutableItem
    * LORE: включает распознавание для всех предметов, совпадающих с лором ExecutableItem
* Например, если вы создадите ExecutableItem алмазную кирку с активатором PLAYER\_RIGHT\_CLICK и командой "SEND\_MESSAGE I am a pickaxe", то при каждом правом клике в чат Minecraft будет отправляться это сообщение. Теперь, если вы включите item recognition, скажем, для материала, ВСЕ алмазные кирки на сервере будут запускать этот активатор, и сообщение будет отображаться.
* Пример: 

```yaml
recognitions:
- NAME
- MATERIAL  
- LORE 
```

* Примеры сценариев:
  * Если у предмета EI включено только item recognition `MATERIAL` и он является DIAMOND, все алмазы, существующие на сервере, будут вести себя как этот предмет EI
  * Если у предмета EI включено только item recognition `NAME` и он называется "\&dAngle", то при попытке использовать любой предмет с названием "\&dAngle" он будет вести себя как исходный предмет EI. НО если название было "\&eAngle" или другое, это не сработает.
  * Если у предмета EI включено только item recognition `LORE`, предмет будет вести себя как EI, только если у него ТОЧНО такие же цветовые коды в строках лора и в точности такой же регистр букв и символов.
  * Если у предмета EI включены только item recognition `MATERIAL` и `NAME`, у предметов должны быть ТОЧНОЕ НАЗВАНИЕ и МАТЕРИАЛ предмета EI, чтобы предмет считался предметом EI.
* Помните: если у одного из ваших ExecutableItems включено распознавание по MATERIAL, не стоит использовать другие распознавания по MATERIAL для другого ExecutableItem с тем же MATERIAL. Причина в том, что если есть 2 предмета ExecutableItems с включённым распознаванием MATERIAL и оба являются DIAMOND\_BLOCK, то при срабатывании DIAMOND\_BLOCK наибольший приоритет будет у первого из них в алфавитном порядке.

## Функции Use cooldown <CustomTag type="version" version="1.21.2" /> <CustomTag type="premium" />

* Описание: функция, которая добавляет предмету кулдаун использования в ванильном стиле, как у эндер-жемчуга или плода хоруса.
  * `cooldownGroup`: строковое значение, определяющее группу кулдауна. Предметы с одной и той же группой кулдауна будут делить один кулдаун. Должно быть в нижнем регистре и соответствовать формату NamespacedKey (например, "mygroup" или "namespace:mygroup")
  * `vanillaUseCooldown`: целое число, обозначающее длительность кулдауна в секундах
* Оба ключа находятся в корне конфига предмета (не в секции)
* Пример:

```yaml
cooldownGroup: "custom_weapon_group"
vanillaUseCooldown: 5
```

:::info
Этот кулдаун отличается от системы кулдаунов активаторов. Это ванильный кулдаун Minecraft, при котором предмет в хотбаре отображается «затемнённым» в течение периода кулдауна.
:::


## В зависимости от типа предмета

### Функции Container

* Описание: здесь вы можете настроить функции контейнера, если блок является контейнером, например сундуком или бочкой.
  * `isLocked`: булево значение, определяющее, заперт ли контейнер
  * `lockedName`: строковое значение, представляющее название ключа, если контейнер заперт. Это функция Minecraft: если у вас есть предмет с таким же названием, как lockedName, вы сможете открыть сундук, иначе нет.
  * `containerContent`: список материалов внутри контейнера при размещении в формате slot:\<slot>;\<material>
* Пример:

```yaml
containerFeatures:
  isLocked: true
  lockedName: thisIsTheKey
  containerContent:
  - slot:0;minecraft:loom
```

### Tool Rules <CustomTag type="version" version="1.20.5" />

Описание: здесь вы можете выбрать правила инструментов.

#### Enable

* Описание: булево значение, определяющее, включены ли Tool Rules.
* Пример:

```yaml
toolRules:
  enable: true
```

#### Default mining speed

* Описание: дробное значение, задающее скорость добычи ExecutableItem по умолчанию.
* Пример:

```yaml
toolRules:
  enable: true
  defaultMiningSpeed: 1.0
```

#### Damage per block break

* Описание: целое число, задающее значение прочности, которое будет отниматься после того, как ExecutableItem сломает блок. 
* Пример:

```yaml
toolRules:
  enable: false
  damagePerBlock: 1
```

#### Specific tool rules

* Описание: вы можете выбрать скорость добычи и выпадение для определённых блоков с ExecutableItem, чтобы настроить инструмент.
  * `miningSpeed`: дробное значение, задающее скорость добычи ExecutableItem для блоков, выбранных в правиле инструмента.
  * `correctForDrops`: булево значение, определяющее, будет ли блок выпадать при использовании ExecutableItems.
  * `blocks`: список БЛОКОВ, к которым применяются правила инструмента.
* Пример:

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

* Описание: функция, позволяющая иметь уже заряженные снаряды, когда ExecutableItem является арбалетом и выдаётся игроку.
  * Формат материала должен быть таким: `minecraft:<id>`. Пока поддерживаются ванильные предметы.
* Пример:

```yaml
material: CROSSBOW
chargedProjectiles:
- minecraft:arrow
```

### bundleContent

* Описание: функция, позволяющая иметь уже заполненное содержимое, если ExecutableItems является набором-мешком (bundle) и выдаётся игроку.
  * Формат материала должен быть таким: `minecraft:<id>`. Пока поддерживаются ванильные предметы.
* Пример:

```yaml
material: BUNDLE
bundleContent:
- minecraft:stone
- minecraft:dirt
```

### Функции Firework

* Описание: функция, позволяющая настроить параметры фейерверка, если ExecutableItems является фейерверком.
* Пример:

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

Для цветов можно использовать как обычные [названия цветов](https://hub.spigotmc.org/javadocs/spigot/org/bukkit/ChatColor.html), так и `RGB-<0-255>-<0-255>-<0-255>`

### Функции Spawner <CustomTag type="version" version="1.20.5" />

* Описание: функция, позволяющая создавать кастомный спавнер с помощью ExecutableItems
* Настройки:
  * `spawnCount`: определяет, сколько сущностей появляется при каждом спавне
  * `spawnDelay`: определяет задержку первого спавна после установки спавнера (в тиках, 20 тиков = 1 секунда)
  * `spawnRange`: радиус спавна
  * `requiredPlayerRange`: определяет, на каком максимальном расстоянии должен находиться игрок, чтобы активировать спавнер
  * `minSpawnDelay`: минимальная задержка между спавнами  (в тиках, 20 тиков = 1 секунда)
  * `minSpawnDelay`: максимальная задержка между спавнами  (в тиках, 20 тиков = 1 секунда)
  * `maxNearbyEntities`: максимальное количество сущностей вокруг спавнера
  * `addSpawnerNbtToItem`: добавлять ли в предмет тег компонентов спавнера (лучше оставить false). Когда значение false, плагин будет добавлять теги только при установке спавнера.
  * `potentialSpawns`: определяет potentialSpawns вашего спавнера с весом

:::tip
Лучше сначала создать спавнер в [MCStaker](https://mcstacker.net/?cmd=give), затем выдать его себе в игре и, наконец, взять его в руку и выполнить /ei create.\
Это автоматически импортирует функции спавнера в ваши ExecutableItems.
:::

* Пример:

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

### Функции Instrument <CustomTag type="version" version="1.20.5" />

* Описание: функция, позволяющая настроить звук козьего рога для предметов. Эта функция работает только для предметов с материалом GOAT_HORN.
  * `enable`: булево значение, включающее или отключающее функции instrument
  * `instrument`: звук музыкального инструмента, который будет воспроизводиться при использовании козьего рога. [Музыкальные инструменты](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/MusicInstrument.html)
* Пример:

```yaml
material: GOAT_HORN
instrumentFeatures:
  enable: true
  instrument: DREAM_GOAT_HORN
```

### Функции Weapon <CustomTag type="version" version="1.21.5" /> <CustomTag type="paper" />

* Описание: функция, позволяющая настроить боевые параметры оружия для предметов.
  * `enable`: булево значение, включающее или отключающее функции weapon
  * `disableBlockingTime`: целое число, обозначающее, как долго (в секундах) щит цели будет отключён после удара этим оружием
  * `damagePerAttack`: целое число, обозначающее урон прочности, который это оружие получает за одну атаку (по умолчанию: 5)
* Пример:

```yaml
weaponFeatures:
  enable: true
  disableBlockingTime: 3
  damagePerAttack: 2
```


### Функции Blocks attacks <CustomTag type="version" version="1.21.5" /> <CustomTag type="paper" />

* Описание: функция, позволяющая настроить, как предметы блокируют атаки, подобно щитам. Это позволяет сделать любой предмет способным блокировать урон.
  * `enable`: булево значение, включающее или отключающее функции blocks attacks
  * `blockDelay`: целое число, обозначающее задержку в секундах, прежде чем предмет сможет снова блокировать после использования
  * `blockSound`: звук, который воспроизводится при успешной блокировке атаки
  * `disableSound`: звук, который воспроизводится, когда блокировка отключается (после того как её пробили)
  * `disableCooldownScale`: значение double (множитель), определяющее, как долго длится отключение блокировки после того, как её пробили (по умолчанию: 1.0)
  * `damageReductions`: список конфигураций снижения урона, определяющих, насколько снижается урон для каждого типа урона
  * `bypassedBy`: тип урона, который полностью обходит эту блокировку
* Пример:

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

#### Конфигурация снижения урона

Каждая запись снижения урона имеет следующие настройки:
* `baseDamageBlocked`: базовое количество блокируемого урона (фиксированное снижение)
* `factorDamageBlocked`: процент блокируемого урона (0.5 = снижение на 50%)
* `horizontalBlockingAngle`: угол в градусах, из которого можно блокировать атаки (90 = передняя четверть, 180 = передняя половина, 360 = все направления). Должен быть больше 0.
* `damageTypes`: список типов урона, к которым применяется это снижение. Доступные типы смотрите в [Типы урона](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/damage/DamageType.html).

:::tip
С помощью этой функции вы можете создавать кастомные «щиты» из разных материалов. Например, можно сделать книгу, блокирующую магический урон, или алмаз, блокирующий физические атаки!
:::
