---
description: >-
  Warunki gracza i celu w ExecutableItems: sprawdzaj, czy gracz się skrada,
  leci, ma uprawnienie, efekt lub znajduje się w danym regionie.
source_hash: 5b9669d43610ab52
translated_at: '2026-12-08T14:05:37.636Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
# Warunki gracza i celu

## Ustawienia warunków
Wszystkie warunki mają ten sam format, masz:
* `{theCondition}`
* `{theCondition}Msg`: Wiadomość wysyłana, jeśli warunek jest nieprawidłowy (bez niej wysyłany jest domyślny komunikat błędu, z wyjątkiem aktywatora LOOP w ExecutableItems)
* `{theCondition}Cancel`: Czy zdarzenie ma zostać anulowane, jeśli warunek jest nieprawidłowy
* `{theCondition}Cmds`: Komenda(y) uruchamiane, jeśli warunek jest nieprawidłowy
* Przykład:

```yaml
playerConditions:
    ifSneaking: true
    ifSneakingMsg: "&cMy custom error message here"
    ifSneakingCancel: true
    ifSneakingCmds:
    - kill %player%
```

:::info
W przypadku warunków liczbowych możesz przypisać 2 warunki jednocześnie.
Przykład: 
„Chcę utworzyć warunek, który aktywuje się tylko wtedy, gdy wartość jest większa niż 50, ale mniejsza niż 250”
`{theCondition}: 50 < CONDITION < 250`
:::

:::info
Chcesz dodać warunki gracza?

W takim razie w sekcji aktywatora dodaj playerConditions.

A oczywiście dla warunków celu jest to targetConditions.
:::

:::info
**INFO GIFS:** Aktywatorem użytym na GIF-ach do pokazania działania każdego warunku jest aktywator LOOP, dlatego komunikat błędu warunku pojawia się wielokrotnie.
:::

### ifSneaking - Not

* Opis: Sprawdza, czy gracz się skrada
* Przykład:

```yaml
playerConditions:
    ifSneaking: false
    ifSneakingMsg: '' #<- Here is where you will add the custom message.
    ifNotSneaking: true
    ifNotSneakingMsg: '' #<- Here is where you will add the custom message.
```

* Przykładowe sytuacje:
  * Jeśli gracz (nie) się skrada, aktywator się aktywuje.
  * Jeśli gracz leci i opada, naciskając przycisk skradania, aktywator się aktywuje. Dotyczy ifSneaking
* Wymagane: NIE (domyślnie: false)

![](https://media.ssomar.com/m/docs-img-giphy-sygm0wxk3y1c0u4u3d.gif)

:::danger
Nie włączaj ifNotSneaking, jeśli warunek ifSneaking jest włączony, ponieważ posiadanie obu naraz nie ma sensu
:::

### ifSprinting - Not

* Opis: Sprawdza, czy gracz sprintuje
* Przykład:

```yaml
playerConditions:
    ifSprinting: false
    ifSprintingMsg: '' #<- Here is where you will add the custom message.
    ifNotSprinting: false
    ifNotSprintingMsg: '' #<- Here is where you will add the custom message.
```

* Przykładowe sytuacje:
  * Jeśli gracz (nie) sprintuje, aktywator się aktywuje.
* Wymagane: NIE (domyślnie: false)

### ifFlying - Not

* Opis: Sprawdza, czy gracz leci
* Przykład:

```yaml
playerConditions:
    ifFlying: false
    ifFlyingMsg: '' #<- Here is where you will add the custom message.
    ifNotFlying: false
    ifNotFlyingMsg: '' #<- Here is where you will add the custom message.
```

* Przykładowe sytuacje:
  * Jeśli gracz włączy lot, dwukrotnie klikając przycisk skoku, i (nie) leci, aktywator się aktywuje.
* Wymagane: NIE (domyślnie: false)

![](https://media.ssomar.com/m/docs-img-giphy-gqp59l3zk78sas94uo.gif)

### ifBlocking - Not

* Opis: Sprawdza, czy gracz trzyma tarczę i klika nią prawym przyciskiem myszy (blokuje)
* Przykład:

```yaml
playerConditions:
    ifBlockng: false
    ifBlockingMsg: '' #<- Here is where you will add the custom message.
    ifNotBlockng: false
    ifNotBlockingMsg: '' #<- Here is where you will add the custom message.
```

* Przykładowe sytuacje:
  * Jeśli gracz (nie) blokuje tarczą, aktywator się aktywuje
* Wymagane: NIE (domyślnie: false)

![](https://media.ssomar.com/m/docs-img-giphy-xihlvwpznviu4c7786.gif)

### ifGliding - Not

* Opis: Sprawdza, czy gracz szybuje
* Przykład:

```yaml
playerConditions:
    ifGliding: false
    ifGlidingMsg: '' #<- Here is where you will add the custom message.
    ifNotGliding: false
    ifNotGlidingMsg: '' #<- Here is where you will add the custom message.
```

* Przykładowe sytuacje:
  * Jeśli gracz (nie) szybuje w powietrzu za pomocą elytr, aktywator się aktywuje.
* Wymagane: NIE (domyślnie: false)

![](https://media.ssomar.com/m/docs-img-giphy-f3px7d1awbudmrj0va.gif)

### ifSwimming - Not

* Opis: Sprawdza, czy gracz pływa (aktualizacja 1.13 Aquatic Update)
* Przykład:

```yaml
playerConditions:
    ifSwimming: false
    ifSwimmingMsg: '' #<- Here is where you will add the custom message.
    ifNotSwimming: false
    ifNotSwimmingMsg: '' #<- Here is where you will add the custom message.
```

* Przykładowe sytuacje:
  * Jeśli gracz wskoczy do wody i zacznie pływać stylem dowolnym, aktywator się aktywuje.
* Wymagane: NIE (domyślnie: false)

![](https://media.ssomar.com/m/docs-img-giphy-1cfambqwl4j9mmrpbg.gif)

### ifStunned - Not

* Opis: Sprawdza, czy gracz jest ogłuszony
* Przykład:

```yaml
playerConditions:
    ifStunned: false
    ifStunnedMsg: '' #<- Here is where you will add the custom message.
    ifNotStunned: false
    ifNotStunnedMsg: ''
```

:::info
Możesz ogłuszyć gracza, uruchamiając niestandardową komendę gracza **STUN\_ENABLE** 
:::

```
// Example of a stun of 5 seconds
- STUN_ENABLE
- DELAY 5
- STUN_DISABLE
```

* Wymagane: NIE (domyślnie: false)

### ifIsOnFire - Not

* Opis: Sprawdza, czy gracz płonie
* Przykład:

```yaml
playerConditions:
    ifIsOnFire: false
    ifIsOnFireMsg: '' #<- Here is where you will add the custom message.
    ifIsNotOnFire: false
    ifIsNotOnFireMsg: '' #<- Here is where you will add the custom message.
```

* Przykładowe sytuacje:
  * Jeśli gracz (nie) płonie po wpadnięciu do lawy lub chodzeniu po ogniu, aktywator się aktywuje
* Wymagane: NIE (domyślnie: false)

### ifIsInTheAir - Not

* Opis: Sprawdza, czy gracz jest w powietrzu.
* Przykład:

```yaml
playerConditions:
    ifIsInTheAir: false
    ifIsInTheAirMsg: '' #<- Here is where you will add the custom message.
    ifIsNotInTheAir: false
    ifIsNotInTheAirMsg: '' #<- Here is where you will add the custom message.
```

* Przykładowe sytuacje:
  * Jeśli gracz (nie) ma bloków pod stopami, aktywator się aktywuje.
* Wymagane: NIE (domyślnie: false)

![Sprawdzany jest blok pod twoimi stopami. Poprawnie sprawdzane są także płyty.](https://media.ssomar.com/m/docs-img-giphy-djjtjpzl1pmkbjnqvu.gif)

### ifLineOfSight

* Opis: Sprawdza, czy gracz ma linię widzenia do żywej istoty (w promieniu 50 bloków).
* Przykład:

```yaml
playerConditions:
    ifLineOfSight: true
    ifLineOfSightMsg: ''
```

* Przykładowe sytuacje:
  * Jeśli gracz patrzy bezpośrednio na moba lub innego gracza w promieniu 50 bloków, aktywator się aktywuje.
  * Przydatne do tworzenia przedmiotów, które działają tylko podczas celowania w istotę.
* Wymagane: NIE (domyślnie: false)

:::info
Ten warunek wymaga wersji serwera **1.14+**.
:::

### ifPlayerMustBeOnHisTown

* **OBSŁUGUJE NASTĘPUJĄCE PLUGINY:**
  * Towny
* Opis: Sprawdza, czy gracz znajduje się w swoim mieście.
* Przykład:

```yaml
playerConditions:
    ifPlayerMustBeOnHisTown: true
    ifPlayerMustBeOnHisTownMsg: '' #<- Here is where you will add the custom message.
```

* Wymagane: NIE (domyślnie: false)

### ifPlayerMustBeOnHisClaim

* **OBSŁUGUJE NASTĘPUJĄCE PLUGINY:**
  * GriefPrevention
  * Lands
  * GriefDefender
  * Residence
* Opis: Sprawdza, czy gracz znajduje się na terenie (claimie), do którego ma uprawnienia.
* Przykład:

```yaml
playerConditions:
    ifPlayerMustBeOnHisClaim: true
    ifPlayerMustBeOnHisClaimMsg: '' #<- Here is where you will add the custom message.
```

* Przykładowe sytuacje:
  * Jeśli gracz znajduje się na claimie, którego jest właścicielem, aktywator się aktywuje.
  * Jeśli gracz znajduje się na claimie, którego nie jest właścicielem, ale ma do niego uprawnienia, aktywator się aktywuje.
* Wymagane: NIE (domyślnie: false)

### ifPlayerMustBeOnHisClaimOrWilderness

* **OBSŁUGUJE NASTĘPUJĄCE PLUGINY:**
  * GriefPrevention (zwraca poprawny wynik, jeśli gracz jest na publicznym claimie GriefPrevention)
  * Lands
  * GriefDefender
  * Residence
* Opis: Sprawdza, czy gracz znajduje się na claimie, do którego ma uprawnienia, lub na dziczy.
* Przykład:

```yaml
playerConditions:
    ifPlayerMustBeOnHisClaimOrWilderness: true
    ifPlayerMustBeOnHisClaimOrWildernessMsg: '' #<- Here is where you will add the custom message.
```

* Przykładowe sytuacje:
  * Jeśli gracz znajduje się na claimie, którego jest właścicielem, aktywator się aktywuje.
  * Jeśli gracz znajduje się na claimie, którego nie jest właścicielem, ale ma do niego uprawnienia, aktywator się aktywuje.
  * Jeśli gracz znajduje się na dziczy, aktywator się aktywuje.
* Wymagane: NIE (domyślnie: false)

### ifPlayerMustBeOnHisIsland

* Opis: Sprawdza, czy gracz znajduje się na swojej wyspie.
* **Kompatybilne pluginy:**
  * **IridiumSkyblock**
  * **SuperiorSkyblock2**
  * **BentoBox**
* Przykład:

```yaml
playerConditions:
    ifPlayerMustBeOnHisIsland: true
    ifPlayerMustBeOnHisIslandMsg: '' #<- Here is where you will add the custom message
```

* Przykładowe sytuacje:
  * Jeśli gracz znajduje się na swojej wyspie, aktywator się aktywuje.
* Wymagane: NIE (domyślnie: false)

### ifPlayerMustBeOnHisPlot

* **OBSŁUGUJE NASTĘPUJĄCE PLUGINY:**
  * PlotSquared
* Opis: Sprawdza, czy gracz znajduje się na działce, do której ma uprawnienia.
* Przykład:

```yaml
playerConditions:
    ifPlayerMustBeOnHisPlot: true
    ifPlayerMustBeOnHisPlotMsg: '' #<- Here is where you will add the custom message
```

* Wymagane: NIE (domyślnie: false)

### ifCursorDistance

* Opis: Sprawdza, czy kierunek, w którym patrzy gracz, jest wolny, czy zablokowany
* Przykład:

```yaml
 playerConditions:
  ifCursorDistance: '>5'
  ifCursorDistanceMsg: '' #<- Here is where you will add the custom message.
```

* Przykładowe sytuacje:
  * W `">5"`, dopóki przed tobą za 5 bloków znajduje się powietrze, aktywator się aktywuje
  * W `"<5"`, jeśli 5 bloków przed tobą znajdują się bloki powietrza, aktywator się nie aktywuje
* Wymagane: NIE

![](https://media.ssomar.com/m/docs-img-giphy-mke7zyoe63jbpg2239.gif)

### ifLightLevel <a href="#iflightlevel" id="iflightlevel"></a>

* Opis: Sprawdza, czy gracz znajduje się w miejscu z odpowiednim poziomem światła
* Przykład:

```yaml
playerConditions:
  ifLightLevel: ==5
  ifLightLevelMsg: '' #<- Here is where you will add the custom message.
```

* Przykładowe sytuacje:
  * Jeśli wartość to `<5`, aktywator aktywuje się tylko wtedy, gdy poziom światła w lokalizacji gracza jest niższy niż 5
  * Jeśli wartość to `<=5`, aktywator aktywuje się tylko wtedy, gdy poziom światła w lokalizacji gracza wynosi 5 lub mniej.
  * Jeśli wartość to `==13`, aktywator aktywuje się tylko wtedy, gdy poziom światła w lokalizacji gracza wynosi 13.
  * Jeśli wartość to `>5`, aktywator aktywuje się tylko wtedy, gdy poziom światła w lokalizacji gracza jest wyższy niż 5.
  * Jeśli wartość to `>=5`, aktywator aktywuje się tylko wtedy, gdy poziom światła w lokalizacji gracza wynosi 5 lub więcej.
* Wymagane: NIE
* Więcej informacji: Możesz edytować komunikat błędu, dodając to w pliku: `ifLightLevelMsg: "&4&lError you need...."` lub w grze.

​Jeśli wartość to `==13`, aktywator aktywuje się tylko wtedy, gdy poziom światła w lokalizacji gracza wynosi 13. 

![Jeśli wartość to ==13, aktywator aktywuje się tylko wtedy, gdy poziom światła w lokalizacji gracza wynosi 13. 
Wiadomość na czacie uruchamia SENDMESSAGE %player\_light\_level%, aby wskazać poziom światła w mojej lokalizacji](https://media.ssomar.com/m/docs-img-giphy-krdtyjimugaf88pewk.gif)

### ifPlayerExp

* Opis: Sprawdza, czy gracz ma podaną liczbę punktów doświadczenia.
* Przykład:

```yaml
playerConditions:
    ifPlayerExp: <8
    ifPlayerExpMsg: '' #<- Here is where you will add the custom message.
```

* Przykładowe sytuacje:
  * Jeśli wartość to `<120`, aktywator aktywuje się tylko wtedy, gdy liczba punktów doświadczenia gracza jest niższa niż 120
  * Jeśli wartość to `<=96`, aktywator aktywuje się tylko wtedy, gdy liczba punktów doświadczenia gracza wynosi 96 lub mniej.
  * Jeśli wartość to `==13`, aktywator aktywuje się tylko wtedy, gdy liczba punktów doświadczenia gracza wynosi 13.
  * Jeśli wartość to `>696`, aktywator aktywuje się tylko wtedy, gdy liczba punktów doświadczenia gracza jest wyższa niż 696.
  * Jeśli wartość to `>=45`, aktywator aktywuje się tylko wtedy, gdy liczba punktów doświadczenia gracza wynosi 45 lub więcej.
* Wymagane: NIE

### ifPlayerLevel

* Opis: Sprawdza, czy gracz ma podaną liczbę poziomów doświadczenia.
* Przykład:

```yaml
playerConditions:
    ifPlayerLevel: <76
    ifPlayerLevelMsg: '' #<- Here is where you will add the custom message.
```

* Przykładowe sytuacje:
  * Jeśli wartość to `<700`, aktywator aktywuje się tylko wtedy, gdy liczba punktów doświadczenia gracza jest niższa niż 700
  * Jeśli wartość to `<=1296`, aktywator aktywuje się tylko wtedy, gdy liczba punktów doświadczenia gracza wynosi 1296 lub mniej.
  * Jeśli wartość to `==153`, aktywator aktywuje się tylko wtedy, gdy liczba punktów doświadczenia gracza wynosi 5.
  * Jeśli wartość to `>420`, aktywator aktywuje się tylko wtedy, gdy liczba punktów doświadczenia gracza jest wyższa niż 420.
  * Jeśli wartość to `>=99`, aktywator aktywuje się tylko wtedy, gdy liczba punktów doświadczenia gracza wynosi 99 lub więcej.
* Wymagane: NIE

### ifPlayerFoodLevel

* Opis: Sprawdza, czy gracz ma podaną ilość jedzenia
* Przykład:

```yaml
playerConditions:
    ifPlayerFoodLevel: '>=12'
    ifPlayerFoodLevelMsg: '' #<- Here is where you will add the custom message.
```

* Przykładowe sytuacje:
  * Jeśli wartość to `<10`, aktywator aktywuje się tylko wtedy, gdy poziom jedzenia gracza jest niższy niż 10
  * Jeśli wartość to `<=10`, aktywator aktywuje się tylko wtedy, gdy poziom jedzenia gracza wynosi 10 lub mniej.
  * Jeśli wartość to `==10`, aktywator aktywuje się tylko wtedy, gdy poziom jedzenia gracza wynosi 10.
  * Jeśli wartość to `>10`, aktywator aktywuje się tylko wtedy, gdy poziom jedzenia gracza jest wyższy niż 10.
  * Jeśli wartość to `>=10`, aktywator aktywuje się tylko wtedy, gdy poziom jedzenia gracza wynosi 10 lub więcej.
* Wymagane: NIE

### ifPlayerHealth

* Opis: Sprawdza, czy gracz ma podaną ilość zdrowia
* Przykład:

```yaml
playerConditions:
    ifPlayerHealth: ==20
    ifPlayerHealthMsg: '' #<- Here is where you will add the custom message.
```

* Przykładowe sytuacje:
  * Jeśli wartość to `<10`, aktywator aktywuje się tylko wtedy, gdy zdrowie gracza jest niższe niż 10
  * Jeśli wartość to `<=10`, aktywator aktywuje się tylko wtedy, gdy zdrowie gracza wynosi 10 lub mniej.
  * Jeśli wartość to `==10`, aktywator aktywuje się tylko wtedy, gdy zdrowie gracza wynosi 20.
  * Jeśli wartość to `>10`, aktywator aktywuje się tylko wtedy, gdy zdrowie gracza jest wyższe niż 10.
  * Jeśli wartość to `>=10`, aktywator aktywuje się tylko wtedy, gdy zdrowie gracza wynosi 10 lub więcej.
* Wymagane: NIE

![Demo pokazujące warunek zdrowia](https://media.ssomar.com/m/docs-img-giphy-lmfxm0llvaeufjsj80.gif)

_Jeśli wartość to `<=10`, aktywator aktywuje się tylko wtedy, gdy zdrowie gracza wynosi 10 lub mniej._

### ifPlayerSpeed

* Opis: Sprawdza wartość wektora prędkości gracza (szybkość poruszania się).
* Przykład:

```yaml
playerConditions:
    ifPlayerSpeed: '>=0.1'
    ifPlayerSpeedMsg: ''
```

* Przykładowe sytuacje:
  * Jeśli wartość to `>=0.1`, aktywator aktywuje się tylko wtedy, gdy gracz się porusza.
  * Jeśli wartość to `>=0.3`, aktywator aktywuje się tylko wtedy, gdy gracz sprintuje lub porusza się szybko.
  * Jeśli wartość to `==0`, aktywator aktywuje się tylko wtedy, gdy gracz stoi w miejscu.
* Wymagane: NIE

### ifPosX

* Opis: Sprawdza, czy gracz znajduje się na podanej współrzędnej X.
* Przykład:

```yaml
playerConditions:
    ifPosX: <76
    ifPosXMsg: '' #<- Here is where you will add the custom message.
```

* Przykładowe sytuacje:
  * Jeśli wartość to `<700`, aktywator aktywuje się tylko wtedy, gdy wartość pozycji X gracza jest niższa niż 700
  * Jeśli wartość to `<=1296`, aktywator aktywuje się tylko wtedy, gdy wartość pozycji X gracza wynosi 1296 lub mniej.
  * Jeśli wartość to `==153`, aktywator aktywuje się tylko wtedy, gdy wartość pozycji X gracza wynosi 5.
  * Jeśli wartość to `>420`, aktywator aktywuje się tylko wtedy, gdy wartość pozycji X gracza jest wyższa niż 420.
  * Jeśli wartość to `>=99`, aktywator aktywuje się tylko wtedy, gdy wartość pozycji X gracza wynosi 99 lub więcej.
* Wymagane: NIE

### ifPosY

* Opis: Sprawdza, czy gracz znajduje się na podanej współrzędnej Y.
* Przykład:

```yaml
playerConditions:
    ifPosY: <76
    ifPosYMsg: '' #<- Here is where you will add the custom message.
```

* Przykładowe sytuacje:
  * Jeśli wartość to `<700`, aktywator aktywuje się tylko wtedy, gdy wartość pozycji Y gracza jest niższa niż 700
  * Jeśli wartość to `<=1296`, aktywator aktywuje się tylko wtedy, gdy wartość pozycji Y gracza wynosi 1296 lub mniej.
  * Jeśli wartość to `==153`, aktywator aktywuje się tylko wtedy, gdy wartość pozycji Y gracza wynosi 5.
  * Jeśli wartość to `>420`, aktywator aktywuje się tylko wtedy, gdy wartość pozycji Y gracza jest wyższa niż 420.
  * Jeśli wartość to `>=99`, aktywator aktywuje się tylko wtedy, gdy wartość pozycji Y gracza wynosi 99 lub więcej.
* Wymagane: NIE

### ifPosZ

* Opis: Sprawdza, czy gracz znajduje się na podanej współrzędnej Z.
* Przykład:

```yaml
playerConditions:
    ifPosZ: <76
    ifPosZMsg: '' #<- Here is where you will add the custom message.
```

* Przykładowe sytuacje:
  * Jeśli wartość to `<700`, aktywator aktywuje się tylko wtedy, gdy wartość pozycji Z gracza jest niższa niż 700
  * Jeśli wartość to `<=1296`, aktywator aktywuje się tylko wtedy, gdy wartość pozycji Z gracza wynosi 1296 lub mniej.
  * Jeśli wartość to `==153`, aktywator aktywuje się tylko wtedy, gdy wartość pozycji Z gracza wynosi 5.
  * Jeśli wartość to `>420`, aktywator aktywuje się tylko wtedy, gdy wartość pozycji Z gracza jest wyższa niż 420.
  * Jeśli wartość to `>=99`, aktywator aktywuje się tylko wtedy, gdy wartość pozycji Z gracza wynosi 99 lub więcej.
* Wymagane: NIE

### ifNearbyEntityCount

* Opis: Sprawdza liczbę istot w promieniu 10 bloków wokół gracza.
* Przykład:

```yaml
playerConditions:
    ifNearbyEntityCount: '>=3'
    ifNearbyEntityCountMsg: ''
```

* Przykładowe sytuacje:
  * Jeśli wartość to `>=3`, aktywator aktywuje się tylko wtedy, gdy w pobliżu gracza znajdują się co najmniej 3 istoty.
  * Jeśli wartość to `==0`, aktywator aktywuje się tylko wtedy, gdy gracz jest sam i w pobliżu nie ma żadnych istot.
  * Liczone są wszystkie typy istot (moby, gracze, wyrzucone przedmioty itp.).
* Wymagane: NIE

### ifNearbyPlayerCount

* Opis: Sprawdza liczbę graczy w promieniu 10 bloków wokół gracza.
* Przykład:

```yaml
playerConditions:
    ifNearbyPlayerCount: '>=1'
    ifNearbyPlayerCountMsg: ''
```

* Przykładowe sytuacje:
  * Jeśli wartość to `>=1`, aktywator aktywuje się tylko wtedy, gdy w pobliżu znajduje się co najmniej 1 inny gracz.
  * Jeśli wartość to `==0`, aktywator aktywuje się tylko wtedy, gdy w promieniu 10 bloków nie ma innych graczy.
  * W przeciwieństwie do ifNearbyEntityCount liczeni są tylko gracze, a nie moby ani inne istoty.
* Wymagane: NIE

### ifHasPermission - Not

* Opis: Sprawdza, czy gracz (nie) ma podanego uprawnienia.
* Przykład:

```yaml
playerConditions:   
    ifHasPermission:
    - test.ei
    ifHasPermissionMsg: '' #<- Here is where you will add the custom message.
    ifNotHasPermission:
    - test.ei
    ifNotHasPermissionMsg: '' #<- Here is where you will add the custom message.
```

* Przykładowe sytuacje:
  * Jeśli gracz ma uprawnienie `custom.jump.yes`, aktywator się aktywuje. Jeśli gracz nie ma tego uprawnienia, aktywator się nie aktywuje.
  * **Rzeczywisty warunek nie jest użyty w tym GIF-ie, aby poprawnie pokazać działanie warunku. Gdy faktycznie używasz tego warunku, błąd jest zależny od ciebie**
* Wymagane: NIE

:::warning
**Aby to przetestować, lepiej nie być OP, ponieważ jeśli jesteś OP, masz wszystkie uprawnienia**
:::

![](https://media.ssomar.com/m/docs-img-giphy-iti1b991tskaavjoy7.gif)

### ifHasTag - Not

* Opis: Sprawdza, czy gracz ma wybrany tag.
* Przykład:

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

* Opis: Sprawdza, czy gracz (nie) wskazuje podanego bloku.
* Przykład:

```yaml
playerConditions:
    ifTargetBlock:
    - SAND
    ifTargetBlockMsg: '' #<- Here is where you will add the custom message.
    ifNotTargetBlock:
    - DIRT
    ifNotTargetBlockMsg: '' #<- Here is where you will add the custom message.
```

* Przykładowe sytuacje:
  * Jeśli gracz najedzie kursorem na piasek, aktywator się aktywuje.
* Wymagane: NIE

![](https://media.ssomar.com/m/docs-img-giphy-hgontsuwxflzmtgxny.gif)

### ifIsInTheBlock - Not

* Opis: Sprawdza, czy gracz (nie) znajduje się w bloku.
* Przykład:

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

* Przykładowe sytuacje:
  * Jeśli gracz znajduje się w COBWEB (głową lub stopami), aktywator się aktywuje.
  * Dopóki gracz nie znajduje się więcej niż 1 blok wyżej od bloku, w którym stoi, aktywator się aktywuje
* Wymagane: NIE (domyślnie: false)

Specyfikacje tagów znajdziesz na tej liście:

[https://minecraft.fandom.com/wiki/Block_states](https://minecraft.fandom.com/wiki/Block_states)

### ifIsOnTheBlock - Not

* Opis: Sprawdza, czy gracz (nie) stoi na bloku.
* Przykład:

```yaml
playerConditions:
    ifIsOnTheBlock:
        blocks:
        - EXECUTABLEBLOCKS:FREE_HUT
        - DIAMOND_BLOCK
```

* Przykładowe sytuacje:
  * Jeśli gracz ma pod stopami kamień, aktywator się aktywuje.
  * Dopóki gracz nie znajduje się więcej niż 1 blok wyżej od bloku, na którym stoi, aktywator się aktywuje
* Wymagane: NIE (domyślnie: false)

![](https://media.ssomar.com/m/docs-img-giphy-774fpgzucmhox69sww.gif)

<details>

<summary>Możesz dodać grupę bloków, oto te grupy:</summary>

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

Specyfikacje tagów znajdziesz na tej liście:

[https://minecraft.fandom.com/wiki/Block_states](https://minecraft.fandom.com/wiki/Block_states)

:::info
Obsługuje bloki IA i EB
:::

### ifPlayerMounts - Not

* Opis: Sprawdza, czy gracz (nie) dosiada „wybranych istot”
* Przykład:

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

* Opis: Sprawdza, czy gracz (nie) znajduje się w podanym biomie.
* Przykład:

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

*   Przykładowe sytuacje:

    * Jeśli gracz znajduje się w biomie Birch Forest, a Birch Forest jest wymieniony na liście światów w warunku `ifInBiome:`, aktywator się aktywuje.

[Biome](https://hub.spigotmc.org/javadocs/spigot/org/bukkit/block/Biome.html)

* Wymagane: NIE

![](https://media.ssomar.com/m/docs-img-giphy-heszwx2lktnut8abdx.gif)

### ifInRegion - Not

* Opis: Sprawdza, czy gracz (nie) znajduje się w podanym regionie (region WorldGuard).
* Przykład:

```yaml
playerConditions:
    ifInRegion:
    - area1
    ifInRegionMsg: '' #<- Here is where you will add the custom message.
    
    ifNotInRegion:
    - mySpawnRegion
    ifNotInRegionMsg: '' #<- Here is where you will add the custom message.
```

* Przykładowe sytuacje:
  * Jeśli gracz znajduje się w regionie „area1”, a region „area1” jest wymieniony na liście światów w warunku `ifInRegion:`, aktywator się aktywuje.
* Wymagane: NIE

![](https://media.ssomar.com/m/docs-img-giphy-rn75fb0fgshrjizbce.gif)

### ifInWorld - Not

* Opis: Sprawdza, czy gracz (nie) znajduje się w podanym świecie.
* Przykład:

```yaml
playerConditions:
    ifInWorld:
    - world_nether
    ifInWorldMsg: '' #<- Here is where you will add the custom message.
    
    ifNotInWorld:
    - world_the_end
    ifNotInWorldMsg: '' #<- Here is where you will add the custom message.
```

* Przykładowe sytuacje:
  * Jeśli gracz znajduje się w Netherze, a Nether jest wymieniony na liście światów w warunku `ifInWorld:`, aktywator się aktywuje.
* Wymagane: NIE

![](https://media.ssomar.com/m/docs-img-giphy-zghtf0hlk1npsywmnz.gif)

### ifPlayerHasEffect

* Opis: Sprawdza, czy gracz ma dany efekt (efekty).
* Przykład:

```yaml
playerConditions:
    ifPlayerHasEffect:
    - "SPEED:0"        <- (Format: "EFFECT:MINIMAL_REQUIRED_AMPLIFIER") 
    ifPlayerHasEffectMsg: '' #<- Here is where you will add the custom message.
```

* Przykładowe sytuacje:
  * Jeśli gracz ma szybkość z **co najmniej poziomem wzmocnienia 0**, aktywator się aktywuje
* Lista wszystkich efektów: [PotionEffectType](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/potion/PotionEffectType.html)
* Wymagane: NIE


### ifPlayerNotHasEffect

* Opis: Sprawdza, czy gracz nie ma danego efektu (efektów).
* Przykład:

```yaml
playerConditions:
    ifPlayerNotHasEffect:
    - SPEED:2 # if the player has speed 1 = okay, but if has speed 2 or above, invalid
    ifPlayerNotHasEffectMsg: '&4&l&o[ExecutableItems] &cYou have an effect that you shouldn''t have to active the activator: &6%activator% &cof this item!'
    ifPlayerNotHasEffectCE: false
```

### ifCanBreakTargetedBlock

* Opis: Sprawdza, czy gracz może zniszczyć wskazany blok. Gdy aktywator ma blok (zniszczenie bloku, postawienie bloku, kliknięcie bloku…), sprawdzany jest ten blok. W przeciwnym razie sprawdzany jest blok, na który patrzy gracz (maksymalnie 5 bloków).
* Przykład:

```yaml
playerConditions:
    ifCanBreakTargetedBlock: true
```

:::info
Obsługuje GriefPrevention, IridiumSkyblock, SuperiorSkyblock, BentoBox, Lands, Worldguard, Towny, ProtectionStones; Residence
:::

### ifPlayerHasEffectEquals

* Opis: Sprawdza, czy gracz ma dany efekt (efekty). **MUSI MIEĆ DOKŁADNIE TEN SAM POZIOM WZMOCNIENIA**
* Przykład:

```yaml
playerConditions:
    ifPlayerHasEffectEquals:
    - "SPEED:1"        #<- (Format: "EFFECT:REQUIRED_AMPLIFIER") 
    ifPlayerHasEffectEqualsMsg: '' #<- Here is where you will add the custom message.
```

* Przykładowe sytuacje:
  * Jeśli gracz ma szybkość z **poziomem wzmocnienia 1**, aktywator się aktywuje
* Lista wszystkich efektów: [PotionEffectType](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/potion/PotionEffectType.html)
* Wymagane: NIE


### ifPlayerHasExecutableItems - Not

* Opis: Sprawdza, czy gracz (nie) ma podanych ExecutableItems.
* Przykład:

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

* Powyższy przykład działa w następujący sposób. 
  * Musisz mieć przedmiot ei o id „test1”, „test2” lub „test3” w slocie 38, wtedy aktywator się uruchamia
  * Musisz mieć przedmiot ei o id „ddx” w slocie 40
* Wymagane: NIE

![](https://media.ssomar.com/m/docs-img-imgur-kaww8n0.png)

:::info
Skopiuj poprawnie indeks z przykładu, niektórzy użytkownicy prosili o wsparcie, a wszyscy nie skopiowali poprawnie formatu.
:::

### ifPlayerHasItem - Not

* Opis: Sprawdza, czy gracz ma określone przedmioty
* Przykład:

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

* Przykładowe sytuacje:
  * Jeśli diamentowy hełm znajduje się w slocie 39, aktywator się aktywuje
* Wymagane: NIE
