---
description: >-
  Dowiedz się, jak w ExecutableItems stworzyć bonus za komplet zbroi: aktywator
  LOOP, warunek ifHasExecutableItems i efekt dający siłę.
source_hash: 6cf2ef4cf39ef5e2
translated_at: '2026-12-08T14:05:58.552Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
# Bonus za komplet zbroi

:::tip Nowość: natywne zestawy
ExecutableItems ma teraz natywne [zestawy](/executableitems/configurations/sets-configuration): jeden plik na zestaw, kilka poziomów (2 elementy, 4 elementy...), efekty i atrybuty usuwane czysto po zdjęciu elementu oraz brak stale działającego LOOP. Używaj ich do nowych zestawów. Poniższa metoda nadal działa.
:::

## Stwórzmy go!

### Najpierw musimy stworzyć elementy zestawu zbroi

* W tym przykładzie nazwy przedmiotów będą takie:\
  Hełm = **nameofhelmet.yml**\
  Napierśnik = **nameofchestplate.yml**\
  Nogawice = **nameofleggings.yml**\
  Buty = **nameofboots.yml**

![](https://media.ssomar.com/m/docs-img-image-145.png)

* Aby je stworzyć:
  * /ei create nameofhelmet -> Save
  * /ei create nameofchestplate -> Save
  * /ei create nameofleggings -> Save
  * /ei create nameofboots -> Save

### Teraz stwórz aktywator, który ma się włączać, gdy masz na sobie cały zestaw

:::info
W tym przykładzie stworzymy zbroję, która daje ci siłę zawsze, gdy masz na sobie cały zestaw, więc potrzebujemy aktywatora LOOP. Musisz też wybrać, który element zbroi będzie „główny”, czyli ten, z którego zostaną uruchomione wszystkie komendy. W tym przypadku „głównym” elementem będzie **hełm**.
:::

* Jak już wspomniano, aktywatorem będzie **LOOP**

![](https://media.ssomar.com/m/docs-img-image-399.png)

* Chcemy, aby działał tylko wtedy, gdy przedmiot jest założony, więc w **detailedSlots** ustawimy, że ma działać tylko w **head slot.**

![](https://media.ssomar.com/m/docs-img-image-189.png)

* Do efektu bonusowego użyjemy standardowej komendy efektu z vanilli:

```
minecraft:effect give %player% strength 10 0
```

### Warunek posiadania całego zestawu

Świetnie! Właśnie stworzyliśmy „umiejętność”, którą daje cały zestaw, ale musimy jeszcze dodać **warunek** posiadania całego zestawu!

* Przejdź do Player conditions->ifHasExecutableItems

![](https://media.ssomar.com/m/docs-img-image-193.png)

![](https://media.ssomar.com/m/docs-img-image-172.png)

![](https://media.ssomar.com/m/docs-img-image-332.png)

Następnie dodaj 3 warunki IfHasExecutableItem dla pozostałych 3 elementów zbroi. W tym przypadku, skoro jako główny wybrałem hełm, muszę dodać napierśnik, nogawice i buty.

Najpierw wyjaśnię, jak dodać napierśnik jako warunek:

* Na zdjęciu powyżej dodaj warunek, a zobaczysz to
* ![](https://media.ssomar.com/m/docs-img-image-176.png)
* Pierwsza opcja to potrzebny EI, w tym przypadku przewinę w dół, aż znajdę napierśnik
* ![](https://media.ssomar.com/m/docs-img-image-389.png)
* Gdy go mamy, przejdźmy do następnej opcji -> "Amount", ustaw 1
* ![](https://media.ssomar.com/m/docs-img-image-258.png)
* Następnie slot, w którym ma się znajdować ten ExecutableItem, w przypadku napierśnika jest to slot napierśnika.
* ![](https://media.ssomar.com/m/docs-img-image-179.png)
* ![](https://media.ssomar.com/m/docs-img-image-427.png)

:::info
Pamiętaj, aby wyłączyć główną rękę i włączyć tylko 1 slot, ten, który chcesz.
:::

* **W tym przypadku nie będziemy używać warunku użycia, więc go nie ruszaj.**
* I zapisz.

To samo musisz zrobić dla pozostałych 2 elementów. Gdy skończysz, będziemy mieć łącznie 3 warunki

![](https://media.ssomar.com/m/docs-img-image-249.png)

* I to wszystko! **Zapisz przedmiot** i przetestuj!

![](https://media.ssomar.com/m/docs-img-image-348.png)

Działa! Teraz... jeśli nie masz któregoś elementu zbroi, warunek ci o tym powie.. 

![](https://media.ssomar.com/m/docs-img-image-384.png)

Aby to wyłączyć, musimy ponownie wejść do edytora warunków i kliknąć tutaj

![](https://media.ssomar.com/m/docs-img-image-153.png)

I ustawić NO VALUE

![](https://media.ssomar.com/m/docs-img-image-120.png)

I to wszystko, teraz zapisz, a komunikat o warunku nie będzie się już pojawiać.

I to już wszystko!! 😁😁😎

:::info
Jeśli masz jakieś pytania, możesz zadać je na **Discord** ^^

Metoda autorstwa Special70
:::

Przykłady:


```yaml
name: '&bHelmet'
material: DIAMOND_HELMET
lore:
  - '&7Wearing the full set grants Regeneration'
activators:
  fullSetBonus:
    name: Full Set Bonus
    option: LOOP
    delay: 1 # One second delay
    delayInTick: false # To specify that the delay need to be in seconds
    detailedSlots:
      - 39
    playerCommands:
      - minecraft:effect give %player% minecraft:regeneration 1 0
    playerConditions:
      ifHasExecutableItems:
        condition1_for_checking_chestplate: # 
          executableItem: CustomChestplate
          amount: 1
          detailedSlots:
            - 38
        condition2_for_checking_leggings:
          executableItem: CustomLeggings
          amount: 1
          detailedSlots:
            - 37
        condition3_for_checking_boots:
          executableItem: CustomBoots
          amount: 1
          detailedSlots:
            - 36
```


```yaml
name: '&bChestplate'
material: DIAMOND_CHESTPLATE
lore:
  - '&7Wearing the full set grants Regeneration'
```


```yaml
name: '&bLeggings'
material: DIAMOND_LEGGINGS
lore:
  - '&7Wearing the full set grants Regeneration'
```


```yaml
name: '&bBoots'
material: DIAMOND_BOOTS
lore:
  - '&7Wearing the full set grants Regeneration'
```
