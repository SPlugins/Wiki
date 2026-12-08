---
description: >-
  Návod na vytvoření přepínače On / Off pro předmět v ExecutableItems pomocí
  dvou aktivátorů a proměnné. Vyžaduje verzi Premium.
source_hash: 739c8a7115be416e
translated_at: '2026-12-08T14:43:38.049Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
# On / Off Switch

## Požadavky+

* ExecutableItems **Premium**

## POZNÁMKA: NEJDŘÍV VYTVOŘ 2 AKTIVÁTORY.

## První aktivátor

### Vytvoř proměnnou

* Je potřeba vytvořit proměnnou, abychom měli identifikátor, podle kterého poznáme, jestli je přepínač zapnutý nebo vypnutý

![Kliknutím na tuto ikonu otevřeš editor proměnných](https://media.ssomar.com/m/docs-img-imgur-nrkkixb.png)

![V podstatě jen vytvoříš proměnnou](https://media.ssomar.com/m/docs-img-imgur-jubywre.png)

![Pro id není nic konkrétního předepsáno. V tomto návodu naši proměnnou označíme jako „x“](https://media.ssomar.com/m/docs-img-imgur-ua4vmpu.png)

![Nezáleží na tom, jestli je to číslo nebo řetězec](https://media.ssomar.com/m/docs-img-imgur-nut1h4h.png)

![V tomto tutoriálu použijeme hodnotu 0](https://media.ssomar.com/m/docs-img-imgur-bj4cpf7.png)

### Vytvoř svůj předmět a přidej aktivátor

* V tomto případě to bude PLAYER\_ALL\_CLICK

![](https://media.ssomar.com/m/docs-img-image-94.png)

### Příkazy

* Napiš příkazy, které chceš použít

### Variables Modification

![Nejdřív klikni na tuto ikonu v editoru aktivátoru](https://media.ssomar.com/m/docs-img-imgur-lvcmrrl.png)

![Vytvoř úpravu proměnné](https://media.ssomar.com/m/docs-img-imgur-r50hlwy.png)

![Vyber proměnnou, kterou jsme vytvořili dříve](https://media.ssomar.com/m/docs-img-imgur-sksrdko.png)

![Nastav typ úpravy na SET](https://media.ssomar.com/m/docs-img-imgur-bbwjzw8.png)

![Nastavíme hodnotu jinou než 0, aby se stejný aktivátor nemohl spustit podruhé](https://media.ssomar.com/m/docs-img-imgur-av856uf.png)

### Placeholder Condition

* Tohle je potřeba k tomu, aby se řídilo, který aktivátor se spustí

![Nejdřív přejdeme do podmínek](https://media.ssomar.com/m/docs-img-image-419.png)

![Poté do podmínek placeholderů](https://media.ssomar.com/m/docs-img-image-303.png)

![Samozřejmě musíme vytvořit podmínku placeholderu](https://media.ssomar.com/m/docs-img-image-429.png)

![PLAYER\_STRING je také možnost](https://media.ssomar.com/m/docs-img-imgur-nxuypmm.png)

![Použijeme placeholder pro proměnnou, kterou jsme vytvořili. Pokud jsi použil PLAYER\_STRING, použij %var\_x\_int%](https://media.ssomar.com/m/docs-img-imgur-0qdthro.png)

![Použijeme tento komparátor](https://media.ssomar.com/m/docs-img-imgur-urvtgm8.png)

![Hodnotu 0 použijeme jako možnost „off“](https://media.ssomar.com/m/docs-img-imgur-cuorrfg.png)

### Přidej cooldown druhého aktivátoru přímo do předmětu

* Například id předmětu ei je `onoff-demo`. Poté musíš přejít na tuto ikonu a následovat obrázky.

![](https://media.ssomar.com/m/docs-img-imgur-mmhsap4.png)

![](https://media.ssomar.com/m/docs-img-imgur-anndswf.png)

![](https://media.ssomar.com/m/docs-img-imgur-q6vjclp.png)

Například id přepínače On/Off je „faker“, takže vyber „faker“.

![](https://media.ssomar.com/m/docs-img-imgur-x1dtqww.png)

Od vydání verze 5.0 začínají id aktivátorů od „activator0“ místo „activator1“. Každopádně budeš chtít vybrat druhý aktivátor, protože aktivátory se spouštějí odshora dolů.

:::info
Tato možnost je důležitá, protože bez cooldownu se přeběhne rovnou na druhý aktivátor, který má přepínač vypnout
:::

![Nastav cooldown na 1 nebo 2. Rozhodni se sám](https://media.ssomar.com/m/docs-img-imgur-zv8ioie.png)

![](https://media.ssomar.com/m/docs-img-imgur-izxlfq9.png)

Doporučuje se to nastavit na true, pokud chceš, aby šlo předmět používat opakovaně a rychle za sebou. Jeden tick stačí k tomu, aby se zabránilo výše zmíněnému přeběhnutí.

![](https://media.ssomar.com/m/docs-img-imgur-gb5oud0.png)

## Druhý aktivátor

* Znovu použijeme **`PLAYER_ALL_CLICK`**

![](https://media.ssomar.com/m/docs-img-image-165.png)

###

### Příkazy

* Napiš příkazy, které chceš použít

### Variables Modification

![Nejdřív klikni na tuto ikonu v editoru aktivátoru](https://media.ssomar.com/m/docs-img-imgur-lvcmrrl.png)

![Vytvoř úpravu proměnné](https://media.ssomar.com/m/docs-img-imgur-r50hlwy.png)

![Vyber proměnnou, kterou jsme vytvořili dříve](https://media.ssomar.com/m/docs-img-imgur-sksrdko.png)

![Nastav typ úpravy na SET](https://media.ssomar.com/m/docs-img-imgur-bbwjzw8.png)

![Nastavíme hodnotu jinou než 1, aby se stejný aktivátor nemohl spustit podruhé](https://media.ssomar.com/m/docs-img-imgur-0kzktpe.png)

### Placeholder Condition

* Tohle je potřeba k tomu, aby se řídilo, který aktivátor se spustí

![Nejdřív přejdeme do podmínek](https://media.ssomar.com/m/docs-img-image-419.png)

![Poté do podmínek placeholderů](https://media.ssomar.com/m/docs-img-image-303.png)

![Samozřejmě musíme vytvořit podmínku placeholderu](https://media.ssomar.com/m/docs-img-image-429.png)

![PLAYER\_STRING je také možnost](https://media.ssomar.com/m/docs-img-imgur-nxuypmm.png)

![Použijeme placeholder pro proměnnou, kterou jsme vytvořili. Pokud jsi použil PLAYER\_STRING, použij %var\_x\_int%](https://media.ssomar.com/m/docs-img-imgur-0qdthro.png)

![Použijeme tento komparátor](https://media.ssomar.com/m/docs-img-imgur-urvtgm8.png)

![Hodnotu 1 použijeme jako možnost „on“](https://media.ssomar.com/m/docs-img-imgur-bjkv5hy.png)

### Přidej cooldown druhého aktivátoru přímo do předmětu

* Například id předmětu ei je `onoff-demo`. Poté musíš přejít na tuto ikonu a následovat obrázky.

![](https://media.ssomar.com/m/docs-img-imgur-mmhsap4.png)

![](https://media.ssomar.com/m/docs-img-imgur-anndswf.png)

![](https://media.ssomar.com/m/docs-img-imgur-q6vjclp.png)

Například id přepínače On/Off je „faker“, takže vyber „faker“.

![](https://media.ssomar.com/m/docs-img-imgur-tfly1dt.png)

Od vydání verze 5.0 začínají id aktivátorů od „activator0“ místo „activator1“. Každopádně budeš chtít vybrat druhý aktivátor, protože aktivátory se spouštějí odshora dolů.

:::info
Tato možnost je důležitá, protože bez cooldownu se přeběhne rovnou na druhý aktivátor, který má přepínač vypnout
:::

![Nastav cooldown na 1 nebo 2. Rozhodni se sám](https://media.ssomar.com/m/docs-img-imgur-zv8ioie.png)

![](https://media.ssomar.com/m/docs-img-imgur-izxlfq9.png)

Doporučuje se to nastavit na true, pokud chceš, aby šlo předmět používat opakovaně a rychle za sebou. Jeden tick stačí k tomu, aby se zabránilo výše zmíněnému přeběhnutí.

![](https://media.ssomar.com/m/docs-img-imgur-gb5oud0.png)

##

### Ulož předmět EI

* Mělo by to vypadat takto (přidali jsme příkazy, které říkají ON (activator1) a OFF (activator2), abychom ti ukázali, jak to funguje :p)

## Konfigurace předmětu

```yaml
name: '&e&lOn/Off Demo'
lore: []
material: LEVER
glow: true
usage: 1
usageLimit: -1
hiders:
  hideEnchantments: false
  hideUnbreakable: false
  hideAttributes: false
  hidePotionEffects: false
  hideUsage: true
  hideDye: false
enchantments: {}
restrictions:
  cancel-item-place: false
variables:
  x:
    variableName: x
    type: NUMBER
    default: 0.0
attributes: {}
activators:
  activator0:
    name: '&eToggle-On'
    option: PLAYER_ALL_CLICK
    typeTarget: NO_TYPE_TARGET
    usageModification: 0
    cancelEvent: true
    silenceOutput: false
    autoUpdateItem: false
    otherEICooldowns:
      cd0:
        executableItem: onoff-demo
        activators:
        - activator1
        cooldown: 1
        isCooldownInTicks: true
    requiredItems:
      errorMessage: ''
    requiredExecutableItems:
      errorMessage: ''
    detailedSlots:
    - -1
    playerCommands:
    - SENDMESSAGE Toggled On
    playerConditions: {}
    worldConditions: {}
    itemConditions: {}
    customConditions: {}
    placeholdersConditions:
      plchC1:
        type: PLAYER_NUMBER
        comparator: EQUALS
        part1: '%var_x%'
        part2: '0.0'
        cancelEventIfNotValid: true
        messageIfNotValid: '&e'
    variablesModification:
      varModif0:
        variableName: x
        type: SET
        modification: 1.0
  activator1:
    name: '&eToggle-Off'
    option: PLAYER_ALL_CLICK
    typeTarget: NO_TYPE_TARGET
    usageModification: 0
    cancelEvent: true
    silenceOutput: false
    autoUpdateItem: false
    otherEICooldowns:
      cd0:
        executableItem: onoff-demo
        activators:
        - activator0
        cooldown: 1
        isCooldownInTicks: true
    requiredItems:
      errorMessage: ''
    requiredExecutableItems:
      errorMessage: ''
    detailedSlots:
    - -1
    playerCommands:
    - SENDMESSAGE Toggled Off
    playerConditions: {}
    worldConditions: {}
    itemConditions: {}
    customConditions: {}
    placeholdersConditions:
      plchC1:
        type: PLAYER_NUMBER
        comparator: EQUALS
        part1: '%var_x%'
        part2: '1.0'
        cancelEventIfNotValid: true
        messageIfNotValid: '&e'
    variablesModification:
      varModif0:
        variableName: x
        type: SET
        modification: 0.0

```

## Závěrečná poznámka

Pokud máš nějaké otázky nebo si myslíš, že návod nebyl dostatečně jasný, klidně se zeptej na Discordu.\
Pomůžeme ti! 😁😁
