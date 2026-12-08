---
description: >-
  Lista komend i uprawnień pluginu ExecutableBlocks: tworzenie, dawanie,
  usuwanie i umieszczanie ExecutableBlocks, reload, WorldEdit i WorldGuard.
source_hash: 7d1dcd9970642cdc
translated_at: '2026-12-08T14:06:53.705Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
# ⌨️ Komendy i uprawnienia

## Uprawnienia

**WSKAZÓWKA dla początkujących:**

:::info
Aby nadać uprawnienia do wszystkich przedmiotów, polecam pobrać plugin do zarządzania uprawnieniami, taki jak [**Luckperms**](https://www.spigotmc.org/resources/luckperms.28140/). Gdy masz już taki plugin, wystarczy nadać uprawnienie **`eb.block.*`**. W przypadku Luckperms komenda to **`/lp group default permission set eb.block.* true`**
:::

#### Uprawnienie do bloku

* Uprawnienie: `eb.block.{id}`
* Negatywne uprawnienie: `-eb.block.{id}` 
* Przykład: `eb.block.Test`
* Nadanie uprawnienia do wszystkich przedmiotów: `eb.block.*` 

#### Nadanie wszystkich uprawnień EB

* Uprawnienie: `eb.*`

#### Nadanie uprawnień do wszystkich komend EB

* Uprawnienie: `eb.cmds`
* Jedna komenda: `eb.cmd.{command}`, z podkomendą wpisaną tak, jak w grze (na przykład `eb.cmd.show-placed` lub `eb.cmd.delete`).

#### Uprawnienie do pomijania cooldownu

* Uprawnienie: `eb.nocd.{id}` `eb.nocd.*`
* Opis: Nadaj to niestandardowe uprawnienie, aby wyłączyć cooldown dla swoich graczy VIP
* (Upewnij się, że testujesz bez bycia op)

**Limit EB**

* Uprawnienie: `eb.limit.{amount}`
* Opis: Ustawia maksymalną liczbę EB, które może umieścić gracz.

#### Limit konkretnego EB

* Uprawnienie: `eb.block.ID.limit.{amount}`
* Opis: Ogranicza liczbę EB o konkretnym ID, które może umieścić gracz

## Komendy

#### Tworzenie nowego ExecutableBlock

* Komenda: **/eb create \{id\}**
* Wskazówka: 
  * Jeśli chcesz **skopiować przedmiot/blok z innego pluginu** albo niestandardowy blok vanilla (baner, niestandardowy blok, ...), musisz zainstalować mój drugi plugin, ExecutableItems, wpisać **/ei create \{id\}**, a następnie zaimportować swój ExecutableItem w ExecutableBlocks.
* Uprawnienie: `eb.cmd.create`

####

#### Otwarcie GUI umieszczonych EB

* Komenda: **/eb show-placed** \[sort:\{sort\}] \[filter:\{filter\}:\{value\}]
* Sortowanie: `EB_ID`, `LOCATION`, `OWNER_NAME`
* Filtry: `EB_ID`, `WORLD`, `OWNER_NAME`, `FOLDER`
* Przykład: `/eb show-placed sort:OWNER_NAME filter:WORLD:world`
* Uprawnienie: `eb.cmd.show-placed`

#### Otwarcie edytora / menu

* Komenda: **/eb editor** lub **/eb show**
* Uprawnienie: `eb.cmd.editor` lub `eb.cmd.show`

#### Otwarcie edytora w celu edycji konkretnego EB

* Komenda: **/eb edit \{BlockID\}**
* Uprawnienie: `eb.cmd.edit`

#### Przeładowanie pluginu

* Komenda: **/eb reload**
* Uprawnienie: `eb.cmd.reload`

#### Przeładowanie pluginu (tylko 1 blok)

* Komenda: **/eb reload \{block\_id\}**
* Uprawnienie: `eb.cmd.reload`

**Przeładowanie folderu**

* Komenda: **/eb reload folder\:Name\_Of\_My\_Folder**
* Uprawnienie: `eb.cmd.reload`

#### Usunięcie ExecutableBlock

* Komenda: **/eb delete \{id\} confirm**
* Umieszczone bloki tego EB również są usuwane. Bez `confirm` komenda jedynie prosi o potwierdzenie.
* Uprawnienie: `eb.cmd.delete`

#### Wyświetlenie pliku ExecutableBlock

* Komenda: **/eb path \{id\}**
* Uprawnienie: `eb.cmd.path`

#### Wyświetlenie informacji o trzymanym EB

* Komenda: **/eb inspect**
* Pokazuje id, użycie, właściciela i zmienne przedmiotu bloku trzymanego w głównej ręce.
* Uprawnienie: `eb.cmd.inspect`

#### Lista zdarzeń, których nasłuchuje ExecutableBlocks

* Komenda: **/eb checkevents**
* Lista jest wysyłana do konsoli: plugin nasłuchuje tylko zdarzeń używanych przez Twoje bloki.
* Uprawnienie: `eb.cmd.checkevents`

#### Przeładowanie domyślnych bloków ExecutableBlock

* Komenda: **/eb default\_blocks**
* Uprawnienie: `eb.cmd.default_blocks`

#### Wyczyszczenie wszystkich cooldownów i opóźnionych komend EB

* Komenda: **/eb clear** **\[playerName]**
* Uprawnienie: `eb.cmd.clear`

:::info
Obsługuje także encje, wystarczy użyć UUID encji zamiast nazwy gracza
:::

#### Włączenie / wyłączenie actionbara EB

* Komenda: **/eb actionbar** **\{on or off\}**
* Uprawnienie: `eb.cmd.actionbar`

#### Umieszczenie EB w konkretnej pozycji

* Komenda: **/eb place \{id\} \{x\} \{y\} \{z\} \{world\}** \[direction]
* Uprawnienie: `eb.cmd.place`
* `[direction]`: (opcjonalnie) `NORTH`, `SOUTH`, `EAST`, `WEST`, `UP` lub `DOWN` (wielkość liter dowolna, z podpowiedziami po naciśnięciu Tab). Umieszczony blok jest obrócony w tym kierunku.
  * Ma pierwszeństwo przed [funkcjami kierunkowymi](/executableblocks/configurations/block-configuration/block-features#directional-features) bloku (`blockFaceOnPlace` z `forceBlockFaceOnPlace: true`).
  * Działa na blokach, które można obracać: blokach kierunkowych (piecach, obserwatorach, ulach dzikich pszczół...), blokach obracalnych (tabliczkach, głowach, banerach: nie `UP` / `DOWN`) oraz blokach z osią (pniach, filarach: `UP` / `DOWN` = pionowo). Kierunek, którego blok nie akceptuje, jest ignorowany.
  * Tylko dla ExecutableBlocks utworzonych za pomocą `BASIC_CREATION` lub `IMPORT_FROM_EXECUTABLE_ITEMS`, na serwerach 1.13+.
  * Bez tego argumentu nic się nie zmienia: blok jest umieszczany tak jak wcześniej.
* Przykład: `/eb place my_furnace 100 64 -20 world EAST`

#### Usunięcie EB w konkretnej pozycji

* Komenda: **/eb remove \{x\} \{y\} \{z\} \{world\}** \[replaceWithAir default true]
* Uprawnienie: `eb.cmd.remove`

#### Usunięcie wszystkich umieszczonych EB

* Komenda: **/eb remove-all** \[replaceWithAir default true] \[world]
* Oba argumenty są opcjonalne, w dowolnej kolejności: `true` / `false` to `replaceWithAir`, wszystko inne jest nazwą świata.
* Uprawnienie: `eb.cmd.remove-all`

#### Wypełnienie zaznaczonego regionu przy użyciu EB

* Wymaganie: Ta komenda wymaga pluginu [**worldEdit**](https://dev.bukkit.org/projects/worldedit)
* Komenda: **/eb we-place \{id\}**
* Uprawnienie: `eb.cmd.we-place`

#### Wypełnienie regionu WorldGuard przy użyciu EB

* Wymaganie: Ta komenda wymaga pluginu WorldGuard
* Komenda: **/eb wg-fill-region \{world\} \{region\_name\} stone:70,MyEb:30**
* Uprawnienie: `eb.cmd.wg-fill-region`

#### Zastąpienie bloków zaznaczenia przy użyciu EB

* Wymaganie: Ta komenda wymaga pluginu [**worldEdit**](https://dev.bukkit.org/projects/worldedit)
* Komenda: **/eb we-replace \{material or id of the EB to replace\} \{id of the new EB\}**
* Uprawnienie: `eb.cmd.we-replace`

#### Usunięcie wszystkich EB obecnych w zaznaczeniu bloków

* Wymaganie: Ta komenda wymaga pluginu [**worldEdit**](https://dev.bukkit.org/projects/worldedit)
* Komenda: **/eb we-remove \{replaceTheEBByAir true or false\}**
* Uprawnienie: `eb.cmd.we-remove`

#### Modyfikacja zmiennej EB

* Komenda: /eb modification \{set/modification\} variable \{world\} \{x\} \{y\} \{z\} \{variableName\} \{value\} 

#### Modyfikacja użycia EB

* /eb modification \{set/modification\} usage \{world\} \{x\} \{y\} \{z\} \{value\}

### Komendy give i take

#### Komenda give

* (Działa dla graczy offline)
* Komenda: 
  * **/eb give \{playername\} \{id\}**\{Variables:\{var\_id\:val\},Usage\:val\}** **\{quantity\}** \[giveOfflinePlayer default true]
* Uprawnienie: `eb.cmd.give`
* Przykłady:
  * Przykłady: 
    * **/eb give %player% Genesis\_Crystal\{Variables:\{vibraniun:10,proton:30\},Usage:10\} 3** 
    * **/eb give %player% SurgeBlade\{Variables:\{charge:%var\_charge%+1\},Usage:%usage%-1\} 1**
    * **/eb give %player% BoneBlade 1**

#### Komenda take

* Komenda: 
  * **/eb take \{playername\} \{id\} \{quantity\}**
* Uprawnienie: `eb.cmd.take`

#### Komenda giveall

* Komenda: 
  * **/eb giveall \{id\} \{quantity\}** **\[world]**
* Uprawnienie: `eb.cmd.giveall`

#### Danie EB do konkretnego slotu gracza 

* Komenda: 
  * **/eb giveslot \{playername\} \{id\}**\{Variables:\{var\_id\:val\},Usage\:val\}** **\{quantity\} \{slot\}**  **\[override true or false]**
  * Przykłady: 
    * **/eb giveslot Ssomar test\{Variables:\{x:"Hey",world:"Island"\},Usage:50\} 1 0**  
    * **/eb giveslot Special70 rum\{Usage:69420,Variables:\{tell\_me:"why",aint\_nothing:"BUT A HEARTBREAK"\\}\} 1 %slot%**
    * **/eb giveslot Ssomar xyz\{Variables:\{test:"Hello boss!"\},Usage:5\} 1 5**
  * _Domyślne użycie: użycie ustawione w konfiguracji Twojego EB_
  * _Override pozwala EB zająć ten slot, a jeśli znajdował się tam przedmiot, zostanie on przeniesiony do innego slotu lub wyrzucony na ziemię._
* Uprawnienie: `eb.cmd.giveslot`

**Danie każdego EB z konkretnego folderu graczowi**

* Komenda:
  * **/eb givefolder \{playername\} \{folder\} \{quantity\}**

### Komendy drop

#### Wyrzucenie EB w konkretnej lokalizacji / pozycji 

* Komenda: 
  * **/eb drop \{id\}** **\[quantity] \[world] \[x] \[y] \[z]**
  * _Domyślna ilość: 1_
  * _Domyślna lokalizacja: lokalizacja gracza, który wykonał tę komendę_
* Uprawnienie: `eb.cmd.drop`

### Custom trigger

Komendy:

* /eb run-custom-trigger trigger:\{activatorId\} // Wykona aktywator(y) dla wszystkich umieszczonych EB, które mają aktywator o podanym ID.
* /eb run-custom-trigger trigger:\{activatorId\} block:\{world,x,y,z\} // Wykona aktywator(y) tylko dla EB umieszczonego w podanej lokalizacji, jeśli ma aktywator o podanym ID.
