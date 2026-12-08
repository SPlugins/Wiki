---
description: >-
  Dowiedz się, jak działa typeTarget w ExecutableItems: ograniczenie aktywatora
  do kliknięć w powietrze lub w blok (ONLY_AIR, ONLY_BLOCK).
source_hash: d1859a42c6017172
translated_at: '2026-12-08T14:11:26.753Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
### typeTarget

* Info: Funkcja, która ogranicza aktywator tak, aby był aktywowany/wyzwalany tylko wtedy, gdy zdarzenie wystąpiło przy określonym typie kliknięcia
  * typeTarget
    * ONLY\_AIR: Ogranicza aktywator tak, aby był aktywowany/wyzwalany tylko wtedy, gdy zdarzenie wystąpiło przy kliknięciu wyłącznie w powietrze, czyli jeśli klikniesz w blok, aktywator nie zostanie wyzwolony. Nie daj się zmylić! Możesz pomyśleć: co się stanie, jeśli klikniesz w gracza? To przecież nie jest blok, więc to „powietrze”. Cóż... to zdarzenie jest poza instancją aktywatorów typu PLAYER\_(CLICK), jest ono instancją PLAYER\_CLICK\_ON\_PLAYER, więc aktywator również się nie wyzwoli, ponieważ musi to być instancja PLAYER\_(CLICK).
    * ONLY\_BLOCK: Ogranicza aktywator tak, aby był aktywowany/wyzwalany tylko wtedy, gdy zdarzenie wystąpiło przy kliknięciu wyłącznie w blok. Oznacza to, że jeśli klikniesz w powietrze, aktywator nie zostanie wyzwolony.
      * Ta funkcja sprawia, że aktywator staje się aktywatorem typu instancji bloku, więc będzie miał blockCommands.
    * NO\_TYPE\_TARGET: Nie ogranicza aktywatora pod względem typu kliknięcia, oba typy będą akceptowane: kliknięcia w powietrze i kliknięcia w blok.
* Example: 

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    option: YOUR_ACTIVATOR_WITH_CLICK # replace that with the correct activator name
    typeTarget: NO_TYPE_TARGET
    playerCommands: []
```

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    option: YOUR_ACTIVATOR_WITH_CLICK # replace that with the correct activator name
    typeTarget: ONLY_BLOCK
    playerCommands: []
    blockCommands: [] # Added because of typeTarget: ONLY_BLOCK which enables the instance of the activator to block instance
```
