# Free vs Premium

The free version of ExecutableEvents is there to try the plugin on your server. The premium version removes its limits.

| | Free | Premium |
| --- | --- | --- |
| Events | 8 | Unlimited |
| Activators per event | 1 | Unlimited |
| Activators | Every player activator, `LOOP`, `LOOP_SERVER` and `CUSTOM_TRIGGER` (about half of the list) | All of them |
| Mob, block, world and server activators | No | Yes |
| Required things of an activator (level, experience, money, items, ExecutableItems, mana, magic) | No | Yes |
| Uses per day (`usePerDay`, `maxUsePerDay`) | No | Yes |
| Minecraft versions | 1.12 to 26.3 | 1.8 to 26.3 |

Both versions have the in-game editor, every command and every condition, cooldowns, the loops for players and for the server, and custom triggers with their schedule.

## Events

* The free version loads 8 events. The files are read in alphabetical order: the 9th and the next ones are skipped, and `/ee create` answers that the premium version is required.
* The premium version has no limit. With many events, organize them in folders.

## Activators

* In the free version, every activator whose main actor is a player is available (`PLAYER_BLOCK_BREAK`, `PLAYER_KILL_ENTITY`, `PLAYER_CONNECTION`, `PLAYER_FISH_FISH`...), with `LOOP`, `LOOP_SERVER` and `CUSTOM_TRIGGER`.
* The activators of mobs and other entities, of blocks, of the world and of the server are premium (`ENTITY_DEATH`, `CROP_GROW`, `WEATHER_CHANGE`, `LOOP_ENTITY`...). A premium activator written in a free config is refused when the event loads.
* They are tagged in the [list of the activators](/executableevents/configurations/activator-configuration/list-of-the-activators.md).
* The free version reads one activator per event. The premium version reads as many as you write.

## Premium settings

* The required things (a price in levels, experience, money, items, mana) and the uses per day are premium.

:::info
If you have a question about the premium version, ask it in the support channel of our [Discord](https://discord.gg/splugins).
:::
