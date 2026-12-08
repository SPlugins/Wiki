---
description: >-
  Elenco alfabetico dei comandi misti di SCore che funzionano sia sui giocatori
  sia sulle entità: AROUND, DAMAGE, TELEPORT, HITSCAN e altri.
source_hash: 85a12e51973cc62f
translated_at: '2026-12-04T21:34:32.813Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
# Comandi misti (giocatore ed entità)

:::info
Questi comandi personalizzati funzionano per il giocatore ma anche per le entità

Quindi in:
* playerCommands
* targetCommands
* entityCommands
* ownerCommands
* ...
:::

_In ordine alfabetico_

### ADD\_TEMPORARY\_ATTRIBUTE

* Info: aggiunge attributi temporanei a un giocatore/un'entità
* Impostazioni del comando:
    * `{attribute}` : [Elenco degli attributi](https://hub.spigotmc.org/javadocs/spigot/org/bukkit/attribute/Attribute.html#field-summary)
    * `{amount}` : valore double che avrà l'attributo temporaneo
    * `{operation}` : [Elenco delle operazioni](https://hub.spigotmc.org/javadocs/spigot/org/bukkit/attribute/AttributeModifier.Operation.html#enum-constant-summary)
    * `{time in ticks}` : tempo prima che l'attributo scada
* Esempio:
  * `ADD_TEMPORARY_ATTRIBUTE GRAVITY 2 ADD_NUMBER 5`
  * `ADD_TEMPORARY_ATTRIBUTE attribute:SCALE amount:1.2 operation:ADD_NUMBER timeinticks:120`

### ALL\_PLAYERS

* Info: ha come bersaglio tutti i giocatori.
* Impostazione del comando: 
  * `{command}`: il comando che verrà eseguito
* Esempio:

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - ALL_PLAYERS SEND_MESSAGE Hello %parseother_`{%around_target%}`_`{player_name}`%
  activator1: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of target
    targetCommands:
    - ALL_PLAYERS SEND_MESSAGE %target% has been hit by %player%
  activator2: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of entity
    entityCommands:
    - ALL_PLAYERS SEND_MESSAGE %entity% has been hit by %player%
```

Eseguire più comandi: dà un item casuale a tutti i giocatori, tutti i giocatori non avranno lo stesso.

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - ALL_PLAYERS RANDOM_RUN selectionCount:1 <+> ei give %around_target% candy1 1 <+> ei give %around_target% candy2 1 <+> ei give %around_target% candy3 1 <+> RANDOM_END
  activator1: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of target
    targetCommands:
    - ALL_PLAYERS RANDOM_RUN selectionCount:1 <+> ei give %around_target% candy1 1 <+> ei give %around_target% candy2 1 <+> ei give %around_target% candy3 1 <+> RANDOM_END
  activator2: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of entity
    entityCommands:
    - ALL_PLAYERS RANDOM_RUN selectionCount:1 <+> ei give %around_target% candy1 1 <+> ei give %around_target% candy2 1 <+> ei give %around_target% candy3 1 <+> RANDOM_END
```

### ALL\_MOBS

* Info: ha come bersaglio tutti i giocatori.
* Impostazione del comando: 
    * `{command(s)}`: il comando che verrà eseguito
* Esempio:

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - ALL_MOBS DAMAGE 5
    - ALL_MOBS BLACKLIST(ZOMBIE,ARMORSTAND) DAMAGE 20
    - ALL_MOBS WHITELIST(ZOMBIE) DAMAGE 20
  activator1: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of target
    targetCommands:
    - ALL_MOBS DAMAGE 5
    - ALL_MOBS BLACKLIST(ZOMBIE,ARMORSTAND) DAMAGE 20
    - ALL_MOBS WHITELIST(ZOMBIE) DAMAGE 20
  activator2: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of entity
    entityCommands:
    - ALL_MOBS DAMAGE 5
    - ALL_MOBS BLACKLIST(ZOMBIE,ARMORSTAND) DAMAGE 20
    - ALL_MOBS WHITELIST(ZOMBIE) DAMAGE 20

```

Eseguire più playerCommands:

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - ALL_MOBS DAMAGE 5 <+> effect give %around_target_uuid% strength 10 1
  activator1: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of target
    targetCommands:
    - ALL_MOBS DAMAGE 5 <+> effect give %around_target_uuid% strength 10 1
  activator2: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of entity
    entityCommands:
    - ALL_MOBS DAMAGE 5 <+> effect give %around_target_uuid% strength 10 1

```

:::info
Supporta blacklist e whitelist
:::

### AROUND

* Info: ha come bersaglio i giocatori in un raggio specifico e fa eseguire loro dei comandi
* Impostazioni del comando:
  * `{distance}`: fino a che distanza di raggio il comando selezionerà i giocatori (default 3)
  * `{displayMsgIfNoPlayer}`: (true o false) per notificare all'utente dell'item se è riuscito o meno a colpire dei giocatori (default true)
  * `{throughBlocks}`: influenzerà o meno i giocatori che si trovano dietro i blocchi (default true)
  * `{safeDistance}`: se la distanza tra il bersaglio e chi lancia il comando è inferiore o uguale al valore di safeDistance, il bersaglio non verrà influenzato. (default 0)
  * `{offsetYaw}`: la direzione yaw che vuoi per il tuo offset (indipendente dal valore di yaw dell'origine)
  * `{offsetPitch}`: la direzione pitch che vuoi per il tuo offset (indipendente dal valore di yaw dell'origine)
  * `{offsetDistance}`: dopo aver calcolato offsetYaw e offsetPitch, usando questo valore, sposterà la posizione/il punto centrale del comando AROUND rispetto alla posizione xyz dell'origine.
  * `{limit}`: il numero di bersagli che possono essere influenzati 
  * `{sort}`: utile per l'opzione limit. 
    * NEAREST : seleziona le entità più vicine all'origine.
    * RANDOM : seleziona casualmente una qualsiasi entità nel raggio del comando.
  * `{regionCheck}`: true/false. Se true, il comando AROUND controllerà se il bersaglio si trova nella wilderness o nel claim di chi lancia il comando (nel contesto del plugin GriefPrevention) (verrà aggiornato presto per essere controllato anche con altri plugin di claim)
  * `{commands}`: i comandi che verranno eseguiti per i giocatori bersaglio.

:::tip
Puoi aggiungere **più comandi** ! Usa il separatore `<+>`

Esempio: `SEND_MESSAGE &cYou will be damaged in 5 seconds <+> DELAY 5 <+> DAMAGE 5`
:::

:::info
**Placeholder:** i placeholder sono gli stessi dei [Player Placeholders](https://splugins.net/docs/tools-for-all-plugins-score/placeholders#player-placeholders) ma devi sostituire "player" con "around\_target"

Esempio: %around\_target%, %around\_target\_uuid%
:::

:::info
**Numero di bersagli:** `%around_target_count%` restituisce il numero di giocatori selezionati dal comando. È lo stesso per ogni bersaglio e conta i bersagli rimasti dopo `distance`, `safeDistance`, `throughBlocks` e `regionCheck` e `limit`. Le `CONDITIONS(...)` controllate su ogni bersaglio non vengono prese in considerazione. Accetta la scorciatoia `+N` / `-N`: `%around_target_count%-1`.

Esempio: `AROUND distance:10 displayMsgIfNoPlayer:false SEND_MESSAGE &eYou are one of the %around_target_count% players hit !`
:::

* Esempi:

Questo evoca un fulmine sui giocatori in un raggio di 20 blocchi

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - AROUND distance:20 displayMsgIfNoPlayer:false execute at %around_target% run summon lightning_bolt
```

Invia un messaggio ai giocatori tra 5 e 10 blocchi

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - AROUND distance:10 displayMsgIfNoPlayer:true throughBlocks:true safeDistance:5 SENDMESSAGE &eIt is a test !
```

:::warning
Puoi annidare AROUND con i comandi: AROUND, IF, NEAREST, ALL\_PLAYERS

Se lo fai, il separatore e i placeholder cambieranno in base al livello di annidamento.

separatore del comando base : `<+>`

primo comando annidato : `<+::step1>`

... : `<+::step2>`; , `<+::step3>`, ...

placeholder base : %around\_target%

primo comando annidato : %around\_target::step1%

... : %around\_target::step2%, %around\_target::step3%, ...
:::

Esempi:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - AROUND distance:5 displayMsgIfNoPlayer:false say &a(0)&e%around_target% <+> DELAY 3 <+> AROUND distance:5 displayMsgIfNoPlayer:false say &a(1)&e%around_target::step1% <+::step1> DELAY 3 <+::step1> AROUND distance:5 displayMsgIfNoPlayer:false say &a(2)&e%around_target::step2%
```

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - AROUND say &a(0)&e%around_target% <+> DELAY 3 <+> NEAREST 10 say &a(1)&e%around_target::step1%
```

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - AROUND distance:10 throughBlocks:false displayMsgIfNoPlayer:false say &a(0)&e%around_target% <+> DELAY 3 <+> AROUND distance:5 displayMsgIfNoPlayer:false say &a(1)&e%around_target::step1% and x &c%around_target_x::step1% <+::step1> IF %around_target_x::step1%>10 say &aThe target &e%around_target_x::step2% <+::step2> effect give %around_target::step2% slowness 20
```

:::info
Puoi aggiungere **condizioni** con placeholder personalizzati per regolare i giocatori bersaglio

Formato:  AROUND \<settings> CONDITIONS(\<conditions>) \<command>

     \<settings>  sono le impostazioni del comando

     \<conditions> sono le condizioni

Formato delle condizioni:  CONDITIONS(%::\<my\_placeholder\_name>::%\<comparator>\<value>)

      \<my\_placeholder\_name> è il nome del placeholder

      \<comparator> Il comparatore : "`<`", "`<=`", "`=`", "`>`", "`>=`"

      \<value> il valore

 Puoi aggiungere più condizioni usando il separatore "&&"
:::

* Esempi:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - 'AROUND distance:10 CONDITIONS(%::player_health::%>10&#x26;&#x26;%::player_name::%=2Ssomar) SEND_MESSAGE &#x26;eclick'
```

:::info
Tieni presente che la parte CONDITIONS() elabora i placeholder al suo interno con il giocatore selezionato dal comando AROUND. Quindi, quello che succede nei placeholder qui sopra è che controlla se la salute del bersaglio è maggiore di 10 e se il giocatore selezionato dal comando AROUND si chiama "2Ssomar"
:::

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - AROUND distance:10 displayMsgIfNoPlayer:false CONDITIONS(%::parseother_`{%player%}`_`{betterteams_name}`::%!=%::betterteams_name::%) effect give %around_target% weakness 10 10 true
```

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - 'AROUND distance:2 CONDITIONS(%::player_name::%!=%player%) DAMAGE 15'
```

:::info
I placeholder provenienti da plugin come ExecutableItems, ExecutableBlocks non verranno elaborati con il giocatore influenzato dal comando AROUND.

Ad esempio, con ExecutableBlocks, CONDITIONS(%var\_faction%=%::factionsuuid\_faction\_name::%) funziona controllando se il valore della variabile factions del blocco è uguale alla fazione del giocatore bersaglio\
Fonte del placeholder: [PlaceholderAPI](https://factions.support/placeholderapi/))
:::

### BACK\_DASH

* Info: lancia il giocatore/bersaglio nella direzione opposta a quella verso cui è rivolto **(NON PUOI ESSERE LANCIATO IN ARIA)**
* Impostazione del comando:
  * `{amount}`: il valore che indica quanto sarà forte il lancio
* Esempio:

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - BACK_DASH 5
  activator1: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of target
    targetCommands:
    - BACK_DASH 5
  activator2: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of entity
    entityCommands:
    - BACK_DASH 5
```

### BURN

* Info: fa bruciare il giocatore/bersaglio
* Impostazione del comando:
 * `{timeinsecs}`: durata dell'effetto di fuoco in secondi
* Esempio:

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - BURN 200
  activator1: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of target
    targetCommands:
    - BURN 200
  activator2: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of entity
    entityCommands:
    - BURN 200
```

### CONSOLE\_MESSAGE

* Info: invia un messaggio alla console
* Impostazione del comando:
  * `{text}`: testo da inviare alla console
* Esempio:

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - CONSOLE_MESSAGE This is a debug message sent to the %player%
  activator1: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of target
    targetCommands:
    - CONSOLE_MESSAGE This is a debug message sent to the %player% triggered by %target%
  activator2: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of entity
    entityCommands:
    - CONSOLE_MESSAGE This is a debug message sent to the %player% triggered by %entity%
```

### COPY\_EFFECTS

* Info: copia gli effetti del bersaglio
* Impostazione del comando:
  * `[limitDuration]`: (facoltativo) (default = nessun limite) significa che se il bersaglio ha ad esempio 3 minuti di effetto veleno e lo limiti a 5 secondi, riceverai solo un effetto veleno di 5 secondi
* Esempio:

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - COPY_EFFECTS 5 # Using this will copy the player's own effects
  activator1: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of target
    targetCommands:
    - COPY_EFFECTS 5 # Using this will copy the target effects into the player
  activator2: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of entity
    entityCommands:
    - COPY_EFFECTS 5 # Using this will copy the entity effects into the player 
```

### CUSTOMDASH1

* Info: ti lancia verso una posizione specifica
* Impostazioni del comando:
  * `{x}`: coordinata X
  * `{y}`: coordinata Y
  * `{z}`: coordinata Z
  * `{fallDamage}`: true o false. Indica se il giocatore subirà danni da caduta dopo essere stato lanciato.
* Esempio:

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - CUSTOMDASH1 %player_x% %player_y%+5 %player_z% true # This will dash up the player
  activator1: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of target
    targetCommands:
    - CUSTOMDASH1 %target_x% %target_y%+5 %target_z% true # This will dash up the target
  activator2: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of entity
    entityCommands:
    - CUSTOMDASH1 %entity_x% %entity_y% %entity_z% true # This will dash up the entity
```

Se hai attivatori collegati tra due tipi di bersagli, puoi fare così

* Esempio 1 | Istanza di giocatore - entità | Lancia il giocatore verso l'entità

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    option: # Activator instance of player and entity
    playerCommands:
    - CUSTOMDASH1 %entity_x% %entity_y% %entity_z% true
    entityCommands: []
```

* Esempio 2 | Istanza di giocatore - entità | Lancia l'entità verso il giocatore

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    option: # Activator instance of player and entity
    playerCommands: []
    entityCommands: 
    - CUSTOMDASH1 %player_x% %player_y% %player_z% true
```

* Esempio 3 | Istanza di giocatore - blocco | Lancia il giocatore verso il blocco

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    option: # Activator instance of player and block
    playerCommands: 
    - CUSTOMDASH1 %block_x% %block_y% %block_z% true
    blockCommands: []
```

Puoi aumentare la forza del comando eseguendolo più volte (ma non nello stesso tick, devono essere distanziati nel tempo, altrimenti non avrebbe senso dato che fai lanciare il giocatore dalla stessa posizione verso la posizione), esempi:

* Eseguendolo più volte manualmente

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - CUSTOMDASH1 %player_x% %player_y%+5 %player_z% true # This will dash up the player
    - DELAYTICK 1
    - CUSTOMDASH1 %player_x% %player_y%+5 %player_z% true # This will dash up the player
    - DELAYTICK 1
    - CUSTOMDASH1 %player_x% %player_y%+5 %player_z% true # This will dash up the player
```

* Usando il comando Utility LOOP START

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - 'LOOP START: 3'
    - CUSTOMDASH1 %player_x% %player_y%+5 %player_z% true # This will dash up the player
    - DELAYTICK 1
    - LOOP END
```

### CUSTOMDASH2

* Info: ti lancia lontano da una posizione specifica
* Impostazioni del comando:
  * `{x}`: coordinata X
  * `{y}`: coordinata Y
  * `{z}`: coordinata Z
  * `{strength}`: forza del dash
* Esempio:

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - CUSTOMDASH2 %player_x% %player_y%+5 %player_z% 5 # This will dash down the player with strength 5
  activator1: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of target
    targetCommands:
    - CUSTOMDASH2 %target_x% %target_y%+5 %target_z% 5 # This will dash down the target with strength 5
  activator2: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of entity
    entityCommands:
    - CUSTOMDASH2 %entity_x% %entity_y% %entity_z% 5 # This will dash down the entity with strength 5
```

Se hai attivatori collegati tra due tipi di bersagli, puoi fare così

* Esempio 1 | Istanza di giocatore - entità | Lancia il giocatore lontano dall'entità

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    option: # Activator instance of player and entity
    playerCommands:
    - CUSTOMDASH1 %entity_x% %entity_y% %entity_z% 5
    entityCommands: []
```

* Esempio 2 | Istanza di giocatore - entità | Lancia l'entità lontano dal giocatore

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    option: # Activator instance of player and entity
    playerCommands: []
    entityCommands: 
    - CUSTOMDASH1 %player_x% %player_y% %player_z% 5
```

* Esempio 3 | Istanza di giocatore - blocco | Lancia il giocatore lontano dal blocco

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    option: # Activator instance of player and block
    playerCommands: 
    - CUSTOMDASH1 %block_x% %block_y% %block_z% 5
    blockCommands: []
```

### CUSTOMDASH3

* Info: lancia il bersaglio seguendo una specifica funzione matematica
* Impostazioni del comando:
  * `{function}`: la funzione matematica da seguire. [Sito per il calcolo delle funzioni](https://www.geogebra.org/calculator)
  * `{max x value}`: valore x massimo della funzione
  * `{front z}`: se il dash è in avanti o all'indietro
* Esempio:

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - CUSTOMDASH3 cosx 10 true
  activator1: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of target
    targetCommands:
    - CUSTOMDASH3 cosx 10 true
  activator2: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of entity
    entityCommands:
    - CUSTOMDASH3 cosx 10 true
```

### DAMAGE

* Info: infligge al giocatore una quantità specifica di danni. (I danni inflitti con questo comando sono conteggiati come danni del giocatore)
  * Questo comando attiva gli attivatori relativi ai danni di ExecutableItems e ExecutableEvents
  *   Il tipo di danno di Spigot è ENTITY\_ATTACK se nell'attivatore è coinvolto un giocatore.

      Altrimenti, il tipo di danno di Spigot è CUSTOM
* Impostazioni del comando:
  * `{amount}`: quantità di danni in punti salute (non in cuori)
  * `ifStr:` (default false): true o false, amplificato dall'effetto Strength, Strength 1 -> + 1.5 danni, ....
  * `ifAttr:` (default false): true o false, amplificato con l'attributo di attacco: otterrà la somma di tutti i tuoi attributi ATTACK_DAMAGE esistenti che hanno l'operatore `MULTIPLY_SCALAR_1`, la moltiplicherà in base al tuo attuale danno d'attacco (incluso l'effetto Strength se abilitato)
  <br/>
  :::info
  Formula:  
  `total damage` = (`amount` * `strength effect`) * (`sum of all of your attack damage attributes with the operator (add_multiplied_total/MULTIPLY_SCALAR_1)`+1) 
  :::
  * `type:` il tipo di danno, esempio `type:MAGIC` -> [Elenco dei DamageType](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/damage/DamageType.html)
* Esempio:

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - DAMAGE 20 true true # Apply 20 of damage to the player
  activator1: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of target
    targetCommands:
    - DAMAGE 20 true true # Apply 20 of damage to the target
  activator2: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of entity
    entityCommands:
    - DAMAGE 20 true true # Apply 20 of damage to the entity 
```

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - DAMAGE 25% # Will apply 25% of the max health of the player as damage
  activator1: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of target
    targetCommands:
    - DAMAGE 25% # Will apply 25% of the max health of the target as damage
  activator2: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of entity
    entityCommands:
    - DAMAGE 25% # Will apply 25% of the max health of the entity as damage
```

:::info
Per applicare danni reali puoi usare:\
\- 1.20.5++ usa il comando /minecraft\:damage, ad esempio\
minecraft\:damage %target% 10 by %player%\
\
\- 1.20.5-- usa il comando REGAIN HEALTH, non è la soluzione migliore ma è un'alternativa.
:::

### DAMAGE\_NO\_KNOCKBACK

* Info: infligge al giocatore una quantità specifica di danni senza applicare knockback. (I danni inflitti con questo comando non sono conteggiati come danni del giocatore e sono più che altro un danno indiretto)
  * Questo comando attiva gli attivatori relativi ai danni di ExecutableItems e ExecutableEvents
  *   Il tipo di danno di Spigot è ENTITY\_ATTACK se nell'attivatore è coinvolto un giocatore.

      Altrimenti, il tipo di danno di Spigot è CUSTOM
* Impostazioni del comando:
  * `{amount}`: quantità di danni in punti salute (non in cuori)
  * `ifStr:` (default false): true o false, amplificato dall'effetto Strength, Strength 1 -> + 1.5 danni, ....
  * `ifAttr:` (default false): true o false, amplificato con l'attributo di attacco: con un giocatore con il 500% di danni bonus, il comando infliggerà 5 x "\<damage>".
* Esempio:

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - DAMAGE_NO_KNOCKBACK 20 true true # Apply 20 of damage to the player
  activator1: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of target
    targetCommands:
    - DAMAGE_NO_KNOCKBACK 20 true true # Apply 20 of damage to the target
  activator2: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of entity
    entityCommands:
    - DAMAGE_NO_KNOCKBACK 20 true true # Apply 20 of damage to the entity 
```

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - DAMAGE_NO_KNOCKBACK 25% # Will apply 25% of the max health of the player as damage
  activator1: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of target
    targetCommands:
    - DAMAGE_NO_KNOCKBACK 25% # Will apply 25% of the max health of the target as damage
  activator2: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of entity
    entityCommands:
    - DAMAGE_NO_KNOCKBACK 25% # Will apply 25% of the max health of the entity as damage
```

### DAMAGE\_BOOST

* Info: ti permette di darti un bonus di danni personalizzato
  * Questo comando potenzia anche i danni dei comandi personalizzati, ad es. (DAMAGE, DAMAGE\_NO\_KNOCKBACK)
  * Questo comando non potenzia i danni dei proiettili
* Impostazioni del comando:
  * `{modification in percentage example 100}`: quantità del bonus. Esempio qui sotto:
    * 50 = ti fa infliggere +50% di danni
    * -80 = ti fa infliggere -80% di danni
  * `{timeinticks}`: la durata del bonus di danni personalizzato
* Esempio: (il comando qui sotto ti dà +50% di danni inflitti per 10s)

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - DAMAGE_BOOST 50 200 # This will boost the damage of the player
  activator1: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of target
    targetCommands:
    - DAMAGE_BOOST 50 200 # This will boost the damage of the target
  activator2: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of entity
    entityCommands:
    - DAMAGE_BOOST 50 200 # This will boost the damage of the entity

```

Questo comando può essere usato più volte e il bonus si accumula: in questo esempio vedrai che da \[0-10] secondi il giocatore infliggerà il 50% di danni in più, poi da \[10-20] secondi infliggerà il 100% di danni in più e poi da \[20-30] secondi il 50% di danni in più, dato che in \[10-20] si sono sommati due comandi DAMAGE\_BOOST.

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - DAMAGE_BOOST 50 200 # This will boost the damage of the player by 50% for 200 ticks (10 seconds)
    - DELAY 10 # Delay of 10 seconds
    - DAMAGE_BOOST 50 200 # This will boost the damage of the player by 50% for 200 ticks (10 seconds)
```

### DAMAGE\_RESISTANCE

* Info: ti permette di darti una resistenza ai danni personalizzata, dandoti ingrandimenti personalizzati dei danni subiti
* Impostazioni del comando:
  * `{modification in percentage example 100}`: quantità dell'ingrandimento. Esempio qui sotto:
    * 50 = ti fa subire +50% di danni\
      -80 = ti fa subire -80% di danni
  * `{timeinticks}`: la durata della resistenza ai danni personalizzata
* Esempio: (il comando qui sotto ti dà +50% di danni subiti per 10s)

```yaml
- DAMAGE_RESISTANCE 50 200
```

### EQUIPMENT\_VISUAL\_REPLACE

* Info: sostituisce VISIVAMENTE (non c'è rischio di perdere item) uno slot dell'equipaggiamento con un certo materiale
  * Richiede [ProtocolLib](https://www.spigotmc.org/resources/protocollib.1997/).
  * L'effetto visivo viene mostrato ai giocatori che vedono il giocatore / l'entità (e al giocatore stesso). Un giocatore che si avvicina in seguito lo vede a sua volta.
  * Un'entità ha un solo effetto visivo per slot: un nuovo EQUIPMENT\_VISUAL\_REPLACE sullo stesso slot sostituisce il precedente, con la nuova durata. L'effetto visivo termina dopo `{timeinticks}`, con EQUIPMENT\_VISUAL\_CANCEL, oppure quando l'entità muore, scompare o il giocatore esce.
* Impostazioni del comando:
  * `{EquipmentSlot}`: lo slot
    * Opzioni:
      * -1
      * 40
      * 36
      * 37
      * 38
      * 39
  * `{material}`: l'id dell'item del materiale con cui vuoi sostituire o l'id EI
  * `{amount}`: la quantità dello stack 
  * `{timeinticks}`: per quanto tempo durerà il travestimento. (20 tick = 1 sec)
*   Esempio: 

```yaml
- EQUIPMENT_VISUAL_REPLACE 39 CARVED_PUMPKIN 1 100
```

```yaml
- EQUIPMENT_VISUAL_REPLACE 39 EI:test 1 100
```

### EQUIPMENT\_VISUAL\_CANCEL

* Info: annulla il comando EQUIPMENT\_VISUAL\_REPLACE
  * Funziona sui giocatori e sui mob: i giocatori che vedono l'entità riottengono il suo vero item in questo slot.
* Impostazione del comando:
  * `{EquipmentSlot}`: lo slot
    * Opzioni:
      * -1
      * 40
      * 36
      * 37
      * 38
      * 39
* Esempio:

```yaml
- EQUIPMENT_VISUAL_CANCEL 39
```

### FORCE\_DROP

* Alias: `FORCEDROP`, `DROPSPECIFICEI`
* Info: costringe il giocatore/l'entità a far cadere un item. Supporta due modalità:
  * **Modalità slot**: fa cadere l'item nello slot dell'inventario specificato
  * **Modalità EI ID**: fa cadere tutti gli item corrispondenti all'ID ExecutableItem indicato presenti nell'inventario (solo giocatore)
* Impostazioni del comando:
  * `slot:`: numero, -1 per la mano principale (default: -1). Vedi l'immagine di riferimento degli slot qui sotto.
  * `ei_id:`: l'ID dell'ExecutableItem da far cadere (ha la precedenza sulla modalità slot quando è indicato)

![](https://media.ssomar.com/m/docs-img-slots-info.png)

* Esempi:

```yaml
# Drop the item in main hand
- FORCE_DROP slot:-1

# Drop the item in slot 5
- FORCE_DROP slot:5

# Drop all items with the EI id "excalibursword" from the player's inventory
- FORCE_DROP ei_id:excalibursword
```

### FRONTDASH

* Info: lancia il giocatore/bersaglio nella direzione verso cui è rivolto
* Impostazioni del comando:
  * `{number}`: il valore che indica quanto sarà forte il lancio
  * `{custom_y}` : per impostare una spinta verticale (consiglio di impostare un valore piccolo come 0.5 - 1 se non vuoi un grande salto.)
  * `{falldamage}`: per abilitare o disabilitare i danni da caduta
* Esempio:

```yaml
- FRONTDASH 5 0.5 false
```

### GLACIAL\_FREEZE

* Info: applica il congelamento della neve di Minecraft 1.18
* Impostazione del comando:
 * `{time in ticks}`: durata del congelamento in tick. (20 tick = 1 sec)
* Esempio:

```yaml
- GLACIAL_FREEZE 160
```

### GLOWING

* Info: applica il bagliore al giocatore
* Impostazioni del comando:
  * `{time in ticks}`: durata del bagliore in tick
  * `{color}`: di che colore sarà il bagliore. [Riferimento dei colori](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/Color.html)
* Esempio:

```yaml
- GLOWING 100 BLUE
```

### HITSCAN\_ENTITIES

* Info: permette di eseguire un comando in una certa direzione sulle entità
* Impostazioni del comando:
  * `{range}`: quanto può essere lontana un'entità per essere colpita dal comando HITSCAN
  * `{radiusOfHitscan}`: quanto è LARGO il cilindro. È fondamentalmente la differenza tra sparare un proiettile e sparare una palla di cannone.
  * `{pitch}`: in che direzione sparare, relativamente al pitch del giocatore
  * `{yaw}`: la stessa cosa del pitch ma con lo yaw
  * `{leftRightShift}`:
    * -5 = l'hitscan PARTE da 5 blocchi a sinistra.
    * 0 = l'hitscan è centrato dove si trova il giocatore.
    * 5 = l'hitscan PARTE da 5 blocchi a destra del giocatore. 
  * `{yShift}`: come sinistra/destra, ma con un asse diverso. 
  * `{throughEntities}`: booleano: indica se l'HITSCAN può attraversare le entità oppure no.
  * `{throughBlocks}`: booleano: indica se l'HITSCAN può attraversare i blocchi oppure no.
  * `{limit}`: il numero di bersagli che possono essere influenzati
  * `{sort}`: utile per l'opzione limit.
    * NEAREST : seleziona le entità più vicine all'origine.
    * RANDOM : seleziona casualmente una qualsiasi entità nel raggio del comando.
  * `{regionCheck}`: true/false. Se true, il comando AROUND controllerà se il bersaglio si trova nella wilderness o nel claim di chi lancia il comando (nel contesto del plugin GriefPrevention) (verrà aggiornato presto per essere controllato anche con altri plugin di claim)
  * `{command(s)}`: come per i comandi AROUND, puoi scrivere `command1 <+> command2` ... e usare il placeholder %around\_target%
* Esempio:

```yaml
HITSCAN_ENTITIES range:5 radius:0 pitch:0 yaw:0 leftRightShift:0 yShift:0 throughBlocks:true throughEntities:true HEAL 10 <+> BACKDASH 5
```

:::info
I comandi dopo `HITSCAN_ENTITIES` (e dopo ogni `<+>`) vengono eseguiti su **ogni entità colpita**, come i comandi delle entità: `REGAIN_HEALTH 4` cura l'entità colpita, non chi lancia il comando. Per agire su chi lancia il comando, usa un comando vanilla con `%player%`, ad esempio `HITSCAN_ENTITIES range:8 DAMAGE 4 <+> effect give %player% instant_health 1 0 true`.
:::
* Immagine per capire:
![](https://media.ssomar.com/m/docs-img-hitscan-entities.png)

### HITSCAN\_PLAYERS

* Info: permette di eseguire un comando in una certa direzione sui giocatori
* Impostazioni del comando:
  * `{range}`: quanto può essere lontana un'entità per essere colpita dal comando HITSCAN
  * `{radiusOfHitscan}`: quanto è LARGO il cilindro. È fondamentalmente la differenza tra sparare un proiettile e sparare una palla di cannone.
  * `{pitch}`: in che direzione sparare, relativamente al pitch del giocatore
  * `{yaw}`: la stessa cosa del pitch ma con lo yaw
  * `{leftRightShift}`:
    * -5 = l'hitscan PARTE da 5 blocchi a sinistra.
    * 0 = l'hitscan è centrato dove si trova il giocatore.
    * 5 = l'hitscan PARTE da 5 blocchi a destra del giocatore.
  * `{yShift}`: come sinistra/destra, ma con un asse diverso.
  * `{throughEntities}`: booleano: indica se l'HITSCAN può attraversare le entità oppure no.
  * `{throughBlocks}`: booleano: indica se l'HITSCAN può attraversare i blocchi oppure no.
  * `{limit}`: il numero di bersagli che possono essere influenzati
  * `{sort}`: utile per l'opzione limit.
    * NEAREST : seleziona le entità più vicine all'origine.
    * RANDOM : seleziona casualmente una qualsiasi entità nel raggio del comando.
  * `{regionCheck}`: true/false. Se true, il comando AROUND controllerà se il bersaglio si trova nella wilderness o nel claim di chi lancia il comando (nel contesto del plugin GriefPrevention) (verrà aggiornato presto per essere controllato anche con altri plugin di claim)
  * `{command(s)}`: come per i comandi AROUND, puoi scrivere `command1 <+> command2` ... e usare il placeholder %around\_target%
* Esempio:

```yaml
- HITSCAN_PLAYERS range:5 radius:0 pitch:0 yaw:0 leftRightShift:0 yShift:0 throughBlocks:true throughEntities:true DAMAGE 5 <+> JUMP 5
```
* Immagine per capire:
  ![](https://media.ssomar.com/m/docs-img-hitscan-players.png)

### INVULNERABILITY

* Info: rende il giocatore invulnerabile per un certo periodo di tempo
* Impostazione del comando:
 * `{ticks}`: durata dell'invulnerabilità in tick. (20 tick = 1 sec)
  * Supporta valori negativi per ridurre il tempo di invulnerabilità, come quello successivo a un colpo subito.
* Esempio:

```yaml
- INVULNERABILITY 60
```

### JUMP

* Info: lancia il giocatore in aria
* Impostazione del comando:
  * `{number}`: quanto sarà forte il lancio
  * `{fall damage}`: (facoltativo) (default = false) seleziona se vuoi che il comando causi danni da caduta.
* Esempio:

```yaml
- JUMP 20
```

### LAUNCH\_ENTITY

* Info: lancia un'entità nella tua direzione
* Impostazioni del comando:
  * `{entityType}`: Mob ID dell'entità lanciata (TUTTO MAIUSCOLO) [Elenco degli EntityType](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/entity/EntityType.html)
  * `{speed}`: (numero, double) definisce la velocità dell'entità
  * `[angle rotation y]`: (solo per 1.14 e +) (facoltativo) (default = 0) (in gradi) definisce la direzione in cui verrà lanciata l'entità
* Esempio:

```yaml
- LAUNCH_ENTITY PIG 2
```

* Esempio per fare un tri-shoot:

```yaml
- LAUNCH_ENTITY PIG 2
- LAUNCH_ENTITY PIG 2 15
- LAUNCH_ENTITY PIG 2 -15
```

### MLIB\_DAMAGE

* Info: infligge danni al bersaglio, ma il tipo di danno proviene principalmente dal plugin MythicLib
* Impostazioni del comando:
  * `{number}`: danni inflitti ai bersagli (default: 10)
  * `{damage_type}`: tipo di danno inflitto (default: PHYSICAL)
    * Esempio: MAGIC, PHYSICAL, WEAPON, SKILL, PROJECTILE, UNARMED, ON\_HIT, MINION, DOT;
  * `{knockback}`: true/false, indica se respinge il bersaglio con knockback (default: false)
  * `{element}`: specifica che tipo di elemento è l'attacco (default: FIRE)
    * Riferimento: [Elenco degli elementi di MythicLib](https://gitlab.com/phoenix-dvpmt/mythiclib/-/blob/master/mythiclib-plugin/src/main/resources/default/elements.yml?ref_type=heads)
  * `{crit}`: true/false, indica se il `CRITICAL_STRIKE_POWER` dell'attaccante viene aggiunto o meno all'equazione dei danni (default: false)
    * Equazione: `number * (number * (total critical_strike_power/100))`
* Esempio:

```yaml
- MLIB_DAMAGE 10 PHYSICAL false FIRE true
```

### MOB\_AROUND

* Info: ha come bersaglio le entità in un raggio specifico e fa eseguire loro dei comandi
  * Entità disponibili -> [Elenco dei LivingEntity](https://hub.spigotmc.org/javadocs/spigot/org/bukkit/entity/LivingEntity.html)
* Impostazioni del comando:
  * `{distance}`: fino a che distanza di raggio il comando selezionerà le entità
  * `{displayMsgIfNoEntity}`: (true o false) per notificare all'utente dell'item se non è riuscito a colpire alcun mob.
    * **Imposta su false per nascondere il messaggio**
  * `{throughBlocks}`: influenzerà o meno i mob che si trovano dietro i blocchi
  * `{safeDistance}`: se la distanza tra il bersaglio e chi lancia il comando è inferiore o uguale al valore di safeDistance, il bersaglio non verrà influenzato.
  * `{offsetYaw}`: la direzione yaw che vuoi per il tuo offset (indipendente dal valore di yaw dell'origine)
  * `{offsetPitch}`: la direzione pitch che vuoi per il tuo offset (indipendente dal valore di yaw dell'origine)
  * `{offsetDistance}`: dopo aver calcolato offsetYaw e offsetPitch, usando questo valore, sposterà la posizione/il punto centrale del comando AROUND rispetto alla posizione xyz dell'origine.
  * `{limit}`: il numero di bersagli che possono essere influenzati
  * `{sort}`: utile per l'opzione limit.
    * NEAREST : seleziona le entità più vicine all'origine.
    * RANDOM : seleziona casualmente una qualsiasi entità nel raggio del comando.
  * `{regionCheck}`: true/false. Se true, il comando AROUND controllerà se il bersaglio si trova nella wilderness o nel claim di chi lancia il comando (nel contesto del plugin GriefPrevention) (verrà aggiornato presto per essere controllato anche con altri plugin di claim)
  * `{nonliving}`: true/false. Se true, avrà come bersaglio anche altre entità come Arrows e Armor Stands. Eventuali bug che si verificano eseguendo comandi per entità con questo argomento abilitato verranno molto probabilmente ignorati a causa dello scope creep.
  * Puoi aggiungere in BLACKLIST o in WHITELIST delle entità aggiungendo una di queste in qualsiasi punto del comando:
    * BLACKLIST(ZOMBIE,ARMOR\_STAND)
    * WHITELIST(CHICKEN)

:::tip
Puoi aggiungere **più comandi** ! Usa il separatore `<+>`

Esempio: `minecraft:effect give .. <+> DELAY 5 <+>  DAMAGE 5`
:::

:::info
**Placeholder:** i placeholder sono gli stessi degli [Entity Placeholders](https://splugins.net/docs/tools-for-all-plugins-score/placeholders#entity-placeholders) ma devi sostituire "player" con "around\_target"

Esempio: %around\_target%, %around\_target\_uuid%
:::

:::info
**Numero di bersagli:** `%around_target_count%` restituisce il numero di entità selezionate dal comando. È lo stesso per ogni bersaglio e conta i bersagli rimasti dopo `distance`, `safeDistance`, `throughBlocks`, `regionCheck` e dopo `WHITELIST(...)` / `BLACKLIST(...)` e `limit`. Le `CONDITIONS(...)` controllate su ogni bersaglio non vengono prese in considerazione. Accetta la scorciatoia `+N` / `-N`: `%around_target_count%-1`.

Esempio: `MOB_AROUND distance:8 WHITELIST(ZOMBIE) DAMAGE %around_target_count%`
:::

* Esempi:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - MOB_AROUND distance:3 displayMsgIfNoEntity:true throughBlocks:true safeDistance:0 [conditions] COMMAND1 <+> COMMAND2 <+> ...
    - MOB_AROUND distance:3 displayMsgIfNoEntity:false BURN 10
    - MOB_AROUND distance:5 execute at %around_target_uuid% run summon lightning_bolt
    - MOB_AROUND distance:5 BLACKLIST(ZOMBIE,ARMOR_STAND) DAMAGE 20
    - MOB_AROUND distance:5 displayMsgIfNoEntity:false effect give %around_target_uuid% poison 10 10
    - MOB_AROUND distance:10 WHITELIST(ZOMBIE`{CustomName:"*"}`) say HELLO
```

Per usare gli nbt delle entità nel campo WHITELIST/BLACKLIST, devi installare il plugin [NBT API](https://www.spigotmc.org/resources/nbt-api.7939/)

Supporta gli [NBT Tags](https://minecraft.fandom.com/wiki/Tutorials/Command_NBT_tags#Entities), quindi puoi aggiungere ad esempio qualcosa come: `ZOMBIE{IsBaby:1}` 

Esempi:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    option: # Here goes an activator that is at least instance of player
    playerCommands:
    - MOB_AROUND distance:7 BLACKLIST(ZOMBIE`{CustomName:"Test Test"}`,ZOMBIE`{CustomName:"Miyamoto"}`) false BURN 3
    - MOB_AROUND distance:5 WHITELIST(ZOMBIE`{IsBaby:1}`) DAMAGE 20
    - MOB_AROUND distance:9 WHITELIST(WOLF`{Owner:"%player%"}`) HEAL 5
    - MOB_AROUND distance:9 WHITELIST(WOLF`{Owner:%player_uuid%}`) HEAL 5
```

:::warning
Puoi annidare MOB\_AROUND con i comandi: MOB\_AROUND, IF, MOB\_NEAREST, ALL\_MOBS

Se lo fai, il separatore e i placeholder cambieranno in base al livello di annidamento.\

separatore del comando base : `<+>`

primo comando annidato : `<+::step1>`

... : `<+::step2>` , `<+::step3>`, ...

\
placeholder base : %around\_target%

primo comando annidato : %around\_target::step1%

... : %around\_target::step2%, %around\_target::step3%, ...
:::

### MOB\_NEAREST

* Info: ha come bersaglio il mob più vicino al giocatore/bersaglio.
* Impostazioni del comando:
    * `{max accepted distance}`:  distanza massima accettata a cui può trovarsi l'"entità".
    * `{command(s)}`: i comandi che verranno eseguiti

:::tip
Puoi aggiungere **più comandi** ! Usa il separatore `<+>`

Esempio: `minecraft:effect give .. <+> DELAY 5 <+> DAMAGE 5`
:::

:::info
**Placeholder:** i placeholder sono gli stessi degli [Entity Placeholders](/tools-for-all-plugins-score/placeholders#entity-placeholders) ma devi sostituire "player" con "around\_target"

Esempio: %around\_target%, %around\_target\_uuid%
:::

* Esempio:

Infligge danni al giocatore più vicino

```yaml
- MOB_NEAREST 10 DAMAGE 5
```

:::warning
Puoi annidare MOB\_NEAREST con i comandi: MOB\_AROUND, IF, MOB\_NEAREST, ALL\_MOBS

Se lo fai, il separatore e i placeholder cambieranno in base al livello di annidamento.\

separatore del comando base : `<+>`

primo comando annidato : `<+::step1>`

... : `<+::step2>` , `<+::step3>`, ...

\
placeholder base : %around\_target%

primo comando annidato : %around\_target::step1%

... : %around\_target::step2%, %around\_target::step3%, ...
:::

### NEAREST

* Info: ha come bersaglio il giocatore più vicino al giocatore/bersaglio.
* Impostazioni del comando:
    * `{max accepted distance}`: distanza massima accettata a cui può trovarsi il "bersaglio".
    * `{command}`: il comando che verrà eseguito

:::tip
Puoi aggiungere **più comandi** ! Usa il separatore `<+>`

Esempio: `SEND_MESSAGE &cYou will be damaged in 5 seconds <+> DELAY 5 <+> DAMAGE 5`
:::

:::info
**Placeholder:** i placeholder sono gli stessi dei [Player Placeholders](/tools-for-all-plugins-score/placeholders#player-placeholders) ma devi sostituire "player" con "around\_target"

Esempio: %around\_target%, %around\_target\_uuid%
:::

* Esempio:

Infligge danni al giocatore più vicino

```yaml
- NEAREST 8 DAMAGE 5
```

:::warning
Puoi annidare NEAREST con i comandi: AROUND, IF, NEAREST, ALL\_PLAYERS

Se lo fai, il separatore e i placeholder cambieranno in base al livello di annidamento.\

separatore del comando base : `<+>`

primo comando annidato : `<+::step1>`

... : `<+::step2>` , `<+::step3>`, ...

\
placeholder base : %around\_target%

primo comando annidato : %around\_target::step1%

... : %around\_target::step2%, %around\_target::step3%, ...
:::

### OPMESSAGE

* Info: invia un messaggio ai giocatori OP online e alla console
* Impostazione del comando:
  * `{text}`: testo da inviare
* Esempio:

```yaml
- OPMESSAGE This is my debug message
```

### PARTICLE

* Info: genera particelle nella posizione del giocatore/bersaglio. [Elenco delle particelle](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/Particle.html)

* Impostazioni del comando:
  * `{type}`: il tipo di particella (TUTTO MAIUSCOLO)
  * `{quantity}`: la quantità di particelle che verranno generate
  * `{offset}`: il raggio dell'area in cui le particelle possono comparire nella posizione del giocatore/bersaglio
  * `{speed}`: quanto veloci o quanto grandi saranno le particelle
* Esempio:

```yaml
- PARTICLE FIREWORKS_SPARK 10 0.1 0.5
```

### REGAIN\_HEALTH

* Info: ti dà una quantità specifica di HP
* Impostazione del comando:
  * `{amount}`: la quantità di HP che vuoi ottenere
   * Supporta valori negativi nel caso in cui tu voglia infliggere "danni reali". 
* Esempio:

```yaml
- REGAIN_HEALTH 10
- REGAIN_HEALTH -5
```

### REMOVE\_BURN

* Info: ti spegne se stai bruciando
* Nessuna impostazione del comando
* Esempio:

```yaml
- REMOVE_BURN
```

### REMOVE\_GLOW

* Info: rimuove l'effetto bagliore di un colore specifico dal giocatore | bersaglio.
* Impostazione del comando:
 * `[color]`: (facoltativo) (default = WHITE) il colore da rimuovere. [Riferimento dei colori](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/ChatColor.html)
* Esempio:

```yaml
- REMOVE_GLOW BLACK
```

### SET\_GLOW

* Info: aggiunge l'effetto bagliore con un colore specifico al giocatore | bersaglio.
* Impostazione del comando:
 * `[color]`: (facoltativo) (default = WHITE) il colore da rimuovere. [Riferimento dei colori](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/ChatColor.html)
* Esempio:

```yaml
- SET_GLOW BLACK
```

:::info
Compatibile con il plugin TAB usando -> %score\_cmd-glow%
:::

### SET\_HEALTH

* Info: imposta la tua salute a una quantità specifica
* Impostazione del comando:
  * `{amount}`: la quantità di salute a cui vuoi impostarla
* Esempio:

```yaml
SET_HEALTH 10
```

### SET\_PITCH

* Info: costringe il giocatore a guardare in una certa posizione di pitch (-90/90 gradi, direzione su e giù)
* Impostazioni del comando:
  * `{pitch_number}`: il numero che vuoi inserire. Funzionano anche i placeholder
  * `{keepVelocity}`: permette di mantenere la velocità del giocatore
* Esempio:

```yaml
- SET_PITCH 0 false
- SET_PITCH %target_pitch% false
```

### SET\_YAW

* Info: costringe il giocatore a guardare in una certa posizione di yaw (360 gradi, direzione sinistra e destra)
* Impostazioni del comando:
  * `{yaw_number}`: il numero che vuoi inserire. Funzionano anche i placeholder
  * `{keepVelocity}`: permette di mantenere la velocità del giocatore
* Esempio:

```yaml
- SET_YAW 10 false
```

### SPIN

* Info: fa ruotare il bersaglio
* Impostazioni del comando:
  * `{duration ticks}`: la durata della rotazione
  * `{velocity}`: la velocità della rotazione
* Esempio:

```yaml
- SPIN 20 1
```

:::info
D: come si bloccano bersagli/giocatori/mob?

R: esegui ad esempio **`SPIN {duration} 0`**
:::

### STEAL

* Info: ruba un item dall'inventario del bersaglio
* Impostazioni del comando:
  * `{slot}`: -1 per la mano principale. Controlla il riferimento degli slot qui sotto.
  * `[remove item]`: (facoltativo) (default = true)
* Esempio:

```yaml
- STEAL 10
```

![](https://media.ssomar.com/m/docs-img-slots-info.png)

### STRIKELIGHTNING

* Info: fa cadere un fulmine senza danni su chi esegue il comando
* Nessuna impostazione del comando 
* Esempio:

```yaml
- STRIKELIGHTNING
```

:::info
Non è la stessa cosa del comando smite di Essentials. Se vuoi colpire i tuoi bersagli con smite, mettilo nei target commands o negli entity commands insieme agli attivatori adatti, come `PLAYER_CLICK_ON_PLAYER` ad esempio.
:::

### STUN ENABLE/DISABLE

* Info: abilita o disabilita lo stun per il giocatore (ti fa stendere a terra e ti impedisce di muovere la visuale)
* Comandi:
  * STUN\_ENABLE
  * STUN\_DISABLE
* Esempio:

```yaml
- STUN_ENABLE
- DELAY 5
- STUN_DISABLE
```

### TELEPORT

* Info: teletrasporta il giocatore/l'entità alla posizione
* Impostazioni del comando:
  * `{world}`: il mondo della posizione in cui teletrasportare
  * `{x}`: la coordinata x della posizione in cui teletrasportare.
  * `{y}`: la coordinata y della posizione in cui teletrasportare.
  * `{z}`: la coordinata z della posizione in cui teletrasportare.
  * `[pitch]`: (facoltativo) (default = mantiene il pitch del giocatore) pitch della posizione di teletrasporto
  * `[yaw]`: (facoltativo) (default = mantiene lo yaw del giocatore) yaw della posizione di teletrasporto
  * `[keepVelocity]`: (facoltativo) (default = true) permette di non fermare la velocità del giocatore.
* Esempio:

```yaml
- TELEPORT ApocalypseWorld 70 70 70
```

### TELEPORT\_ON\_CURSOR

* Info: ti teletrasporta sul tuo cursore
* Impostazioni del comando:
  * `{range}`: fino a dove vuoi teletrasportarti
  * `{acceptAir}`: per poterti teletrasportare anche in aria, devi impostarlo su true
* Esempio:

```yaml
- TELEPORT_ON_CURSOR 8 true
```

### TRANSFER\_ITEM

* Info: trasferisce un item nell'inventario
* Impostazioni del comando:
  * `{slot of launcher}`: slot dell'item che verrà spostato
  * `{slot of receiver}`: slot in cui l'item verrà collocato
  ![](https://media.ssomar.com/m/docs-img-slots-info.png)
* Esempio:

```yaml
- TRANSFER_ITEM 38 40
```

### UNSAFE\_TELEPORT\_ON\_CURSOR

* Info: ti teletrasporta sul tuo cursore senza considerare che potresti finire in posti impossibili
* Impostazione del comando:
  * `[maxRange]`: (facoltativo) (default = 200) fino a dove vuoi teletrasportarti
* Esempio:

```yaml
UNSAFE_TELEPORT_ON_CURSOR 20
```

### WORLD\_TELEPORT

* Info: teletrasporta in un mondo nella stessa posizione
* Impostazione del comando:
 * `{world}`: il nome del mondo in cui vuoi teletrasportare il giocatore/bersaglio.
* Esempio:

```yaml
- WORLD_TELEPORT spawn_end
```

## Comandi di animazione

* BREAK\_BOOTS\_ANIMATION
* BREAK\_CHESTPLATE\_ANIMATION
* BREAK\_HELMET\_ANIMATION
* BREAK\_LEGGINGS\_ANIMATION
* BREAK\_MAIN\_HAND\_ANIMATION
* BREAK\_OFF\_HAND\_ANIMATION
* HURT\_ANIMATION
* SWING\_MAIN\_HAND
* SWING\_OFF\_HAND
* TELEPORT\_ENDER\_ANIMATION
* TOTEM\_ANIMATION
