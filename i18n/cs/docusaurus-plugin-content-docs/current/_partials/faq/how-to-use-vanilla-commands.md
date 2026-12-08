---
description: >-
  Zjisti, jak v ExecutableItems správně používat vanilla příkazy s pozicí
  (summon, particle, effect) a placeholdery bloků, entit a projektilů.
source_hash: d71f76eefdb64af0
translated_at: '2026-12-08T14:44:24.722Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
<iframe width="560" height="315" src="https://www.youtube.com/embed/cYtk6Z8O2-c" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>

Je možné, že ve svém ExecutableItem budeš používat vanilla příkazy, které **potřebují pozici**, například:

* playsound..
* summon..
* particle..
* effect..
* atd.

Pokud tomu tak je, vysvětlíme ti jednu věc: všechny příkazy v sekci příkazů spouští konzole, takže když napíšeš "summon zombie \~ \~ \~", tento příkaz se spustí z pozice "0,0,0" ve výchozím světě.

Abys tomu zabránil, musíš před příkaz přidat "**execute at %player% run**", což vynutí spuštění příkazu ze souřadnic, na kterých se hráč nachází.

Například:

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

Jedná se o speciální výjimky, tedy placeholdery nebo obecné věci, které fungují jen za určitých podmínek.

### Block placeholders
Pokud je aktivátor, který používáš, **spojený s blokem** (pokud nevíš, o čem mluvíme, prozkoumej GUI nebo si projdi základní tutoriál), můžeš v příkazech použít [**placeholdery bloků**](/docs/tools-for-all-plugins-score/placeholders.md#placeholders#-block-placeholders), například:

```
execute at %player% run setblock %block_x% %block_y% %block_z% stone

execute at %player% run fill %block_x% %block_y% %block_z% %block_x% 255 %block_z% stone

execute in <<%block_world%>> positioned %block_x% %block_y% %block_z% run summon tnt ~ ~ ~
```

### Entity placeholders
Pokud je aktivátor **spojený s entitou** (pokud nevíš, o čem mluvíme, prozkoumej GUI nebo si projdi základní tutoriál), můžeš v příkazech použít [placeholdery entit](/docs/tools-for-all-plugins-score/placeholders.md#placeholders#-entity-placeholders), například:

```
execute at %entity_uuid% run particle flame ~ ~ ~ 1 1 1 50 0
execute at %player% run setblock %entity_x% %entity_y% %entity_z% stone
execute run effect give %entity_uuid% strength 10 10
```

### Projectile placeholders
Pokud je aktivátor **spojený s projektilem** (pokud nevíš, o čem mluvíme, prozkoumej GUI nebo si projdi základní tutoriál), můžeš v příkazech použít [placeholdery projektilů](/docs/tools-for-all-plugins-score/placeholders.md#placeholders#-projectile-placeholders), například:

```
execute at %projectile_uuid% run particle flame ~ ~ ~ 1 1 1 50 0
execute at %player% run setblock %projectile_x% %projectile_y% %projectile_z% stone
```

:::tip
Kompatibilita "Multi-world" pro vanilla příkazy.

* `execute in <<NAME`_`OF`_`YOUR_WORLD>> run ...`

Příklad: chceš vyvolat Zombie ve světě SsomarWorld:

* `execute in <<SsomarWorld>> run summon zombie 100 50 100`

Příklad s placeholderem`:`

* `execute in <<%player_world%>> run summon zombie 100 50 100`
* `execute in <<%block_world%>> run particle firework %block_x% %block_y% %block_z% 1 1 1 0.2 20`
:::
