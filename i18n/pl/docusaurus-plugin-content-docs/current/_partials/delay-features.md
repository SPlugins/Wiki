---
description: >-
  Dowiedz się, jak delay i delayTick zmieniają odstęp między uruchomieniami
  pętli aktywatora w ExecutableItems, w sekundach lub tickach.
source_hash: 492c3c387bf91ea2
translated_at: '2026-12-08T14:10:15.741Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
### delay i delayTick

* Info: Funkcje aktywatora, które zmieniają odstęp czasu, w jakim ten aktywator się uruchamia, i wpływają na zachowanie powtórzeń pętli aktywatora.
  * delay: Wartość całkowita, która określa, ile sekund trwa pętla. Oznacza to, że co \<delay> \[time] pętla uruchomi się ponownie. np. (jeśli delay wynosi 30 sekund, aktywator uruchamia się co 30 sekund)
  * delayTick: Wartość logiczna (boolean), która ustawia czas delay w tickach, w przeciwnym razie jest on podawany w sekundach. (20 ticków = 1 sekunda)
* Przykład: 

```yaml
activators:
  activator1: # Activator ID, you can create as many activators on the activators list
    option: YOUR_LOOP_ACTIVATOR # replace that with the correct activator name
    delay: 30 # Value in seconds due delayInTick its false
    delayInTick: false
```
