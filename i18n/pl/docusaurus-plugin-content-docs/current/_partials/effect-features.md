---
description: >-
  Dowiedz się, jak działa funkcja detailedEffects w aktywatorach z efektami i
  jak wybrać typ efektu jako warunek w ExecutableItems.
source_hash: 064a6b682a182425
translated_at: '2026-12-08T14:10:19.385Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
### detailedEffects

* Info: Funkcja dla aktywatorów związanych z efektami. Pozwala wybrać jako warunek typ efektu, który ma uruchomić aktywator.
* Przykład:

```yaml
activators:
  activator1: # Activator ID, you can create as many activator on the activators list    
    option: YOUR_ACTIVATOR_WITH_EFFECT # replace that with the correct activator name
    detailedEffects:
      effects:
      - SPEED
      cancelEventIfNotValid: true
      messageIfNotValid: '&cYou cant use the activator since you dont meet the effect
        condition'
```
