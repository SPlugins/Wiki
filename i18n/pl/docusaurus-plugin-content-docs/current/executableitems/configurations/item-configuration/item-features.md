---
description: >-
  Poznaj wszystkie funkcje przedmiotów w ExecutableItems: materiał, nazwa, lore,
  atrybuty, trwałość, zmienne, Hiders i wiele więcej.
source_hash: c5f39c19c8bc6025
translated_at: '2026-12-08T14:00:11.961Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
import CustomTag from '@site/src/components/CustomTag';

# Funkcje przedmiotu

Lista funkcji przedmiotu. To pierwsze rzeczy, które powinieneś skonfigurować w swoim przedmiocie.

Funkcje premium są oznaczone tagiem:  <CustomTag type="premium" />

### Aktywatory

* Bardzo ważne funkcje, które pozwalają dodawać umiejętności do twojego przedmiotu
* Osobne wiki dla tej funkcji: [Lista aktywatorów EI](../activator-configuration/list-of-the-activators.md) i [Funkcje aktywatorów EI](/executableitems/configurations/activator-configuration/activators-features.md)


### Materiał przedmiotu

* Info: Materiał przedmiotu Minecraft, na którym opiera się ExecutableItem
* Przykład: jeśli chcę, aby bazowym przedmiotem ExecutableItem był DIAMOND, wystarczy ustawić

```yaml
material: DIAMOND
```

* Informacje o liście materiałów znajdziesz pod tym linkiem: [Lista materiałów](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/Material.html)
* Jeśli chcesz ustawić jako materiał przedmiotu niestandardową głowę, sprawdź ten link: [Ustawienia głowy](/executableitems/configurations/item-configuration/item-features#head-settings).

### Nazwa lub DisplayName przedmiotu

* Info: Wyświetlana nazwa przedmiotu. To nazwa, którą widać.
* Przykład: jeśli chcę, aby mój przedmiot miał jako wyświetlaną nazwę czerwony tytuł „Epic Sword”, wystarczy ustawić

```yaml
name: '&cEpic Sword'
```

* Jeśli chcesz użyć w wyświetlanej nazwie kolorów HEX, możesz zrobić to tak:
  * Wejdź na stronę, która pomoże ci wybrać wybrany kolor i uzyskać jego kod hex. Polecamy [https://htmlcolorcodes.com/](https://htmlcolorcodes.com/)
  * Następnie wybierz kolor i zapisz / skopiuj jego kod hex. [Odnośnik](https://imgur.com/a/tNWtA0a)
  * Do tego kodu hex musisz dodać na początku „#”, a całość umieszczasz przed tekstem, który chcesz pokolorować. #\<HEX\_COLOR\_CODE>\<What you want to color>
  * W efekcie otrzymasz coś takiego jak **`#DB6725&lPractice`**, a tekst będzie miał wybrany kolor [w grze](https://imgur.com/a/7umxduF).

### Lore, czyli opis przedmiotu

* Info: Lore, czyli opis przedmiotu
* Przykład:

```yaml
lore:
- '&7Insta-Boom Bomb'
- ''
- '&f&lABILITIES:'
- '&f&l - &a&lInsta-Boom &f&l(&3&lRIGHT-CLICK&f&l)'
- '&fRight-Click on a block to use. Can only'
- '&fharvest blocks mined using your bare hands.'
- '&fBlows up a 5x5x5 area from where you used'
- '&fthe bomb. Will mostly blow up the type of block'
- '&fthat you clicked and sometimes the blocks around it.'
```

* W lore możesz używać placeholderów. Pamiętaj tylko, że jeśli używasz placeholderów spoza pluginu, a potem dodasz do lore nową zawartość, na przykład niestandardowe zaklęcia lub własny tekst, to gdy któryś z placeholderów się odświeży, wszystko, co zostało dodane poza pluginami Ssomar, zostanie usunięte. Aby tego uniknąć, nie możesz odświeżać lore, ale to oznacza, że placeholdery nie będą aktualizowane. Musisz wybrać to, co wolisz. Podsumowując: DODATKOWE RZECZY W LORE oznaczają BRAK ODŚWIEŻANIA, co oznacza BRAK niestandardowych placeholderów EI w lore.

:::info
Aby zostawić pustą linię między liniami lore, możesz dodać '' w pliku config. Jeśli edytujesz lore w Minecraft za pomocą niestandardowego GUI, musisz wtedy użyć '\&f'.
:::

:::info
W darmowej wersji ExecutableItems jest linia „Made with ExecutableItems”. Nie można jej usunąć, to odpowiednik aktualizacji zwiększającej liczbę przedmiotów z 25 do 500.
:::

### Efekt świecenia (zaklęty blask)

* Info: Wartość boolean, która określa, czy ExecutableItem ma wyglądać, jakby świecił / był zaklęty.
* Przykład: 

```yaml
glow: true
```

### Wyłączenie zaklętego blasku <CustomTag type="version" version="1.20.5" />

* Info: Wartość boolean, która wymusza brak efektu świecenia przedmiotu, nawet jeśli jest zaklęty. 
* Przykład: 

```yaml
disableEnchantGlow : true
```

:::info
WSKAZÓWKA: Możesz też usunąć efekt świecenia z niektórych przedmiotów vanilla, na przykład z gwiazdy Netheru.
:::

### Wyświetlanie warunków w lore przedmiotu

* Info: Pozwala wyświetlać warunki w lore przedmiotu.
* Przykład: 

```yaml
displayConditions:
  playerConditions:
    ifSneaking: true
  worldConditions: {}
  itemConditions: {}
  placeholdersConditions: {}
  enableFeature: true
```

### Wytrzymałość przedmiotu

* Info: Ustaw wartość wytrzymałości przedmiotu.
  * Dla wersji 1.20.5 i starszych: wartość wytrzymałości musi być równa lub mniejsza niż maksymalna wytrzymałość vanilla wybranego przedmiotu.
  * Przykład: 
```yaml
durability: 150
```
  * Dla wersji 1.20.5 i nowszych: opcję wytrzymałości można dostosować, co umożliwia nowe funkcje, takie jak synchronizacja użycia ExecutableItem z wartością wytrzymałości. Pozwala też wybrać niestandardową maksymalną wytrzymałość.
  * Przykład:
```yaml
isDurabilityBasedOnUsage: true
maxDurability: 20 
durability: 19
```

### Zaklęcia przedmiotu

* Info: Ustawia początkowe zaklęcia, które ExecutableItem będzie miał po otrzymaniu.
* Przykład:

```yaml
enchantments:
  enchantment1: #ID Of this enchantment, you can add as many as you want
    enchantment: sharpness
    level: 1
```

### Unbreakable

* Info: Wartość boolean, która określa, czy ExecutableItem będzie niezniszczalny, czy nie
* Przykład: 

```yaml
unbreakable: true
```

### Atrybuty <CustomTag type="version" version="1.12" />

* Info: Możesz wybrać atrybuty ExecutableItem.
  * `attribute`: Typ atrybutu. Lista tutaj: [Lista atrybutów](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/attribute/Attribute.html)
  * `uuid`: Kod, którego Minecraft potrzebuje do przypisania modyfikatorów atrybutów. Możesz go zignorować.
  * `name`: Wyświetlana nazwa modyfikatora atrybutu. Przydaje się, by opisać, co on robi. Nie wpływa na nic poza wyświetlaniem go w GUI.
  * `operation`: Typ operacji, którą wykona AttributeModifier. Lista tutaj: [Operacje](https://hub.spigotmc.org/javadocs/spigot/org/bukkit/attribute/AttributeModifier.Operation.html)
  * `amount`: Wartość dla AttributeModifier, zostanie zastosowana do atrybutu przy użyciu wybranej operacji.
  * `slot`: Slot, w którym AttributeModifier będzie działać.
  * Przykład:

```yaml
attributes:
  attribute1: #Id of this attribute, you can add as many as you want
    attribute: GENERIC_ARMOR
    name: '&#x26;eDefault name'
    uuid: 8d6b9b6a-c84d-4c76-9b4d-81a1f44a04a0
    amount: 1.0
    operation: ADD_NUMBER
    slot: HAND
```

:::info
**Jeśli używasz wersji 1.12, musisz wykonać następujące kroki:**

* Ten proces wymaga wersji premium EI <CustomTag type="premium" />
* Wygeneruj swój przedmiot z atrybutami na stronie internetowej. Polecamy [https://mapmaking.fr/give1.12/](https://mapmaking.fr/give1.12/)
* Następnie nadaj sobie ten przedmiot w Minecraft
* Trzymając go w ręce, wpisz komendę /ei create \<id>
* I gotowe! Twój EI ma teraz automatycznie zaimportowane atrybuty.
:::

#### **Zachowanie domyślnych atrybutów**

* Info: Wartość boolean określająca, czy zachować domyślny atrybut przedmiotu.
* Przykład:

```yaml
keepDefaultAttributes: true
ignoreKeepDefaultAttributesFeature: false
```

:::warning
W wersji 1.21+ przedmiot bez własnych atrybutów, który nie ma tych dwóch linii, **traci domyślne atrybuty swojego materiału**: miecz uderza jak pięść, a element zbroi nie daje pancerza. ExecutableItems wypisuje takie przedmioty w konsoli po każdym wczytaniu. Aby naprawić wszystkie swoje przedmioty naraz: `/ei util-set-keepdefaultattributes-all-ei true`.
:::

:::info Stół kowalski
Z `keepDefaultAttributes: true` przedmiot ulepszony na stole kowalskim (z diamentu na netheryt) otrzymuje domyślne atrybuty nowego materiału (pancerz, wytrzymałość i odporność na odrzut netherytu). Atrybuty samego przedmiotu są zachowane.
:::

* Pod tym linkiem znajdziesz poradnik o atrybutach i ich funkcjach.

<iframe width="560" height="315" src="https://www.youtube.com/embed/HqyF0QBYIY4" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>


#### **ignoreKeepDefaultAttributesFeature:** 

* Info: Ignoruje ustawienie zachowania domyślnych atrybutów. Przydaje się w trzecim przypadku z wyjaśnienia w tabeli:
* Przykład:

```yaml
ignoreKeepDefaultAttributesFeature: true
```

### Custom model data <CustomTag type="version" version="1.14" />

* Info: 
  * Dla wersji Minecraft przed 1.21.4: liczba całkowita ustawiająca wartość funkcji customModelData przedmiotu. Przydaje się do tworzenia różnych tekstur dla przedmiotu.
  * Od wersji Minecraft 1.21.4 możesz dodawać także tekst i wartości boolean.
* Przykład: 

```yaml
# For the Minecraft version before 1.21.4
customModelData: 2232

# Since the 1.21.4
# Use ; to separate your data
customModelData: 1.0;true;hello;5.0;false;true;my text 2

# A vanilla item like this : /give @p brick[custom_model_data={floats:[1.0],flags:[true],strings:["hello"]}] 1
# Will look like this in EI : 
customModelData: 1.0;true;hello
```

* Poradnik: [https:/.ssomar.com/executableitems/questions-or-guides/premium-custom-textures](https:/.ssomar.com/executableitems/questions-or-guides/premium-custom-textures)

### Funkcje rzadkości przedmiotu <CustomTag type="version" version="1.20.5" />

* Info: Rzadkość to statystyka vanilla przypisana do przedmiotów i bloków, która oznacza ich wartość i łatwość zdobycia. Nie ma żadnego wpływu na rozgrywkę. Istnieją cztery poziomy rzadkości: Common, Uncommon, Rare i Epic.
  * `enableRarity`: Wartość boolean, która określa, czy funkcja jest włączona
  * `rarity`: Typ rzadkości
* Przykład:

```yaml
itemRarity:
  enableRarity: false
  rarity: COMMON
```

### Funkcje Equippable <CustomTag type="version" version="1.21.2" />

* Info: Ta sekcja konfiguruje zachowanie przedmiotu, który można założyć. Po włączeniu przedmiot można założyć w wyznaczonym slocie, opcjonalnie odtwarzając efekt dźwiękowy. Możesz też podać niestandardowy model dla założonego przedmiotu, określić, czy przedmiot otrzymuje obrażenia, gdy noszący zostanie zraniony, oraz ustawić flagi pozwalające na zamianę i pozbywanie się przedmiotu lub je blokujące. Dodatkowo możesz ograniczyć, które byty mogą założyć ten przedmiot.
  * `enable`: Ustaw na true, aby włączyć zakładanie tego przedmiotu
  * `slot`: Slot wyposażenia (np. CHEST, HEAD, LEGS, FEET), w którym przedmiot jest zakładany
  * `enableSound`: Wartość boolean, która określa, czy odtwarzać dźwięk po założeniu przedmiotu
  * `sound`: Efekt dźwiękowy odtwarzany po założeniu
  * `equipModel`: (Opcjonalnie) niestandardowy model założonego przedmiotu (np. „mynamespace:mymodel”)
  * `cameraOverlay`: (Opcjonalnie) niestandardowa nakładka kamery po założeniu przedmiotu
  * `damageableOnHurt`: Wartość boolean, która określa, czy przedmiot traci wytrzymałość, gdy noszący zostanie zraniony
  * `dispensable`: Wartość boolean, która określa, czy można się pozbyć przedmiotu (usunąć / wyrzucić)
  * `swappable`: Wartość boolean, która określa, czy przedmiot można założyć prawym kliknięciem (zostaje zamieniony z przedmiotem noszonym w tym slocie)
  * `allowedEntities`: Lista bytów, które mogą założyć ten przedmiot
* Przykład:

```yaml
equippableFeatures:
    enable: false
    slot: CHEST
    enableSound: false
    sound: ITEM_ARMOR_EQUIP_DIAMOND

    equipModel: "" # Example: "mynamespace:mymodel"
    cameraOverlay: "" # Example: "mynamespace:mymodel"

    damageableOnHurt: false
    dispensable: true
    swappable: true

    allowedEntities:
     - PLAYER
```

### Funkcje Repairable <CustomTag type="version" version="1.21.2" />

* Info: Funkcje związane z naprawą ExecutableItem.
  * `enable`: Wartość boolean, która określa, czy funkcja jest włączona
  * `repairCost`: Liczba całkowita, która oznacza koszt naprawy na kowadle
* Przykład:

```yaml
repairableFeatures:
    enable: false
    repairCost: 2 
```

### Glider <CustomTag type="version" version="1.21.2" />

* Info: Funkcja pozwalająca szybować z przedmiotem, tak jak z przedmiotem vanilla „elytra”.
* Przykład:

```yaml
glider: false
```

### itemModel <CustomTag type="version" version="1.21.2" />

* Info: Ścieżka niestandardowego modelu przedmiotu w paczce tekstur w formacie \<mynamespace\:model\_id>, która wskazuje na assets/\<mynamespace>/models/item/\<model\_id>.
* Przykład:

```yaml
itemModel: "" # "mynamespace:mymodel"
```

### tooltipModel <CustomTag type="premium" /> <CustomTag type="version" version="1.21.2" />

* Info: Ścieżka niestandardowego modelu tooltipa w paczce tekstur w formacie \<mynamespace\:model\_id>, która wskazuje na /assets/\<mynamespace>/textures/gui/sprites/tooltip/\<id>\_frame
* Przykład:

```yaml
tootipModel: "" # "mynamespace:mymodel"
```

### Funkcje związane z wyrzuconym przedmiotem

Tutaj dowiesz się o funkcjach, które są widoczne tylko wtedy, gdy przedmiot leży na ziemi.

#### Świecenie po wyrzuceniu

* Info: Po wyrzuceniu przedmiot ma efekt świecenia
* Przykład: 

```yaml
dropFeatures:
  glowDrop: false
```

#### Kolor świecenia po wyrzuceniu

* Info: Jeśli przedmiot ma włączone glowEffect, możesz wybrać kolor efektu świecenia po wyrzuceniu.
* Możliwe kolory: [Odnośnik do kolorów](https://hub.spigotmc.org/javadocs/spigot/org/bukkit/ChatColor.html)
* Przykład:

```yaml
dropFeatures:
  glowDrop: false
  glowDropColor: WHITE
```

#### Wyświetlana nazwa po wyrzuceniu przedmiotu

* Info: Wybierz, czy przedmiot będzie pokazywał swoją wyświetlaną nazwę jako unoszący się tekst po wyrzuceniu.
* Przykład: 

```yaml
dropFeatures:
  displayNameDrop: true
```

###  Tagi NBT

* Info: Wymaga pluginu [**NBTAPI**](https://www.spigotmc.org/resources/nbt-api.7939/) dostępnego na Spigot.
Ta funkcja pozwala dodawać własne tagi NBT do twojego ExecutableItem.
  * `type`: Typ przechowywanej wartości, np.:
    * BOOLEAN: true | false
    * STRING: car
    * INTEGER: 6
    * DOUBLE: 17.6
    * COMPOUND: Przykład poniżej, zależy od twoich potrzeb i tego, co chcesz dodać.
  * `key`: Klucz tekstowy, który reprezentuje to miejsce przechowywania NBT
  * `value`: Wartość tagu NBT, który dodajesz
* Przykład:

```yaml
nbt:
 '1': #Id of this nbt, you can add as many as you want
    type: INT
    key: 'MyKeyTag'
    value: 3
 '2': #Id of this nbt, you can add as many as you want
    type: STRING
    key: 'MyOtherKey'
    value: 'myValue'
 '3': #Id of this nbt, you can add as many as you want
    type: BOOLEAN
    key: 'KeyKeyKeykey'
    value: true
 '4': #Id of this nbt, you can add as many as you want
    type: DOUBLE
    key: 'KeyKeyKeykeykeykey'
    value: 0.5
 '5': #Id of this nbt, you can add as many as you want
    type: BYTE
    key: 'IsCustom'
    value: 1
 '6': #Id of this nbt, you can add as many as you want
    key: ExtraAttributes
    type: COMPOUND
    value:
      nbt:
        '0':
          key: id
          type: STRING
          value: TRIAL_OF_THE_SUN_GOD
 '7': #Id of this nbt, you can add as many as you want
    key: CanDestroy
    type: STRING_LIST
    value:
    - minecraft:stone
 '8':
    key: PublicBukkitValues
    type: COMPOUND
    value:
      nbt:
        '0':
          key: auraskills:item_modifiers
          type: COMPOUND_LIST
          value:
            '0':
              key: comp0
              nbt:
                '0':
                  type: COMPOUND
                  value:
                    nbt:
                      '0':
                        key: auraskills:stat
                        type: STRING
                        value: auraskills/wisdom
                      '1':
                        key: auraskills:value
                        type: DOUBLE
                        value: '%rand:1|10000%'
                      '2':
                        key: auraskills:operation
                        type: STRING
                        value: add
```

### Tagi Bukkit

* Info: Możesz dodawać do swojego ExecutableItem wartości tagów Bukkit.
* Przykład:

```yaml
tags:
 - mytag:blabla1
 - myothertag:blabla2
```

W grze będzie to widoczne w PublicBukkitValues, tak jak tutaj

```yaml
"executableitems:mytag":"blabla1"
"executableitems:myothertag":"blabla2"
```

W polu wartości NBT możesz też wpisywać placeholdery %rand%. Działa tylko dla typów danych STRING, INTEGER i DOUBLE
```yaml
nbt:
 '1': #Id of this nbt, you can add as many as you want
    type: INT
    key: 'MyKeyTag'
    value: '%rand:-100|100%'
```
Działa również w edytorze w grze
```
INTEGER::foo::%rand:1|2%
```  
  
Możesz też zapisywać NBT w PDC (Persistent Data Container), jeśli chcesz.
* Przykład w grze: `integer::take::0::true`
* Config przedmiotu:
```yml
nbt:
  '0':
    key: take
    saveInPDC: true
    type: INT
    value: 0
```

### Funkcje Hiders

* Info: Ustawienia związane z ukrywaniem funkcji, które normalnie są pokazywane w twoim ExecutableItem. Wszystkie funkcje, nawet ukryte, nadal będą działać.
  * `hideEnchantments`: Wartość boolean, która określa, czy zaklęcia ExecutableItem będą wyświetlane w lore.
  * `hideUnbreakable`: Wartość boolean, która określa, czy opis niezniszczalności będzie pokazywany w lore.
  * `hideAttributes`: Wartość boolean, która określa, czy atrybuty ExecutableItem będą wyświetlane w lore.
  * `hidePotionEffects`: Wartość boolean, która określa, czy efekty mikstur ExecutableItem będą wyświetlane w lore. W wersjach 1.20.5 i nowszych użyj hideAdditionalTooltip.
  *   hideAdditionalTooltip (dostępne tylko w wersjach 1.20.5 i nowszych) 

      Ustawienie pokazujące / ukrywające efekty mikstur, informacje o książkach i fajerwerkach, tooltipy map, wzory sztandarów oraz zaklęcia zaklętych książek. Zastępuje dawne hidePotionEffects
  * `hideUsage`: Wartość boolean, która określa, czy niestandardowa funkcja Usage z pluginu ExecutableItems dla samego przedmiotu będzie wyświetlana w lore.
    * Możesz wyświetlić usage ręcznie za pomocą placeholdera %usage%, dodając go podczas edycji lore.
  * `hideDye`: Wartość boolean, która określa, czy kolor barwnika (#\<color>) ExecutableItem będzie wyświetlany w lore.
  * `hideArmorTrim`: Wartość boolean, która określa, czy wykończenie zbroi ExecutableItem będzie wyświetlane w lore.
  * `hidePlacedOn`: Wartość boolean, która określa, czy tag NBT „Can be placed on: \[...]” ExecutableItem będzie wyświetlany w lore.
  * `hideDestroys`: Wartość boolean, która określa, czy tag NBT „Can destroy: \[...]” ExecutableItem będzie wyświetlany w lore.
  * `hideToolTip`: Wartość boolean, która określa, czy tooltip jest ukryty. (Dostępne tylko w wersjach 1.20.5 i nowszych)
* Przykład:

```yaml
hiders:
  hideEnchantments: false
  hideUnbreakable: false
  hideAttributes: false
  hidePotionEffects: false
  hideAdditionalTooltip: false
  hideUsage: false
  hideDye: false
  hideArmorTrim: false
  hidePlacedOn: false
  hideDestroys: false
  hideToolTip: false
```

### Funkcje Usage

Ta sekcja wyjaśnia, czym jest usage i jakie ma funkcje.

#### Usage

* Info: Usage to liczba całkowita przechowywana w twoim ExecutableItem, można ją zmieniać przez usageModification w aktywatorze lub za pomocą komend. Ale to nie tylko przechowywana wartość: została stworzona, by reprezentować „niestandardowy system wytrzymałości” twojego ExecutableItem, co oznacza, że jeśli usage jakoś dojdzie do 0, twój przedmiot zostanie usunięty.
* Przykład: 
  * Usage równe 1 nie oznacza, że przedmiot ma jeden punkt wytrzymałości, jak wyjaśniliśmy wcześniej, to niestandardowy system wytrzymałości. Przedmiot będzie trwał tak długo, jak usage nie osiągnie 0. Na przykład jeśli dodasz do przedmiotu aktywator z funkcją usageModification o wartości „-1”, to po jednorazowym uruchomieniu aktywatora twój przedmiot zniknie.
  * Idąc tym tropem, mamy usage 1: jeśli nie ma aktywatorów, które zmieniają usage przedmiotu, nasz przedmiot będzie trwał w nieskończoność, dopóki znowu... jakaś komenda lub nowy aktywator dodany do przedmiotu nie zmieni usage na wartość równą 0 lub mniejszą, wtedy przedmiot zostanie usunięty.
    * ```yaml
      usage: 1
      ```
  * Usage, jak powiedzieliśmy, nie jest tylko systemem wytrzymałości, bo może też rosnąć! Na przykład jeśli mamy aktywator, który zamiast ujemnej wartości w usageModification ma wartość dodatnią, to nasze usage będzie rosło po każdym uruchomieniu aktywatora ^^
  * Teraz, jeśli chcesz, aby twój przedmiot ani nie rósł, ani nie malał, czyli w zasadzie nie używał tej niestandardowej wartości, możesz ustawić usage na -1.
    * ```yaml
      usage: -1
      ```

#### Limit usage <CustomTag type="premium" />

* Info: Liczba całkowita, która ogranicza górną wartość, jaką może osiągnąć usage. (Wartość nie może wynosić 0)
* Przykład: 

```yaml
usageLimit: 600 #Usage will not be able to go up more than this value, -1 to don't take it into account
```

#### Użycia na dzień

* Info: Ogranicza, ile razy dziennie w rzeczywistości możesz użyć przedmiotu
* Przykład: 

```yaml
usePerDay:
  maxUsePerDay: 200 # -1 to ignore it
  messageIfMaxReached: '&4&l[ERROR] &c&oYou have reached the max use per day'
  cancelEventIfMaxReached: false
```

### Funkcje jedzenia <CustomTag type="version" version="1.20.5" />

* Info: Ta funkcja pozwala dostosować ustawienia jedzenia związane z twoim ExecutableItem
  * `nutrition`: Liczba całkowita, która oznacza, ile „połówek jedzenia” przywróci graczowi po zjedzeniu przedmiotu
    * Dla lepszego zrozumienia: gracz ma maksymalnie 20 punktów najedzenia, co w grze jest pokazane jako 10 ikon głodu, a każdą ikonę można podzielić na 2.
  * `saturation`: Liczba całkowita, która oznacza nasycenie, jakie gracz otrzyma po zjedzeniu przedmiotu.
  * `isMeat`: Wartość boolean, która sprawi, że przedmiot będzie traktowany jako jedzenie. Jest to wymuszone, to znaczy, jeśli ustawisz tę wartość na true, każdy przedmiot, nawet taki, którego nie da się zjeść, będzie traktowany jako jedzenie, a więc będzie można go zużyć.
  * `canAlwaysEat`: Wartość boolean, która określa, czy przedmiot można zawsze zjeść, nawet gdy pasek jedzenia gracza jest pełny.
*  Przykład:

```yaml
foodFeatures:
  nutrition: 1
  saturation: 1
  isMeat: false
  canAlwaysEat: true
```

### Funkcje Consumable <CustomTag type="version" version="1.21.4" />

* Info: Funkcje związane z przedmiotami zużywalnymi, pozwalają dostosować opcje konsumpcji, są zbliżone do funkcji jedzenia.
  * `enable`: Wartość boolean, która włącza lub wyłącza funkcje consumable
  * `animation`: ANIMATION\_TYPE odtwarzany podczas jedzenia / zużywania ExecutableItem
  * `sound`: SOUND odtwarzany podczas jedzenia / zużywania przedmiotu
  * `hasConsumeParticles`: Wartość boolean, która określa, czy przedmiot będzie wyrzucał cząsteczki podczas jedzenia
  * `consumeSeconds`: Liczba sekund, przez którą przedmiot jest jedzony / zużywany.
* Przykład:

```yaml
consumableFeatures:
  enable: true
  animation: SPYGLASS
  sound: ITEM.ARMOR.EQUIP_DIAMOND
  hasConsumeParticles: false
  consumeSeconds: 3
```

### Ustawienia mikstur

Tutaj możesz dostosować funkcje mikstury w swoim ExecutableItem, jeśli materiałem przedmiotu jest mikstura.

#### Kolor mikstury

* Info: Liczba całkowita koloru MapInfo, która reprezentuje kolor. Użyj strony takiej jak [https://www.tydac.ch/color/](https://www.tydac.ch/color/), aby uzyskać wartość MapInfo dla danego koloru.
* Przykład:

```yaml
potionFeatures:
  potionColor: 10265481
```

#### Typ mikstury

* Info: Typ mikstury, którym ma być przedmiot. To tylko funkcja wizualna, nie wpływa na rzeczywiste zachowanie mikstury. Lista jest dostępna tutaj: [Typy mikstur](https://hub.spigotmc.org/javadocs/spigot/org/bukkit/potion/PotionType.html)
* Przykład:

```yaml
potionFeatures:
  potionType: WIND_CHARGED
```

#### Efekty mikstury

* Info: Tutaj możesz stworzyć efekty mikstury, które będzie miał twój przedmiot
  * `potionEffectType`: Wybrany PotionEffectType, lista dostępna tutaj: [Efekty mikstur](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/potion/PotionEffectType.html)
  * `isAmbient: Wartość boolean, która sprawia, że mikstura jest ambient, przez co efekt mikstury wytwarza więcej półprzezroczystych cząsteczek.
  * `duration`: Liczba całkowita ticków (20 ticków = 1 sekunda), która oznacza czas trwania efektu mikstury.
  * `amplifier`: Liczba całkowita, która oznacza poziom / stopień / siłę efektu mikstury. Amplifier 0 oznacza poziom 1, amplifier 1 oznacza poziom 2 i tak dalej.
  * `hasParticles`: Wartość boolean, która włącza lub wyłącza pokazywanie cząsteczek efektu wokół gracza.
  * `hasIcon`: Wartość boolean, która włącza lub wyłącza pokazywanie ikony efektu w prawym górnym rogu ekranu gracza.
* Przykład:

```yaml
potionFeatures:
  potionColor: 10265481
  potionType: FIRE_RESISTANCE
  potionEffects:
    pEffect0:
      isAmbient: false
      duration: 30
      potionEffectType: HEALTH_BOOST
      amplifier: 0
      hasParticles: false
      hasIcon: false
```

### Kolor zbroi

* Info: Jeśli twój ExecutableItem jest skórzaną zbroją, możesz tutaj wybrać wartość koloru MapInfo, którą uzyskasz na tej stronie: [https://www.tydac.ch/color/](https://www.tydac.ch/color/), aby zmienić kolor.
  * <CustomTag type="version" version="1.21.3" /> Na Paper `armorColor` jest dostępne także dla pozostałych elementów zbroi (hełm, napierśnik, spodnie, buty z dowolnego materiału, zbroja konia i wilka) oraz dla elytry. Ustawia ich komponent vanilla `dyed_color`, którego niestandardowe modele (Nexo, ItemsAdder...) używają do zabarwienia: bez niego taki model może być niewidoczny. `/ei create` zachowuje ten kolor z przedmiotu trzymanego w ręce.
* Przykład:

```yaml
armorColor: 7702341
```

### Ustawienia głowy

Tutaj możesz wybrać konfigurację ustawień głowy, czyli niestandardowej głowy z wartości głowy gracza lub z bazy danych.

#### Jeśli nie masz pluginu z bazą głów <CustomTag type="version" version="1.13" />

* Jeśli chcesz dodać niestandardową głowę dla wersji 1.13 i nowszych bez pluginu z bazą danych, wykonaj następujące kroki:
  * Ustaw materiał ExecutableItem na PLAYER\_HEAD
  * Wejdź na stronę z niestandardowymi głowami, na przykład [https://minecraft-heads.com/custom-heads](https://minecraft-heads.com/custom-heads)
  *   Następnie pobierz Value głowy\

      
  * Teraz skopiuj tę wartość i wklej ją w funkcji headValue w ExecutableItems
  * Przykład:
  * ```yaml
    headValue: eyJ0ZXh0dXJlcyI6eyJTS0lOIjp7InVybCI6Imh0dHA6Ly90ZXh0dXJlcy5taW5lY3JhZnQubmV0L3RleHR1cmUvMTk4ZGY0MmY0NzdmMjEzZmY1ZTlkN2ZhNWE0Y2M0YTY5ZjIwZDljZWYyYjkwYzRhZTRmMjliZDE3Mjg3YjUifX19
    ```

#### Jeśli masz plugin Head Database <CustomTag type="version" version="1.12" />

* Jeśli chcesz dodać niestandardową głowę dla wersji 1.12 i nowszych i masz plugin z bazą głów, wykonaj następujące kroki:
  * Otwórz GUI swojego pluginu i znajdź ID głowy, którą chcesz
  * Następnie wklej je w funkcjach głowy w headDBID
  * Przykład:
  * ```yaml
    headDBID: 44328
    ```
* Tutaj masz linki, jeśli go nie masz i chcesz go zdobyć.
  * Wersja premium: [Head Database](https://www.spigotmc.org/resources/head-database.14280/)
  * Wersja darmowa: [Head DB](https://www.spigotmc.org/resources/headdb-head-menu-auto-update-free.84967/)

### whitelistedWorlds

* Info: Lista nazw światów (String), w których chcesz zablokować lub dopuścić używanie ExecutableItem przez graczy.
* Przykład:

```yaml
whitelistedWorlds:
- ZombieSurvivalWorld_the_end # This allows the use of the EI in that world
- '!ApocalypseWorld' # Using ! Disables the use of the EI in that world
```

### Przechowywanie informacji o przedmiocie

* Info: Wartość boolean, która określa, czy informacje są przechowywane w samym przedmiocie. Obecnie przechowuje funkcję „owner”. Jeśli więc chcesz używać placeholdera %owner% lub warunków związanych z właścicielem, musisz mieć tę opcję włączoną.
* Przykład:

```yaml
storeItemInfo: false
```

### Funkcje właściciela

#### canBeUsedOnlyByTheOwner

* Info: Wartość boolean, która określa, czy przedmiot może być używany tylko przez właściciela.
  * Działa to tylko wtedy, gdy przechowywanie informacji o przedmiocie jest włączone, aby przedmiot miał właściciela.
* Przykład: 

```yaml
canBeUsedOnlyByTheOwner: false
```

#### cancelEventIfNotOwner

* Info: Wartość boolean, która określa, czy gdy przedmiot nie jest używany przez właściciela, wszystkie eventy są anulowane. Oznacza to, że jeśli aktywatorem jest na przykład PLAYER\_BREAK\_BLOCK, a ktoś, kto nie jest właścicielem, spróbuje użyć tego przedmiotu, nie będzie mógł zniszczyć żadnego bloku, ponieważ wszystkie eventy zostaną anulowane.
  * Działa to tylko wtedy, gdy przechowywanie informacji o przedmiocie jest włączone, aby przedmiot miał właściciela.
* Przykład: 

```yaml
cancelEventIfNotOwner: false
```

#### onlyOwnerBlackListedActivators

* Info: Lista ID aktywatorów twojego ExecutableItem, to czarna lista, która wyłącza działanie funkcji canBeUsedOnlyByTheOwner. Oznacza to, że wszystkie ID aktywatorów podane tutaj, które wskazują na aktywator ExecutableItem, będą mogły być używane przez wszystkich, nawet jeśli canBeUsedOnlyByTheOwner jest ustawione na true.
  * Działa to tylko wtedy, gdy przechowywanie informacji o przedmiocie jest włączone, aby przedmiot miał właściciela.
* Przykład: 

```yaml
onlyOwnerBlackListedActivators:
- activator0
- activator1
```

### cancelEventIfNoPermission

* Info: Wartość boolean, która określa, czy gdy gracz nie ma uprawnienia (ei.item.\<id>) do używania przedmiotu, wszystkie eventy są anulowane. Oznacza to, że jeśli aktywatorem jest na przykład PLAYER\_BREAK\_BLOCK, a ktoś, kto nie ma uprawnienia do używania tego przedmiotu, spróbuje go użyć, nie będzie mógł zniszczyć żadnego bloku, ponieważ wszystkie eventy zostaną anulowane.

```yaml
cancelEventIfNoPermission: true
```

### Zachowanie przedmiotu po śmierci

* Info: Wartość boolean, która określa, czy gracz zachowa przedmiot po śmierci.
* Przykład: 

```yaml
keepItemOnDeath: true
```

:::info
Jest zgodne z funkcją keepInventory z WorldGuard oraz z zasadą gry keepInventory z vanilla
:::

### Wyłączenie stackowania <CustomTag type="premium" />

* Info: Wartość boolean, która określa, czy zablokować stackowanie ExecutableItem. Ustawienie tej funkcji na true sprawi, że customStackSize tego przedmiotu wyniesie 1.
* Przykład: 

```yaml
disableStack: true
```

### customStackSize <CustomTag type="premium" /> <CustomTag type="version" version="1.20.5" />

* Info: Liczba całkowita, która ustawia rozmiar stosu tego przedmiotu. Nadpisze aktualną liczbę przedmiotów w stosie.
* Aby lepiej to zrozumieć: diamond\_sword z vanilla ma rozmiar stosu 1, ponieważ nie można go stackować, a za pomocą tej funkcji możesz zwiększyć tę wartość. Z drugiej strony dirt ma rozmiar stosu 64, ale tutaj możesz go zmniejszyć, na przykład do 20.
* Przykład: 

```yaml
customStackSize: 32
```

### Ustawienia zmiennych

* Info: Zmienne to sposób przechowywania informacji w twoim ExecutableItem. Pozwalają śledzić ilości, zapisywać pozycje, a właściwie przechowywać cokolwiek chcesz. Pomagają tworzyć dynamiczne i konfigurowalne zachowania przedmiotów. Mamy na myśli to, że zmienne pozwalają tworzyć unikalne zachowania dla każdego przedmiotu, przechowując i śledząc dane specyficzne dla tego przedmiotu. Na przykład możesz śledzić, ile razy gracz użył danego przedmiotu lub ilu graczy zabił za jego pomocą.
  * `variableName`: Nazwa zmiennej, będzie używana jako odniesienie z %var\_\<name>%, aby użyć jej w lore, w komendach itd. Ta nazwa nie może być „id” ani „usage” ani zawierać spacji.
  * `type`: VariableType zmiennej, może to być jeden z następujących typów wraz z przykładami użycia:
    * STRING: Ten typ zmiennej pozwala przechowywać wartości STRING, takie jak słowa, liczby, litery, znaki itd. Na przykład możesz zapisać nazwę ostatnio uderzonego gracza. Ten typ zmiennej nie obsługuje `variableModification(type:MODIFICATION)` zwiększającego ani zmniejszającego wartość. Jest statyczna, chyba że zostanie zastąpiona przez `variableModification(type:SET)`, który nadpisze starą wartość.
    * NUMBER: Ten typ zmiennej pozwala przechowywać wartości FLOAT, czyli liczby. Na przykład jeśli chcesz zapisać liczbę zniszczonych bloków, liczbę zabójstw, odliczać sekundy przed wystąpieniem czegoś itd. Ten typ zmiennej obsługuje `variableModification(type:MODIFICATION)` i `variableModification(type:SET)`.
    * LIST: Ta zmienna jest zmienną typu lista, która przechowuje wartości STRING. Przydaje się do przechowywania listy rzeczy, na przykład do śledzenia klikniętych bloków i dołączania ich do tej listy, albo dołączania do niej zabitych graczy itd.
  * `isRefreshableClean`: Wartość boolean, która włącza czyszczenie przy odświeżaniu. Pozwala dodawać własne linie lore tak, by nie były usuwane przy aktualizacji zmiennej. Zalecamy ustawienie jej na true.
  * `refreshTagDoNotEdit`: Generowane automatycznie przez plugin. Pomaga w prawidłowym działaniu funkcji `isRefreshableClean`. Dlatego po prostu tego nie ruszaj.
  * `papiParser`: Wartość tekstowa zawierająca ciąg PlaceholderAPI, w którym znajduje się wartość zmiennej do sparsowania. Jej celem jest umożliwienie wstawiania wartości zmiennych do placeholderów PlaceholderAPI i wyświetlania wyników w lore. 
    * Np.:
      * ID zmiennej: `level`
      * Wartość tekstowa papiParser: `%math_<VAR>*<VAR>%`
        * Ciąg `<VAR>` reprezentuje aktualną wartość zmiennej po sparsowaniu. Jeśli chcesz umieścić wartość w kilku miejscach ciągu placeholdera PlaceholderAPI, wpisz `<VAR>` w miejscach, w których ma się znaleźć.
      * Ciąg placeholdera do wstawienia w lore: `%var_level_papi%`
* Przykład
  * ```yaml
    variables:
      var2:
        variableName: ThisVariableIsTypeIntegerAndICanDoModifications
        type: NUMBER
        default: 10.0
      var1:
        variableName: anotherVariable # This variable is type string
        type: STRING
        default: '' #It starts with no value, we can then change it from an activator or using commands
      var0:
        variableName: nameOfVariable
        type: LIST
        default:
        - value1
        - value2
        - '1'
        - '2'
    ```
* Więcej informacji o innych typach zmiennych znajdziesz na następnej stronie:
  * [Zmienne SCore](/tools-for-all-plugins-score/score-variables)

### Niestandardowe funkcje nadawania przedmiotu przy pierwszym wejściu

* Info: Tutaj możesz dostosować funkcję nadawania przedmiotu, gdy gracz wchodzi na serwer po raz pierwszy.
  * giveFirstJoin: Wartość boolean, która określa, czy funkcja jest włączona
  * giveFirstJoinAmount: Liczba całkowita, która oznacza, ile sztuk tego ExecutableItem otrzyma gracz.
  * giveFirstJoinSlot: Slot, w którym ExecutableItem zostanie nadany graczowi.
* Przykład:

```yaml
giveFirstJoinFeatures:
  giveFirstJoin: false
  giveFirstJoinAmount: 1
  giveFirstJoinSlot: 0
```

### Funkcja Item Recognition <CustomTag type="premium" />

* Info: Ta funkcja pozwala sprawić, by inne przedmioty, które nie są ExecutableItem, działały tak, jakby były edytowanym przez ciebie ExecutableItem. W skrócie chodzi o pracę z recognitions: to lista typów rozpoznawania, a jeśli jedno z nich zgadza się między twoim ExecutableItem a innym przedmiotem (nawet jeśli to nie jest ExecutableItem), funkcje ExecutableItem będą działać także na tym innym przedmiocie. Działa to tak długo, jak przedmiot jest rozpoznawany zgodnie z wymaganiami recognitions.
  * Dostępne opcje recognitions:
    * NAME:  Włącza rozpoznawanie dla wszystkich przedmiotów, które mają taką samą niestandardową nazwę jak ExecutableItem
    * MATERIAL: Włącza rozpoznawanie dla wszystkich przedmiotów, które mają taki sam materiał jak ExecutableItem
    * LORE: Włącza rozpoznawanie dla wszystkich przedmiotów, które mają takie samo lore jak ExecutableItem
* Na przykład jeśli stworzysz ExecutableItem diamentowy kilof, który ma aktywator PLAYER\_RIGHT\_CLICK i w komendach „SEND\_MESSAGE I am a pickaxe”, to przy każdym kliknięciu prawym przyciskiem ta wiadomość będzie wysyłana na czat Minecraft. Teraz, jeśli włączysz item recognition, powiedzmy dla materiału, WSZYSTKIE diamentowe kilofy na serwerze uruchomią ten aktywator i wiadomość zostanie wyświetlona.
* Przykład: 

```yaml
recognitions:
- NAME
- MATERIAL  
- LORE 
```

* Przykładowe scenariusze:
  * Jeśli przedmiot EI ma tylko item recognition `MATERIAL` i jest DIAMOND, wszystkie diamenty istniejące na serwerze będą zachowywać się jak ten przedmiot EI
  * Jeśli przedmiot EI ma tylko item recognition `NAME` i nazywa się „\&dAngle”, to próba użycia dowolnego przedmiotu o nazwie „\&dAngle” sprawi, że będzie się on zachowywał jak oryginalny przedmiot EI. ALE jeśli nazwa to „\&eAngle” lub inna, nie zadziała.
  * Jeśli przedmiot EI ma tylko item recognition `LORE`, przedmiot będzie zachowywał się jak EI tylko wtedy, gdy ma DOKŁADNIE takie same kody kolorów w liniach lore oraz każdą wielką i małą literę i znak w identycznej formie.
  * Jeśli przedmiot EI ma tylko item recognition `MATERIAL` i `NAME`, przedmioty muszą mieć DOKŁADNIE taką samą NAZWĘ i MATERIAŁ jak przedmiot EI, aby zostały uznane za przedmiot EI.
* Pamiętaj, że jeśli jeden z twoich ExecutableItems ma włączone item recognitions dla MATERIAL, nie powinieneś używać kolejnych item recognitions opartych na MATERIAL dla innego ExecutableItem z tym samym MATERIAL. Powodem jest to, że jeśli są 2 ExecutableItems z włączonym rozpoznawaniem MATERIAL i oba są DIAMOND\_BLOCK, to pierwszeństwo będzie miał tylko pierwszy w kolejności alfabetycznej, gdy ktoś uruchomi DIAMOND\_BLOCK.

## Funkcje use cooldown <CustomTag type="version" version="1.21.2" /> <CustomTag type="premium" />

* Info: Funkcja, która dodaje do przedmiotu cooldown użycia w stylu vanilla, podobny do cooldownu perły Endu lub owocu refrenu.
  * `cooldownGroup`: Wartość tekstowa, która definiuje grupę cooldownu. Przedmioty z tą samą grupą cooldownu będą dzielić ten sam cooldown. Musi być pisana małymi literami i mieć format NamespacedKey (np. „mygroup” lub „namespace:mygroup”)
  * `vanillaUseCooldown`: Liczba całkowita, która oznacza czas trwania cooldownu w sekundach
* Oba klucze znajdują się w głównym poziomie configu przedmiotu (nie w sekcji)
* Przykład:

```yaml
cooldownGroup: "custom_weapon_group"
vanillaUseCooldown: 5
```

:::info
Ten cooldown różni się od systemu cooldownu aktywatorów. To cooldown vanilla Minecraft, który pokazuje przedmiot „wyszarzony” na pasku szybkiego dostępu przez czas trwania cooldownu.
:::


## W zależności od typu przedmiotu

### Funkcje kontenera

* Info: Tutaj możesz dostosować funkcje kontenera, jeśli blok jest kontenerem, takim jak skrzynia lub beczka.
  * `isLocked`: Wartość boolean, która określa, czy kontener jest zablokowany
  * `lockedName`: Wartość tekstowa, która oznacza nazwę klucza, jeśli kontener jest zablokowany. To funkcja Minecraft: jeśli masz przedmiot o takiej samej nazwie jak lockedName, będziesz mógł otworzyć skrzynię, w przeciwnym razie nie.
  * `containerContent`: Lista materiałów w kontenerze po jego postawieniu, w formacie slot:\<slot>;\<material>
* Przykład:

```yaml
containerFeatures:
  isLocked: true
  lockedName: thisIsTheKey
  containerContent:
  - slot:0;minecraft:loom
```

### Tool Rules <CustomTag type="version" version="1.20.5" />

Info: Tutaj możesz wybrać zasady narzędzi.

#### Enable

* Info: Wartość boolean, która określa, czy Tool Rules są włączone.
* Przykład:

```yaml
toolRules:
  enable: true
```

#### Domyślna szybkość kopania

* Info: Wartość float, która ustawia domyślną szybkość kopania ExecutableItem.
* Przykład:

```yaml
toolRules:
  enable: true
  defaultMiningSpeed: 1.0
```

#### Obrażenia na zniszczenie bloku

* Info: Liczba całkowita, która ustawia wartość wytrzymałości odejmowaną po zniszczeniu bloku przez ExecutableItem. 
* Przykład:

```yaml
toolRules:
  enable: false
  damagePerBlock: 1
```

#### Specyficzne zasady narzędzia

* Info: Możesz wybrać szybkość kopania i możliwość wypadania przedmiotów dla określonych bloków przy użyciu ExecutableItem, aby dostosować narzędzie.
  * `miningSpeed`: Wartość float, która ustawia szybkość kopania ExecutableItem dla bloków wybranych w zasadzie narzędzia.
  * `correctForDrops`: Wartość boolean, która określa, czy blok zostanie upuszczony podczas używania ExecutableItems.
  * `blocks`: Lista BLOKÓW, do których mają być zastosowane zasady narzędzia.
* Przykład:

```yaml
toolRules:
  toolRule0: #ID Of this tool rule, you can add as many as you want
    miningSpeed: 1.0
    correctForDrops: true
    blocks:
    - STONE
  enable: true
```

### chargedProjectiles

* Info: Funkcja, która pozwala mieć już naładowane pociski, gdy ExecutableItem jest kuszą i zostaje nadany graczowi.
  * Format materiału musi mieć postać `minecraft:<id>`. Na razie obsługuje przedmioty vanilla.
* Przykład:

```yaml
material: CROSSBOW
chargedProjectiles:
- minecraft:arrow
```

### bundleContent

* Info: Funkcja, która pozwala mieć już zawartość w środku, gdy ExecutableItems jest pakietem (bundle) i zostaje nadany graczowi.
  * Format materiału musi mieć postać `minecraft:<id>`. Na razie obsługuje przedmioty vanilla.
* Przykład:

```yaml
material: BUNDLE
bundleContent:
- minecraft:stone
- minecraft:dirt
```

### Funkcje fajerwerków

* Info: Funkcja, która pozwala dostosować fajerwerki, jeśli ExecutableItems jest fajerwerkiem.
* Przykład:

```yaml
fireworkFeatures:
  lifeTime: 1
  fireworkExplosions:
    explosion_0:
      colors:
      - BLUE
      fadeColors:
      - RED
      type: BALL_LARGE
      hasTrail: true
      hasTwinkle: true
    explosion_1:
      colors:
      - GREEN
      fadeColors: []
      type: CREEPER
      hasTrail: true
      hasTwinkle: true
```

Dla kolorów możesz użyć zwykłych [nazw kolorów](https://hub.spigotmc.org/javadocs/spigot/org/bukkit/ChatColor.html)  lub `RGB-<0-255>-<0-255>-<0-255>`

### Funkcje spawnera <CustomTag type="version" version="1.20.5" />

* Info: Funkcja, która pozwala tworzyć niestandardowe spawnery za pomocą ExecutableItems
* Ustawienia:
  * `spawnCount`: Określa, ile bytów pojawia się przy każdym spawnie
  * `spawnDelay`: Określa opóźnienie pierwszego spawnu po postawieniu spawnera (w tickach, 20 ticków = 1 sekunda)
  * `spawnRange`: Zasięg spawnu
  * `requiredPlayerRange`: Określa, w jakiej maksymalnej odległości musi znajdować się gracz, aby aktywować spawner
  * `minSpawnDelay`: Minimalne opóźnienie między kolejnymi spawnami  (w tickach, 20 ticków = 1 sekunda)
  * `minSpawnDelay`: Maksymalne opóźnienie między kolejnymi spawnami  (w tickach, 20 ticków = 1 sekunda)
  * `maxNearbyEntities`: Maksymalna liczba bytów wokół spawnera
  * `addSpawnerNbtToItem`: Określa, czy tag komponentów spawnera jest dodawany do przedmiotu (lepiej zostawić false). Gdy jest false, plugin doda tagi dopiero w momencie postawienia spawnera.
  * `potentialSpawns`: Określa potentialSpawns twojego spawnera wraz z wagą

:::tip
Lepiej najpierw stworzyć spawner w [MCStaker](https://mcstacker.net/?cmd=give), potem nadać go sobie w grze, a na końcu trzymać go w ręce + wpisać /ei create.\
Automatycznie zaimportuje to funkcje spawnera do twoich ExecutableItems.
:::

* Przykład:

```yaml
spawnerFeatures:
  spawnCount: 4
  spawnDelay: 20
  spawnRange: 4
  requiredPlayerRange: 16
  minSpawnDelay: 200
  maxSpawnDelay: 800
  maxNearbyEntities: 6
  potentialSpawns:
  # {THE ENTITY};the weight for this SpawnerEntry, when added to a spawner entries with higher weight will spawn more often.
  - '{BlockState:{Name:"minecraft:diorite"},id:"minecraft:falling_block"};1' 
  - '{id:"minecraft:chicken"};1' 
  addSpawnerNbtToItem: false
```

### Funkcje Instrument <CustomTag type="version" version="1.20.5" />

* Info: Funkcja, która pozwala dostosować dźwięk koziego rogu dla przedmiotów. Ta funkcja działa tylko dla przedmiotów z materiałem GOAT_HORN.
  * `enable`: Wartość boolean, która włącza lub wyłącza funkcje instrumentu
  * `instrument`: Dźwięk instrumentu muzycznego, który zostanie odtworzony po użyciu koziego rogu. [Instrumenty muzyczne](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/MusicInstrument.html)
* Przykład:

```yaml
material: GOAT_HORN
instrumentFeatures:
  enable: true
  instrument: DREAM_GOAT_HORN
```

### Funkcje Weapon <CustomTag type="version" version="1.21.5" /> <CustomTag type="paper" />

* Info: Funkcja, która pozwala skonfigurować ustawienia walki specyficzne dla broni w przedmiotach.
  * `enable`: Wartość boolean, która włącza lub wyłącza funkcje broni
  * `disableBlockingTime`: Liczba całkowita, która oznacza, jak długo (w sekundach) tarcza celu będzie wyłączona po trafieniu tą bronią
  * `damagePerAttack`: Liczba całkowita, która oznacza obrażenia wytrzymałości, jakie ta broń otrzymuje przy każdym ataku (domyślnie: 5)
* Przykład:

```yaml
weaponFeatures:
  enable: true
  disableBlockingTime: 3
  damagePerAttack: 2
```


### Funkcje Blocks attacks <CustomTag type="version" version="1.21.5" /> <CustomTag type="paper" />

* Info: Funkcja, która pozwala skonfigurować sposób blokowania ataków przez przedmioty, podobnie jak w tarczach. Dzięki temu każdy przedmiot może blokować obrażenia.
  * `enable`: Wartość boolean, która włącza lub wyłącza funkcje blokowania ataków
  * `blockDelay`: Liczba całkowita, która oznacza opóźnienie w sekundach, zanim przedmiot będzie mógł znowu blokować po użyciu
  * `blockSound`: Dźwięk odtwarzany po skutecznym zablokowaniu ataku
  * `disableSound`: Dźwięk odtwarzany, gdy blokowanie zostaje wyłączone (po przeciążeniu)
  * `disableCooldownScale`: Wartość double (mnożnik) określająca, jak długo trwa wyłączenie blokowania po przeciążeniu (domyślnie: 1.0)
  * `damageReductions`: Lista konfiguracji redukcji obrażeń, które określają, jak bardzo obrażenia są zmniejszane dla poszczególnych typów obrażeń
  * `bypassedBy`: Typ obrażeń, który całkowicie omija to blokowanie
* Przykład:

```yaml
blockAttacksFeatures:
  enable: true
  blockDelay: 1
  blockSound: ITEM_SHIELD_BLOCK
  disableSound: ITEM_SHIELD_BREAK
  disableCooldownScale: 1.5
  damageReductions:
    reduction_0:
      baseDamageBlocked: 2.0
      factorDamageBlocked: 0.5
      horizontalBlockingAngle: 90.0
      damageTypes:
      - ARROW
      - MOB_ATTACK
    reduction_1:
      baseDamageBlocked: 1.0
      factorDamageBlocked: 0.25
      horizontalBlockingAngle: 180.0
      damageTypes:
      - EXPLOSION
  bypassedBy: VOID
```

#### Konfiguracja redukcji obrażeń

Każdy wpis redukcji obrażeń ma następujące ustawienia:
* `baseDamageBlocked`: Bazowa ilość blokowanych obrażeń (stała redukcja)
* `factorDamageBlocked`: Procent blokowanych obrażeń (0.5 = 50% redukcji)
* `horizontalBlockingAngle`: Kąt w stopniach, z którego ataki mogą być blokowane (90 = przednia ćwiartka, 180 = przednia połowa, 360 = wszystkie kierunki). Musi być większy niż 0.
* `damageTypes`: Lista typów obrażeń, do których ta redukcja się stosuje. Dostępne typy znajdziesz w [Typy obrażeń](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/damage/DamageType.html).

:::tip
Dzięki tej funkcji możesz tworzyć niestandardowe „tarcze” z różnych materiałów. Na przykład możesz zrobić książkę, która blokuje obrażenia magiczne, albo diament, który blokuje ataki fizyczne!
:::
