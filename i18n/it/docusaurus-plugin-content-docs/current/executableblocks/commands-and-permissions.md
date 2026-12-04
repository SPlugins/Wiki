---
description: >-
  Elenco di tutti i comandi e i permessi di ExecutableBlocks: creare,
  posizionare, rimuovere, ricaricare e dare EB, con la sintassi di ogni comando.
source_hash: 7d1dcd9970642cdc
translated_at: '2026-12-04T21:35:02.644Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
# ⌨️ Comandi e permessi

## Permessi

**SUGGERIMENTO per i principianti:**

:::info
Per dare i permessi di tutti gli item, ti consiglio di scaricare un plugin per i permessi come [**Luckperms**](https://www.spigotmc.org/resources/luckperms.28140/). Una volta installato, ti basta dare il permesso **`eb.block.*`**; per Luckperm il comando è  **`/lp group default permission set eb.block.* true`**
:::

#### Permesso del blocco

* Permesso: `eb.block.{id}`
* Permesso negativo: `-eb.block.{id}` 
* Esempio: `eb.block.Test`
* Dare il permesso per tutti gli item: `eb.block.*` 

#### Dare tutti i permessi di EB

* Permesso: `eb.*`

#### Dare i permessi di tutti i comandi di EB

* Permesso: `eb.cmds`
* Un solo comando: `eb.cmd.{command}`, con il sotto-comando così come viene digitato (per esempio `eb.cmd.show-placed` o `eb.cmd.delete`).

#### Permesso per ignorare il cooldown

* Permesso: `eb.nocd.{id}` `eb.nocd.*`
* Descrizione: dai questo permesso personalizzato per disattivare il cooldown ai tuoi giocatori vip
* (Assicurati di testare senza essere op)

**Limite di EB**

* Permesso: `eb.limit.{amount}`
* Descrizione: imposta il valore massimo di EB che un giocatore può piazzare.

#### Limitare un EB specifico

* Permesso: `eb.block.ID.limit.{amount}`
* Descrizione: limita la quantità di EB con un ID specifico che un giocatore può piazzare

## Comandi

#### Creare un nuovo ExecutableBlock

* Comando: **/eb create \{id\}**
* Suggerimento: 
  * Se vuoi **copiare l'item/blocco di un altro plugin**, o un blocco vanilla personalizzato (Banner, blocco personalizzato, ...), devi installare il mio altro plugin, ExecutableItems, digitare **/ei create \{id\}** e poi importare il tuo ExecutableItem in ExecutableBlocks.
* Permesso: `eb.cmd.create`

####

#### Aprire la GUI degli EB piazzati

* Comando: **/eb show-placed** \[sort:\{sort\}] \[filter:\{filter\}:\{value\}]
* Ordinamenti: `EB_ID`, `LOCATION`, `OWNER_NAME`
* Filtri: `EB_ID`, `WORLD`, `OWNER_NAME`, `FOLDER`
* Esempio: `/eb show-placed sort:OWNER_NAME filter:WORLD:world`
* Permesso: `eb.cmd.show-placed`

#### Aprire l'editor / il menu

* Comando: **/eb editor** o **/eb show**
* Permesso: `eb.cmd.editor` o `eb.cmd.show`

#### Aprire l'editor per modificare un EB specifico

* Comando: **/eb edit \{BlockID\}**
* Permesso: `eb.cmd.edit`

#### Ricaricare il plugin

* Comando: **/eb reload**
* Permesso: `eb.cmd.reload`

#### Ricaricare il plugin (solo 1 blocco)

* Comando: **/eb reload \{block\_id\}**
* Permesso: `eb.cmd.reload`

**Ricaricare una cartella**

* Comando: **/eb reload folder\:Name\_Of\_My\_Folder**
* Permesso: `eb.cmd.reload`

#### Eliminare un ExecutableBlock

* Comando: **/eb delete \{id\} confirm**
* Vengono rimossi anche i blocchi piazzati di questo EB. Senza `confirm` il comando ti chiede soltanto di confermare.
* Permesso: `eb.cmd.delete`

#### Mostrare il file di un ExecutableBlock

* Comando: **/eb path \{id\}**
* Permesso: `eb.cmd.path`

#### Mostrare le informazioni dell'EB che tieni in mano

* Comando: **/eb inspect**
* Mostra l'id, l'utilizzo, il proprietario e le variabili dell'item blocco nella tua mano principale.
* Permesso: `eb.cmd.inspect`

#### Elencare gli eventi che ExecutableBlocks ascolta

* Comando: **/eb checkevents**
* L'elenco viene inviato alla console: il plugin ascolta solo gli eventi usati dai tuoi blocchi.
* Permesso: `eb.cmd.checkevents`

#### Ricaricare i blocchi predefiniti di ExecutableBlock

* Comando: **/eb default\_blocks**
* Permesso: `eb.cmd.default_blocks`

#### Cancellare tutti i cooldown e i comandi ritardati di EB

* Comando: **/eb clear** **\[playerName]**
* Permesso: `eb.cmd.clear`

:::info
Supporta anche le entità: basta usare l'UUID dell'entità al posto del nome del giocatore
:::

#### Attivare / disattivare l'actionbar di EB

* Comando: **/eb actionbar** **\{on or off\}**
* Permesso: `eb.cmd.actionbar`

#### Piazzare un EB in una posizione specifica

* Comando: **/eb place \{id\} \{x\} \{y\} \{z\} \{world\}** \[direction]
* Permesso: `eb.cmd.place`
* `[direction]`: (facoltativo) `NORTH`, `SOUTH`, `EAST`, `WEST`, `UP` o `DOWN` (maiuscole o minuscole, con completamento con Tab). Il blocco piazzato viene orientato in questa direzione.
  * Ha la precedenza sulle [funzionalità direzionali](/executableblocks/configurations/block-configuration/block-features#directional-features) del blocco (`blockFaceOnPlace` con `forceBlockFaceOnPlace: true`).
  * Funziona sui blocchi che possono essere ruotati: blocchi direzionali (fornaci, osservatori, nidi d'ape...), blocchi ruotabili (cartelli, teste, stendardi: non `UP` / `DOWN`) e blocchi con un asse (tronchi, pilastri: `UP` / `DOWN` = verticale). Una direzione che il blocco non accetta viene ignorata.
  * Solo per gli ExecutableBlocks creati con `BASIC_CREATION` o `IMPORT_FROM_EXECUTABLE_ITEMS`, sui server 1.13+.
  * Senza l'argomento non cambia nulla: il blocco viene piazzato come prima.
* Esempio: `/eb place my_furnace 100 64 -20 world EAST`

#### Rimuovere un EB in una posizione specifica

* Comando: **/eb remove \{x\} \{y\} \{z\} \{world\}** \[replaceWithAir default true]
* Permesso: `eb.cmd.remove`

#### Rimuovere tutti gli EB piazzati

* Comando: **/eb remove-all** \[replaceWithAir default true] \[world]
* Entrambi gli argomenti sono facoltativi, in qualsiasi ordine: `true` / `false` è `replaceWithAir`, qualsiasi altro valore è il nome di un mondo.
* Permesso: `eb.cmd.remove-all`

#### Riempire una selezione di una regione con un EB

* Requisito: questo comando richiede il plugin [**worldEdit**](https://dev.bukkit.org/projects/worldedit)
* Comando: **/eb we-place \{id\}**
* Permesso: `eb.cmd.we-place`

#### Riempire una regione WorldGuard con un EB

* Requisito: questo comando richiede il plugin WorldGuard
* Comando: **/eb wg-fill-region \{world\} \{region\_name\} stone:70,MyEb:30**
* Permesso: `eb.cmd.wg-fill-region`

#### Sostituire i blocchi di una selezione con un EB

* Requisito: questo comando richiede il plugin [**worldEdit**](https://dev.bukkit.org/projects/worldedit)
* Comando: **/eb we-replace \{material or id of the EB to replace\} \{id of the new EB\}**
* Permesso: `eb.cmd.we-replace`

#### Rimuovere tutti gli EB presenti in una selezione di blocchi

* Requisito: questo comando richiede il plugin [**worldEdit**](https://dev.bukkit.org/projects/worldedit)
* Comando: **/eb we-remove \{replaceTheEBByAir true or false\}**
* Permesso: `eb.cmd.we-remove`

#### Modifica di una variabile di EB

* Comando: /eb modification \{set/modification\} variable \{world\} \{x\} \{y\} \{z\} \{variableName\} \{value\} 

#### Modifica dell'utilizzo di EB

* /eb modification \{set/modification\} usage \{world\} \{x\} \{y\} \{z\} \{value\}

### Comandi give e take

#### Comando give

* (Funziona anche per i giocatori offline)
* Comando: 
  * **/eb give \{playername\} \{id\}**\{Variables:\{var\_id\:val\},Usage\:val\}** **\{quantity\}** \[giveOfflinePlayer default true]
* Permesso: `eb.cmd.give`
* Esempi:
  * Esempi: 
    * **/eb give %player% Genesis\_Crystal\{Variables:\{vibraniun:10,proton:30\},Usage:10\} 3** 
    * **/eb give %player% SurgeBlade\{Variables:\{charge:%var\_charge%+1\},Usage:%usage%-1\} 1**
    * **/eb give %player% BoneBlade 1**

#### Comando take

* Comando: 
  * **/eb take \{playername\} \{id\} \{quantity\}**
* Permesso: `eb.cmd.take`

#### Comando giveall

* Comando: 
  * **/eb giveall \{id\} \{quantity\}** **\[world]**
* Permesso: `eb.cmd.giveall`

#### Dare un EB in uno slot specifico di un giocatore 

* Comando: 
  * **/eb giveslot \{playername\} \{id\}**\{Variables:\{var\_id\:val\},Usage\:val\}** **\{quantity\} \{slot\}**  **\[override true or false]**
  * Esempi: 
    * **/eb giveslot Ssomar test\{Variables:\{x:"Hey",world:"Island"\},Usage:50\} 1 0**  
    * **/eb giveslot Special70 rum\{Usage:69420,Variables:\{tell\_me:"why",aint\_nothing:"BUT A HEARTBREAK"\\}\} 1 %slot%**
    * **/eb giveslot Ssomar xyz\{Variables:\{test:"Hello boss!"\},Usage:5\} 1 5**
  * _Utilizzo predefinito: l'utilizzo presente nella config del tuo EB_
  * _Override permette all'EB di occupare quello slot e, se lì c'era un item, questo viene spostato in un altro slot o lasciato cadere a terra._
* Permesso: `eb.cmd.giveslot`

**Dare a un giocatore tutti gli EB di una cartella specifica**

* Comando:
  * **/eb givefolder \{playername\} \{folder\} \{quantity\}**

### Comandi drop

#### Lasciare cadere un EB in una posizione / località specifica 

* Comando: 
  * **/eb drop \{id\}** **\[quantity] \[world] \[x] \[y] \[z]**
  * _Quantità predefinita: 1_
  * _Posizione predefinita: la posizione del giocatore che ha eseguito questo comando_
* Permesso: `eb.cmd.drop`

### Custom trigger

Comandi:

* /eb run-custom-trigger trigger:\{activatorId\} // Eseguirà l'attivatore o gli attivatori per tutti gli EB piazzati che hanno un attivatore con l'ID specificato.
* /eb run-custom-trigger trigger:\{activatorId\} block:\{world,x,y,z\} // Eseguirà l'attivatore o gli attivatori solo per l'EB piazzato nella posizione specificata e solo se ha un attivatore con l'ID specificato.
