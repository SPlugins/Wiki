---
description: >-
  Dowiedz się, jak opcja detailedClick ogranicza działanie aktywatora do
  kliknięcia prawym lub lewym przyciskiem myszy w pluginie ExecutableItems.
source_hash: cbb8e21c8345cc14
translated_at: '2026-12-08T14:09:53.651Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
### detailedClick

* Info: Funkcja, która sprawia, że trigger aktywatora zadziała tylko wtedy, gdy w zdarzeniu wystąpi odpowiednie kliknięcie.
  * detailedClick
    * RIGHT: Ogranicza działanie aktywatora tylko do zdarzeń wywołanych prawym kliknięciem
    * LEFT: Ogranicza działanie aktywatora tylko do zdarzeń wywołanych lewym kliknięciem
    * RIGHT\_OR\_LEFT: Nie ogranicza typu kliknięcia dla tego aktywatora, dopuszcza zarówno prawe, jak i lewe kliknięcie.
* Przykład: 

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    option: YOUR_ACTIVATOR_WITH_CLICK # replace that with the correct activator name
    detailedClick: LEFT
```
