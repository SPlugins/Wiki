---
description: >-
  Zjisti, jak funkce detailedDamageCauses v ExecutableItems umožňuje použít typ
  přijatého nebo způsobeného poškození jako podmínku aktivátoru.
source_hash: 2b07f0e42975b7ba
translated_at: '2026-12-08T14:43:57.708Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
### detailedDamageCauses

* Info: Funkce pro aktivátory, které souvisejí s poškozením. Zde můžeš jako podmínku vybrat typ poškození, které je přijato nebo způsobeno, podle toho, jaký aktivátor používáš.
* Příklad:

```yaml
activators:
  activator1: # Activator ID, you can create as many activator on the activators list    
    option: YOUR_ACTIVATOR_WITH_DAMAGES # replace that with the correct activator name
    detailedDamageCauses:
    - ENTITY_EXPLOSION
```
