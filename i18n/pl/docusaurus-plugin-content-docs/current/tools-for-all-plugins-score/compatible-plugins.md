---
description: >-
  Lista pluginów kompatybilnych z ExecutableItems: MythicMobs, ItemsAdder,
  WorldGuard, PlaceholderAPI, Vault i wielu innych integracji.
source_hash: 4012882ccbdb916c
translated_at: '2026-12-08T14:04:29.527Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
# ✔️ Kompatybilne pluginy

:::info
Pamiętaj, że ta lista dotyczy ściśle kompatybilnych pluginów. Prawie każdy plugin jest kompatybilny z pluginami Ssomar. Jeśli chcesz uruchomić komendę z innego pluginu, po prostu zastąp nazwę celu placeholderami. \

Na przykład:
```yaml
- essentials:fly %player% # For essentials fly
- vanish %player% # For vanish
- economy give %player% 100 # To give money
#...
```
I tak dalej, **każda komenda, która obsługuje nazwę gracza, jest „kompatybilna” z naszymi pluginami.**
:::

Ta sekcja dotyczy pluginów kompatybilnych z pluginami Ssomar. Mamy kilka funkcji, które są kompatybilne z innymi pluginami.

* Zanim zaczniesz, musisz wiedzieć, że kompatybilny ≠ używalny. Prawie wszystkie pluginy można używać z pluginami Ssomar, ponieważ wszystkie komendy są uruchamiane przez konsolę.

### MythicMobs

#### Możesz sprawić, aby twoje moby z MythicMobs wypuszczały przedmioty z pluginów Ssomar na te sposoby:

*   ExecutableItems:

    1. Trzymaj ExecutableItem i użyj `/mm i import` , dzięki temu przedmiot zostanie zaimportowany do pliku items.yml z MythicMobs, a stamtąd możesz dodać go do LootTable z MythicMobs.
    2. Wykonaj skill \~onDeath moba, wywołując skill z komendą i dodając następującą linię:

    ```yaml
    Skills:
    - command{c="ei drop <item> 1 <caster.l.w> <caster.l.x> <caster.l.y> <caster.l.z>"} @self ~onDeath
    ```
* ExecutableBlocks:
  * Ten sam pomysł, ale zamiast ExecutableItem użyj ExecutableBlock, a w komendzie ze skilla użyj „eb” zamiast „ei”.

#### Możesz sprawić, aby aktywatory z SsomarPlugins działały tylko z wybranymi MythicMobs, używając funkcji [detailedEntities](/executableitems/configurations/activator-configuration/activators-features#p_e-detailedentities).

* Przykład: stworzenie ExecutableItem, który zadaje większe obrażenia liście MythicMobs
* Przykład: stworzenie ExecutableBlock, który zadaje obrażenia konkretnemu MythicMob, gdy ten przechodzi nad blokiem
* Przykład: stworzenie ExecutableEvent, który działa tylko dla listy MythicMobs.

#### Możesz przyzywać moby z MM za pomocą tej komendy w swoim aktywatorze:

* W zależności od używanego aktywatora może być konieczna zmiana placeholderów.
  * Przykład: zamiast %world% może być potrzebne użycie %player\_world%, %target\_world% lub %block\_world%

```yaml
activators:  
  activator1: # Activator ID, you can create as many activator on the activators list    
    playerCommands:
    - mm m spawn {mob_id} 1 %world%,%x%,%y%,%z%
```

* ⭐Możesz użyć tego pomysłu z ExecutableBlocks i aktywatorem LOOP, aby stworzyć własny spawner MythicMobs.

#### Uruchamianie skilla z MythicMobs za pomocą funkcji pluginów Ssomar

* Możesz użyć w sekcji komend `SUDOOP mm test cast <skill>`, aby uruchomić skill z MythicMobs.

#### Niestandardowe komendy SCore

* [CHANGETOMYTHICMOB](/tools-for-all-plugins-score/custom-commands/entity-commands#changetomythicmob)
  * ⭐Można stworzyć system wędkowania z MythicMobs, taki jak na serwerze Hypixel Minecraft. Na przykład lista poziomów różnych wędek (wszystkie obsługiwane przez ExecutableItems), gdzie każdy poziom ma od niskiego do wyższego prawdopodobieństwa złowienia bardziej epickich mobów z twoich jezior, z dodatkowymi ograniczeniami, np. łowienie mobów MM tylko w jeziorach na współrzędnych „x” (lub w regionie WorldGuard) itd.

### **LevelledMobs**

* ExecutableItems
  * Możesz sprawić, aby twoje LevelledMobs wypuszczały ExecutableItems, używając tego zasobu:
    * [https://www.spigotmc.org/resources/lm-items.102081/](https://www.spigotmc.org/resources/lm-items.102081/)

### AuraSkills (wcześniej AureliumSkills)

* Pluginy Ssomar mają funkcję aktywatora [requiredMana](/executableitems/configurations/activator-configuration/activators-features#requiredmana), dzięki której można ustawić wymaganie many, aby aktywator zadziałał.
* Komendy Aurelium Skills
  * Możesz też używać komend AureliumSkills w swoim pluginie, na przykład przyznawać manę graczowi, przyznawać manę graczom w pobliżu (jak wsparcie) itd.
* ExecutableItems
  * NBT Aurelium Skills
    * Możesz stworzyć ExecutableItem, który podczas trzymania zwiększa twoją maksymalną manę. Robisz to, tworząc przedmiot, uruchamiając komendę `/sk modifier`, a następnie, trzymając przedmiot, uruchamiając `/ei create <id>`. Teraz ExecutableItem ma NBTTag tej komendy, a więc ma wprowadzone przez ciebie modyfikacje.

### ExecutableBlocks & ExecutableItems

* Te dwa pluginy (ExecutableBlocks i ExecutableItems) można ze sobą połączyć. Połączenie tworzy się za pomocą funkcji [TYPE\_OF\_CREATION ](/executableblocks/configurations/block-configuration/block-features#creationtype) w EB. Na przykład:
  * Postawienie ExecutableItem sprawia, że staje się on połączonym z nim ExecutableBlock (domyślnie traciłby dane ExecutableItem i został postawiony jako zwykły blok vanilla)
  * Zniszczenie ExecutableBlock i otrzymanie połączonego z nim ExecutableItem.
  * Zachowanie tego samego użycia, jakie miał postawiony ExecutableBlock, gdy zostanie zniszczony i zamieniony w połączony ExecutableItem, i na odwrót.
  * Zachowanie tych samych wartości zmiennych, jakie miał postawiony ExecutableBlock, gdy zostanie zniszczony i zamieniony w połączony ExecutableItem, i na odwrót.

### ItemsAdder

* ExecutableItems
  * Możesz używać tekstur stworzonych w ItemsAdder za pomocą funkcji [customModelData ](/executableitems/configurations/item-configuration/item-features#custom-model-data-1.14) lub [item\_model](/executableitems/configurations/item-configuration/item-features#itemmodel).
  *   Możesz połączyć przedmiot z ItemsAdder z EI, postępując zgodnie z ich wiki o linkowaniu. Polega to na dodaniu następnej linii kodu do pliku przedmiotu ItemsAdder.

      ```yaml
      executableitem:
        id: ZEUSCROWN
      ```
* ExecutableBlocks
  * Możesz stworzyć ExecutableBlock z teksturą bloku z ItemsAdder, wybierając funkcję [TYPE\_OF\_CREATION ](/executableblocks/configurations/block-configuration/block-features#creationtype) w ExecutableBlocks.
* Można wybrać konkretne bloki z ItemsAdder jako [detailedBlocks ](/executableitems/configurations/activator-configuration/activators-features#p_b-detailedblocks) dla aktywatorów związanych z blokiem we wszystkich pluginach
  *   Przykład:

      ```yaml
      activators:  
        activator0: # Activator ID, you can create as many activator on the activators list    
          option: PLAYER_BLOCK_BREAK
          detailedBlocks:
          - ITEMSADDER:turquoise_block
      ```

### Nexo

* ExecutableItems
  * Możesz używać tekstur z Nexo w swoim ExecutableItem, po prostu używając wartości [Custom model data](/executableitems/configurations/item-configuration/item-features#custom-model-data-1.14) lub [item\_model](/executableitems/configurations/item-configuration/item-features#itemmodel).

### PlaceholderAPI

* Jeden z głównych filarów przy tworzeniu przedmiotów. Możesz używać dowolnego placeholdera z PlaceholderAPI w każdej części naszych pluginów:
  * Lore
  * Sekcja komend
  * Wiadomości (wszystkie typy wiadomości, wiadomość o cooldownie, wiadomość o niespełnionym warunku, wiadomość o wymaganych rzeczach itd.)
  * Zmienne
  * itd.

### ShopGui+

* Ten plugin obsługuje sprzedaż w sklepie przedmiotów z określonymi tagami NBT, dlatego obsługuje sprzedaż ExecutableItems i ExecutableBlocks.
* Komenda bloku [SELL\_CONTENT ](/tools-for-all-plugins-score/custom-commands/block-commands#sell_content) jest obsługiwana przez ten plugin.

### ShopKeepers

* Ten plugin obsługuje sprzedaż w sklepie przedmiotów z określonymi tagami NBT, dlatego obsługuje sprzedaż ExecutableItems i ExecutableBlocks.

### Tradesplus

* Ten plugin obsługuje sprzedaż w sklepie przedmiotów z określonymi tagami NBT, dlatego obsługuje sprzedaż ExecutableItems i ExecutableBlocks.

### WorldGuard

* We wszystkich pluginach masz warunek, który sprawia, że aktywator działa tylko wtedy, gdy gracz jest wewnątrz lub na zewnątrz regionu. Nazywa się [ifInRegion](/tools-for-all-plugins-score/custom-conditions/player-and-target-conditions#ifinregion-not) i jest kompatybilny z tym pluginem.
* Wszystkie komendy SCore są uzależnione od ochrony WorldGuard
  * Oznacza to, że BREAK (komenda SCore) nie zadziała, jeśli gracz nie ma uprawnienia do niszczenia bloku na wybranej pozycji.
  * Pamiętaj, że ta funkcja dotyczy komend SCore, a nie komend uruchamianych przez nasze pluginy. Oznacza to, że użycie komendy vanilla w jednym z naszych pluginów, np. "execute at %player% run setblock %block\_x% %block\_y% %block\_z% air replace", ominie wszelkie ograniczenia.
* ExecutableBlocks
  * Możesz wypełnić region wybranymi ExecutableBlock(ami) ze szczegółowymi wagami za pomocą [/eb wg-fill-region](/executableblocks/commands-and-permissions#fill-a-worldguard-region-with-an-eb).
    * Dzięki tej funkcji możesz na przykład stworzyć globalny loop, który resetuje daną kopalnię, jak typowe kopalnie /warp na serwerach Minecraft.

### HeadDB

* ExecutableItems
  * Możesz użyć tego pluginu, aby wybrać konkretną głowę gracza dla przedmiotu ExecutableItem, używając [head settings](/executableitems/configurations/item-configuration/item-features#head-settings).
* ExecutableBlocks
  * Możesz użyć tego pluginu, aby wybrać konkretną głowę gracza dla bloku ExecutableBlock, łącząc ExecutableItem z [head settings](/executableitems/configurations/item-configuration/item-features#head-settings) i używając [TYPE\_OF\_CREATION](/executableblocks/configurations/block-configuration/block-features#creationtype) jako from the ExecutableItem specified.

### IridiumSkyblock

* We wszystkich pluginach masz warunek, który sprawia, że aktywator działa tylko wtedy, gdy gracz jest na swojej wyspie. Nazywa się [ifPlayerMustBeOnHisIsland ](/tools-for-all-plugins-score/custom-conditions/player-and-target-conditions#ifplayermustbeonhisisland) i jest kompatybilny z tym pluginem.

### SuperiorSkyblock

* We wszystkich pluginach masz warunek, który sprawia, że aktywator działa tylko wtedy, gdy gracz jest na swojej wyspie. Nazywa się [ifPlayerMustBeOnHisIsland ](/tools-for-all-plugins-score/custom-conditions/player-and-target-conditions#ifplayermustbeonhisisland) i jest kompatybilny z tym pluginem.

### GriefPrevention

* We wszystkich pluginach masz warunek, który sprawia, że aktywator działa tylko wtedy, gdy gracz jest na swoim claimie. Nazywa się [ifPlayerMustBeOnHisClaim ](/tools-for-all-plugins-score/custom-conditions/player-and-target-conditions#ifplayermustbeonhisclaim). Istnieje też [ifPlayerMustBeOnHisClaimOrWilderness ](/tools-for-all-plugins-score/custom-conditions/player-and-target-conditions#ifplayermustbeonhisclaimorwilderness) i oba są kompatybilne z tym pluginem.

### Lands

* We wszystkich pluginach masz warunek, który sprawia, że aktywator działa tylko wtedy, gdy gracz jest na swoim claimie. Nazywa się [ifPlayerMustBeOnHisClaim ](/tools-for-all-plugins-score/custom-conditions/player-and-target-conditions#ifplayermustbeonhisclaim). Istnieje też [ifPlayerMustBeOnHisClaimOrWilderness ](/tools-for-all-plugins-score/custom-conditions/player-and-target-conditions#ifplayermustbeonhisclaimorwilderness) i oba są kompatybilne z tym pluginem.
* ExecutableItems
  * Istnieje kilka aktywatorów przeznaczonych specjalnie dla tego pluginu, są to:
    * PLAYER\_ENTER\_IN\_THEIR\_LAND
    * PLAYER\_LEAVE\_THEIR\_LAND

### GriefDefender

* We wszystkich pluginach masz warunek, który sprawia, że aktywator działa tylko wtedy, gdy gracz jest na swoim claimie. Ten warunek nazywa się [ifPlayerMustBeOnHisClaim ](/tools-for-all-plugins-score/custom-conditions/player-and-target-conditions#ifplayermustbeonhisclaim) i jest kompatybilny z tym pluginem.

### Residence

* We wszystkich pluginach masz warunek, który sprawia, że aktywator działa tylko wtedy, gdy gracz jest na swoim claimie. Ten warunek nazywa się [ifPlayerMustBeOnHisClaim ](/tools-for-all-plugins-score/custom-conditions/player-and-target-conditions#ifplayermustbeonhisclaim) i jest kompatybilny z tym pluginem.

### PlotSquared

* We wszystkich pluginach masz warunek, który sprawia, że aktywator działa tylko wtedy, gdy gracz jest na swojej działce. Ten warunek nazywa się [ifPlayerMustBeOnHisPlot ](/tools-for-all-plugins-score/custom-conditions/player-and-target-conditions#ifplayermustbeonhisplot) i jest kompatybilny z tym pluginem.

### Towny

* We wszystkich pluginach masz warunek, który sprawia, że aktywator działa tylko wtedy, gdy gracz jest w swoim mieście. Ten warunek nazywa się [ifPlayerMustBeOnHisTown ](/tools-for-all-plugins-score/custom-conditions/player-and-target-conditions#ifplayermustbeonhistown) i jest kompatybilny z tym pluginem.

### Advanced Enchantments

* ExecutableItems
  * Ze względu na sposób działania pluginu Advanced Enchantments jego zaklęcia nie występują na liście zaklęć. Dlatego nie można ich dodać za pomocą funkcji zaklęć:![](https://media.ssomar.com/m/docs-img-image-256.png)
  * Można jednak dodać ich zaklęcia do swoich ExecutableItems, używając pluginu NBTAPI i postępując zgodnie z jednym z tych sposobów:
    * Pierwszy sposób polega na stworzeniu przedmiotu vanilla, dodaniu do niego AdvancedEnchantment, a następnie, trzymając go, wykonaniu /ei create \<id>. Wynikowy ExecutableItem automatycznie będzie miał zaimportowane zaklęcia Advanced Enchantments.
    *   Drugi sposób polega na ręcznym dodaniu tagu NBT w pliku konfiguracji ExecutableItems. Oto przykład:

        ```yaml
        nbt:
          '0':
            key: ae_enchantment;haste # This add the haste AdvancedEnchantment NBT tag
            type: INT
            value: 1
        ```
  * Po wykonaniu wszystkich tych kroków musisz ręcznie dodać zaklęcie w lore, aby gracze wiedzieli, że ten przedmiot ma to zaklęcie.

### RoseLoots

* Wszystkie komendy związane z blokami (np. [MINEINCUBE](/tools-for-all-plugins-score/custom-commands/block-commands#mineincube), [FARMINCUBE](/tools-for-all-plugins-score/custom-commands/block-commands#farmincube), [BREAK](/tools-for-all-plugins-score/custom-commands/block-commands#break) itd.) obsługują niestandardowe łupy z bloków z tego pluginu.

### MMOInventory

* ExecutableItems
  * Aktywatory związane z wejściem do ekwipunku i wyjściem z niego (np. EI\_ENTER\_IN\_THE\_PLAYER\_INVENTORY i EI\_LEAVE\_THE\_PLAYER\_INVENTORY) są wywoływane przez ich metody.

### EnchantsSquared

* ExecutableItems
  * Ten plugin obsługuje zaklęcia z EnchantsSquared.

### ExcellentEnchants

* ExecutableItems
  * Ten plugin obsługuje zaklęcia z ExcellentEnchants

### MMOCore

* Funkcja requiredMana dla aktywatorów może używać many z MMOCore, co pozwala ustawić wymagania many, aby aktywatory działały.

### TAB

* Niestandardowa komenda SETGLOW jest kompatybilna z TAB. Musisz użyć placeholdera %score\_cmd-glow%

### BlocksToCommand

* Plugin, który pozwala importować struktury, które można stawiać za pomocą pluginów Ssomar.

### Terra

* Niestandardowe biomy z Terra są obsługiwane przez warunki biomów z użyciem warunku [ifInBiome ](/tools-for-all-plugins-score/custom-conditions/player-and-target-conditions#ifinbiome-not). Pozwala to tworzyć konkretne aktywatory, efekty lub ograniczenia w zależności od biomu, w którym znajduje się gracz.

### EcoSkills

* Możesz użyć warunków placeholderów, aby sprawdzić, czy gracz ma określone wartości magii, zanim pozwolisz aktywatorowi zadziałać.
* Możesz używać komend, aby uzyskać lub usunąć wartości magii.
* ExecutableItems
  * Funkcja [RequiredMagic ](/executableitems/configurations/activator-configuration/activators-features#requiredmagic-ecoskills) zamiast używania warunków placeholderów i komend do usuwania magii.

### FACTIONS UUID

* Komendy SCore stawiają i usuwają bloki bezpiecznie, z poszanowaniem ochrony FactionsUUID gracza.

### CMI

* Komenda [SELL\_CONTENT ](/tools-for-all-plugins-score/custom-commands/block-commands#sell_content) obsługuje ceny z CMI, co pozwala na płynną integrację z systemem ekonomii CMI i sprzedaż przedmiotów po właściwej wartości w grze.

### JOBS REBORN

* Komenda JOBS\_MONEY\_BOOST działa z tym pluginem.

### VAULT

* ExecutableItems
  * Funkcja [requiredMoney ](/executableitems/configurations/activator-configuration/activators-features#requiredmoney) działa z Vault, co pozwala ustawić wymaganie pieniędzy, aby aktywatory zadziałały.

### Citizen NPC

* ExecutableItems
  * Następujące aktywatory działają dla NPC z Citizen
    * PLAYER\_CLICK\_ON\_ENTITY
    * PLAYER\_FISH\_ENTITY
    * PLAYER\_KILL\_ENTIT

### NBT API

* #### itemCheckWithNBTAPI

### Wild Stacker

* Komendy SILK\_SPAWNER działają ze spawnerami z WildStacker.
