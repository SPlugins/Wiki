---
description: >-
  Popis parametru desactiveDrops, který povolí nebo zakáže vanilla loot při
  ničení bloků nebo zabíjení mobů. Patří k pluginu ExecutableItems.
source_hash: 8065c44e1f6b0b11
translated_at: '2026-12-08T14:44:09.049Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
### desactiveDrops

* Info: Boolean hodnota, která povoluje nebo zakazuje vypadávání vanilla lootu při ničení bloků nebo zabíjení mobů. Protože jde o vanilla dropy, vlastní dropy z vlastních mobů, např. (MythicMobs), tím nejsou ovlivněny.
* Example: 

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    option: YOUR_ACTIVATOR_WITH_DROP # replace that with the correct activator name
    desactiveDrops: true
```
