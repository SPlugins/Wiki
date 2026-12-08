---
description: >-
  Přehled podmínek hráče a cíle v ExecutableItems: jak je nastavit, příklady
  konfigurace a situace, při kterých se aktivátor spustí.
source_hash: 5b9669d43610ab52
translated_at: '2026-12-08T14:40:05.732Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
# Podmínky hráče a cíle

## Nastavení podmínek
Všechny podmínky mají stejný formát, skládají se z:
* `{theCondition}`
* `{theCondition}Msg`: Zpráva, která se odešle, pokud podmínka není splněna (bez ní se odešle výchozí chybová zpráva, kromě aktivátoru LOOP v ExecutableItems)
* `{theCondition}Cancel`: Zda se má událost zrušit, pokud podmínka není splněna
* `{theCondition}Cmds`: Příkaz(y), které se spustí, pokud podmínka není splněna
* Příklad:

```yaml
playerConditions:
    ifSneaking: true
    ifSneakingMsg: "&cMy custom error message here"
    ifSneakingCancel: true
    ifSneakingCmds:
    - kill %player%
```

:::info
U číselných podmínek můžeš přiřadit 2 podmínky najednou.
Příklad: 
„Chci vytvořit podmínku, která se aktivuje, jen pokud je hodnota větší než 50, ale menší než 250“
`{theCondition}: 50 < CONDITION < 250`
:::

:::info
Chceš přidat podmínky hráče?

Pak do části aktivátoru přidej playerConditions.

A pro podmínky cíle je to samozřejmě targetConditions.
:::

:::info
**INFO O GIFECH:** Aktivátor použitý v GIFech k předvedení fungování každé podmínky je aktivátor LOOP, proto se chybová zpráva podmínky zobrazuje několikrát.
:::

### ifSneaking - Not

* Popis: Zkontroluje, zda se hráč krčí
* Příklad:

```yaml
playerConditions:
    ifSneaking: false
    ifSneakingMsg: '' #<- Here is where you will add the custom message.
    ifNotSneaking: true
    ifNotSneakingMsg: '' #<- Here is where you will add the custom message.
```

* Příklady situací:
  * Pokud se hráč (ne)krčí, aktivátor se aktivuje.
  * Pokud hráč letí a klesá stisknutím tlačítka pro krčení, aktivátor se aktivuje. u ifSneaking
* Povinné: NE (výchozí: false)

![](https://media.ssomar.com/m/docs-img-giphy-sygm0wxk3y1c0u4u3d.gif)

:::danger
Nezapínej ifNotSneaking, pokud je zapnutá podmínka ifSneaking, protože nedává smysl mít zapnuté obě
:::

### ifSprinting - Not

* Popis: Zkontroluje, zda hráč sprintuje
* Příklad:

```yaml
playerConditions:
    ifSprinting: false
    ifSprintingMsg: '' #<- Here is where you will add the custom message.
    ifNotSprinting: false
    ifNotSprintingMsg: '' #<- Here is where you will add the custom message.
```

* Příklady situací:
  * Pokud hráč (ne)sprintuje, aktivátor se aktivuje.
* Povinné: NE (výchozí: false)

### ifFlying - Not

* Popis: Zkontroluje, zda hráč letí
* Příklad:

```yaml
playerConditions:
    ifFlying: false
    ifFlyingMsg: '' #<- Here is where you will add the custom message.
    ifNotFlying: false
    ifNotFlyingMsg: '' #<- Here is where you will add the custom message.
```

* Příklady situací:
  * Pokud hráč zapne létání dvojitým kliknutím na tlačítko skoku a (ne)letí, aktivátor se aktivuje.
* Povinné: NE (výchozí: false)

![](https://media.ssomar.com/m/docs-img-giphy-gqp59l3zk78sas94uo.gif)

### ifBlocking - Not

* Popis: Zkontroluje, zda hráč drží štít a klikne na něj pravým tlačítkem (blokuje)
* Příklad:

```yaml
playerConditions:
    ifBlockng: false
    ifBlockingMsg: '' #<- Here is where you will add the custom message.
    ifNotBlockng: false
    ifNotBlockingMsg: '' #<- Here is where you will add the custom message.
```

* Příklady situací:
  * Pokud hráč (ne)blokuje štítem, aktivátor se aktivuje
* Povinné: NE (výchozí: false)

![](https://media.ssomar.com/m/docs-img-giphy-xihlvwpznviu4c7786.gif)

### ifGliding - Not

* Popis: Zkontroluje, zda hráč plachtí
* Příklad:

```yaml
playerConditions:
    ifGliding: false
    ifGlidingMsg: '' #<- Here is where you will add the custom message.
    ifNotGliding: false
    ifNotGlidingMsg: '' #<- Here is where you will add the custom message.
```

* Příklady situací:
  * Pokud hráč (ne)plachtí ve vzduchu s elytrami, aktivátor se aktivuje.
* Povinné: NE (výchozí: false)

![](https://media.ssomar.com/m/docs-img-giphy-f3px7d1awbudmrj0va.gif)

### ifSwimming - Not

* Popis: Zkontroluje, zda hráč plave (aktualizace 1.13 Aquatic Update)
* Příklad:

```yaml
playerConditions:
    ifSwimming: false
    ifSwimmingMsg: '' #<- Here is where you will add the custom message.
    ifNotSwimming: false
    ifNotSwimmingMsg: '' #<- Here is where you will add the custom message.
```

* Příklady situací:
  * Pokud hráč skočí do vody a začne plavat v poloze volným stylem, aktivátor se aktivuje.
* Povinné: NE (výchozí: false)

![](https://media.ssomar.com/m/docs-img-giphy-1cfambqwl4j9mmrpbg.gif)

### ifStunned - Not

* Popis: Zkontroluje, zda je hráč omráčený
* Příklad:

```yaml
playerConditions:
    ifStunned: false
    ifStunnedMsg: '' #<- Here is where you will add the custom message.
    ifNotStunned: false
    ifNotStunnedMsg: ''
```

:::info
Hráče můžeš omráčit spuštěním vlastního příkazu hráče **STUN\_ENABLE** 
:::

```
// Example of a stun of 5 seconds
- STUN_ENABLE
- DELAY 5
- STUN_DISABLE
```

* Povinné: NE (výchozí: false)

### ifIsOnFire - Not

* Popis: Zkontroluje, zda hráč hoří
* Příklad:

```yaml
playerConditions:
    ifIsOnFire: false
    ifIsOnFireMsg: '' #<- Here is where you will add the custom message.
    ifIsNotOnFire: false
    ifIsNotOnFireMsg: '' #<- Here is where you will add the custom message.
```

* Příklady situací:
  * Pokud hráč (ne)hoří kvůli pádu do lávy / chůzi po ohni, aktivátor se aktivuje
* Povinné: NE (výchozí: false)

### ifIsInTheAir - Not

* Popis: Zkontroluje, zda je hráč ve vzduchu.
* Příklad:

```yaml
playerConditions:
    ifIsInTheAir: false
    ifIsInTheAirMsg: '' #<- Here is where you will add the custom message.
    ifIsNotInTheAir: false
    ifIsNotInTheAirMsg: '' #<- Here is where you will add the custom message.
```

* Příklady situací:
  * Pokud hráč (nemá) pod nohama bloky, aktivátor se aktivuje.
* Povinné: NE (výchozí: false)

![Zkontroluje se blok pod tvýma nohama. Správně se kontrolují i půlbloky.](https://media.ssomar.com/m/docs-img-giphy-djjtjpzl1pmkbjnqvu.gif)

### ifLineOfSight

* Popis: Zkontroluje, zda má hráč přímou linii pohledu na živou entitu (do vzdálenosti 50 bloků).
* Příklad:

```yaml
playerConditions:
    ifLineOfSight: true
    ifLineOfSightMsg: ''
```

* Příklady situací:
  * Pokud se hráč dívá přímo na moba nebo jiného hráče do vzdálenosti 50 bloků, aktivátor se aktivuje.
  * Hodí se pro vytváření předmětů, které fungují, jen když míříš na entitu.
* Povinné: NE (výchozí: false)

:::info
Tato podmínka vyžaduje verzi serveru **1.14+**.
:::

### ifPlayerMustBeOnHisTown

* **PODPORUJE TYTO PLUGINY:**
  * Towny
* Popis: Zkontroluje, zda je hráč ve svém městě.
* Příklad:

```yaml
playerConditions:
    ifPlayerMustBeOnHisTown: true
    ifPlayerMustBeOnHisTownMsg: '' #<- Here is where you will add the custom message.
```

* Povinné: NE (výchozí: false)

### ifPlayerMustBeOnHisClaim

* **PODPORUJE TYTO PLUGINY:**
  * GriefPrevention
  * Lands
  * GriefDefender
  * Residence
* Popis: Zkontroluje, zda je hráč na claimu, na kterém má oprávnění.
* Příklad:

```yaml
playerConditions:
    ifPlayerMustBeOnHisClaim: true
    ifPlayerMustBeOnHisClaimMsg: '' #<- Here is where you will add the custom message.
```

* Příklady situací:
  * Pokud je hráč na claimu, který vlastní, aktivátor se aktivuje.
  * Pokud je hráč na claimu, který nevlastní, ale má na něm oprávnění, aktivátor se aktivuje.
* Povinné: NE (výchozí: false)

### ifPlayerMustBeOnHisClaimOrWilderness

* **PODPORUJE TYTO PLUGINY:**
  * GriefPrevention (Vrací platnou hodnotu, pokud je hráč ve veřejném claimu GriefPrevention)
  * Lands
  * GriefDefender
  * Residence
* Popis: Zkontroluje, zda je hráč na claimu, na kterém má oprávnění, nebo v divočině.
* Příklad:

```yaml
playerConditions:
    ifPlayerMustBeOnHisClaimOrWilderness: true
    ifPlayerMustBeOnHisClaimOrWildernessMsg: '' #<- Here is where you will add the custom message.
```

* Příklady situací:
  * Pokud je hráč na claimu, který vlastní, aktivátor se aktivuje.
  * Pokud je hráč na claimu, který nevlastní, ale má na něm oprávnění, aktivátor se aktivuje.
  * Pokud je hráč v divočině, aktivátor se aktivuje.
* Povinné: NE (výchozí: false)

### ifPlayerMustBeOnHisIsland

* Popis: Zkontroluje, zda je hráč na svém ostrově.
* **Kompatibilní pluginy:**
  * **IridiumSkyblock**
  * **SuperiorSkyblock2**
  * **BentoBox**
* Příklad:

```yaml
playerConditions:
    ifPlayerMustBeOnHisIsland: true
    ifPlayerMustBeOnHisIslandMsg: '' #<- Here is where you will add the custom message
```

* Příklady situací:
  * Pokud je hráč na svém ostrově, aktivátor se aktivuje.
* Povinné: NE (výchozí: false)

### ifPlayerMustBeOnHisPlot

* **PODPORUJE TYTO PLUGINY:**
  * PlotSquared
* Popis: Zkontroluje, zda je hráč na pozemku, na kterém má oprávnění.
* Příklad:

```yaml
playerConditions:
    ifPlayerMustBeOnHisPlot: true
    ifPlayerMustBeOnHisPlotMsg: '' #<- Here is where you will add the custom message
```

* Povinné: NE (výchozí: false)

### ifCursorDistance

* Popis: Zkontroluje, zda je směr, kterým se hráč dívá, volný, nebo blokovaný
* Příklad:

```yaml
 playerConditions:
  ifCursorDistance: '>5'
  ifCursorDistanceMsg: '' #<- Here is where you will add the custom message.
```

* Příklady situací:
  * V `">5"` se aktivátor aktivuje, dokud je před tebou za 5 bloky vzduch
  * V `"<5"` se aktivátor neaktivuje, pokud jsou 5 bloků před tebou vzduchové bloky
* Povinné: NE

![](https://media.ssomar.com/m/docs-img-giphy-mke7zyoe63jbpg2239.gif)

### ifLightLevel <a href="#iflightlevel" id="iflightlevel"></a>

* Popis: Zkontroluje, zda je hráč na místě se správnou úrovní světla
* Příklad:

```yaml
playerConditions:
  ifLightLevel: ==5
  ifLightLevelMsg: '' #<- Here is where you will add the custom message.
```

* Příklady situací:
  * Pokud je hodnota `<5`, aktivátor se aktivuje, jen pokud je úroveň světla na pozici hráče nižší než 5
  * Pokud je hodnota `<=5`, aktivátor se aktivuje, jen pokud je úroveň světla na pozici hráče 5 a nižší.
  * Pokud je hodnota `==13`, aktivátor se aktivuje, jen pokud je úroveň světla na pozici hráče 13.
  * Pokud je hodnota `>5`, aktivátor se aktivuje, jen pokud je úroveň světla na pozici hráče vyšší než 5.
  * Pokud je hodnota `>=5`, aktivátor se aktivuje, jen pokud je úroveň světla na pozici hráče 5 a vyšší.
* Povinné: NE
* Další informace: Chybovou zprávu můžeš upravit přidáním tohoto do souboru: `ifLightLevelMsg: "&4&lError you need...."` nebo přímo ve hře.

Pokud je hodnota `==13`, aktivátor se aktivuje, jen pokud je úroveň světla na pozici hráče 13. 

![Pokud je hodnota ==13, aktivátor se aktivuje, jen pokud je úroveň světla na pozici hráče 13. 
Zpráva v chatu spouští SENDMESSAGE %player\_light\_level%, aby zobrazila úroveň světla na mé pozici](https://media.ssomar.com/m/docs-img-giphy-krdtyjimugaf88pewk.gif)

### ifPlayerExp

* Popis: Zkontroluje, zda má hráč dané množství zkušenostních bodů.
* Příklad:

```yaml
playerConditions:
    ifPlayerExp: <8
    ifPlayerExpMsg: '' #<- Here is where you will add the custom message.
```

* Příklady situací:
  * Pokud je hodnota `<120`, aktivátor se aktivuje, jen pokud je počet zkušenostních bodů hráče nižší než 120
  * Pokud je hodnota `<=96`, aktivátor se aktivuje, jen pokud je počet zkušenostních bodů hráče 96 a nižší.
  * Pokud je hodnota `==13`, aktivátor se aktivuje, jen pokud je počet zkušenostních bodů hráče 13.
  * Pokud je hodnota `>696`, aktivátor se aktivuje, jen pokud je počet zkušenostních bodů hráče vyšší než 696.
  * Pokud je hodnota `>=45`, aktivátor se aktivuje, jen pokud je počet zkušenostních bodů hráče 45 a vyšší.
* Povinné: NE

### ifPlayerLevel

* Popis: Zkontroluje, zda má hráč dané množství úrovní zkušeností.
* Příklad:

```yaml
playerConditions:
    ifPlayerLevel: <76
    ifPlayerLevelMsg: '' #<- Here is where you will add the custom message.
```

* Příklady situací:
  * Pokud je hodnota `<700`, aktivátor se aktivuje, jen pokud je počet zkušenostních bodů hráče nižší než 700
  * Pokud je hodnota `<=1296`, aktivátor se aktivuje, jen pokud je počet zkušenostních bodů hráče 1296 a nižší.
  * Pokud je hodnota `==153`, aktivátor se aktivuje, jen pokud je počet zkušenostních bodů hráče 5.
  * Pokud je hodnota `>420`, aktivátor se aktivuje, jen pokud je počet zkušenostních bodů hráče vyšší než 420.
  * Pokud je hodnota `>=99`, aktivátor se aktivuje, jen pokud je počet zkušenostních bodů hráče 99 a vyšší.
* Povinné: NE

### ifPlayerFoodLevel

* Popis: Zkontroluje, zda má hráč dané množství jídla
* Příklad:

```yaml
playerConditions:
    ifPlayerFoodLevel: '>=12'
    ifPlayerFoodLevelMsg: '' #<- Here is where you will add the custom message.
```

* Příklady situací:
  * Pokud je hodnota `<10`, aktivátor se aktivuje, jen pokud je jídlo hráče nižší než 10
  * Pokud je hodnota `<=10`, aktivátor se aktivuje, jen pokud je jídlo hráče 10 a nižší.
  * Pokud je hodnota `==10`, aktivátor se aktivuje, jen pokud je jídlo hráče 10.
  * Pokud je hodnota `>10`, aktivátor se aktivuje, jen pokud je jídlo hráče vyšší než 10.
  * Pokud je hodnota `>=10`, aktivátor se aktivuje, jen pokud je jídlo hráče 10 a vyšší.
* Povinné: NE

### ifPlayerHealth

* Popis: Zkontroluje, zda má hráč dané množství zdraví
* Příklad:

```yaml
playerConditions:
    ifPlayerHealth: ==20
    ifPlayerHealthMsg: '' #<- Here is where you will add the custom message.
```

* Příklady situací:
  * Pokud je hodnota `<10`, aktivátor se aktivuje, jen pokud je zdraví hráče nižší než 10
  * Pokud je hodnota `<=10`, aktivátor se aktivuje, jen pokud je zdraví hráče 10 a nižší.
  * Pokud je hodnota `==10`, aktivátor se aktivuje, jen pokud je zdraví hráče 20.
  * Pokud je hodnota `>10`, aktivátor se aktivuje, jen pokud je zdraví hráče vyšší než 10.
  * Pokud je hodnota `>=10`, aktivátor se aktivuje, jen pokud je zdraví hráče 10 a vyšší.
* Povinné: NE

![Ukázka podmínky zdraví](https://media.ssomar.com/m/docs-img-giphy-lmfxm0llvaeufjsj80.gif)

_Pokud je hodnota `<=10`, aktivátor se aktivuje, jen pokud je zdraví hráče 10 a nižší._

### ifPlayerSpeed

* Popis: Zkontroluje velikost rychlosti hráče (rychlost pohybu).
* Příklad:

```yaml
playerConditions:
    ifPlayerSpeed: '>=0.1'
    ifPlayerSpeedMsg: ''
```

* Příklady situací:
  * Pokud je hodnota `>=0.1`, aktivátor se aktivuje, jen pokud se hráč pohybuje.
  * Pokud je hodnota `>=0.3`, aktivátor se aktivuje, jen pokud hráč sprintuje nebo se pohybuje rychle.
  * Pokud je hodnota `==0`, aktivátor se aktivuje, jen pokud hráč stojí na místě.
* Povinné: NE

### ifPosX

* Popis: Zkontroluje, zda je hráč na dané úrovni X.
* Příklad:

```yaml
playerConditions:
    ifPosX: <76
    ifPosXMsg: '' #<- Here is where you will add the custom message.
```

* Příklady situací:
  * Pokud je hodnota `<700`, aktivátor se aktivuje, jen pokud je hodnota pozice X hráče nižší než 700
  * Pokud je hodnota `<=1296`, aktivátor se aktivuje, jen pokud je hodnota pozice X hráče 1296 a nižší.
  * Pokud je hodnota `==153`, aktivátor se aktivuje, jen pokud je hodnota pozice X hráče 5.
  * Pokud je hodnota `>420`, aktivátor se aktivuje, jen pokud je hodnota pozice X hráče vyšší než 420.
  * Pokud je hodnota `>=99`, aktivátor se aktivuje, jen pokud je hodnota pozice X hráče 99 a vyšší.
* Povinné: NE

### ifPosY

* Popis: Zkontroluje, zda je hráč na dané úrovni Y.
* Příklad:

```yaml
playerConditions:
    ifPosY: <76
    ifPosYMsg: '' #<- Here is where you will add the custom message.
```

* Příklady situací:
  * Pokud je hodnota `<700`, aktivátor se aktivuje, jen pokud je hodnota pozice Y hráče nižší než 700
  * Pokud je hodnota `<=1296`, aktivátor se aktivuje, jen pokud je hodnota pozice Y hráče 1296 a nižší.
  * Pokud je hodnota `==153`, aktivátor se aktivuje, jen pokud je hodnota pozice Y hráče 5.
  * Pokud je hodnota `>420`, aktivátor se aktivuje, jen pokud je hodnota pozice Y hráče vyšší než 420.
  * Pokud je hodnota `>=99`, aktivátor se aktivuje, jen pokud je hodnota pozice Y hráče 99 a vyšší.
* Povinné: NE

### ifPosZ

* Popis: Zkontroluje, zda je hráč na dané úrovni Z.
* Příklad:

```yaml
playerConditions:
    ifPosZ: <76
    ifPosZMsg: '' #<- Here is where you will add the custom message.
```

* Příklady situací:
  * Pokud je hodnota `<700`, aktivátor se aktivuje, jen pokud je hodnota pozice Z hráče nižší než 700
  * Pokud je hodnota `<=1296`, aktivátor se aktivuje, jen pokud je hodnota pozice Z hráče 1296 a nižší.
  * Pokud je hodnota `==153`, aktivátor se aktivuje, jen pokud je hodnota pozice Z hráče 5.
  * Pokud je hodnota `>420`, aktivátor se aktivuje, jen pokud je hodnota pozice Z hráče vyšší než 420.
  * Pokud je hodnota `>=99`, aktivátor se aktivuje, jen pokud je hodnota pozice Z hráče 99 a vyšší.
* Povinné: NE

### ifNearbyEntityCount

* Popis: Zkontroluje počet entit v okruhu 10 bloků kolem hráče.
* Příklad:

```yaml
playerConditions:
    ifNearbyEntityCount: '>=3'
    ifNearbyEntityCountMsg: ''
```

* Příklady situací:
  * Pokud je hodnota `>=3`, aktivátor se aktivuje, jen pokud jsou poblíž hráče alespoň 3 entity.
  * Pokud je hodnota `==0`, aktivátor se aktivuje, jen pokud je hráč sám a poblíž nejsou žádné entity.
  * Počítají se všechny typy entit (moby, hráči, odhozené předměty atd.).
* Povinné: NE

### ifNearbyPlayerCount

* Popis: Zkontroluje počet hráčů v okruhu 10 bloků kolem hráče.
* Příklad:

```yaml
playerConditions:
    ifNearbyPlayerCount: '>=1'
    ifNearbyPlayerCountMsg: ''
```

* Příklady situací:
  * Pokud je hodnota `>=1`, aktivátor se aktivuje, jen pokud je poblíž alespoň 1 další hráč.
  * Pokud je hodnota `==0`, aktivátor se aktivuje, jen pokud nejsou do 10 bloků žádní další hráči.
  * Na rozdíl od ifNearbyEntityCount se počítají jen hráči, ne moby ani jiné entity.
* Povinné: NE

### ifHasPermission - Not

* Popis: Zkontroluje, zda hráč (ne)má dané oprávnění.
* Příklad:

```yaml
playerConditions:   
    ifHasPermission:
    - test.ei
    ifHasPermissionMsg: '' #<- Here is where you will add the custom message.
    ifNotHasPermission:
    - test.ei
    ifNotHasPermissionMsg: '' #<- Here is where you will add the custom message.
```

* Příklady situací:
  * Pokud hráč má oprávnění `custom.jump.yes`, aktivátor se aktivuje. Pokud toto oprávnění nemá, neaktivuje se.
  * **Skutečná podmínka se v tomto gifu nepoužívá, aby bylo správně vidět chování podmínky. Když tuto podmínku skutečně použiješ, zobrazí se specifická chyba**
* Povinné: NE

:::warning
**Při testování je lepší nebýt OP, protože pokud jsi OP, máš všechna oprávnění**
:::

![](https://media.ssomar.com/m/docs-img-giphy-iti1b991tskaavjoy7.gif)

### ifHasTag - Not

* Popis: Zkontroluje, zda má hráč vybraný tag.
* Příklad:

```yaml
    playerConditions:
      ifHasTag:
      - thisisthenameofmytag
      ifHasTagMsg: ''
      ifNotHasTag:
      - thisisthenameofmytag
      ifNotHasTagMsg: ''
```

### ifTargetBlock - Not

* Popis: Zkontroluje, zda hráč (ne)míří na daný blok.
* Příklad:

```yaml
playerConditions:
    ifTargetBlock:
    - SAND
    ifTargetBlockMsg: '' #<- Here is where you will add the custom message.
    ifNotTargetBlock:
    - DIRT
    ifNotTargetBlockMsg: '' #<- Here is where you will add the custom message.
```

* Příklady situací:
  * Pokud hráč míří kurzorem na písek, aktivátor se aktivuje.
* Povinné: NE

![](https://media.ssomar.com/m/docs-img-giphy-hgontsuwxflzmtgxny.gif)

### ifIsInTheBlock - Not

* Popis: Zkontroluje, zda je hráč (ne)v bloku.
* Příklad:

```yaml
playerConditions:
    ifIsInTheBlock:
     material0:
       material: COBWEB
    ifIsInTheBlockMsg: '' #<- Here is where you will add the custom message.
    ifIsNotInTheBlock:
     material0:
       material: WATER
       tags: '{level:0}'
    ifIsNotInTheBlockMsg: '' #<- Here is where you will add the custom message.
```

* Příklady situací:
  * Pokud je hráč v COBWEB (hlavou nebo nohama), aktivátor se aktivuje.
  * Dokud hráč není o více než 1 blok výše než blok, ve kterém se nachází, aktivátor se aktivuje
* Povinné: NE (výchozí: false)

Specifikace tagů najdeš v tomto seznamu:

[https://minecraft.fandom.com/wiki/Block_states](https://minecraft.fandom.com/wiki/Block_states)

### ifIsOnTheBlock - Not

* Popis: Zkontroluje, zda hráč (ne)stojí na bloku.
* Příklad:

```yaml
playerConditions:
    ifIsOnTheBlock:
        blocks:
        - EXECUTABLEBLOCKS:FREE_HUT
        - DIAMOND_BLOCK
```

* Příklady situací:
  * Pokud má hráč pod nohama kámen, aktivátor se aktivuje.
  * Dokud hráč není o více než 1 blok výše než blok, na kterém stojí, aktivátor se aktivuje
* Povinné: NE (výchozí: false)

![](https://media.ssomar.com/m/docs-img-giphy-774fpgzucmhox69sww.gif)

<details>

<summary>Můžeš přidat skupinu bloků, tyto skupiny jsou:</summary>

```
    ALL_CHESTS,
    ALL_FURNACES,
    ALL_PLANKS,
    ALL_LOGS,
    ALL_WOODS,
    ALL_ORES,
    ALL_WOOLS,
    ALL_SLABS,
    ALL_STAIRS,
    ALL_FENCES,
    ALL_SAPLINGS,
    ALL_CROPS,
    ALL_DOORS,
    ALL_TRAPDOORS,
    ALL_BEDS,
    ALL_TERRACOTTA,
    ALL_NORMAL_TERRACOTTA,
    ALL_GLAZED_TERRACOTTA,
    ALL_CONCRETE,
    ALL_GLASS,
    ALL_STAINED_GLASS,
    ALL_SHULKER_BOXES;
```

</details>

Specifikace tagů najdeš v tomto seznamu:

[https://minecraft.fandom.com/wiki/Block_states](https://minecraft.fandom.com/wiki/Block_states)

:::info
Podporuje bloky IA a EB
:::

### ifPlayerMounts - Not

* Popis: Zkontroluje, zda hráč (ne)jede na „vybraných entitách“
* Příklad:

```yaml
playerConditions:
    ifPlayerMounts:
    - COW
    - SILVERFISH
    - FOX
    ifPlayerMountsMsg: '&4&l&o[ExecutableItems] &cYou must mount on a specific entity to active the activator: &6%activator% &cof this item!'
    
    ifPlayerNotMounts:
    - PIG
    ifPlayerNotMountsMsg: '&4&l&o[ExecutableItems] &cdont mount pigs'
```

### ifInBiome - Not

* Popis: Zkontroluje, zda je hráč (ne)v daném biomu.
* Příklad:

```yaml
playerConditions:
    ifInBiome:
    - TAIGA
    - EXTREME_HILLS
    ifInBiomeMsg: '' #<- Here is where you will add the custom message.
    
    ifNotInBiome:
    - EXTREME_HILLS
    ifNotInBiomeMsg: '' #<- Here is where you will add the custom message.
```

*   Příklady situací:

    * Pokud je hráč v biomu Birch Forest a biom Birch Forest je uveden v seznamu světů v podmínce `ifInBiome:`, aktivátor se aktivuje.

[Biome](https://hub.spigotmc.org/javadocs/spigot/org/bukkit/block/Biome.html)

* Povinné: NE

![](https://media.ssomar.com/m/docs-img-giphy-heszwx2lktnut8abdx.gif)

### ifInRegion - Not

* Popis: Zkontroluje, zda je hráč (ne)v dané oblasti (oblast WorldGuard).
* Příklad:

```yaml
playerConditions:
    ifInRegion:
    - area1
    ifInRegionMsg: '' #<- Here is where you will add the custom message.
    
    ifNotInRegion:
    - mySpawnRegion
    ifNotInRegionMsg: '' #<- Here is where you will add the custom message.
```

* Příklady situací:
  * Pokud je hráč v oblasti „area1“ a oblast „area1“ je uvedena v seznamu světů v podmínce `ifInRegion:`, aktivátor se aktivuje.
* Povinné: NE

![](https://media.ssomar.com/m/docs-img-giphy-rn75fb0fgshrjizbce.gif)

### ifInWorld - Not

* Popis: Zkontroluje, zda je hráč (ne)v daném světě.
* Příklad:

```yaml
playerConditions:
    ifInWorld:
    - world_nether
    ifInWorldMsg: '' #<- Here is where you will add the custom message.
    
    ifNotInWorld:
    - world_the_end
    ifNotInWorldMsg: '' #<- Here is where you will add the custom message.
```

* Příklady situací:
  * Pokud je hráč v netheru a nether je uveden v seznamu světů v podmínce `ifInWorld:`, aktivátor se aktivuje.
* Povinné: NE

![](https://media.ssomar.com/m/docs-img-giphy-zghtf0hlk1npsywmnz.gif)

### ifPlayerHasEffect

* Popis: Zkontroluje, zda má hráč efekt(y).
* Příklad:

```yaml
playerConditions:
    ifPlayerHasEffect:
    - "SPEED:0"        <- (Format: "EFFECT:MINIMAL_REQUIRED_AMPLIFIER") 
    ifPlayerHasEffectMsg: '' #<- Here is where you will add the custom message.
```

* Příklady situací:
  * Pokud má hráč rychlost (speed) s **amplifikátorem alespoň 0**, aktivátor se aktivuje
* Seznam všech efektů: [PotionEffectType](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/potion/PotionEffectType.html)
* Povinné: NE


### ifPlayerNotHasEffect

* Popis: Zkontroluje, zda hráč nemá efekt(y).
* Příklad:

```yaml
playerConditions:
    ifPlayerNotHasEffect:
    - SPEED:2 # if the player has speed 1 = okay, but if has speed 2 or above, invalid
    ifPlayerNotHasEffectMsg: '&4&l&o[ExecutableItems] &cYou have an effect that you shouldn''t have to active the activator: &6%activator% &cof this item!'
    ifPlayerNotHasEffectCE: false
```

### ifCanBreakTargetedBlock

* Popis: Zkontroluje, zda hráč může zničit cílený blok. Pokud má aktivátor blok (zničení bloku, položení bloku, kliknutí na blok…), zkontroluje se tento blok, jinak blok, na který se hráč dívá (maximálně 5 bloků).
* Příklad:

```yaml
playerConditions:
    ifCanBreakTargetedBlock: true
```

:::info
Podporuje GriefPrevention, IridiumSkyblock, SuperiorSkyblock, BentoBox, Lands, Worldguard, Towny, ProtectionStones; Residence
:::

### ifPlayerHasEffectEquals

* Popis: Zkontroluje, zda má hráč efekt(y). **MUSÍ MÍT PŘESNÝ AMPLIFIKÁTOR**
* Příklad:

```yaml
playerConditions:
    ifPlayerHasEffectEquals:
    - "SPEED:1"        #<- (Format: "EFFECT:REQUIRED_AMPLIFIER") 
    ifPlayerHasEffectEqualsMsg: '' #<- Here is where you will add the custom message.
```

* Příklady situací:
  * Pokud má hráč rychlost (speed) s **amplifikátorem 1**, aktivátor se aktivuje
* Seznam všech efektů: [PotionEffectType](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/potion/PotionEffectType.html)
* Povinné: NE


### ifPlayerHasExecutableItems - Not

* Popis: Zkontroluje, zda hráč (ne)má dané ExecutableItems.
* Příklad:

```yaml
playerConditions:
      ifHasExecutableItems:
        condition1:
          multi-choices:
            '1':
              executableItem: test1
              amount: 1
              detailedSlots:
              - 38
            '2':
              executableItem: test2
              amount: 1
              detailedSlots:
              - 38
            '3':
              executableItem: test3
              amount: 1
              detailedSlots:
              - 38
        condition2:
          executableItem: ddx
          amount: 1
          detailedSlots:
          - 40
      ifHasExecutableItemsMsg: war
      ifHasNotExecutableItems:
        hasExecutableItem0:
          executableItem: Leto2025_Srdcova10
          amount: 1
          detailedSlots: []
      ifHasNotExecutableItemsMsg: famine
```

* Výše uvedený příklad funguje takto. 
  * Musíš mít na slotu 38 předmět ei s ID „test1“, „test2“ nebo „test3“, aby se aktivátor spustil
  * Musíš mít na slotu 40 předmět ei s ID „ddx“
* Povinné: NE

![](https://media.ssomar.com/m/docs-img-imgur-kaww8n0.png)

:::info
Správně zkopíruj index z příkladu. Někteří lidé kontaktovali podporu a všichni z nich nezkopírovali formát správně.
:::

### ifPlayerHasItem - Not

* Popis: Zkontroluje, zda hráč (ne)má konkrétní předměty
* Příklad:

```yaml
playerConditions:
    ifHasItems:
        condition1:
          multi-choices:
            '1':
              material: DIAMOND_HELMET
              amount: 1
              detailedSlots:
              - 39
            '2':
              material: IRON_HELMET
              amount: 1
              detailedSlots:
              - 39
        condition2:
          material: DIAMOND_CHESTPLATE
          amount: 1
          detailedSlots:
          - 38
    ifHasItemMsg: '' #<- Here is where you will add the custom message.
    
    ifHasNotItems:
        hasItem0:
          material: STONE
          amount: 32
          detailedSlots:
          - -1 #<- -1 means main hand
    ifHasNotItemMsg: '&cYou should not have more than 32 stones in your main hand !'
```

* Příklady situací:
  * Pokud je diamantová helma na slotu 39, aktivátor se aktivuje
* Povinné: NE
