---
description: >-
  Zjisti, jak nastavit aktivátory v ExecutableItems: zobrazovaný název,
  cooldowny, cancelEvent, silenceOutput a požadované předměty, peníze či
  zkušenosti.
source_hash: a103e5315ef03316
translated_at: '2026-12-08T14:45:12.126Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
import CustomTag from '@site/src/components/CustomTag';

### Zobrazovaný název aktivátoru

* Info: Textová hodnota zobrazovaného názvu aktivátoru. Nemá velké využití, slouží vývojáři k rozlišení jednoho aktivátoru od druhého. Objevuje se také ve výchozí zprávě „timeLeft“ v souboru locale.yml.
* Příklad: 

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    name: '&eThor activator'
```

### Úprava použití aktivátoru <CustomTag type="premium" />

* Info: Velmi důležitá funkce, hodnota použití předmětu bude upravena touto celočíselnou hodnotou. To znamená, že pokud je tato hodnota kladná, použití se zvýší, a pokud je záporná, použití se sníží.
* Příklad: (Zvýšení hodnoty použití o 1 při každém spuštění tohoto aktivátoru)

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    usageModification: 1
```

### Úprava proměnných

* Info: Seznam úprav proměnných, které se použijí na proměnné uvnitř tvého předmětu. Hodí se například ke zvýšení hodnoty proměnné, k přepsání staré hodnoty proměnné jinou hodnotou atd.
  * `variableName`: Název proměnné, na kterou se variableModification vztahuje
  * `type`: Typ variableModification, který používáš
    * SET: Přepíše starou hodnotu proměnné a nastaví hodnotu úpravy.
    * ADD: Provede matematickou operaci s aktuální hodnotou proměnné pomocí hodnoty úpravy. Proměnná musí být typu NUMBER. Pokud je hodnota úpravy kladná, hodnota se zvýší, pokud je záporná, sníží se.
    * LIST\_ADD: Používá se u proměnné typu LIST, připojí hodnotu úpravy do seznamu proměnné.
    * LIST\_CLEAR: Používá se u proměnné typu LIST, vymaže seznam proměnné.
    * LIST\_REMOVE: Používá se u proměnné typu LIST, odstraní hodnotu úpravy ze seznamu proměnné.
  * `modification`: Hodnota úpravy. Aplikuje se na proměnnou podle typu úpravy.
* Příklad:

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    variablesModification:
      varUpdt0: # Variable modification ID, you can create as many variable modifications on the activator as you want  
        # This variable modification updates the value of targethp to 20
        variableName: targethp 
        type: SET
        modification: 20
      varUpdt1: # Variable modification ID, you can create as many variable modifications on the activator as you want 
        # This variable modification updates the value of hit by increasing it on 1
        variableName: hit
        type: MODIFICATION
        modification: 1
      varUpdt1: # Variable modification ID, you can create as many variable modifications on the activator as you want 
        # This variable modification updates the value of hit by decreasing it on 1
        variableName: durability
        type: MODIFICATION
        modification: -1
```

* Buď opatrný při používání placeholderů zde! Samy o sobě nejsou problém, jen se ujisti, že vrácený výstup je NUMBER, jinak budeš muset použít funkce pro STRING. Například aktualizujme variableModification jinou proměnnou, o které víme, že vrací NUMBER.

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    variablesModification:
      varUpdt0: # Variable modification ID, you can create as many variable modifications on the activator as you want  
        # This variable modification updates the value of the bullets to the value of the variable max bullets, as if I was reloading a gun
        variableName: currentBullets
        type: SET
        modification: '%var_maxbullets_int%'
```

```yaml
activators:
  activator1: # Activator ID, you can create as many activators on the activators list
    variablesModification:
      varUpdt0: # Variable modification ID, you can create as many variable modifications on the activator as you want  
        # This variable modification updates the value of the current bullets by the variable bullets per shot, so its decreasing our bullets depending on the amount of bullets we are firing
        variableName: currentBullets
        type: MODIFICATION
        modification: '-%var_bulletspershot%'
```

### cancelEvent

* Info: Boolean hodnota, která určuje, zda bude událost související s aktivátorem zrušena, nebo ne.
  * Může být těžké tomu porozumět, myslím, že je to jedna z věcí, kterým většina lidí nerozumí. Abys to pochopil, musíš vědět, že každý ACTIVATOR je spojený s událostí Minecraftu. Nejprve nastane tato událost a poté se spustí ACTIVATOR. Pokud povolíme cancelEvent, což je funkce aktivátoru, znamená to, že událost nastane, téměř ve stejnou chvíli se spustí aktivátor a událost zruší. Aktivátor tedy dál provádí všechny své povolené funkce, ale událost se nestane, protože byla zrušena. Například:
    * Pokud je aktivátor PLAYER\_HIT\_PLAYER a povolíme cancelEvent, hráč nebude moci udeřit hráče, protože všechny údery jsou zrušeny/ignorovány.
    * Pokud je aktivátor PLAYER\_BLOCK\_BREAK a povolíme cancelEvent, hráč nebude moci ničit bloky, protože událost je zrušena/ignorována.
* Příklad: 

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    option: PLAYER_BLOCK_BREAK
    cancelEvent: true
```

### noActivatorRunIfTheEventIsCancelled

* Info: Boolean hodnota, která po povolení zabrání spuštění aktivátoru, pokud událost, která ho spouští, už byla zrušena jiným pluginem.
  * To se hodí, když máš pluginy jako WorldGuard, které ruší události poškození (např. v zónách bez PvP), nebo jiné ExecutableItems, které rušou události poškození (např. boty s PLAYER\_RECEIVE\_HIT\_GLOBAL + cancelEvent). Bez této funkce by se aktivátory jako PLAYER\_BEFORE\_DEATH spustily, i když bylo poškození zrušeno, protože reagují na surový výpočet poškození, nikoli na konečný výsledek.
  * Běžným případem použití je vlastní předmět Totem of Undying s využitím PLAYER\_BEFORE\_DEATH. Bez povolení této funkce by se totem aktivoval a spotřeboval i tehdy, když je hráč v chráněné zóně WorldGuard, kde je poškození zrušeno, a předmět by se tak zbytečně promrhal. Povolení této funkce zajistí, že se totem aktivuje jen při skutečném smrtelném poškození.
* Příklad:

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    option: PLAYER_BEFORE_DEATH
    noActivatorRunIfTheEventIsCancelled: true
```

### silenceOutput

* Info: Boolean hodnota, díky které příkazy spouštěné z funkcí příkazů, jako jsou (playerCommands, blockCommands, entityCommands a targetCommands), nebudou mít výstup v **konzoli**.
  * Například použití vanilla příkazu Minecraftu effect give \[...] má normálně v konzoli výstup v tomto formátu: „Applied effect strength to \<playerName>“. Chceš-li tento výstup vypnout, můžeš povolit tuto funkci.
* Příklad: 

```yaml
activators:
  activator1: # Activator ID, you can create as many activators on the activator    
    playerCommands:
    - effect give %player% strength 5 5
    silenceOutput: true
```

* Je důležité pochopit, že tato funkce je určena k vypnutí výstupu vanilla příkazů. Pokud použiješ příkaz jiného pluginu a ten má výstup v konzoli, není to naše chyba, ten druhý plugin by ti měl poskytnout způsob, jak tyto zprávy skrýt. Každopádně, protože jsme ohleduplní, máš možnost přizpůsobit, které zprávy se nebudou skrývat, takže můžeš mít výchozí zprávy potlačené pomocí silenceOutput + vlastní zprávy, které chceš přidat. Tento proces se řídí konfiguračním souborem Score, více informací zde a jak to udělat zde: [Obecný config](/tools-for-all-plugins-score/score/general-config).

## Cooldown

### Cooldown hráče

* Info: Možnosti cooldownu určují cooldown, který se uplatní na hráče, jenž tento aktivátor spustil, a to pro tento aktivátor.
* Pokud je aktivátor PLAYER\_RIGHT\_CLICK, má nějaké příkazy \[] a cooldown je 30 sekund, pak po spuštění tohoto aktivátoru bude hráč muset počkat 30 sekund, než ho bude moci spustit znovu. To nebrání ostatním hráčům ho během těch 30 sekund spustit, pokud ani oni nejsou na cooldownu. Jedná se o funkci pro každého hráče zvlášť.
  * `cooldown`: Celočíselná hodnota, která určuje, jak dlouho bude cooldown u tohoto aktivátoru trvat.
  * `isCooldownInTicks`: Boolean hodnota, která nastaví čas cooldownu v tickách (20 ticků = 1 sekunda)
  * `cooldownMsg`: Textová hodnota, která se zobrazí, když se hráč pokusí spustit aktivátor, zatímco je na cooldownu
  * `displayCooldownMessage`: Boolean hodnota, která povolí nebo zakáže zobrazení zprávy cooldownMsg, když se hráč pokusí spustit aktivátor, zatímco je na cooldownu.
    * Placeholdery, které lze použít:
      * %time% -> celý cooldown v sekundách
      * %time\_H% -> část cooldownu v hodinách
      * %time\_M% -> část cooldownu v minutách
      * %time\_S% -> část cooldownu v sekundách
  * `cancelEventIfInCooldown`: Boolean hodnota, která zruší událost aktivátoru, pokud je hráč na cooldownu. To znamená, že pokud je aktivátor PLAYER\_HIT\_ENTITY, budou po dobu cooldownu všechny události PLAYER\_HIT\_ENTITY tohoto hráče zrušeny, a tedy ignorovány, takže hráč nebude moci útočit na entity (připomínka: tento aktivátor se vztahuje na všechny entity kromě hráčů)
  * `pauseWhenOffline`: Boolean hodnota, která pozastaví cooldown, pokud je hráč offline. Pro lepší pochopení: pokud je false, čas cooldownu se nezastaví, takže hráč může opustit server, počkat na uplynutí cooldownu, znovu se připojit a bude moci aktivátor spustit znovu. Pokud je ale tato funkce povolená a hráč opustil server, zatímco byl na cooldownu, po opětovném připojení bude mít stejný zbývající čas cooldownu, jaký měl při odchodu.
  * `pausePlaceholdersConditions`: Je podobná jako pauseWhenOffline, ale pozastavuje pouze podle určitých placeholdersConditions. Příkladem použití by bylo pozastavení cooldownu, pokud má hráč VIP rank. VIP rank tak má přístup k této funkci.
  * `enableVisualCooldown`: Povolí vizuální cooldown pro předmět.
* Příklad: 

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    cooldownFeatures:
      cooldown: 0
      isCooldownInTicks: false
      cooldownMsg: '&cYou are in cooldown ! &7(&e%time_H%&6H &e%time_M%&6M &e%time_S%&6S&7)'
      displayCooldownMessage: true
      cancelEventIfInCooldown: false
      pauseWhenOffline: false
      pausePlaceholdersConditions: {}
      enableVisualCooldown: false
```

### Globální cooldown

* Info: Princip je stejný jako u cooldownu, ale místo aby se cooldown uplatnil na hráče, je to globální cooldown, který se uplatní na všechny hráče. To znamená, že pokud někdo spustí aktivátor a ten má 30 sekund globálního cooldownu, nikdo ho nebude moci použít, dokud těch 30 sekund neuplyne. Má stejné funkce jako cooldown.
  * `cooldown`: Celočíselná hodnota, která určuje, jak dlouho bude cooldown u tohoto aktivátoru trvat.
  * `isCooldownInTicks`: Boolean hodnota, která nastaví čas cooldownu v tickách (20 ticků = 1 sekunda)
  * `cooldownMsg`: Textová hodnota, která se zobrazí, když se hráč pokusí spustit tento aktivátor, zatímco je na cooldownu
  * `displayCooldownMessage`: Boolean hodnota, která povolí nebo zakáže zobrazení zprávy cooldownMsg, když se hráč pokusí spustit aktivátor, zatímco je na cooldownu.
    * Placeholdery, které lze použít:
      * %time% -> celý cooldown v sekundách
      * %time\_H% -> část cooldownu v hodinách
      * %time\_M% -> část cooldownu v minutách
      * %time\_S% -> část cooldownu v sekundách
  * `cancelEventIfInCooldown`: Boolean hodnota, která zruší událost aktivátoru, pokud je hráč na cooldownu. To znamená, že pokud je aktivátor PLAYER\_HIT\_ENTITY, budou po dobu cooldownu všechny události PLAYER\_HIT\_ENTITY tohoto hráče zrušeny, a tedy ignorovány, takže hráč nebude moci útočit na entity (připomínka: tento aktivátor se vztahuje na všechny entity kromě hráčů)
  * `enableVisualCooldown`: Povolí vizuální cooldown pro předmět.
* Příklad:

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    globalCooldownFeatures:
      cooldown: 0
      isCooldownInTicks: false
      cooldownMsg: '&cYou are in cooldown ! &7(&e%time_H%&6H &e%time_M%&6M &e%time_S%&6S&7)'
      displayCooldownMessage: true
      cancelEventIfInCooldown: false
      enableVisualCooldown: false
```

## Požadované funkce <CustomTag type="premium" />

Tato sekce slouží k nastavení funkcí souvisejících s požadavky, které je nutné splnit, aby bylo možné aktivátor spustit. To znamená, že když událost nastane, aktivátor se spustí, jen pokud hráč tomuto nastavení požadavků vyhovuje. Předměty se v tomto procesu spotřebují.

* Pokud nechceš, aby se předměty spotřebovaly, nepoužívej funkci „required“, ale použij podmínky, které jsou jen podmínkami a nic nespotřebovávají.

### requiredExecutableItems <CustomTag type="premium" />

* Info: Tato funkce umožňuje, aby aktivátor měl jako požadavek ExecutableItem(s). Pokud hráč tento požadavek splní, požadavek se spotřebuje a aktivátor se spustí.
  * `cancelEventIfError`: Boolean hodnota, která určuje, zda bude událost zrušena, pokud hráč požadavek nesplňuje.
    * To znamená například, že nastane událost PLAYER\_HIT\_ENTITY, ale hráč nemá požadavky potřebné ke spuštění aktivátoru. Pokud je tato funkce povolená, událost PLAYER\_HIT\_ENTITY bude zrušena, takže i když hráč klikne/udeří entitu, entita nedostane poškození, protože událost ve skutečnosti nenastává, neboť je zrušena.
  * `errorMessage`: Textová zpráva, která bude odeslána hráči, pokud požadavek nesplňuje.
  * `executableItem`: ID ExecutableItem, který je potřeba jako požadavek
  * `amount`: Celé číslo udávající počet předmětů potřebných jako požadavek.
  * `usageConditions`: Volitelná textová podmínka ve formátu `(==, !=, >, <, >=, <=){number}` vztahující se k podmínce použití ExecutableItem.
    * To znamená, že pokud je podmínka >=5, požadavkem je, že zvolený ExecutableItem musí být v inventáři hráče, ale zároveň musí mít použití větší nebo rovno hodnotě 5.
* Příklad:

```yaml
activators:  
  activator1: # Activator ID, you can create as many activators on the activator
    requiredExecutableItems:
      requiredEI0: # requiredEI ID, you can create as many requiredEI on the requiredExecutableItems
        executableItem: moon
        amount: 1
        usageConditions: '>=5'
      requiredEI1: # requiredEI ID, you can create as many requiredEI on the requiredExecutableItems
        executableItem: sun
        amount: 1
      cancelEventIfError: true
      errorMessage: '&c You dont meet the requirement'
```

### requiredItems <CustomTag type="premium" />

* Info: Tato funkce umožňuje, aby aktivátor měl jako požadavek vanilla předměty. Pokud hráč tento požadavek splní, požadavek se spotřebuje a aktivátor se spustí.
  * `cancelEventIfError`: Boolean hodnota, která určuje, zda bude událost zrušena, pokud hráč požadavek nesplňuje.
    * To znamená například, že nastane událost PLAYER\_HIT\_ENTITY, ale hráč nemá požadavky potřebné ke spuštění aktivátoru. Pokud je tato funkce povolená, událost PLAYER\_HIT\_ENTITY bude zrušena, takže i když hráč klikne/udeří entitu, entita nedostane poškození, protože událost ve skutečnosti nenastává, neboť je zrušena.
  * `errorMessage`: Textová zpráva, která bude odeslána hráči, pokud požadavek nesplňuje.
  * `material`: Vanilla MATERIAL, který je potřeba jako požadavek.
  * `amount`: Celé číslo udávající počet předmětů potřebných jako požadavek.
  * `notExecutableItem`: Boolean hodnota, která určuje, zda požadavek může být také ExecutableItem, nebo ne.
    * To znamená, že pokud je požadavkem STONE a tato funkce není povolená, požadavek splní vanilla STONE i ExecutableItem s materiálem STONE a spotřebují se. Pokud nechceš, aby se to stalo, povol tuto funkci.
* Příklad:

```yaml
activators:  
  activator1: # Activator ID, you can create as many activators on the activator
    requiredItems:
      requiredItem0: # requiredItem ID, you can create as many requiredItem on the requiredItems
        material: STONE
        amount: 1
        notExecutableItem: true
      cancelEventIfError: true
      errorMessage: '&c You dont meet the requirement'
```

### requiredMoney <CustomTag type="premium" />

* Info: Tato funkce potřebuje plugin zvaný „Vault“. Tato funkce umožňuje, aby aktivátor měl jako požadavek peníze z Vault. Pokud hráč tento požadavek splní, požadavek se spotřebuje a aktivátor se spustí.
  * `cancelEventIfError`: Boolean hodnota, která určuje, zda bude událost zrušena, pokud hráč požadavek nesplňuje.
    * To znamená například, že nastane událost PLAYER\_HIT\_ENTITY, ale hráč nemá požadavky potřebné ke spuštění aktivátoru. Pokud je tato funkce povolená, událost PLAYER\_HIT\_ENTITY bude zrušena, takže i když hráč klikne/udeří entitu, entita nedostane poškození, protože událost ve skutečnosti nenastává, neboť je zrušena.
  * `errorMessage`: Textová zpráva, která bude odeslána hráči, pokud požadavek nesplňuje.
  * `requiredMoney`: Hodnota typu float, která udává množství peněz potřebných jako požadavek.
* Příklad:

```yaml
activators:  
  activator1: # Activator ID, you can create as many activators on the activator
    requiredMoney:
      requiredMoney: 1200.0
      cancelEventIfError: true
      errorMessage: '&c You dont meet the requirement'
```

### requiredLevel <CustomTag type="premium" />

* Info: Tato funkce umožňuje, aby aktivátor měl jako požadavek vanilla úrovně zkušeností. Pokud hráč tento požadavek splní, požadavek se spotřebuje a aktivátor se spustí. Nezaměňuj úrovně zkušeností se zkušenostmi, více informací zde: [Zkušenosti](https://minecraft.fandom.com/wiki/Experience)
  * `cancelEventIfError`: Boolean hodnota, která určuje, zda bude událost zrušena, pokud hráč požadavek nesplňuje.
    * To znamená například, že nastane událost PLAYER\_HIT\_ENTITY, ale hráč nemá požadavky potřebné ke spuštění aktivátoru. Pokud je tato funkce povolená, událost PLAYER\_HIT\_ENTITY bude zrušena, takže i když hráč klikne/udeří entitu, entita nedostane poškození, protože událost ve skutečnosti nenastává, neboť je zrušena.
  * `errorMessage`: Textová zpráva, která bude odeslána hráči, pokud požadavek nesplňuje.
  * `requiredLevel`: Celočíselná hodnota, která udává počet vanilla úrovní zkušeností v Minecraftu potřebných jako požadavek.
* Příklad:

```yaml
 activators:  
  activator1: # Activator ID, you can create as many activators on the activator
     requiredLevel:
      requiredLevel: 50
      errorMessage: '&c You dont meet the requirement'
      cancelEventIfError: true
```

### requiredExperience <CustomTag type="premium" />

* Info: Tato funkce umožňuje, aby aktivátor měl jako požadavek vanilla zkušenosti Minecraftu. Pokud hráč tento požadavek splní, požadavek se spotřebuje a aktivátor se spustí. Nezaměňuj zkušenosti s úrovněmi zkušeností, jsou to různé věci, více informací zde: [Zkušenosti](https://minecraft.fandom.com/wiki/Experience)
  * `cancelEventIfError`: Boolean hodnota, která určuje, zda bude událost zrušena, pokud hráč požadavek nesplňuje.
    * To znamená například, že nastane událost PLAYER\_HIT\_ENTITY, ale hráč nemá požadavky potřebné ke spuštění aktivátoru. Pokud je tato funkce povolená, událost PLAYER\_HIT\_ENTITY bude zrušena, takže i když hráč klikne/udeří entitu, entita nedostane poškození, protože událost ve skutečnosti nenastává, neboť je zrušena.
  * `errorMessage`: Textová zpráva, která bude odeslána hráči, pokud požadavek nesplňuje.
  * `requiredExperience`: Celočíselná hodnota, která udává množství zkušeností potřebných jako požadavek.
* Příklad:

```yaml
activators:  
  activator1: # Activator ID, you can create as many activators on the activator
    requiredExperience:
      requiredExperience: 20
      errorMessage: '&c You dont meet the requirement'
      cancelEventIfError: true
```

### RequiredMana <CustomTag type="premium" />

* Info: Tato funkce umožňuje, aby aktivátor měl jako požadavek manu z [**AureliumSkills**](https://www.spigotmc.org/resources/auraskills.81069/), [**MMOCore**](https://www.spigotmc.org/resources/%E2%AD%90-mmocore-%E2%AD%90-classes-skills-levels-skill-trees-professions-mana-waypoints.70575/) a [**AuraSkills**](https://www.spigotmc.org/resources/auraskills.81069/). Pokud hráč tento požadavek splní, požadavek se spotřebuje a aktivátor se spustí.
  * `cancelEventIfError`: Boolean hodnota, která určuje, zda bude událost zrušena, pokud hráč požadavek nesplňuje.
    * To znamená například, že nastane událost PLAYER\_HIT\_ENTITY, ale hráč nemá požadavky potřebné ke spuštění aktivátoru. Pokud je tato funkce povolená, událost PLAYER\_HIT\_ENTITY bude zrušena, takže i když hráč klikne/udeří entitu, entita nedostane poškození, protože událost ve skutečnosti nenastává, neboť je zrušena.
  * `errorMessage`: Textová zpráva, která bude odeslána hráči, pokud požadavek nesplňuje.
  * `requiredMana`: Celočíselná hodnota, která udává množství many potřebné jako požadavek.
* Příklad:

```yaml
activators:  
  activator1: # Activator ID, you can create as many activators on the activator
    requiredMana:
      requiredMana: 10
      errorMessage: '&c You dont meet the requirement'
```

:::info
Kompatibilní s AureliumSkills, MMOCore a AuraSkills
:::

### RequiredMagic (EcoSkills) <CustomTag type="premium" />

* Info: Tato funkce umožňuje, aby aktivátor měl jako požadavek magii z [**EcoSkills**](https://www.spigotmc.org/resources/ecoskills-%E2%AD%95-addictive-mmorpg-skills-%E2%9C%85-create-skills-stats-effects-mana-%E2%9C%A8-plug-play.95541/). Pokud hráč tento požadavek splní, požadavek se spotřebuje a aktivátor se spustí.
  * `cancelEventIfError`: Boolean hodnota, která určuje, zda bude událost zrušena, pokud hráč požadavek nesplňuje.
    * To znamená například, že nastane událost PLAYER\_HIT\_ENTITY, ale hráč nemá požadavky potřebné ke spuštění aktivátoru. Pokud je tato funkce povolená, událost PLAYER\_HIT\_ENTITY bude zrušena, takže i když hráč klikne/udeří entitu, entita nedostane poškození, protože událost ve skutečnosti nenastává, neboť je zrušena.
  * `errorMessage`: Textová zpráva, která bude odeslána hráči, pokud požadavek nesplňuje.
  * `magicID`: ID magie v EcoSkills.
  * `amount`: Množství magie podle magicID potřebné jako požadavek.

```yaml
activators:  
  activator1: # Activator ID, you can create as many activators on the activator
    requiredMagics:
      requiredMagic_0: # requiredMagic ID, you can create as many requiredMagic on the requiredMagics
        magicID: mana
        amount: 70
      errorMessage: '&c You dont meet the requirement'
```
