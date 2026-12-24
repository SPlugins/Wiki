---
description: How often the ExecutableItems LOOP activator runs, why it can't run every tick by default, and how to make a passive item effect react faster without slowing down your server.
keywords: [ExecutableItems LOOP activator, loop every tick, passive item effect plugin, delayInTick, loopKillMode]
---

# LOOP activator: how often does it run and how to speed it up

This page is for server admins who create weapons, armors or passive items with ExecutableItems that must react fast. It explains how the LOOP activator is timed, what limits its speed, and what to use instead when a loop is not the right tool.

:::info
LOOP is a premium activator. See [List of the Activators](/executableitems/configurations/activator-configuration/list-of-the-activators) for the full list.
:::

## 1. What LOOP does

A LOOP activator runs again and again, on its own, as long as the item is in the player's inventory. No click or event is needed: every time its delay is over, ExecutableItems checks every online player and runs the activator for each slot where the item is found.

Which slots are checked is set by `detailedSlots`:

| Slot number | Slot |
| --- | --- |
| `-1` | The main hand (whatever hotbar slot is selected) |
| `0` to `8` | The hotbar |
| `9` to `35` | The rest of the inventory |
| `36` | Boots |
| `37` | Leggings |
| `38` | Chestplate |
| `39` | Helmet |
| `40` | Off hand |

* An empty list (`detailedSlots: []`), or no `detailedSlots` key at all in the file, means **all the slots** (`-1` to `40`).
* The check is done slot by slot: if the item sits in several checked slots, the activator runs for each of them.
* If a condition of the LOOP is not valid, the default "invalid condition" message is not sent (the player did not do anything). A custom message of the condition is still sent.

More details about `detailedSlots` and the other features: [Activators features](/executableitems/configurations/activator-configuration/activators-features).

## 2. The delay and delayInTick options

| Option | Type | Default | Meaning |
| --- | --- | --- | --- |
| `delay` | Integer | `1` | Time between two runs. A value of 0 or less is replaced by `1`. |
| `delayInTick` | Boolean | `false` | `false`: `delay` is in **seconds**. `true`: `delay` is in **ticks** (20 ticks = 1 second). |

So with the default values, a LOOP runs once per second. To run it twice per second, use `delay: 10` with `delayInTick: true`.

Minimal example, to copy in the `activators` section of your item:

```yaml
activators:
  activator0:
    option: LOOP
    delay: 10           # 10 ticks = half a second
    delayInTick: true   # the delay is counted in ticks, not in seconds
    detailedSlots:
    - -1                # main hand
    - 40                # off hand
    commands:
    - effect give %player% minecraft:speed 2 0 true
```

You can check the delay of all the loops of your server, converted in ticks, with the command `/score inspect-loop`.

## 3. The 5 ticks floor and loopKillMode

### Why a loop can't go under 5 ticks by default

All the LOOP activators (of ExecutableItems, and also of ExecutableBlocks and ExecutableEvents) share **one** repeating task in SCore. By default, this task runs **every 5 ticks** (4 times per second). At each run it lowers the remaining time of every loop by 5 ticks, and runs the loops whose time is over.

This gives two rules:

* **No loop runs faster than every 5 ticks**, even with `delay: 1` and `delayInTick: true`.
* **The delay is rounded up to a multiple of 5 ticks.** For example `delay: 7` in ticks runs every 10 ticks, `delay: 12` runs every 15 ticks.

The floor exists because of the server cost: every time a loop runs, ExecutableItems goes through **every online player** and **every checked slot** of their inventory. With many players and many items, a loop that runs every tick costs 5 times more than one that runs every 5 ticks.

### loopKillMode

SCore has a setting to remove this floor. It is not written in the default file: add it yourself in `plugins/SCore/config.yml`:

```yaml
loopKillMode: true
```

* Default: `false` (the shared task runs every 5 ticks).
* With `true`: the shared task runs **every tick**. A loop with `delay: 1` and `delayInTick: true` then runs every tick, and the delays are no longer rounded to 5 ticks (`delay: 7` really runs every 7 ticks).
* The setting is read when the loop task starts: **restart the server** after changing it.
* It changes **all the loops of the server** at once (ExecutableItems, ExecutableBlocks, ExecutableEvents), not only one item. Loops whose delay is not a multiple of 5 ticks will run a bit more often than before.

:::warning
Only enable `loopKillMode` if you really need a loop faster than 5 ticks, and measure your server before and after (see [Plugin performances optimization](/executableitems/questions-or-guides/plugin-performances-optimization)).
:::

## 4. Performance good practices

* **Keep the delay as high as the effect allows.** A potion effect of 2 seconds refreshed every second is enough for a passive effect: it does not need to run every tick.
* **Limit `detailedSlots`.** An armor piece only needs its armor slot (for example `39` for a helmet), a weapon only needs `-1` (main hand) or `40` (off hand). Avoid the empty list (all 42 slots) when the item only works in one place.
* **Use conditions to stop early.** Conditions are checked before the commands are run, so a cheap condition (for example a [placeholder condition](/tools-for-all-plugins-score/custom-conditions/placeholder-conditions) or a [variable](/tools-for-all-plugins-score/score-variables)) avoids running the commands when nothing needs to change.
* **Avoid heavy commands in fast loops**: commands that touch many blocks or entities, run other plugins' commands, or spawn a lot of particles. Run them in an event activator instead, or with a longer delay.
* **Check your loops** with `/score inspect-loop`, and remove the loops you don't need (the default test items can be disabled with `disableTestItems: true` in `plugins/ExecutableItems/config.yml`).

## 5. Alternatives to a fast loop

Very often, an item that "must react fast" should react to an event, not check the player again and again.

* **Event activators** run at the exact moment something happens, with no delay and no cost in between. For example `PLAYER_EQUIP_THE_EI` and `PLAYER_UNEQUIP_THE_EI` for armors, `PLAYER_SELECT_THE_EI` and `PLAYER_DESELECT_THE_EI` for an item in hand, `PLAYER_HIT_ENTITY` or `PLAYER_RECEIVE_HIT_GLOBAL` for combat effects. See [List of the Activators](/executableitems/configurations/activator-configuration/list-of-the-activators).
* **Variables** let a loop remember what it has already done, so the commands only run when the state changes. See [SCore Variables](/tools-for-all-plugins-score/score-variables) and [Placeholder Conditions](/tools-for-all-plugins-score/custom-conditions/placeholder-conditions).
* **One Time Loop**: a method that combines a LOOP, a variable and a placeholder condition so the commands only run once when the item enters or leaves a slot. See [One Time Loop](/executableitems/questions-or-guides/methods-or-template/one-time-loop).
* **Sets**: for a bonus while several pieces are worn, use the [sets](/executableitems/configurations/sets-configuration) instead of a LOOP.

## 6. FAQ

### I set `delay: 1` and `delayInTick: true`, why does my loop only run every 5 ticks?

Because the shared loop task of SCore runs every 5 ticks by default, no loop can run faster. Add `loopKillMode: true` in `plugins/SCore/config.yml` and restart the server if you really need a loop every tick.

### Does `/score reload` or `/ei reload` apply `loopKillMode`?

No. The setting is read when the loop task starts, so a server restart is needed.

### My passive effect blinks or disappears for a moment. Do I need a loop every tick?

Usually not. Give an effect that lasts a bit longer than the delay of the loop (for example an effect of 2 seconds with a loop of 1 second), so the effect is refreshed before it ends.
