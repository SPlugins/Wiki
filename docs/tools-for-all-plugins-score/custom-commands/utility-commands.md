# Utility Commands

The utility commands can be places in all type of commands, so in entity , player, block commands ...

### CUSTOM_TRIGGER
* Info: Allows ease of use in using EI, EB and EE custom trigger activators. Executed `CUSTOM_TRIGGER` activators can still use `%all_args%`, `%arg0%`, `%arg1%` and so on.
* Command settings:
  * `{trigger}`: Name of the target activator ID(s). Required to work.
    * Ex: `trigger:activator0`, `trigger:war,famine`
  * `{plugin}`: Target plugin for triggering `CUSTOM_TRIGGER` activators. Required to work.
    * `EI`: ExecutableItems
    * `EB`: ExecutableBlocks
    * `EE`: ExecutableEvents
  * `{player}`: Target player for EI `CUSTOM_TRIGGER` activator.
    * If provided a name, it has to be valid or else nothing will happen.
    * If the `player` argument isn't used, it will try to use the player who executed `CUSTOM_TRIGGER` as reference. If executed in an EB, it will use the block's owner as reference.
    * If `<all>` is used, it will attempt to run the `CUSTOM_TRIGGER` activator in the target slots of all online players.
  * `{slot}`: Target slot for EI `CUSTOM_TRIGGER` activator. 
    * If provided a slot, it will use that slot to attempt to trigger an ExecutableItem's `CUSTOM_TRIGGER` activator.
    * If `<all>` is used, it will check every slot used in the detailed slots of CUSTOM_TRIGGER activators.
    * If no slot is provided:
      * If the custom command is executed by an ExecutableItem's activator, it will return its current slot.
      * Otherwise, it will attempt to get the player's currently selected slot.
  * `{block}`: Target block for EB `CUSTOM_TRIGGER` activator.
    * Format: `world,x,y,z`
    * If no value is provided, it uses the block the command runs on in block commands. 
      Otherwise it uses the activator's block: the EB itself, or the block an EI or EE activator interacted with.
    * If `<all>` is used, it will target every placed EB in loaded chunks that has a CUSTOM_TRIGGER activator.
  * `{event}`: Target EE Event by ID. Required for `EE`.
    * If `<all>` is used, it will target all enabled event files. Will not disregard the values in the `trigger` arg.
* Example:

```yml
# Assuming the ExecutableItem has 2 activators; One with PLAYER_ALL_CLICK and CUSTOM_TRIGGER
# with the id of "activator1" and has detailed slots at -1, Running this on the PLAYER_ALL_CLICK
# activator will run the CUSTOM_TRIGGER activator in it too. 
- CUSTOM_TRIGGER plugin:EI trigger:activator1

# Other examples
- CUSTOM_TRIGGER plugin:EI trigger:lawn_mower player:HumbarkMoccasins slot:-1
- CUSTOM_TRIGGER plugin:EI trigger:lawn_mower player:HumbarkMoccasins slot:36
- CUSTOM_TRIGGER plugin:EI trigger:lawn_mower player:<all> slot:<all>
```

```yml
# Assuming the ExecutableItem runs this custom command in it's activator's block
# command list against an EB's CUSTOM_TRIGGER activator
- CUSTOM_TRIGGER plugin:EB trigger:activator0

# Other examples
- CUSTOM_TRIGGER plugin:EB trigger:activator1 block:world,12,42,-156
- CUSTOM_TRIGGER plugin:EB trigger:activator1 block:<all>
```

```yml
# Assuming the ExecutableItem has PLAYER_LEFT_CLICK and the server has an enabled event file
# named "test" and has a CUSTOM_TRIGGER activator with the id activator0
- CUSTOM_TRIGGER plugin:EE event:test trigger:activator0

# Other examples
- CUSTOM_TRIGGER plugin:EE event:<all> trigger:venus_flytrap
```

### DELAY

* Info: Delays a command line for seconds
  * The delay must be its own line (or start a `+++` part). A `DELAY` or `DELAYTICK` written inside the text of another command (for example a command that stores commands to run later) belongs to that command and is not applied to the line.
* Command settings:
  * `{amount}`: To how long you want commands to be delayed (In seconds)
* Example:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    playerCommands: # It can be other commands than playerCommands 
    #There will be a delay of 10 seconds between the command1 and the command2.
    - command1
    - DELAY 10
    - command2
```

### DELAY\_TICK

* Info: Delays a command line for game ticks (20 ticks = 1 second)
* Command settings:
  * `{amount}`: To how long you want commands to be delayed (In ticks)
* Example:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    playerCommands: # It can be other commands than playerCommands
    - command1
    - DELAY_TICK 5 # (0.25 seconds)
    - command2
```

:::info Delayed commands and server restarts
The commands that wait for a `DELAY` or a `DELAY_TICK` are saved when the server stops and resume after the restart. The time left keeps running while the server is off: a delay that ended meanwhile runs right after the start. Block commands (an ExecutableBlock put back after a delay, for example) and player commands with `[<OFFLINE>]` start without waiting for anyone; the other player commands wait for their player to join, like when the player is offline.
:::

## **IF**

The custom utility command IF works in player, entity, block and item commands (`playerCommands`, `targetCommands`, `entityCommands`, `blockCommands`, `itemCommands`).
There is no ELSE, and keep in mind that the conditions and commands must be set on the same line.

* The commands after the condition are of the same type as the line: in `blockCommands`, `IF ... SETBLOCK STONE` runs the block command `SETBLOCK` on the same block.
* In block and item commands, the condition can use the placeholders of the player of the activator (`%player%`, `%player_health%`...) when there is one, and the [block placeholders](/tools-for-all-plugins-score/placeholders#block-placeholders) in block commands.
* In entity commands, the condition can also use the placeholders of the player of the activator.

* Info: Executes commands if condition is met
* Command settings:
  * `{condition_without_spaces}`: The condition for the IF to decide whether it runs or not.
    * Symbols: `=`, `!=`, `>=`, `<=`, `>`, `<`
    * It supports () for priority , && for AND and || for OR
  * `{command(s)}`: The commands that will be executed (use `<+>` as separator for multiple commands)
* Example:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    playerCommands: # It can be other commands than playerCommands
    - IF %player_health%>20 say cool
```

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    playerCommands: # It can be other commands than playerCommands
    - IF %entity%=PIG say I'm a pig <+> SETBABY <+> say I'm now a baby pig
```

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    playerCommands: # It can be other commands than playerCommands
    - IF 1=1||2=3 BACKDASH 1 # 1=1 OR 2=3 -> YES because 1=1
    - IF 1=1&&2=2||2=3 BACKDASH 1 # 1=1 and 2=2 or 2=3 -> YES because 1=1 and 2=2
    - IF (1=1&&2=2)||(2=3||3=2) BACKDASH 1 # (1=1 and 2=2) or (2=3 or 3=2) -> YES because 1=1 and 2=2
```

```yaml
activators:
  activator0:
    blockCommands:
    - IF %block%=DIAMOND_BLOCK SETBLOCK GOLD_BLOCK
    itemCommands:
    - IF %player_health%>=20 SET_ITEM_NAME name:&6Enchanted sword
```

## **WHILE**

* Info: Repeats indefinitely as long as the condition is met. It is also running in async
* Command settings:
  * `{condition_without_spaces}`: The condition for the while loop to decide whether it continues or stops
  * `{delay_in_ticks}`: The delay before the next repetition
    * Delay supports decimals value but they are casted to the next integer (20.1 -> 20)
  * `{command(s)}`: The commands that will be executed in repeat (use `<+>` as separator for multiple commands)
* Example:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    playerCommands: # It can be other commands than playerCommands
    - WHILE %player_health%>10 20 SEND_MESSAGE &eHello &6While <+> minecraft:effect give %player% speed 1 1
```

:::info
It runs async + Condition support double placeholders, example %player\_x%>%player\_z%
:::

:::info
The command will be stopped if the player is offline
:::

## LOOP

* LOOP\_START
  * Info: First part of the command
  * Command settings:
    * `{number}`: Number of times a command gets repeated. Placeholders are supported
* LOOP\_END
  * Info: Last part of the command
  * No settings required
* Example: (This is what you will see on config)

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    playerCommands: # It can be other commands than playerCommands
    - 'RANDOM_RUN selectionCount:1'
    - 'LOOP_START loopCount:5' # (50%)
    - SEND_MESSAGE &cYOU GOT AN APPLE! +++ minecraft:give %player% apple 1
    - LOOP_END
    - 'LOOP_START loopCount:3' # (30%)
    - SEND_MESSAGE &7YOU GOT IRON! +++ minecraft:give %player% iron_ingot 1
    - LOOP_END
    - 'LOOP_START loopCount:2' # (20%)
    - SEND_MESSAGE &aYOU GOT DIAMOND! +++ minecraft:give %player% diamond 1
    - LOOP_END
    - RANDOM_END
```

This is what the ExecutableItems plugin sees when it runs

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    playerCommands: # It can be other commands than playerCommands
    - 'RANDOM_RUN selectionCount:1'
    - SEND_MESSAGE &cYOU GOT AN APPLE! +++ minecraft:give %player% apple 1
    - SEND_MESSAGE &cYOU GOT AN APPLE! +++ minecraft:give %player% apple 1
    - SEND_MESSAGE &cYOU GOT AN APPLE! +++ minecraft:give %player% apple 1
    - SEND_MESSAGE &cYOU GOT AN APPLE! +++ minecraft:give %player% apple 1
    - SEND_MESSAGE &cYOU GOT AN APPLE! +++ minecraft:give %player% apple 1
    - SEND_MESSAGE &7YOU GOT IRON! +++ minecraft:give %player% iron_ingot 1
    - SEND_MESSAGE &7YOU GOT IRON! +++ minecraft:give %player% iron_ingot 1
    - SEND_MESSAGE &7YOU GOT IRON! +++ minecraft:give %player% iron_ingot 1
    - SEND_MESSAGE &aYOU GOT DIAMOND! +++ minecraft:give %player% diamond 1
    - SEND_MESSAGE &aYOU GOT DIAMOND! +++ minecraft:give %player% diamond 1
    - RANDOM_END
```

Explanation:

When the plugin runs the commands, it duplicates the commands inside the loop commands to reduce the number of command lines in your config to make your config cleaner and since RANDOM\_RUN gives each command equal rates, the estimated rate will be:

* 50% chance to get an apple
* 30% chance to get iron
* 20% chance to get diamond

:::info
It supports placeholders
:::

## FOR - END\_FOR

* Command that allows you to target multiple elements inside a list

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    playerCommands: # It can be other commands than playerCommands
    - FOR [Special70, Ssomar, Vayk] > for1
    - effect give %for1% speed 60 2
    - END_FOR for1
```

:::info
What exactly happened here is that the FOR command will run 3 times because inside the bracket symbols, there are 3 values which are `Special70`, `Ssomar` and `Vayk`.

The `for1` word will be used as an "identifier" for that FOR command so we can use the placeholder for it. 

So when the effect command runs for the first time, %for1% will return "\
Special70" then "Ssomar" for the second and "Vayk" for the third time.

Don't overthink about the `>` symbol.
:::

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    playerCommands: # It can be other commands than playerCommands
    - FOR [Special70, Ssomar, Vayk] > for2
    - FOR [5,4,3,2,1] > for3
    - SEND_MESSAGE >> &e%for2% &a%for3%
    - END_FOR for3
    - END_FOR for2
```

:::info
What exactly happened here is that the FOR loops got stacked so the first FOR command will run the commands in it which is another FOR command that will run 5 times.

If you're gonna focus on the SEND\_MESSAGE command, the reason it ran 15 times because the first FOR command executed what's inside it by 3 while the second FOR command executed the SEND\_MESSAGE command 5 times which totals 15 times.
:::

:::info
**It works with score variable list placeholders**
:::

:::hint
You can also use the FOR command to store values from placeholders that are prone to changes like this and to make block variables:
```yaml
    playerCommands:
    - FOR [%player_x%] > for1
    - say %for1%
    - ENDFOR for1
```
:::

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    playerCommands: # It can be other commands than playerCommands
    - FOR %score_variables_myList% > for4
    - minecraft:effect give %for4% speed 60 2
    - END_FOR for4
```

## Run commands randomly ?

<iframe width="560" height="315" src="https://www.youtube.com/embed/jXTDlqoE8dc" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>

### RANDOM\_RUN / RANDOM\_END

* Info: A command mainly used for RNG.
* RANDOM\_RUN
  * Info: The first part of the command
  * Command: RANDOM\_RUN selectionCount:\{amount\}
    * selectionCount: The amount of commands that will be randomly selected inside of the command line. Placeholders are supported
* RANDOM\_END
  * Info: The other part of the command
  * Command: RANDOM\_END

:::tip
**To be able to run multiple commands in one command line inside the RANDOM part use `+++`**
:::

* Example:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    playerCommands: # It can be other commands than playerCommands
    - 'RANDOM_RUN selectionCount:1'
    - minecraft:give %player% coal 1
    - minecraft:give %player% iron_ingot 1
    - minecraft:give %player% gold_ingot 1
    - RANDOM_END
```

This means that you have a 1/3 chance of getting coal, iron or gold

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    playerCommands: # It can be other commands than playerCommands
    - 'RANDOM_RUN selectionCount:2'
    - minecraft:give %player% diamond 1 +++ SEND_MESSAGE &aYou receive &b1 Diamond
    - minecraft:give %player% emerald 1 +++ SEND_MESSAGE &aYou receive &21 Emerald
    - minecraft:give %player% diamond_block 1 +++ SEND_MESSAGE &aYou receive &b1 Diamond block
    - RANDOM_END
```

This means that from the 3 give commands, 2 of the randomly chosen command lines will run.

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    playerCommands: # It can be other commands than playerCommands
    - 'RANDOM_RUN selectionCount:1'
    - NOTHING*9
    - minecraft:give %player% diamond_block 1
    - RANDOM_END
```

This means that there's a 10% chance to give you a diamond block.

:::info
NOTHING is just a command to adjust y percentage and if you want a case where the RNG will do nothing.
:::

:::info
It supports placeholders
:::

### NOTHING*

* Info: Mainly used for RANDOM\_RUN commands as a "dummy" command for RNG adjustments
* Command settings:
  * `{amount}`: Number of dummy commands to generate
* Example of usage:

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    playerCommands: # It can be other commands than playerCommands
    - 'RANDOM_RUN selectionCount:1'
    - NOTHING*99
    - minecraft:give %player% diamond 1
    - RANDOM_END
```

This command line means that there is a 1/100 chance it will give you a diamond

### More Examples:

1. I want to make it so 99% chance it will give me dirt and 1% chance to give me diamond BUT I don't want to write 99 lines of the give dirt command.

* So here is how to do it.

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    playerCommands: # It can be other commands than playerCommands
    - 'LOOP_START loopCount:99' 
    - minecraft:give %player% dirt 1
    - LOOP_END
```

* The 99 represents that any commands inside the loop command will be duplicated 99 times. You will only see the give command and the loop command but the plugin sees 99 give commands.
* Here is what the plugin sees

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    playerCommands: # It can be other commands than playerCommands
    - minecraft:give %player% dirt 1
    - minecraft:give %player% dirt 1
    - minecraft:give %player% dirt 1
    - minecraft:give %player% dirt 1
    - minecraft:give %player% dirt 1
    - minecraft:give %player% dirt 1
    - minecraft:give %player% dirt 1
    - minecraft:give %player% dirt 1
    - minecraft:give %player% dirt 1
    - minecraft:give %player% dirt 1
```

(You get the idea.)

* So let's go back to our main objective. 99% chance to get dirt, 1% chance to get diamond. The RANDOM\_RUN command evenly gives the same RNG rates to all the commands inside the RANDOM\_RUN command.

:::warning
The (5%) percentage stuff is not part of the command. It's written here in the wiki for you to acknowledge the chances for that command to be selected from the list of commands
:::

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    playerCommands: # It can be other commands than playerCommands
    - 'RANDOM_RUN selectionCount:1'
    - minecraft:give %player% dirt #(1/2 = 50%)
    - minecraft:give %player% diamond #(1/2 = 50%)
    - RANDOM_END
```

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    playerCommands: # It can be other commands than playerCommands
    - 'RANDOM_RUN selectionCount:1'
    - minecraft:give %player% dirt #(1/3 = 33%)
    - minecraft:give %player% diamond #(1/3 = 33%)
    - minecraft:give %player% diamond #(1/3 = 33%)
    - RANDOM_END
```

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    playerCommands: # It can be other commands than playerCommands
    - 'RANDOM_RUN selectionCount:1'
    - minecraft:give %player% dirt #(1/4 = 25%)
    - minecraft:give %player% dirt #(1/4 = 25%)
    - minecraft:give %player% diamond #(1/4 = 25%)
    - NOTHING*1 #(1/4 = 25%)
    - RANDOM_END
```

* After seeing these RANDOM\_RUN examples, we will acknowledge that it would work like this.

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    playerCommands: # It can be other commands than playerCommands
    - 'RANDOM_RUN selectionCount:1'
    - 'LOOP_START loopCount:99' 
    - minecraft:give %player% dirt 1  #(99/100 = 99%)
    - LOOP_END
    - minecraft:give %player% diamond 1 #(1/100 = 1%)
    - RANDOM_END
```

* The total of the supposed lines is 100 so it's going to be (100 command lines / 100% = 1%) rate per command.

:::info
It supports placeholders
:::

