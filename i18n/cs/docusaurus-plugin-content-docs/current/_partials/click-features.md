---
description: >-
  Zjisti, jak funkce detailedClick omezuje aktivátor na pravé, levé nebo obě
  kliknutí, včetně příkladu konfigurace pro plugin ExecutableItems.
source_hash: cbb8e21c8345cc14
translated_at: '2026-12-08T14:43:43.209Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
### detailedClick

* Info: Funkce, která omezuje spuštění triggerů aktivátoru pouze na případy, kdy se události účastní správný klik.
  * detailedClick
    * RIGHT: Omezí aktivátor tak, aby fungoval pouze tehdy, když událost nastala pravým klikem
    * LEFT: Omezí aktivátor tak, aby fungoval pouze tehdy, když událost nastala levým klikem
    * RIGHT\_OR\_LEFT: Neomezuje typ kliku pro tento aktivátor, povolí pravý i levý klik.
* Příklad: 

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    option: YOUR_ACTIVATOR_WITH_CLICK # replace that with the correct activator name
    detailedClick: LEFT
```
