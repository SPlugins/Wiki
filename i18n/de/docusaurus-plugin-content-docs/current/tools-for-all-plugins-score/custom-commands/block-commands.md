---
description: >-
  Alle Block-Befehle von SCore für ExecutableItems und ExecutableBlocks:
  Einstellungen und Beispiele zu AROUND, MINEINCUBE, VEIN_BREAKER und mehr.
source_hash: 40b874a98f7a89ac
translated_at: '2026-12-04T21:31:01.708Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
import LinkPreview from '@site/src/components/LinkPreview';

# Block-Befehle

:::tip
„Multi-World"-Kompatibilität für die Vanilla-Befehle.

`execute in <<NAME_OF_YOUR_WORLD>> run ...`

Beispiel: Du möchtest einen Zombie in der Welt SsomarWorld beschwören:

`execute in <<SsomarWorld>> run summon zombie 100 50 100`

Beispiel mit einem Platzhalter:

`execute in <<%block_world%>> run summon zombie 100 50 100`
:::

:::info
`In AROUND and MOB_AROUND commands, the true/false argument are not to be included in the command as they serve no purpose.`
:::

:::info
Aktiviere **HIDE USAGE**, wenn du in **MINEINCUBE** eine große Zahl verwendest, da dies den Lag verkürzen kann, der zum Beispiel bei der Verwendung von `MINEINCUBE 8` oft auftritt.
:::

## Custom commands

_Alphabetisch sortiert_

### &lt;+&gt; (Around Command Connector)

* Info: Ermöglicht es dir, in einer Befehlszeile mehrere Befehle hinzuzufügen. Funktioniert nur zuverlässig mit `AROUND` und `MOB_AROUND`.
* Beispiel: 

```text
- AROUND 10 execute at %around_target% run summon lightning_bolt ~ ~ ~ <+> SENDMESSAGE &You got smited!
```

```text
- MOB_AROUND 7 STUN_ENABLE <+> DELAY 5 <+> STUN_DISABLE
```

### AROUND

* Info: Wählt Spieler in einem bestimmten Radius aus und lässt sie Befehle ausführen
* Befehlseinstellungen
    * `{distance}`: Bis zu welchem Radius der Befehl Spieler auswählt
    * `{affectThePlayerThatActivesTheActivator}`: true/false (Standard: true). Bei true ist auch der Spieler betroffen, der den Aktivator ausgelöst hat.
      * Beispielsituation: Wenn du den Aktivator eines ExecutableItem ausführst und dieser Aktivator Block-Befehle unterstützt,
      ignoriert er mit `affectThePlayerThatActivesTheActivator:false` die Person, die den Aktivator ausgelöst hat. Mit `true` (Standard) betrifft er auch dich.
    * `{throughBlocks}`: Legt fest, ob Mobs hinter Blöcken betroffen sind oder nicht
    * `{limit}`: Die Anzahl der Ziele, die betroffen sein können
    * `{sort}`: Nützlich für die Option limit.
    * NEAREST : Wählt die Entities aus, die dem Ursprung am nächsten sind.
    * RANDOM : Wählt zufällig eine beliebige Entity in der Reichweite des Befehls aus.
    * `{regionCheck}`: true/false. Bei true prüft der AROUND-Befehl, ob sich das Ziel entweder in der Wildnis oder im Claim des Auslösers befindet (Kontext des Plugins GriefPrevention) (wird bald aktualisiert, um auch mit anderen Claim-Plugins zu prüfen)
    * `{command}`: Der Befehl, den die ausgewählten Spieler ausführen
* Beispiel:

```
- AROUND 20 execute at %around_target% run summon lightning_bolt
```

* Dies lässt Blitze bei Spielern in einem Radius von 20 Blöcken um den angeklickten Block einschlagen.

:::info
**Anzahl der Ziele:** `%around_target_count%` gibt die Anzahl der Spieler an, die der Befehl ausgewählt hat. Sie ist für jedes Ziel gleich und zählt die Ziele, die nach `distance`, `affectThePlayerThatActivesTheActivator`, `throughBlocks`, `regionCheck` und `limit` übrig bleiben. Die `CONDITIONS(...)`, die bei jedem Ziel geprüft werden, werden nicht berücksichtigt. Sie akzeptiert die Kurzschreibweise `+N` / `-N`: `%around_target_count%-1`.

Beispiel: `AROUND 10 SEND_MESSAGE &e%around_target_count% players are around the block`
:::

#### Du kannst dem AROUND-Befehl Bedingungen hinzufügen

* Die Bedingung sieht so aus: AROUND \<distance> CONDITIONS(\<conditions>) \<command>
* Bedingungen funktionieren mit Platzhaltern, diese müssen aber als %::\_::% statt %\_% geschrieben werden
  * Zum Beispiel %::player\_health::%
* Um MEHR als eine Bedingung hinzuzufügen, verwende "&&" zwischen den Bedingungen
* Beispiel:

```
- AROUND 10 CONDITIONS(%::player_health::%>10&&%::player_name::%=2Ssomar) SENDMESSAGE &eclick
```

:::info
Beachte, dass der Teil CONDITIONS() die darin enthaltenen Platzhalter mit dem Spieler auswertet, der vom AROUND-Befehl ausgewählt wurde. In den obigen Platzhaltern wird also tatsächlich geprüft, ob die Gesundheit des Ziels größer als 10 ist und ob der Spieler, der vom AROUND-Befehl ausgewählt wurde, "2Ssomar" heißt.
:::

### APPLY\_BONEMEAL

* Info: Wendet denselben Effekt an, der auftritt, wenn ein Spieler Knochenmehl auf einen Block (Nutzpflanze) anwendet
* Keine Befehlseinstellungen
* Beispiel:

```yaml
- APPLY_BONEMEAL
```

### BREAK

* Info: Zerstört den Zielblock
* Keine Befehlseinstellungen
* Beispiel:

```
 - BREAK
```

### CONTENT\_ADD

* Info: Fügt einem Container ein Item hinzu
* Befehlseinstellungen
  * \{Item\}: Das hinzuzufügende Item
  * \[Amount]: Die hinzuzufügende Menge (Standard: 1)
* Beispiel:

```
- CONTENT_ADD STONE 1
- CONTENT_ADD EI:Myitem 1
- CONTENT_ADD EI:test{Usage:1,Variables:{var1:"My text",var2:2}} 1
```

### CONTENT\_CLEAR

* Info: Leert einen Container
* Keine Befehlseinstellungen
* Beispiel:

```
- CONTENT_CLEAR
```

### CONTENT\_REMOVE

* Info: Entfernt ein Item aus einem Container
* Befehlseinstellungen
  * \{Item\}: Das zu entfernende Item
  * \[Amount]: Die zu entfernende Menge (Standard: 1)
* Beispiel:

```
- CONTENT_REMOVE STONE 1
```

:::info
Der Befehl entfernt keine ExecutableItems, wenn das Material übereinstimmt. Das geht nur, indem du EXECUTABLEITEMS:`{id}` angibst.
:::

### CONSOLEMESSAGE

* Info: Sendet eine Nachricht an die Konsole
* Befehlseinstellung
  * `{text}`: Text, der an die Konsole gesendet wird
* Beispiel:

```yaml
- CONSOLEMESSAGE This is a debug message
```

### CHANGE\_BLOCK\_TYPE

* Info: Ändert den Blocktyp des Blocks, der vom Aktivator ausgewählt wurde
* Befehlseinstellung
* Beispiel:

```
- CHANGE_BLOCK_TYPE STONE
```

:::info
Funktioniert mit ItemsAdder
:::

```
- CHANGE_BLOCK_TYPE ITEMSADDER:MyIA
```

### CROPS\_GROWTH\_BOOST

* Info: Beschleunigt das Wachstum der Nutzpflanzen rund um den Block
* Befehl: CROPS\_GROWTH\_BOOST \{radius\} \{delay between two growths in ticks\} \{total duration in ticks\} \{chance 0-100\}
* Beispiel:

```yaml
- CROPS_GROWTH_BOOST 5 10 100 50
```

### DROPEXECUTABLEITEM

* Info: Lässt ein Executable Item an der Position des Blocks fallen
* Befehlseinstellungen
  * `{id}`: Item-ID des ExecutableItem
  * `{quantity}`: Die Menge des Executable Item, die fallen gelassen wird
  * `[owner]`: (Optional) Der Besitzer des fallen gelassenen Items (Spielername oder UUID)
  * `[itemdata]`: (Optional) Item-Daten-Einstellungen, bestehend aus:
    * `Usage`: Legt den Wert für die Nutzungen fest
    * `Variables`: Legt Custom Variables fest (Format: `{key:value}`)
    * `Durability`: Legt den Haltbarkeitswert fest
* Beispiel:

```
- DROPEXECUTABLEITEM epicsnowball 1
- DROPEXECUTABLEITEM id:epicsnowball amount:1 owner:Special70 itemdata:Usage:50,Variables:{level:5}
```

### DROPEXECUTABLEBLOCK

* Info: Lässt einen Executable Block an der Position des Blocks fallen
* Befehlseinstellungen
  * `{id}`: Item-ID des ExecutableBlock
  * `{quantity}`: Die Menge des Executable Block, die fallen gelassen wird
* Beispiel:

```
- DROPEXECUTABLEBLOCK House 1
```

### DRAIN IN CUBE

* Info: Entleert in einem Würfel mit dem Radius "r" die Quellen von Lava und/oder Wasser
* Befehlseinstellungen
  * `{radius}`: Der Radius in Blöcken (9 ist das Limit). Du kannst das Limit umgehen, indem du vor deinen Radius ein * setzt (auf eigene Gefahr).
  * `{drainType}`: LAVA oder WATER (nicht nötig, wenn du beides möchtest)
  * `[waterlogged]`: (Optional) (Standard = false) Bei true und wenn das Wasser entleert wird (`WATER` oder kein `{drainType}`), trocknet er auch die wassergefüllten Blöcke des Würfels (Stufen, Treppen, Zäune ...) und entfernt die Blöcke `KELP`, `KELP_PLANT`, `SEAGRASS`, `TALL_SEAGRASS` und `BUBBLE_COLUMN` ohne Drops, so wie es ein Schwamm tut. Nur für Server ab 1.13.
* Beispiel:

```
DRAININCUBE 4 WATER
DRAININCUBE *12 WATER
DRAININCUBE 4 WATER waterlogged:true
```

:::info
Ohne `waterlogged:true` behalten die wassergefüllten Blöcke ihr Wasser, und es kann zurück in den entleerten Bereich fließen.
:::

### DROPITEM

* Info: Lässt ein Item an der Position des Blocks fallen
* Befehlseinstellungen
  * `{material}`: Der Item-Typ.
    
<LinkPreview
  url="https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/Material.html"
  title="Material"
/>
  
* `{quantity}`: Die Menge des Items, die fallen gelassen wird
* Beispiel:

```
- DROPITEM BEDROCK 1
```

### EXPLODE

* Information: Zerstört den Block, den du anvisiert hast, und lässt an dieser Position ein gezündetes TNT entstehen
* Keine Befehlseinstellungen
* Beispiel:

```
- EXPLODE
```

### FARMINCUBE

* Information: Zerstört alle Nutzpflanzen in einem bestimmten Radius
* Befehlseinstellungen
  * `{radius}`: Radius des Bereichs der Nutzpflanzen, die du zerstören möchtest. **(DAS LIMIT IST 9)**
  * `{drop}`: (Standard = true) Ob der Block Loot fallen lässt oder nicht
  * `{onlyMaxAge}`: (Standard = true) Zerstört nur Nutzpflanzen mit maximalem Alter
  * `{replant}`: (Standard = false) Ob die Nutzpflanze neu gepflanzt wird oder nicht
  * `{event}`: (Standard = false, true mit `runActivatorOnBlocks:true`) Ob die Nutzpflanze das Block-Break-Event erzeugt oder nicht.
  * `[runActivatorOnBlocks]`: (Optional) (Standard = false) Nur für ExecutableItems. Bei true führen die vom Befehl zerstörten Nutzpflanzen ebenfalls den Aktivator aus, der ihn gestartet hat, siehe [runActivatorOnBlocks](#runactivatoronblocks). Er kann an beliebiger Stelle im Befehl stehen und aktiviert `{event}`, es sei denn, `{event}` ist auf false gesetzt.
* Beispiel:

```
- FARMINCUBE 9 true true true false
- FARMINCUBE 4 true true true runActivatorOnBlocks:true
```

### FERTILIZEINCUBE

* Info: Düngt Nutzpflanzen in der Nähe um 1 Alterstufe, ähnlich wie Knochenmehl, lässt die Pflanze aber zu 100 % wachsen.
* Befehlseinstellung
  * `{radius}`: Radius des Bereichs der Nutzpflanzen, die du düngen möchtest **(DAS LIMIT IST 9)**
* Beispiel:

```
- FERTILIZEINCUBE 9
```

### INLINE\_MINEINCUBE

* Info: Zerstört Blöcke in einem Radius in Form eines Rechtecks. Jeder von diesem Befehl zerstörte Block zählt als Block-Break-Event eines Spielers.
* Befehlseinstellungen
  * `{radius}`: Radius, wie groß der Würfelradius sein soll
  * `{depth}`: Wie tief das Rechteck sein soll.
  * `{drop}`: Ob der Block Loot fallen lässt oder nicht
  * `{createBBEvent}`: Ob das Plugin für jeden von MINEINCUBE zerstörten Block ein blockBreakEvent erzeugt (Standard: true)
  * `[direction]`: (Optional) (Standard = die Blickrichtung des Spielers) Wenn du eine Richtung erzwingen möchtest. 
    * Optionen:
      * `north/n/-z` : Norden
      * `south/s/+z` : Süden
      * `east/e/+x` : Osten
      * `west/w/-x` : Westen
      * `up` : Oben
      * `down` : Unten
      * `auto` : Verwendet die Logik von %player_direction_xz% der Player-Expansion von PlaceholderAPI, um die `N/W/S/E`-Richtungen zu bestimmen. Für die Logik oben/unten: `UP`-Richtung, wenn der Pitch `<=` -45 ist; `DOWN`-Richtung, wenn der Pitch `>=` 45 ist. 
  * `[smelt]`: (Optional) (Standard = false) Verwendet die Logik des Befehls SMELT. Wenn der Block schmelzbar ist, lässt er stattdessen die geschmolzene Variante fallen. Andernfalls lässt er den zerstörten Block normal fallen.
* Beispiel:

```
- INLINE_MINEINCUBE 1 4 true true
- INLINE_MINEINCUIBE radius:2 depth:4 drop:true createBBEvent:true direction:auto smelt:true
```

:::info
Unterstützt %player\_direction\_xz% der PlaceholderAPI-Expansion Player\
Beispiel: INLINE\_MINEINCUBE 1 1 true true %player\_direction\_xz%
:::

### LAUNCH

* Info: Lässt den Zielblock Projektile abfeuern
* Befehlseinstellungen
  * `{projectile}`: Der Projektiltyp
  * `{speed}`: Die Geschwindigkeit des Projektils
  * `{despawnDelay}`: Die Verzögerung bis zum Despawn in Sekunden (Standard: 10)
* Beispiel:

```
- LAUNCH ARROW 2 5
```

:::info
Der Block muss gerichtet (directional) sein, damit das Projektil korrekt ABGEFEUERT wird.

Beispiel: AmethystCluster, Barrel, Bed, Beehive, Bell, BigDripleaf, CalibratedSculkSensor, Campfire, Chest, ChiseledBookshelf, Cocoa, CommandBlock, Comparator, CoralWallFan, DecoratedPot, Dispenser, Door, Dripleaf, EnderChest, EndPortalFrame, Furnace, Gate, Grindstone, Hopper, Ladder, Lectern, LightningRod, Observer, PinkPetals, Piston, PistonHead, RedstoneWallTorch, Repeater, SmallDripleaf, Stairs, Switch, TechnicalPiston, TrapDoor, TripwireHook, Vault, WallHangingSign, WallSign, WallSkull
:::

### MINEINCUBE

* Info: Zerstört Blöcke in einem Radius in Form eines Quaders. Jeder von diesem Befehl zerstörte Block zählt als Block-Break-Event eines Spielers.
* Befehlseinstellungen
  * `{radius}`: Radius des Blockwürfels, den du zerstören möchtest **(DAS LIMIT IST 9)**
  * `{droploot}`: Ob der Block Loot fallen lässt oder nicht
  * `{createEvent}`: Ob das Plugin für jeden von MINEINCUBE zerstörten Block ein blockBreakEvent erzeugt (Standard: true)
  * `{offsetBreak}`: Ob der Blockbereich ab dem zerstörten Block oder vom "Zentrum" aus zu brechen beginnt, damit der Bereich wirklich den gewählten "Radius" hat. (Standard: false)
  * `[smelt]`: (Optional) (Standard = false) Verwendet die Logik des Befehls SMELT. Wenn der Block schmelzbar ist, lässt er stattdessen die geschmolzene Variante fallen. Andernfalls lässt er den zerstörten Block normal fallen.
  * `[runActivatorOnBlocks]`: (Optional) (Standard = false) Nur für ExecutableItems. Bei true führen die vom Befehl zerstörten Blöcke ebenfalls den Aktivator aus, der ihn gestartet hat, siehe [runActivatorOnBlocks](#runactivatoronblocks). Lasse `{createEvent}` auf true.
* Beispiel:

```
- MINEINCUBE 4 true false
- MINEINCUBE radius:3 droploot:true createEvent:true offsetBreak:false smelt:false
- MINEINCUBE radius:1 droploot:true createEvent:true runActivatorOnBlocks:true
```

### MINEINSPHERE

* Info: Zerstört Blöcke in einem Radius in Kugelform. Jeder von diesem Befehl zerstörte Block zählt als Block-Break-Event eines Spielers.
* Befehlseinstellungen
  * `{radius}`: Radius der Kugel
  * `{drop}`: Ob der Block Loot fallen lässt oder nicht
  * `{create blockBreakEvent}`: Ob das Plugin für jeden vom Befehl zerstörten Block ein blockBreakEvent erzeugt
  * `[smelt]`: (Optional) (Standard = false) Verwendet die Logik des Befehls SMELT. Wenn der Block schmelzbar ist, lässt er stattdessen die geschmolzene Variante fallen. Andernfalls lässt er den zerstörten Block normal fallen.
* Beispiel:

```
- MINEINSPHERE 4 true false
```

### MOB\_AROUND

* Info: Wählt Entities in einem bestimmten Radius aus und lässt sie Befehle ausführen
* Befehlseinstellungen
  * `{distance}`: Bis zu welchem Radius der Befehl Entities auswählt
  * `{displayMsgIfNoEntity}`: (true oder false) Benachrichtigt den Benutzer des Items, wenn es kein Mob als Ziel auswählen konnte.
    * **Auf false setzen, um die Nachricht auszublenden**
  * `{throughBlocks}`: Legt fest, ob Mobs hinter Blöcken betroffen sind oder nicht
  * `{safeDistance}`: Wenn die Entfernung zwischen dem Ziel und dem Auslöser kleiner oder gleich dem Wert von safeDistance ist, wird das Ziel nicht betroffen.
  * `{offsetYaw}`: Die Yaw-Richtung, in die dein Offset zeigen soll (unabhängig vom Yaw-Wert des Ursprungs)
  * `{offsetPitch}`: Die Pitch-Richtung, in die dein Offset zeigen soll (unabhängig vom Yaw-Wert des Ursprungs)
  * `{offsetDistance}`: Nachdem offsetYaw und offsetPitch berechnet wurden, verschiebt dieser Wert die Position/den Mittelpunkt des AROUND-Befehls von der xyz-Position des Ursprungs aus.
  * `{limit}`: Die Anzahl der Ziele, die betroffen sein können
  * `{sort}`: Nützlich für die Option limit.
    * NEAREST : Wählt die Entities aus, die dem Ursprung am nächsten sind.
    * RANDOM : Wählt zufällig eine beliebige Entity in der Reichweite des Befehls aus.
  * `{regionCheck}`: true/false. Bei true prüft der AROUND-Befehl, ob sich das Ziel entweder in der Wildnis oder im Claim des Auslösers befindet (Kontext des Plugins GriefPrevention) (wird bald aktualisiert, um auch mit anderen Claim-Plugins zu prüfen)
  * `{nonliving}`: true/false. Bei true werden auch andere Entities wie Pfeile und Rüstungsständer als Ziel ausgewählt. Fehler, die beim Ausführen von Entity-Befehlen mit aktiviertem Argument auftreten, werden aufgrund des ausufernden Umfangs höchstwahrscheinlich ignoriert.
  * Du kannst Entities auf eine BLACKLIST oder WHITELIST setzen, indem du eine dieser Angaben an beliebiger Stelle im Befehl hinzufügst:
    * BLACKLIST(ZOMBIE,ARMOR\_STAND)
    * WHITELIST(CHICKEN)
* Beispiel:

```
- MOB_AROUND 3 false BURN 10
- MOB_AROUND 5 execute at %around_target_uuid% run summon lightning_bolt
- MOB_AROUND 5 BLACKLIST(ZOMBIE,ARMORSTAND) DAMAGE 20
- MOB_AROUND 5 effect give %around_target_uuid% poison 10 10
```

Um Entity-NBT im Feld WHITELIST/BLACKLIST zu verwenden, musst du das Plugin NBT API installieren

<LinkPreview
  url="https://www.spigotmc.org/resources/nbt-api.7939/"
  title="NBTAPI Plugin"
/>

Es unterstützt NBT-Tags, du kannst also zum Beispiel etwas wie das hier hinzufügen: `ZOMBIE{IsBaby:1}`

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

* Info: Bewegt alle Entities über dem Block in Richtung des Blocks (zum besseren Verständnis: wie bei einem Förderband)
* Keine Befehlseinstellungen
* Beispiel:

```
- MOVE
```

:::info
**Dieser Befehl funktioniert nur bei gerichteten (directional) Blöcken.**
:::

### MOB\_NEAREST

* Info: Wählt den nächsten Mob vom Spieler/Ziel aus.
* Befehlseinstellungen
    * `{max accepted distance}`:  Maximale Entfernung, die die "Entity" haben darf.
    * `{command(s)}`: Der Befehl, der ausgeführt wird
* Beispiel:

Fügt dem nächsten Spieler Schaden zu

```
- MOB_NEAREST 10 DAMAGE 5
```

### NEAREST

* Info: Wählt den nächsten Spieler vom Spieler/Ziel aus.
* Befehlseinstellungen
    * `{max accepted distance}`: Maximale Entfernung, die das "Ziel" haben darf.
    * `{command}`: Der Befehl, der ausgeführt wird
* Beispiel:

Fügt dem nächsten Spieler Schaden zu

```
- NEAREST 8 DAMAGE 5
```

### OPENDOOR

* Öffnet oder schließt einen Block, der sich öffnen lässt.
* Keine Befehlseinstellungen
* Beispiel:

```
- OPENDOOR
```

### OPMESSAGE

* Info: Sendet eine Nachricht an online befindliche OP-Spieler und die Konsole
* Befehlseinstellung
  * `{text}`: Zu sendender Text
* Beispiel:

```
- OPMESSAGE This is my debug message
```

### PARTICLE

* Info: Lässt Partikel an der Position des Blocks entstehen
* Befehlseinstellungen
  * `{type}`: Der Partikeltyp.

<LinkPreview
  url="https://hub.spigotmc.org/javadocs/spigot/org/bukkit/Particle.html"
  title="Particles"
/>

* `{quantity}`: Die Anzahl der Partikel, die entstehen
* `{offset}`: Der Radius des Bereichs, in dem die Partikel an der Position des Blocks entstehen können
* `{speed}`: Bestimmt, wie schnell oder wie groß die Partikel sind
* Beispiel:

```
- PARTICLE COMPOSTER 10 0.1 0.5
```

### PLACELIQUID
* Info: Platziert eine Flüssigkeit an einer Position. Befindet sich an dieser Position ein Kessel, wird er gefüllt. Befindet sich dort ein Block, der Wasser aufnehmen kann, wird er wassergefüllt. Andernfalls passiert nichts
* Befehlseinstellungen
  * `{type}`: Art der Flüssigkeit (Standard: WATER). Auswahl: WATER/LAVA
* Beispiel:

```
- PLACELIQUID type:WATER
- PLACELIQUID type:LAVA
```

### PLANT\_IN\_SQUARE

* Info: Pflanzt in einem Quadrat um den ausgewählten Block.
* Befehlseinstellungen
  * `{radius}`: Radius des Quadrats
  * `{takeFromInv}`: Standard true, nimmt die Samen aus dem Spielerinventar, andernfalls werden die Samen erzeugt
  * `{acceptEI}`: Standard false, akzeptiert EI für die Samen
  * `{cropType}`: Standardmäßig werden alle Samen akzeptiert (es werden Samen entsprechend ihrer Reihenfolge im Inventar genommen)
    * FARMLAND - WHEAT, CARROTS, BEETROOTS, POTATOES, SWEET\_BERRY\_BUSH, MELON\_STEM, PUMPKIN\_STEM, TORCHFLOWER\_CROP
    * SOUL SAND - NETHER\_WART
    * JUNGLE WOOD/LOG - COCOA
  * `{isCube}`: Macht aus dem Pflanzbereich statt eines Quadrats einen Würfel. Nützlich zum flächigen Pflanzen von Kakao
* Beispiel:

```
- PLANT_IN_SQUARE 3
```

### REMOVEBLOCK

* Info: Entfernt den Block, ohne Drops, er wird nur entfernt
* Keine Befehlseinstellungen
* Beispiel:

```
- REMOVEBLOCK
```

### SELL\_CONTENT

* Info: Verkauft den gesamten Inhalt einer Truhe / eines Ofens / aller Blöcke, die ein Inventar haben.
* Befehlseinstellungen
  * `{price_boost}`: Float-Multiplikator für die verkauften Items. Ist der Wert hier zum Beispiel 2, bringen die verkauften Items den doppelten Verkaufspreis.
  * `{deleteUnsellable}`: Boolescher Wert, der festlegt, ob die unverkäuflichen Items gelöscht werden sollen
* Beispiel:

```
- SELL_CONTENT priceBoost:1.0 deleteUnsellable:false
```

:::info
Erfordert ShopGUIPlus (Priorität) & Vault & CMI-Preise
:::

### SETBLOCK

* Info: Ersetzt den Zielblock durch einen anderen Block
* Befehlseinstellung
  * `{material}`: Das zu setzende Material
* Beispiel:

```
- SETBLOCK STONE
```

### SETTEMPBLOCK

* Info: Ersetzt den Zielblock durch einen temporären Block.
* Befehlseinstellungen
  * `{material}`: Das zu setzende Material
  * `{time}`: Die Zeit in Ticks (20 Ticks = 1 Sek.)
* Beispiel:

```
- SETTEMPBLOCK STONE 100
```

:::warning
Blöcke mit zusätzlichen Daten (Inventar, Rotation usw.) werden nicht ersetzt
:::

### SET\_TEMP\_BLOCK\_POS

* Info: Ersetzt den anvisierten Block durch einen temporären Block
* Befehl: SET\_TEMP\_BLOCK\_POS x:\{x\} y:\{y\} z:\{z\} material:\{material\} time:\{\} bypassProtection:\{boolean\} whitelistCurrentBlock:\{list of materials\}
* Beispiel:

```
- SET_TEMP_BLOCK_POS x:0.0 y:0.0 z:0.0 material:STONE time:10 bypassProtection:true whitelistCurrentBlock:SAND,DIRT
```

:::warning
Blöcke mit zusätzlichen Daten (Inventar, Rotation usw.) werden nicht ersetzt
:::

### SETBLOCKPOS

* Info: Setzt Blöcke an einer bestimmten Position
* Befehlseinstellungen
  * `{x}`: Die Block-Position X
  * `{y}`: Die Block-Position Y
  * `{z}`: Die Block-Position Z
  * `{material}`: Der Blocktyp
  * `{bypassWG}`: Ob WorldGuard das Platzieren des Blocks beeinflusst oder nicht
* Beispiel:

```
- SETBLOCKPOS %block_x_int% %block_y_int% %block_z_int% STONE true
```

### SETEXECUTABLEBLOCK

* Info: Setblock-Befehl, aber für Executable Blocks
* Befehlseinstellungen
  * `{id}`: ID des Executable Block
  * `{x}`: X-Koordinaten
  * `{y}`: Y-Koordinaten
  * `{z}`: Z-Koordinaten
  * `{world}`: Die Welt, in der sich der Executable Block befinden soll
  * `{replace}`: Ob ein an dieser Position vorhandener Block ersetzt werden soll oder nicht
  * `{bypassProtection}`: (Standard false) Ob der Block auch dann ersetzt werden soll, wenn dort ein Geländeschutz eines Plugins besteht. 
  * `[ownerUUID]`: (Optional) (Standard = kein Besitzer) Die UUID des Spielers, der Besitzer des EB sein soll
* Beispiel:

```
- SETEXECUTABLEBLOCK BLOCKS_001_STONE %block_x_int% %block_y_int% %block_z_int% %block_world% true
```

### SILK\_SPAWNER

* Info: Sammelt den Spawner ein, der am Event beteiligt ist
* Keine Befehlseinstellungen
* Beispiel:

```
- SILK_SPAWNER
```

:::info
Der Befehl SILK\_SPAWNER ist nur mit den folgenden Plugins kompatibel:

* RoseStacker
* WildStacker

Und natürlich mit den Vanilla-Spawnern.
:::

### SMELT

* Info: Schmilzt den Zielblock und lässt das geschmolzene Item fallen, zum Beispiel iron\_ore -> iron\_ingot. Er unterstützt Glück (Fortune). Kann der Block nicht geschmolzen werden, passiert nichts. Der Loot des Blocks ändert sich nicht.
* Befehlseinstellung
  * `[generateEvent]`: (Optional) (Standard = true) Ob dabei ein Block-Break-Event erzeugt wird oder nicht
* Beispiel:

```
- SMELT 
- SMELT false
```

### STRIKELIGHTNING

* Info: Lässt einen Blitz ohne Schaden an dem Block einschlagen, der den Befehl ausführt
* Keine Befehlseinstellungen
* Beispiel:

```
- STRIKELIGHTNING
```

### VEIN\_BREAKER

* Info: Zerstört Blöcke in Adern mit einem einzigen Block-Break
* Befehlseinstellungen
  * `{maxVeinSize}`: (Standard = 10) Maximale Anzahl an Blöcken, die der Befehl zerstören kann
  * `[createBBEvent]`: (Optional) (Standard = true) Ob ein Block-Break-Event erzeugt wird oder nicht
  * `[smelt]`: (Optional) (Standard = false) Verwendet die Logik des Befehls SMELT. Wenn der Block schmelzbar ist, lässt er stattdessen die geschmolzene Variante fallen. Andernfalls lässt er den zerstörten Block normal fallen.
  * `[runActivatorOnBlocks]`: (Optional) (Standard = false) Nur für ExecutableItems. Bei true führen die Blöcke der Ader ebenfalls den Aktivator aus, der den Befehl gestartet hat, siehe [runActivatorOnBlocks](#runactivatoronblocks). Lasse `createBBEvent` auf true.
* Beispiel:

```
- VEIN_BREAKER 20
- VEIN_BREAKER maxVeinSize:10 createBBEvent:true smelt:false runActivatorOnBlocks:false
- VEIN_BREAKER maxVeinSize:16 runActivatorOnBlocks:true
```

:::info
`triggerEvent` ist keine Einstellung von VEIN\_BREAKER. Die alte Vorlage des In-Game-Editors schrieb `VEIN_BREAKER maxVeinSize:10 triggerEvent:true`: Der Teil `triggerEvent:true` hat keine Wirkung, du kannst ihn entfernen. Um festzulegen, ob der Befehl Block-Break-Events erzeugt, verwende `createBBEvent`.
:::

#### runActivatorOnBlocks

`runActivatorOnBlocks` ist eine Einstellung von VEIN\_BREAKER, [MINEINCUBE](#mineincube) und [FARMINCUBE](#farmincube). Sie wird nur von ExecutableItems ausgewertet.

* Ohne sie (Standard `false`) führen die vom Befehl zerstörten Blöcke den Aktivator, der den Befehl enthält, nicht aus: Das verhindert eine Endlosschleife von Block-Breaks. Die anderen Aktivatoren deiner Items (die ohne Break-Befehl) werden für diese Blöcke weiterhin ausgeführt.
* Mit `runActivatorOnBlocks:true` führt jeder vom Befehl zerstörte Block ebenfalls den Aktivator aus, der ihn gestartet hat, als hätte der Spieler ihn zerstört: Seine Bedingungen, `desactiveDrops` (keine Vanilla-Drops), seine anderen Befehle (zum Beispiel `DROPITEM`), sein `usageModification` und seine Variablenänderungen gelten für jeden Block. `cancelEvent: true` gilt ebenfalls: Diese Blöcke werden dann nicht zerstört.
* Der Break-Befehl wird für diese Blöcke nicht erneut ausgeführt, es gibt also keine Endlosschleife.
* Die Cooldowns, die Nutzungen pro Tag und die erforderlichen Features (`requiredItems`, `requiredExecutableItems`, `requiredMoney` ...) werden für diese Blöcke nicht geprüft: Sie werden einmal geprüft und abgezogen, und zwar für den Block, der den Aktivator ausgeführt hat. Sonst würde ein Cooldown die Ader nach dem ersten Block stoppen.
* Der Aktivator erhält diese Blöcke über ihre Block-Break-Events: Lasse `createBBEvent` (VEIN\_BREAKER) oder `{createEvent}` (MINEINCUBE) auf `true`, ihrem Standardwert. FARMINCUBE erzeugt die Events selbst mit `runActivatorOnBlocks:true`, es sei denn, sein Argument `{event}` ist `false`.
* Diese Events sind Block-Breaks, daher funktioniert es nur, wenn sich der Befehl in einem PLAYER\_BLOCK\_BREAK-Aktivator befindet.

Beispiel: Jeder Block der Ader lässt 1 Diamant statt seiner Vanilla-Drops fallen und kostet 1 Nutzung.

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
