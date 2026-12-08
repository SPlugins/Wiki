---
description: >-
  Vysvětluje možnosti targetItemCommands a detailedTargetItems pro aktivátory v
  pluginu ExecutableItems: příkazy pro předmět a filtr cílových předmětů.
source_hash: 3f72eb20362123f8
translated_at: '2026-12-08T14:45:00.366Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
import CustomTag from '@site/src/components/CustomTag';

### targetItemCommands

* Info: Item commands je seznam příkazů, které se spustí pro předmět, když se aktivuje aktivátor.
  * To znamená, že pokud obsahuje příkaz SCore, například MODIFY_ITEM_DURABILITY modification:-50000, předmět ztratí 50000 odolnosti.
    * Vlastní [Target item commands](/tools-for-all-plugins-score/custom-commands/item-commands) dostupné ze SCore
* Příklad:

```yaml
activators:  
  activator1: # Activator ID, you can create as many activators on the activator    
    option: YOUR_ACTIVATOR_WITH_AN_ITEM # replace that with the correct activator name
    targetItemCommands:
    - MODIFY_ITEM_DURABILITY modification:-50
```

### detailedTargetItems

* Info: U aktivátorů, které zahrnují předmět, můžeš pomocí této funkce jako podmínku vybrat typ předmětů, pro které se aktivátor spustí.
  * Můžeš vybrat vanilla předmět z Minecraftu, například:
    * "STONE"
  * Můžeš vybrat vanilla předmět z Minecraftu s NBT, například:
    *  `DIRT{CUSTOMMODELDATA:5}`
  * Předměty můžeš zakázat pomocí !, například:
    * "!TORCH"
* Příklad:

```yaml
activators:
  activator3: # Activator ID, you can create as many activator on the activators list  
    option: YOUR_ACTIVATOR_WITH_AN_ITEM # replace that with the correct activator name
    detailedTargetItems:
      items:
      - DIRT{CUSTOMMODELDATA:5}
      - !TORCH
      cancelEventIfNotValid: false
      messageIfNotValid: '&4&l[Error] &cthe item is not correct !'
```
