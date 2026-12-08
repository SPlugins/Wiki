---
description: >-
  Zjisti, jak používat proměnné SCore: typy, rozsah, příkazy a placeholdery,
  včetně proměnných předmětů a bloků v ExecutableItems a ExecutableBlocks.
source_hash: 03903712f9f8f788
translated_at: '2026-12-08T14:39:51.891Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
# 🧮   SCore Variables

## Proměnné SCore

SCore obsahuje integraci proměnných, do kterých můžeš ukládat řetězce a čísla globálně nebo pro každého hráče. Nejsou integrované v EI ani EB, ale jsou integrované jako příkazy (takže je lze použít v kombinaci s EI / EB).

Ukládají se do `plugins/Score/variables`

### Typy proměnných

| Typ        | Vysvětlení                         |
| ---------- | ---------------------------------- |
| **STRING** | Umožňuje ukládat text              |
| **NUMBER** | Umožňuje ukládat číslo             |
| LIST       | Umožňuje ukládat více hodnot       |

### Rozsah proměnné (For)

| Typ        | Vysvětlení                                                                                                                                      |
| ---------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| **GLOBAL** | Proměnná uložená globálně znamená, že existuje jedna hodnota a je stejná pro všechny                                                            |
| **PLAYER** | Proměnná uložená pro každého hráče znamená, že hodnota je pro každého hráče nezávislá. Hodnota dvou různých hráčů tedy může být odlišná.        |

### Typy úprav

| Typ              | Vysvětlení                                                                                                                         |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| **SET**          | Nastavíš proměnné statickou hodnotu                                                                                                |
| **MODIFICATION** | Upravíš proměnnou (užitečné pro proměnné typu INT, k přičtení hodnoty k celému číslu nebo k odečtení určité hodnoty)               |
| **LIST-ADD**     | Určeno pouze pro LIST, přidá do seznamu novou hodnotu                                                                              |
| **LIST-REMOVE**  | Určeno pouze pro LIST, odebere ze seznamu hodnotu                                                                                  |

:::danger
ID proměnných nesmí obsahovat podtržítka, tečky ani mezery, ale - je v pořádku
:::

## Nástroje pro proměnné

* /score variables list
  * Zobrazí ID všech existujících proměnných
* /score variables info \{variable-id\} \[player]
  * Zobrazí hodnotu konkrétní proměnné (volitelně: pro konkrétního hráče)
* /score variables-create \{variable-id\}
  * Vytvoří novou proměnnou s uvedeným ID a otevře editor ve hře
* /score variables-define  \{variable-id\} \{type\_of\_variable\} \{for\} \[material\_icon] \[default\_values...]
  * Umožňuje vytvořit novou proměnnou pomocí příkazu
* /score variables-delete \{variable-id\}
  * Smaže proměnnou s uvedeným ID
* /score variables
  * Otevře editor proměnných ve hře
* /score variables clear \{type\_of\_variable\} \{variable-id\} \[player]
  * Vymaže hodnotu proměnné (volitelně: pro konkrétního hráče)
  * Pokud nahradíš \[player] slovem **all,** vymaže se hodnota pro všechny hráče
* /score variables set-default \{variable-id\} \{value\}
  * Změní výchozí hodnotu proměnné (jedno slovo, bez mezer). Ukládá se do souboru proměnné, takže zůstane zachována i po reloadu
* /score variables \{modification\_type\} \{variable\_scope\} \{variable-id\} \{value\} \[player]
  * Umožňuje upravit hodnotu existující proměnné.
  * Příklady:
    * **GLOBAL proměnné**:
      * /score variables SET GLOBAL exemple1 100
        * Nastaví hodnotu 100 globální proměnné exemple1
      * /score variables MODIFICATION GLOBAL plop 100
        * Zvýší globální proměnnou plop o +100
      * /score variables MODIFICATION GLOBAL plop -50
        * Sníží globální proměnnou plop o -50
    * **PLAYER proměnné**
      * /score variables SET PLAYER my-variable -20 Ssomar
        * Nastaví hodnotu -20 proměnné my-variable pro hráče Ssomar
      * /score variables MODIFICATION PLAYER my-variable -50 Ssomar
        * Sníží hráčskou proměnnou my-variable o -50 pro Ssomar
    * **Konkrétní příklady pro typ LIST**
      * /score variables list-add PLAYER ThisIsTheNameOfMyVariable TEXT1 Ssomar
        * Přidá hodnoty do seznamu
      * /score variables list-add PLAYER ThisIsTheNameOfMyVariable TEXT3 Ssomar index:0
        * Chceš-li určit místo, kam se hodnota v seznamu přidá, použij funkci index (0 je první prvek seznamu, takže TEXT3 se přidá na začátek seznamu)
      * /score variables list-remove PLAYER ThisIsTheNameOfMyVariable Ssomar
        * Odebere poslední hodnotu
      * /score variables list-remove PLAYER ThisIsTheNameOfMyVariable Ssomar index:0
        * Odebere konkrétní index
      * /score variables list-remove PLAYER ThisIsTheNameOfMyVariable Ssomar value\:Test
        * Odebere konkrétní hodnotu

:::info
Variable-list funguje i s GLOBAL proměnnými, ale místo PLAYER je potřeba použít GLOBAL a z příkazu odstranit hráče
:::

## Placeholdery proměnných

K tomu je potřeba [PlaceholderAPI](https://www.spigotmc.org/resources/placeholderapi.6245/).

* %score\_variables\_\<variable-id>%
* %score\_variables\_\<variable-id>\_int%

:::info
Protože placeholdery proměnných SCore podporuje PlaceholderAPI, můžeš proměnné SCore používat takto:

`%math_{score_variables_userLevel}*10%`
:::

#### Placeholdery určené pro LIST

* %score\_variables\_\<variable-id>\_\<index>%
  * Vrátí hodnotu na konkrétním indexu seznamu
  * Index může pocházet z jiného placeholderu zapsaného v hranatých závorkách, ten se zpracuje jako první: `%score_variables_myList_{score_variables_myIndex_int}%`
* %score\_variables\_\<variable-id>%
  * Vrátí všechny prvky seznamu
* %score\_variables-contains\_\<variable-name>\_\<value>%
  * Vrátí boolean, který říká, zda seznam obsahuje danou hodnotu (true nebo false)
* %score\_variables-size\_\<variable-name>%
  * Vrátí velikost seznamu

Co můžeš s touto funkcí dělat -> Předmět vytvořený Ssomar

<details>

<summary>Terminator<br /><br />Schopnost : <br />- PRAVÝ KLIK pro výběr entit<br />- SHIFT+PRAVÝ KLIK pro jejich explozi<br /><br />Nejdřív je potřeba vytvořit proměnnou, můžeš použít tento příkaz:<br />/score variables-define myList LIST PLAYER<br /></summary>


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

## ExecutableItems (proměnné předmětů)

ExecutableItems obsahuje integraci proměnných, do kterých můžeš ukládat řetězce, čísla a seznamy **uvnitř** předmětu. Díky nim můžeš ve svých předmětech vytvářet různé mechaniky.

:::info
Existují způsoby, jak změnit proměnnou mimo předmět, pomocí těchto metod:\
\

#### Úprava proměnné

* PŘES KONZOLI
  * Příkaz: 
    * /ei console-modification \{set/modification\} variable \{player\} \{slot\} \{variableName\} \{value\}
* PŘÍMO VE HŘE
  * Příkaz:
    * /ei modification \{set/modification\} variable \{slot\} \{variableName\} \{value\}
:::

Placeholdery pro „Internal item variables“ najdeš zde

## ExecutableBlocks (proměnné bloků)

ExecutableBlocks obsahuje integraci proměnných, do kterých můžeš ukládat řetězce, čísla a seznamy **uvnitř** bloku. Díky nim můžeš ve svých blocích vytvářet různé mechaniky.

Placeholdery pro „Internal item/block variables“ najdeš zde
