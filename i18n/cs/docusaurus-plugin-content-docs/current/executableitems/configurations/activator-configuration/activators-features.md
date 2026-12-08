---
description: >-
  Možnosti aktivátorů v ExecutableItems: sloty, automatická aktualizace
  předmětu, podmínky a cooldowny pro tvorbu jednoduchých i složitých předmětů.
source_hash: c1b2157347497341
translated_at: '2026-12-08T14:32:29.444Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
import CustomTag from '@site/src/components/CustomTag';
import GeneralActivatorsFeatures from '@site/docs/_partials/general-activators-features.md';
import BlockFeatures from '@site/docs/_partials/block-features.md';
import EntityFeatures from '@site/docs/_partials/entity-features.md';
import TargetPlayerFeatures from '@site/docs/_partials/target-player-features.md';
import PlayerFeatures from '@site/docs/_partials/player-features.md';
import TargetItemFeatures from '@site/docs/_partials/target-item-features.md';
import CommandFeatures from '@site/docs/_partials/command-features.md';
import DropFeatures from '@site/docs/_partials/drop-features.md';
import EffectFeatures from '@site/docs/_partials/effect-features.md';
import DamageCauseFeatures from '@site/docs/_partials/damagecause-features.md';
import DelayFeatures from '@site/docs/_partials/delay-features.md';
import ClickFeatures from '@site/docs/_partials/click-features.md';
import InputFeatures from '@site/docs/_partials/input-features.md';
import TypeTargetFeatures from '@site/docs/_partials/typetarget-features.md';


# Funkce aktivátorů

Všechny tyto funkce jsou uvnitř aktivátoru. Připomínáme, že aktivátory ti umožňují spouštět vlastní akce na tvém ExecutableItem. Může mít podmínky, spouštět příkazy, mít cooldown atd.

Premium funkce jsou označeny tagem:  <CustomTag type="premium" />

## Obecné funkce aktivátoru

<GeneralActivatorsFeatures />

## Funkce pro aktivátory EI

### Detailed slots

* Informace: Seznam celočíselných hodnot, které představují sloty inventáře, ve kterých bude aktivátor fungovat. To znamená, že pokud událost nastane v nějakém slotu, který zde není uveden, aktivátor se nespustí. 

![](https://media.ssomar.com/m/docs-img-slots-info.png)
* Příklad:

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    detailedSlots:
  - -1 # Slot for mainhand, this is not a static slot but having it on mainhand
  - 40 # This is a static slot, it represents the offhand slot.
```

### Auto update item

* Informace: Tato funkce aktivátoru zajistí, že se předmět aktualizuje podle jedné z funkcí v seznamu. Buď opatrný! Může se stát, že ji nebudeš potřebovat, podle toho, co chceš udělat. Některé věci se aktualizují automaticky, například příkazy v aktivátoru, podmínky, cooldown atd. se aktualizují automaticky i bez této funkce. 
* Tato funkce se zaměřuje hlavně na vizuální aspekty předmětu. Pokud jsi tedy jednou vytvořil ExecutableItem s id\:ex\_sword s názvem „\&dExcalibur“, rozdal jsi tento předmět všem hráčům a nyní chceš, aby všechny ExecutableItems „ex\_sword“ měly nový název „\&eEpic Sword“, musíš tuto funkci povolit na jednom z aktivátorů předmětu. Povol funkci (autoUpdateItem) + funkci pro aktualizaci názvu (updateName).
* Aby to bylo vysvětleno správně: tato funkce přepíše aktuální hodnotu podle toho, které možnosti jsi povolil, aktuální hodnotou z konfiguračního souboru, a používá se pouze pro vizuální funkce. Není nutná pro běžné změny, které se těchto možností netýkají.
  * `autoUpdateItem`: Booleovská hodnota, která říká, zda je tato funkce pro aktivátor povolena, nebo ne.
  * `updateName`: Booleovská hodnota pro aktualizaci zobrazovaného názvu ExecutableItem. Pokud je true, přepíše aktuální zobrazovaný název předmětu aktuálním/aktualizovaným názvem předmětu nastaveným v konfiguračním souboru ExecutableItem.
  * `updateLore`: Booleovská hodnota pro aktualizaci lore ExecutableItem. Pokud je true, přepíše aktuální lore předmětu aktuálním/aktualizovaným lore nastaveným v konfiguračním souboru ExecutableItem.
  * `updateDurability`: Booleovská hodnota pro aktualizaci aktuální odolnosti ExecutableItem. Pokud je true, přepíše aktuální odolnost předmětu aktuální/aktualizovanou odolností nastavenou v konfiguračním souboru ExecutableItem.
  * `updateAttributes`: Booleovská hodnota pro aktualizaci všech atributů ExecutableItem. Pokud je true, přepíše aktuální atributy předmětu aktuálními/aktualizovanými atributy nastavenými v konfiguračním souboru ExecutableItem.
  * `updateEnchants`: Booleovská hodnota pro aktualizaci enchantů ExecutableItem. Pokud je true, přepíše aktuální enchanty předmětu aktuálními/aktualizovanými enchanty nastavenými v konfiguračním souboru ExecutableItem.
  * `updateCustomModelData`: Booleovská hodnota pro aktualizaci hodnoty custom model data ExecutableItem. Pokud je true, přepíše aktuální custom model data předmětu aktuální/aktualizovanou hodnotou customModelData nastavenou v konfiguračním souboru ExecutableItem.
  * `updateArmorSettings`: Booleovská hodnota pro aktualizaci nastavení brnění ExecutableItem. Pokud je true, přepíše aktuální nastavení brnění předmětu aktuálním/aktualizovaným nastavením brnění nastaveným v konfiguračním souboru ExecutableItem, např. (barva brnění)
  * `updateMaterial`: Booleovská hodnota pro aktualizaci materiálu ExecutableItem. Pokud je true, přepíše aktuální materiál předmětu aktuálním/aktualizovaným materiálem nastaveným v konfiguračním souboru ExecutableItem.
  * `updateHiders`: Booleovská hodnota pro aktualizaci konfigurace hiderů ExecutableItem. Pokud je true, přepíše aktuální konfiguraci hiderů aktuálním/aktualizovaným nastavením hiderů v konfiguračním souboru ExecutableItem.
  * `updateEquippable`: Booleovská hodnota pro aktualizaci konfigurace hiderů ExecutableItem. Pokud je true, přepíše aktuální komponentu equippable předmětu aktuálním/aktualizovaným nastavením equippable v konfiguračním souboru ExecutableItem.
* Příklad:

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    autoUpdateItem: false
    updateName: false
    updateLore: false
    updateDurability: false
    updateAttributes: false
    updateEnchants: false
    updateCustomModelData: false
    updateArmorSettings: false
    updateMaterial: false
    updateHiders: false
    updateEquippable: false
```

<PlayerFeatures />

### worldConditions

* Informace: Tyto podmínky můžeš použít ve všech typech aktivátorů
* [World conditions](/tools-for-all-plugins-score/custom-conditions/world-conditions.md)

### placeholdersConditions

* Informace: Tyto podmínky můžeš použít ve všech typech aktivátorů
* [PlaceholdersConditions](/tools-for-all-plugins-score/custom-conditions/placeholder-conditions.md)

### itemConditions

* Informace: Tyto podmínky můžeš použít ve všech typech aktivátorů
* [Item conditions](/tools-for-all-plugins-score/custom-conditions/item-conditions.md)


### otherEICooldowns

* Informace: Tato funkce umožňuje aplikovat hráčský cooldown na konkrétní ExecutableItems a volitelně na konkrétní aktivátory. 
  * `executableItem`: ID ExecutableItem, na který chceš cooldown aplikovat.
  * `activators`: Seznam řetězců, což jsou ID aktivátorů, které chceš u zadaného ExecutableItem ovlivnit cooldownem. Pokud žádný nevybereš, cooldown se aplikuje na všechny aktivátory zadaného ExecutableItem.
  * `cooldown`: Celočíselná hodnota, která určuje dobu, po kterou se cooldown aplikuje.
  * `isCooldownInTicks`: Booleovská hodnota, která říká, zda bude hodnota cooldownu v sekundách, nebo v ticích. (20 ticků = 1 sekunda)
* Tipy:
  * Můžeš zadat i samotný ExecutableItem, který tuto funkci spouští. Například pokud chceš z jednoho aktivátoru aplikovat cooldown na jiný aktivátor ve stejném předmětu.
  * Další nápad je aplikovat cooldown na všechny předměty související s poškozením, pokud použiješ jeden z nich.
  * Dalším příkladem je použití této funkce k tomu, aby si hráč mohl vybrat jeden z několika ExecutableItems. Když si jeden vybere a spustí ho, nemůže použít ani vybraný (protože má cooldown), ani ostatní (protože mají cooldown také).
* Příklad:

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    otherEICooldowns:
      cd1: # otherEICooldown ID, you can create as many otherEICooldown on the otherEICooldowns list
        executableItem: test 
        activators: 
        - activator0 
        cooldown: 20 
        isCooldownInTicks: false
      cd0: # otherEICooldown ID, you can create as many otherEICooldown on the otherEICooldowns
        executableItem: swordSharpness
        activators: [] 
        cooldown: 10
        isCooldownInTicks: false
```


## Funkce dostupné podle typu aktivátoru

Aby bylo lépe pochopitelné, u kterých aktivátorů jednotlivé funkce fungují, vytvoříme 4 typy kategorií, do kterých aktivátory seskupíme. Pokud tedy u některé funkce uvidíš jednu z těchto kategorií, budeš vědět, že funkce funguje pro všechny aktivátory v dané kategorii.  

* <CustomTag type="player_block" />: Popisuje aktivátory, které zahrnují hráče, jenž spustil ExecutableItem, a blok zapojený do aktivátoru. Zkratka \[P\_B]
  * PLAYER\_ALL\_CLICK (s funkcí typeTarget: ONLY\_BLOCK)
  * PLAYER\_BLOCK\_BREAK <CustomTag type="premium" compact />
  * PLAYER\_BLOCK\_PLACE <CustomTag type="premium" compact />
  * PLAYER\_BRUSH\_BLOCK <CustomTag type="premium" compact />
  * PLAYER\_FERTILIZE\_BLOCK <CustomTag type="premium" compact />
  * PLAYER\_FISH\_BLOCK <CustomTag type="premium" compact />
  * PLAYER\_HARVEST\_BLOCK
  * PLAYER\_LEFT\_CLICK (s funkcí typeTarget: ONLY\_BLOCK)
  * PLAYER\_RIGHT\_CLICK (s funkcí typeTarget: ONLY\_BLOCK)
  * PROJECTILE\_HIT\_BLOCK <CustomTag type="premium" compact />
  * Atd., další informace v [Activators info](list-of-the-activators)
* <CustomTag type="player_entity" />: Popisuje aktivátory, které zahrnují hráče, jenž spustil ExecutableItem, a entitu zapojenou do aktivátoru. Zkratka \[P\_E]
  * PLAYER\_BLOCK\_HIT\_OF\_ENTITY <CustomTag type="premium" compact />
  * PLAYER\_BUCKET\_ENTITY
  * PLAYER\_CLICK\_ON\_ENTITY <CustomTag type="premium" compact />
  * PLAYER\_CUSTOM\_LAUNCH (Entita je projektil, který je vystřelen) <CustomTag type="premium" compact />
  * PLAYER\_DISMOUNT <CustomTag type="premium" compact />
  * PLAYER\_FISH\_ENTITY <CustomTag type="premium" compact />
  * PLAYER\_HIT\_ENTITY <CustomTag type="premium" compact />
  * PLAYER\_KILL\_ENTITY <CustomTag type="premium" compact />
  * PLAYER\_RECEIVE\_HIT\_BY\_ENTITY <CustomTag type="premium" compact />
  * PLAYER\_SHEAR\_ENTITY <CustomTag type="premium" compact />
  * PLAYER\_TARGETED\_BY\_AN\_ENTITY <CustomTag type="premium" compact />
  * PROJECTILE\_HIT\_ENTITY <CustomTag type="premium" compact />
  * Atd., další informace v [Activators info](list-of-the-activators)
* <CustomTag type="player_target" />: Popisuje aktivátory, které zahrnují hráče, jenž spustil ExecutableItem, a jiného hráče, označovaného jako „target“, který je považován za cíl nebo nepřítele. Zkratka \[P\_T]
  * PLAYER\_BLOCK\_HIT\_OF\_PLAYER <CustomTag type="premium" compact />
  * PLAYER\_BREAK\_SHIELD\_OF\_PLAYER <CustomTag type="premium" compact />
  * PLAYER\_CLICK\_ON\_PLAYER
  * PLAYER\_FISH\_PLAYER <CustomTag type="premium" compact />
  * PLAYER\_HIT\_PLAYER
  * PLAYER\_KILL\_PLAYER <CustomTag type="premium" compact />
  * PLAYER\_RECEIVE\_HIT\_BY\_PLAYER <CustomTag type="premium" compact />
  * PLAYER\_SHIELD\_BREAK\_BY\_PLAYER <CustomTag type="premium" compact />
  * PROJECTILE\_HIT\_PLAYER
  * Atd., další informace v [Activators info](list-of-the-activators)
* <CustomTag type="specific_activators" /> Pokud existuje funkce, která zahrnuje různé aktivátory napříč kategoriemi, je pro lepší pochopení vhodnější vytvořit nový dočasný seznam, který bude u dané funkce uveden. Zkratka \[S\_A]  

## Pro \[P\_B] <CustomTag type="player_block" />

<BlockFeatures />

## Pro \[P\_E] <CustomTag type="player_entity" />

<EntityFeatures />

## Pro \[P\_T] <CustomTag type="player_target" />

<TargetPlayerFeatures />

## Pro \[S\_A] <CustomTag type="specific_activators" />
 
<TargetItemFeatures />
* Pro:
  * PLAYER_DROP_ITEM
  * PLAYER_CONSUME
  * EI_CLICK_ON_ANOTHER_INVENTORY_ITEM
  * EI_CLICKED_BY_ANOTHER_INVENTORY_ITEM


### mustBeAProjectileLaunchWithTheSameEI

* Typ kategorie aktivátoru: Specific Activator List
  * PROJECTILE\_ENTER\_IN\_LIQUID <CustomTag type="premium" compact />
  * PROJECTILE\_HIT\_BLOCK <CustomTag type="premium" compact />
  * PROJECTILE\_HIT\_ENTITY <CustomTag type="premium" compact />
  * PROJECTILE\_HIT\_PLAYER
* Informace: Funkce pro aktivátory související s projektily. Ovlivňuje, zda se má aktivátor spouštět i u projektilů, které nevystřelil stejný EI.
  * Příklad: existuje aktivátor PROJECTILE\_HIT\_ENTITY, detailedSlots: \[all slots] a v playerCommands: \["say hi"]
    * Pokud je funkce povolena, bude fungovat pouze tehdy, když má tento ExecutableItem další aktivátor s příkazem LAUNCH. Projektil se tedy vystřelí z EI a podmínka bude splněna.
    * Pokud je funkce zakázána, aktivátor spustí všechny projektily, například: vanilla luk, vanilla sněhová koule, projektily z jiných ExecutableItems i projektil ze samotného ExecutableItem.
* Důležité: Když je `mustBeAProjectileLaunchWithTheSameEI` `true`, plugin nemůže se 100% jistotou zaručit, který konkrétní slot inventáře obsahoval předmět v okamžiku vystřelení. Aktivuje se první odpovídající kopie EI nalezená v inventáři hráče. Z tohoto důvodu **vždy nastav `detailedSlots` aktivátoru tak, aby zahrnoval všechny sloty**, neomezuj ho pouze na hlavní ruku. Pokud je aktivátor omezen na hlavní ruku, nemusí se spustit, pokud se jako první vyhodnotí odpovídající předmět z jiného slotu.
  * Příklad:

```yaml
activators:
  activator1: # Activator ID, you can create as many activators on the activators list
    option: PROJECTILE_HIT_ENTITY
    mustBeAProjectileLaunchWithTheSameEI: true
    detailedSlots: [] # Empty list = all slots (-1 through 40)
```

<DamageCauseFeatures />
* Pro:
  * PLAYER_BLOCK_HIT_OF_ENTITY
  * PLAYER_BLOCK_HIT_OF_PLAYER
  * PLAYER_DEATH
  * PLAYER_HIT_ENTITY
  * PLAYER_HIT_PLAYER
  * PLAYER_RECEIVE_HIT_BY_ENTITY
  * PLAYER_RECEIVE_HIT_BY_PLAYER
  * PLAYER_RECEIVE_HIT_GLOBAL

<EffectFeatures />
* Pro:
  * PLAYER_RECEIVE_EFFECT

<CommandFeatures />
* Pro:
  * PLAYER_WRITE_COMMAND

<DropFeatures />
* Pro:
  * PLAYER_BLOCK_BREAK
  * PLAYER_FISH_FISH
  * PLAYER_KILL_ENTITY
  * PLAYER_KILL_PLAYER

<TypeTargetFeatures />
* Pro
  * PLAYER\_ALL\_CLICK
  * PLAYER\_RIGHT\_CLICK
  * PLAYER\_LEFT\_CLICK

<ClickFeatures />
* Pro:
  * PLAYER_CLICK_ON_ENTITY
  * PLAYER_CLICK_ON_PLAYER
  * INVENTORY_CLICK

<DelayFeatures />
* Pro:
  * LOOP

<InputFeatures />
* Pro:
  * PLAYER_INPUT
