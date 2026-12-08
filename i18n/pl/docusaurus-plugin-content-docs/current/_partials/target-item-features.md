---
description: >-
  Dowiedz się, jak działają opcje targetItemCommands i detailedTargetItems
  aktywatora w ExecutableItems: komendy przedmiotu i wybór przedmiotów
  docelowych.
source_hash: 3f72eb20362123f8
translated_at: '2026-12-08T14:10:58.986Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
import CustomTag from '@site/src/components/CustomTag';

### targetItemCommands

* Info: Item commands to lista komend, które są wykonywane dla przedmiotu, gdy aktywator zostanie wywołany.
  * Oznacza to, że jeśli przedmiot ma komendę SCore, na przykład MODIFY_ITEM_DURABILITY modification:-50000, jego wytrzymałość zostanie zmniejszona o 50000.
    * Niestandardowe [Target item commands](/tools-for-all-plugins-score/custom-commands/item-commands) dostępne w SCore
* Przykład:

```yaml
activators:  
  activator1: # Activator ID, you can create as many activators on the activator    
    option: YOUR_ACTIVATOR_WITH_AN_ITEM # replace that with the correct activator name
    targetItemCommands:
    - MODIFY_ITEM_DURABILITY modification:-50
```

### detailedTargetItems

* Info: W aktywatorach, które dotyczą przedmiotu, możesz za pomocą tej funkcji wybrać jako warunek typ przedmiotów, dla których aktywator ma się wywołać.
  * Możesz wybrać zwykły przedmiot z Minecraft, na przykład:
    * "STONE"
  * Możesz wybrać zwykły przedmiot z Minecraft z NBT, na przykład:
    *  `DIRT{CUSTOMMODELDATA:5}`
  * Możesz dodać przedmioty do czarnej listy za pomocą !, na przykład:
    * "!TORCH"
* Przykład:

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
