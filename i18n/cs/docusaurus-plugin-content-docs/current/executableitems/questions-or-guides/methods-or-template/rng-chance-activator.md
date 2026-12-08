---
description: >-
  Zjisti, jak v ExecutableItems vytvořit aktivátor s náhodnou šancí pomocí RNG a
  PlaceholderAPI, například pro úhyb před zásahem.
source_hash: e2c9077e189d3702
translated_at: '2026-12-08T14:42:21.083Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
# RNG Chance aktivátor

No jo, před časem jsem chtěl NINJA Armor a nápad byl... některé zásahy se vykryjí a jiné ne, ale jak udělat ten úhyb? Po dlouhém přemýšlení vznikla tahle metoda, tak si ji vysvětlíme.

:::info
Tento tutoriál se bude vztahovat k výše uvedenému příkladu, ale cílem je pochopit podstatu metody a použít ji podle svých představ.
:::

### Vytvořme předmět

:::info
Samotný **předmět** vyžaduje premium verzi + PlaceholderAPI + RNG Expansion
:::

![](https://media.ssomar.com/m/docs-img-image-204.png)

* Po přidání názvu, lore a materiálu...

![](https://media.ssomar.com/m/docs-img-image-237.png)

### Vytvořme aktivátor, který způsobí kouzlo

* Nejprve je tedy nápad vytvořit RECEIVE\_HIT\_BY\_GLOBAL a použít cancel event.

<img src="https://media.ssomar.com/m/docs-img-imgur-ywpudsl.png" alt="" />

<img src="https://media.ssomar.com/m/docs-img-imgur-qj9rwav.png" alt="" />

<img src="https://media.ssomar.com/m/docs-img-imgur-tpgpdss.png" alt="" />

<img src="https://media.ssomar.com/m/docs-img-imgur-yi878ll.png" alt="" />

<img src="https://media.ssomar.com/m/docs-img-imgur-4wtkxti.png" alt="" />

<img src="https://media.ssomar.com/m/docs-img-imgur-bw6zczo.png" alt="" />

* Nyní tedy ruší KAŽDÝ přijatý zásah. Aby se někdy zrušil a někdy ne, musíme zařídit, aby se samotný aktivátor spouštěl jen někdy, proto přidáme podmínku související s RNG. Podstata je v tom, že se vybere náhodné číslo mezi 1 a 4 a pokud se rovná 1, aktivátor se spustí. Má tedy pravděpodobnost 25%, což je přesně ta pravděpodobnost, kterou chceme, tak ji přidejme.
*

    <img src="https://media.ssomar.com/m/docs-img-imgur-riqfiao.png" alt="" />

<img src="https://media.ssomar.com/m/docs-img-imgur-6q81hpl.png" alt="" />

PLAYER\_NUMBER

![](https://media.ssomar.com/m/docs-img-image-178.png)

A do první části přidáme „%rng\_1,4%“ (to vyžaduje PlaceholderAPI a RNG Expansion)

![](https://media.ssomar.com/m/docs-img-image-111.png)

EQUALS

![](https://media.ssomar.com/m/docs-img-image-175.png)

„1“ (protože chceme, aby se spustil jen tehdy, když se náhodné číslo mezi 1 a 4 rovná 1)

![](https://media.ssomar.com/m/docs-img-image-224.png)

A předmět je hotový

:::info
PRO ÚČELY LADĚNÍ PŘIDÁM, ŽE AKTIVÁTOR ŘÍKÁ „dodge“ A POKUD SE PLACEHOLDER NESHODUJE, ŘÍKÁ „didn't dodge“.\
\
Takže jakmile to otestujeme, poznáme, jestli to funguje správně.
:::

![](https://media.ssomar.com/m/docs-img-image-378.png)

A povedlo se, aktivátor se spustí jen 1 ze 4 případů.

Pokud máš nějaké otázky, klidně se zeptej na Discordu EI, měj se hezky :P

## Jak nastavit správné hodnoty pro požadované procento

<iframe width="560" height="315" src="https://www.youtube.com/embed/jXTDlqoE8dc" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
