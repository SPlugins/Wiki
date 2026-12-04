---
description: >-
  Alle Item-Funktionen von ExecutableItems im Überblick: Name, Lore, Attribute,
  Haltbarkeit, Usage, Variablen und mehr für dein Custom Item einrichten.
source_hash: c5f39c19c8bc6025
translated_at: '2026-12-04T21:29:45.964Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
import CustomTag from '@site/src/components/CustomTag';

# Item-Funktionen

Liste der Item-Funktionen. Sie sind das Erste, was du bei deinem Item einrichten solltest.

Premium-Funktionen sind mit diesem Tag gekennzeichnet: <CustomTag type="premium" />

### Activators

* Sehr wichtige Funktionen, mit denen du deinem Item Fähigkeiten hinzufügen kannst
* Eigenes Wiki für diese Funktion: [EI-Aktivatorenliste](../activator-configuration/list-of-the-activators.md) und [EI-Aktivator-Funktionen](/executableitems/configurations/activator-configuration/activators-features.md)


### Material des Items

* Info: Das Material des Minecraft-Items des Executable Items
* Beispiel: Wenn das ExecutableItem als Basis-Item DIAMOND haben soll, sieht es so aus:

```yaml
material: DIAMOND
```

* Die Materialliste findest du unter diesem Link: [Materialliste](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/Material.html)
* Wenn du als Material des Items einen Custom-Kopf einrichten möchtest, sieh dir diesen Link an: [Head-Einstellungen](/executableitems/configurations/item-configuration/item-features#head-settings).

### Name oder DisplayName des Items

* Info: Der Anzeigename des Items. Es ist der sichtbare Name.
* Beispiel: Wenn dein Item den roten Titel "Epic Sword" als Anzeigenamen haben soll, sieht es so aus:

```yaml
name: '&cEpic Sword'
```

* Wenn du in deinem Anzeigenamen HEX-Farben verwenden möchtest, gehst du so vor:
  * Rufe eine Website auf, die dir bei der Auswahl einer Farbe und dem zugehörigen Hex-Farbcode hilft. Wir empfehlen [https://htmlcolorcodes.com/](https://htmlcolorcodes.com/)
  * Wähle dann die Farbe deiner Wahl und notiere bzw. kopiere ihren Hex-Code. [Referenz](https://imgur.com/a/tNWtA0a)
  * Diesem Hex-Code musst du am Anfang ein "#" hinzufügen, und das kommt vor den Text, den du einfärben möchtest. #\<HEX\_COLOR\_CODE>\<What you want to color>
  * Am Ende hast du etwas wie **`#DB6725&lPractice`**, und es wird [im Spiel](https://imgur.com/a/7umxduF) in der gewählten Farbe angezeigt.

### Lore oder Beschreibung des Items

* Info: Die Lore oder Beschreibung des Items
* Beispiel:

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

* Du kannst Platzhalter in der Lore verwenden. Beachte aber: Wenn du Platzhalter außerhalb des Plugins verwendest und dann neue Inhalte zur Lore hinzufügst, etwa Custom Enchants oder eigenen Text, wird alles, was außerhalb der Ssomar-Plugins hinzugefügt wurde, gelöscht, sobald sich einer der Platzhalter aktualisiert. Um das zu vermeiden, darf die Lore nicht aktualisiert werden, was aber bedeutet, dass die Platzhalter nicht aktualisiert werden. Du musst dich für eine der beiden Varianten entscheiden. Zusammengefasst: ZUSÄTZLICHE INHALTE IN DER LORE bedeuten KEIN REFRESH bedeuten KEINE EI-Platzhalter in der Lore, bitte.

:::info
Um zwischen Lore-Zeilen eine Leerzeile einzufügen, kannst du in der Config-Datei '' hinzufügen. Wenn du die Lore in Minecraft über das Custom-GUI bearbeitest, musst du stattdessen '\&f' verwenden.
:::

:::info
Bei der kostenlosen Version von ExecutableItems gibt es eine Zeile mit "Made with ExecutableItems": Sie kann nicht entfernt werden, sie ist das Gegenstück zum Update, das die Anzahl der Items von 25 auf 500 erhöht hat.
:::

### Leuchteffekt (verzauberter Glow)

* Info: Boolean-Wert, der festlegt, ob das Executable Item einen Glow-/Verzauberungs-Leuchteffekt erhält.
* Beispiel: 

```yaml
glow: true
```

### Verzauberungs-Glow deaktivieren <CustomTag type="version" version="1.20.5" />

* Info: Boolean-Wert, der erzwingt, dass das Item keinen Leuchteffekt hat, selbst wenn es verzaubert ist. 
* Beispiel: 

```yaml
disableEnchantGlow : true
```

:::info
TIPP: Du kannst den Leuchteffekt auch bei einigen Vanilla-Items entfernen, zum Beispiel beim Nether Star.
:::

### Bedingungen in der Lore des Items anzeigen

* Info: Damit kannst du Bedingungen in der Lore des Items anzeigen.
* Beispiel: 

```yaml
displayConditions:
  playerConditions:
    ifSneaking: true
  worldConditions: {}
  itemConditions: {}
  placeholdersConditions: {}
  enableFeature: true
```

### Haltbarkeit des Items

* Info: Lege den Haltbarkeitswert des Items fest.
  * Für Versionen bis 1.20.5: Der Haltbarkeitswert muss kleiner oder gleich der maximalen Vanilla-Haltbarkeit des gewählten Items sein.
  * Beispiel: 
```yaml
durability: 150
```
  * Für Versionen ab 1.20.5++: Die Haltbarkeitsoption kann angepasst werden. Das ermöglicht neue Funktionen, etwa die Synchronisierung der Verwendung des ExecutableItems mit dem Haltbarkeitswert, sowie die Festlegung einer eigenen maximalen Haltbarkeit.
  * Beispiel:
```yaml
isDurabilityBasedOnUsage: true
maxDurability: 20 
durability: 19
```

### Verzauberungen des Items

* Info: Legt die anfänglichen Verzauberungen fest, die das Executable Item beim Erhalt hat.
* Beispiel:

```yaml
enchantments:
  enchantment1: #ID Of this enchantment, you can add as many as you want
    enchantment: sharpness
    level: 1
```

### Unbreakable

* Info: Boolean-Wert, der festlegt, ob das Executable Item unzerbrechlich ist oder nicht
* Beispiel: 

```yaml
unbreakable: true
```

### Attributes <CustomTag type="version" version="1.12" />

* Info: Du kannst die Attribute des ExecutableItems festlegen.
  * `attribute`: Der Typ des Attributs. Liste hier: [Attributliste](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/attribute/Attribute.html)
  * `uuid`: Ein Code, den Minecraft zum Zuweisen der Attributmodifikatoren benötigt. Du kannst ihn ignorieren.
  * `name`: Der Anzeigename des Attribute Modifiers. Er hilft dir, zu notieren, was er bewirkt. Er hat keinen anderen Einfluss, als dass er im GUI angezeigt wird.
  * `operation`: Art der Operation, die der AttributeModifier ausführt. Liste hier: [Operationen](https://hub.spigotmc.org/javadocs/spigot/org/bukkit/attribute/AttributeModifier.Operation.html)
  * `amount`: Der Wert für den AttributeModifier. Er wird mit der gewählten Operation auf das Attribut angewendet.
  * `slot`: Der Slot, in dem der AttributeModifier wirkt.
  * Beispiel:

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
**Wenn du Version 1.12 verwendest, musst du diese Schritte befolgen:**

* Dieser Vorgang erfordert die Premium-Version von EI <CustomTag type="premium" />
* Erstelle dein Item mit Attributen auf einer Website. Wir empfehlen [https://mapmaking.fr/give1.12/](https://mapmaking.fr/give1.12/)
* Gib dir das Item dann in Minecraft selbst
* Führe, während du es in der Hand hältst, den Befehl /ei create \<id> aus
* Das war's! Dein EI hat jetzt automatisch die importierten Attribute.
:::

#### **Standardattribute beibehalten**

* Info: Boolean-Wert, der festlegt, ob die Standardattribute des Items beibehalten werden oder nicht.
* Beispiel:

```yaml
keepDefaultAttributes: true
ignoreKeepDefaultAttributesFeature: false
```

:::warning
Ab 1.21 **verliert** ein Item ohne eigene Attribute, das diese beiden Zeilen nicht hat, **die Standardattribute seines Materials**: Ein Schwert schlägt wie eine Faust, ein Rüstungsteil gibt keine Rüstung. ExecutableItems listet diese Items nach jedem Laden in der Konsole auf. So korrigierst du alle deine Items auf einmal: `/ei util-set-keepdefaultattributes-all-ei true`.
:::

:::info Schmiedetisch
Mit `keepDefaultAttributes: true` erhält ein am Schmiedetisch aufgewertetes Item (von Diamant zu Netherit) die Standardattribute seines neuen Materials (Netherit-Rüstung, Zähigkeit und Rückstoßresistenz). Die Attribute des Items selbst bleiben erhalten.
:::

* Unter diesem Link gibt es ein Tutorial zu Attributen und ihren Funktionen.

<iframe width="560" height="315" src="https://www.youtube.com/embed/HqyF0QBYIY4" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>


#### **ignoreKeepDefaultAttributesFeature:** 

* Info: Ignoriert die Einstellung zum Beibehalten der Standardattribute. Das ist nützlich für den dritten Fall in der erklärenden Tabelle:
* Beispiel:

```yaml
ignoreKeepDefaultAttributesFeature: true
```

### CustomModelData <CustomTag type="version" version="1.14" />

* Info: 
  * Für Minecraft-Versionen vor 1.21.4: Ganzzahl, die den Wert der customModelData-Funktion des Items festlegt. Nützlich, um verschiedene Texturen für ein Item zu erstellen.
  * Seit Minecraft-Version 1.21.4 kannst du auch Text und Boolean-Werte hinzufügen.
* Beispiel: 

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

* Tutorial: [https:/.ssomar.com/executableitems/questions-or-guides/premium-custom-textures](https:/.ssomar.com/executableitems/questions-or-guides/premium-custom-textures)

### Item Rarity-Funktionen <CustomTag type="version" version="1.20.5" />

* Info: Rarity (Seltenheit) ist ein Vanilla-Wert, der auf Items und Blöcke angewendet wird und ihren Wert sowie die Schwierigkeit, sie zu erhalten, kennzeichnet. Sie hat keinerlei Auswirkung auf das Gameplay. Es gibt vier Seltenheitsstufen: Common, Uncommon, Rare und Epic.
  * `enableRarity`: Boolean, der angibt, ob die Funktion aktiviert ist oder nicht
  * `rarity`: Art der Seltenheit
* Beispiel:

```yaml
itemRarity:
  enableRarity: false
  rarity: COMMON
```

### Equippable-Funktionen <CustomTag type="version" version="1.21.2" />

* Info: Dieser Abschnitt konfiguriert das Verhalten eines ausrüstbaren Items. Wenn aktiviert, kann das Item in einen bestimmten Slot ausgerüstet werden und dabei optional einen Soundeffekt auslösen. Du kannst außerdem ein eigenes Modell für das ausgerüstete Item angeben, festlegen, ob es Schaden nimmt, wenn der Träger verletzt wird, und Flags setzen, um das Tauschen und Entsorgen zu erlauben oder einzuschränken. Zusätzlich kannst du einschränken, welche Entitäten das Item ausrüsten dürfen.
  * `enable`: Auf true setzen, um das Ausrüsten für dieses Item zu aktivieren
  * `slot`: Der Ausrüstungs-Slot (z. B. CHEST, HEAD, LEGS, FEET), in dem das Item ausgerüstet wird
  * `enableSound`: Boolean, um beim Ausrüsten des Items einen Sound abzuspielen
  * `sound`: Soundeffekt, der beim Ausrüsten abgespielt wird
  * `equipModel`: (Optional) eigenes Modell für das ausgerüstete Item (z. B. "mynamespace:mymodel")
  * `cameraOverlay`: (Optional) eigenes Kamera-Overlay, wenn das Item ausgerüstet ist
  * `damageableOnHurt`: Boolean, der festlegt, ob das Item Haltbarkeit verliert, wenn der Träger verletzt wird
  * `dispensable`: Boolean, der festlegt, ob das Item entsorgt (entfernt/fallen gelassen) werden kann
  * `swappable`: Boolean, der festlegt, ob das Item per Rechtsklick ausgerüstet werden kann (es wird mit dem in diesem Slot getragenen Item getauscht)
  * `allowedEntities`: Liste der Entitäten, die dieses Item ausrüsten dürfen
* Beispiel:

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

### Repairable-Funktionen <CustomTag type="version" version="1.21.2" />

* Info: Funktionen rund um die Reparatur des ExecutableItems.
  * `enable`: Boolean-Wert, der festlegt, ob die Funktion aktiviert ist oder nicht
  * `repairCost`: Ganzzahl, die die Kosten für die Reparatur am Amboss angibt
* Beispiel:

```yaml
repairableFeatures:
    enable: false
    repairCost: 2 
```

### Glider <CustomTag type="version" version="1.21.2" />

* Info: Funktion, die das Gleiten mit dem Item erlaubt, so wie du es normalerweise mit dem Vanilla-Item "Elytra" tust.
* Beispiel:

```yaml
glider: false
```

### itemModel <CustomTag type="version" version="1.21.2" />

* Info: Pfad eines eigenen Item-Modells im Texturenpaket im Format \<mynamespace\:model\_id>, das auf assets/\<mynamespace>/models/item/\<model\_id> verweist.
* Beispiel:

```yaml
itemModel: "" # "mynamespace:mymodel"
```

### tooltipModel <CustomTag type="premium" /> <CustomTag type="version" version="1.21.2" />

* Info: Pfad eines eigenen Tooltip-Modells im Texturenpaket im Format \<mynamespace\:model\_id>, das auf /assets/\<mynamespace>/textures/gui/sprites/tooltip/\<id>\_frame verweist
* Beispiel:

```yaml
tootipModel: "" # "mynamespace:mymodel"
```

### Funktionen für das fallen gelassene Item

Hier erfährst du mehr über Funktionen, die nur sichtbar sind, wenn das Item auf den Boden fallen gelassen wird.

#### Glowing beim Fallenlassen

* Info: Wenn das Item fallen gelassen wird, hat es einen Leuchteffekt
* Beispiel: 

```yaml
dropFeatures:
  glowDrop: false
```

#### Leuchtfarbe beim Fallenlassen

* Info: Wenn beim Item glowEffect aktiviert ist, kannst du die Farbe des Leuchteffekts beim Fallenlassen auswählen.
* Mögliche Farben: [Farbreferenz](https://hub.spigotmc.org/javadocs/spigot/org/bukkit/ChatColor.html)
* Beispiel:

```yaml
dropFeatures:
  glowDrop: false
  glowDropColor: WHITE
```

#### Anzeigename beim Fallenlassen des Items

* Info: Lege fest, ob das Item beim Fallenlassen seinen Anzeigenamen als schwebenden Text anzeigt.
* Beispiel: 

```yaml
dropFeatures:
  displayNameDrop: true
```

###  NBT Tags

* Info: Erfordert das Plugin [**NBTAPI**](https://www.spigotmc.org/resources/nbt-api.7939/), das auf Spigot verfügbar ist.
Mit dieser Funktion kannst du eigene NBT-Tags in dein ExecutableItem einfügen.
  * `type`: Der Typ des Werts, den du speicherst, z. B.:
    * BOOLEAN: true | false
    * STRING: car
    * INTEGER: 6
    * DOUBLE: 17.6
    * COMPOUND: Beispiel unten, es hängt davon ab, was du brauchst und hinzufügen möchtest.
  * `key`: Der String-Schlüssel, der diesen NBT-Speicher repräsentiert
  * `value`: Wert des NBT Tags, den du hinzufügst
* Beispiel:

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

* Info: Du kannst deinem ExecutableItem Bukkit-Tag-Werte hinzufügen.
* Beispiel:

```yaml
tags:
 - mytag:blabla1
 - myothertag:blabla2
```

Im Spiel wird es in PublicBukkitValues so dargestellt:

```yaml
"executableitems:mytag":"blabla1"
"executableitems:myothertag":"blabla2"
```

Du kannst auch %rand%-Platzhalter im Wertfeld von NBTs verwenden. Das funktioniert nur für die Datentypen STRING, INTEGER und DOUBLE.
```yaml
nbt:
 '1': #Id of this nbt, you can add as many as you want
    type: INT
    key: 'MyKeyTag'
    value: '%rand:-100|100%'
```
Funktioniert auch im Editor im Spiel
```
INTEGER::foo::%rand:1|2%
```  
  
Du kannst NBTs auf Wunsch auch im PDC (Persistent Data Container) speichern.
* Beispiel im Spiel: `integer::take::0::true`
* Item-Config:
```yml
nbt:
  '0':
    key: take
    saveInPDC: true
    type: INT
    value: 0
```

### Hiders-Funktionen

* Info: Einstellungen zum Ausblenden von Funktionen, die normalerweise bei deinem ExecutableItem angezeigt werden. Alle Funktionen bleiben auch dann funktionsfähig, wenn sie ausgeblendet sind.
  * `hideEnchantments`: Boolean-Wert, der angibt, ob die Verzauberungen des ExecutableItems in der Lore angezeigt werden oder nicht.
  * `hideUnbreakable`: Boolean-Wert, der angibt, ob die Unbreakable-Beschreibung in der Lore angezeigt wird oder nicht.
  * `hideAttributes`: Boolean-Wert, der angibt, ob die Attribute des ExecutableItems in der Lore angezeigt werden oder nicht.
  * `hidePotionEffects`: Boolean-Wert, der angibt, ob die Trank-Effekte des ExecutableItems in der Lore angezeigt werden oder nicht. In Versionen ab 1.20.5 verwende hideAdditionalTooltip.
  *   hideAdditionalTooltip (nur in 1.20.5++ verfügbar) 

      Einstellung zum Ein-/Ausblenden von Trank-Effekten, Buch- und Feuerwerksinformationen, Karten-Tooltips, Bannermustern und Verzauberungen von verzauberten Büchern. Sie ersetzt das alte hidePotionEffects
  * `hideUsage`: Boolean-Wert, der angibt, ob die Usage-Funktion des Items aus dem Plugin ExecutableItems selbst in der Lore angezeigt wird oder nicht.
    * Du kannst die Usage manuell mit dem Platzhalter %usage% anzeigen, indem du ihn beim Bearbeiten deiner Lore hinzufügst.
  * `hideDye`: Boolean-Wert, der angibt, ob die Färbung (#\<color>) des ExecutableItems in der Lore angezeigt wird oder nicht.
  * `hideArmorTrim`: Boolean-Wert, der angibt, ob der Rüstungsbesatz (Armor Trim) des ExecutableItems in der Lore angezeigt wird oder nicht.
  * `hidePlacedOn`: Boolean-Wert, der angibt, ob der NBT Tag "Can be placed on: \[...]" des ExecutableItems in der Lore angezeigt wird oder nicht.
  * `hideDestroys`: Boolean-Wert, der angibt, ob der NBT Tag "Can destroy: \[...]" des ExecutableItems in der Lore angezeigt wird oder nicht.
  * `hideToolTip`: Boolean-Wert, der angibt, ob der Tooltip ausgeblendet wird oder nicht. (Nur in 1.20.5++ verfügbar)
* Beispiel:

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

### Usage-Funktionen

Dieser Abschnitt erklärt, was Usage ist, und beschreibt ihre Funktionen.

#### Usage

* Info: Usage ist ein Ganzzahlwert, der in deinem ExecutableItem gespeichert ist. Er kann über usageModification in einem Aktivator oder über Befehle verändert werden. Er ist aber nicht nur ein gespeicherter Wert: Er wurde als "benutzerdefiniertes Haltbarkeitssystem" deines ExecutableItems geschaffen. Das bedeutet: Wenn die Usage irgendwann 0 erreicht, wird dein Item gelöscht.
* Beispiel: 
  * Eine Usage von 1 bedeutet nicht, dass das Item eine Haltbarkeit von eins hat, denn wie bereits erklärt, ist es ein benutzerdefiniertes Haltbarkeitssystem. Es hält so lange, bis die Usage 0 erreicht. Wenn du deinem Item zum Beispiel einen Aktivator mit der Funktion usageModification und dem Wert "-1" hinzufügst, ist dein Item weg, sobald der Aktivator einmal ausgelöst wurde.
  * Nach demselben Prinzip gilt: Bei einer Usage von 1 hält unser Item unendlich lange, wenn wir keine Aktivatoren haben, die die Usage des Items ändern, bis wieder irgendwie, entweder durch einen Befehl oder einen neu hinzugefügten Aktivator, die Usage auf einen Wert kleiner oder gleich 0 geändert wird. Dann wird das Item gelöscht.
    * ```yaml
      usage: 1
      ```
  * Wie gesagt, betrachte Usage nicht nur als Haltbarkeitssystem, denn sie kann auch steigen! Wenn wir zum Beispiel einen Aktivator haben, der bei usageModification statt eines negativen Werts einen positiven Wert hat, steigt unsere Usage jedes Mal, wenn der Aktivator ausgelöst wird ^^
  * Wenn dein Item weder steigen noch sinken soll, also im Grunde dieses benutzerdefinierte Wertspeichersystem nicht nutzen soll, kannst du die Usage auf -1 setzen.
    * ```yaml
      usage: -1
      ```

#### Usage limit <CustomTag type="premium" />

* Info: Ganzzahlwert, der die Obergrenze begrenzt, die die Usage erreichen kann. (Der Wert darf nicht 0 sein)
* Beispiel: 

```yaml
usageLimit: 600 #Usage will not be able to go up more than this value, -1 to don't take it into account
```

#### Uses per day

* Info: Begrenzt, wie oft du das Item pro Tag (in echter Zeit) verwenden kannst
* Beispiel: 

```yaml
usePerDay:
  maxUsePerDay: 200 # -1 to ignore it
  messageIfMaxReached: '&4&l[ERROR] &c&oYou have reached the max use per day'
  cancelEventIfMaxReached: false
```

### Food-Funktionen <CustomTag type="version" version="1.20.5" />

* Info: Mit dieser Funktion kannst du Nahrungseinstellungen deines ExecutableItems anpassen
  * `nutrition`: Ganzzahlwert, der angibt, wie viele "halbe Hungerpunkte" der Spieler auffüllt, sobald das Item gegessen wird
    * Zum besseren Verständnis: Der Spieler hat maximal 20 Nährwertpunkte, die im Spiel als 10 Hungersymbole angezeigt werden, wobei jedes Symbol in 2 geteilt werden kann.
  * `saturation`: Ganzzahlwert, der die Sättigung angibt, die der Spieler erhält, sobald das Item gegessen wird.
  * `isMeat`: Boolean-Wert, der dafür sorgt, dass das Item als Nahrung gilt. Das wird erzwungen angewendet: Wenn du diesen Wert auf true setzt, gilt jedes Item als Nahrung, selbst solche, die nicht gegessen werden können, und ist damit konsumierbar.
  * `canAlwaysEat`: Boolean-Wert, der angibt, ob das Item immer gegessen werden kann, selbst wenn die Hungerleiste des Spielers voll ist.
*  Beispiel:

```yaml
foodFeatures:
  nutrition: 1
  saturation: 1
  isMeat: false
  canAlwaysEat: true
```

### Consumable-Funktionen <CustomTag type="version" version="1.21.4" />

* Info: Funktionen rund um konsumierbare Items. Damit kannst du die Consumable-Optionen anpassen, sie stehen der Food-Funktion nahe.
  * `enable`: Boolean, der das Aktivieren oder Deaktivieren der Consumable-Funktionen angibt
  * `animation`: ANIMATION\_TYPE, der beim Essen/Konsumieren des ExecutableItems abgespielt wird
  * `sound`: SOUND, der beim Essen/Konsumieren des Items abgespielt wird
  * `hasConsumeParticles`: Boolean-Wert, der angibt, ob das Item beim Essen Partikel erzeugt
  * `consumeSeconds`: Anzahl der Sekunden, die das Essen/Konsumieren des Items dauert.
* Beispiel:

```yaml
consumableFeatures:
  enable: true
  animation: SPYGLASS
  sound: ITEM.ARMOR.EQUIP_DIAMOND
  hasConsumeParticles: false
  consumeSeconds: 3
```

### Potion-Einstellungen

Hier kannst du die Trank-Funktionen deines ExecutableItems anpassen, wenn das Material des Items ein Trank ist.

#### Potion color

* Info: Ganzzahl einer MapInfo-Farbe, die eine Farbe darstellt. Verwende eine Seite wie [https://www.tydac.ch/color/](https://www.tydac.ch/color/), um den MapInfo-Wert einer Farbe zu erhalten.
* Beispiel:

```yaml
potionFeatures:
  potionColor: 10265481
```

#### Potion type

* Info: Der Potion Type, den das Trank-Item haben soll. Es ist nur eine Anzeigefunktion und beeinflusst das tatsächliche Verhalten des Tranks nicht. Die Liste findest du hier: [Potion-Typen](https://hub.spigotmc.org/javadocs/spigot/org/bukkit/potion/PotionType.html)
* Beispiel:

```yaml
potionFeatures:
  potionType: WIND_CHARGED
```

#### Potion effects

* Info: Hier kannst du die Trank-Effekte erstellen, die dein Trank haben soll
  * `potionEffectType`: Ausgewählter PotionEffectType, die Liste findest du hier: [Potion-Effekte](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/potion/PotionEffectType.html)
  * `isAmbient: Boolean-Wert, der den Trank zu einem ambienten Trank macht, sodass der Trank-Effekt mehr durchscheinende Partikel erzeugt.
  * `duration`: Ganzzahlwert in Ticks (20 Ticks = 1 Sekunde), der die Dauer des Trank-Effekts angibt.
  * `amplifier`: Ganzzahlwert, der die Stufe/den Grad/die Stärke des Trank-Effekts angibt. Amplifier 0 bedeutet Stufe 1, Amplifier 1 bedeutet Stufe 2 und so weiter.
  * `hasParticles`: Boolean-Wert, der das Anzeigen von Effektpartikeln um den Spieler aktiviert oder deaktiviert.
  * `hasIcon`: Boolean-Wert, der das Anzeigen des Effektsymbols oben rechts auf dem Bildschirm des Spielers aktiviert oder deaktiviert.
* Beispiel:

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

### Armor color

* Info: Wenn dein ExecutableItem eine Lederrüstung ist, kannst du hier einen MapInfo-Farbwert festlegen, den du auf dieser Website erhältst: [https://www.tydac.ch/color/](https://www.tydac.ch/color/), um die Farbe zu ändern.
  * <CustomTag type="version" version="1.21.3" /> Auf Paper ist `armorColor` auch bei den anderen Rüstungsteilen verfügbar (Helm, Brustplatte, Beinschutz, Stiefel aus jedem Material, Pferde- und Wolfsrüstung) sowie bei der Elytra. Es setzt ihre Vanilla-Komponente `dyed_color`, die benutzerdefinierte Modelle (Nexo, ItemsAdder...) für ihre Färbung verwenden: Ohne sie kann ein solches Modell unsichtbar sein. `/ei create` behält diese Farbe vom Item in deiner Hand bei.
* Beispiel:

```yaml
armorColor: 7702341
```

### Head-Einstellungen

Hier kannst du die Konfiguration der Head-Einstellungen auswählen, also den Custom-Kopf aus einem Spielerkopf-Wert oder aus einer Datenbank.

#### Wenn du kein Plugin für eine Head-Datenbank hast <CustomTag type="version" version="1.13" />

* Wenn du für 1.13++ einen Custom-Kopf hinzufügen möchtest, ohne ein Datenbank-Plugin zu haben, kannst du diese Schritte befolgen:
  * Setze das Material des ExecutableItems auf PLAYER\_HEAD
  * Besuche eine Seite für Custom-Köpfe, wie zum Beispiel [https://minecraft-heads.com/custom-heads](https://minecraft-heads.com/custom-heads)
  *   Hole dir dann den Value des Kopfes\

      
  * Kopiere diesen Wert und füge ihn in die Funktion headValue von ExecutableItems ein
  * Beispiel:
  * ```yaml
    headValue: eyJ0ZXh0dXJlcyI6eyJTS0lOIjp7InVybCI6Imh0dHA6Ly90ZXh0dXJlcy5taW5lY3JhZnQubmV0L3RleHR1cmUvMTk4ZGY0MmY0NzdmMjEzZmY1ZTlkN2ZhNWE0Y2M0YTY5ZjIwZDljZWYyYjkwYzRhZTRmMjliZDE3Mjg3YjUifX19
    ```

#### Wenn du das Plugin Head Database hast <CustomTag type="version" version="1.12" />

* Wenn du für 1.12++ einen Custom-Kopf hinzufügen möchtest und das Plugin Head Database hast, kannst du diese Schritte befolgen:
  * Öffne das GUI deines Plugins und hole dir die ID des gewünschten Kopfes
  * Füge sie dann in den Head-Funktionen bei headDBID ein
  * Beispiel:
  * ```yaml
    headDBID: 44328
    ```
* Hier findest du die Links, falls du es nicht hast und haben möchtest.
  * Premium-Version: [Head Database](https://www.spigotmc.org/resources/head-database.14280/)
  * Kostenlose Version: [Head DB](https://www.spigotmc.org/resources/headdb-head-menu-auto-update-free.84967/)

### whitelistedWorlds

* Info: Liste von Strings mit den Namen der Welten, in denen du Spielern die Verwendung des ExecutableItems verbieten oder erlauben möchtest.
* Beispiel:

```yaml
whitelistedWorlds:
- ZombieSurvivalWorld_the_end # This allows the use of the EI in that world
- '!ApocalypseWorld' # Using ! Disables the use of the EI in that world
```

### Store item info

* Info: Boolean-Wert, der angibt, ob die Informationen im Item selbst gespeichert werden oder nicht. Derzeit wird die Funktion "owner" gespeichert. Wenn du also den Platzhalter %owner% oder die Bedingungen rund um den Owner verwenden möchtest, muss sie aktiviert sein.
* Beispiel:

```yaml
storeItemInfo: false
```

### Owner-Funktionen

#### canBeUsedOnlyByTheOwner

* Info: Boolean-Wert, der angibt, ob das Item nur vom Owner verwendet werden kann oder nicht.
  * Das funktioniert nur, wenn Store item info aktiviert ist, damit das Item einen Owner hat.
* Beispiel: 

```yaml
canBeUsedOnlyByTheOwner: false
```

#### cancelEventIfNotOwner

* Info: Boolean-Wert, der angibt, ob alle Events abgebrochen werden, wenn das Item nicht vom Owner verwendet wird. Das bedeutet: Wenn der Aktivator zum Beispiel PLAYER\_BREAK\_BLOCK ist und jemand, der nicht der Owner ist, versucht, dieses Item zu verwenden, kann er keinen Block abbauen, da alle Events abgebrochen werden.
  * Das funktioniert nur, wenn Store item info aktiviert ist, damit das Item einen Owner hat.
* Beispiel: 

```yaml
cancelEventIfNotOwner: false
```

#### onlyOwnerBlackListedActivators

* Info: Liste von Aktivator-IDs deines ExecutableItems. Das ist eine Blacklist, die die aktivierte Funktion canBeUsedOnlyByTheOwner deaktiviert. Das bedeutet: Alle hier eingetragenen Aktivator-IDs, die auf einen Aktivator des ExecutableItems verweisen, können von allen verwendet werden, selbst wenn canBeUsedOnlyByTheOwner auf true steht.
  * Das funktioniert nur, wenn Store item info aktiviert ist, damit das Item einen Owner hat.
* Beispiel: 

```yaml
onlyOwnerBlackListedActivators:
- activator0
- activator1
```

### cancelEventIfNoPermission

* Info: Boolean-Wert, der angibt, ob alle Events abgebrochen werden, wenn der Spieler nicht die Berechtigung (ei.item.\<id>) zur Verwendung des Items hat. Das bedeutet: Wenn der Aktivator zum Beispiel PLAYER\_BREAK\_BLOCK ist und jemand, der keine Berechtigung zur Verwendung dieses Items hat, es verwenden will, kann er keinen Block abbauen, da alle Events abgebrochen werden.

```yaml
cancelEventIfNoPermission: true
```

### Keep item on death

* Info: Boolean-Wert, der angibt, ob der Spieler das Item nach dem Tod behält oder nicht.
* Beispiel: 

```yaml
keepItemOnDeath: true
```

:::info
Es ist kompatibel mit der keepInventory-Funktion von WorldGuard und der Vanilla-Gamerule keepInventory
:::

### Disable stack <CustomTag type="premium" />

* Info: Boolean-Wert, der angibt, ob das ExecutableItem am Stapeln gehindert wird oder nicht. Wenn du diese Funktion auf true setzt, wird die customStackSize dieses Items auf 1 gesetzt.
* Beispiel: 

```yaml
disableStack: true
```

### customStackSize <CustomTag type="premium" /> <CustomTag type="version" version="1.20.5" />

* Info: Ganzzahlwert, der die Stapelgröße dieses Items festlegt. Er überschreibt die aktuelle Stapelgröße.
* Zum besseren Verständnis: Das Vanilla-Item diamond\_sword hat eine Stapelgröße von 1, da es nicht gestapelt werden kann. Mit dieser Funktion kannst du diesen Wert erhöhen. Dirt hingegen hat eine Stapelgröße von 64, aber damit kannst du sie verringern, zum Beispiel auf eine Stapelgröße von 20.
* Beispiel: 

```yaml
customStackSize: 32
```

### Variablen-Einstellungen

* Info: Variablen sind eine Möglichkeit, Informationen in deinem ExecutableItem zu speichern. Damit lassen sich Mengen nachverfolgen, Positionen speichern und eigentlich alles ablegen, was du möchtest. Sie helfen dabei, dynamisches und anpassbares Item-Verhalten zu erstellen. Gemeint ist, dass du mit Variablen für jedes Item ein eigenes Verhalten erzeugen kannst, indem du Daten speicherst und nachverfolgst, die für genau dieses Item gelten. Du kannst zum Beispiel nachverfolgen, wie oft ein Spieler ein bestimmtes Item verwendet hat oder wie viele Spieler er damit getötet hat.
  * `variableName`: Name der Variable. Er dient als Referenz mit %var\_\<name>%, um sie in der Lore, in Befehlen usw. zu verwenden. Dieser Name darf nicht "id" oder "usage" lauten und keine Leerzeichen enthalten.
  * `type`: VariableType der Variable. Es gibt die folgenden Typen mit Anwendungsbeispielen:
    * STRING: Mit diesem Variablentyp kannst du STRING-Werte speichern, etwa Wörter, Zahlen, Buchstaben, Zeichen usw. Du kannst zum Beispiel den Namen des zuletzt getroffenen Spielers speichern. Dieser Variablentyp unterstützt kein `variableModification(type:MODIFICATION)`, das den Wert erhöht oder verringert. Er ist statisch, es sei denn, er wird durch ein `variableModification(type:SET)` ersetzt, das den alten Wert überschreibt.
    * NUMBER: Mit diesem Variablentyp kannst du FLOAT-Werte speichern, also Zahlen. Zum Beispiel, wenn du die Anzahl abgebauter Blöcke oder Kills speichern, die Sekunden bis zu einem Ereignis nachverfolgen möchtest usw. Dieser Variablentyp unterstützt `variableModification(type:MODIFICATION)` und `variableModification(type:SET)`.
    * LIST: Diese Variable ist eine Listenvariable, die STRING-Werte speichert. Sie ist nützlich, um eine Liste von Dingen zu speichern, zum Beispiel um die angeklickten Blöcke nachzuverfolgen und an diese Liste anzuhängen oder um getötete Spieler hier anzuhängen usw.
  * `isRefreshableClean`: Boolean-Wert, der das Refresh-Clean aktiviert. Dadurch kannst du eigene Lore-Zeilen hinzufügen, die beim Aktualisieren der Variable nicht entfernt werden. Es wird empfohlen, ihn auf true zu setzen.
  * `refreshTagDoNotEdit`: Wird vom Plugin automatisch generiert. Er hilft den Funktionen von `isRefreshableClean`, korrekt zu arbeiten. Rühre ihn also nicht an.
  * `papiParser`: Der String-Wert, der den PlaceholderAPI-String enthält, in dem der Wert der Variable zum Parsen steht. Damit kannst du Variablenwerte in PlaceholderAPI-Platzhalter einfügen und die Ergebnisse in der Lore anzeigen. 
    * Bsp.:
      * Variablen-ID: `level`
      * papiParser-String-Wert: `%math_<VAR>*<VAR>%`
        * Der String `<VAR>` steht beim Parsen für den aktuellen Wert der Variable. Wenn du den Wert an mehreren Stellen des PlaceholderAPI-Platzhalter-Strings positionieren möchtest, gib `<VAR>` einfach an den Stellen ein, an denen er stehen soll.
      * Platzhalter-String für die Lore: `%var_level_papi%`
* Beispiel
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
* Weitere Informationen zu anderen Variablentypen findest du auf der nächsten Seite:
  * [SCore-Variablen](/tools-for-all-plugins-score/score-variables)

### Custom give first join-Funktionen

* Info: Hier kannst du die Funktion anpassen, das Item zu geben, wenn der Spieler dem Server zum ersten Mal beitritt.
  * giveFirstJoin: Boolean-Wert, der angibt, ob die Funktion aktiviert ist oder nicht
  * giveFirstJoinAmount: Ganzzahlwert, der angibt, wie viele Items dieses ExecutableItems der Spieler erhält.
  * giveFirstJoinSlot: Slot, in dem der Spieler das ExecutableItem erhält.
* Beispiel:

```yaml
giveFirstJoinFeatures:
  giveFirstJoin: false
  giveFirstJoinAmount: 1
  giveFirstJoinSlot: 0
```

### Item Recognition-Funktion <CustomTag type="premium" />

* Info: Mit dieser Funktion kannst du andere Items, die nicht das ExecutableItem sind, so behandeln, als wären sie das ExecutableItem, das du bearbeitest. Die Idee ist, mit Recognitions zu arbeiten: einer Liste von Recognition-Typen. Wenn einer davon zwischen deinem ExecutableItem und einem anderen Item (auch wenn es kein ExecutableItem ist) übereinstimmt, hat das andere Item ebenfalls die Funktionen des ExecutableItems. Das funktioniert, solange es gemäß den Anforderungen der Recognitions erkannt wird.
  * Verfügbare Recognition-Optionen:
    * NAME:  Aktiviert die Erkennung für alle Items, die mit dem benutzerdefinierten Namen des ExecutableItems übereinstimmen
    * MATERIAL: Aktiviert die Erkennung für alle Items, die mit dem Material des ExecutableItems übereinstimmen
    * LORE: Aktiviert die Erkennung für alle Items, die mit der Lore des ExecutableItems übereinstimmen
* Wenn du zum Beispiel ein ExecutableItem als Diamantspitzhacke erstellst, das einen Aktivator PLAYER\_RIGHT\_CLICK und bei den Befehlen "SEND\_MESSAGE I am a pickaxe" hat, wird bei jedem Rechtsklick diese Nachricht in den Minecraft-Chat gesendet. Wenn du nun Item Recognition zum Beispiel für das Material aktivierst, lösen ALLE Diamantspitzhacken auf dem Server diesen Aktivator aus, und die Nachricht wird angezeigt.
* Beispiel: 

```yaml
recognitions:
- NAME
- MATERIAL  
- LORE 
```

* Beispielszenarien:
  * Wenn ein EI-Item nur die Item Recognition `MATERIAL` hat und ein DIAMOND ist, verhalten sich alle Diamanten, die es auf dem Server gibt, wie dieses EI-Item
  * Wenn ein EI-Item nur die Item Recognition `NAME` hat und "\&dAngle" heißt, verhält sich jedes Item mit dem Namen "\&dAngle" wie das ursprüngliche EI-Item. ABER wenn der Name "\&eAngle" oder ein anderer Name wäre, funktioniert es nicht.
  * Wenn ein EI-Item nur die Item Recognition `LORE` hat, verhält sich ein Item nur dann wie das EI, wenn es GENAU dieselben Farbcodes in den Lore-Zeilen und jede einzelne Groß- und Kleinschreibung von Buchstaben und Zeichen hat.
  * Wenn ein EI-Item nur die Item Recognition `MATERIAL` und `NAME` hat, müssen die Items den GENAUEN NAMEN und das GENAUE MATERIAL des EI-Items haben, damit das Item als EI-Item gilt.
* Beachte: Wenn eines deiner ExecutableItems Item Recognitions für MATERIAL aktiviert hat, solltest du keine weiteren Item Recognitions auf Basis von MATERIAL für ein anderes ExecutableItem mit demselben MATERIAL verwenden. Der Grund: Wenn es 2 ExecutableItems mit aktivierter MATERIAL-Recognition gibt und beide DIAMOND\_BLOCK sind, hat nur das erste in alphabetischer Reihenfolge die höchste Priorität, falls jemand einen DIAMOND\_BLOCK auslöst.

## Use cooldown-Funktionen <CustomTag type="version" version="1.21.2" /> <CustomTag type="premium" />

* Info: Funktion, die dem Item einen Use-Cooldown im Vanilla-Stil hinzufügt, ähnlich dem Cooldown bei Enderperlen oder Chorusfrüchten.
  * `cooldownGroup`: String-Wert, der eine Cooldown-Gruppe definiert. Items mit derselben Cooldown-Gruppe teilen sich denselben Cooldown. Muss kleingeschrieben sein und dem NamespacedKey-Format entsprechen (z. B. "mygroup" oder "namespace:mygroup")
  * `vanillaUseCooldown`: Ganzzahlwert, der die Cooldown-Dauer in Sekunden angibt
* Die beiden Schlüssel stehen auf der Root-Ebene der Item-Config (nicht in einem Abschnitt)
* Beispiel:

```yaml
cooldownGroup: "custom_weapon_group"
vanillaUseCooldown: 5
```

:::info
Dieser Cooldown unterscheidet sich vom Aktivator-Cooldown-System. Es ist ein Vanilla-Minecraft-Cooldown, bei dem das Item während des Cooldowns in der Hotbar "ausgegraut" angezeigt wird.
:::


## Abhängig vom Item-Typ

### Container-Funktionen

* Info: Hier kannst du die Container-Funktionen anpassen, wenn der Block ein Container ist, etwa eine Truhe oder ein Fass.
  * `isLocked`: Boolean-Wert, der angibt, ob der Container abgeschlossen ist oder nicht
  * `lockedName`: String-Wert, der den Schlüsselnamen angibt, wenn der Container abgeschlossen ist. Das ist eine Minecraft-Funktion: Wenn du ein Item mit demselben Namen wie lockedName hast, kannst du die Truhe öffnen, sonst nicht.
  * `containerContent`: Liste der Materialien im Container nach dem Platzieren im Format slot:\<slot>;\<material>
* Beispiel:

```yaml
containerFeatures:
  isLocked: true
  lockedName: thisIsTheKey
  containerContent:
  - slot:0;minecraft:loom
```

### Tool Rules <CustomTag type="version" version="1.20.5" />

Info: Hier kannst du die Regeln der Werkzeuge festlegen.

#### Enable

* Info: Boolean-Wert, der festlegt, ob die Tool Rules aktiviert sind oder nicht.
* Beispiel:

```yaml
toolRules:
  enable: true
```

#### Default mining speed

* Info: Float-Wert, der die Standard-Abbaugeschwindigkeit des ExecutableItems festlegt.
* Beispiel:

```yaml
toolRules:
  enable: true
  defaultMiningSpeed: 1.0
```

#### Damage per block break

* Info: Ganzzahlwert, der als Haltbarkeitswert festlegt, wie viel abgezogen wird, nachdem das ExecutableItem einen Block abgebaut hat. 
* Beispiel:

```yaml
toolRules:
  enable: false
  damagePerBlock: 1
```

#### Specific tool rules

* Info: Du kannst die Abbaugeschwindigkeit und das Droppen für bestimmte Blöcke mit dem ExecutableItem festlegen, um das Werkzeug anzupassen.
  * `miningSpeed`: Float-Wert, der die Abbaugeschwindigkeit des ExecutableItems für die ausgewählten Blöcke der Tool Rule festlegt.
  * `correctForDrops`: Boolean-Wert, der angibt, ob der Block beim Verwenden des ExecutableItems gedroppt wird oder nicht.
  * `blocks`: Liste von BLÖCKEN, auf die die Tool Rules angewendet werden.
* Beispiel:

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

* Info: Funktion, mit der bereits geladene Projektile vorhanden sind, wenn das ExecutableItem eine Armbrust ist und dem Spieler gegeben wird.
  * Das Format des Materials muss `minecraft:<id>` sein. Derzeit werden Vanilla-Items unterstützt.
* Beispiel:

```yaml
material: CROSSBOW
chargedProjectiles:
- minecraft:arrow
```

### bundleContent

* Info: Funktion, mit der bereits Inhalts-Items vorhanden sind, wenn das ExecutableItem ein Bundle ist und dem Spieler gegeben wird.
  * Das Format des Materials muss `minecraft:<id>` sein. Derzeit werden Vanilla-Items unterstützt.
* Beispiel:

```yaml
material: BUNDLE
bundleContent:
- minecraft:stone
- minecraft:dirt
```

### Firework-Funktionen

* Info: Funktion, mit der du angepasste Feuerwerksfunktionen festlegen kannst, wenn das ExecutableItem ein Feuerwerks-Item ist.
* Beispiel:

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

Für die Farben kannst du entweder die normalen [Farbnamen](https://hub.spigotmc.org/javadocs/spigot/org/bukkit/ChatColor.html) oder `RGB-<0-255>-<0-255>-<0-255>` verwenden

### Spawner-Funktionen <CustomTag type="version" version="1.20.5" />

* Info: Funktion, mit der du mit ExecutableItems benutzerdefinierte Spawner erstellen kannst
* Einstellungen:
  * `spawnCount`: Legt fest, wie viele Entitäten bei jedem Spawn erscheinen
  * `spawnDelay`: Legt die Verzögerung des ersten Spawns nach dem Platzieren des Spawners fest (in Ticks, 20 Ticks = 1 Sekunde)
  * `spawnRange`: Die Spawn-Reichweite
  * `requiredPlayerRange`: Legt fest, in welcher maximalen Entfernung sich der Spieler befinden muss, um den Spawner zu aktivieren
  * `minSpawnDelay`: Die minimale Verzögerung zwischen den einzelnen Spawns (in Ticks, 20 Ticks = 1 Sekunde)
  * `minSpawnDelay`: Die maximale Verzögerung zwischen den einzelnen Spawns (in Ticks, 20 Ticks = 1 Sekunde)
  * `maxNearbyEntities`: Maximale Anzahl an Entitäten um den Spawner
  * `addSpawnerNbtToItem`: Gibt an, ob der Komponenten-Tag des Spawners dem Item hinzugefügt wird oder nicht (am besten bleibt es auf false). Wenn es false ist, fügt das Plugin die Tags erst hinzu, wenn der Spawner platziert wird.
  * `potentialSpawns`: Legt die potentialSpawns deines Spawners mit Gewichtung fest

:::tip
Am besten erstellst du deinen Spawner zuerst in [MCStaker](https://mcstacker.net/?cmd=give), gibst ihn dir dann im Spiel selbst und hältst ihn schließlich in der Hand + führst /ei create aus.\
Dadurch werden die Spawner-Funktionen automatisch in deine ExecutableItems importiert.
:::

* Beispiel:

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

### Instrument-Funktionen <CustomTag type="version" version="1.20.5" />

* Info: Funktion, mit der du den Ziegenhorn-Sound für Items anpassen kannst. Diese Funktion funktioniert nur bei Items mit dem Material GOAT_HORN.
  * `enable`: Boolean-Wert, der die Instrument-Funktionen aktiviert oder deaktiviert
  * `instrument`: Der Musikinstrument-Sound, der beim Verwenden des Ziegenhorns abgespielt wird. [Musikinstrumente](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/MusicInstrument.html)
* Beispiel:

```yaml
material: GOAT_HORN
instrumentFeatures:
  enable: true
  instrument: DREAM_GOAT_HORN
```

### Weapon-Funktionen <CustomTag type="version" version="1.21.5" /> <CustomTag type="paper" />

* Info: Funktion, mit der du waffenspezifische Kampfeinstellungen für Items konfigurieren kannst.
  * `enable`: Boolean-Wert, der die Weapon-Funktionen aktiviert oder deaktiviert
  * `disableBlockingTime`: Ganzzahlwert, der angibt, wie lange (in Sekunden) der Schild des Ziels deaktiviert wird, nachdem es von dieser Waffe getroffen wurde
  * `damagePerAttack`: Ganzzahlwert, der den Haltbarkeitsschaden angibt, den diese Waffe pro Angriff nimmt (Standard: 5)
* Beispiel:

```yaml
weaponFeatures:
  enable: true
  disableBlockingTime: 3
  damagePerAttack: 2
```


### Blocks attacks-Funktionen <CustomTag type="version" version="1.21.5" /> <CustomTag type="paper" />

* Info: Funktion, mit der du konfigurieren kannst, wie Items Angriffe blocken, ähnlich wie Schilde. Damit kannst du jedes Item fähig machen, Schaden zu blocken.
  * `enable`: Boolean-Wert, der die Block-Attacks-Funktionen aktiviert oder deaktiviert
  * `blockDelay`: Ganzzahlwert, der die Verzögerung in Sekunden angibt, bevor das Item nach der Verwendung erneut blocken kann
  * `blockSound`: Sound, der abgespielt wird, wenn ein Angriff erfolgreich geblockt wird
  * `disableSound`: Sound, der abgespielt wird, wenn das Blocken deaktiviert wird (nach einer Überwältigung)
  * `disableCooldownScale`: Double-Wert (Multiplikator) dafür, wie lange die Block-Deaktivierung nach einer Überwältigung anhält (Standard: 1.0)
  * `damageReductions`: Liste von Schadensreduktions-Konfigurationen, die festlegen, wie stark der Schaden pro Schadenstyp reduziert wird
  * `bypassedBy`: Schadenstyp, der diesen Block vollständig umgeht
* Beispiel:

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

Jeder Damage-Reduction-Eintrag hat die folgenden Einstellungen:
* `baseDamageBlocked`: Grundmenge des geblockten Schadens (pauschale Reduktion)
* `factorDamageBlocked`: Prozentsatz des geblockten Schadens (0.5 = 50 % Reduktion)
* `horizontalBlockingAngle`: Der Winkel in Grad, aus dem Angriffe geblockt werden können (90 = vorderes Viertel, 180 = vordere Hälfte, 360 = alle Richtungen). Muss größer als 0 sein.
* `damageTypes`: Liste der Schadenstypen, auf die diese Reduktion angewendet wird. Verfügbare Typen findest du unter [Damage Types](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/damage/DamageType.html).

:::tip
Mit dieser Funktion kannst du benutzerdefinierte "Schilde" aus verschiedenen Materialien erstellen. Du könntest zum Beispiel ein Buch machen, das magischen Schaden blockt, oder einen Diamanten, der physische Angriffe blockt!
:::
