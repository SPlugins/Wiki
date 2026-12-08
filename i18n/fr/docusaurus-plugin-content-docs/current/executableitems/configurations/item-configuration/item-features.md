---
description: >-
  Découvrez toutes les fonctionnalités d'un item ExecutableItems : activateurs,
  matériau, lore, attributs, durabilité, Custom Model Data, Hiders, variables et
  plus.
source_hash: c5f39c19c8bc6025
translated_at: '2026-12-04T21:25:59.414Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
import CustomTag from '@site/src/components/CustomTag';

# Fonctionnalités des items

Liste des fonctionnalités des items, ce sont les premières choses à configurer sur votre item.

Les fonctionnalités premium sont signalées par le tag :  <CustomTag type="premium" />

### Activateurs

* Fonctionnalités très importantes qui vous permettent d'ajouter des capacités à votre item
* Wiki dédié à cette fonctionnalité : [Liste des activateurs EI](../activator-configuration/list-of-the-activators.md) et [Fonctionnalités des activateurs EI](/executableitems/configurations/activator-configuration/activators-features.md)


### Matériau de l'item

* Info : le matériau de l'item Minecraft de l'Executable Item
* Exemple : si je veux que l'ExecutableItem ait comme item de base du DIAMOND, cela donnerait

```yaml
material: DIAMOND
```

* Vous pouvez consulter la liste des matériaux via ce lien : [Liste des matériaux](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/Material.html)
* Si vous voulez définir une tête personnalisée comme matériau de l'item, consultez ce lien : [Paramètres de tête](/executableitems/configurations/item-configuration/item-features#head-settings).

### Nom ou DisplayName de l'item

* Info : le nom d'affichage de l'item. C'est le nom visible.
* Exemple : si je veux que mon item ait comme nom d'affichage un titre rouge « Epic Sword », cela donnerait

```yaml
name: '&cEpic Sword'
```

* Si vous voulez utiliser des couleurs HEX dans votre nom d'affichage, vous pouvez procéder ainsi :
  * Rendez-vous sur un site qui vous aide à choisir une couleur pour obtenir son code couleur hexadécimal. Nous recommandons [https://htmlcolorcodes.com/](https://htmlcolorcodes.com/)
  * Choisissez ensuite la couleur de votre choix et notez / copiez son code hexadécimal. [Référence](https://imgur.com/a/tNWtA0a)
  * Avec ce code hexadécimal, vous devez ajouter « # » au début, et cela se placera avant le texte que vous voulez colorer. #\<HEX\_COLOR\_CODE>\<What you want to color>
  * Vous obtiendrez finalement quelque chose comme **`#DB6725&lPractice`**, qui s'affichera avec la couleur que vous avez sélectionnée [en jeu](https://imgur.com/a/7umxduF).

### Lore ou description de l'item

* Info : le lore ou la description de l'item
* Exemple :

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

* Vous pouvez utiliser des placeholders dans le lore. Gardez simplement à l'esprit que si vous utilisez des placeholders en dehors du plugin, puis que vous ajoutez de nouveaux contenus au lore (enchantements personnalisés, texte personnalisé), dès qu'un des placeholders se rafraîchit, tout ce qui a été ajouté en dehors des plugins Ssomar sera supprimé. Pour éviter cela, il faut ne pas rafraîchir le lore, mais cela signifie que les placeholders ne seront pas mis à jour. Vous devez choisir ce que vous préférez. En conclusion : DES ÉLÉMENTS SUPPLÉMENTAIRES DANS LE LORE signifient PAS DE RAFRAÎCHISSEMENT, donc PAS de placeholders EI personnalisés dans le lore, s'il vous plaît.

:::info
Pour laisser une ligne vide entre les lignes du lore, vous pouvez ajouter '' dans le fichier de config. Si vous modifiez le lore dans Minecraft avec le GUI personnalisé, vous devrez alors utiliser '\&f'.
:::

:::info
Pour ExecutableItems gratuit, il y a une ligne « Made with ExecutableItems » : elle ne peut pas être supprimée, c'est la contrepartie de la mise à jour qui a fait passer le nombre d'items de 25 à 500.
:::

### Effet de brillance (brillance d'enchantement)

* Info : valeur booléenne qui permet de choisir si l'executable item a un aspect brillant / enchanté.
* Exemple : 

```yaml
glow: true
```

### Désactiver la brillance d'enchantement <CustomTag type="version" version="1.20.5" />

* Info : valeur booléenne qui force l'item à ne pas avoir l'effet de brillance, même s'il est enchanté. 
* Exemple : 

```yaml
disableEnchantGlow : true
```

:::info
ASTUCE : vous pouvez aussi retirer l'effet de brillance de certains items vanilla, comme l'étoile du Nether par exemple.
:::

### Afficher des conditions dans le lore de l'item

* Info : permet d'afficher des conditions dans le lore de l'item.
* Exemple : 

```yaml
displayConditions:
  playerConditions:
    ifSneaking: true
  worldConditions: {}
  itemConditions: {}
  placeholdersConditions: {}
  enableFeature: true
```

### Durabilité de l'item

* Info : définissez la valeur de durabilité de l'item.
  * Pour les versions 1.20.5- : la valeur de durabilité doit être inférieure ou égale à la durabilité maximale vanilla de l'item sélectionné.
  * Exemple : 
```yaml
durability: 150
```
  * Pour les versions 1.20.5+ : l'option de durabilité peut être personnalisée, ce qui permet de nouvelles fonctionnalités comme la synchronisation entre l'utilisation de l'ExecutableItem et la valeur de durabilité, ainsi que le choix d'une durabilité maximale personnalisée.
  * Exemple :
```yaml
isDurabilityBasedOnUsage: true
maxDurability: 20 
durability: 19
```

### Enchantements de l'item

* Info : définit les enchantements initiaux que l'executable item aura lorsqu'il est donné.
* Exemple :

```yaml
enchantments:
  enchantment1: #ID Of this enchantment, you can add as many as you want
    enchantment: sharpness
    level: 1
```

### Unbreakable

* Info : valeur booléenne qui permet de choisir si l'executable item sera incassable ou non
* Exemple : 

```yaml
unbreakable: true
```

### Attributs <CustomTag type="version" version="1.12" />

* Info : vous pouvez définir les attributs de l'ExecutableItem.
  * `attribute` : le type d'attribut. Liste ici : [Liste des attributs](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/attribute/Attribute.html)
  * `uuid` : un code dont Minecraft a besoin pour assigner les modificateurs d'attribut. Vous pouvez l'ignorer.
  * `name` : le nom d'affichage de l'Attribute Modifier. Il vous est utile pour noter ce qu'il fait. Il n'a pas d'autre effet que de permettre de le visualiser dans le GUI.
  * `operation` : le type d'opération que l'AttributeModifier effectuera. Liste ici : [Opérations](https://hub.spigotmc.org/javadocs/spigot/org/bukkit/attribute/AttributeModifier.Operation.html)
  * `amount` : la valeur de l'AttributeModifier, elle sera appliquée à l'attribut en utilisant l'opération sélectionnée.
  * `slot` : le slot sur lequel l'AttributeModifier fonctionnera.
  * Exemple :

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
**Si vous utilisez la version 1.12, vous devrez suivre ces étapes :**

* Ce processus nécessite la version premium d'EI <CustomTag type="premium" />
* Générez votre item avec ses attributs sur un site web. Nous suggérons [https://mapmaking.fr/give1.12/](https://mapmaking.fr/give1.12/)
* Donnez ensuite l'item à vous-même dans Minecraft
* Tout en le tenant en main, exécutez la commande /ei create \<id>
* Et voilà ! Votre EI a maintenant les attributs importés automatiquement.
:::

#### **Conserver les attributs par défaut**

* Info : valeur booléenne pour conserver ou non les attributs par défaut de l'item.
* Exemple :

```yaml
keepDefaultAttributes: true
ignoreKeepDefaultAttributesFeature: false
```

:::warning
En 1.21+, un item sans attributs propres qui n'a pas ces deux lignes **perd les attributs par défaut de son matériau** : une épée frappe comme un poing, une pièce d'armure ne donne aucune armure. ExecutableItems liste ces items dans la console après chaque chargement. Pour corriger tous vos items d'un coup : `/ei util-set-keepdefaultattributes-all-ei true`.
:::

:::info Table de forge
Avec `keepDefaultAttributes: true`, un item amélioré à la table de forge (diamant vers netherite) reçoit les attributs par défaut de son nouveau matériau (armure, robustesse et résistance au recul de la netherite). Les attributs propres à l'item sont conservés.
:::

* Sur ce lien, vous trouverez un tutoriel sur les attributs et leurs fonctionnalités.

<iframe width="560" height="315" src="https://www.youtube.com/embed/HqyF0QBYIY4" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>


#### **ignoreKeepDefaultAttributesFeature:** 

* Info : ignore le paramètre de conservation des attributs par défaut. Utile pour le troisième cas de l'explication du tableau :
* Exemple :

```yaml
ignoreKeepDefaultAttributesFeature: true
```

### Custom model data <CustomTag type="version" version="1.14" />

* Info : 
  * Pour les versions de Minecraft antérieures à la 1.21.4 : entier qui définit la valeur de la fonctionnalité customModelData de l'item. Utile pour créer différentes textures pour un item.
  * Depuis la version 1.21.4 de Minecraft, vous pouvez désormais ajouter du texte et des booléens.
* Exemple : 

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

* Tutoriel : [https:/.ssomar.com/executableitems/questions-or-guides/premium-custom-textures](https:/.ssomar.com/executableitems/questions-or-guides/premium-custom-textures)

### Fonctionnalités de rareté de l'item <CustomTag type="version" version="1.20.5" />

* Info : la rareté est une statistique vanilla appliquée aux items et aux blocs pour indiquer leur valeur et leur facilité d'obtention. Elle n'a aucun effet sur le gameplay. Il existe quatre niveaux de rareté : Common, Uncommon, Rare et Epic.
  * `enableRarity` : booléen qui indique si la fonctionnalité est activée ou non
  * `rarity` : type de rareté
* Exemple :

```yaml
itemRarity:
  enableRarity: false
  rarity: COMMON
```

### Fonctionnalités Equippable <CustomTag type="version" version="1.21.2" />

* Info : cette section configure le comportement d'un item équipable. Lorsqu'il est activé, l'item peut être équipé dans un slot désigné, en déclenchant éventuellement un effet sonore. Vous pouvez aussi spécifier un modèle personnalisé pour l'item équipé, définir s'il subit des dégâts lorsque le porteur est blessé, et définir des flags pour autoriser ou restreindre l'échange et la mise au rebut. Vous pouvez en outre restreindre les entités autorisées à équiper l'item.
  * `enable` : mettez true pour activer l'équipement de cet item
  * `slot` : le slot d'équipement (par ex. CHEST, HEAD, LEGS, FEET) où l'item est équipé
  * `enableSound` : booléen pour jouer un son lorsque l'item est équipé
  * `sound` : effet sonore à jouer lors de l'équipement
  * `equipModel` : (facultatif) modèle personnalisé pour l'item équipé (par ex. « mynamespace:mymodel »)
  * `cameraOverlay` : (facultatif) overlay de caméra personnalisé lorsque l'item est équipé
  * `damageableOnHurt` : booléen qui indique si l'item perd de la durabilité lorsque le porteur est blessé
  * `dispensable` : booléen qui indique si l'item peut être jeté (retiré / lâché)
  * `swappable` : booléen qui indique si l'item peut être équipé avec un clic droit (il est échangé avec l'item porté dans ce slot)
  * `allowedEntities` : liste des entités autorisées à équiper cet item
* Exemple :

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

### Fonctionnalités Repairable <CustomTag type="version" version="1.21.2" />

* Info : fonctionnalités liées à la réparation de l'ExecutableItem.
  * `enable` : valeur booléenne qui indique si la fonctionnalité est activée ou non
  * `repairCost` : valeur entière qui représente le coût de réparation à l'enclume
* Exemple :

```yaml
repairableFeatures:
    enable: false
    repairCost: 2 
```

### Glider <CustomTag type="version" version="1.21.2" />

* Info : fonctionnalité qui permet de planer avec l'item comme on le ferait avec l'item vanilla « elytra ».
* Exemple :

```yaml
glider: false
```

### itemModel <CustomTag type="version" version="1.21.2" />

* Info : chemin d'un modèle d'item personnalisé dans le pack de textures, au format \<mynamespace\:model\_id>, qui ciblera assets/\<mynamespace>/models/item/\<model\_id>.
* Exemple :

```yaml
itemModel: "" # "mynamespace:mymodel"
```

### tooltipModel <CustomTag type="premium" /> <CustomTag type="version" version="1.21.2" />

* Info : chemin d'un modèle de tooltip personnalisé dans le pack de textures, au format \<mynamespace\:model\_id>, qui ciblera /assets/\<mynamespace>/textures/gui/sprites/tooltip/\<id>\_frame
* Exemple :

```yaml
tootipModel: "" # "mynamespace:mymodel"
```

### Fonctionnalités liées à l'item lâché au sol

Vous allez découvrir ici les fonctionnalités qui ne sont visibles que lorsque l'item est lâché au sol.

#### Brillance au sol

* Info : lorsque l'item est lâché, il a un effet de brillance
* Exemple : 

```yaml
dropFeatures:
  glowDrop: false
```

#### Couleur de brillance lorsqu'il est lâché

* Info : si l'item a glowEffect activé, il est possible de choisir la couleur de l'effet de brillance lorsqu'il est lâché.
* Couleurs possibles : [Référence des couleurs](https://hub.spigotmc.org/javadocs/spigot/org/bukkit/ChatColor.html)
* Exemple :

```yaml
dropFeatures:
  glowDrop: false
  glowDropColor: WHITE
```

#### Nom d'affichage lorsque l'item est lâché

* Info : choisissez si l'item affichera son nom d'affichage sous forme de texte flottant lorsqu'il est lâché.
* Exemple : 

```yaml
dropFeatures:
  displayNameDrop: true
```

###  Tags NBT

* Info : nécessite le plugin [**NBTAPI**](https://www.spigotmc.org/resources/nbt-api.7939/) disponible sur Spigot.
Cette fonctionnalité vous permet d'ajouter vos propres tags NBT dans votre ExecutableItem.
  * `type` : le type de valeur que vous stockez, par ex. :
    * BOOLEAN: true | false
    * STRING: car
    * INTEGER: 6
    * DOUBLE: 17.6
    * COMPOUND : exemple ci-dessous, cela dépendra de vos besoins et de ce que vous voulez ajouter.
  * `key` : la clé de type chaîne qui représente ce stockage NBT
  * `value` : valeur du tag NBT que vous ajoutez
* Exemple :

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

### Tags Bukkit

* Info : vous pouvez ajouter des valeurs de tags Bukkit à votre ExecutableItem.
* Exemple :

```yaml
tags:
 - mytag:blabla1
 - myothertag:blabla2
```

En jeu, cela sera représenté dans PublicBukkitValues, comme ceci

```yaml
"executableitems:mytag":"blabla1"
"executableitems:myothertag":"blabla2"
```

Vous pouvez aussi écrire des placeholders %rand% dans le champ de valeur des NBT. Cela ne fonctionne que pour les types de données STRING, INTEGER et DOUBLE
```yaml
nbt:
 '1': #Id of this nbt, you can add as many as you want
    type: INT
    key: 'MyKeyTag'
    value: '%rand:-100|100%'
```
Fonctionne aussi dans l'éditeur en jeu
```
INTEGER::foo::%rand:1|2%
```  
  
Vous pouvez également enregistrer des NBT dans le PDC (Persistent Data Container) si vous le souhaitez.
* Exemple en jeu : `integer::take::0::true`
* Config de l'item :
```yml
nbt:
  '0':
    key: take
    saveInPDC: true
    type: INT
    value: 0
```

### Fonctionnalités Hiders

* Info : paramètres liés au masquage de fonctionnalités normalement affichées sur votre ExecutableItem. Toutes les fonctionnalités, même masquées, restent fonctionnelles.
  * `hideEnchantments` : valeur booléenne qui indique si les enchantements de l'ExecutableItem seront affichés dans le lore ou non.
  * `hideUnbreakable` : valeur booléenne qui indique si la description d'incassabilité sera affichée dans le lore ou non.
  * `hideAttributes` : valeur booléenne qui indique si les attributs de l'ExecutableItem seront affichés dans le lore ou non.
  * `hidePotionEffects` : valeur booléenne qui indique si les effets de potion de l'ExecutableItem seront affichés dans le lore ou non. Dans les versions 1.20.5 ou supérieures, utilisez hideAdditionalTooltip.
  *   hideAdditionalTooltip (disponible uniquement en 1.20.5+) 

      Paramètre pour afficher / masquer les effets de potion, les informations de livre et de feu d'artifice, les tooltips de carte, les motifs de bannières et les enchantements des livres enchantés. Il remplace l'ancien hidePotionEffects
  * `hideUsage` : valeur booléenne qui indique si la fonctionnalité personnalisée Usage du plugin ExecutableItems, pour l'item lui-même, sera affichée dans le lore ou non.
    * Vous pouvez afficher manuellement l'usage avec le placeholder %usage% en l'ajoutant lors de la modification de votre lore.
  * `hideDye` : valeur booléenne qui indique si la couleur de teinture (#\<color>) de l'ExecutableItem sera affichée dans le lore ou non.
  * `hideArmorTrim` : valeur booléenne qui indique si l'armor trim de l'ExecutableItem sera affiché dans le lore ou non.
  * `hidePlacedOn` : valeur booléenne qui indique si le tag NBT « Can be placed on: \[...] » de l'ExecutableItem sera affiché dans le lore ou non.
  * `hideDestroys` : valeur booléenne qui indique si le tag NBT « Can destroy: \[...] » de l'ExecutableItem sera affiché dans le lore ou non.
  * `hideToolTip` : valeur booléenne qui indique si le tooltip est masqué ou non. (Disponible uniquement en 1.20.5+)
* Exemple :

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

### Fonctionnalités Usage

Cette section explique ce qu'est l'usage et ses fonctionnalités.

#### Usage

* Info : l'usage est une valeur entière stockée dans votre ExecutableItem, elle peut être modifiée via usageModification dans un activateur ou via des commandes. Mais ce n'est pas qu'une simple valeur stockée : elle a été conçue pour représenter le « système de durabilité personnalisé » de votre ExecutableItem, ce qui signifie que si l'usage atteint 0 d'une manière ou d'une autre, votre item est supprimé.
* Exemple : 
  * Un usage de 1 ne signifie pas que l'item a une durabilité de un, comme nous l'avons expliqué précédemment, c'est un système de durabilité personnalisé. L'item durera tant que l'usage n'atteint pas 0. Par exemple, si vous ajoutez à votre item un activateur qui a la fonctionnalité usageModification avec la valeur « -1 », dès que l'activateur se déclenche une fois, votre item disparaît.
  * Dans la même idée, avec un usage de 1, si nous n'avons aucun activateur qui modifie l'usage de l'item, notre item durera indéfiniment, jusqu'à ce que, encore une fois, une commande ou un nouvel activateur ajouté à l'item modifie l'usage à une valeur inférieure ou égale à 0, auquel cas l'item sera supprimé.
    * ```yaml
      usage: 1
      ```
  * L'usage, comme nous l'avons dit, ne doit pas être vu comme un simple système de durabilité, car il peut aussi augmenter ! Par exemple, si nous avons un activateur qui, au lieu d'avoir une valeur négative dans usageModification, a une valeur positive, alors notre usage augmentera à chaque déclenchement de l'activateur ^^
  * Maintenant, si vous ne voulez que votre item augmente ni ne diminue, c'est-à-dire ne pas utiliser ce stockage de valeur personnalisé, vous pouvez définir l'usage à -1.
    * ```yaml
      usage: -1
      ```

#### Limite d'usage <CustomTag type="premium" />

* Info : valeur entière qui limite le maximum que l'usage peut atteindre. (La valeur ne peut pas être 0)
* Exemple : 

```yaml
usageLimit: 600 #Usage will not be able to go up more than this value, -1 to don't take it into account
```

#### Utilisations par jour

* Info : limite le nombre de fois où vous pouvez utiliser l'item chaque jour en temps réel
* Exemple : 

```yaml
usePerDay:
  maxUsePerDay: 200 # -1 to ignore it
  messageIfMaxReached: '&4&l[ERROR] &c&oYou have reached the max use per day'
  cancelEventIfMaxReached: false
```

### Fonctionnalités Food <CustomTag type="version" version="1.20.5" />

* Info : cette fonctionnalité vous permet de personnaliser les paramètres de nourriture liés à votre ExecutableItem
  * `nutrition` : valeur entière qui représente le nombre de « demi-nourritures » restaurées au joueur lorsque l'item est mangé
    * Pour mieux comprendre, le joueur a 20 points de nutrition au maximum, affichés en jeu sous forme de 10 icônes de faim, chaque icône pouvant être divisée en 2.
  * `saturation` : valeur entière qui représente la saturation que le joueur recevra lorsque l'item est mangé.
  * `isMeat` : valeur booléenne qui fera considérer l'item comme de la nourriture. Ce paramètre est appliqué de force : si vous mettez cette valeur à true, n'importe quel item, même ceux qui ne peuvent pas être mangés, sera considéré comme de la nourriture et sera donc consommable.
  * `canAlwaysEat` : valeur booléenne qui indique si l'item peut toujours être mangé, même lorsque la barre de nourriture du joueur est pleine.
*  Exemple :

```yaml
foodFeatures:
  nutrition: 1
  saturation: 1
  isMeat: false
  canAlwaysEat: true
```

### Fonctionnalités Consumable <CustomTag type="version" version="1.21.4" />

* Info : fonctionnalités liées au consommable, elles permettent de personnaliser les options de consommation, et sont proches de la fonctionnalité Food.
  * `enable` : booléen qui indique l'activation ou la désactivation des fonctionnalités consumable
  * `animation` : ANIMATION\_TYPE qui sera joué lorsque l'ExecutableItem est mangé / consommé
  * `sound` : SOUND qui sera joué lorsque l'item est mangé / consommé
  * `hasConsumeParticles` : valeur booléenne qui indique si l'item produira des particules lorsqu'il est mangé
  * `consumeSeconds` : nombre de secondes nécessaires pour manger / consommer l'item.
* Exemple :

```yaml
consumableFeatures:
  enable: true
  animation: SPYGLASS
  sound: ITEM.ARMOR.EQUIP_DIAMOND
  hasConsumeParticles: false
  consumeSeconds: 3
```

### Paramètres de potion

Vous pouvez ici personnaliser les fonctionnalités de potion de votre ExecutableItem si le matériau de l'item est une potion.

#### Couleur de la potion

* Info : entier de couleur MapInfo qui représente une couleur. Utilisez une page comme [https://www.tydac.ch/color/](https://www.tydac.ch/color/) pour obtenir la valeur MapInfo d'une couleur.
* Exemple :

```yaml
potionFeatures:
  potionColor: 10265481
```

#### Type de potion

* Info : le type de potion que vous voulez pour l'item potion. C'est uniquement une fonctionnalité visuelle, elle n'affecte pas le comportement réel de la potion. La liste est disponible ici : [Types de potion](https://hub.spigotmc.org/javadocs/spigot/org/bukkit/potion/PotionType.html)
* Exemple :

```yaml
potionFeatures:
  potionType: WIND_CHARGED
```

#### Effets de potion

* Info : vous pouvez ici créer les effets de potion que votre item aura
  * `potionEffectType` : PotionEffectType sélectionné, liste disponible ici : [Effets de potion](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/potion/PotionEffectType.html)
  * `isAmbient : valeur booléenne qui rend la potion ambiante, ce qui fait produire à l'effet de potion davantage de particules, plus translucides.
  * `duration` : valeur entière en ticks (20 ticks = 1 seconde) qui représente la durée de l'effet de potion.
  * `amplifier` : valeur entière qui représente le niveau / la force de l'effet de potion. Un amplifier de 0 signifie niveau 1, un amplifier de 1 signifie niveau 2, et ainsi de suite.
  * `hasParticles` : valeur booléenne qui active ou désactive l'affichage des particules de l'effet autour du joueur.
  * `hasIcon` : valeur booléenne qui active ou désactive l'affichage de l'icône de l'effet en haut à droite de l'écran du joueur.
* Exemple :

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

### Couleur d'armure

* Info : si votre ExecutableItem est une instance d'armures en cuir, vous pouvez ici choisir une valeur de couleur MapInfo que vous pouvez obtenir sur ce site [https://www.tydac.ch/color/](https://www.tydac.ch/color/) pour changer la couleur.
  * <CustomTag type="version" version="1.21.3" /> Sur Paper, `armorColor` est aussi disponible sur les autres pièces d'armure (casque, plastron, jambières, bottes de n'importe quel matériau, armure de cheval et de loup) et sur l'élytre. Il définit leur composant vanilla `dyed_color`, que les modèles personnalisés (Nexo, ItemsAdder...) utilisent pour leur teinte : sans lui, un tel modèle peut être invisible. `/ei create` conserve cette couleur à partir de l'item que vous tenez en main.
* Exemple :

```yaml
armorColor: 7702341
```

### Paramètres de tête

Vous pouvez ici choisir la configuration des paramètres de tête, c'est-à-dire la tête personnalisée à partir d'une valeur de tête de joueur ou d'une base de données.

#### Si vous n'avez pas de plugin de base de données de têtes <CustomTag type="version" version="1.13" />

* Si vous voulez ajouter une tête personnalisée en 1.13+ sans avoir de plugin de base de données, vous pouvez suivre ces étapes :
  * Définissez le matériau de l'ExecutableItem sur PLAYER\_HEAD
  * Rendez-vous sur une page de têtes personnalisées, comme celle-ci [https://minecraft-heads.com/custom-heads](https://minecraft-heads.com/custom-heads)
  *   Récupérez ensuite la Value de la tête\

      
  * Copiez maintenant cette valeur et collez-la dans la fonctionnalité headValue d'ExecutableItems
  * Exemple :
  * ```yaml
    headValue: eyJ0ZXh0dXJlcyI6eyJTS0lOIjp7InVybCI6Imh0dHA6Ly90ZXh0dXJlcy5taW5lY3JhZnQubmV0L3RleHR1cmUvMTk4ZGY0MmY0NzdmMjEzZmY1ZTlkN2ZhNWE0Y2M0YTY5ZjIwZDljZWYyYjkwYzRhZTRmMjliZDE3Mjg3YjUifX19
    ```

#### Si vous avez le plugin Head Database <CustomTag type="version" version="1.12" />

* Si vous voulez ajouter une tête personnalisée en 1.12+ et que vous avez le plugin Head Database, vous pouvez suivre ces étapes :
  * Ouvrez le GUI de votre plugin et récupérez l'ID de la tête que vous voulez
  * Collez-le ensuite dans les fonctionnalités de tête, dans headDBID
  * Exemple :
  * ```yaml
    headDBID: 44328
    ```
* Voici les liens au cas où vous ne l'auriez pas et que vous en auriez besoin.
  * Version premium : [Head Database](https://www.spigotmc.org/resources/head-database.14280/)
  * Version gratuite : [Head DB](https://www.spigotmc.org/resources/headdb-head-menu-auto-update-free.84967/)

### whitelistedWorlds

* Info : liste de chaînes de caractères contenant les noms des mondes dans lesquels vous voulez empêcher ou autoriser les joueurs à utiliser l'ExecutableItem.
* Exemple :

```yaml
whitelistedWorlds:
- ZombieSurvivalWorld_the_end # This allows the use of the EI in that world
- '!ApocalypseWorld' # Using ! Disables the use of the EI in that world
```

### Stocker les infos de l'item

* Info : valeur booléenne qui indique si les informations sont stockées ou non dans l'item lui-même. Actuellement, elle stocke la fonctionnalité « owner ». Donc si vous voulez utiliser le placeholder %owner% ou les conditions liées à owner, vous devez l'avoir activée.
* Exemple :

```yaml
storeItemInfo: false
```

### Fonctionnalités Owner

#### canBeUsedOnlyByTheOwner

* Info : valeur booléenne qui indique si l'item ne peut être utilisé que par son propriétaire ou non.
  * Cela ne fonctionne que si le stockage des infos de l'item est activé, afin que l'item ait un propriétaire.
* Exemple : 

```yaml
canBeUsedOnlyByTheOwner: false
```

#### cancelEventIfNotOwner

* Info : valeur booléenne qui indique si, lorsque l'item n'est pas utilisé par son propriétaire, tous les événements sont annulés. Cela signifie que si l'activateur est par exemple PLAYER\_BREAK\_BLOCK et que quelqu'un qui n'est pas le propriétaire essaie d'utiliser cet item, il ne pourra casser aucun bloc, car tous les événements seront annulés.
  * Cela ne fonctionne que si le stockage des infos de l'item est activé, afin que l'item ait un propriétaire.
* Exemple : 

```yaml
cancelEventIfNotOwner: false
```

#### onlyOwnerBlackListedActivators

* Info : liste d'ID d'activateurs de votre ExecutableItem, c'est une liste noire qui désactive les fonctionnalités activées de canBeUsedOnlyByTheOwner. Cela signifie que tous les ID d'activateurs présents ici et qui ciblent un activateur de l'ExecutableItem pourront être utilisés par tout le monde, même si canBeUsedOnlyByTheOwner est à true.
  * Cela ne fonctionne que si le stockage des infos de l'item est activé, afin que l'item ait un propriétaire.
* Exemple : 

```yaml
onlyOwnerBlackListedActivators:
- activator0
- activator1
```

### cancelEventIfNoPermission

* Info : valeur booléenne qui indique si, lorsque le joueur n'a pas la permission (ei.item.\<id>) d'utiliser l'item, tous les événements sont annulés. Cela signifie que si l'activateur est par exemple PLAYER\_BREAK\_BLOCK et que quelqu'un qui n'a pas la permission d'utiliser cet item essaie de l'utiliser, il ne pourra casser aucun bloc, car tous les événements seront annulés.

```yaml
cancelEventIfNoPermission: true
```

### Conserver l'item à la mort

* Info : valeur booléenne qui indique si le joueur conservera l'item après sa mort ou non.
* Exemple : 

```yaml
keepItemOnDeath: true
```

:::info
Compatible avec la fonctionnalité keepInventory de WorldGuard et avec la gamerule vanilla keepInventory
:::

### Désactiver le stack <CustomTag type="premium" />

* Info : valeur booléenne qui indique si l'on empêche ou non l'ExecutableItem d'être empilé. Mettre cette fonctionnalité à true fera passer le customStackSize de cet item à 1.
* Exemple : 

```yaml
disableStack: true
```

### customStackSize <CustomTag type="premium" /> <CustomTag type="version" version="1.20.5" />

* Info : valeur entière pour définir la taille de la pile de cet item. Elle remplacera la quantité de pile actuelle.
* Pour mieux comprendre, la diamond\_sword vanilla a une taille de pile de 1, puisqu'elle ne peut pas être empilée ; avec cette fonctionnalité, vous pouvez augmenter cette valeur. À l'inverse, la terre a une taille de pile de 64, mais avec ceci vous pouvez la diminuer, par exemple à une taille de pile de 20.
* Exemple : 

```yaml
customStackSize: 32
```

### Paramètres des variables

* Info : les variables sont un moyen de stocker des informations dans votre ExecutableItem. Elles permettent de suivre des quantités, de stocker des positions, et en fait de stocker ce que vous voulez. Elles aident à créer des comportements d'items dynamiques et personnalisables : les variables vous permettent de créer des comportements uniques pour chaque item en stockant et suivant des données propres à cet item. Par exemple, vous pouvez suivre combien de fois un joueur a utilisé un item particulier ou combien de joueurs il a tués avec.
  * `variableName` : nom de la variable, il servira de référence avec %var\_\<name>% pour l'utiliser dans le lore, dans les commandes, etc. Ce nom ne peut pas être « id » ou « usage » ni contenir d'espaces.
  * `type` : VariableType de la variable, il peut s'agir des types suivants, avec des exemples d'utilisation :
    * STRING : avec ce type de variable, vous pouvez stocker des valeurs STRING, comme des mots, des nombres, des lettres, des caractères, etc. Par exemple, vous pouvez stocker le nom du dernier joueur frappé. Ce type de variable ne prend pas en charge `variableModification(type:MODIFICATION)` pour augmenter ou diminuer la valeur. Elle est statique, sauf si elle est remplacée par un `variableModification(type:SET)` qui écrasera l'ancienne valeur.
    * NUMBER : avec ce type de variable, vous pouvez stocker des valeurs FLOAT, comme des nombres. Par exemple si vous voulez stocker le nombre de blocs cassés, le nombre de kills, suivre les secondes avant qu'un événement se produise, etc. Ce type de variable prend en charge `variableModification(type:MODIFICATION)` et `variableModification(type:SET)`.
    * LIST : cette variable est de type liste et stocke des valeurs STRING. Utile pour stocker une liste d'éléments, par exemple pour suivre les blocs cliqués et les ajouter à cette liste, ou y ajouter les joueurs tués, etc.
  * `isRefreshableClean` : valeur booléenne qui active le nettoyage au rafraîchissement. Cela permet d'ajouter des lignes de lore personnalisées sans qu'elles soient supprimées lorsque la variable est mise à jour. Il est recommandé de la laisser à true.
  * `refreshTagDoNotEdit` : généré automatiquement par le plugin. Il aide les fonctions de `isRefreshableClean` à fonctionner correctement. N'y touchez donc pas.
  * `papiParser` : la valeur de type chaîne qui contient la chaîne PlaceholderAPI dans laquelle se trouve la valeur de la variable à analyser. Son but est de vous permettre d'insérer des valeurs de variables dans des placeholders PlaceholderAPI et d'afficher les résultats dans le lore. 
    * Ex :
      * ID de la variable : `level`
      * Valeur de la chaîne papiParser : `%math_<VAR>*<VAR>%`
        * La chaîne `<VAR>` représente la valeur actuelle de la variable lors de l'analyse. Si vous voulez positionner la valeur à plusieurs endroits de la chaîne du placeholder PlaceholderAPI, tapez simplement `<VAR>` aux endroits où vous en avez besoin.
      * Chaîne de placeholder à mettre dans le lore : `%var_level_papi%`
* Exemple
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
* Vous pouvez consulter plus d'informations sur d'autres types de variables sur la page suivante :
  * [Variables SCore](/tools-for-all-plugins-score/score-variables)

### Fonctionnalités de give à la première connexion

* Info : vous pouvez ici personnaliser la fonctionnalité qui donne l'item lorsque le joueur rejoint le serveur pour la première fois.
  * giveFirstJoin : valeur booléenne qui indique si la fonctionnalité est activée ou non
  * giveFirstJoinAmount : valeur entière qui indique combien d'items de cet ExecutableItem seront donnés au joueur.
  * giveFirstJoinSlot : slot où l'ExecutableItem sera donné au joueur.
* Exemple :

```yaml
giveFirstJoinFeatures:
  giveFirstJoin: false
  giveFirstJoinAmount: 1
  giveFirstJoinSlot: 0
```

### Fonctionnalité Item Recognition <CustomTag type="premium" />

* Info : cette fonctionnalité permet de faire en sorte que d'autres items, qui ne sont pas l'ExecutableItem, soient traités comme s'ils étaient l'ExecutableItem que vous modifiez. L'idée est de travailler avec des recognitions : c'est une liste de types de reconnaissance, et si l'un d'eux correspond entre votre ExecutableItem et un autre item (même s'il ne s'agit pas d'un ExecutableItem), les fonctionnalités de l'ExecutableItem seront aussi présentes sur cet autre item. Cela fonctionne tant que l'item est reconnu selon les conditions des recognitions.
  * Options de recognition disponibles :
    * NAME : active la reconnaissance pour tous les items dont le nom personnalisé correspond à celui de l'ExecutableItem
    * MATERIAL : active la reconnaissance pour tous les items dont le matériau correspond à celui de l'ExecutableItem
    * LORE : active la reconnaissance pour tous les items dont le lore correspond à celui de l'ExecutableItem
* Par exemple, si vous créez un ExecutableItem pioche en diamant, qui a un activateur PLAYER\_RIGHT\_CLICK et dans les commandes « SEND\_MESSAGE I am a pickaxe », chaque clic droit enverra ce message dans le chat Minecraft. Maintenant, si vous activez l'item recognition, disons pour le matériau, TOUTES les pioches en diamant du serveur déclencheront cet activateur et le message sera donc affiché.
* Exemple : 

```yaml
recognitions:
- NAME
- MATERIAL  
- LORE 
```

* Scénarios d'exemple :
  * Si un item EI n'a que l'item recognition `MATERIAL` et est un DIAMOND, tous les diamants qui existent sur le serveur se comporteront comme cet item EI
  * Si un item EI n'a que l'item recognition `NAME` et s'appelle « \&dAngle », si vous essayez d'utiliser n'importe quel item portant le nom « \&dAngle », il se comportera comme l'item EI d'origine. MAIS si le nom était « \&eAngle » ou un autre nom, cela ne fonctionnera pas.
  * Si un item EI n'a que l'item recognition `LORE`, un item ne se comportera comme l'EI que s'il a EXACTEMENT les mêmes codes couleur sur les lignes de lore et exactement les mêmes majuscules et minuscules pour chaque lettre et caractère.
  * Si un item EI n'a que l'item recognition `MATERIAL` et `NAME`, les items doivent avoir le NOM et le MATÉRIAU EXACTS de l'item EI pour être considérés comme un item EI.
* Gardez à l'esprit que si l'un de vos ExecutableItems a des item recognitions activées sur MATERIAL, vous ne devriez pas utiliser d'autres item recognitions basées sur MATERIAL pour un autre ExecutableItem ayant le même MATERIAL. La raison est que s'il y a 2 ExecutableItems avec la recognition MATERIAL activée et que les deux sont des DIAMOND\_BLOCK, seul le premier dans l'ordre alphabétique aura la plus haute priorité si quelqu'un déclenche un DIAMOND\_BLOCK.

## Fonctionnalités de use cooldown <CustomTag type="version" version="1.21.2" /> <CustomTag type="premium" />

* Info : fonctionnalité qui ajoute à l'item un cooldown d'utilisation de style vanilla, similaire au cooldown des perles de l'Ender ou des fruits de chorus.
  * `cooldownGroup` : valeur de type chaîne qui définit un groupe de cooldown. Les items ayant le même groupe de cooldown partageront le même cooldown. Doit être en minuscules et respecter le format NamespacedKey (par ex. « mygroup » ou « namespace:mygroup »)
  * `vanillaUseCooldown` : valeur entière qui représente la durée du cooldown en secondes
* Les deux clés se trouvent à la racine de la config de l'item (pas dans une section)
* Exemple :

```yaml
cooldownGroup: "custom_weapon_group"
vanillaUseCooldown: 5
```

:::info
Ce cooldown est différent du système de cooldown des activateurs. Il s'agit d'un cooldown vanilla de Minecraft qui affiche l'item « grisé » dans la hotbar pendant la période de cooldown.
:::


## Selon le type d'item

### Fonctionnalités Container

* Info : vous pouvez ici personnaliser les fonctionnalités de conteneur si le bloc est une instance de conteneur comme le coffre et le tonneau.
  * `isLocked` : valeur booléenne qui indique si le conteneur est verrouillé ou non
  * `lockedName` : valeur de type chaîne qui représente le nom de la clé si le conteneur est verrouillé. C'est une fonctionnalité de Minecraft : si vous avez un item portant le même nom que lockedName, vous pourrez ouvrir le coffre, sinon non.
  * `containerContent` : liste de matériaux à l'intérieur du conteneur lorsqu'il est placé, au format slot:\<slot>;\<material>
* Exemple :

```yaml
containerFeatures:
  isLocked: true
  lockedName: thisIsTheKey
  containerContent:
  - slot:0;minecraft:loom
```

### Tool Rules <CustomTag type="version" version="1.20.5" />

Info : vous pouvez ici choisir les règles des outils.

#### Activer

* Info : valeur booléenne pour choisir si les Tool Rules sont activées ou non.
* Exemple :

```yaml
toolRules:
  enable: true
```

#### Vitesse de minage par défaut

* Info : valeur flottante pour définir la vitesse de minage par défaut de l'ExecutableItem.
* Exemple :

```yaml
toolRules:
  enable: true
  defaultMiningSpeed: 1.0
```

#### Dégâts par bloc cassé

* Info : valeur entière à définir comme valeur de durabilité qui sera retirée après que l'ExecutableItem a cassé un bloc. 
* Exemple :

```yaml
toolRules:
  enable: false
  damagePerBlock: 1
```

#### Règles d'outil spécifiques

* Info : vous pouvez choisir la vitesse de minage et le drop pour certains blocs avec l'ExecutableItem, afin de personnaliser l'outil.
  * `miningSpeed` : valeur flottante pour définir la vitesse de minage de l'ExecutableItem pour les blocs sélectionnés dans la règle d'outil.
  * `correctForDrops` : valeur booléenne qui indique si le bloc sera lâché ou non en utilisant les ExecutableItems.
  * `blocks` : liste de BLOCS auxquels appliquer les règles d'outil.
* Exemple :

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

* Info : fonctionnalité qui permet d'avoir des projectiles déjà chargés lorsque l'ExecutableItem est une arbalète et qu'il est donné au joueur.
  * Le format du matériau doit être `minecraft:<id>`. Elle prend en charge les items vanilla pour le moment.
* Exemple :

```yaml
material: CROSSBOW
chargedProjectiles:
- minecraft:arrow
```

### bundleContent

* Info : fonctionnalité qui permet d'avoir déjà du contenu dans l'item si l'ExecutableItem est un bundle et qu'il est donné au joueur.
  * Le format du matériau doit être `minecraft:<id>`. Elle prend en charge les items vanilla pour le moment.
* Exemple :

```yaml
material: BUNDLE
bundleContent:
- minecraft:stone
- minecraft:dirt
```

### Fonctionnalités Firework

* Info : fonctionnalité qui permet d'avoir des fonctionnalités de feu d'artifice personnalisées si l'ExecutableItem est un feu d'artifice.
* Exemple :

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

Pour les couleurs, vous pouvez utiliser soit les [noms de couleurs](https://hub.spigotmc.org/javadocs/spigot/org/bukkit/ChatColor.html) habituels, soit `RGB-<0-255>-<0-255>-<0-255>`

### Fonctionnalités Spawner <CustomTag type="version" version="1.20.5" />

* Info : fonctionnalité qui permet de créer des spawners personnalisés avec ExecutableItems
* Paramètres :
  * `spawnCount` : définit combien d'entités apparaissent à chaque spawn
  * `spawnDelay` : définit le délai du premier spawn après la pose du spawner (en ticks, 20 ticks = 1 seconde)
  * `spawnRange` : la portée de spawn
  * `requiredPlayerRange` : définit à quelle distance maximale le joueur doit se trouver pour activer le spawner
  * `minSpawnDelay` : le délai minimal entre chaque spawn  (en ticks, 20 ticks = 1 seconde)
  * `minSpawnDelay` : le délai maximal entre chaque spawn  (en ticks, 20 ticks = 1 seconde)
  * `maxNearbyEntities` : nombre maximal d'entités autour du spawner
  * `addSpawnerNbtToItem` : indique si le tag de composants du spawner est ajouté ou non à l'item (il vaut mieux le laisser à false). Lorsqu'il est à false, le plugin n'ajoutera les tags qu'au moment où le spawner sera posé.
  * `potentialSpawns` : définit les potentialSpawns de votre spawner avec un poids

:::tip
Il vaut mieux créer d'abord votre spawner dans [MCStaker](https://mcstacker.net/?cmd=give), puis vous le donner en jeu, et enfin le tenir en main + faire /ei create.\
Cela importera automatiquement les fonctionnalités du spawner dans vos ExecutableItems.
:::

* Exemple :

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

### Fonctionnalités Instrument <CustomTag type="version" version="1.20.5" />

* Info : fonctionnalité qui vous permet de personnaliser le son du cor de chèvre pour les items. Cette fonctionnalité ne fonctionne que pour les items de matériau GOAT_HORN.
  * `enable` : valeur booléenne qui active ou désactive les fonctionnalités d'instrument
  * `instrument` : le son d'instrument de musique qui sera joué lorsque le cor de chèvre est utilisé. [Instruments de musique](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/MusicInstrument.html)
* Exemple :

```yaml
material: GOAT_HORN
instrumentFeatures:
  enable: true
  instrument: DREAM_GOAT_HORN
```

### Fonctionnalités Weapon <CustomTag type="version" version="1.21.5" /> <CustomTag type="paper" />

* Info : fonctionnalité qui vous permet de configurer les paramètres de combat spécifiques aux armes pour les items.
  * `enable` : valeur booléenne qui active ou désactive les fonctionnalités d'arme
  * `disableBlockingTime` : valeur entière représentant la durée (en secondes) pendant laquelle le bouclier de la cible sera désactivé après avoir été touché par cette arme
  * `damagePerAttack` : valeur entière représentant les dégâts de durabilité que cette arme subit par attaque (par défaut : 5)
* Exemple :

```yaml
weaponFeatures:
  enable: true
  disableBlockingTime: 3
  damagePerAttack: 2
```


### Fonctionnalités Blocks attacks <CustomTag type="version" version="1.21.5" /> <CustomTag type="paper" />

* Info : fonctionnalité qui vous permet de configurer la façon dont les items bloquent les attaques, à la manière des boucliers. Cela permet de rendre n'importe quel item capable de bloquer des dégâts.
  * `enable` : valeur booléenne qui active ou désactive les fonctionnalités de blocage d'attaques
  * `blockDelay` : valeur entière représentant le délai en secondes avant que l'item puisse bloquer à nouveau après avoir été utilisé
  * `blockSound` : son joué lorsqu'une attaque est bloquée avec succès
  * `disableSound` : son joué lorsque le blocage est désactivé (après avoir été submergé)
  * `disableCooldownScale` : valeur double (multiplicateur) pour la durée de la désactivation du blocage après avoir été submergé (par défaut : 1.0)
  * `damageReductions` : liste de configurations de réduction de dégâts qui définissent la quantité de dégâts réduite par type de dégâts
  * `bypassedBy` : type de dégâts qui contourne entièrement ce blocage
* Exemple :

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

#### Configuration de réduction de dégâts

Chaque entrée de réduction de dégâts possède les paramètres suivants :
* `baseDamageBlocked` : quantité de base de dégâts bloqués (réduction fixe)
* `factorDamageBlocked` : pourcentage de dégâts bloqués (0.5 = 50 % de réduction)
* `horizontalBlockingAngle` : l'angle en degrés depuis lequel les attaques peuvent être bloquées (90 = quart avant, 180 = moitié avant, 360 = toutes les directions). Doit être supérieur à 0.
* `damageTypes` : liste des types de dégâts auxquels cette réduction s'applique. Consultez [Types de dégâts](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/damage/DamageType.html) pour les types disponibles.

:::tip
Vous pouvez créer des « boucliers » personnalisés avec différents matériaux grâce à cette fonctionnalité. Par exemple, vous pourriez fabriquer un livre qui bloque les dégâts magiques ou un diamant qui bloque les attaques physiques !
:::
