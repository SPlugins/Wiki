---
description: >-
  Zjisti, jak funkce detailedInput v ExecutableItems omezí spuštění aktivátoru
  jen na konkrétní vstup, například stisk nebo uvolnění klávesy.
source_hash: e1ff368111ad4dd5
translated_at: '2026-12-08T14:44:29.959Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
import CustomTag from '@site/src/components/CustomTag';

### detailedInput

* Info: Funkce, která omezuje spuštění triggerů aktivátoru pouze na případ, kdy se v události vyskytuje správný vstup.
  * detailedClick
    * LEFT_PRESS
    * LEFT_RELEASE
    * RIGHT_PRESS
    * RIGHT_RELEASE
    * FORWARD_PRESS
    * FORWARD_RELEASE
    * BACKWARD_PRESS
    * BACKWARD_RELEASE
    * JUMP_PRESS
    * JUMP_RELEASE
    * SNEAK_PRESS
    * SNEAK_RELEASE
    * SPRINT_PRESS
    * SPRINT_RELEASE

* Příklad: 

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    option: PLAYER_INPUT
    detailedInputk: FORWARD_PRESS
```
