---
description: >-
  Dowiedz się, jak działa detailedDamageCauses w ExecutableItems: warunek
  wybierający typ obrażeń zadanych lub otrzymanych w aktywatorach.
source_hash: 2b07f0e42975b7ba
translated_at: '2026-12-08T14:10:05.012Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
### detailedDamageCauses

* Info: Funkcja dla aktywatorów związanych z obrażeniami. Pozwala wybrać jako warunek typ obrażeń, które są otrzymywane lub zadawane, w zależności od używanego aktywatora.
* Przykład:

```yaml
activators:
  activator1: # Activator ID, you can create as many activator on the activators list    
    option: YOUR_ACTIVATOR_WITH_DAMAGES # replace that with the correct activator name
    detailedDamageCauses:
    - ENTITY_EXPLOSION
```
