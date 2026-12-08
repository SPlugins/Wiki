---
description: >-
  Zjisti, jak v ExecutableItems vytvořit vlastní dropy z entit a bloků pomocí
  aktivátorů, EI příkazů a vanilla příkazů s ukázkami.
source_hash: 53c8b7deae5be6f3
translated_at: '2026-12-08T14:40:21.979Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
# Vlastní dropy

:::danger
TENTO NÁVOD JE PRO EXECUTABLEITEMS, TO ZNAMENÁ, ŽE **TYTO DROPY NEFUNGUJÍ GLOBÁLNĚ**, FUNGUJÍ POUZE TEHDY, KDYŽ MÁŠ V INVENTÁŘI EXECUTABLEITEM.

\
POKUD CHCEŠ VYTVOŘIT GLOBÁLNÍ VLASTNÍ DROP, POUŽIJ **EXECUTABLEVENTS**
:::

Pokud chceš vytvořit vlastní dropy, nejdřív musíme vědět, o jaký typ dropu jde. Vysvětlíme oba:

## Dropy z entit

Použij aktivátor PLAYER\_KILL\_ENTITY nebo PLAYER\_KILL\_PLAYER a v příkazech můžeš použít buď:

* EI příkazy pro vypuštění předmětů
  * DROPEXECUTABLEITEM
  * DROPEXECUTABLEBLOCK
  * DROPITEM
* Vanilla příkazy pro vypuštění předmětů
  * Dobrým příkladem je vypuštění HEAD hráče (PLAYER)
    * execute at %player% run summon item %target\_x\_int% %target\_y\_int% %target\_z\_int%  \{Item:\{id:"player\_head",Count:1b,tag:\{SkullOwner:"%target%"\\}\}\}

:::info
Nezapomeň, že pokud chceš, aby tento příkaz nefungoval na 100 %, můžeš mu dát šance! Stačí se podívat do wiki, tam už je to vysvětleno ^^
:::

## Dropy z bloků

Použij aktivátor PLAYER\_BREAK\_BLOCK a v příkazech můžeš použít buď:

* EI příkazy pro vypuštění předmětů
  * DROPEXECUTABLEITEM
  * DROPEXECUTABLEBLOCK
  * DROPITEM
* Vanilla příkazy pro vypuštění předmětů
  * Vanilla příkaz pro vypuštění více než jednoho rozbitého předmětu (tento příklad dává 2 předměty navíc, můžeš to zrandomizovat tak, že místo „2“ použiješ RNG placeholder)
    * execute at %player% run summon minecraft\:item %block\_x\_int% %block\_y\_int% %block\_z\_int% \{Item:\{id:"minecraft:%block\_item\_material\_lower%",Count:2b\\}\}

:::info
Nezapomeň, že pokud chceš, aby tento příkaz nefungoval na 100 %, můžeš mu dát šance! Stačí se podívat do wiki, tam už je to vysvětleno ^^
:::
