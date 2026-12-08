---
description: >-
  Návod, jak v ExecutableItems přeměnit vanilla předmět (např. diamond_sword) na
  vlastní předmět ExecutableItems. Funguje jen v PREMIUM verzi.
source_hash: b79db1c5ed1a524c
translated_at: '2026-12-08T14:42:40.217Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
# Přeměna vanilla předmětů na ExecutableItems

:::info
Nejdřív musíš vědět, že tato metoda je dostupná pouze v PREMIUM VERZI
:::

![](https://media.ssomar.com/m/docs-img-executable-items-color3.png)

### Pojďme na to, nejdřív se rozhodni, který vanilla předmět chceš přeměnit.

* Pro tento návod to bude **diamond\_sword**

![](https://media.ssomar.com/m/docs-img-image-96.png)

### **Pak musíme vytvořit předmět, kterým bude nahrazen**

* K vytvoření předmětu zadej příkaz `/ei create <id>`

![](https://media.ssomar.com/m/docs-img-image-194.png)

* Změň Material předmětu na vanilla předmět, který chceš změnit (v tomto případě diamond\_sword)

![](https://media.ssomar.com/m/docs-img-image-168.png)

* Vytvořme aktivátor

![](https://media.ssomar.com/m/docs-img-image-92.png)

* Pro tento příklad to bude `PLAYER_CLICK_ON_ENTITY`

![](https://media.ssomar.com/m/docs-img-image-213.png)

* Nastav Detailed click na left, aby to fungovalo jen při úderu

![](https://media.ssomar.com/m/docs-img-image-272.png)

* A do příkazů dám tohle:

```yaml
playerCommands:
- SENDMESSAGE §6This is not a normal sword..
- PARTICLE FLAME 50 0.5 0
entityCommands:
- BURN 4
```

* Takže při úderu meč řekne _**This is not a normal sword**_ a entita bude hořet 4 sekundy
* OK! Předmět máme připravený, můžeš ho vyzkoušet, pokud chceš (abys měl jistotu, že předmět EI funguje správně). Teď musíme provést tu... přeměnu 😈😈

### Přeměna vanilla předmětu na vytvořený předmět EI

* K tomu musíš nejdřív upravit soubor yml svého předmětu.

:::info
Najdeš ho v plugins/ExecutableItems/items/\<itemID>.yml
:::

![](https://media.ssomar.com/m/docs-img-image-195.png)

* Otevři ho a přidej tyto řádky. (musí být bez odsazení/mezer na levé straně)

```yaml
recognitions:
- MATERIAL
```

* Teď bude ExecutableItems považovat každý předmět se stejným materiálem jako předmět EI (který jsme právě vytvořili) za předmět EI.
* Ulož \<item>.yml, vstup do hry a zadej `/ei reload`

### Pojďme to otestovat

* Pokud jsme všechny kroky provedli správně, teď si musíme vzít vanilla diamond\_sword, přiblížit se ke krávě a udeřit ji -> Měla by hořet 4 sekundy, objeví se nějaké částice a dostaneš zprávu.

![](https://media.ssomar.com/m/docs-img-image-245.png)

![](https://media.ssomar.com/m/docs-img-image-105.png)

![](https://media.ssomar.com/m/docs-img-image-73.png)![](https://media.ssomar.com/m/docs-img-image-181.png)

* Otestováno a funguje! Jo!!

:::info
Máš-li jakýkoli dotaz, můžeš se zeptat na Discordu ^^

Metodu vytvořil Special70
:::
