---
description: >-
  Dowiedz się, jak w ExecutableItems dodać ograniczenia i odporności przedmiotu:
  blokuj wyrzucanie, craftowanie, kowadło, kontenery i inne interakcje.
source_hash: bf6b77f864065099
translated_at: '2026-12-08T14:06:27.028Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
# Ograniczenia/odporności przedmiotów

Na tej stronie dowiesz się o ograniczeniach przedmiotów i niektórych odpornościach. Pozwolą Ci one dostosować zachowanie przedmiotu w określonych sytuacjach.

## Globalne ograniczenia

* Info: Jeśli chcesz dodać jedno z ograniczeń przedmiotów do wszystkich przedmiotów, które stworzyłeś w pluginie, możesz dodać konfigurację wybranych ograniczeń do pliku config.yml pluginu.
* Przykład: Chcę dodać ograniczenia uniemożliwiające używanie kowadła i szlifierki do wszystkich ExecutableItems, zarówno już utworzonych, jak i tych, które dopiero powstaną


```yaml
# ----------------------------------
# -
#       ExecutableItems
# -
#         By: Ssomar
# -
# ----------------------------------
# -
# WIKI HERE : https://splugins.net/docs/executableitems/information-ei
# DISCORD HERE : https://discord.com/invite/TRmSwJaYNv
# -

## Start of default config features
pickup-limit: -1
disable-world: [ ]
premium-enable-cooldown-for-op: true #Premium only
checkVersionMsg: true
disableTestItems: false # If you have a big server with a lot of players, it's recommended to turn this option on true
silentEIGive: false
silentMessagePreventionErrorHeadDBError: false
disableBackup: false #<- Backup your items config at each start / reload of the server
deleteBackupsAfterDays: 7 #<- It will deletes backups older than this number of days
## End of default config features
## 
## Start for manually added restrictions to apply on all ExecutableItems
restrictions:
  cancel-anvil: true
  cancel-grind-stone: true
## End for manually added restrictions to apply on all ExecutableItems
```


## Indywidualne ograniczenia

W tej sekcji dowiesz się, jak dodać indywidualne ograniczenie tylko dla ExecutableItem, który aktualnie edytujesz.

### Anulowanie wyrzucania przedmiotu

* Info: Wartość logiczna, która uniemożliwia graczowi wyrzucenie executable item.
* Uwaga: gdy przedmiot nie może wrócić do ekwipunku (na przykład znajdował się na kursorze, gdy ekwipunek został zamknięty, a wszystkie sloty są zajęte), wyrzucenie jest dozwolone, zamiast usuwać przedmiot.
* Przykład:

```yaml
restrictions:
  cancel-item-drop: true
```

### Anulowanie stawiania bloku na ziemi.

* Info: Wartość logiczna, która uniemożliwia graczowi postawienie Executable Items na ziemi, jeśli przedmiot jest instancją bloku.
* Przykład:

```yaml
restrictions:
  cancel-item-place: true
```

### Anulowanie użycia przedmiotu w dowolnych recepturach na stole rzemieślniczym

* Info: Wartość logiczna, która uniemożliwia graczowi craftowanie receptur vanilla z użyciem ExecutableItem.
* Przykład:

```yaml
restrictions:
  cancel-item-craft: true
```

### Anulowanie użycia przedmiotu tylko w recepturach vanilla, bez wpływu na niestandardowe

* Info: Wartość logiczna, która uniemożliwia graczowi craftowanie receptur vanilla z użyciem ExecutableItem, ale nadal pozwala użyć go w niestandardowych recepturach craftingu.
* Przykład:

```yaml
restrictions:
  cancel-item-craft-no-custom: true
```

### Anulowanie interakcji z ozdobnymi garnkami w Minecraft

* Info: Wartość logiczna, która uniemożliwia graczowi umieszczanie ExecutableItems w ozdobnych garnkach.
* Przykład:

```yaml
restrictions:
  cancel-decorated-pot: true
```

### Anulowanie umieszczania przedmiotu na półce

* Info: Wartość logiczna, która uniemożliwia graczowi umieszczenie ExecutableItem na półce (Minecraft 1.21.9+, każdy rodzaj drewna).
  * Przydatne dla przedmiotu, który oddaje sam siebie przez swoje aktywatory (na przykład „nieskończone” wiadro z wodą): bez tego przedmiot umieszczony na półce tam zostaje, a aktywator daje nowy.
* Przykład:

```yaml
restrictions:
  cancel-shelf: true
```

### Anulowanie wkładania przedmiotu do pojemnika

* Info: Wartość logiczna, która uniemożliwia graczowi umieszczenie ExecutableItem w następujących blokach:
  * Skrzynia
  * Skrzynia Endu
  * Skrzynia z pułapką
  * Beczka
  * Skrzynia shulkera
* Przykład: (ta funkcja nie działa w trybie kreatywnym)

```yaml
restrictions:
  cancel-deposit-in-chest: true
```

### Anulowanie wkładania przedmiotu do pieca

* Info: Wartość logiczna, która uniemożliwia graczowi umieszczenie ExecutableItem w następujących blokach:
  * Piec
  * Wielki piec
  * Wędzarnia
* Przykład: (ta funkcja nie działa w trybie kreatywnym)

```yaml
restrictions:
  cancel-deposit-in-furnace: true
```

### Anulowanie spalania przedmiotu w ogniu i lawie

* Info: Wartość logiczna, która zapobiega spaleniu ExecutableItem w ogniu lub lawie.
* Przykład:

```yaml
restrictions:
  cancel-item-burn: true
```

### Anulowanie usuwania przedmiotu przez interakcję z kaktusem

* Info: Wartość logiczna, która zapobiega usunięciu ExecutableItem po zetknięciu z blokiem kaktusa.
* Przykład:

```yaml
restrictions:
  cancel-item-delete-by-cactus: true
```

### Anulowanie usuwania przedmiotu po uderzeniu pioruna

* Info: Wartość logiczna, która zapobiega usunięciu ExecutableItem, gdy uderzy w niego piorun.
* Config: `cancel-item-delete-by-lightning: true`
* Przykład:

```yaml
restrictions:
  cancel-item-delete-by-lightning: true
```

### Anulowanie zaklinania przedmiotu

* Info: Wartość logiczna, która uniemożliwia zaklinanie przedmiotu.
* Przykład:

```yaml
restrictions:
  cancel-enchant: true
```

### Anulowanie umieszczania przedmiotu w kowadle

* Info: Wartość logiczna, która uniemożliwia graczowi umieszczenie ExecutableItem w kowadle. W praktyce uniemożliwia to również zmianę nazwy i zaklinanie.
* Przykład:

```yaml
restrictions:
  cancel-anvil: true
```

### Anulowanie zmiany nazwy w kowadle

* Info: Wartość logiczna, która uniemożliwia graczowi zmianę nazwy ExecutableItem za pomocą kowadła.
* Przykład:

```yaml
restrictions:
  cancel-rename-anvil: true
```

:::tip
Przedmiot naprawiany lub zaklinany w kowadle **bez zmiany nazwy** zachowuje kolorową / gradientową nazwę dzięki [keepNameInAnvil](/executableitems/configurations/general-configuration#keepnameinanvil) (domyślnie włączone). Ta opcja znajduje się w `plugins/ExecutableItems/config.yml`, a nie w pliku przedmiotu.
:::

### Anulowanie zaklinania w kowadle

* Info: Wartość logiczna, która uniemożliwia graczowi zaklinanie ExecutableItem za pomocą kowadła.
* Przykład:

```yaml
restrictions:
  cancel-enchant-anvil: true
```

### Anulowanie interakcji przedmiotu z koniem/mułem/lamą

* Info: Wartość logiczna, która uniemożliwia interakcję ExecutableItems z końmi/mułami/lamami. Wyłącza to również ich ekwipunek.
* Przykład:

```yaml
restrictions:
  cancel-horse: true
```

### Anulowanie zużywania/zjadania przedmiotu

* Info: Wartość logiczna, która uniemożliwia graczowi zużycie lub zjedzenie ExecutableItem.
* Przykład:

```yaml
restrictions:
  cancel-consumption: true
```

### Anulowanie użycia przedmiotu w bloku crafter

* Info: Wartość logiczna, która uniemożliwia graczowi umieszczanie ExecutableItems w bloku crafter.
* Config: `cancel-crafter: false`

```yaml
restrictions:
  cancel-crafter: true
```

### Ograniczenie blokady w ekwipunku

* Info: Wartość logiczna, dzięki której ExecutableItem pozostaje w slocie, w którym się znajduje, i uniemożliwia graczowi przeniesienie go w jakikolwiek sposób.
* Przykład (ta funkcja nie działa w trybie kreatywnym)

```yaml
restrictions:
  locked-in-inventory: true
```

### Anulowanie interakcji narzędziami

* Info: Wartość logiczna, która uniemożliwia graczowi wywoływanie interakcji narzędzia za pomocą ExecutableItem. Np. (kliknięcie prawym przyciskiem na blok siekierą, aby go obłupać, użycie motyki do uprawy bloku trawy)
* Przykład:

```yaml
restrictions:
  cancel-tool-interactions: true
```

### Anulowanie umieszczania przedmiotu w ramce na przedmioty

* Info: Wartość logiczna, która uniemożliwia graczowi umieszczenie ExecutableItem w ramce na przedmioty.
* Przykład:

```yaml
restrictions:
  cancel-item-frame: true
```

### Anulowanie interakcji ze stołem kowalskim

* Info: Wartość logiczna, która uniemożliwia graczowi umieszczenie ExecutableItem w stole kowalskim.
* Przykład:

```yaml
restrictions:
  cancel-smithing-table: true
```

### Anulowanie interakcji ze szlifierką

* Info: Wartość logiczna, która uniemożliwia graczowi umieszczenie ExecutableItem w szlifierce.
* Przykład:

```yaml
restrictions:
  cancel-grind-stone: true
```

### Anulowanie interakcji z przecinarką do kamienia

* Info: Wartość logiczna, która uniemożliwia graczowi umieszczenie ExecutableItem w przecinarce do kamienia.
* Przykład:

```yaml
restrictions:
  cancel-stone-cutter: true
```

### Anulowanie interakcji z warzelnią

* Info: Wartość logiczna, która uniemożliwia graczowi umieszczenie ExecutableItem w warzelni.
* Przykład:

```yaml
restrictions:
  cancel-brewing: true
```

### Anulowanie interakcji z latarnią morską

* Info: Wartość logiczna, która uniemożliwia graczowi umieszczenie ExecutableItem w latarni morskiej.
* Przykład:

```yaml
restrictions:
  cancel-beacon: true
```

### Anulowanie interakcji ze stołem kartograficznym

* Info: Uniemożliwia graczowi umieszczenie ExecutableItem w stole kartograficznym.
* Przykład:

```yaml
restrictions:
  cancel-cartography: true
```

### Anulowanie interakcji z kompostownikiem

* Info: Wartość logiczna, która uniemożliwia graczowi umieszczenie ExecutableItem w kompostowniku.
* Przykład:

```yaml
restrictions:
  cancel-composter: true
```

### Anulowanie interakcji z dozownikiem.

* Info: Wartość logiczna, która uniemożliwia graczowi umieszczenie ExecutableItem w dozowniku.
* Przykład:

```yaml
restrictions:
  cancel-dispenser: true
```

### Anulowanie interakcji z podajnikiem

* Info: Wartość logiczna, która uniemożliwia graczowi umieszczenie ExecutableItem w podajniku.
* Przykład:

```yaml
restrictions:
  cancel-dropper: true
```

### Anulowanie interakcji z lejem

* Info: Wartość logiczna, która uniemożliwia graczowi umieszczenie przedmiotów ExecutableItem w locie. Oznacza to pozostawienie przedmiotu w ekwipunku leja. Nie zapobiega to wpadnięciu przedmiotu do leja po upuszczeniu go nad lejem.
* Przykład:

```yaml
restrictions:
  cancel-hopper: true
```

### Anulowanie interakcji z pulpitem

* Info: Wartość logiczna, która uniemożliwia graczowi umieszczenie ExecutableItem na pulpicie.
* Przykład:

```yaml
restrictions:
  cancel-lectern: true
```

### Anulowanie interakcji z wieśniakiem-handlarzem/kupcem

* Info: Wartość logiczna, która uniemożliwia graczowi umieszczenie ExecutableItem w handlu z wieśniakiem/kupcem.
* Przykład:

```yaml
restrictions:
  cancel-merchant: true
```

### Anulowanie zamiany przedmiotów między rękami

* Info: Wartość logiczna, która uniemożliwia graczowi zamianę przedmiotów z jednej ręki do drugiej. Zwykle za pomocą klawisza F na klawiaturze dla „Swap items with offhand”
* Przykład:

```yaml
restrictions:
  cancel-swap-hand: true
```

### Anulowanie interakcji z rogiem

* Info: Wartość logiczna, która uniemożliwia graczowi zagranie na rogu, jeśli ExecutableItem jest rogiem.
* Przykład:

```yaml
restrictions:
  cancel-horn: true
```

### ANULUJ STOJAK NA ZBROJĘ

* Info: Uniemożliwia graczowi umieszczenie ExecutableItem na stojaku na zbroję.
* Przykład:

```yaml
restrictions:
  cancel-armorstand: true
```

### ANULUJ SPAWNER

* Info: Uniemożliwia graczowi użycie jajka przywołania ExecutableItem na spawnerze w standardowy, vanillowy sposób.
* Przykład:

```yaml
restrictions:
  cancel-spawner: true
```

### ANULUJ UMIESZCZENIE W PAKIECIE

* Info: Uniemożliwia graczowi umieszczenie ExecutableItem w pakiecie.
* Przykład:

```yaml
restrictions:
  cancel-place-in-bundle: true
```
