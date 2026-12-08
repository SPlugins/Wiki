---
description: >-
  Opis parametru desactiveDrops w ExecutableItems: wartość boolean, która włącza
  lub blokuje vanillowe dropy przy niszczeniu bloków i zabijaniu mobów.
source_hash: 8065c44e1f6b0b11
translated_at: '2026-12-08T14:10:11.695Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
### desactiveDrops

* Info: Wartość boolean, która pozwala lub uniemożliwia wypadanie vanillowego lootu przy niszczeniu bloków lub zabijaniu mobów. Ponieważ chodzi o vanillowe dropy, niestandardowe dropy z niestandardowych mobów, np. (MythicMobs), nie zostaną tym naruszone.
* Przykład: 

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    option: YOUR_ACTIVATOR_WITH_DROP # replace that with the correct activator name
    desactiveDrops: true
```
