---
description: >-
  Poznaj wszystkie komendy i uprawnienia pluginu ExecutableItems: tworzenie,
  nadawanie i edycja przedmiotów, cooldowny oraz uprawnienia administracyjne.
source_hash: d4c9c98cad31be22
translated_at: '2026-12-08T13:58:54.872Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
import CustomTag from '@site/src/components/CustomTag';

# ⌨️ Komendy i uprawnienia

Na tej stronie dowiesz się o komendach i uprawnieniach pluginu ExecutableItems.

Funkcje premium są oznaczone tagiem:  <CustomTag type="premium" />

## Uprawnienia

**WSKAZÓWKA dla początkujących:**

:::info
Aby nadać uprawnienia do wszystkich przedmiotów, polecam pobrać plugin do uprawnień, taki jak [**Luckperms**](https://www.spigotmc.org/resources/luckperms.28140/). Gdy już masz plugin do uprawnień, wystarczy nadać uprawnienie **`ei.item.*`**, a dla Luckperms komenda to **`/lp group default permission set ei.item.* true`**
:::

#### Uprawnienie do przedmiotu

* Info: Uprawnienie pozwalające graczowi używać ExecutableItems.
  * Uprawnienie do używania konkretnego ExecutableItem o danym ID: `ei.item.{id}`
  * Uprawnienie do używania wszystkich ExecutableItems: `ei.item.*` 
  * Negatywne uprawnienie zabraniające używania konkretnego ExecutableItems o danym ID: `-ei.item.{id}` <CustomTag type="premium" />
* Przykład: `ei.item.test`

#### Uprawnienie do pomijania cooldownu

* Info: Uprawnienie pozwalające graczowi nie mieć cooldownu podczas używania ExecutableItems. 
  * Podczas testów musisz testować bez op/operatora/admina.
  * Uprawnienie do pomijania cooldownu konkretnego ExecutableItems o danym ID: `ei.nocd.{id}`
  * Uprawnienie do pomijania cooldownu wszystkich ExecutableItems: `ei.nocd.*`
* Przykład: `ei.nocd.test`

#### Wszystkie uprawnienia

* Info: Uprawnienie, które nadaje wszystkie uprawnienia dla ExecutableItems.
  * Uważaj! To uprawnienie nadaje dosłownie każde uprawnienie, nawet administracyjne.
  * Uprawnienie: `ei.*`
* Jeśli chcesz nadać konkretne uprawnienie, czytaj dalej. Poniżej opisano każdą komendę wraz z jej uprawnieniem.

#### Uprawnienia do wszystkich komend

* Info: Uprawnienie, które nadaje uprawnienia do wszystkich komend ExecutableItems.
  * Uprawnienie: `ei.cmds`
* Jeśli chcesz nadać konkretne uprawnienie, czytaj dalej. Poniżej opisano każdą komendę wraz z jej uprawnieniem.

## Komendy

Tutaj dowiesz się o komendach ExecutableItems. W wyjaśnieniach będzie się powtarzać kilka określeń, oto one:

* SsomarPluginsItem: To ID utworzonego ExecutableItem, może to być na przykład "Excalibur", "SuperPickaxe", "turtle", "12345", czyli nazwa, którą sami ustaliliśmy.
* SsomarPluginsPlayer: To nazwa gracza, na przykład "Vayk\_", "Ssomar", "Special70", "Tidal\_Flame".

Format komend będzie zawierał różne symbole:

* \{\} : Jeśli argument jest otoczony przez \{\}, oznacza to, że jest wymagany do uruchomienia komendy.
* \[] : Jeśli argument jest otoczony przez \[], oznacza to, że jest opcjonalny przy uruchamianiu komendy.

Pojawią się też różne kolory (ale idea jest taka sama jak w przypadku \{\} i \[] ):

* Niebieski: Obowiązkowy
* Pomarańczowy: Opcjonalny

### Komendy ogólne

#### Utwórz nowy ExecutableItem

* Komenda: **/ei create \{id\}**
  * `id`: ID ExecutableItem.
  * Jeśli chcesz **skopiować przedmiot z innego pluginu** albo niestandardowy przedmiot vanilla (Banner, Shield, ...), to proste! Weź go do głównej ręki i wykonaj tę komendę create.
* Przykład: `/ei create SsomarPluginsItem`
* Uprawnienie: `ei.cmd.create`

#### Utwórz nowy ExecutableItem z celowanego bloku

* Komenda: /ei create-from-block \{id\}
  * `id`: ID ExecutableItem.
* Przykład: `/ei create-from-block SsomarPluginsItem`
* Uprawnienie: `ei.cmd.create-from-block`

#### Otwórz edytor / menu

* Komenda: **/ei editor** lub **/ei show**
* Uprawnienie: `ei.cmd.editor` lub `ei.cmd.show`
* Na liście ikona każdego przedmiotu pokazuje podgląd jego nazwy wyświetlanej, lore, zaklęć i atrybutów. Można to wyłączyć za pomocą [editorIconPreview](/tools-for-all-plugins-score/score/general-config#editoriconpreview) w configu SCore.

#### Przeładuj plugin

* Komenda: **/ei reload**
* Uprawnienie: `ei.cmd.reload`

**Przeładuj tylko 1 przedmiot**

* Komenda: **/ei reload \{id\}**
  * `id` : ID ExecutableItem.
* Przykład: `/ei reload SsomarPluginsItem`
* Uprawnienie: `ei.cmd.reload`

**Przeładuj folder**

* Komenda: **/ei reload folder\:Name\_Of\_My\_Folder**
* Uprawnienie: `ei.cmd.reload`

#### Wygeneruj ponownie domyślne configi przedmiotów

* Komenda: **/ei default\_items**
* Uprawnienie: `ei.cmd.default_items`

#### Usuń ExecutableItem

* Komenda: **/ei delete \{id\}**
  * `id`: ID ExecutableItem.
* Przykład: `/ei delete SsomarPluginsItem`
* Uprawnienie: `ei.cmd.create`

#### Edytuj ExecutableItem za pomocą komendy

* Komenda: **/ei edit \{id\}**
  * `id` : ID ExecutableItem.
* Przykład: `/ei edit SsomarPluginsItem`
* Uprawnienie: `ei.cmd.edit`

#### Wyczyść wszystkie cooldowny i opóźnione komendy ExecutableItems

* Komenda: **/ei clear \{target\} \[optionaltarget]**
  * `target`
    * Możesz użyć nazw graczy, aby wybrać gracza jako cel
    * Możesz użyć UUID, aby wybrać byt jako cel.
  * `optional_target`
    * ALL: Resetuje opóźnione komendy, cooldowny i actionbary gracza.
    * DELAYED\_COMMANDS: Resetuje wszystkie opóźnione komendy wywołane przez DELAY i DELAYTICK.
    * COOLDOWNS: Resetuje wszystkie cooldowny gracza dla wszystkich przedmiotów.
    * ACTIONBARS - Resetuje wszystkie actionbary gracza pochodzące z niestandardowej komendy ACTIONBAR.
* Przykład: `/ei clear SsomarPluginsPlayer COOLDOWNS`
* Uprawnienie: `ei.cmd.clear`

#### Włącz / wyłącz actionbar ExecutableItems

* Komenda: **/ei actionbar \{on or off\}**
* **Przykład:** `/ei actionbar off`
* Uprawnienie: `ei.cmd.actionbar`

#### Sprawdź ExecutableItem trzymany w głównej ręce

* Komenda: **/ei inspect**
  * Aby użyć tej komendy, ExecutableItem musi mieć włączoną funkcję zapisywania informacji o przedmiocie. [Store item info](/executableitems/configurations/item-configuration/item-features#store-item-info)
  * Wynik:
    * Usage
    * Owner UUID
    * Owner name
    * ExecutableItems ID
    * Variables 
* Uprawnienie: `ei.cmd.inspect`

#### Usuń właściciela EI trzymanego w ręce

* Komenda: **/ei unowned**
  * Aby odebrać przedmiot właścicielowi, przedmiot musi wcześniej mieć właściciela. W tym celu funkcja [Store item info](/executableitems/configurations/item-configuration/item-features#store-item-info) musi być włączona dla tego ExecutableItem
  * Po uruchomieniu tej komendy następny gracz, który wejdzie w interakcję z tym przedmiotem, zostanie nowym właścicielem. (Nie może być operatorem/op/adminem)
* Uprawnienie: `ei.cmd.unowned`

#### Zabierz EI z ekwipunku gracza

* Komenda: **/ei take \{player\} \{id\} \{quantity\}**
  * `player`: Nazwa gracza, któremu zostanie zabrany przedmiot
  * `id`: ID ExecutableItems
  * `quantity`: Liczba całkowita określająca ilość do usunięcia
* Przykład: `/ei take SsomarPluginsPlayer SsomarPluginsItem 1`
* Uprawnienie: `ei.cmd.take`

#### Odśwież ExecutableItem(s) graczy do ich najnowszej wersji konfiguracji

* Info: Ta komenda odświeża ExecutableItemID(s) do ich najnowszej wersji z configu. Oznacza to, że jeśli gracz ma ExecutableItem w starej wersji, na przykład z atrybutem GENERIC\_ARMOR ustawionym na 10, a następnie zmienisz wartość tego atrybutu w configu ExecutableItem, nie zostanie ona zaktualizowana u gracza. Aby umożliwić tę aktualizację, możesz użyć tej komendy, dzięki czemu przedmiot zostanie odświeżony i zamiast 10 będzie miał nową, zaktualizowaną wartość.
  * Aby odświeżenie zadziałało, wybrane ExecutableItem(s) muszą znajdować się w ekwipunku gracza, w przeciwnym razie nie zostaną odświeżone
  * Wskazówka: innym sposobem na takie odświeżenie jest użycie [Auto update item](/executableitems/configurations/activator-configuration/activators-features#auto-update-item)
* Komenda: **/ei refresh \{player\} \{ExecutableItemID\}** **\{resetUsage\} \{resetDurability\}**
  * `player`: Nazwa konkretnego gracza lub "all", aby wybrać wszystkich graczy online.
  * `ExecutableItemID`: Nazwa konkretnego ExecutableItem lub "all", aby wybrać wszystkie utworzone ExecutableItems.
  * `option`: Argument odświeżania
    * Opcje:
      * MATERIAL
      * NAME
      * LORE
      * DURABILITY
      * ATTRIBUTES
      * ENCHANTS
      * CUSTOM_MODEL_DATA
      * ARMOR_SETTINGS
      * USAGE
      * ITEM_RARITY
      * BOOK
      * EQUIPPABLE
      * REPAIRABLE
      * HIDERS
      * INSTRUMENT
      * TOOL_RULES
      * FIREWORK
      * FIREWORK_EXPLOSION
      * CONTAINER
      * HEAD
      * BANNER
      * FOOD
      * CONSUMABLE
      * BUNDLE
      * BLOCK_STATE
      * CHARGED_PROJECTILES
      * MYFURNITURE
      * SPAWNER
      * WEAPON
      * BLOCK_ATTACKS
      * TOOLTIP_MODEL
      * ALL_OPTIONS (Wykonuje wszystkie powyższe zadania)
* Uprawnienie: `ei.cmd.refresh`

#### **Zmień właściciela ExecutableItem trzymanego w ręce**

* Komenda: **/ei set\_owner** **\{player\}**
  * `player`: Nazwa gracza, który ma zostać celem tej komendy
    * Działa z graczami offline.
* Uprawnienie: `ei.cmd.set_owner`

#### Włącz tryb debugowania

* Info: Tryb, w którym każdy aktywator wysyła użytkownikowi różne wiadomości, aby poznać stan aktywatora i zrozumieć, dlaczego nie działa lub jak jest uruchamiany.
* Komenda: **/ei debug**
* Uprawnienie: `ei.cmd.debug`

#### Wyświetl zestawy i to, co nosi gracz <CustomTag type="premium" />

* Info: Wyświetla wczytane [zestawy](/executableitems/configurations/sets-configuration) (`plugins/ExecutableItems/sets`). Po podaniu gracza: noszone części oraz aktywny poziom dla każdego zestawu.
* Komenda: **/ei sets** **[player]**
* Uprawnienie: `ei.cmd.sets`

#### Wywołaj jeden aktywator (aby przetestować przedmiot)

* Info: Uruchamia jeden aktywator ExecutableItem, który gracz ma przy sobie, bez wykonywania gestu (kliknięcia, uderzenia, skoku...). Przydatne do testowania configu. Wszystko inne działa jak zwykle: szczegółowe sloty, warunki, cooldowny, usage i komendy. Przedmiot jest wyszukiwany w podanym slocie, a w razie braku w głównej ręce, drugiej ręce, zbroi, a potem w całym ekwipunku.
* Komenda: **/ei trigger \{player\} \{item id\} \{activator id\}** **[slot:N] [target:nearest|\{player\}|\{uuid\}] [block:x,y,z] [click:left|right] [input:JUMP_PRESS...]**
  * `target`: byt lub gracz dla aktywatorów, które mają cel (uderzenie, kliknięcie w byt...). Domyślnie ten, na który patrzy gracz.
  * `block`: blok dla aktywatorów, które mają blok docelowy. Domyślnie blok, na który patrzy gracz.
  * `click`: dla aktywatorów ze szczegółowym kliknięciem. Domyślnie `right` (`left` dla `PLAYER_LEFT_CLICK`).
  * `input`: wymagane dla `PLAYER_INPUT`.
* Wskazówka: jeśli nic się nie dzieje, uruchom **/ei debug**, aby zobaczyć, który test zatrzymuje aktywator.
* Uprawnienie: `ei.cmd.trigger`

#### Sprawiaj, aby wszystkie ExecutableItems zachowywały domyślne atrybuty swojego materiału

* Info: Ustawia [Keep default attributes](/executableitems/configurations/item-configuration/item-features#keep-default-attributes) w **każdym** wczytanym ExecutableItem (`keepDefaultAttributes: true`, `ignoreKeepDefaultAttributesFeature: false`) i zapisuje ich pliki. W wersji 1.21+ ExecutableItems wypisuje w konsoli po każdym wczytaniu przedmioty, które bez tego tracą obrażenia / pancerz swojego materiału. Przy `false` każdy przedmiot otrzymuje `keepDefaultAttributes: false`.
* Komenda: **/ei util-set-keepdefaultattributes-all-ei \{true or false\}**
* Przykład: `/ei util-set-keepdefaultattributes-all-ei true`
* Uprawnienie: `ei.cmd.util-set-keepdefaultattributes-all-ei`

### Komendy give

#### Komenda give

* Info: Komenda do nadania graczowi ExecutableItem w pierwszym dostępnym slocie.
* Komenda: **/ei give \{player\} \{id\} \{Variables:\{var\_id\:value\},Usage\:value\} \{quantity\} \[giveOfflinePlayer]**
  * `player`: Nazwa gracza, który będzie celem tej komendy
  * `id`: ID ExecutableItem do nadania.
    * Wartości opcjonalne: Aby dodać tę niestandardową konfigurację, w formacie nie może być żadnych spacji. 
      * `Variables`: Możesz wybrać zestaw zmiennych przy nadawaniu przedmiotu.
        * ✅`{Variables:{a:"1",b:"2",c:"3"}}` # Bez użycia spacji
        * ❌`{Variables:{a : "1",b: "2",c :"3"}}` # Użycie spacji
      * `Usage:` Możesz wybrać wartość usage przy nadawaniu przedmiotu
        * ✅`{Usage:5}` # Bez użycia spacji
        * ❌`{Usage : 5}` # Użycie spacji
      * `Durability`: Możesz zdecydować, ile wytrzymałości straci przedmiot przy nadawaniu go użytkownikowi
        * ✅`{Durability:5}` # Bez użycia spacji
        * ❌`{Durability : 5}` # Użycie spacji
  * `quantity`: Ilość przedmiotów do nadania
  * `giveOfflinePlayer`: Wartość logiczna określająca, czy przedmiot zostanie nadany graczowi offline, czy nie. Domyślnie ta wartość to true.
* Przykłady: (We wszystkich tych przykładach komenda jest uruchamiana wewnątrz ExecutableItems, aby sparsować placeholdery takie jak %player%,%var\_name% i %usage%)
  * `/ei give %player% Genesis_Crystal{Variables:{vibraniun:10,proton:30},Usage:10} 3` 
  * `/ei give %player% SurgeBlade{Variables:{charge:%var_charge%+1},Usage:%usage%-1} 1`
  * `/ei give SsomarPluginsPlayer BoneBlade 1`
  * `/ei give edp445 cupcake{Durability:12} 1`
* Uprawnienie: `ei.cmd.give`

#### Komenda Give All

* Komenda: **/ei giveall \{id\} \{quantity\} \[world] \[giveOfflinePlayer]**
  * `id`: ID ExecutableItem do nadania.
  * `quantity`: Ilość przedmiotów do nadania
  * `world`: Opcjonalny argument świata, w którym uruchamiana jest komenda. Dzięki temu gracze, którzy nie są w tym świecie, nie otrzymają ExecutableItem.
  * `giveOfflinePlayer`: Wartość logiczna określająca, czy przedmiot zostanie nadany graczowi offline, czy nie. Domyślnie ta wartość to true.
* Uprawnienie: `ei.cmd.giveall`

#### Nadaj EI w konkretnym slocie gracza <CustomTag type="premium" />

* Komenda: **/ei giveslot \{player\} \{id\} \{Variables:\{var\_id\:value\},Usage\:value\} \{quantity\} \{slot\} \[override true or false]**
  * `player`: Nazwa gracza, który będzie celem tej komendy
  * `id`: ID ExecutableItem do nadania.
    * Wartości opcjonalne: Aby dodać tę niestandardową konfigurację, w formacie nie może być żadnych spacji. 
      * `Variables`: Możesz wybrać zestaw zmiennych przy nadawaniu przedmiotu.
        * ✅\{Variables:\{a:"1",b:"2",c:"3"\\}\} # Bez użycia spacji
        * ❌\{Variables:\{a : "1",b: "2",c :"3"\\}\} # Użycie spacji
      * `Usage`: Możesz wybrać wartość usage przy nadawaniu przedmiotu
        * ✅\{Usage:5\} # Bez użycia spacji
        * ❌\{Usage : 5\} # Użycie spacji
  * `quantity`: Ilość przedmiotów do nadania
  * `slot`: Slot gracza, w którym zostanie nadany ten przedmiot.
  * `override`: Wartość logiczna określająca, czy nadpisać slot, jeśli znajduje się w nim już przedmiot. W takim przypadku zostanie on przeniesiony, a jeśli ekwipunek gracza jest pełny, wyrzucony na ziemię.
* Przykłady: 
  * **`/ei giveslot`**`SsomarPluginsPlayer`**`test{Variables:{x:"Hey",world:"Island"},Usage:50} 1 0`**  
  * **`/ei giveslot`**`SsomarPluginsPlayer`**`rum{Usage:69420,Variables:{tell_me:"why",aint_nothing:"BUT A HEARTBREAK"}} 1 %slot%`**
* Uprawnienie: `ei.cmd.giveslot`

**Nadaj graczowi każde EI z konkretnego folderu**

* Info: Komenda do nadania graczowi folderu pluginu.
* Komenda: **/ei givefolder \{player\} \{folder\} \{quantity\}**
  * `player`: Nazwa gracza, który będzie celem tej komendy
* Uprawnienie: `ei.cmd.givefolder`

### Komendy drop

#### Upuść EI w konkretnej lokalizacji / pozycji 

* Komenda: **/ei drop \{id\} \{quantity\} \{\[world] \[x] \[y] \[z]\}**
  * `id`: ID ExecutableItem do nadania.
  * `quantity`: Ilość przedmiotów do upuszczenia. Domyślnie 1.
  * location: Cała lokalizacja jest opcjonalna. Jeśli chcesz ją dodać, musisz wypełnić kolejne argumenty:
    * `world`: Świat, w którym przedmiot zostanie upuszczony.
    * `x`: Współrzędna X, w której przedmiot zostanie upuszczony.
    * `y`: Współrzędna Y, w której przedmiot zostanie upuszczony.
    * `z`: Współrzędna Z, w której przedmiot zostanie upuszczony.
* Przykłady:  (We wszystkich tych przykładach komenda jest uruchamiana wewnątrz ExecutableItems, aby sparsować placeholdery takie jak %player%,%var\_name% i %usage%)
  * `/ei drop totemshatter 1 %world% %x% %y% %z%`
  * `ei drop nuclearWar{Usage:3,Variables:{niconico:"nii"}} 25 %block_world% %block_x% %block_y% %block_z%`
  * `ei drop cybert1_5{Variables:{eh:5},Usage:5} 1 world 535 74 1329`
* Uprawnienie: `ei.cmd.drop`

### Komendy modyfikacji

#### Zmodyfikuj wartość usage ExecutableItem

* Komenda: 
  * W grze: **/ei modification \{set or modification\} usage \{slot\} \{value\}**
  * W konsoli: **/ei console-modification \{set or modification\} usage \{player\} \{slot\} \{value\}**
  * Parametry:
    * `set or modification`
      * set: Ustawia nową wartość \{value\} i zastępuje starą
      * modification: Przydatne do dodawania modyfikacji, zwiększa lub zmniejsza pierwotną wartość o \{value\}
    * `player`: Nazwa gracza, który będzie celem tej komendy
    * `slot`: Slot gracza, w którym zostanie nadany ten przedmiot.
      * Więcej informacji o slotach znajdziesz tutaj: [Slots info](/tools-for-all-plugins-score/general-questions-or-guides/utilities#slots) 
    * `value`: Wartość użyta do modyfikacji.
* Uprawnienie: `ei.cmd.modification`

#### Zmodyfikuj wartość zmiennej ExecutableItem

* Komenda: 
  * W grze: **/ei modification \{set or modification\} variable \{slot\} \{variableName\} \{value\}**
  * W konsoli: **/ei console-modification \{set or modification\} variable \{player\} \{slot\} \{variableName\} \{value\}**
  * Parametry:
    * `set or modification`
      * set: Ustawia nową wartość \{value\} i zastępuje starą
      * modification: Przydatne do dodawania modyfikacji, zwiększa lub zmniejsza pierwotną wartość o \{value\}
    * `player`: Nazwa gracza, który będzie celem tej komendy
    * `slot`: Slot gracza, w którym zostanie nadany ten przedmiot.
      * Więcej informacji o slotach znajdziesz tutaj: [Slots info](/tools-for-all-plugins-score/general-questions-or-guides/utilities#slots) 
    * `variableName`: Nazwa zmiennej, do której chcesz zastosować typeOfModication z wybraną wartością.
    * `value`: Wartość użyta do modyfikacji.
* Uprawnienie: `ei.cmd.modification`

#### Wyszukaj ExecutableItem na serwerze

* Info: Podaje informacje o tym, gdzie na Twoim serwerze znajdują się ExecutableItems o ID \{id\}.
* Komenda: **/ei search \{id\} \{searchMode\}**
  * `id`: ID ExecutableItem, którego szukasz
  * `searchMode`: Typ wyszukiwania
    * players: Szuka ExecutableItem w ekwipunkach wszystkich graczy **online**.
    * containers: Szuka ExecutableItem we wszystkich **wczytanych** kontenerach.
    * all: Szuka obiema metodami.
* Przykład:
  * `/ei search EternalSword all`
* Uprawnienie: `ei.cmd.search`

#### Pobierz ścieżkę pliku ExecutableItem

* Info: Ta komenda wyświetla bezwzględną ścieżkę w systemie plików do pliku konfiguracji konkretnego ExecutableItem. Przydatne dla deweloperów lub administratorów serwera, którzy muszą zlokalizować i edytować pliki przedmiotów bezpośrednio.
* Komenda: **/ei path \{id\}**
  * `id`: ID ExecutableItem, którego ścieżkę chcesz uzyskać
* Przykład:
  * `/ei path ExcaliburSword`
  * Wynik: `[ExecutableItems] The path of ExcaliburSword is /path/to/plugins/ExecutableItems/Items/ExcaliburSword.yml.`
* Uprawnienie: `ei.cmd.path`

#### Sprawdź informacje o optymalizacji eventów

* Info: Ta komenda wyświetla szczegółowe informacje o optymalizacji obsługi eventów w ExecutableItems oraz statystyki wydajności. Pokazuje, które eventy są nasłuchiwane, i podaje informacje o przedmiotach używających niestandardowego rozpoznawania (co może wpływać na wydajność). Wynik jest wysyłany do konsoli serwera.
* Komenda: **/ei checkevents**
* Wynik zawiera:
  * Listę zoptymalizowanych eventów i stan ich listenerów
  * Liczbę ExecutableItems używających niestandardowego rozpoznawania
  * Ostrzeżenia o wpływie na wydajność
  * Zalecenia dotyczące lepszej wydajności
* Uprawnienie: `ei.cmd.checkevents`

:::info
Wynik tej komendy jest wysyłany do **konsoli**, a nie do gracza w grze. Sprawdź konsolę serwera, aby zobaczyć szczegółowe informacje.
:::

:::tip
Przedmioty z niestandardowym rozpoznawaniem mogą wpływać na wydajność. Komenda pokaże Ci, ile przedmiotów używa tej funkcji. Jeśli masz problemy z wydajnością, rozważ zmniejszenie liczby przedmiotów z włączonym niestandardowym rozpoznawaniem.
:::

### Komendy paczki tekstur

#### Odśwież paczkę tekstur ExecutableItems

* Komenda: **/ei refresh-pack**
* Info: Odświeża i ponownie wczytuje paczkę tekstur ExecutableItems dla wszystkich graczy online. Przydatne po wprowadzeniu zmian w niestandardowych teksturach.
* Uprawnienie: `ei.cmd.refresh-pack`

#### Pobierz domyślną paczkę tekstur ExecutableItems

* Komenda: **/ei download-default-pack**
* Info: Pobiera domyślną paczkę tekstur ExecutableItems z oficjalnego repozytorium i automatycznie ją rozpakowuje. Jeśli `selfHostPack` jest włączone w config.yml, paczka zostanie automatycznie zarejestrowana i udostępniona z Twojego serwera. Jest to przydatne do:
  * Pierwszej konfiguracji paczki tekstur
  * Przywrócenia domyślnej paczki po modyfikacjach
  * Aktualizacji do najnowszej wersji domyślnej paczki
* Wymagania:
  * `selfHostPack: true` musi być ustawione w config.yml, aby działał automatyczny hosting
  * Serwer musi mieć połączenie z internetem, aby pobrać paczkę
* Uprawnienie: `ei.cmd.download-default-pack`

:::info
**Opcje hostingu:**
- **Własny hosting na Twoim serwerze**: Ustaw `selfHostPack: true` w config.yml, a paczka będzie hostowana bezpośrednio przez plugin
- **Hosting zewnętrzny**: Jeśli chcesz hostować paczkę samodzielnie (na stronie internetowej, w CDN itp.), ustaw adres URL pobierania w `texturesPackUrl` w config.yml
- **Bez hostingu**: Jeśli żadna z opcji nie jest włączona, paczka zostanie pobrana i rozpakowana lokalnie, ale nie zostanie dystrybuowana do graczy
:::

### Custom triggers

* Info: ExecutableItems ma komendy do uruchamiania niestandardowych triggerów. Jeśli chcesz wiedzieć, czym są i jak ich używać, sprawdź informacje tutaj: [Custom triggers](/tools-for-all-plugins-score/custom-triggers) 

### WorldGuard

* Możesz użyć flag WorldGuard, aby włączyć/wyłączyć wszystkie aktywatory EI
```
/rg flag <region> ei-activators deny # disables ALL EI activators in the region
/rg flag <region> ei-activators allow # re-enables them (this is the default)
```

* Komunikat o błędzie można skonfigurować na przykład w /ExecutableItems/locale/locale_EN.yml
```yml
disableRegion: '&8[&4Executable&7Items&8] &cYou cant use &e%item%&c in this region!'
```
