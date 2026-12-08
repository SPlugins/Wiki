---
description: >-
  Dowiedz się, jak stworzyć przełącznik On/Off dla przedmiotu w ExecutableItems
  za pomocą dwóch aktywatorów, zmiennych i warunków placeholder.
source_hash: 739c8a7115be416e
translated_at: '2026-12-08T14:09:13.910Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
# Przełącznik On / Off

## Wymagania+

* ExecutableItems **Premium**

## UWAGA: NAJPIERW STWÓRZ 2 AKTYWATORY.

## Pierwszy aktywator

### Utwórz zmienną

* Trzeba utworzyć zmienną, żebyśmy mieli identyfikator informujący, czy przełącznik jest włączony czy wyłączony

![Kliknij tę ikonę, aby otworzyć edytor zmiennych](https://media.ssomar.com/m/docs-img-imgur-nrkkixb.png)

![Po prostu tworzysz zmienną](https://media.ssomar.com/m/docs-img-imgur-jubywre.png)

![Id nie musi być nic szczególnego. W tym poradniku nazwiemy naszą zmienną „x”](https://media.ssomar.com/m/docs-img-imgur-ua4vmpu.png)

![Nie ma większego znaczenia, czy to liczba, czy ciąg znaków](https://media.ssomar.com/m/docs-img-imgur-nut1h4h.png)

![W tym poradniku użyjemy wartości 0](https://media.ssomar.com/m/docs-img-imgur-bj4cpf7.png)

### Stwórz swój przedmiot i dodaj aktywator

* W tym przypadku będzie to PLAYER\_ALL\_CLICK

![](https://media.ssomar.com/m/docs-img-image-94.png)

### Commands

* Wpisz komendy, które chcesz wykonać

### Variables Modification

![Najpierw kliknij tę ikonę w edytorze aktywatora](https://media.ssomar.com/m/docs-img-imgur-lvcmrrl.png)

![Utwórz modyfikację zmiennej](https://media.ssomar.com/m/docs-img-imgur-r50hlwy.png)

![Wybierz zmienną, którą utworzyliśmy wcześniej](https://media.ssomar.com/m/docs-img-imgur-sksrdko.png)

![Ustaw typ modyfikacji na SET](https://media.ssomar.com/m/docs-img-imgur-bbwjzw8.png)

![Ustawimy wartość inną niż 0, aby ten sam aktywator nie mógł uruchomić się drugi raz](https://media.ssomar.com/m/docs-img-imgur-av856uf.png)

### Placeholder Condition

* To jest potrzebne, aby kontrolować, który aktywator zostanie uruchomiony 

![Najpierw przejdź do conditions](https://media.ssomar.com/m/docs-img-image-419.png)

![Następnie do placeholder conditions](https://media.ssomar.com/m/docs-img-image-303.png)

![Oczywiście musimy utworzyć warunek placeholder](https://media.ssomar.com/m/docs-img-image-429.png)

![PLAYER\_STRING to również opcja](https://media.ssomar.com/m/docs-img-imgur-nxuypmm.png)

![Użyjemy placeholdera dla zmiennej, którą utworzyliśmy. Użyj %var\_x\_int%, jeśli nadal używasz PLAYER\_STRING](https://media.ssomar.com/m/docs-img-imgur-0qdthro.png)

![Użyjemy tego komparatora](https://media.ssomar.com/m/docs-img-imgur-urvtgm8.png)

![Użyjemy wartości 0 jako opcji „off”](https://media.ssomar.com/m/docs-img-imgur-cuorrfg.png)

### Dodaj cooldown drugiego aktywatora do samego przedmiotu

* Na przykład id przedmiotu EI to `onoff-demo`. Następnie musisz przejść do tej ikony i postępować zgodnie ze zdjęciami.

![](https://media.ssomar.com/m/docs-img-imgur-mmhsap4.png)

![](https://media.ssomar.com/m/docs-img-imgur-anndswf.png)

![](https://media.ssomar.com/m/docs-img-imgur-q6vjclp.png)

Na przykład id przełącznika on/off to „faker”, więc wybierz „faker”.

![](https://media.ssomar.com/m/docs-img-imgur-x1dtqww.png)

Od wydania wersji 5.0 id aktywatorów zaczynają się od „activator0” zamiast od „activator1”. W każdym razie powinieneś wybrać drugi aktywator, ponieważ aktywatory są uruchamiane od góry do dołu. 

:::info
Ta opcja jest ważna, ponieważ bez cooldownu przedmiot przeskoczy od razu do drugiego aktywatora, który ma wyłączyć ten aktywator
:::

![Ustaw cooldown na 1 lub 2. Decyzja należy do ciebie](https://media.ssomar.com/m/docs-img-imgur-zv8ioie.png)

![](https://media.ssomar.com/m/docs-img-imgur-izxlfq9.png)

Zaleca się ustawienie tej opcji na true, jeśli chcesz, aby przedmiotu można było używać wielokrotnie w krótkich odstępach. Jeden tick wystarczy, aby zapobiec wspomnianemu wyżej przeskakiwaniu.

![](https://media.ssomar.com/m/docs-img-imgur-gb5oud0.png)

## Drugi aktywator

* Ponownie użyjemy **`PLAYER_ALL_CLICK`**

![](https://media.ssomar.com/m/docs-img-image-165.png)

###

### Commands

* Wpisz komendy, które chcesz wykonać

### Variables Modification

![Najpierw kliknij tę ikonę w edytorze aktywatora](https://media.ssomar.com/m/docs-img-imgur-lvcmrrl.png)

![Utwórz modyfikację zmiennej](https://media.ssomar.com/m/docs-img-imgur-r50hlwy.png)

![Wybierz zmienną, którą utworzyliśmy wcześniej](https://media.ssomar.com/m/docs-img-imgur-sksrdko.png)

![Ustaw typ modyfikacji na SET](https://media.ssomar.com/m/docs-img-imgur-bbwjzw8.png)

![Ustawimy wartość inną niż 1, aby ten sam aktywator nie mógł uruchomić się drugi raz](https://media.ssomar.com/m/docs-img-imgur-0kzktpe.png)

### Placeholder Condition

* To jest potrzebne, aby kontrolować, który aktywator zostanie uruchomiony 

![Najpierw przejdź do conditions](https://media.ssomar.com/m/docs-img-image-419.png)

![Następnie do placeholder conditions](https://media.ssomar.com/m/docs-img-image-303.png)

![Oczywiście musimy utworzyć warunek placeholder](https://media.ssomar.com/m/docs-img-image-429.png)

![PLAYER\_STRING to również opcja](https://media.ssomar.com/m/docs-img-imgur-nxuypmm.png)

![Użyjemy placeholdera dla zmiennej, którą utworzyliśmy. Użyj %var\_x\_int%, jeśli nadal używasz PLAYER\_STRING](https://media.ssomar.com/m/docs-img-imgur-0qdthro.png)

![Użyjemy tego komparatora](https://media.ssomar.com/m/docs-img-imgur-urvtgm8.png)

![Użyjemy wartości 1 jako opcji „on”](https://media.ssomar.com/m/docs-img-imgur-bjkv5hy.png)

### Dodaj cooldown drugiego aktywatora do samego przedmiotu

* Na przykład id przedmiotu EI to `onoff-demo`. Następnie musisz przejść do tej ikony i postępować zgodnie ze zdjęciami.

![](https://media.ssomar.com/m/docs-img-imgur-mmhsap4.png)

![](https://media.ssomar.com/m/docs-img-imgur-anndswf.png)

![](https://media.ssomar.com/m/docs-img-imgur-q6vjclp.png)

Na przykład id przełącznika on/off to „faker”, więc wybierz „faker”.

![](https://media.ssomar.com/m/docs-img-imgur-tfly1dt.png)

Od wydania wersji 5.0 id aktywatorów zaczynają się od „activator0” zamiast od „activator1”. W każdym razie powinieneś wybrać drugi aktywator, ponieważ aktywatory są uruchamiane od góry do dołu. 

:::info
Ta opcja jest ważna, ponieważ bez cooldownu przedmiot przeskoczy od razu do drugiego aktywatora, który ma wyłączyć ten aktywator
:::

![Ustaw cooldown na 1 lub 2. Decyzja należy do ciebie](https://media.ssomar.com/m/docs-img-imgur-zv8ioie.png)

![](https://media.ssomar.com/m/docs-img-imgur-izxlfq9.png)

Zaleca się ustawienie tej opcji na true, jeśli chcesz, aby przedmiotu można było używać wielokrotnie w krótkich odstępach. Jeden tick wystarczy, aby zapobiec wspomnianemu wyżej przeskakiwaniu.

![](https://media.ssomar.com/m/docs-img-imgur-gb5oud0.png)

##

### Zapisz przedmiot EI

* Powinien wyglądać tak (dodaliśmy komendy informujące o ON (activator1) i OFF (activator2), aby pokazać ci, jak to działa :p

## Konfiguracja przedmiotu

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

## Ostatni komentarz

Jeśli masz jakiekolwiek pytania albo uważasz, że poradnik nie był wystarczająco jasny, śmiało zapytaj na Discord.\
Pomożemy ci! 😁😁
