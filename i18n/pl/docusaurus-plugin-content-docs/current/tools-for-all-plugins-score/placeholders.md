---
title: Lista placeholderów SCore
description: >-
  Pełna lista placeholderów SCore dla ExecutableItems, ExecutableBlocks i
  ExecutableEvents: gracz, przedmiot, blok, encja, matematyka i PlaceholderAPI.
source_hash: ecc26db0e2403378
translated_at: '2026-12-08T14:01:07.685Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
import CustomTag from '@site/src/components/CustomTag';

# 📚 Lista placeholderów SCore

Placeholder SCore to `%tag%`, który jest zastępowany bieżącą wartością (dane gracza, dane przedmiotu, dane bloku, matematyka, liczby losowe), gdy uruchamia się komenda, warunek, linia lore lub wiadomość. Działają w każdej części ExecutableItems, ExecutableBlocks i ExecutableEvents: w komendach, warunkach, lore, wiadomościach i zmiennych SCore. SCore parsuje też każdy placeholder [PlaceholderAPI](https://www.spigotmc.org/resources/placeholderapi.6245/) w tych samych miejscach, więc tagi PAPI w stylu `%player_name%` i własne tagi SCore w stylu `%player%` możesz mieszać w jednej linii.

## Spis treści

- [Placeholdery gracza](#player-placeholders)
- [Placeholdery celu / encji](#target--entity-placeholders)
- [Placeholdery przedmiotu](#item-placeholders)
- [Placeholdery bloku](#block-placeholders)
- [Placeholdery pocisku](#projectile-placeholders)
- [Placeholdery zmiennych](#variables-placeholders)
- [Placeholdery cooldownu](#cooldown-placeholders)
- [Placeholdery matematyczne](#math-placeholders)
- [Placeholdery narzędziowe i tekstowe](#utility--text-placeholders)
- [Placeholdery zliczające specyficzne dla pluginów](#plugin-specific-count-placeholders)
- [Placeholdery specyficzne dla zdarzeń](#event-specific-placeholders)
- [Używanie placeholderów PlaceholderAPI w SCore](#using-placeholderapi-placeholders-in-score)
- [Pytania ?](#question-)

:::tip Operacje numeryczne
Wszystkie placeholdery numeryczne obsługują operacje arytmetyczne:
- **Zwiększanie:** `%amount%+6` (jeśli %amount% = 15, wynik = 21)
- **Zmniejszanie:** `%amount%-8` (jeśli %amount% = 14, wynik = 6)
:::

## Placeholdery gracza

Placeholdery gracza są dostępne w aktywatorach, w których występuje gracz. Gdy gracz jest w aktywatorze drugorzędny, zamień `player` na `target` (np. `%target_health%`). W ExecutableItems i ExecutableBlocks przedmiot/blok może mieć **Owner**: zamień `player` na `owner`, aby uzyskać placeholdery właściciela (np. `%owner_uuid%`).

| Placeholder | Zwraca | Przykład |
|------------|---------|---------|
| `%player%` | Nazwa gracza | `SEND_MESSAGE &aWelcome %player%!` |
| `%player_uuid%` | UUID gracza | `SEND_MESSAGE &7Your UUID is %player_uuid%` |
| `%player_uuid_array%` | UUID gracza jako `[I;-1288600659,-373273272,-1897203511,898446696]` | Używany wewnętrznie do zapisywania UUID w komendach opartych na NBT |
| `%player_world%` | Nazwa świata (`%player_world_lower%` dla małych liter) | `execute in <<%player_world%>> run summon zombie 100 50 100` |
| `%player_x%`, `%player_y%`, `%player_z%` | Współrzędne (dodaj `_int` dla liczb całkowitych) | `execute at %player% run setblock %player_x_int% %player_y_int% %player_z_int% air` |
| `%player_pitch%`, `%player_pitch_positive%` | Pitch gracza (`_int` dla liczby całkowitej) | `SEND_MESSAGE &7Pitch: %player_pitch_int%` |
| `%player_yaw%`, `%player_yaw_positive%` | Yaw gracza (`_int` dla liczby całkowitej) | `SEND_MESSAGE &7Yaw: %player_yaw_int%` |
| `%player_direction%` | Kierunek świata (N, SW, NE itd.) | Warunek: `part1: '%player_direction%'`, `comparator: EQUALS`, `part2: 'SW'` |
| `%player_health%` | Aktualne zdrowie | `SEND_MESSAGE &cHealth: %player_health%` |
| `%player_max_health%` | Maksymalne zdrowie | `SEND_MESSAGE &cHealth: %player_health%/%player_max_health%` |
| `%player_slot%` | Slot, który uruchomił aktywator | `SEND_MESSAGE &7Used from slot %player_slot%` |
| `%player_slot_live%` | Aktualnie trzymany slot | `SEND_MESSAGE &7Holding slot %player_slot_live%` |
| `%player_team%` | Drużyna gracza (jeśli istnieje) | `SEND_MESSAGE &7Team: %player_team%` |
| `%player_attack_charge%` | Cooldown ataku (1.0 = w pełni naładowany) | Warunek: `part1: '%player_attack_charge%'`, `type: PLAYER_NUMBER`, `comparator: SUPERIOR_OR_EQUALS`, `part2: '1.0'` |
| `%last_damage_taken%` | Ostatnie otrzymane obrażenia (`_int` dla liczby całkowitej) | `SEND_MESSAGE &cYou took %last_damage_taken_int% damage` |
| `%last_damage_dealt%` | Ostatnie zadane obrażenia (`_int` dla liczby całkowitej) <CustomTag type="version" version="1.16" /> | `SEND_MESSAGE &aYou dealt %last_damage_dealt_int% damage` |
| `%player_x_velocity%`, `%player_y_velocity%`, `%player_z_velocity%` | Aktualna prędkość X, Y, Z (`_int` dla liczby całkowitej) | `SEND_MESSAGE &7Y velocity: %player_y_velocity%` |

### Początkowe placeholdery gracza

Zapisują wartości gracza w momencie uruchomienia aktywatora (nie zmieniają się podczas wykonywania):
- `%player_x_initial%`, `%player_y_initial%`, `%player_z_initial%`
- `%player_world_initial%`
- `%player_pitch_initial%`, `%player_yaw_initial%`
- `%player_direction_initial%`

## Placeholdery celu / encji

Placeholdery encji są dostępne w aktywatorach, w których występuje encja. Gdy encja jest w aktywatorze drugorzędna, zamień `entity` na `target` (np. `%target_x%`).

| Placeholder | Zwraca | Przykład |
|------------|---------|---------|
| `%entity%` | Typ encji (WIELKIMI LITERAMI) | `SEND_MESSAGE &7You hit a %entity%` |
| `%entity_lower_case%` | Typ encji (małymi literami) | `SEND_MESSAGE &7You hit a %entity_lower_case%` |
| `%entity_name%` | Niestandardowa nazwa encji | `SEND_MESSAGE &7Target: %entity_name%` |
| `%entity_uuid%` | UUID encji | Służy do identyfikacji celu w komendach opartych na NBT |
| `%entity_uuid_array%` | UUID encji jako `[I;-1288600659,-373273272,-1897203511,898446696]` | Używany wewnętrznie do zapisywania UUID w komendach opartych na NBT |
| `%entity_x%`, `%entity_y%`, `%entity_z%` | Współrzędne (dodaj `_int` dla liczb całkowitych) | `execute at %entity% run setblock %entity_x_int% %entity_y_int% %entity_z_int% air` |
| `%entity_health%` | Aktualne zdrowie | `SEND_MESSAGE &cTarget health: %entity_health%` |
| `%entity_max_health%` | Maksymalne zdrowie | `SEND_MESSAGE &cTarget health: %entity_health%/%entity_max_health%` |
| `%entity_world%` | Nazwa świata | `SEND_MESSAGE &7Entity world: %entity_world%` |
| `%entity_direction%` | Kierunek patrzenia | Warunek: `part1: '%entity_direction%'`, `comparator: EQUALS`, `part2: 'N'` |
| `%entity_pitch%`, `%entity_yaw%` | Wartości rotacji | `SEND_MESSAGE &7Yaw: %entity_yaw%` |
| `%entity_team%` | Drużyna encji (jeśli istnieje) | `SEND_MESSAGE &7Team: %entity_team%` |
| `%entity_serialized%` | Pełna definicja encji | Służy do kopiowania/przywracania encji w zaawansowanych komendach |
| `%entity_last_damage_taken%` | Ostatnie otrzymane obrażenia (dodaj `_int` dla liczb całkowitych). Warianty `_final` istnieją tylko w zdarzeniach obrażeń encji w ExecutableEvents, zobacz [placeholdery aktywatorów](#event-specific-placeholders) | `SEND_MESSAGE &cTarget took %entity_last_damage_taken_int% damage` |
| `%entity_x_velocity%`, `%entity_y_velocity%`, `%entity_z_velocity%` | Aktualna prędkość X, Y, Z (`_int` dla liczby całkowitej) | `SEND_MESSAGE &7Target Y velocity: %entity_y_velocity%` |

## Placeholdery przedmiotu

| Placeholder | Zwraca | Przykład |
|------------|---------|---------|
| `%name%` | Nazwa ExecutableItem | `SEND_MESSAGE &aYou used %name%` |
| `%id%` | ID ExecutableItem | `SEND_MESSAGE &7Item ID: %id%` |
| `%amount%` | Liczba w bieżącym stosie | `SEND_MESSAGE &7You have %amount% in this stack` |
| `%usage%` | Aktualna liczba użyć | `SEND_MESSAGE &7Usage: %usage%/%usage_limit%` |
| `%usage_roman%` | Liczba użyć w cyfrach rzymskich | `ADD_ITEM_LORE &7Usage: %usage_roman%` |
| `%usage_bar(amount:30,color1:&d,color2:&5,symbol:I)%` | Wizualny pasek użyć, więcej informacji poniżej | `ADD_ITEM_LORE %usage_bar(amount:30,color1:&d,color2:&5,symbol:I)%` |
| `%usage_limit%` | Maksymalny limit użyć | `SEND_MESSAGE &7Usage: %usage%/%usage_limit%` |
| `%usage_raw%`, `%usage_limit_raw%` | ExecutableItems, tylko w nazwie i lore przedmiotu: liczba użyć i limit użyć jako zwykłe liczby, więcej informacji poniżej | `lore: ['&7Damage: %math_0_%usage_raw%*2%']` |
| `%durability%` | Wytrzymałość przedmiotu (1.14+) | `SEND_MESSAGE &7Durability left: %durability%` |
| `%max_use_per_day_item%` | Dzienny limit użyć (przedmiot) | Warunek: `part1: '%max_use_per_day_item%'`, `type: PLAYER_NUMBER`, `comparator: SUPERIOR`, `part2: '0'` |
| `%max_use_per_day_activator%` | Dzienny limit użyć (aktywator) | Warunek: `part1: '%max_use_per_day_activator%'`, `type: PLAYER_NUMBER`, `comparator: SUPERIOR`, `part2: '0'` |

**Specjalne:** `%usage_bar(amount:30,color1:&d,color2:&5,symbol:|)%`

![](https://media.ssomar.com/m/docs-img-usage-bar.jpg)
- Tworzy wizualny pasek użyć
- Parametry: amount (liczba segmentów paska), color1 (użyte), color2 (niewykorzystane), symbol

**Surowe placeholdery użyć:** `%usage_raw%` i `%usage_limit_raw%`

- W nazwie i lore ExecutableItem `%usage%` i `%usage_limit%` są dostarczane z niewidocznym tagiem (gdy `isRefreshableClean` jest włączone, co jest domyślne), który pozwala pluginowi później zaktualizować wartość. Wewnątrz placeholdera PlaceholderAPI ten tag psuje wyrażenie, na przykład w `%math_0_%usage%*2%`.
- `%usage_raw%` i `%usage_limit_raw%` zwracają tę samą wartość bez żadnego tagu, więc można ich używać w placeholderach matematycznych PlaceholderAPI: `%math_0_%usage_raw%*2%`.
- Akceptują skrót `+N` / `-N`, tak jak pozostałe placeholdery numeryczne: `%usage_raw%-1`.
- Ograniczenie: ponieważ nie mają tagu, są aktualizowane tylko wtedy, gdy lore jest odbudowywane z configu. Gdy lore przedmiotu pozostaje bez zmian (na przykład po dodaniu do niego linii), wartość zapisana w lore pozostaje taka sama, podczas gdy `%usage%` nadal jest aktualizowany.

## Placeholdery bloku

Placeholdery bloku są dostępne w aktywatorach, w których występuje blok. Gdy blok jest w aktywatorze drugorzędny, zamień `block` na `target_block` (np. `%target_block_x%`).

| Placeholder | Zwraca | Przykład |
|------------|---------|---------|
| `%block%` | Typ bloku (WIELKIMI LITERAMI) | `SEND_MESSAGE &7You broke %block%` |
| `%block_lower%` | Typ bloku (małymi literami) | `SEND_MESSAGE &7You broke %block_lower%` |
| `%block_live%`, `%block_live_lower%` | Aktualny typ bloku | `SEND_MESSAGE &7Current block: %block_live%` |
| `%block_item_material%` | Postać bloku jako przedmiot (uprawy dają nasiona, `WALL_TORCH` daje `TORCH`, `OAK_WALL_SIGN` daje `OAK_SIGN`, `POTTED_DANDELION` daje `DANDELION`…) | Służy do wydawania odpowiedniego przedmiotu dla postawionego bloku |
| `%block_x%`, `%block_y%`, `%block_z%` | Współrzędne (dodaj `_int` dla liczb całkowitych) | `execute at %player% run setblock %block_x_int% %block_y_int%+1 %block_z_int% air` |
| `%blockface%` | Wybrana ściana bloku | `SEND_MESSAGE &7Face: %blockface%` |
| `%block_world%` | Nazwa świata | `execute in <<%block_world%>> run setblock %block_x_int% %block_y_int% %block_z_int% air` |
| `%block_biome%` | Nazwa biomu | Warunek: `part1: '%block_biome%'`, `comparator: EQUALS`, `part2: 'DESERT'` |
| `%block_dimension%` | Typ świata (nether, normal, end) | Warunek: `part1: '%block_dimension%'`, `comparator: EQUALS`, `part2: 'nether'` |
| `%block_spawnertype%` | Typ moba ze spawnera | `SEND_MESSAGE &7Spawner: %block_spawnertype%` |
| `%block_is_ageable%` | Zwraca, czy blok jest typu ageable | Warunek: `part1: '%block_is_ageable%'`, `comparator: EQUALS`, `part2: 'true'` |
| `%block_eb_id%` | ID ExecutableBlock (jeśli dotyczy) | `SEND_MESSAGE &7EB ID: %block_eb_id%` |
| `%block_data%` | Wartość danych bloku | `SEND_MESSAGE &7Block data: %block_data%` |

## Placeholdery pocisku

Placeholdery pocisku są dostępne w aktywatorach, w których występuje pocisk.

| Placeholder | Zwraca | Przykład |
|------------|---------|---------|
| `%projectile%` | Typ pocisku (WIELKIMI LITERAMI) | `SEND_MESSAGE &7You shot a %projectile%` |
| `%projectile_lower_case%` | Typ pocisku (małymi literami) | `SEND_MESSAGE &7You shot a %projectile_lower_case%` |
| `%projectile_name%` | Niestandardowa nazwa pocisku | `SEND_MESSAGE &7Projectile: %projectile_name%` |
| `%projectile_uuid%` | UUID pocisku | Służy do identyfikacji pocisku w komendach opartych na NBT |
| `%projectile_uuid_array%` | UUID pocisku jako `[I;-1288600659,-373273272,-1897203511,898446696]` | Używany wewnętrznie do zapisywania UUID w komendach opartych na NBT |
| `%projectile_x%`, `%projectile_y%`, `%projectile_z%` | Współrzędne | `execute at %player% run summon minecraft:lightning_bolt %projectile_x% %projectile_y% %projectile_z%` |
| `%projectile_world%` | Nazwa świata | `SEND_MESSAGE &7World: %projectile_world%` |
| `%bow_force%` | Siła strzału z łuku (0-1) | Warunek: `part1: '%bow_force%'`, `type: PLAYER_NUMBER`, `comparator: SUPERIOR_OR_EQUALS`, `part2: '0.9'` |

## Placeholdery zmiennych

### Zmienne przedmiotu/bloku

**Zmienne typu String/Number:**
- `%var_X%` - Wartość zmiennej X
- `%var_X_int%` - Wartość całkowita zmiennej X (tylko dla zmiennych typu NUMBER)
- `%var_X_roman%` - Wartość w cyfrach rzymskich (tylko dla zmiennych typu NUMBER)

**Zmienne typu lista:**
- `%var_MYVAR%` - Pełna lista w nawiasach
- `%var_MYVAR_size%` - Liczba elementów
- `%var_MYVAR_contains_VALUE%` - Sprawdza, czy lista zawiera VALUE

Przykład: `ADD_ITEM_LORE &7Defense: %var_defense%`

### Zmienne SCore (globalne / dla gracza)

SCore ma również własny system zmiennych globalnych lub per gracz, niezależny od zmiennych przedmiotu/bloku. Zobacz [SCore Variables](/tools-for-all-plugins-score/score-variables), aby poznać komendy `/score variables`. Po zainstalowaniu [PlaceholderAPI](https://www.spigotmc.org/resources/placeholderapi.6245/) te zmienne są udostępniane jako:
- `%score_variables_<variable-id>%`
- `%score_variables_<variable-id>_int%`
- `%score_variables_<variable-id>_<index>%` (lista, wartość pod indeksem)
- `%score_variables-contains_<variable-name>_<value>%` (lista, wartość logiczna)
- `%score_variables-size_<variable-name>%` (lista, rozmiar)

## Placeholdery cooldownu

Format: `%score_cooldown_{plugin}:{object_id}:{activator_id}%`

| Placeholder | Zwraca | Przykład |
|------------|---------|---------|
| `%score_cooldown_EI:Free_Lottery:activator1%` | Pozostały cooldown aktywatora ExecutableItems | `SEND_MESSAGE &7Cooldown left: %score_cooldown_EI:Free_Lottery:activator1%` |
| `%score_cooldown_EB:MyBlock:activator2%` | Pozostały cooldown aktywatora ExecutableBlocks | `SEND_MESSAGE &7Cooldown left: %score_cooldown_EB:MyBlock:activator2%` |

## Placeholdery matematyczne

Wszystkie numeryczne placeholdery SCore obsługują arytmetykę w linii, bezpośrednio po tagu:
- `%amount%+6` (jeśli `%amount%` = 15, wynik = 21)
- `%amount%-8` (jeśli `%amount%` = 14, wynik = 6)

Do wszystkiego poza pojedynczą operacją `+`/`-` (mnożenie, dzielenie, zagnieżdżone wyrażenia) użyj [placeholdera matematycznego PlaceholderAPI](https://github.com/PlaceholderAPI/PlaceholderAPI/wiki/Placeholders#math) wokół placeholdera SCore:

- `%math_0_(%usage%)*10%` mnoży `%usage%` przedmiotu przez 10.
  - W nazwie lub lore ExecutableItem użyj zamiast tego [`%usage_raw%`](#item-placeholders): `%math_0_(%usage_raw%)*10%`.
- `%math_{score_variables_userLevel}*10%` mnoży zmienną SCore `userLevel` przez 10 (zobacz [Używanie placeholderów PlaceholderAPI w SCore](#using-placeholderapi-placeholders-in-score)).

:::info
Placeholdery SCore są parsowane **przed** placeholderami PlaceholderAPI, więc `%math_...%` zawsze otrzymuje już rozwiązaną wartość SCore.
:::

## Placeholdery narzędziowe i tekstowe

| Placeholder | Zwraca | Przykład |
|------------|---------|---------|
| `%rand:MIN\|MAX%` | Liczba losowa między MIN a MAX | `SEND_MESSAGE &6You rolled %rand:1\|100%` |
| `%timestamp%` | Aktualny znacznik czasu | `SEND_MESSAGE &7Time: %timestamp%` |
| `%activator_id%` | ID bieżącego aktywatora | `SEND_MESSAGE &7Activator: %activator_id%` |
| `%activator_name%` | Nazwa bieżącego aktywatora | `SEND_MESSAGE &7Activator: %activator_name%` |

### Komendy AROUND i NEAREST

Używaj placeholderów gracza/encji z prefiksem `around_target`:
- `%around_target_direction%`
- `%around_target_health%`
- `%around_target_uuid%`
- Jeśli `%around_target%` nie działa, użyj `%around_target::step1%`
- `%around_target_count%`: liczba celów komendy `AROUND` / `MOB_AROUND`, zobacz [AROUND](/tools-for-all-plugins-score/custom-commands/mixed-commands-player-and-entity#around)

Przykład: `AROUND 10 execute at %around_target% run summon lightning_bolt ~ ~ ~ <+> SEND_MESSAGE &cYou got smited!`

### Komendy DAMAGE

| Placeholder | Zwraca | Przykład |
|------------|---------|---------|
| `%score_cmd-damage-boost%` | Aktualny bonus do obrażeń | `SEND_MESSAGE &cDamage boost: %score_cmd-damage-boost%` |
| `%score_cmd-damage-resistance%` | Aktualna odporność na obrażenia | `SEND_MESSAGE &cDamage resistance: %score_cmd-damage-resistance%` |

:::warning
**Attack Charge**: `%player_attack_charge%` resetuje się po wykonaniu komendy DAMAGE, więc sprawdź jego wartość przed użyciem.
:::

### Placeholdery wiadomości/komend

Dla `PLAYER_WRITE_COMMAND` i `PLAYER_SEND_MESSAGE`:

| Placeholder | Zwraca | Przykład |
|------------|---------|---------|
| `%arg0%`, `%arg1%`, `%arg2%` itd. | Poszczególne argumenty komendy | `SEND_MESSAGE &7First argument: %arg0%` |
| `%all_args%` | Wszystkie argumenty | `SEND_MESSAGE &7Args: %all_args%` |
| `%all_args_without_first%` | Wszystkie argumenty oprócz pierwszego | `SEND_MESSAGE &7Args: %all_args_without_first%` |

## Placeholdery zliczające specyficzne dla pluginów

### ExecutableItems

- `%executableitems_checkamount%` - Łączna liczba EI w ekwipunku
- Argumenty (użyj przecinków między wartościami, aby podać wiele wartości):
  - `slot`: Sloty do sprawdzenia. Nie używaj tego argumentu, jeśli chcesz sprawdzić wszystkie sloty.
  - `id`: ID przedmiotu ei, który chcesz sprawdzić.
  - `owner`: Zlicza tylko wtedy, gdy wartość właściciela się zgadza
  - `owneruuid`: Zlicza tylko wtedy, gdy wartość uuid właściciela się zgadza
- Przykłady:
  - `%executableitems_checkamount_slot:0,2,3%` - EI w określonych slotach
  - `%executableitems_checkamount_id:item1,item2_slot:0,2%` - Określone przedmioty w slotach
  - `%executableitems_checkamount_owner:Special70%`

<hr/>

- `%executableitems_checkvar%` - Wartość / łączna wartość zmiennych
- Argumenty (użyj przecinków między wartościami, aby podać wiele wartości):
  - `slot`: Sloty do sprawdzenia. Nie używaj tego argumentu, jeśli chcesz sprawdzić wszystkie sloty.
  - `id`: ID przedmiotu ei, który chcesz sprawdzić.
  - `var`: ID zmiennej, którą chcesz sprawdzić.
- Przykłady:
  - `%executableitems_checkvar_id:star_man_var:defense%`
  - `%executableitems_checkvar_slot:-1,40_var:atk_bonus%`
  - `%executableitems_checkvar_var:defense,bonus_defense%`

<hr/>

- `%executableitems_set_<id>%` <CustomTag type="premium" /> - Liczba elementów [zestawu](/executableitems/configurations/sets-configuration) `<id>`, które nosi gracz
- `%executableitems_set_<id>_tier%` - Najwyższy aktywny poziom zestawu (liczba elementów), `0` jeśli żaden

:::info
- Jeśli pierwsza wykryta wartość zmiennej jest ciągiem znaków, wartość zostanie zwrócona natychmiast.
- Jeśli pozostałe wykryte wartości zmiennej są liczbami, zostaną zsumowane i zwrócona zostanie łączna wartość.
- Obecnie nie obsługuje zmiennych typu lista.
:::

### ExecutableBlocks

- `%executableblocks_checkamount%` - Łączna liczba EB w ekwipunku
- Argumenty (użyj przecinków między wartościami, aby podać wiele wartości):
  - `slot`: Sloty do sprawdzenia. Nie używaj tego argumentu, jeśli chcesz sprawdzić wszystkie sloty.
  - `id`: ID przedmiotu ei, który chcesz sprawdzić.
  - `owner`: Zlicza tylko wtedy, gdy wartość właściciela się zgadza
  - `owneruuid`: Zlicza tylko wtedy, gdy wartość uuid właściciela się zgadza
- Przykłady:
  - `%executableblocks_checkamount_slot:0,2,3%` - EB w określonych slotach
  - `%executableblocks_checkamount_id:block1,block2_slot:0,2%` - Określone bloki w slotach
  - `%executableblocks_checkamount_owner:Special70%`

## Placeholdery specyficzne dla zdarzeń

Te placeholdery są dostępne tylko wewnątrz odpowiadającego im aktywatora zdarzenia.

| Aktywator | Placeholdery |
|-----------|--------------|
| **RAID_TRIGGER** | `%player%`, `%badomenlevel%` |
| **RAID_WAVE** | `%raiders%` (lista UUID) |
| **RAID_FINISH** | `%badomen%`, `%heroes%` (lista UUID) |
| **PLAYER_EXPERIENCE_CHANGE** | `%experience%` |
| **PLAYER_RECEIVE_EFFECT** | `%effect_received%`, `%effect_received_level%`, `%effect_received_duration%` |
| **PLAYER_HIT_ENTITY** | `%critical%` (true/false) |
| **PLAYER_TELEPORT** | `%teleport_cause%` |
| **BROADCAST_MESSAGE** | `%message%`, `%is_async%` |
| **PLUGIN_ENABLE/DISABLE** | `%plugin_name%` |
| **PLAYER_ADVANCEMENT** | `%advancement%` (tylko dla 1.19+) |
| **PLAYER_RECEIVE_HIT_GLOBAL, PLAYER_RECEIVE_HIT_BY_PLAYER, PLAYER_RECEIVE_HIT_BY_ENTITY** | `%last_damage_taken_nonfinal%`, `%last_damage_taken_nonfinal_int%` odnoszą się do surowych otrzymanych obrażeń. `%last_damage_taken_final%`, `%last_damage_taken_final_int%` odnoszą się do obrażeń otrzymanych po uwzględnieniu bonusów obronnych (atrybuty, efekt odporności, zbroja). Tylko bezpośrednie trafienia dają poprawną wartość; otrzymanie trafień od pocisków zwraca 0 |
| **ENTITY_DAMAGE_BY_PLAYER, ENTITY_DAMAGE_BY_ENTITY, ENTITY_DAMAGE_BY_BLOCK** (EE) | `%entity_last_damage_taken_final%`, `%entity_last_damage_taken_final_int%` odnoszą się do obrażeń otrzymanych po uwzględnieniu bonusów obronnych (zbroja, odporność…). ENTITY_DAMAGE_BY_PLAYER daje także `%entity_last_damage_taken_final_with_booster%` i `%entity_last_damage_taken_final_with_booster_int%`, czyli końcowe obrażenia wraz z bonusami do obrażeń |
| **PLAYER_BLOCK_HIT_OF_PLAYER, PLAYER_BLOCK_HIT_OF_ENTITY** | `%damage_blocked_base%`, `%damage_blocked_base_int%` zwraca surowe obrażenia zablokowane przez tarczę |
| **PLAYER_PICKUP_ITEM** (EE) | 1.13+: `%item_type%`, `%item_name%`, `%item_amount%`. 1.14-1.21.3: `%item_cmdata%` (-1, jeśli null). 1.21.4+: `%item_cmdata_s_0%` („null”, jeśli pusty), `%item_cmdata_f_0%` (-1, jeśli pusty) (pierwsza wartość custom model data typu string/float, od 1.21.4+ custom model data jest przechowywane w tablicy) |
| **PLAYER_INVENTORY_CLICK** (EE) | `%is_shift_click%`, `%is_mouse_click%`, `%is_left_click%`, `%is_right_click%`, `%is_keyboard_click%`, `%is_creative_action%`, `%get_action%` ([Wartości enum referencyjne](https://hub.spigotmc.org/javadocs/spigot/org/bukkit/event/inventory/InventoryAction.html)), `%before_slot%`, `%after_slot%`, `%inventory_type%` ([Wartości enum referencyjne](https://hub.spigotmc.org/javadocs/spigot/org/bukkit/event/inventory/InventoryType.html)), `%inventory_title%` (1.21+) |
| **PLAYER_KILL_ENTITY** | `%last_hitter%`: typ moba, który zadał ostatni cios. Przydatne do sprawdzenia, czy ostatni cios zadałeś ty, czy twój wilk, np. `PLAYER`, `WOLF` |

## Używanie placeholderów PlaceholderAPI w SCore

[PlaceholderAPI](https://www.spigotmc.org/resources/placeholderapi.6245/) to jeden z głównych filarów tworzenia przedmiotów i bloków: każdy zainstalowany placeholder PlaceholderAPI (`%vault_eco_balance%`, `%luckperms_prefix%` itd.) można użyć wszędzie, gdzie SCore czyta tekst, z tą samą składnią `%...%`:

- Lore
- Sekcja Commands
- Wiadomości (wszystkie typy wiadomości: wiadomość o cooldownie, wiadomość o niespełnionym warunku, wiadomość o wymaganych rzeczach itd.)
- Zmienne
- itd.

Własne placeholdery SCore są parsowane **przed** placeholderami PlaceholderAPI, więc wyrażenie PAPI może bezpiecznie opakowywać wyrażenie SCore, jak w powyższym przykładzie matematycznym (`%math_{score_variables_userLevel}*10%`).

## Powiązana dokumentacja

- [PlaceholderAPI](https://www.spigotmc.org/resources/placeholderapi.6245/)
- [SCore Variables](/tools-for-all-plugins-score/score-variables)
- [Compatible Plugins](/tools-for-all-plugins-score/compatible-plugins)
- [Placeholder Conditions](/tools-for-all-plugins-score/custom-conditions/placeholder-conditions)

## Pytania ?

**Czy SCore jest kompatybilny z PlaceholderAPI?**
Tak. Każdy placeholder PlaceholderAPI działa w lore, komendach, wiadomościach i zmiennych w ExecutableItems, ExecutableBlocks i ExecutableEvents. Własne placeholdery SCore są parsowane jako pierwsze, więc obie składnie można łączyć w jednej linii bez konfliktu.

**Czy mogę wykonywać obliczenia za pomocą placeholderów?**
Proste zwiększanie/zmniejszanie działa bezpośrednio: `%amount%+6` lub `%amount%-8`. W przypadku mnożenia, dzielenia lub zagnieżdżonych wyrażeń opakuj placeholder SCore w placeholder matematyczny PlaceholderAPI, np. `%math_0_(%usage%)*10%`.

**Jak użyć placeholdera PlaceholderAPI w komendzie ExecutableItems?**
Zapisz go dokładnie tak jak każdy placeholder SCore, w linii w ciągu komendy, na przykład `SEND_MESSAGE &7Balance: %vault_eco_balance%`. Działa w komendach, warunkach, lore i każdym typie wiadomości, bez dodatkowej konfiguracji poza zainstalowaniem PlaceholderAPI i pluginu źródłowego.

**Jaka jest różnica między `%var_X%` a `%score_variables_X%`?**
`%var_X%` odczytuje zmienną przypisaną do przedmiotu/bloku, zapisaną bezpośrednio w tym ExecutableItem lub ExecutableBlock. `%score_variables_<id>%` odczytuje globalną zmienną SCore lub zmienną per gracz, zarządzaną za pomocą `/score variables` i udostępnianą przez PlaceholderAPI.

**Dlaczego `%around_target%` czasami nie działa?**
W niektórych aktywatorach cel nie jest rozwiązywany przy pierwszym odwołaniu. Użyj zamiast tego `%around_target::step1%`, co jest udokumentowanym rozwiązaniem zastępczym dla komend AROUND/NEAREST.
