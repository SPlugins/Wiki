---
description: >-
  Dowiedz się, jak zamienić przedmioty vanilla w przedmioty ExecutableItems,
  edytując plik YML. Metoda dostępna tylko w wersji PREMIUM.
source_hash: b79db1c5ed1a524c
translated_at: '2026-12-08T14:08:32.593Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
# Przekształcanie przedmiotów vanilla w ExecutableItems

:::info
Na początku musisz wiedzieć, że ta metoda jest dostępna tylko w wersji PREMIUM
:::

![](https://media.ssomar.com/m/docs-img-executable-items-color3.png)

### Stwórzmy go, najpierw zdecyduj, jaki przedmiot vanilla chcesz przekształcić.

* W tym poradniku będzie to **diamond\_sword**

![](https://media.ssomar.com/m/docs-img-image-96.png)

### **Następnie musimy stworzyć przedmiot, który go zastąpi**

* Aby stworzyć przedmiot, wpisz komendę `/ei create <id>`

![](https://media.ssomar.com/m/docs-img-image-194.png)

* Zmień Material przedmiotu na przedmiot vanilla, który chcesz zmienić (w tym przypadku diamond\_sword)

![](https://media.ssomar.com/m/docs-img-image-168.png)

* Stwórzmy aktywator

![](https://media.ssomar.com/m/docs-img-image-92.png)

* W tym przykładzie będzie to `PLAYER_CLICK_ON_ENTITY`

![](https://media.ssomar.com/m/docs-img-image-213.png)

* Ustaw Detailed click na left, aby działało tylko podczas uderzania

![](https://media.ssomar.com/m/docs-img-image-272.png)

* A w komendach wpiszę to:

```yaml
playerCommands:
- SENDMESSAGE §6This is not a normal sword..
- PARTICLE FLAME 50 0.5 0
entityCommands:
- BURN 4
```

* Dzięki temu podczas uderzania miecz powie _**This is not a normal sword**_, a byt zacznie płonąć na 4 sekundy
* OK! Przedmiot jest gotowy, możesz go przetestować, jeśli chcesz (żeby upewnić się, że przedmiot EI działa poprawnie). Teraz musimy dokonać tej... transformacji 😈😈

### Przekształcanie przedmiotu vanilla w stworzony przedmiot EI

* Aby to zrobić, musisz najpierw edytować plik yml swojego przedmiotu.

:::info
Znajduje się w plugins/ExecutableItems/items/\<itemID>.yml
:::

![](https://media.ssomar.com/m/docs-img-image-195.png)

* Otwórz go i dodaj te linie (muszą być bez wcięć/spacji po lewej stronie).

```yaml
recognitions:
- MATERIAL
```

* Teraz ExecutableItems będzie traktować każdy przedmiot, który ma ten sam materiał co przedmiot EI (który właśnie stworzyliśmy), jako przedmiot EI.
* Zapisz plik \<item>.yml, wejdź do gry i wpisz `/ei reload`

### Przetestujmy to

* Jeśli wszystkie kroki wykonaliśmy poprawnie, teraz musimy wziąć diamond\_sword z vanilla, podejść do krowy i ją uderzyć -> powinna płonąć przez 4 sekundy, pojawią się cząsteczki i otrzymasz wiadomość.

![](https://media.ssomar.com/m/docs-img-image-245.png)

![](https://media.ssomar.com/m/docs-img-image-105.png)

![](https://media.ssomar.com/m/docs-img-image-73.png)![](https://media.ssomar.com/m/docs-img-image-181.png)

* Przetestowane i działa! Tak!!

:::info
Jeśli masz jakiekolwiek pytania, możesz je zadać na Discord ^^

Metoda autorstwa Special70
:::
