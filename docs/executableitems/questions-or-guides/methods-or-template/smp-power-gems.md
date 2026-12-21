---
description: >-
  Make SMP power gems with ExecutableItems: a gem in the offhand gives a passive
  effect and a right-click ability with a cooldown, levels up with item
  variables, is given at first join and kept on death.
keywords:
  - smp gems plugin
  - power gems plugin
  - relic smp plugin
  - gem abilities minecraft plugin
---

import CustomTag from '@site/src/components/CustomTag';

# How to make SMP power gems with ExecutableItems (offhand gems, abilities, tiers)

Premium features are labeled with the tag: <CustomTag type="premium" />

## What is an SMP gem system

On many SMP servers, each player carries a **gem** (or a relic) in the **offhand**. While it is held there, the gem gives:

* a **passive effect**, always active (Strength, Speed, Haste...);
* an **active ability**, used with a click, with a **cooldown** (a shockwave, a dash, a heal...).

Gems often have **tiers**: the gem gets stronger when the player kills other players or when an admin upgrades it. The gem is usually given to every new player, it cannot be dropped and it is kept on death.

All of this can be done with ExecutableItems: the gem is an ExecutableItem, the passive and the ability are [activators](/executableitems/configurations/activator-configuration/list-of-the-activators), and the tier is a variable stored in the item itself.

## Make a gem step by step

We will make a **Strength Gem**:

* Passive: Strength while it is in the offhand.
* Ability: right-click to damage and throw the mobs and players around you, 60 seconds of cooldown.
* Tiers 0 to 2: the passive gets one level of Strength per tier.

1. Create the item: `/ei create strength_gem`, then save.
2. Open `plugins/ExecutableItems/items/strength_gem.yml` and replace its content with the config below.
3. Run `/ei reload`, then `/ei give <player> strength_gem 1` and put the gem in your offhand.

```yaml
name: '&c&lStrength Gem'
material: RED_DYE
glow: true
lore:
  - '&7Hold it in your &foffhand&7.'
  - ''
  - '&cPassive: &fStrength (level grows with the tier)'
  - '&cRight-click: &fshockwave around you &7(60s cooldown)'
  - ''
  - '&7Tier: &e%var_tier_int% &7/ &e2'
usage: -1 # The gem is never used up by its activators

# --- The tier, stored inside the item (see "The tiers of the gem" below)
variables:
  tier:
    variableName: tier
    type: NUMBER
    default: 0.0

activators:
  # --- PASSIVE: runs every 3 seconds while the gem is in the offhand
  passive:
    name: '&cStrength passive'
    option: LOOP # Premium activator
    delay: 3 # Every 3 seconds
    delayInTick: false # The delay is in seconds, not in ticks
    detailedSlots:
      - 40 # 40 = offhand: the loop only works when the gem is in the offhand
    silenceOutput: true # No "Applied effect..." line in the console
    playerCommands:
      # 5 seconds of Strength, renewed every 3 seconds: no gap between two runs.
      # The amplifier is the tier: tier 0 = Strength I, tier 1 = Strength II, tier 2 = Strength III
      - minecraft:effect give %player% minecraft:strength 5 %var_tier_int% true

  # --- ACTIVE ABILITY: right-click while the gem is in the offhand
  ability:
    name: '&cShockwave'
    option: PLAYER_RIGHT_CLICK
    typeTarget: NO_TYPE_TARGET # Works on the air and on blocks
    detailedSlots:
      - 40 # Only when the gem is in the offhand
    silenceOutput: true
    cooldownFeatures:
      cooldown: 60
      isCooldownInTicks: false # The cooldown is in seconds
      displayCooldownMessage: true
      cooldownMsg: '&cShockwave &7recharging &8(&f%time_S%s&8)'
      cancelEventIfInCooldown: false
      pauseWhenOffline: true # Leaving the server does not skip the cooldown
      enableVisualCooldown: false
    playerCommands:
      - SEND_MESSAGE &c&lShockwave!
      - execute at %player% run playsound minecraft:entity.generic.explode player @a ~ ~ ~ 0.7 1.4
      # Damages (4 HP) and throws the mobs in 5 blocks
      - MOB_AROUND distance:5 displayMsgIfNoEntity:false throughBlocks:false DAMAGE 4 <+> JUMP 0.5
      # The same for the players in 5 blocks
      - AROUND distance:5 displayMsgIfNoPlayer:false throughBlocks:false DAMAGE 4 <+> JUMP 0.5

  # --- TIER UP: +1 tier for each player killed, up to tier 2 (see "The tiers of the gem")
  tier_up_on_kill:
    name: '&cTier up'
    option: PLAYER_KILL_PLAYER # Premium activator
    detailedSlots:
      - 40
    placeholdersConditions:
      not_max:
        type: PLAYER_NUMBER
        part1: '%var_tier_int%'
        comparator: INFERIOR
        part2: '2'
        messageIfNotValid: '' # No message when the gem is already at the max tier
    variablesModification:
      add_one:
        variableName: tier
        type: MODIFICATION
        modification: 1
    playerCommands:
      - SEND_MESSAGE &aYour gem reached a new tier!

# --- Give it at the first join, keep it on death, forbid the drop
giveFirstJoinFeatures:
  giveFirstJoin: true
  giveFirstJoinAmount: 1
  giveFirstJoinSlot: 40 # Straight into the offhand
keepItemOnDeath: true
restrictions:
  cancel-item-drop: true
  cancel-deposit-in-chest: true # Optional: the gem cannot be stored in a chest
```

### What each part does

* **The passive** is a [LOOP](/executableitems/configurations/activator-configuration/list-of-the-activators#loop-) activator. It runs every `delay` seconds while the gem is in the inventory, and `detailedSlots: [40]` limits it to the offhand. Keep a reasonable delay: 3 seconds is enough for an effect that lasts 5 seconds. A loop of a few ticks on every player costs performance, see [Plugin performances optimization](/executableitems/questions-or-guides/plugin-performances-optimization) (the command `/score inspect-loop` lists your loops and their delay).
* **The ability** is a `PLAYER_RIGHT_CLICK` activator with `cooldownFeatures`. The cooldown is per player. Its options are described in the [activators features](/executableitems/configurations/activator-configuration/activators-features).
* **"Held in the offhand"**: this is the role of `detailedSlots`. `40` is the offhand slot, `-1` is the main hand. Without `40` in the list, the activator does not run when the gem is in the offhand.
* **`usage: -1`** keeps the gem from being used up when its activators run.
* **The placeholders** `%var_tier_int%` are replaced by the tier of the gem that runs the activator, in the lore and in the commands.

:::tip
When the gem leaves the offhand, the loop stops and the last Strength effect ends by itself after a few seconds. For a bonus that comes and goes the moment the item is moved, look at the [sets](/executableitems/configurations/sets-configuration) <CustomTag type="premium" compact />: a piece can count in the `OFFHAND` slot, and the effects are removed as soon as it is taken out.
:::

## The tiers of the gem

The tier is an [item variable](/executableitems/configurations/item-configuration/item-features#variables-settings): it is stored **in the item**, so every gem keeps its own tier, even when it changes hands. The `NUMBER` type can be set or increased.

### Tier up with a command

From the console, a rank-up plugin, a crate or a quest plugin, change the tier of the gem held in the offhand (slot `40`):

```
/ei console-modification set variable <player> 40 tier 2
/ei console-modification modification variable <player> 40 tier 1
```

* `set` gives an exact value, `modification` adds (or removes with a negative value).
* `modification` has no maximum: if your tiers stop at 2, prefer `set`, or check the tier in a condition before you add.
* In game, the same command without the player changes your own gem: `/ei modification set variable 40 tier 2` (permission `ei.cmd.modification`).

The commands are described in [Commands and permissions](/executableitems/commands-and-permissions), and the item variables in [SCore variables](/tools-for-all-plugins-score/score-variables#executableitems-item-variables).

You can also give a gem directly at a given tier:

```
/ei give <player> strength_gem{Variables:{tier:1}} 1
```

### Tier up with a kill <CustomTag type="premium" />

This is the `tier_up_on_kill` activator of the example: `PLAYER_KILL_PLAYER` with a `variablesModification` of type `MODIFICATION` that adds 1 to `tier`. The placeholder condition stops it at tier 2. To count mob kills instead, use `PLAYER_KILL_ENTITY`.

### Use the tier

* **In the commands**: `%var_tier_int%` as an amplifier, a radius, a duration...
* **In conditions**: `placeholdersConditions` with `part1: '%var_tier_int%'` to keep an ability for the highest tier. The `_NUMBER` types also accept small expressions such as `'(%var_tier_int%+1)*10'`, see [Placeholder conditions](/tools-for-all-plugins-score/custom-conditions/placeholder-conditions).
* **In the lore**: `%var_tier_int%`, or `%var_tier_roman%` for roman numerals.

## Give it at first join, keep it on death, forbid the drop

These are item features, they need no activator:

| Feature | Config | Page |
|---|---|---|
| Give the gem at the first join | `giveFirstJoinFeatures` (`giveFirstJoin: true`, the amount and the slot) | [Item features](/executableitems/configurations/item-configuration/item-features#custom-give-first-join-features) |
| Keep it on death | `keepItemOnDeath: true` | [Item features](/executableitems/configurations/item-configuration/item-features#keep-item-on-death) |
| Forbid the drop | `restrictions: cancel-item-drop: true` | [Item restrictions](/executableitems/configurations/item-configuration/item-restrictions-resistances#cancel-the-drop-of-the-item) |
| Forbid chests, item frames, anvils... | other `restrictions` | [Item restrictions](/executableitems/configurations/item-configuration/item-restrictions-resistances) |

`giveFirstJoin` only gives the gem to players who join the server for the first time: give it to the players already on your server with `/ei give`.

## Free or premium: what works

The free version of ExecutableItems can make a simple gem. Here is what each version allows for this guide (see also [Free vs premium](/executableitems/questions-or-guides/frequently-asked-questions/free-vs-premium)):

| For the gem | Free | Premium |
|---|---|---|
| Activators per item | **1** | Unlimited |
| Activators available | 40 of the 96 | All |
| Right-click ability with a cooldown (`PLAYER_RIGHT_CLICK`) | Yes | Yes |
| Passive with `LOOP` | No | Yes |
| Tier up on kill (`PLAYER_KILL_PLAYER`, `PLAYER_KILL_ENTITY`) | No | Yes |
| Item variables, `/ei console-modification`, `/ei give` with variables | Yes | Yes |
| Give at first join, keep on death, no drop | Yes | Yes |
| Sets (bonus by pieces worn) | No | Yes |
| Number of items | 500 | Unlimited |
| "Made with ExecutableItems" line in the lore | Yes | No |

So with the **free** version, a gem has **one** activator: the right-click ability. Keep only the `ability` activator of the example. For a passive bonus without an activator, you can give the item [attributes](/executableitems/configurations/item-configuration/item-features#attributes-) that work in the offhand. The tiers still work, upgraded by command. The full example above (passive loop + ability + tier up on kill) needs the **premium** version.

## Going further

:::info Ready-made gems
* **ExecutableGems** is an add-on of ExecutableItems for gems that players **socket** into their weapons, armour, tools and bows: 37 gems in 7 categories, 12 runewords, levels and XP, and your own gems in one YAML file each. It needs Paper or Folia 1.21.11 or newer. See the [ExecutableGems wiki](/executablegems/information-eg) and the [splugins.net store](https://splugins.net/store).
* The **SMP Item Pack** gives 27 ready-made SMP items for ExecutableItems (9.99 €), on the [splugins.net store](https://splugins.net/store).
:::

Other pages that can help:

* [List of the activators](/executableitems/configurations/activator-configuration/list-of-the-activators)
* [Item features](/executableitems/configurations/item-configuration/item-features)
* [Armor set bonus](/executableitems/questions-or-guides/methods-or-template/armor-set-bonus): the same LOOP idea for armor
* [SCore variables](/tools-for-all-plugins-score/score-variables)

:::info
If you have any question you can ask it in the support channel of the **Discord**.
:::
