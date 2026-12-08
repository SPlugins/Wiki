---
description: >-
  Befehle und Berechtigungen von ExecutableBlocks: Platzieren, Entfernen,
  Neuladen, WorldEdit-Befehle und Custom Trigger für platzierte Blöcke.
source_hash: 7d1dcd9970642cdc
translated_at: '2026-12-04T21:31:37.840Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
# ⌨️ Befehle & Berechtigungen

## Berechtigungen

**TIPP für Anfänger:**

:::info
Um die Berechtigungen für alle Items zu vergeben, empfehle ich dir, ein Berechtigungs-Plugin wie [**LuckPerms**](https://www.spigotmc.org/resources/luckperms.28140/) herunterzuladen. Sobald du ein Berechtigungs-Plugin hast, musst du nur die Berechtigung **`eb.block.*`** vergeben, bei LuckPerms lautet der Befehl **`/lp group default permission set eb.block.* true`**
:::

#### Block-Berechtigung

* Berechtigung: `eb.block.{id}`
* Negative Berechtigung: `-eb.block.{id}` 
* Beispiel: `eb.block.Test`
* Berechtigung für alle Items vergeben: `eb.block.*` 

#### Alle Berechtigungen von EB vergeben

* Berechtigung: `eb.*`

#### Alle Befehlsberechtigungen von EB vergeben

* Berechtigung: `eb.cmds`
* Ein einzelner Befehl: `eb.cmd.{command}`, mit dem Unterbefehl so, wie er eingegeben wird (zum Beispiel `eb.cmd.show-placed` oder `eb.cmd.delete`).

#### Berechtigung zum Umgehen des Cooldowns

* Berechtigung: `eb.nocd.{id}` `eb.nocd.*`
* Beschreibung: Vergib diese Custom-Berechtigung, um den Cooldown für deine VIP-Spieler zu deaktivieren
* (Teste unbedingt, ohne OP zu sein)

**Limit für EB**

* Berechtigung: `eb.limit.{amount}`
* Beschreibung: Legt den Maximalwert fest, wie viele EB(s) ein Spieler platzieren kann.

#### Ein bestimmtes EB begrenzen

* Berechtigung: `eb.block.ID.limit.{amount}`
* Beschreibung: Begrenzt die Anzahl einer bestimmten EB-ID, die ein Spieler platzieren kann

## Befehle

#### Einen neuen ExecutableBlock erstellen

* Befehl: **/eb create \{id\}**
* Tipp: 
  * Wenn du **das Item/den Block eines anderen Plugins kopieren** möchtest oder einen benutzerdefinierten Vanilla-Block (Banner, Custom-Block, ...), musst du mein anderes Plugin ExecutableItems installieren, **/ei create \{id\}** eingeben und anschließend dein ExecutableItem in ExecutableBlocks importieren.
* Berechtigung: `eb.cmd.create`

####

#### Das GUI der platzierten EB(s) öffnen

* Befehl: **/eb show-placed** \[sort:\{sort\}] \[filter:\{filter\}:\{value\}]
* Sortierungen: `EB_ID`, `LOCATION`, `OWNER_NAME`
* Filter: `EB_ID`, `WORLD`, `OWNER_NAME`, `FOLDER`
* Beispiel: `/eb show-placed sort:OWNER_NAME filter:WORLD:world`
* Berechtigung: `eb.cmd.show-placed`

#### Den Editor / das Menü öffnen

* Befehl: **/eb editor** oder **/eb show**
* Berechtigung: `eb.cmd.editor` oder `eb.cmd.show`

#### Den Editor öffnen, um ein bestimmtes EB zu bearbeiten

* Befehl: **/eb edit \{BlockID\}**
* Berechtigung: `eb.cmd.edit`

#### Das Plugin neu laden

* Befehl: **/eb reload**
* Berechtigung: `eb.cmd.reload`

#### Das Plugin neu laden (nur 1 Block)

* Befehl: **/eb reload \{block\_id\}**
* Berechtigung: `eb.cmd.reload`

**Einen Ordner neu laden**

* Befehl: **/eb reload folder\:Name\_Of\_My\_Folder**
* Berechtigung: `eb.cmd.reload`

#### Einen ExecutableBlock löschen

* Befehl: **/eb delete \{id\} confirm**
* Die platzierten Blöcke dieses EB werden ebenfalls entfernt. Ohne `confirm` fordert dich der Befehl nur zur Bestätigung auf.
* Berechtigung: `eb.cmd.delete`

#### Die Datei eines ExecutableBlock anzeigen

* Befehl: **/eb path \{id\}**
* Berechtigung: `eb.cmd.path`

#### Die Informationen des EB anzeigen, das du in der Hand hältst

* Befehl: **/eb inspect**
* Er zeigt die ID, die Usage, den Besitzer und die Variablen des Block-Items in deiner Haupthand an.
* Berechtigung: `eb.cmd.inspect`

#### Die Events auflisten, auf die ExecutableBlocks lauscht

* Befehl: **/eb checkevents**
* Die Liste wird an die Konsole gesendet: Das Plugin lauscht nur auf die Events, die deine Blöcke verwenden.
* Berechtigung: `eb.cmd.checkevents`

#### Die Standardblöcke von ExecutableBlock neu laden

* Befehl: **/eb default\_blocks**
* Berechtigung: `eb.cmd.default_blocks`

#### Alle Cooldowns und verzögerten Befehle von EB zurücksetzen

* Befehl: **/eb clear** **\[playerName]**
* Berechtigung: `eb.cmd.clear`

:::info
Der Befehl unterstützt auch Entitäten, verwende dafür einfach die UUID der Entität statt des Spielernamens
:::

#### Actionbar von EB aktivieren / deaktivieren

* Befehl: **/eb actionbar** **\{on or off\}**
* Berechtigung: `eb.cmd.actionbar`

#### Ein EB an einer bestimmten Position platzieren

* Befehl: **/eb place \{id\} \{x\} \{y\} \{z\} \{world\}** \[direction]
* Berechtigung: `eb.cmd.place`
* `[direction]`: (Optional) `NORTH`, `SOUTH`, `EAST`, `WEST`, `UP` oder `DOWN` (Groß- und Kleinschreibung egal, mit Tab-Vervollständigung). Der platzierte Block wird in diese Richtung gedreht.
  * Sie hat Vorrang vor den [Richtungsfunktionen](/executableblocks/configurations/block-configuration/block-features#directional-features) des Blocks (`blockFaceOnPlace` mit `forceBlockFaceOnPlace: true`).
  * Sie funktioniert bei Blöcken, die sich drehen lassen: Blöcke mit Ausrichtung (Öfen, Observer, Bienennester ...), drehbare Blöcke (Schilder, Köpfe, Banner: nicht `UP` / `DOWN`) und Blöcke mit einer Achse (Baumstämme, Säulen: `UP` / `DOWN` = vertikal). Eine Richtung, die der Block nicht akzeptiert, wird ignoriert.
  * Nur für ExecutableBlocks, die mit `BASIC_CREATION` oder `IMPORT_FROM_EXECUTABLE_ITEMS` erstellt wurden, auf Servern ab 1.13.
  * Ohne das Argument ändert sich nichts: Der Block wird wie bisher platziert.
* Beispiel: `/eb place my_furnace 100 64 -20 world EAST`

#### Ein EB an einer bestimmten Position entfernen

* Befehl: **/eb remove \{x\} \{y\} \{z\} \{world\}** \[replaceWithAir default true]
* Berechtigung: `eb.cmd.remove`

#### Alle platzierten EB entfernen

* Befehl: **/eb remove-all** \[replaceWithAir default true] \[world]
* Beide Argumente sind optional und können in beliebiger Reihenfolge stehen: `true` / `false` ist `replaceWithAir`, alles andere ist ein Weltname.
* Berechtigung: `eb.cmd.remove-all`

#### Eine Regionsauswahl mit einem EB füllen

* Voraussetzung: Dieser Befehl erfordert das Plugin [**WorldEdit**](https://dev.bukkit.org/projects/worldedit)
* Befehl: **/eb we-place \{id\}**
* Berechtigung: `eb.cmd.we-place`

#### Eine WorldGuard-Region mit einem EB füllen

* Voraussetzung: Dieser Befehl erfordert das Plugin WorldGuard
* Befehl: **/eb wg-fill-region \{world\} \{region\_name\} stone:70,MyEb:30**
* Berechtigung: `eb.cmd.wg-fill-region`

#### Blöcke einer Auswahl durch ein EB ersetzen

* Voraussetzung: Dieser Befehl erfordert das Plugin [**WorldEdit**](https://dev.bukkit.org/projects/worldedit)
* Befehl: **/eb we-replace \{material or id of the EB to replace\} \{id of the new EB\}**
* Berechtigung: `eb.cmd.we-replace`

#### Alle EB in einer Blockauswahl entfernen

* Voraussetzung: Dieser Befehl erfordert das Plugin [**WorldEdit**](https://dev.bukkit.org/projects/worldedit)
* Befehl: **/eb we-remove \{replaceTheEBByAir true or false\}**
* Berechtigung: `eb.cmd.we-remove`

#### EB-Variable ändern

* Befehl: /eb modification \{set/modification\} variable \{world\} \{x\} \{y\} \{z\} \{variableName\} \{value\} 

#### EB-Usage ändern

* /eb modification \{set/modification\} usage \{world\} \{x\} \{y\} \{z\} \{value\}

### Give- & Take-Befehle

#### Give-Befehl

* (Funktioniert auch für Offline-Spieler)
* Befehl: 
  * **/eb give \{playername\} \{id\}**\{Variables:\{var\_id\:val\},Usage\:val\}** **\{quantity\}** \[giveOfflinePlayer default true]
* Berechtigung: `eb.cmd.give`
* Beispiele:
  * Beispiele: 
    * **/eb give %player% Genesis\_Crystal\{Variables:\{vibraniun:10,proton:30\},Usage:10\} 3** 
    * **/eb give %player% SurgeBlade\{Variables:\{charge:%var\_charge%+1\},Usage:%usage%-1\} 1**
    * **/eb give %player% BoneBlade 1**

#### Take-Befehl

* Befehl: 
  * **/eb take \{playername\} \{id\} \{quantity\}**
* Berechtigung: `eb.cmd.take`

#### GiveAll-Befehl

* Befehl: 
  * **/eb giveall \{id\} \{quantity\}** **\[world]**
* Berechtigung: `eb.cmd.giveall`

#### Ein EB in einen bestimmten Slot eines Spielers geben 

* Befehl: 
  * **/eb giveslot \{playername\} \{id\}**\{Variables:\{var\_id\:val\},Usage\:val\}** **\{quantity\} \{slot\}**  **\[override true or false]**
  * Beispiele: 
    * **/eb giveslot Ssomar test\{Variables:\{x:"Hey",world:"Island"\},Usage:50\} 1 0**  
    * **/eb giveslot Special70 rum\{Usage:69420,Variables:\{tell\_me:"why",aint\_nothing:"BUT A HEARTBREAK"\\}\} 1 %slot%**
    * **/eb giveslot Ssomar xyz\{Variables:\{test:"Hello boss!"\},Usage:5\} 1 5**
  * _Standard-Usage: Die Usage, die in der Config deines EB steht_
  * _Override erlaubt es dem EB, diesen Slot zu belegen. Befand sich dort bereits ein Item, wird es in einen anderen Slot verschoben oder auf den Boden fallen gelassen._
* Berechtigung: `eb.cmd.giveslot`

**Jedes EB eines bestimmten Ordners an einen Spieler geben**

* Befehl:
  * **/eb givefolder \{playername\} \{folder\} \{quantity\}**

### Drop-Befehle

#### Ein EB an einer bestimmten Position droppen 

* Befehl: 
  * **/eb drop \{id\}** **\[quantity] \[world] \[x] \[y] \[z]**
  * _Standardmenge: 1_
  * _Standardposition: Die Position des Spielers, der diesen Befehl ausgeführt hat_
* Berechtigung: `eb.cmd.drop`

### Custom Trigger

Befehle:

* /eb run-custom-trigger trigger:\{activatorId\} // Er führt die Aktivatoren für alle platzierten EB aus, die einen Aktivator mit der angegebenen ID haben.
* /eb run-custom-trigger trigger:\{activatorId\} block:\{world,x,y,z\} // Er führt die Aktivatoren nur für das EB an der angegebenen Position aus, und nur wenn es einen Aktivator mit der angegebenen ID hat.
