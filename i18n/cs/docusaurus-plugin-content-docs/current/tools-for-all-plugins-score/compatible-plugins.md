---
description: >-
  Neúplný seznam pluginů kompatibilních s ExecutableItems a dalšími pluginy
  Ssomar, například MythicMobs, WorldGuard, PlaceholderAPI nebo Vault.
source_hash: 4012882ccbdb916c
translated_at: '2026-12-08T14:38:56.168Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
# ✔️ Kompatibilní pluginy

:::info
Vezmi na vědomí, že tento seznam se týká pouze přímo kompatibilních pluginů. Téměř každý plugin je s pluginy Ssomar kompatibilní. Pokud chceš spustit příkaz z jiného pluginu, stačí nahradit jméno cíle placeholdery. \

Například:
```yaml
- essentials:fly %player% # For essentials fly
- vanish %player% # For vanish
- economy give %player% 100 # To give money
#...
```
A tak dále, **každý příkaz, který podporuje jméno hráče, je s našimi pluginy „kompatibilní“.**
:::

Tato sekce obsahuje pluginy kompatibilní s pluginy Ssomar. Máme některé funkce, které jsou kompatibilní s ostatními pluginy.

* Než začneš, měl bys vědět, že kompatibilní ≠ použitelný. Téměř všechny pluginy jsou s pluginy Ssomar použitelné, protože všechny příkazy se spouštějí z konzole.

### MythicMobs

#### Můžeš nastavit, aby moby z MythicMobs dropovaly předměty z pluginů Ssomar, těmito způsoby:

*   ExecutableItems:

    1. Drž ExecutableItem a zadej `/mm i import` , tím se předmět importuje do souboru items.yml pluginu MythicMobs. Odtud ho můžeš přidat do LootTable pluginu MythicMobs.
    2. Spusť skill \~onDeath z moba, seslání skillu s příkazem a přidej následující řádek:

    ```yaml
    Skills:
    - command{c="ei drop <item> 1 <caster.l.w> <caster.l.x> <caster.l.y> <caster.l.z>"} @self ~onDeath
    ```
* ExecutableBlocks:
  * Stejný princip, ale místo ExecutableItem použij ExecutableBlock a v příkazu skillu použij „eb“ místo „ei“.

#### Aktivátory z pluginů Ssomar můžeš omezit tak, aby fungovaly jen pro konkrétní moby z MythicMobs, pomocí funkce [detailedEntities](/executableitems/configurations/activator-configuration/activators-features#p_e-detailedentities).

* Příklad: Vytvoření ExecutableItem, který způsobuje větší poškození seznamu mobů z MythicMobs
* Příklad: Vytvoření ExecutableBlock, který poškozuje konkrétního moba z MythicMobs, když přejde přes blok
* Příklad: Vytvoření ExecutableEvent, který funguje jen pro seznam mobů z MythicMobs.

#### Moby z MM můžeš přivolat pomocí tohoto příkazu uvnitř svého aktivátoru:

* V závislosti na použitém aktivátoru může být nutné změnit placeholdery.
  * Příklad: Místo %world% může být nutné použít %player\_world%, %target\_world% nebo %block\_world%

```yaml
activators:  
  activator1: # Activator ID, you can create as many activator on the activators list    
    playerCommands:
    - mm m spawn {mob_id} 1 %world%,%x%,%y%,%z%
```

* ⭐Tento nápad můžeš použít s ExecutableBlocks a aktivátorem LOOP pro vytvoření vlastního spawneru MythicMobs.

#### Spuštění skillu z MythicMobs pomocí funkcí pluginů Ssomar

* V sekci příkazů můžeš použít `SUDOOP mm test cast <skill>` ke spuštění skillu z MythicMobs.

#### Vlastní příkazy SCore

* [CHANGETOMYTHICMOB](/tools-for-all-plugins-score/custom-commands/entity-commands#changetomythicmob)
  * ⭐Pomocí MythicMobs je možné vytvořit rybářský systém podobný tomu na serveru Hypixel Minecraft. Například můžeš mít žebříček různých rybářských prutů (vše řízené pomocí ExecutableItems), kde každá úroveň má od nízké po vyšší pravděpodobnost, že chytíš epičtější moby ze svých jezer. K tomu můžeš přidat omezení, aby se moby z MM chytaly jen v jezerech na souřadnicích „x“ (nebo v regionu WorldGuard) atd.

### **LevelledMobs**

* ExecutableItems
  * Můžeš nastavit, aby moby z LevelledMobs dropovaly ExecutableItems pomocí této položky:
    * [https://www.spigotmc.org/resources/lm-items.102081/](https://www.spigotmc.org/resources/lm-items.102081/)

### AuraSkills (dříve AureliumSkills)

* Pluginy Ssomar mají funkci aktivátoru [requiredMana](/executableitems/configurations/activator-configuration/activators-features#requiredmana), kterou můžeš použít jako požadavek pro fungování aktivátoru.
* Příkazy Aurelium Skills
  * V našich pluginech můžeš také používat příkazy z AureliumSkills, například dávat hráči manu, dávat manu hráčům v okolí (jako podpůrná postava) atd.
* ExecutableItems
  * NBT z Aurelium Skills
    * Můžeš vytvořit ExecutableItem, který ti při držení zvyšuje maximální manu. Provedeš to tak, že vytvoříš předmět, spustíš příkaz `/sk modifier` a potom, zatímco předmět držíš, spustíš `/ei create <id>`. ExecutableItem pak bude mít NBTTag z tohoto příkazu, a tedy i provedené úpravy.

### ExecutableBlocks & ExecutableItems

* Tyto dva pluginy (ExecutableBlocks a ExecutableItems) můžeš navzájem propojit. Propojení se provádí v EB pomocí funkce [TYPE\_OF\_CREATION ](/executableblocks/configurations/block-configuration/block-features#creationtype). Například:
  * Při položení ExecutableItem se z něj stane k němu připojený ExecutableBlock (ve výchozím nastavení by ztratil data ExecutableItem a položil by se jako vanilla blok).
  * Při rozbití ExecutableBlock získáš k němu připojený ExecutableItem.
  * Sledování stejného počtu použití, jaké měl položený ExecutableBlock, když se rozbije a promění v připojený ExecutableItem, a naopak.
  * Sledování stejných hodnot proměnných, jaké měl položený ExecutableBlock, když se rozbije a promění v připojený ExecutableItem, a naopak.

### ItemsAdder

* ExecutableItems
  * Textury vytvořené pomocí ItemsAdder můžeš použít pomocí funkce [customModelData ](/executableitems/configurations/item-configuration/item-features#custom-model-data-1.14) nebo pomocí [item\_model](/executableitems/configurations/item-configuration/item-features#itemmodel).
  *   Předmět z ItemsAdder můžeš propojit s EI podle jejich wiki o propojování. Stačí přidat následující řádek kódu do souboru předmětu z ItemsAdder.

      ```yaml
      executableitem:
        id: ZEUSCROWN
      ```
* ExecutableBlocks
  * Můžeš vytvořit ExecutableBlock s texturou bloku z ItemsAdder, a to výběrem funkce [TYPE\_OF\_CREATION ](/executableblocks/configurations/block-configuration/block-features#creationtype) v ExecutableBlocks.
* U aktivátorů souvisejících s blokem můžeš ve všech pluginech vybrat konkrétní bloky z ItemsAdder pomocí [detailedBlocks ](/executableitems/configurations/activator-configuration/activators-features#p_b-detailedblocks)
  *   Příklad:

      ```yaml
      activators:  
        activator0: # Activator ID, you can create as many activator on the activators list    
          option: PLAYER_BLOCK_BREAK
          detailedBlocks:
          - ITEMSADDER:turquoise_block
      ```

### Nexo

* ExecutableItems
  * Textury z Nexo můžeš použít ve svém ExecutableItem jednoduše pomocí hodnoty [Custom model data](/executableitems/configurations/item-configuration/item-features#custom-model-data-1.14) nebo [item\_model](/executableitems/configurations/item-configuration/item-features#itemmodel).

### PlaceholderAPI

* Jeden z hlavních pilířů při vytváření předmětů. Libovolný placeholder z PlaceholderAPI můžeš použít v jakékoli části našich pluginů:
  * Lore
  * Sekce příkazů
  * Zprávy (všechny typy zpráv, zpráva o cooldownu, zpráva o nesplněné podmínce, zpráva o požadovaných věcech atd.)
  * Proměnné
  * atd.

### ShopGui+

* Tento plugin podporuje prodej předmětů s konkrétními NBT Tagy v obchodě, a proto podporuje prodej ExecutableItems a ExecutableBlocks.
* Pro tento plugin je podporován příkaz bloku [SELL\_CONTENT ](/tools-for-all-plugins-score/custom-commands/block-commands#sell_content).

### ShopKeepers

* Tento plugin podporuje prodej předmětů s konkrétními NBT Tagy v obchodě, a proto podporuje prodej ExecutableItems a ExecutableBlocks.

### Tradesplus

* Tento plugin podporuje prodej předmětů s konkrétními NBT Tagy v obchodě, a proto podporuje prodej ExecutableItems a ExecutableBlocks.

### WorldGuard

* Ve všech pluginech máš podmínku, díky které aktivátor funguje, jen když je hráč uvnitř regionu nebo mimo něj. Jmenuje se [ifInRegion](/tools-for-all-plugins-score/custom-conditions/player-and-target-conditions#ifinregion-not) a je s tímto pluginem kompatibilní.
* Všechny příkazy SCore jsou podmíněny ochranou WorldGuard
  * To znamená, že BREAK (příkaz SCore) se nespustí, pokud hráč nemá oprávnění rozbít blok na zvolené pozici.
  * Mysli na to, že tato funkce platí pro příkazy SCore, ne pro příkazy spouštěné našimi pluginy. To znamená, že použití vanilla příkazu uvnitř jednoho z našich pluginů „execute at %player% run setblock %block\_x% %block\_y% %block\_z% air replace“ obejde jakákoli omezení.
* ExecutableBlocks
  * Region můžeš vyplnit konkrétními ExecutableBlocky s podrobně nastavenými vahami pomocí [/eb wg-fill-region](/executableblocks/commands-and-permissions#fill-a-worldguard-region-with-an-eb).
    * S touto funkcí můžeš například vytvořit globální loop, který resetuje konkrétní důl, jako typické /warp mines na Minecraft serverech.

### HeadDB

* ExecutableItems
  * Tento plugin můžeš použít k výběru konkrétní hráčské hlavy pro předmět ExecutableItem pomocí [head settings](/executableitems/configurations/item-configuration/item-features#head-settings).
* ExecutableBlocks
  * Tento plugin můžeš použít k výběru konkrétní hráčské hlavy pro blok ExecutableBlock tak, že propojíš ExecutableItem s [head settings](/executableitems/configurations/item-configuration/item-features#head-settings) a použiješ [TYPE\_OF\_CREATION](/executableblocks/configurations/block-configuration/block-features#creationtype) nastavený na zadaný ExecutableItem.

### IridiumSkyblock

* Ve všech pluginech máš podmínku, díky které aktivátor funguje, jen když je hráč na svém ostrově. Jmenuje se [ifPlayerMustBeOnHisIsland ](/tools-for-all-plugins-score/custom-conditions/player-and-target-conditions#ifplayermustbeonhisisland) a je s tímto pluginem kompatibilní.

### SuperiorSkyblock

* Ve všech pluginech máš podmínku, díky které aktivátor funguje, jen když je hráč na svém ostrově. Jmenuje se [ifPlayerMustBeOnHisIsland ](/tools-for-all-plugins-score/custom-conditions/player-and-target-conditions#ifplayermustbeonhisisland) a je s tímto pluginem kompatibilní.

### GriefPrevention

* Ve všech pluginech máš podmínku, díky které aktivátor funguje, jen když je hráč uvnitř svého claimu. Jmenuje se [ifPlayerMustBeOnHisClaim ](/tools-for-all-plugins-score/custom-conditions/player-and-target-conditions#ifplayermustbeonhisclaim) a existuje také [ifPlayerMustBeOnHisClaimOrWilderness ](/tools-for-all-plugins-score/custom-conditions/player-and-target-conditions#ifplayermustbeonhisclaimorwilderness). Obě jsou s tímto pluginem kompatibilní.

### Lands

* Ve všech pluginech máš podmínku, díky které aktivátor funguje, jen když je hráč uvnitř svého claimu. Jmenuje se [ifPlayerMustBeOnHisClaim ](/tools-for-all-plugins-score/custom-conditions/player-and-target-conditions#ifplayermustbeonhisclaim) a existuje také [ifPlayerMustBeOnHisClaimOrWilderness ](/tools-for-all-plugins-score/custom-conditions/player-and-target-conditions#ifplayermustbeonhisclaimorwilderness). Obě jsou s tímto pluginem kompatibilní.
* ExecutableItems
  * Existují některé aktivátory určené speciálně pro tento plugin, a to:
    * PLAYER\_ENTER\_IN\_THEIR\_LAND
    * PLAYER\_LEAVE\_THEIR\_LAND

### GriefDefender

* Ve všech pluginech máš podmínku, díky které aktivátor funguje, jen když je hráč uvnitř svého claimu. Tato podmínka se jmenuje [ifPlayerMustBeOnHisClaim ](/tools-for-all-plugins-score/custom-conditions/player-and-target-conditions#ifplayermustbeonhisclaim) a je s tímto pluginem kompatibilní.

### Residence

* Ve všech pluginech máš podmínku, díky které aktivátor funguje, jen když je hráč uvnitř svého claimu. Tato podmínka se jmenuje [ifPlayerMustBeOnHisClaim ](/tools-for-all-plugins-score/custom-conditions/player-and-target-conditions#ifplayermustbeonhisclaim) a je s tímto pluginem kompatibilní.

### PlotSquared

* Ve všech pluginech máš podmínku, díky které aktivátor funguje, jen když je hráč uvnitř svého plotu. Tato podmínka se jmenuje [ifPlayerMustBeOnHisPlot ](/tools-for-all-plugins-score/custom-conditions/player-and-target-conditions#ifplayermustbeonhisplot) a je s tímto pluginem kompatibilní.

### Towny

* Ve všech pluginech máš podmínku, díky které aktivátor funguje, jen když je hráč uvnitř svého města. Tato podmínka se jmenuje [ifPlayerMustBeOnHisTown ](/tools-for-all-plugins-score/custom-conditions/player-and-target-conditions#ifplayermustbeonhistown) a je s tímto pluginem kompatibilní.

### Advanced Enchantments

* ExecutableItems
  * Kvůli způsobu, jakým plugin Advanced Enchantments funguje, nejsou jeho enchanty v seznamu enchantmentů. Nelze je tedy přidat pomocí funkce enchantů:![](https://media.ssomar.com/m/docs-img-image-256.png)
  * Je ale možné přidat jejich enchanty na tvé ExecutableItems pomocí pluginu NBTAPI, a to jedním z těchto způsobů:
    * První způsob je vytvořit vanilla předmět, přidat na něj AdvancedEnchantment a potom ho při držení v ruce převést příkazem /ei create \<id>. Výsledný ExecutableItem bude mít enchanty z Advanced Enchantments automaticky naimportované.
    *   Druhý způsob je přidat NBT Tag ručně do konfiguračního souboru ExecutableItems. Zde je příklad:

        ```yaml
        nbt:
          '0':
            key: ae_enchantment;haste # This add the haste AdvancedEnchantment NBT tag
            type: INT
            value: 1
        ```
  * Po provedení všech těchto kroků musíš enchantment ručně přidat do lore, aby hráči věděli, že předmět tento enchantment má.

### RoseLoots

* Všechny příkazy související s bloky (např. [MINEINCUBE](/tools-for-all-plugins-score/custom-commands/block-commands#mineincube), [FARMINCUBE](/tools-for-all-plugins-score/custom-commands/block-commands#farmincube), [BREAK](/tools-for-all-plugins-score/custom-commands/block-commands#break) atd.) podporují vlastní loot z bloků z tohoto pluginu.

### MMOInventory

* ExecutableItems
  * Aktivátory související se vstupem do inventáře a opuštěním inventáře (např. EI\_ENTER\_IN\_THE\_PLAYER\_INVENTORY a EI\_LEAVE\_THE\_PLAYER\_INVENTORY) se spouštějí jeho metodami.

### EnchantsSquared

* ExecutableItems
  * Tento plugin podporuje enchantmenty z EnchantsSquared.

### ExcellentEnchants

* ExecutableItems
  * Tento plugin podporuje enchantmenty z ExcellentEnchants.

### MMOCore

* Funkce requiredMana pro aktivátory může používat manu z MMOCore, takže můžeš nastavit požadavky na manu pro fungování aktivátorů.

### TAB

* Vlastní příkaz SETGLOW je kompatibilní s TAB. Musíš použít placeholder %score\_cmd-glow%

### BlocksToCommand

* Plugin, který umožňuje importovat struktury, které lze pokládat pomocí pluginů Ssomar.

### Terra

* Vlastní biomy z Terra jsou podporovány podmínkami biomů pomocí podmínky [ifInBiome ](/tools-for-all-plugins-score/custom-conditions/player-and-target-conditions#ifinbiome-not). Díky tomu můžeš vytvářet konkrétní aktivátory, efekty nebo omezení podle biomu, ve kterém se hráč nachází.

### EcoSkills

* Můžeš použít podmínky s placeholdery ke kontrole, zda hráč má konkrétní hodnoty magie, než se aktivátor spustí.
* Můžeš použít příkazy k získání nebo odebrání hodnot magie.
* ExecutableItems
  * Funkce [RequiredMagic ](/executableitems/configurations/activator-configuration/activators-features#requiredmagic-ecoskills) místo použití podmínek s placeholdery a příkazů k odebrání magie.

### FACTIONS UUID

* Příkazy SCore pokládají a odstraňují bloky bezpečně a respektují ochrany FactionsUUID hráče.

### CMI

* Příkaz [SELL\_CONTENT ](/tools-for-all-plugins-score/custom-commands/block-commands#sell_content) podporuje ceny z CMI, což umožňuje plynulou integraci s ekonomickým systémem CMI pro prodej předmětů za správnou herní hodnotu.

### JOBS REBORN

* Příkaz JOBS\_MONEY\_BOOST s tímto pluginem funguje.

### VAULT

* ExecutableItems
  * Funkce [requiredMoney ](/executableitems/configurations/activator-configuration/activators-features#requiredmoney) funguje s Vault, takže můžeš nastavit požadavek na peníze pro spuštění aktivátorů.

### Citizen NPC

* ExecutableItems
  * Následující aktivátory fungují pro Citizen NPC
    * PLAYER\_CLICK\_ON\_ENTITY
    * PLAYER\_FISH\_ENTITY
    * PLAYER\_KILL\_ENTIT

### NBT API

* #### itemCheckWithNBTAPI

### Wild Stacker

* Příkazy SILK\_SPAWNER fungují se spawnery z WildStacker.
