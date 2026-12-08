---
description: >-
  Přehled všech příkazů a oprávnění pluginu ExecutableItems: give, drop, reload,
  refresh, úpravy předmětů, ladění a další, s příklady použití.
source_hash: d4c9c98cad31be22
translated_at: '2026-12-08T14:32:46.046Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
import CustomTag from '@site/src/components/CustomTag';

# ⌨️ Příkazy a oprávnění

Na této stránce se dozvíš o příkazech a oprávněních pluginu ExecutableItems.

Prémiové funkce jsou označeny tagem: <CustomTag type="premium" />

## Oprávnění

**TIP pro začátečníky:**

:::info
Abys dal oprávnění všech předmětů, doporučuji ti stáhnout si plugin pro správu oprávnění, například [**Luckperms**](https://www.spigotmc.org/resources/luckperms.28140/). Jakmile ho máš, stačí dát oprávnění **`ei.item.*`**, pro Luckperms je příkaz **`/lp group default permission set ei.item.* true`**
:::

#### Oprávnění k předmětu

* Info: Oprávnění, které hráči umožňuje používat ExecutableItems.
  * Oprávnění k použití konkrétního ExecutableItem podle ID: `ei.item.{id}`
  * Oprávnění k použití všech ExecutableItems: `ei.item.*` 
  * Negativní oprávnění, které zakáže konkrétní ID ExecutableItems: `-ei.item.{id}` <CustomTag type="premium" />
* Příklad: `ei.item.test`

#### Oprávnění k obejití cooldownu

* Info: Oprávnění, díky kterému hráč nemá cooldown při používání ExecutableItems. 
  * Při testování musíš testovat bez op/operátora/admina.
  * Oprávnění k obejití cooldownu konkrétního ID ExecutableItems: `ei.nocd.{id}`
  * Oprávnění k obejití cooldownu všech ExecutableItems: `ei.nocd.*`
* Příklad: `ei.nocd.test`

#### Všechna oprávnění

* Info: Oprávnění, které uděluje všechna oprávnění pro ExecutableItems.
  * Buď opatrný! Toto oprávnění uděluje doslova každé oprávnění, včetně administrátorských.
  * Oprávnění: `ei.*`
* Pokud chceš dát konkrétní oprávnění, čti dál, u každého příkazu je popsáno jeho oprávnění.

#### Oprávnění ke všem příkazům

* Info: Oprávnění, které uděluje oprávnění ke všem příkazům ExecutableItems.
  * Oprávnění: `ei.cmds`
* Pokud chceš dát konkrétní oprávnění, čti dál, u každého příkazu je popsáno jeho oprávnění.

## Příkazy

Tady se dozvíš o příkazech ExecutableItems. V popisu se bude opakovat několik slov, tady jsou:

* SsomarPluginsItem: Je to ID vytvořeného ExecutableItem. Může to být třeba „Excalibur“, „SuperPickaxe“, „turtle“ nebo „12345“, tento název jsme určili my.
* SsomarPluginsPlayer: Je to jméno hráče, například „Vayk\_“, „Ssomar“, „Special70“ nebo „Tidal\_Flame“, i tento název jsme určili my.

Formát příkazů používá různé symboly:

* \{\} : Pokud je argument v \{\}, je nutný ke spuštění příkazu.
* \[] : Pokud je argument v \[], je pro spuštění příkazu volitelný.

Použity budou také různé barvy (ale princip je stejný jako u \{\} a \[] ):

* Modrá: povinný
* Oranžová: volitelný

### Obecné příkazy

#### Vytvoření nového ExecutableItem

* Příkaz: **/ei create \{id\}**
  * `id`: ID ExecutableItem.
  * Pokud chceš **zkopírovat předmět z jiného pluginu** nebo vlastní vanilla předmět (Banner, Shield, ...), je to jednoduché! Vezmi ho do hlavní ruky a spusť tento příkaz create.
* Příklad: `/ei create SsomarPluginsItem`
* Oprávnění: `ei.cmd.create`

#### Vytvoření nového ExecutableItem z blok, na který míříš

* Příkaz: /ei create-from-block \{id\}
  * `id`: ID ExecutableItem.
* Příklad: `/ei create-from-block SsomarPluginsItem`
* Oprávnění: `ei.cmd.create-from-block`

#### Otevření editoru / menu

* Příkaz: **/ei editor** nebo **/ei show**
* Oprávnění: `ei.cmd.editor` nebo `ei.cmd.show`
* V seznamu ikona každého předmětu zobrazuje náhled jeho zobrazovaného názvu, lore, enchantů a atributů. Lze to vypnout pomocí [editorIconPreview](/tools-for-all-plugins-score/score/general-config#editoriconpreview) v configu SCore.

#### Znovunačtení pluginu

* Příkaz: **/ei reload**
* Oprávnění: `ei.cmd.reload`

**Znovunačtení pouze 1 předmětu**

* Příkaz: **/ei reload \{id\}**
  * `id` : ID ExecutableItem.
* Příklad: `/ei reload SsomarPluginsItem`
* Oprávnění: `ei.cmd.reload`

**Znovunačtení složky**

* Příkaz: **/ei reload folder\:Name\_Of\_My\_Folder**
* Oprávnění: `ei.cmd.reload`

#### Obnovení výchozích configů předmětů

* Příkaz: **/ei default\_items**
* Oprávnění: `ei.cmd.default_items`

#### Smazání ExecutableItem

* Příkaz: **/ei delete \{id\}**
  * `id`: ID ExecutableItem.
* Příklad: `/ei delete SsomarPluginsItem`
* Oprávnění: `ei.cmd.create`

#### Úprava ExecutableItem pomocí příkazu

* Příkaz: **/ei edit \{id\}**
  * `id` : ID ExecutableItem.
* Příklad: `/ei edit SsomarPluginsItem`
* Oprávnění: `ei.cmd.edit`

#### Vymazání všech cooldownů a zpožděných příkazů ExecutableItems

* Příkaz: **/ei clear \{target\} \[optionaltarget]**
  * `target`
    * Pro zacílení na hráče můžeš použít jeho jméno
    * Pro zacílení na entitu můžeš použít UUID.
  * `optional_target`
    * ALL: Resetuje zpožděné příkazy, cooldowny a actionbary hráče.
    * DELAYED\_COMMANDS: Resetuje všechny zpožděné příkazy vyvolané pomocí DELAY a DELAYTICK.
    * COOLDOWNS: Resetuje všechny cooldowny hráče napříč všemi předměty.
    * ACTIONBARS - Resetuje všechny actionbary hráče z vlastního příkazu ACTIONBAR.
* Příklad: `/ei clear SsomarPluginsPlayer COOLDOWNS`
* Oprávnění: `ei.cmd.clear`

#### Zapnutí / vypnutí actionbaru ExecutableItems

* Příkaz: **/ei actionbar \{on or off\}**
* **Příklad:** `/ei actionbar off`
* Oprávnění: `ei.cmd.actionbar`

#### Prohlédnutí ExecutableItem v hlavní ruce

* Příkaz: **/ei inspect**
  * Aby šel tento příkaz použít, musí mít ExecutableItem zapnutou funkci store item info. [Store item info](/executableitems/configurations/item-configuration/item-features#store-item-info)
  * Výstup:
    * Usage
    * Owner UUID
    * Owner name
    * ExecutableItems ID
    * Variables 
* Oprávnění: `ei.cmd.inspect`

#### Odstranění vlastníka EI, který držíš v ruce

* Příkaz: **/ei unowned**
  * Aby šlo předmět zbavit vlastníka, musí mít předtím nějakého vlastníka. K tomu musí být u daného ExecutableItem zapnutá funkce [Store item info](/executableitems/configurations/item-configuration/item-features#store-item-info)
  * Po spuštění tohoto příkazu se dalším vlastníkem stane hráč, který s tímto předmětem příště interaguje. (Nesmí to být operátor/op/admin)
* Oprávnění: `ei.cmd.unowned`

#### Odebrání EI z inventáře hráče

* Příkaz: **/ei take \{player\} \{id\} \{quantity\}**
  * `player`: Jméno hráče, kterému se předmět odebere
  * `id`: ID ExecutableItems
  * `quantity`: Celočíselná hodnota množství k odebrání
* Příklad: `/ei take SsomarPluginsPlayer SsomarPluginsItem 1`
* Oprávnění: `ei.cmd.take`

#### Obnovení ExecutableItem(s) tvých hráčů na poslední verzi configu

* Info: Tento příkaz obnoví ExecutableItemID(s) na poslední verzi z jejich configu. To znamená, že pokud má hráč ExecutableItem ve staré verzi, například s atributem GENERIC\_ARMOR nastaveným na 10, a pak změníš hodnotu atributu v configu ExecutableItem, u hráče se to neaktualizuje. Abys tuto aktualizaci provedl, můžeš použít tento příkaz, takže se předmět obnoví a hráč bude mít místo 10 novou aktualizovanou hodnotu.
  * Aby se obnovení provedlo, musí být vybrané ExecutableItem(s) v inventáři hráče, jinak se neobnoví
  * Tip: další způsob, jak toto obnovení provést, je pomocí [Auto update item](/executableitems/configurations/activator-configuration/activators-features#auto-update-item)
* Příkaz: **/ei refresh \{player\} \{ExecutableItemID\}** **\{resetUsage\} \{resetDurability\}**
  * `player`: Jméno konkrétního hráče nebo „all“ pro zacílení na všechny online hráče.
  * `ExecutableItemID`: Jméno konkrétního ExecutableItem nebo „all“ pro zacílení na všechny vytvořené ExecutableItems.
  * `option`: Argument obnovení
    * Možnosti:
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
      * ALL_OPTIONS (Provede všechny výše uvedené úkony)
* Oprávnění: `ei.cmd.refresh`

#### **Změna vlastníka ExecutableItem, který držíš v ruce**

* Příkaz: **/ei set\_owner** **\{player\}**
  * `player`: Jméno hráče, který bude cílem tohoto příkazu
    * Funguje to i s offline hráči.
* Oprávnění: `ei.cmd.set_owner`

#### Zapnutí debug módu

* Info: Mód, ve kterém každý aktivátor vypisuje uživateli různé zprávy, abys poznal stav aktivátoru a věděl, proč nefunguje nebo jak se aktivuje.
* Příkaz: **/ei debug**
* Oprávnění: `ei.cmd.debug`

#### Výpis setů a toho, co hráč nosí <CustomTag type="premium" />

* Info: Vypíše načtené [sety](/executableitems/configurations/sets-configuration) (`plugins/ExecutableItems/sets`). U hráče: nasazené části a aktivní úroveň každého setu.
* Příkaz: **/ei sets** **[player]**
* Oprávnění: `ei.cmd.sets`

#### Spuštění jednoho aktivátoru (pro test předmětu)

* Info: Spustí jeden aktivátor ExecutableItem, který hráč u sebe má, bez provedení gesta (kliknutí, úder, skok...). Hodí se k testování configu. Vše ostatní funguje jako obvykle: podrobné sloty, podmínky, cooldowny, usage a příkazy. Předmět se hledá v zadaném slotu, jinak v hlavní ruce, ve vedlejší ruce, v brnění a poté v celém inventáři.
* Příkaz: **/ei trigger \{player\} \{item id\} \{activator id\}** **[slot:N] [target:nearest|\{player\}|\{uuid\}] [block:x,y,z] [click:left|right] [input:JUMP_PRESS...]**
  * `target`: entita nebo hráč u aktivátorů, které mají cíl (úder, kliknutí na entitu...). Ve výchozím stavu ten, na kterého hráč míří.
  * `block`: blok u aktivátorů, které mají cílový blok. Ve výchozím stavu blok, na který hráč míří.
  * `click`: pro aktivátory s podrobným kliknutím. Ve výchozím stavu `right` (`left` pro `PLAYER_LEFT_CLICK`).
  * `input`: vyžadováno pro `PLAYER_INPUT`.
* Tip: pokud se nic nestane, spusť **/ei debug** a uvidíš, která kontrola aktivátor zastavuje.
* Oprávnění: `ei.cmd.trigger`

#### Nastavení všech ExecutableItems tak, aby si ponechaly výchozí atributy svého materiálu

* Info: Nastaví [Keep default attributes](/executableitems/configurations/item-configuration/item-features#keep-default-attributes) u **každého** načteného ExecutableItem (`keepDefaultAttributes: true`, `ignoreKeepDefaultAttributesFeature: false`) a uloží jejich soubory. Ve verzi 1.21+ ExecutableItems po každém načtení vypíše do konzole předměty, které bez toho ztrácejí poškození / brnění svého materiálu. S `false` dostane každý předmět `keepDefaultAttributes: false`.
* Příkaz: **/ei util-set-keepdefaultattributes-all-ei \{true or false\}**
* Příklad: `/ei util-set-keepdefaultattributes-all-ei true`
* Oprávnění: `ei.cmd.util-set-keepdefaultattributes-all-ei`

### Příkazy give

#### Příkaz give

* Info: Příkaz, který dá hráči ExecutableItem do prvního dostupného slotu.
* Příkaz: **/ei give \{player\} \{id\} \{Variables:\{var\_id\:value\},Usage\:value\} \{quantity\} \[giveOfflinePlayer]**
  * `player`: Jméno hráče, který bude cílem tohoto příkazu
  * `id`: ID ExecutableItem, který se má dát.
    * Volitelné hodnoty: Aby šlo toto vlastní nastavení přidat, ve formátu nesmí být žádné mezery. 
      * `Variables`: Při předávání předmětu můžeš vybrat nastavení proměnných.
        * ✅`{Variables:{a:"1",b:"2",c:"3"}}` # Bez mezer
        * ❌`{Variables:{a : "1",b: "2",c :"3"}}` # S mezerami
      * `Usage:` Při předávání předmětu můžeš vybrat hodnotu usage
        * ✅`{Usage:5}` # Bez mezer
        * ❌`{Usage : 5}` # S mezerami
      * `Durability`: Můžeš určit, kolik životnosti předmět ztratí při předání uživateli
        * ✅`{Durability:5}` # Bez mezer
        * ❌`{Durability : 5}` # S mezerami
  * `quantity`: Počet předmětů k předání
  * `giveOfflinePlayer`: Boolean hodnota, která určuje, zda se předmět dá i offline hráči, nebo ne. Ve výchozím stavu je true.
* Příklady: (Ve všech těchto příkladech se příkaz spouští uvnitř ExecutableItems, aby se zpracovaly placeholdery jako %player%, %var\_name% a %usage%)
  * `/ei give %player% Genesis_Crystal{Variables:{vibraniun:10,proton:30},Usage:10} 3` 
  * `/ei give %player% SurgeBlade{Variables:{charge:%var_charge%+1},Usage:%usage%-1} 1`
  * `/ei give SsomarPluginsPlayer BoneBlade 1`
  * `/ei give edp445 cupcake{Durability:12} 1`
* Oprávnění: `ei.cmd.give`

#### Příkaz Give All

* Příkaz: **/ei giveall \{id\} \{quantity\} \[world] \[giveOfflinePlayer]**
  * `id`: ID ExecutableItem, který se má dát.
  * `quantity`: Počet předmětů k předání
  * `world`: Volitelný argument světa, ve kterém se příkaz spustí. Lidé, kteří v tomto světě nejsou, ExecutableItem nedostanou.
  * `giveOfflinePlayer`: Boolean hodnota, která určuje, zda se předmět dá i offline hráči, nebo ne. Ve výchozím stavu je true.
* Oprávnění: `ei.cmd.giveall`

#### Předání EI do konkrétního slotu hráče <CustomTag type="premium" />

* Příkaz: **/ei giveslot \{player\} \{id\} \{Variables:\{var\_id\:value\},Usage\:value\} \{quantity\} \{slot\} \[override true or false]**
  * `player`: Jméno hráče, který bude cílem tohoto příkazu
  * `id`: ID ExecutableItem, který se má dát.
    * Volitelné hodnoty: Aby šlo toto vlastní nastavení přidat, ve formátu nesmí být žádné mezery. 
      * `Variables`: Při předávání předmětu můžeš vybrat nastavení proměnných.
        * ✅\{Variables:\{a:"1",b:"2",c:"3"\\}\} # Bez mezer
        * ❌\{Variables:\{a : "1",b: "2",c :"3"\\}\} # S mezerami
      * `Usage`: Při předávání předmětu můžeš vybrat hodnotu usage
        * ✅\{Usage:5\} # Bez mezer
        * ❌\{Usage : 5\} # S mezerami
  * `quantity`: Počet předmětů k předání
  * `slot`: Slot hráče, do kterého se tento předmět dá.
  * `override`: Boolean hodnota, která určuje přepsání slotu, pokud v něm už nějaký předmět je. V takovém případě se přesune, a pokud má hráč plný inventář, upustí se na zem.
* Příklady: 
  * **`/ei giveslot`**`SsomarPluginsPlayer`**`test{Variables:{x:"Hey",world:"Island"},Usage:50} 1 0`**  
  * **`/ei giveslot`**`SsomarPluginsPlayer`**`rum{Usage:69420,Variables:{tell_me:"why",aint_nothing:"BUT A HEARTBREAK"}} 1 %slot%`**
* Oprávnění: `ei.cmd.giveslot`

**Předání všech EI z konkrétní složky hráči**

* Info: Příkaz, který dá hráči složku pluginu.
* Příkaz: **/ei givefolder \{player\} \{folder\} \{quantity\}**
  * `player`: Jméno hráče, který bude cílem tohoto příkazu
* Oprávnění: `ei.cmd.givefolder`

### Příkazy drop

#### Upuštění EI na konkrétní místo / pozici 

* Příkaz: **/ei drop \{id\} \{quantity\} \{\[world] \[x] \[y] \[z]\}**
  * `id`: ID ExecutableItem, který se má dát.
  * `quantity`: Počet předmětů k upuštění. Ve výchozím stavu 1.
  * location: Celá poloha je volitelná. Pokud ji chceš přidat, musíš vyplnit následující argumenty:
    * `world`: Svět, ve kterém se předmět upustí.
    * `x`: Souřadnice X, na které se předmět upustí.
    * `y`: Souřadnice Y, na které se předmět upustí.
    * `z`: Souřadnice Z, na které se předmět upustí.
* Příklady:  (Ve všech těchto příkladech se příkaz spouští uvnitř ExecutableItems, aby se zpracovaly placeholdery jako %player%, %var\_name% a %usage%)
  * `/ei drop totemshatter 1 %world% %x% %y% %z%`
  * `ei drop nuclearWar{Usage:3,Variables:{niconico:"nii"}} 25 %block_world% %block_x% %block_y% %block_z%`
  * `ei drop cybert1_5{Variables:{eh:5},Usage:5} 1 world 535 74 1329`
* Oprávnění: `ei.cmd.drop`

### Příkazy pro úpravy

#### Změna hodnoty usage ExecutableItem

* Příkaz: 
  * Ve hře: **/ei modification \{set or modification\} usage \{slot\} \{value\}**
  * V konzoli: **/ei console-modification \{set or modification\} usage \{player\} \{slot\} \{value\}**
  * Parametry:
    * `set or modification`
      * set: Nastaví novou hodnotu \{value\} a nahradí tu starou
      * modification: Hodí se pro přidávání změn, zvýší nebo sníží původní hodnotu o \{value\}
    * `player`: Jméno hráče, který bude cílem tohoto příkazu
    * `slot`: Slot hráče, do kterého se tento předmět dá.
      * Více informací o slotech najdeš zde [Slots info](/tools-for-all-plugins-score/general-questions-or-guides/utilities#slots) 
    * `value`: Hodnota použitá pro úpravu.
* Oprávnění: `ei.cmd.modification`

#### Změna hodnoty proměnné ExecutableItem

* Příkaz: 
  * Ve hře: **/ei modification \{set or modification\} variable \{slot\} \{variableName\} \{value\}**
  * V konzoli: **/ei console-modification \{set or modification\} variable \{player\} \{slot\} \{variableName\} \{value\}**
  * Parametry:
    * `set or modification`
      * set: Nastaví novou hodnotu \{value\} a nahradí tu starou
      * modification: Hodí se pro přidávání změn, zvýší nebo sníží původní hodnotu o \{value\}
    * `player`: Jméno hráče, který bude cílem tohoto příkazu
    * `slot`: Slot hráče, do kterého se tento předmět dá.
      * Více informací o slotech najdeš zde [Slots info](/tools-for-all-plugins-score/general-questions-or-guides/utilities#slots) 
    * `variableName`: Název proměnné, na kterou chceš použít typeOfModication s vybranou hodnotou.
    * `value`: Hodnota použitá pro úpravu.
* Oprávnění: `ei.cmd.modification`

#### Hledání ExecutableItem na serveru

* Info: Poskytne ti informace o tom, kde na tvém serveru jsou ExecutableItems s ID \{id\}.
* Příkaz: **/ei search \{id\} \{searchMode\}**
  * `id`: ID ExecutableItem, který hledáš
  * `searchMode`: Typ hledání
    * players: Hledá ExecutableItem ve všech inventářích **online** hráčů.
    * containers: Hledá ExecutableItem ve všech **načtených** kontejnerech.
    * all: Hledá oběma způsoby.
* Příklad:
  * `/ei search EternalSword all`
* Oprávnění: `ei.cmd.search`

#### Zjištění cesty k souboru ExecutableItem

* Info: Tento příkaz zobrazí absolutní cestu v souborovém systému ke konfiguračnímu souboru konkrétního ExecutableItem. Hodí se vývojářům nebo správcům serveru, kteří potřebují najít a upravit soubory předmětů přímo.
* Příkaz: **/ei path \{id\}**
  * `id`: ID ExecutableItem, jehož cestu chceš zjistit
* Příklad:
  * `/ei path ExcaliburSword`
  * Výstup: `[ExecutableItems] The path of ExcaliburSword is /path/to/plugins/ExecutableItems/Items/ExcaliburSword.yml.`
* Oprávnění: `ei.cmd.path`

#### Kontrola informací o optimalizaci eventů

* Info: Tento příkaz zobrazí podrobné informace o optimalizaci event handlerů ExecutableItems a statistiky výkonu. Ukazuje, které eventy se poslouchají, a poskytuje informace o předmětech používajících vlastní rozpoznávání (což může ovlivnit výkon). Výstup se odešle do konzole serveru.
* Příkaz: **/ei checkevents**
* Výstup obsahuje:
  * Seznam optimalizovaných eventů a stav jejich listenerů
  * Počet ExecutableItems používajících vlastní rozpoznávání
  * Upozornění na dopad na výkon
  * Doporučení pro lepší výkon
* Oprávnění: `ei.cmd.checkevents`

:::info
Výstup tohoto příkazu se odesílá do **konzole**, ne hráči ve hře. Podrobné informace najdeš v konzoli serveru.
:::

:::tip
Předměty s vlastním rozpoznáváním mohou ovlivnit výkon. Příkaz ti ukáže, kolik předmětů tuto funkci používá. Pokud máš problémy s výkonem, zvaž snížení počtu předmětů se zapnutým vlastním rozpoznáváním.
:::

### Příkazy balíčku textur

#### Obnovení balíčku textur ExecutableItems

* Příkaz: **/ei refresh-pack**
* Info: Obnoví a znovu načte balíček textur ExecutableItems pro všechny online hráče. Hodí se po úpravách vlastních textur.
* Oprávnění: `ei.cmd.refresh-pack`

#### Stažení výchozího balíčku textur ExecutableItems

* Příkaz: **/ei download-default-pack**
* Info: Stáhne výchozí balíček textur ExecutableItems z oficiálního repozitáře a automaticky ho rozbalí. Pokud je v config.yml zapnuto `selfHostPack`, balíček se automaticky zaregistruje a bude hostován na tvém serveru. Hodí se to pro:
  * První nastavení balíčku textur
  * Obnovení výchozího balíčku po úpravách
  * Aktualizaci na nejnovější verzi výchozího balíčku
* Požadavky:
  * Pro automatický hosting musí být v config.yml nastaveno `selfHostPack: true`
  * Server musí mít pro stažení balíčku připojení k internetu
* Oprávnění: `ei.cmd.download-default-pack`

:::info
**Možnosti hostingu:**
- **Vlastní hosting na tvém serveru**: Nastav `selfHostPack: true` v config.yml, balíček bude hostovat přímo plugin
- **Externí hosting**: Pokud chceš balíček hostovat sám (na webu, CDN atd.), nastav URL ke stažení v `texturesPackUrl` v config.yml
- **Bez hostingu**: Pokud není zapnutá žádná z možností, balíček se stáhne a rozbalí lokálně, ale hráčům se nedistribuuje
:::

### Custom triggers

* Info: ExecutableItems má příkazy pro spouštění custom triggerů. Pokud chceš vědět, co to je a jak se používají, podívej se na informace zde [Custom triggers](/tools-for-all-plugins-score/custom-triggers) 

### WorldGuard

* Pomocí flagů WorldGuard můžeš zapnout/vypnout všechny aktivátory EI
```
/rg flag <region> ei-activators deny # disables ALL EI activators in the region
/rg flag <region> ei-activators allow # re-enables them (this is the default)
```

* Chybovou zprávu lze nastavit například v /ExecutableItems/locale/locale_EN.yml
```yml
disableRegion: '&8[&4Executable&7Items&8] &cYou cant use &e%item%&c in this region!'
```
