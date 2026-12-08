---
description: >-
  Zjisti, jak funkce delay a delayTick mění interval opakování aktivátoru ve
  smyčce, v sekundách nebo v ticích, v pluginu ExecutableItems.
source_hash: 492c3c387bf91ea2
translated_at: '2026-12-08T14:44:02.890Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
### delay a delayTick

* Info: Funkce aktivátoru, které mění časový interval, ve kterém se tento aktivátor spouští, a ovlivňují chování opakování smyčky aktivátoru.
  * delay: Celočíselná hodnota, která udává, kolik sekund bude smyčka trvat. To znamená, že každých \<delay> \[time] se smyčka spustí znovu. např. (Pokud je delay 30 sekund, aktivátor se spustí každých 30 sekund)
  * delayTick: Boolean hodnota, která nastaví čas zpoždění v ticích, jinak je v sekundách. (20 ticů = 1 sekunda)
* Příklad: 

```yaml
activators:
  activator1: # Activator ID, you can create as many activators on the activators list
    option: YOUR_LOOP_ACTIVATOR # replace that with the correct activator name
    delay: 30 # Value in seconds due delayInTick its false
    delayInTick: false
```
