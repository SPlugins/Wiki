---
description: >-
  Návod, jak v ExecutableItems vytvořit bonus za celý set brnění pomocí
  aktivátoru LOOP a podmínky ifHasExecutableItems.
source_hash: 6cf2ef4cf39ef5e2
translated_at: '2026-12-08T14:40:06.431Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
# Bonus za set brnění

:::tip Novinka: nativní sety
ExecutableItems nyní obsahuje nativní [sety](/executableitems/configurations/sets-configuration): jeden soubor na set, několik úrovní (2 kusy, 4 kusy...), efekty a atributy se čistě odeberou, když sundáš některý kus, a žádný LOOP neběží neustále. Používej je pro nové sety. Níže popsaná metoda stále funguje.
:::

## Pojďme to vytvořit!

### Nejprve musíme vytvořit jednotlivé kusy setu brnění

* V tomto příkladu budou názvy předmětů:\
  Helmet = **nameofhelmet.yml**\
  Chestplate = **nameofchestplate.yml**\
  Leggings = **nameofleggings.yml**\
  Boots = **nameofboots.yml**

![](https://media.ssomar.com/m/docs-img-image-145.png)

* Pro jejich vytvoření použij
  * /ei create nameofhelmet -> Save
  * /ei create nameofchestplate -> Save
  * /ei create nameofleggings -> Save
  * /ei create nameofboots -> Save

### Nyní vytvoř aktivátor, který se má aktivovat, když máš na sobě celý set

:::info
V tomto příkladu vytvoříme brnění, které ti dává sílu vždy, když máš na sobě celý set, takže budeme potřebovat LOOP ACTIVATOR. Také si musíš vybrat, který kus brnění bude „hlavní“, tedy ten, ze kterého se spustí všechny příkazy. V tomto případě bude „hlavním“ **helmet**.
:::

* Jak bylo řečeno, aktivátor bude **LOOP**

![](https://media.ssomar.com/m/docs-img-image-399.png)

* Chceme, aby fungoval jen když je předmět nasazený, takže v **detailedSlots** nastavíme, aby fungoval jen v **head slot.**

![](https://media.ssomar.com/m/docs-img-image-189.png)

* A pro bonusový efekt použijeme vanilla příkaz pro efekty:

```
minecraft:effect give %player% strength 10 0
```

### Podmínka celého setu

Dobře! Právě jsme vytvořili „schopnost“, kterou celý set má, ale musíme přidat **podmínku**, že musíš mít celý set!!

* Přejdi na Player conditions->ifHasExecutableItems

![](https://media.ssomar.com/m/docs-img-image-193.png)

![](https://media.ssomar.com/m/docs-img-image-172.png)

![](https://media.ssomar.com/m/docs-img-image-332.png)

Poté přidej 3 podmínky IfHasExecutableItem pro zbylé 3 kusy brnění. V tomto případě, protože jsem jako hlavní vybral helmet, musím přidat chestplate, leggings a boots.

Nejprve vysvětlím přidání chestplate jako podmínky:

* Na obrázku výše přidej podmínku a uvidíš toto
* ![](https://media.ssomar.com/m/docs-img-image-176.png)
* První položka je potřebný EI, v tomto případě budu rolovat dolů, dokud nenajdu chestplate
* ![](https://media.ssomar.com/m/docs-img-image-389.png)
* Jakmile ho máme, přejděme k další možnosti -> „Amount“, bude to 1
* ![](https://media.ssomar.com/m/docs-img-image-258.png)
* A potom slot, ve kterém chceme tento ExecutableItem mít, v případě chestplate slot pro chestplate.
* ![](https://media.ssomar.com/m/docs-img-image-179.png)
* ![](https://media.ssomar.com/m/docs-img-image-427.png)

:::info
Nezapomeň vypnout main hand a povolit pouze 1 slot, ten, který chceš.
:::

* **A v tomto případě nebudeme používat podmínku usage, takže na ni nesahej.**
* A ulož.

Totéž musíš udělat pro další 2 kusy, a až to bude hotové, budeme mít celkem 3 podmínky

![](https://media.ssomar.com/m/docs-img-image-249.png)

* A to je vše! **Ulož předmět** a otestuj ho!

![](https://media.ssomar.com/m/docs-img-image-348.png)

Funguje to! Pokud teď nemáš na sobě některý kus brnění, podmínka ti to oznámí.. 

![](https://media.ssomar.com/m/docs-img-image-384.png)

Pro její vypnutí musíme znovu vstoupit do editoru podmínek a kliknout sem

![](https://media.ssomar.com/m/docs-img-image-153.png)

A nastavit ji na NO VALUE

![](https://media.ssomar.com/m/docs-img-image-120.png)

A to je vše, nyní ulož a žádná zpráva o podmínce se už nezobrazí.

A teď už je to opravdu vše!! 😁😁😎

:::info
Pokud máš nějaké otázky, můžeš se zeptat na **Discord** ^^

Metodu vytvořil Special70
:::

Příklady:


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
