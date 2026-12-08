---
description: >-
  Zjisti, jak funkce detailedEffects v pluginu ExecutableItems umožňuje spustit
  aktivátor podle typu zapojeného efektu, včetně příkladu konfigurace.
source_hash: 064a6b682a182425
translated_at: '2026-12-08T14:44:10.543Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
### detailedEffects

* Info: Funkce pro aktivátory, které souvisejí s efekty. Zde můžeš jako podmínku vybrat typ zapojeného efektu, který aktivátor spustí.
* Příklad:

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
