---
title: Seznam placeholderů SCore
description: >-
  Kompletní seznam placeholderů SCore pro ExecutableItems, ExecutableBlocks a
  ExecutableEvents: hráč, předmět, blok, entita, matematika a PlaceholderAPI.
source_hash: ecc26db0e2403378
translated_at: '2026-12-08T14:35:25.293Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
import CustomTag from '@site/src/components/CustomTag';

# 📚 Seznam placeholderů SCore

Placeholder SCore je `%tag%`, který se nahradí aktuální hodnotou (data hráče, data předmětu, data bloku, matematika, náhodná čísla), když se spustí příkaz, podmínka, řádek lore nebo zpráva. Fungují v jakékoli části ExecutableItems, ExecutableBlocks a ExecutableEvents: v příkazech, podmínkách, lore, zprávách a proměnných SCore. SCore na stejných místech zpracovává také každý placeholder z [PlaceholderAPI](https://www.spigotmc.org/resources/placeholderapi.6245/), takže tagy PAPI ve stylu `%player_name%` a vlastní tagy SCore ve stylu `%player%` můžeš míchat na stejném řádku.

## Obsah

- [Placeholdery hráče](#player-placeholders)
- [Placeholdery cíle / entity](#target--entity-placeholders)
- [Placeholdery předmětu](#item-placeholders)
- [Placeholdery bloku](#block-placeholders)
- [Placeholdery projektilu](#projectile-placeholders)
- [Placeholdery proměnných](#variables-placeholders)
- [Placeholdery cooldownu](#cooldown-placeholders)
- [Matematické placeholdery](#math-placeholders)
- [Pomocné a textové placeholdery](#utility--text-placeholders)
- [Placeholdery počtu specifické pro plugin](#plugin-specific-count-placeholders)
- [Placeholdery specifické pro událost](#event-specific-placeholders)
- [Používání placeholderů PlaceholderAPI v SCore](#using-placeholderapi-placeholders-in-score)
- [Otázky?](#question-)

:::tip Číselné operace
Všechny číselné placeholdery podporují aritmetické operace:
- **Zvýšení:** `%amount%+6` (pokud %amount% = 15, výsledek = 21)
- **Snížení:** `%amount%-8` (pokud %amount% = 14, výsledek = 6)
:::

## Placeholdery hráče

Placeholdery hráče jsou dostupné v aktivátorech, kde je zapojen hráč. Pokud je hráč v aktivátoru sekundární, nahraď `player` za `target` (např. `%target_health%`). V ExecutableItems a ExecutableBlocks může mít předmět/blok **Owner**: nahraď `player` za `owner` a získáš placeholdery vlastníka (např. `%owner_uuid%`).

| Placeholder | Vrací | Příklad |
|------------|---------|---------|
| `%player%` | Jméno hráče | `SEND_MESSAGE &aWelcome %player%!` |
| `%player_uuid%` | UUID hráče | `SEND_MESSAGE &7Your UUID is %player_uuid%` |
| `%player_uuid_array%` | UUID hráče jako `[I;-1288600659,-373273272,-1897203511,898446696]` | Používá se interně k ukládání UUID v příkazech založených na NBT |
| `%player_world%` | Název světa (`%player_world_lower%` pro malá písmena) | `execute in <<%player_world%>> run summon zombie 100 50 100` |
| `%player_x%`, `%player_y%`, `%player_z%` | Souřadnice (přidej `_int` pro celá čísla) | `execute at %player% run setblock %player_x_int% %player_y_int% %player_z_int% air` |
| `%player_pitch%`, `%player_pitch_positive%` | Pitch hráče (`_int` pro celé číslo) | `SEND_MESSAGE &7Pitch: %player_pitch_int%` |
| `%player_yaw%`, `%player_yaw_positive%` | Yaw hráče (`_int` pro celé číslo) | `SEND_MESSAGE &7Yaw: %player_yaw_int%` |
| `%player_direction%` | Světová strana (N, SW, NE atd.) | Podmínka: `part1: '%player_direction%'`, `comparator: EQUALS`, `part2: 'SW'` |
| `%player_health%` | Aktuální zdraví | `SEND_MESSAGE &cHealth: %player_health%` |
| `%player_max_health%` | Maximální zdraví | `SEND_MESSAGE &cHealth: %player_health%/%player_max_health%` |
| `%player_slot%` | Slot, který spustil aktivátor | `SEND_MESSAGE &7Used from slot %player_slot%` |
| `%player_slot_live%` | Aktuálně držený slot | `SEND_MESSAGE &7Holding slot %player_slot_live%` |
| `%player_team%` | Tým hráče (pokud nějaký má) | `SEND_MESSAGE &7Team: %player_team%` |
| `%player_attack_charge%` | Cooldown útoku (1.0 = plně nabito) | Podmínka: `part1: '%player_attack_charge%'`, `type: PLAYER_NUMBER`, `comparator: SUPERIOR_OR_EQUALS`, `part2: '1.0'` |
| `%last_damage_taken%` | Poslední přijaté poškození (`_int` pro celé číslo) | `SEND_MESSAGE &cYou took %last_damage_taken_int% damage` |
| `%last_damage_dealt%` | Poslední způsobené poškození (`_int` pro celé číslo) <CustomTag type="version" version="1.16" /> | `SEND_MESSAGE &aYou dealt %last_damage_dealt_int% damage` |
| `%player_x_velocity%`, `%player_y_velocity%`, `%player_z_velocity%` | Aktuální rychlost v osách X, Y, Z (`_int` pro celé číslo) | `SEND_MESSAGE &7Y velocity: %player_y_velocity%` |

### Počáteční placeholdery hráče

Zachycují hodnoty hráče v okamžiku spuštění aktivátoru (během provádění se nemění):
- `%player_x_initial%`, `%player_y_initial%`, `%player_z_initial%`
- `%player_world_initial%`
- `%player_pitch_initial%`, `%player_yaw_initial%`
- `%player_direction_initial%`

## Placeholdery cíle / entity

Placeholdery entity jsou dostupné v aktivátorech, kde je zapojena entita. Pokud je entita v aktivátoru sekundární, nahraď `entity` za `target` (např. `%target_x%`).

| Placeholder | Vrací | Příklad |
|------------|---------|---------|
| `%entity%` | Typ entity (VELKÁ PÍSMENA) | `SEND_MESSAGE &7You hit a %entity%` |
| `%entity_lower_case%` | Typ entity (malá písmena) | `SEND_MESSAGE &7You hit a %entity_lower_case%` |
| `%entity_name%` | Vlastní jméno entity | `SEND_MESSAGE &7Target: %entity_name%` |
| `%entity_uuid%` | UUID entity | Používá se k identifikaci cíle v příkazech založených na NBT |
| `%entity_uuid_array%` | UUID entity jako `[I;-1288600659,-373273272,-1897203511,898446696]` | Používá se interně k ukládání UUID v příkazech založených na NBT |
| `%entity_x%`, `%entity_y%`, `%entity_z%` | Souřadnice (přidej `_int` pro celá čísla) | `execute at %entity% run setblock %entity_x_int% %entity_y_int% %entity_z_int% air` |
| `%entity_health%` | Aktuální zdraví | `SEND_MESSAGE &cTarget health: %entity_health%` |
| `%entity_max_health%` | Maximální zdraví | `SEND_MESSAGE &cTarget health: %entity_health%/%entity_max_health%` |
| `%entity_world%` | Název světa | `SEND_MESSAGE &7Entity world: %entity_world%` |
| `%entity_direction%` | Směr, kterým entita hledí | Podmínka: `part1: '%entity_direction%'`, `comparator: EQUALS`, `part2: 'N'` |
| `%entity_pitch%`, `%entity_yaw%` | Hodnoty rotace | `SEND_MESSAGE &7Yaw: %entity_yaw%` |
| `%entity_team%` | Tým entity (pokud nějaký má) | `SEND_MESSAGE &7Team: %entity_team%` |
| `%entity_serialized%` | Úplná definice entity | Používá se ke kopírování/obnovení entity v pokročilých příkazech |
| `%entity_last_damage_taken%` | Poslední přijaté poškození (přidej `_int` pro celá čísla). Varianty `_final` existují pouze v událostech poškození entity v ExecutableEvents, viz [placeholdery aktivátorů](#event-specific-placeholders) | `SEND_MESSAGE &cTarget took %entity_last_damage_taken_int% damage` |
| `%entity_x_velocity%`, `%entity_y_velocity%`, `%entity_z_velocity%` | Aktuální rychlost v osách X, Y, Z (`_int` pro celé číslo) | `SEND_MESSAGE &7Target Y velocity: %entity_y_velocity%` |

## Placeholdery předmětu

| Placeholder | Vrací | Příklad |
|------------|---------|---------|
| `%name%` | Jméno ExecutableItem | `SEND_MESSAGE &aYou used %name%` |
| `%id%` | ID ExecutableItem | `SEND_MESSAGE &7Item ID: %id%` |
| `%amount%` | Počet v aktuálním stacku | `SEND_MESSAGE &7You have %amount% in this stack` |
| `%usage%` | Aktuální počet použití | `SEND_MESSAGE &7Usage: %usage%/%usage_limit%` |
| `%usage_roman%` | Použití v římských číslicích | `ADD_ITEM_LORE &7Usage: %usage_roman%` |
| `%usage_bar(amount:30,color1:&d,color2:&5,symbol:I)%` | Vizuální lišta použití, více informací níže | `ADD_ITEM_LORE %usage_bar(amount:30,color1:&d,color2:&5,symbol:I)%` |
| `%usage_limit%` | Maximální limit použití | `SEND_MESSAGE &7Usage: %usage%/%usage_limit%` |
| `%usage_raw%`, `%usage_limit_raw%` | ExecutableItems, pouze v názvu a lore předmětu: použití a limit použití jako prosté číslo, více informací níže | `lore: ['&7Damage: %math_0_%usage_raw%*2%']` |
| `%durability%` | Odolnost předmětu (1.14+) | `SEND_MESSAGE &7Durability left: %durability%` |
| `%max_use_per_day_item%` | Denní limit použití (předmět) | Podmínka: `part1: '%max_use_per_day_item%'`, `type: PLAYER_NUMBER`, `comparator: SUPERIOR`, `part2: '0'` |
| `%max_use_per_day_activator%` | Denní limit použití (aktivátor) | Podmínka: `part1: '%max_use_per_day_activator%'`, `type: PLAYER_NUMBER`, `comparator: SUPERIOR`, `part2: '0'` |

**Speciální:** `%usage_bar(amount:30,color1:&d,color2:&5,symbol:|)%`

![](https://media.ssomar.com/m/docs-img-usage-bar.jpg)
- Vytvoří vizuální lištu použití
- Parametry: amount (počet dílků lišty), color1 (použité), color2 (nepoužité), symbol

**Placeholdery surového použití:** `%usage_raw%` a `%usage_limit_raw%`

- V názvu a lore ExecutableItem přicházejí `%usage%` a `%usage_limit%` s neviditelným tagem (když je `isRefreshableClean` zapnuto, což je výchozí stav), který pluginu umožňuje hodnotu později aktualizovat. Uvnitř placeholderu PlaceholderAPI tento tag výraz rozbije, například v `%math_0_%usage%*2%`.
- `%usage_raw%` a `%usage_limit_raw%` vracejí stejnou hodnotu bez jakéhokoli tagu, takže je lze použít v matematických placeholderech PlaceholderAPI: `%math_0_%usage_raw%*2%`.
- Přijímají zkrácený zápis `+N` / `-N`, stejně jako ostatní číselné placeholdery: `%usage_raw%-1`.
- Omezení: protože nemají tag, aktualizují se pouze při přestavbě lore z configu. Pokud lore předmětu zůstane tak, jak je (například po přidání řádků), hodnota zapsaná v lore zůstane stejná, zatímco `%usage%` se aktualizuje dál.

## Placeholdery bloku

Placeholdery bloku jsou dostupné v aktivátorech, kde je zapojen blok. Pokud je blok v aktivátoru sekundární, nahraď `block` za `target_block` (např. `%target_block_x%`).

| Placeholder | Vrací | Příklad |
|------------|---------|---------|
| `%block%` | Typ bloku (VELKÁ PÍSMENA) | `SEND_MESSAGE &7You broke %block%` |
| `%block_lower%` | Typ bloku (malá písmena) | `SEND_MESSAGE &7You broke %block_lower%` |
| `%block_live%`, `%block_live_lower%` | Aktuální typ bloku | `SEND_MESSAGE &7Current block: %block_live%` |
| `%block_item_material%` | Podoba bloku jako předmětu (plodiny dávají svá semínka, `WALL_TORCH` dává `TORCH`, `OAK_WALL_SIGN` dává `OAK_SIGN`, `POTTED_DANDELION` dává `DANDELION`…) | Používá se k vydání odpovídajícího předmětu pro položený blok |
| `%block_x%`, `%block_y%`, `%block_z%` | Souřadnice (přidej `_int` pro celá čísla) | `execute at %player% run setblock %block_x_int% %block_y_int%+1 %block_z_int% air` |
| `%blockface%` | Vybraná strana bloku | `SEND_MESSAGE &7Face: %blockface%` |
| `%block_world%` | Název světa | `execute in <<%block_world%>> run setblock %block_x_int% %block_y_int% %block_z_int% air` |
| `%block_biome%` | Název biomu | Podmínka: `part1: '%block_biome%'`, `comparator: EQUALS`, `part2: 'DESERT'` |
| `%block_dimension%` | Typ světa (nether, normal, end) | Podmínka: `part1: '%block_dimension%'`, `comparator: EQUALS`, `part2: 'nether'` |
| `%block_spawnertype%` | Typ moba ve spawneru | `SEND_MESSAGE &7Spawner: %block_spawnertype%` |
| `%block_is_ageable%` | Vrací, zda blok roste (ageable), nebo ne | Podmínka: `part1: '%block_is_ageable%'`, `comparator: EQUALS`, `part2: 'true'` |
| `%block_eb_id%` | ID ExecutableBlock (pokud je k dispozici) | `SEND_MESSAGE &7EB ID: %block_eb_id%` |
| `%block_data%` | Hodnota block data | `SEND_MESSAGE &7Block data: %block_data%` |

## Placeholdery projektilu

Placeholdery projektilu jsou dostupné v aktivátorech, kde je zapojen projektil.

| Placeholder | Vrací | Příklad |
|------------|---------|---------|
| `%projectile%` | Typ projektilu (VELKÁ PÍSMENA) | `SEND_MESSAGE &7You shot a %projectile%` |
| `%projectile_lower_case%` | Typ projektilu (malá písmena) | `SEND_MESSAGE &7You shot a %projectile_lower_case%` |
| `%projectile_name%` | Vlastní jméno projektilu | `SEND_MESSAGE &7Projectile: %projectile_name%` |
| `%projectile_uuid%` | UUID projektilu | Používá se k identifikaci projektilu v příkazech založených na NBT |
| `%projectile_uuid_array%` | UUID projektilu jako `[I;-1288600659,-373273272,-1897203511,898446696]` | Používá se interně k ukládání UUID v příkazech založených na NBT |
| `%projectile_x%`, `%projectile_y%`, `%projectile_z%` | Souřadnice | `execute at %player% run summon minecraft:lightning_bolt %projectile_x% %projectile_y% %projectile_z%` |
| `%projectile_world%` | Název světa | `SEND_MESSAGE &7World: %projectile_world%` |
| `%bow_force%` | Síla výstřelu z luku (0-1) | Podmínka: `part1: '%bow_force%'`, `type: PLAYER_NUMBER`, `comparator: SUPERIOR_OR_EQUALS`, `part2: '0.9'` |

## Placeholdery proměnných

### Proměnné předmětu/bloku

**Řetězcové/číselné proměnné:**
- `%var_X%` - Hodnota proměnné X
- `%var_X_int%` - Celočíselná hodnota proměnné X (pouze pro proměnné typu NUMBER)
- `%var_X_roman%` - Hodnota v římských číslicích (pouze pro proměnné typu NUMBER)

**Seznamové proměnné:**
- `%var_MYVAR%` - Celý seznam se závorkami
- `%var_MYVAR_size%` - Počet prvků
- `%var_MYVAR_contains_VALUE%` - Zkontroluje, zda seznam obsahuje VALUE

Příklad: `ADD_ITEM_LORE &7Defense: %var_defense%`

### Proměnné SCore (globální / pro každého hráče)

SCore má také vlastní systém globálních proměnných nebo proměnných pro každého hráče, nezávislý na proměnných předmětů/bloků. Příkazy `/score variables` najdeš v [SCore Variables](/tools-for-all-plugins-score/score-variables). Jakmile je nainstalován [PlaceholderAPI](https://www.spigotmc.org/resources/placeholderapi.6245/), jsou tyto proměnné dostupné jako:
- `%score_variables_<variable-id>%`
- `%score_variables_<variable-id>_int%`
- `%score_variables_<variable-id>_<index>%` (seznam, hodnota na indexu)
- `%score_variables-contains_<variable-name>_<value>%` (seznam, boolean)
- `%score_variables-size_<variable-name>%` (seznam, velikost)

## Placeholdery cooldownu

Formát: `%score_cooldown_{plugin}:{object_id}:{activator_id}%`

| Placeholder | Vrací | Příklad |
|------------|---------|---------|
| `%score_cooldown_EI:Free_Lottery:activator1%` | Zbývající cooldown aktivátoru ExecutableItems | `SEND_MESSAGE &7Cooldown left: %score_cooldown_EI:Free_Lottery:activator1%` |
| `%score_cooldown_EB:MyBlock:activator2%` | Zbývající cooldown aktivátoru ExecutableBlocks | `SEND_MESSAGE &7Cooldown left: %score_cooldown_EB:MyBlock:activator2%` |

## Matematické placeholdery

Všechny číselné placeholdery SCore podporují vložené aritmetické operace přímo za tagem:
- `%amount%+6` (pokud `%amount%` = 15, výsledek = 21)
- `%amount%-8` (pokud `%amount%` = 14, výsledek = 6)

Pro cokoli nad rámec jedné operace `+`/`-` (násobení, dělení, vnořené výrazy) použij [matematický placeholder PlaceholderAPI](https://github.com/PlaceholderAPI/PlaceholderAPI/wiki/Placeholders#math) okolo placeholderu SCore:

- `%math_0_(%usage%)*10%` vynásobí `%usage%` předmětu deseti.
  - V názvu nebo lore ExecutableItem použij místo toho [`%usage_raw%`](#item-placeholders): `%math_0_(%usage_raw%)*10%`.
- `%math_{score_variables_userLevel}*10%` vynásobí proměnnou SCore `userLevel` deseti (viz [Používání placeholderů PlaceholderAPI v SCore](#using-placeholderapi-placeholders-in-score)).

:::info
Placeholdery SCore se zpracovávají **před** placeholdery PlaceholderAPI, takže `%math_...%` vždy dostane již vyhodnocenou hodnotu SCore.
:::

## Pomocné a textové placeholdery

| Placeholder | Vrací | Příklad |
|------------|---------|---------|
| `%rand:MIN\|MAX%` | Náhodné číslo mezi MIN a MAX | `SEND_MESSAGE &6You rolled %rand:1\|100%` |
| `%timestamp%` | Aktuální časové razítko | `SEND_MESSAGE &7Time: %timestamp%` |
| `%activator_id%` | ID aktuálního aktivátoru | `SEND_MESSAGE &7Activator: %activator_id%` |
| `%activator_name%` | Jméno aktuálního aktivátoru | `SEND_MESSAGE &7Activator: %activator_name%` |

### Příkazy AROUND a NEAREST

Používej placeholdery hráče/entity s prefixem `around_target`:
- `%around_target_direction%`
- `%around_target_health%`
- `%around_target_uuid%`
- Pokud `%around_target%` selže, použij `%around_target::step1%`
- `%around_target_count%`: počet cílů příkazu `AROUND` / `MOB_AROUND`, viz [AROUND](/tools-for-all-plugins-score/custom-commands/mixed-commands-player-and-entity#around)

Příklad: `AROUND 10 execute at %around_target% run summon lightning_bolt ~ ~ ~ <+> SEND_MESSAGE &cYou got smited!`

### Příkazy DAMAGE

| Placeholder | Vrací | Příklad |
|------------|---------|---------|
| `%score_cmd-damage-boost%` | Aktuální bonus poškození | `SEND_MESSAGE &cDamage boost: %score_cmd-damage-boost%` |
| `%score_cmd-damage-resistance%` | Aktuální odolnost vůči poškození | `SEND_MESSAGE &cDamage resistance: %score_cmd-damage-resistance%` |

:::warning
**Attack Charge**: `%player_attack_charge%` se po spuštění příkazu DAMAGE resetuje, takže jeho hodnotu zkontroluj před použitím.
:::

### Placeholdery zpráv/příkazů

Pro `PLAYER_WRITE_COMMAND` a `PLAYER_SEND_MESSAGE`:

| Placeholder | Vrací | Příklad |
|------------|---------|---------|
| `%arg0%`, `%arg1%`, `%arg2%` atd. | Jednotlivé argumenty příkazu | `SEND_MESSAGE &7First argument: %arg0%` |
| `%all_args%` | Všechny argumenty | `SEND_MESSAGE &7Args: %all_args%` |
| `%all_args_without_first%` | Všechny argumenty kromě prvního | `SEND_MESSAGE &7Args: %all_args_without_first%` |

## Placeholdery počtu specifické pro plugin

### ExecutableItems

- `%executableitems_checkamount%` - Celkový počet EI v inventáři
- Argumenty (pro zadání více hodnot použij čárky mezi hodnotami):
  - `slot`: Sloty ke kontrole. Tento argument nepoužívej, pokud chceš vyhodnotit všechny sloty.
  - `id`: ID předmětu ei, který chceš zkontrolovat.
  - `owner`: Započítá se pouze tehdy, pokud hodnota owner souhlasí
  - `owneruuid`: Započítá se pouze tehdy, pokud hodnota owner uuid souhlasí
- Příklady:
  - `%executableitems_checkamount_slot:0,2,3%` - EI ve specifických slotech
  - `%executableitems_checkamount_id:item1,item2_slot:0,2%` - Specifické předměty ve slotech
  - `%executableitems_checkamount_owner:Special70%`

<hr/>

- `%executableitems_checkvar%` - Hodnota / celková hodnota hodnot proměnné
- Argumenty (pro zadání více hodnot použij čárky mezi hodnotami):
  - `slot`: Sloty ke kontrole. Tento argument nepoužívej, pokud chceš vyhodnotit všechny sloty.
  - `id`: ID předmětu ei, který chceš zkontrolovat.
  - `var`: ID proměnné, kterou chceš zkontrolovat.
- Příklady:
  - `%executableitems_checkvar_id:star_man_var:defense%`
  - `%executableitems_checkvar_slot:-1,40_var:atk_bonus%`
  - `%executableitems_checkvar_var:defense,bonus_defense%`

<hr/>

- `%executableitems_set_<id>%` <CustomTag type="premium" /> - Počet kusů [sady](/executableitems/configurations/sets-configuration) `<id>`, které hráč nosí
- `%executableitems_set_<id>_tier%` - Nejvyšší aktivní úroveň sady (počet kusů), `0` pokud žádná

:::info
- Pokud je první nalezená hodnota proměnné řetězec, hodnota se vrátí okamžitě.
- Pokud je zbytek nalezených hodnot proměnné číslo, všechny se sečtou a vrátí se celková hodnota.
- Seznamové proměnné aktuálně nejsou podporovány.
:::

### ExecutableBlocks

- `%executableblocks_checkamount%` - Celkový počet EB v inventáři
- Argumenty (pro zadání více hodnot použij čárky mezi hodnotami):
  - `slot`: Sloty ke kontrole. Tento argument nepoužívej, pokud chceš vyhodnotit všechny sloty.
  - `id`: ID předmětu ei, který chceš zkontrolovat.
  - `owner`: Započítá se pouze tehdy, pokud hodnota owner souhlasí
  - `owneruuid`: Započítá se pouze tehdy, pokud hodnota owner uuid souhlasí
- Příklady:
  - `%executableblocks_checkamount_slot:0,2,3%` - EB ve specifických slotech
  - `%executableblocks_checkamount_id:block1,block2_slot:0,2%` - Specifické bloky ve slotech
  - `%executableblocks_checkamount_owner:Special70%`

## Placeholdery specifické pro událost

Tyto placeholdery jsou dostupné pouze uvnitř odpovídajícího aktivátoru události.

| Aktivátor | Placeholdery |
|-----------|--------------|
| **RAID_TRIGGER** | `%player%`, `%badomenlevel%` |
| **RAID_WAVE** | `%raiders%` (seznam UUID) |
| **RAID_FINISH** | `%badomen%`, `%heroes%` (seznam UUID) |
| **PLAYER_EXPERIENCE_CHANGE** | `%experience%` |
| **PLAYER_RECEIVE_EFFECT** | `%effect_received%`, `%effect_received_level%`, `%effect_received_duration%` |
| **PLAYER_HIT_ENTITY** | `%critical%` (true/false) |
| **PLAYER_TELEPORT** | `%teleport_cause%` |
| **BROADCAST_MESSAGE** | `%message%`, `%is_async%` |
| **PLUGIN_ENABLE/DISABLE** | `%plugin_name%` |
| **PLAYER_ADVANCEMENT** | `%advancement%` (pouze pro 1.19+) |
| **PLAYER_RECEIVE_HIT_GLOBAL, PLAYER_RECEIVE_HIT_BY_PLAYER, PLAYER_RECEIVE_HIT_BY_ENTITY** | `%last_damage_taken_nonfinal%`, `%last_damage_taken_nonfinal_int%` se vztahují na surové přijaté poškození. `%last_damage_taken_final%`, `%last_damage_taken_final_int%` se vztahují na přijaté poškození po obranných bonusech (atributy, efekt odolnosti, zbroj). Správnou hodnotu dávají pouze přímé zásahy; při zásazích projektily se vrací 0 |
| **ENTITY_DAMAGE_BY_PLAYER, ENTITY_DAMAGE_BY_ENTITY, ENTITY_DAMAGE_BY_BLOCK** (EE) | `%entity_last_damage_taken_final%`, `%entity_last_damage_taken_final_int%` se vztahují na přijaté poškození po obranných bonusech (zbroj, odolnost…). ENTITY_DAMAGE_BY_PLAYER dává také `%entity_last_damage_taken_final_with_booster%` a `%entity_last_damage_taken_final_with_booster_int%`, tedy konečné poškození včetně bonusů poškození |
| **PLAYER_BLOCK_HIT_OF_PLAYER, PLAYER_BLOCK_HIT_OF_ENTITY** | `%damage_blocked_base%`, `%damage_blocked_base_int%` vrací surové poškození zablokované štítem |
| **PLAYER_PICKUP_ITEM** (EE) | 1.13+: `%item_type%`, `%item_name%`, `%item_amount%`. 1.14-1.21.3: `%item_cmdata%` (-1, pokud je null). 1.21.4+: `%item_cmdata_s_0%` ("null", pokud je prázdné), `%item_cmdata_f_0%` (-1, pokud je prázdné) (první řetězcová/float hodnota custom model data, od 1.21.4+ se custom model data ukládají do pole) |
| **PLAYER_INVENTORY_CLICK** (EE) | `%is_shift_click%`, `%is_mouse_click%`, `%is_left_click%`, `%is_right_click%`, `%is_keyboard_click%`, `%is_creative_action%`, `%get_action%` ([Reference Enum Values](https://hub.spigotmc.org/javadocs/spigot/org/bukkit/event/inventory/InventoryAction.html)), `%before_slot%`, `%after_slot%`, `%inventory_type%` ([Reference Enum Values](https://hub.spigotmc.org/javadocs/spigot/org/bukkit/event/inventory/InventoryType.html)), `%inventory_title%` (1.21+) |
| **PLAYER_KILL_ENTITY** | `%last_hitter%`: typ moba, který zasadil poslední ránu. Hodí se ke kontrole, zda poslední ránu zasadil ty, nebo tvůj ochočený vlk, např. `PLAYER`, `WOLF` |

## Používání placeholderů PlaceholderAPI v SCore

[PlaceholderAPI](https://www.spigotmc.org/resources/placeholderapi.6245/) je jedním z hlavních pilířů při tvorbě předmětů a bloků: jakýkoli nainstalovaný placeholder PlaceholderAPI (`%vault_eco_balance%`, `%luckperms_prefix%` atd.) lze použít všude, kde SCore čte text, se stejnou syntaxí `%...%`:

- Lore
- Sekce příkazů
- Zprávy (všechny typy zpráv: zpráva o cooldownu, zpráva o nesplněné podmínce, zpráva o požadovaných věcech atd.)
- Proměnné
- atd.

Vlastní placeholdery SCore se zpracovávají **před** placeholdery PlaceholderAPI, takže výraz PAPI může bezpečně obalit výraz SCore, jako v matematickém příkladu výše (`%math_{score_variables_userLevel}*10%`).

## Související dokumentace

- [PlaceholderAPI](https://www.spigotmc.org/resources/placeholderapi.6245/)
- [SCore Variables](/tools-for-all-plugins-score/score-variables)
- [Kompatibilní pluginy](/tools-for-all-plugins-score/compatible-plugins)
- [Placeholder Conditions](/tools-for-all-plugins-score/custom-conditions/placeholder-conditions)

## Otázky?

**Je SCore kompatibilní s PlaceholderAPI?**
Ano. Jakýkoli placeholder PlaceholderAPI funguje v lore, příkazech, zprávách a proměnných napříč ExecutableItems, ExecutableBlocks a ExecutableEvents. Vlastní placeholdery SCore se zpracovávají jako první, takže obě syntaxe lze na stejném řádku kombinovat bez konfliktu.

**Mohu s placeholdery počítat?**
Jednoduché zvýšení/snížení funguje přímo: `%amount%+6` nebo `%amount%-8`. Pro násobení, dělení nebo vnořené výrazy obal placeholder SCore do matematického placeholderu PlaceholderAPI, např. `%math_0_(%usage%)*10%`.

**Jak použiji placeholder PlaceholderAPI v příkazu ExecutableItems?**
Napiš ho přesně jako jakýkoli placeholder SCore, přímo v řetězci příkazu, například `SEND_MESSAGE &7Balance: %vault_eco_balance%`. Funguje v příkazech, podmínkách, lore i ve všech typech zpráv, bez dalšího nastavení kromě nainstalovaného PlaceholderAPI a zdrojového pluginu.

**Jaký je rozdíl mezi `%var_X%` a `%score_variables_X%`?**
`%var_X%` čte proměnnou vázanou na předmět/blok, uloženou přímo na daném ExecutableItem nebo ExecutableBlock. `%score_variables_<id>%` čte globální proměnnou SCore nebo proměnnou SCore pro každého hráče, spravovanou pomocí `/score variables` a zpřístupněnou přes PlaceholderAPI.

**Proč `%around_target%` někdy nefunguje?**
U některých aktivátorů se cíl při prvním odkazu nevyhodnotí. Použij místo toho `%around_target::step1%`, což je zdokumentovaná záložní možnost pro příkazy AROUND/NEAREST.
