---
description: >-
  Dowiedz się, jak tworzyć niestandardowe dropy z mobów, graczy i bloków za
  pomocą aktywatorów i komend w pluginie ExecutableItems.
source_hash: 53c8b7deae5be6f3
translated_at: '2026-12-08T14:06:15.504Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
# Niestandardowe dropy

:::danger
TEN PORADNIK DOTYCZY EXECUTABLEITEMS, CO OZNACZA, ŻE **TE DROPY NIE DZIAŁAJĄ GLOBALNIE**, DZIAŁAJĄ TYLKO WTEDY, GDY MASZ EXECUTABLEITEM W EKWIPUNKU.

\
JEŚLI CHCESZ STWORZYĆ GLOBALNY NIESTANDARDOWY DROP, UŻYJ **EXECUTABLEEVENTS**
:::

Jeśli chcesz stworzyć niestandardowe dropy, najpierw musimy wiedzieć, jaki to typ dropu. Oba zostaną wyjaśnione:

## Dropy z jednostek

Użyj aktywatora PLAYER\_KILL\_ENTITY lub PLAYER\_KILL\_PLAYER, a w komendach możesz użyć:

* Komend EI do upuszczania przedmiotów
  * DROPEXECUTABLEITEM
  * DROPEXECUTABLEBLOCK
  * DROPITEM
* Komend vanilla do upuszczania przedmiotów
  * Dobrym przykładem jest danie głowy (HEAD) gracza
    * execute at %player% run summon item %target\_x\_int% %target\_y\_int% %target\_z\_int%  \{Item:\{id:"player\_head",Count:1b,tag:\{SkullOwner:"%target%"\\}\}\}

:::info
Nie zapomnij, że jeśli chcesz, aby ta komenda nie działała w 100%, możesz nadać jej szanse! Sprawdź wiki, gdzie jest to już wyjaśnione ^^
:::

## Dropy z bloków

Użyj aktywatora PLAYER\_BREAK\_BLOCK, a w komendach możesz użyć:

* Komend EI do upuszczania przedmiotów
  * DROPEXECUTABLEITEM
  * DROPEXECUTABLEBLOCK
  * DROPITEM
* Komend vanilla do upuszczania przedmiotów
  * Komenda vanilla do upuszczenia więcej niż jednego zniszczonego przedmiotu (ten przykład daje 2 dodatkowe przedmioty, możesz to zrandomizować, używając zamiast „2” placeholdera RNG)
    * execute at %player% run summon minecraft\:item %block\_x\_int% %block\_y\_int% %block\_z\_int% \{Item:\{id:"minecraft:%block\_item\_material\_lower%",Count:2b\\}\}

:::info
Nie zapomnij, że jeśli chcesz, aby ta komenda nie działała w 100%, możesz nadać jej szanse! Sprawdź wiki, gdzie jest to już wyjaśnione ^^
:::
