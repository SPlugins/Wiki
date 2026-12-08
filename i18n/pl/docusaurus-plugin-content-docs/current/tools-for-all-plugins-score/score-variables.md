---
description: >-
  Dowiedz się, jak używać zmiennych SCore: typy, zakresy, komendy /score
  variables, placeholdery i zmienne w ExecutableItems i ExecutableBlocks.
source_hash: 03903712f9f8f788
translated_at: '2026-12-08T14:05:48.568Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
# 🧮   SCore Variables

## Zmienne SCore

SCore ma integrację zmiennych, w której możesz przechowywać ciągi tekstu/liczby w zmiennych globalnie lub dla każdego gracza. Nie są zintegrowane z EI ani EB, ale są zintegrowane jako komendy (więc można ich używać w połączeniu z EI / EB)

Są przechowywane w `plugins/Score/variables`

### Typy zmiennych

| Typ        | Wyjaśnienie                              |
| ---------- | ---------------------------------------- |
| **STRING** | Pozwala przechowywać tekst               |
| **NUMBER** | Pozwala przechowywać liczbę              |
| LIST       | Pozwala przechowywać wiele wartości      |

### Zakres zmiennej (For)

| Typ        | Wyjaśnienie                                                                                                                                                  |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **GLOBAL** | Zmienna przechowywana globalnie oznacza, że istnieje jedna wartość i jest ona taka sama dla wszystkich                                                       |
| **PLAYER** | Zmienna przechowywana dla każdego gracza oznacza, że wartość jest niezależna dla każdego gracza. Wartości dwóch różnych graczy mogą więc być różne.          |

### Typy modyfikacji

| Typ              | Wyjaśnienie                                                                                                                            |
| ---------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| **SET**          | Ustawiasz statyczną wartość zmiennej                                                                                                   |
| **MODIFICATION** | Modyfikujesz zmienną (przydatne dla zmiennych INT, aby dodać wartość do liczby całkowitej lub odjąć określoną wartość)                |
| **LIST-ADD**     | Dotyczy tylko LIST, dodaje nową wartość do listy                                                                                       |
| **LIST-REMOVE**  | Dotyczy tylko LIST, usuwa wartość z listy                                                                                              |

:::danger
ID zmiennych nie może zawierać podkreślników, kropek ani spacji, ale - jest dozwolone
:::

## Narzędzia zmiennych

* /score variables list
  * Wyświetla ID wszystkich istniejących zmiennych
* /score variables info \{variable-id\} \[player]
  * Wyświetla wartość konkretnej zmiennej (opcjonalnie: dla konkretnego gracza)
* /score variables-create \{variable-id\}
  * Tworzy nową zmienną o podanym ID i otwiera edytor w grze
* /score variables-define  \{variable-id\} \{type\_of\_variable\} \{for\} \[material\_icon] \[default\_values...]
  * Pozwala utworzyć nową zmienną za pomocą komendy
* /score variables-delete \{variable-id\}
  * Usuwa zmienną o podanym ID
* /score variables
  * Otwiera edytor zmiennych w grze
* /score variables clear \{type\_of\_variable\} \{variable-id\} \[player]
  * Czyści wartość zmiennej (opcjonalnie: dla konkretnego gracza)
  * Jeśli zastąpisz \[player] przez **all,** wartość zostanie wyczyszczona dla wszystkich graczy
* /score variables set-default \{variable-id\} \{value\}
  * Zmienia domyślną wartość zmiennej (jedno słowo, bez spacji). Jest zapisywana w pliku zmiennej, więc zostaje po przeładowaniu
* /score variables \{modification\_type\} \{variable\_scope\} \{variable-id\} \{value\} \[player]
  * Pozwala zmodyfikować wartość istniejącej zmiennej.
  * Przykłady:
    * **Zmienne GLOBAL**:
      * /score variables SET GLOBAL exemple1 100
        * Ustawia wartość 100 dla zmiennej globalnej exemple1
      * /score variables MODIFICATION GLOBAL plop 100
        * Zwiększa zmienną globalną plop o +100
      * /score variables MODIFICATION GLOBAL plop -50
        * Zmniejsza zmienną globalną plop o -50
    * **Zmienne PLAYER**
      * /score variables SET PLAYER my-variable -20 Ssomar
        * Ustawia wartość -20 dla zmiennej my-variable dla gracza Ssomar
      * /score variables MODIFICATION PLAYER my-variable -50 Ssomar
        * Zmniejsza zmienną gracza my-variable o -50 dla Ssomar
    * **Przykłady dla typu LIST**
      * /score variables list-add PLAYER ThisIsTheNameOfMyVariable TEXT1 Ssomar
        * Dodaje wartości do listy
      * /score variables list-add PLAYER ThisIsTheNameOfMyVariable TEXT3 Ssomar index:0
        * Aby określić miejsce dodania wartości do listy, użyj funkcji index (0 to pierwszy element listy, więc TEXT3 zostanie dodane na początku listy)
      * /score variables list-remove PLAYER ThisIsTheNameOfMyVariable Ssomar
        * Usuwa ostatnią wartość
      * /score variables list-remove PLAYER ThisIsTheNameOfMyVariable Ssomar index:0
        * Usuwa konkretny indeks
      * /score variables list-remove PLAYER ThisIsTheNameOfMyVariable Ssomar value\:Test
        * Usuwa konkretną wartość

:::info
Variable-list działa także ze zmiennymi GLOBAL, ale musisz zmienić PLAYER -> GLOBAL i usunąć gracza z komendy
:::

## Placeholdery zmiennych

Wymaga to [PlaceholderAPI](https://www.spigotmc.org/resources/placeholderapi.6245/).

* %score\_variables\_\<variable-id>%
* %score\_variables\_\<variable-id>\_int%

:::info
Ponieważ placeholdery zmiennych SCore są obsługiwane przez PlaceholderAPI, możesz używać zmiennych SCore w ten sposób:

`%math_{score_variables_userLevel}*10%`
:::

#### Placeholdery dla typu LIST

* %score\_variables\_\<variable-id>\_\<index>%
  * Zwraca wartość pod konkretnym indeksem listy
  * Indeks może pochodzić z innego placeholdera zapisanego w nawiasach, jest on parsowany jako pierwszy: `%score_variables_myList_{score_variables_myIndex_int}%`
* %score\_variables\_\<variable-id>%
  * Zwraca wszystkie elementy listy
* %score\_variables-contains\_\<variable-name>\_\<value>%
  * Zwraca wartość logiczną informującą, czy lista zawiera daną wartość (true lub false)
* %score\_variables-size\_\<variable-name>%
  * Zwraca rozmiar listy

Co możesz zrobić dzięki tej funkcji -> przedmiot stworzony przez Ssomar

<details>

<summary>Terminator<br /><br />Ability : <br />- RIGHT CLICK to select entities<br />- SHIFT+RIGHT CLICK to explode them<br /><br />Najpierw musisz utworzyć zmienną, możesz użyć tej komendy:<br />/score variables-define myList LIST PLAYER<br /></summary>


```yaml
# Le nom ou nom d'affichage
name: '&6&l>> &7Terminator stick &6&l<<'
# La description de l'item
lore:
- '&7Select entites by right'
- '&7clicking on them !'
- '&eLimit: &63 entities'
- '&e'
- '&7Then shift + right click'
- '&7to make them explode !'
# Le matériau
material: STICK
usage: 1
usageLimit: -1
config_5: true
config_update: true
# Fonctionnalités de nourriture
foodFeatures:
  # La nutrition de la nourriture
  nutrition: 1
  # La saturation de la nourriture
  saturation: 1
  # La nourriture est-elle de la viande?
  isMeat: false
  # Le joueur peut-il toujours manger cette nourriture?
  canAlwaysEat: false
# Les fonctionnalités de masquage
# Masquer:
# Attributs, Enchantements, ...
hiders:
  # Masquer l'utilisation
  hideUsage: true
# Les activateurs / déclencheurs
activators:
  activator0:
    option: PLAYER_RIGHT_CLICK
    typeTarget: NO_TYPE_TARGET
    # Les emplacements où
    # l'activateur fonctionnera
    detailedSlots:
    - -1
    playerCommands:
    - SWING_MAIN_HAND
    - LAUNCH DEFAULT_INVISIBLE_ARROW_NO_GRAVITY_SPEED
  activator5:
    option: PROJECTILE_HIT_ENTITY
    # Les emplacements où
    # l'activateur fonctionnera
    detailedSlots:
    - -1
    playerCommands:
    - 'SENDMESSAGE &7You &cunselected &7the entity: &e%entity_name%'
    - score variables list-remove player myList %player% value:%entity_uuid%
    # Les conditions placeholders
    placeholdersConditions:
      plchCdt0:
        type: PLAYER_STRING
        comparator: EQUALS
        # La première partie de la condition
        part1: '%score_variables-contains_myList_%entity_uuid%%'
        # La deuxième partie de la condition
        part2: 'true'
    detailedEntities: []
    entityCommands: []
  activator2:
    option: PLAYER_LEFT_CLICK
    typeTarget: NO_TYPE_TARGET
    # Les emplacements où
    # l'activateur fonctionnera
    detailedSlots:
    - -1
    playerCommands:
    - FOR %score_variables_myList% > for1
    - score run-entity-command entity:%for1% JUMP 1
    - END_FOR for1
    - DELAYTICK 5
    - FOR %score_variables_myList% > for1
    - score run-entity-command entity:%for1% DAMAGE 100
    - END_FOR for1
    - execute at %player% run playsound minecraft:entity.ender_dragon.death master
      @a
    - score variables clear player myList %player%
    - SEND_MESSAGE &7You &cpulverized &7the selected entities &7but you can do many
      other things let's talk your imagination
    #
    playerConditions:
      ifSneaking: true
      # The message displayed
      # when the condition is not met
      ifSneakingMsg: ''
    # Les conditions placeholders
    placeholdersConditions:
      plchCdt0:
        type: PLAYER_NUMBER
        comparator: SUPERIOR
        # La première partie de la condition
        part1: '%score_variables-size_myList%'
        # La deuxième partie de la condition
        part2: '0'
        # Message si la condition n'est pas valide?
        messageIfNotValid: '&7To execute the ability you must to &cselect at least
          1 entity'
  activator1:
    option: PROJECTILE_HIT_ENTITY
    # Les emplacements où
    # l'activateur fonctionnera
    detailedSlots:
    - -1
    playerCommands:
    - 'SEND_MESSAGE &7You &aselected &7the entity: &e%entity_name%'
    - score variables list-add player myList %entity_uuid% %player%
    # Les conditions placeholders
    placeholdersConditions:
      plchCdt0:
        type: PLAYER_STRING
        comparator: EQUALS
        # La première partie de la condition
        part1: '%score_variables-contains_myList_%entity_uuid%%'
        # La deuxième partie de la condition
        part2: 'false'
      plchCdt1:
        type: PLAYER_NUMBER
        comparator: INFERIOR
        # La première partie de la condition
        part1: '%score_variables-size_myList%'
        # La deuxième partie de la condition
        part2: '3'
        # Message si la condition n'est pas valide?
        messageIfNotValid: '&4&l>> &7&oYou can''t select more than 3 entities'
    detailedEntities: []
    entityCommands: []
  activator3:
    # Le nom ou nom d'affichage
    name: cancelProjectileSelection
    option: PROJECTILE_HIT_ENTITY
    # Annuler l'événement vanilla
    cancelEvent: true
    # Les emplacements où
    # l'activateur fonctionnera
    detailedSlots:
    - -1
    playerCommands: []
    detailedEntities: []
    entityCommands: []
```


</details>

## ExecutableItems (zmienne przedmiotu)

ExecutableItems ma integrację zmiennych, w której możesz przechowywać ciągi tekstu/liczby/listy w zmiennych **wewnątrz** przedmiotu. Dzięki nim możesz tworzyć wiele mechanik w swoich przedmiotach.

:::info
Istnieją sposoby na zmianę zmiennej poza przedmiotem, za pomocą tych metod:\
\

#### Modyfikacja zmiennej

* PRZEZ KONSOLĘ
  * Komenda: 
    * /ei console-modification \{set/modification\} variable \{player\} \{slot\} \{variableName\} \{value\}
* W GRZE
  * Komenda:
    * /ei modification \{set/modification\} variable \{slot\} \{variableName\} \{value\}
:::

Aby sprawdzić placeholdery „Internal item variables”, zobacz tutaj

## ExecutableBlocks (zmienne bloku)

ExecutableBlocks ma integrację zmiennych, w której możesz przechowywać ciągi tekstu/liczby/listy w zmiennych **wewnątrz** bloku. Dzięki nim możesz tworzyć wiele mechanik w swoich blokach.

Aby sprawdzić placeholdery „Internal item/block variables”, zobacz tutaj
