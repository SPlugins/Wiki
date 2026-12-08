---
description: >-
  Poznaj wszystkie funkcje bloków w ExecutableBlocks: aktywatory, ustawienia
  podstawowe, kontenery, piece, leje, display i wiele więcej.
source_hash: 38e8949ad82d8da7
translated_at: '2026-12-08T14:08:14.916Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
import CustomTag from '@site/src/components/CustomTag';

# Funkcje bloków

Funkcje premium są oznaczone tagiem: <CustomTag type="premium" />


## Aktywatory

* Bardzo ważne funkcje, które pozwalają dodawać umiejętności do twoich bloków
* Dedykowane wiki dla tej funkcji: [Lista aktywatorów EB](/executableblocks/configurations/activator-configuration/list-of-the-activators.md) oraz [Funkcje aktywatorów EB](/executableblocks/configurations/activator-configuration/activators-features.md)


## Podstawowe ustawienia

### CreationType

* Sposób tworzenia EB
  * BASIC\_CREATION
  * DISPLAY\_CREATION
  * IMPORT FROM EI
  * IMPORT FROM ITEMSADDER
  * IMPORT FROM NEXO
  * IMPORT FROM ORAXEN

### MATERIAL

* Info: Bazowy przedmiot Minecraft wykonywalnego bloku. [Material](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/Material.html)
  * Dodatkowa informacja: Przedmiot musi być blokiem, który można postawić.

```yaml
material: DIRT
```

:::info
Obsługuje spawnery! Jeśli chcesz zdefiniować typ dla swojego spawnera, dodaj:

`spawnerType: CHICKEN`

[Lista EntityType](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/entity/EntityType.html)
:::


### DISPLAYNAME

* Info: Nazwa bloku
* Przykład: 

```yaml
name: '&cEpic Sword'
```

### LORE

* Info: Lore bloku
* Przykład:

```yaml
lore:
- §6>> §e----------- §6<<
- §aClick on this block
- §awhen it is placed !
- §aand see the custom structures !
- §6>> §e----------- §6<<
```

* Placeholdery, których możesz użyć w lore: %player%, [%usage%](block-features.md#hide-usage-1.14+) itd.

### DROP BLOCK IF IT IS BROKEN

* Info: Określa, czy twój Executable Block ma być możliwy do zdobycia przez jego zniszczenie
* Przykład: 

```yaml
dropBlockIfItIsBroken: true
```

* Wymagane: NIE (Domyślnie: true)

### DROP BLOCK IF IT IS BURNS

* Info: Określa, czy twój Executable Block ma być możliwy do zdobycia przez jego zniszczenie
* Przykład: 

```yaml
dropBlockWhenItBurns: true
```

* Wymagane: NIE (Domyślnie: true)

### DROP BLOCK WHEN IT EXPLODES

* Info: Określa, czy twój Executable Block ma być możliwy do zdobycia, gdy zostanie zniszczony przez dowolną eksplozję
* Przykład:

```yaml
dropBlockWhenItExplodes: true
```

* Wymagane: NIE (Domyślnie: true)

### DROP TYPE

* Info: Wybierz typ dropu, jaki będzie miał blok EB
* Typy dropu:
  * IN\_THE\_INVENTORY
  * ON\_THE\_GROUND

### ONLY BREAKABLE WITH EI

* Info: Wymaganie, aby mieć w głównej ręce lub w drugiej ręce co najmniej wymagany Executable Item, by zniszczyć wykonywalny blok
* Przykład:

```yaml
onlyBreakableWithEI:
- firework
```

* Wymagane: NIE (Domyślnie: puste)

### CANBEMOVED

* Info: Określa, czy blok może być przesuwany za pomocą tłoka.
* Przykład:

```yaml
canBeMoved: false
```

### EXECUTABLE ITEMS ID

* Info: To opcja, która pozwala zsynchronizować twój wykonywalny blok z wykonywalnym przedmiotem.
  * Dodatkowa informacja: Wykonywalny blok kopiuje nazwę, materiał i lore wykonywalnego przedmiotu, więc gdy spróbujesz edytować nazwę, materiał lub lore EB, nic się nie zmieni. Aby zmiany w EB zostały zastosowane, musisz edytować nazwę, materiał i lore EI
* Przykład: 

```yaml
executableItem: hack
```

* Wymagane: NIE

## Funkcje tytułu <CustomTag type="premium" />

W Minecraft 1.20.4 i nowszych tytuł jest wyświetlaczem tekstu (text display) z gry: nie potrzeba pluginu do hologramów. Aby zamiast tego użyć [DecentHolograms](https://www.spigotmc.org/resources/96927/), [HolographicDisplays](https://dev.bukkit.org/projects/holographic-displays) lub [CMI](https://www.spigotmc.org/resources/3742/), ustaw `hologramsPlugin` w [configu SCore](/tools-for-all-plugins-score/score/general-config.md). W starszych wersjach wymagany jest jeden z tych trzech pluginów.

### ACTIVE TITLE 

* Info: Określa, czy hologram tytułu będzie włączony
* Przykład:

```yaml
activeTitle: false
```

* Wymagane: NIE

### TITLE NAME 

* Info: Wyświetlany tekst hologramu
* Przykład: 

```yaml
title: '&7&oDefault title'
```

* (Z HolographicDisplay) Możesz wyświetlić przedmiot w tytule, używając ITEM::MATERIAL

```yaml
title: 
- '&7&oDefault title'
- 'ITEM::DIAMOND'
```

* Wymagane: NIE

### TITLE ADJUSTMENT 

* Info: O ile wyżej lub niżej zostanie przesunięty hologram tytułu
* Przykład:

```yaml
titleAdjustment: 0.5
```

* Wymagane: NIE
  * Dodatkowa informacja: Liczba dodatnia przesuwa w górę, liczba ujemna w dół

```yaml
titleFeatures:
  # Active the title
  activeTitle: true
  # The title
  title:
   - Hello
   - &6It's support color
   - and %placeholder%
  titleAdjustment: 0.5
```

## Niestandardowe ustawienia użycia

#### USAGE

* Info: Wartość określająca, ile razy można tego użyć. Najczęściej używana w funkcji modyfikacji użyć w aktywatorach.
* Przykład: 

```yaml
usage: 0
```

Dla nieskończonego użycia bloku:

```yaml
usage: -1
```

* Wymagane: NIE (Domyślnie: 0)

:::info
usage: 0 jest równoznaczne z usage:1, ale nie wyświetli w lore tekstu „Remaining use:...”.
:::

## Funkcje kontenera

:::info
Filtry przedmiotów poprawnie obsługują tag `{CUSTOMODELDATA:X}`, więc możesz stworzyć lej, który przyjmuje tylko przedmiot z określoną teksturą
:::

### whitelistMaterials

* Tutaj możesz dodać listę materiałów, które można umieszczać wewnątrz twojego bloku

```
containerFeatures:
  whitelistMaterials:
  - DIRT
```

### blacklistMaterials

* Tutaj możesz dodać listę materiałów, których nie można umieszczać wewnątrz twojego bloku

```
containerFeatures:
  blacklistMaterials:
  - STONE
```

:::info
W przypadku HOPPERS whitelist i blacklist ograniczają przedmioty, które lej może zasysać.
:::

### isLocked

* Określa, czy kontener jest zamknięty

### lockedName

* Jeśli kontener jest zamknięty, musisz wybrać nazwę klucza

```
containerFeatures:
  isLocked: true
  lockedName: ThisIsMyKey
```

### inventoryTitle

* Tytuł ekwipunku kontenera 

```
containerFeatures:
  inventoryTitle: INVENTORY TITLE
```

## Funkcje pieca <CustomTag type="premium" />

### furnaceSpeed

* Pozwala dostosować prędkość twojego pieca.
* Przykład:

```
furnaceFeatures:
  furnaceSpeed: 2.0
```

:::info
Domyślnie -> 1

2 razy większa prędkość niż domyślna -> 2

Połowa domyślnej prędkości -> 0.5
:::

### infiniteFuel

* Sprawia, że blok nie wymaga paliwa do działania

```
furnaceFeatures:
  infiniteFuel: true
```

### infiniteVisualLit

* Sprawia, że blok wygląda, jakby był rozpalony

```
furnaceFeatures:
  infiniteVisualLit: true
```

### fortuneMultiplier

* Mnożnik rezultatu.

```
furnaceFeatures:
  fortuneMultiplier: 5
```

:::info
Może być ujemny, aby usuwać przedmioty z magazynu rezultatu.
:::

### fortuneChance

* Szansa na zastosowanie fortuny

```
furnaceFeatures:
  fortuneChance: 0.95
```

## Funkcje kierunkowe

### forceBlockFaceOnPlace

* Wymusza postawienie bloku zwróconego w określonym kierunku
* Przykład:

```
directionalFeatures:
  forceBlockFaceOnPlace: true
```

### blockFaceOnPlace

* Ustawia stronę bloku w momencie jego postawienia
* Przykład:

```
directionalFeatures:
  forceBlockFaceOnPlace: true
  blockFaceOnPlace: NORTH
```

:::info
`blockFaceOnPlace` jest stosowane tylko wtedy, gdy `forceBlockFaceOnPlace` ma wartość `true`. Bez tego blok zachowuje kierunek, w którym został postawiony. Te opcje obracają tylko bloki kierunkowe (bloki z `facing`).

Komenda [/eb place](/executableblocks/commands-and-permissions#place-an-eb-at-a-specific-position) może też przyjąć kierunek, który ma pierwszeństwo przed tymi opcjami.
:::

## Funkcje ula <CustomTag type="version" version="1.15" /> {#beehive-features}

Wstępnie wypełnij ul lub gniazdo pszczół w momencie jego postawienia. Dotyczy tylko ExecutableBlocks, których materiałem jest `BEEHIVE` lub `BEE_NEST` (utworzonych za pomocą `BASIC_CREATION` lub `IMPORT_FROM_EXECUTABLE_ITEMS`), na innych blokach opcje nic nie robią. W edytorze w grze przycisk pojawia się tylko dla tych dwóch materiałów.

Obie opcje są opcjonalne: gdy żadna z nich nie jest ustawiona, blok nie jest modyfikowany i nic nie jest zapisywane w configu.

### honeyLevel

* Info: Poziom miodu postawionego bloku, od `0` (pusty) do `5` (pełny, miód można zebrać). Brak ustawienia: poziom miodu nie jest modyfikowany.

### bees

* Info: Liczba pszczół umieszczonych wewnątrz postawionego bloku. Brak ustawienia lub `0`: brak pszczół. Ul domyślnie mieści 3 pszczoły, dodatkowe pszczoły nie są dodawane.

* Przykład:

```yaml
material: BEE_NEST
beehiveFeatures:
  honeyLevel: 5
  bees: 2
```

:::tip
Za pomocą [aktywatora LOOP i `loopTimerPerBlock: true`](/executableblocks/configurations/activator-configuration/list-of-the-activators#loop-) zebrane gniazdo pszczół można postawić ponownie (i tym samym ponownie wypełnić) po określonym czasie od jego postawienia.
:::

## Funkcje stojaka alchemicznego <CustomTag type="premium" />

### brewingStandSpeed

* Pozwala dostosować prędkość twojego brewingStand
* Przykład:

```
brewingStandFeatures:
  brewingStandSpeed: 1.0
```

:::info
Domyślnie -> 1

2 razy większa prędkość niż domyślna -> 2

Połowa domyślnej prędkości -> 0.5
:::

## Funkcje leja <CustomTag type="premium" />

### amountItemsTransferred

* Pozwala dostosować liczbę przedmiotów przenoszonych przy każdym transferze leja.
* Dotyczy zarówno sytuacji, gdy lej wypycha przedmioty do kontenera, w który jest skierowany, jak i (od 26.11) gdy zasysa przedmioty z kontenera nad nim.
* Przykład:

```yaml
hopperFeatures:
  amountItemsTransferred: 5
```

## Funkcje display

### Material

* Materiał przedmiotu, który będzie wyświetlany
* Przykład:

```
DisplayFeatures:
  material: PAPER
```

### Custom model data

* Custom model data materiału, który będzie wyświetlany
* Przykład:

```
DisplayFeatures:
  customModelData: 3
```

### Scale

* Skala wyświetlacza
* Przykład:

```
DisplayFeatures:
  scale: 1
```

### aligned

* Jeśli chcesz, aby wyświetlacz był wyrównany
* Przykład:

```
DisplayFeatures:
```
aligned: false

### customPitch

* Wybierz niestandardowy pitch
* Przykład:

```
DisplayFeatures:
  customPitch: 1
```

### customY

* Wybierz niestandardowe Y
* Przykład:

```
DisplayFeatures:
  customY: 1.0
```

### Glow

* Świecenie lub jego brak
* Przykład:

```
DisplayFeatures:
  glow: false
```

### Funkcje strefy interakcji

* Szerokość wyświetlacza
* Wysokość wyświetlacza
* Z kolizją lub bez
* Przykład:

```
DisplayFeatures:
  InteractionZoneFeatures:
    width: 1.0
    height: 1.0
    isCollidable: false
```

### Click to break

* Liczba kliknięć potrzebnych do zniszczenia stworzonego wyświetlacza
* Przykład:

```
DisplayFeatures:
  clickToBreak: 3
```

## Chiseled Bookshelf

### occupiedSlots

* Określa, które sloty (indeks 0-5) będą zawierać książkę

```
chiseledBookshelfFeatures:
  occupiedSlots:
  - '2'
  - '5'
```

## Cancel

### cancelLiquidDestroy

* Info: Anuluje niszczenie nasion i głów graczy przez wodę/lawę
* Przykład: 

```
cancelLiquidDestroy: true
```
