---
description: >-
  Dowiedz się, jak funkcja detailedInput w ExecutableItems ogranicza triggery
  aktywatora do zdarzeń z właściwym wejściem gracza, np. LEFT_PRESS czy
  JUMP_RELEASE.
source_hash: e1ff368111ad4dd5
translated_at: '2026-12-08T14:10:33.428Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
import CustomTag from '@site/src/components/CustomTag';

### detailedInput

* Info: Funkcja, która ogranicza triggery aktywatora tylko do sytuacji, gdy w zdarzeniu bierze udział właściwe wejście (input).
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

* Przykład: 

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    option: PLAYER_INPUT
    detailedInputk: FORWARD_PRESS
```
