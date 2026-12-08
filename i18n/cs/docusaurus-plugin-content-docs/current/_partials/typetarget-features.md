---
description: >-
  Funkce typeTarget omezuje aktivátor podle typu kliknutí: do vzduchu, na blok,
  nebo bez omezení. Vysvětlení možností v pluginu ExecutableItems.
source_hash: d1859a42c6017172
translated_at: '2026-12-08T14:45:23.241Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
### typeTarget

* Info: Funkce, která omezuje aktivátor tak, aby se aktivoval/spustil jen tehdy, když událost nastala s určitým typem kliknutí
  * typeTarget
    * ONLY\_AIR: Omezuje aktivátor tak, aby se aktivoval/spustil jen tehdy, když událost nastala při kliknutí pouze do vzduchu, což znamená, že pokud jsi klikl na blok, aktivátor se nespustí. Nenech se zmást! Můžeš si říct: co se stane, když kliknu na hráče? To přece není blok, takže je to „vzduch“. No, to je dokonce mimo instanci aktivátorů typu PLAYER\_(CLICK), tato událost je instancí PLAYER\_CLICK\_ON\_PLAYER, takže se aktivátor také nespustí, musí jít o instanci PLAYER\_(CLICK).
    * ONLY\_BLOCK: Omezuje aktivátor tak, aby se aktivoval/spustil jen tehdy, když událost nastala při kliknutí pouze na blok. To znamená, že pokud jsi klikl do vzduchu, aktivátor se nespustí.
      * Tato funkce z aktivátoru dělá aktivátor typu instance bloku, takže bude mít blockCommands.
    * NO\_TYPE\_TARGET: Neomezuje aktivátor podle typu kliknutí, přijmou se oba typy, kliknutí do vzduchu i kliknutí na blok.
* Příklad: 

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
