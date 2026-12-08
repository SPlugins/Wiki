---
description: >-
  Dowiedz się, jak uruchamiać komendy vanilla wymagające pozycji w
  ExecutableItems oraz jak używać placeholderów bloku, encji i pocisku.
source_hash: d71f76eefdb64af0
translated_at: '2026-12-08T14:10:27.996Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
<iframe width="560" height="315" src="https://www.youtube.com/embed/cYtk6Z8O2-c" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>

Możliwe, że w swoim ExecutableItem użyjesz komend vanilla, które **wymagają pozycji**, takich jak:

* playsound..
* summon..
* particle..
* effect..
* itp.

Jeśli tak jest, wyjaśnimy Ci coś: wszystkie komendy w sekcji komend są uruchamiane przez konsolę, więc gdy wpiszesz "summon zombie \~ \~ \~", ta komenda zostanie uruchomiona z pozycji "0,0,0" w domyślnym świecie. 

Aby tego uniknąć, musisz dodać "**execute at %player% run**" przed komendą, co wymusi uruchomienie komendy ze współrzędnych, na których znajduje się gracz.

Na przykład:

```
❌ run summon tnt ~ ~ ~
✅ execute at %player% run summon tnt ~ ~ ~

❌ playsound minecraft:ambient.cave master %player% ~ ~ ~ 1 1
✅ execute at %player% run playsound minecraft:ambient.cave master %player% ~ ~ ~ 1 1
```

```
❌ particle minecraft:flame ~ ~ ~ 1 1 1 0 10
✅ execute at %player% run particle minecraft:flame ~ ~ ~ 1 1 1 0 10
```

✅ effect give %player% speed 15 1

✅ execute at %player% run setblock ~ ~ ~ stone

✅ execute at %player% run fill ~1 ~1 ~1 ~-1 ~-1 ~-1 stone replace air

✅execute at %player% run tellraw %player% \{"text":"hi"\}
✅execute at %player% run tellraw @a \{"text":"hi"\}

To są szczególne wyjątki, czyli placeholdery lub inne elementy ogólne, które działają tylko w określonych warunkach.

### Placeholdery bloku
Jeśli aktywator, którego używasz, jest **powiązany z blokiem** (jeśli nie wiesz, o co chodzi, sprawdź GUI lub podstawowy poradnik), możesz używać [**placeholderów bloku**](/docs/tools-for-all-plugins-score/placeholders.md#placeholders#-block-placeholders) w komendach, takich jak:

```
execute at %player% run setblock %block_x% %block_y% %block_z% stone

execute at %player% run fill %block_x% %block_y% %block_z% %block_x% 255 %block_z% stone

execute in <<%block_world%>> positioned %block_x% %block_y% %block_z% run summon tnt ~ ~ ~
```

### Placeholdery encji
Jeśli aktywator jest **powiązany z encją** (jeśli nie wiesz, o co chodzi, sprawdź GUI lub podstawowy poradnik), możesz używać [placeholderów encji](/docs/tools-for-all-plugins-score/placeholders.md#placeholders#-entity-placeholders) w komendach, takich jak:

```
execute at %entity_uuid% run particle flame ~ ~ ~ 1 1 1 50 0
execute at %player% run setblock %entity_x% %entity_y% %entity_z% stone
execute run effect give %entity_uuid% strength 10 10
```

### Placeholdery pocisku
Jeśli aktywator jest **powiązany z pociskiem** (jeśli nie wiesz, o co chodzi, sprawdź GUI lub podstawowy poradnik), możesz używać [placeholderów pocisku](/docs/tools-for-all-plugins-score/placeholders.md#placeholders#-projectile-placeholders) w komendach, takich jak:

```
execute at %projectile_uuid% run particle flame ~ ~ ~ 1 1 1 50 0
execute at %player% run setblock %projectile_x% %projectile_y% %projectile_z% stone
```

:::tip
Kompatybilność „multi-world” dla komend vanilla.

* `execute in <<NAME`_`OF`_`YOUR_WORLD>> run ...`

Przykład: chcesz przywołać Zombie w świecie SsomarWorld:

* `execute in <<SsomarWorld>> run summon zombie 100 50 100`

Przykład z placeholderem`:`

* `execute in <<%player_world%>> run summon zombie 100 50 100`
* `execute in <<%block_world%>> run particle firework %block_x% %block_y% %block_z% 1 1 1 0.2 20`
:::
