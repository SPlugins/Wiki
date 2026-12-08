---
description: >-
  Pomysły na przedmioty w ExecutableItems: jak stworzyć zbroję, łuk czy
  przedmiot działający tylko w regionie, z użyciem aktywatorów i warunków.
source_hash: 267b9196d0e24db3
translated_at: '2026-12-08T14:03:06.876Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
# Pomysły na przedmioty - Jak stworzyć...?

## Czym jest ta strona?

* Ta strona ogólnie wyjaśnia, jak zrobić najczęstsze pomysły na przedmioty, o które pytają gracze. Jeśli chcesz coś stworzyć i nie wiesz, jak to zrobić, zajrzyj tutaj w pierwszej kolejności. Być może znajdziesz tu odpowiedź na swoje pytanie albo podobną metodę, którą odtworzysz, patrząc, jak działa plugin ^^

:::info
Ta strona podpowiada, jak coś zrobić, albo daje Ci pomysł. Jeśli nie wiesz, jak działa dany warunek, komenda, placeholder itd., to nie jest miejsce, by się tego nauczyć. Przejrzyj odpowiednie sekcje wiki. Tutaj dostaniesz tylko pomysł, a nie poradnik.
:::

### Chcę, aby umiejętność mojego ExecutableItem nie działała w określonym regionie

* Wewnątrz aktywatora, który zawiera Twoją „umiejętność”, przejdź do **playerConditions** i znajdź „**ifNotInRegion**”. Użyj go tak, jak chcesz. Za jego pomocą możesz dodawać regiony do **czarnej listy**.

### Chcę, aby umiejętność mojego ExecutableItem działała tylko w określonym regionie

* Wewnątrz aktywatora, który zawiera Twoją „umiejętność”, przejdź do **playerConditions** i znajdź „**ifInRegion**”. Użyj go tak, jak chcesz. Za jego pomocą możesz dodawać regiony do **białej listy**.

### Chcę, aby przedmiot wymagał potwierdzenia przed użyciem

* Użyj po prostu niestandardowego warunku EI wewnątrz aktywatora i włącz „ifNeedPlayerConfirmation”

### Zbroja, która podpala wroga, który Cię uderzy

* Stwórz aktywator **PLAYER\_RECEIVE\_HIT\_BY\_PLAYER**, a w **targetCommands** użyj komendy BURN \<seconds>
* Jeśli chcesz to samo dla bytów, zrób dokładnie tak samo, ale z aktywatorem **PLAYER\_RECEIVE\_HIT\_BY\_ENTITY**

:::info
Nie zapomnij ustawić właściwych **detailedSlots**
:::

### Przedmiot działający tylko na własnym claimie

* Wewnątrz wybranego aktywatora dodaj **playerCondition ifPlayerMustBeOnHisClaim**

### Przedmiot działający tylko na własnym claimie, a nie na niezajętych terenach

* Stwórz warunek placeholderów wewnątrz wybranego aktywatora w tym formacie
  * **PLAYER\_STRING**
  * **NOT EQUALS**
  * part1: %griefprevention\_currentclaim\_ownername%
  * part2: Unclaimed

### Jak zrobić przedmiot, który przyciąga do Ciebie innych graczy?

* Wewnątrz wybranego aktywatora, w komendach, użyj komendy AROUND w połączeniu z CUSTOMDASH1, korzystając z placeholderów pozycji gracza. Po kliknięciu prawym przyciskiem komenda CUSTOMDASH1 poderwie graczy znajdujących się WOKÓŁ Ciebie (AROUND) do TWOICH WSPÓŁRZĘDNYCH, czyli w praktyce ich przyciągnie.

### Jak stworzyć treecapitator?

* Aktywator **PLAYER\_BREAK\_BLOCK**, a w **blockCommands** użyj komendy **VEINBREAKER**

### Chcę wyłączyć zakładanie głowy gracza

* Stwórz aktywator **PLAYER\_EQUIP\_THE\_EI** i włącz **cancelEvent**

### Wyłączenie użycia name tagu po kliknięciu

* Stwórz aktywator PLAYER\_CLICK\_ON\_ENTITY -> detailedClick right i włącz cancel event

### Chcę stworzyć zbroję, która daje więcej...

* Jeśli chcesz dodać do zbroi, miecza, kilofa lub czegokolwiek innego **kontenery serc**, **szybkość**, **odporność na odrzut**, **pancerz** itd., musisz pracować z **atrybutami**.

### Jak uruchomić komendę po kliknięciu na gracza

* Użyj po prostu aktywatora PLAYER\_CLICK\_ON\_PLAYER i dodaj w komendach, co tylko chcesz

:::info
To samo, jeśli chcesz uruchomić komendę przy UDERZENIU, ale z aktywatorem PLAYER\_HIT\_PLAYER
:::

### Przedmiot wyłączający odrzut

* Najlepszym sposobem jest użycie atrybutów i KNOCKBACK RESISTANCE. Jeśli jednak chcesz, aby działał w dowolnym miejscu ekwipunku, stwórz aktywator PLAYER\_RECEIVE\_HIT\_GLOBAL i teleportuj gracza do niego samego, na przykład tak: 
  * execute at %player% run tp %player% \~ \~ \~

### Chcę przedmiot, który nakłada slowness na wszystkich graczy wokół mnie

* Użyj komendy AROUND i nałóż efekt za pomocą placeholderów komendy around. Więcej informacji znajdziesz w opisie komendy AROUND na wiki.

### Blokowanie farbowania: zakaz użycia barwnika na tabliczkach i obrożach wilków

* Dla tabliczki (SIGN):
  * Aktywator: PLAYER\_RIGHT\_CLICK
  * ONLY\_BLOCK
  * detailedBlocks: \<Here add the signs you want to block>
  * I włącz cancel event
* Dla obroży wilków:
  * Aktywator: PLAYER\_CLICK\_ON\_ENTITY
  * detailedClick: RIGHT
  * detailedEntities: WOLF
  * I włącz cancel event

### Stworzenie wilka, który zostaje na „x” sekund, a potem znika

Jeśli chcesz stworzyć na przykład wilka-pupila, który zostaje na „x” sekund, dodaj to:

```
playerCommands:
- execute at %player% run summon wolf ~ ~ ~ {Owner: %player%,Tags:["%player%wolf"]}
- DELAY 10
- execute run kill @e[tag=%player%wolf]
just modify the delay depending the time you want the wolf to be alive
```

### Zbroja wyłączająca obrażenia od lawy i ognia

* Stwórz aktywator PLAYER\_RECEIVE\_HIT\_GLOBAL, w detailedDamage dodaj LAVA, FIRE\_TICK i FIRE, a następnie włącz cancelEvent w tym aktywatorze.
*   Upewnij się, że wybierasz właściwy detailedSlot części zbroi, której używasz

    Jeśli chcesz wyłączyć animację ognia, najbliższym rozwiązaniem jest stworzenie aktywatora typu loop z komendą REMOVEBURN.

### Zbroja umożliwiająca oddychanie pod wodą

* Stwórz aktywator LOOP, wybierz właściwy detailedSlot i nałóż na gracza efekt water\_breathing.

### Blokowanie spłukiwania skórzanej zbroi z farby w kotle

* Stwórz po prostu aktywator RIGHT\_CLICK, następnie typeTarget: ONLY\_BLOCK\_CLICK, detailedBlocks: CAULDRON i włącz cancel event.

### Przedmiot otwierający GUI

* Pluginy GUI zwykle mają miejsce na podanie gracza, na przykład komenda wyglądałaby tak: /opengui \<player>, więc w swoim przedmiocie musisz dodać /opengui %player%
  * Jeśli komenda jest inna, po prostu ją zmień, na przykład /enchanttable %player%
* Jeśli Twój plugin tego nie ma, zamiast dodawać miejsce na gracza, użyj SUDOOP, na przykład:
  * SUDOOP opengui
  * SUDOOP enchanttable

### Blokowanie rzucania tridentem

* Dodaj aktywator PLAYER\_LAUNCH\_PROJECTILE i ustaw cancelEvent na true

### Chcę wyłączyć obrażenia od upadku dla mojej zbroi

* Użyj aktywatora PLAYER\_RECEIVE\_HIT\_GLOBAL i podaj w detailedDamage wartość FALL, następnie włącz cancel event

### Blokowanie nabierania wody do butelki

* PLAYER\_RIGHT\_CLICK i włącz cancel event

### Sprawdzanie, czy gracz łowi innego gracza na wędkę

* Użyj aktywatorów PROJECTILE\_HIT\_PLAYER, PLAYER\_FISH\_PLAYER, aktywatora LOOP oraz zmiennej. (Plus kilka aktywatorów zapobiegających błędom)
  * Gdy wędka trafi gracza, uruchomi się PROJECTILE\_HIT\_PLAYER, więc ustaw swoją zmienną na „%target%”
  * Aktywator loop zadziała tylko wtedy, gdy zmienna jest inna niż „NO”, a za pomocą tej zmiennej możesz wskazać złowionego gracza.
  * Jeśli gracz złowi (FISH) cel, ustaw zmienną na „NO”, aby się zresetowała i przestała działać
  * Aktywatory zapobiegające błędom to PLAYER\_DROP\_THE\_EI i PLAYER\_DESELECT\_THE\_EI. Zresetuj w nich zmienną LUB anuluj event.

### Przywołanie błyskawicy w miejscu kursora

* Najpierw stwórz aktywator PLAYER\_ALL\_CLICK, PLAYER\_RIGHT\_CLICK lub PLAYER\_LEFT\_CLICK
* Następnie w komendach użyj niestandardowej komendy [SPAWNENTITYONCURSOR](/tools-for-all-plugins/custom-commands/player-and-target-commands#spawnentityoncursor) [LIGHTNING](https://hub.spigotmc.org/javadocs/spigot/org/bukkit/entity/EntityType.html#LIGHTNING) 1
  * Domyślnie nie zadaje obrażeń, więc dodatkowo możesz dodać niestandardową komendę `DAMAGE <number>`

### Jak zwiększać maksymalne zdrowie o „x” przy każdym uruchomieniu aktywatora

* Aby zwiększyć maksymalne zdrowie, potrzebujesz PlaceholderAPI i rozszerzenia Player, a komenda, której użyjesz, to:
  * execute run attribute %player% minecraft\:generic.max\_health base set %player\_max\_health%+2

### Jak odzyskiwać zdrowie przy każdym uderzeniu

* W aktywatorze związanym z uderzeniem, takim jak PLAYER\_HIT\_PLAYER i PLAYER\_HIT\_ENTITY, użyj komendy REGAIN\_HEALTH w playerCommands. Więcej informacji znajdziesz o tej komendzie w sekcji Commands.
* Jeśli chcesz odzyskiwać tyle samo zdrowia, ile wynoszą zadane obrażenia, użyj placeholdera EI **%last\_damage**_**\_**_**dealt%**

### Łuk, którego pocisk wybucha po trafieniu w blok

* Stwórz w swoim przedmiocie aktywator PROJECTILE\_HIT\_BLOCK, a w komendach możesz użyć
  * EXPLODE blockCommand
  * execute at %player% run summon tnt %block\_x\_int% %block\_y\_int% %block\_z\_int%
    * Po tej linii będziesz potrzebować execute run kill %projectile\_uuid%
  * albo to samo co wyżej, ale z przywołaniem creepera

### Chcę wyłączyć naciąganie łuku lub kuszy

* Na razie nie jest to możliwe przy użyciu ExecutableItems. EI może jedynie uniemożliwić łukowi lub kuszy wystrzelenie pocisku, ale wyłączyć naciąganie? Nie.

### Jak stworzyć zbroję, która wyłącza zamarzanie gracza (1.18)

* Możesz uruchamiać komendę FREEZE w pętli, tak jak tutaj:

```
    playerCommands:
    - 'LOOP START: 20'
    - GLACIAL_FREEZE 1
    - DELAYTICK 1
    - LOOP END
```

### Chcę, aby aktywator działał tylko wtedy, gdy gracz ma określoną wartość na scoreboardzie

Użyj po prostu rozszerzenia Scoreboard z PlaceholderAPI, a następnie użyj jego placeholderów w sekcji placeholderCondition wewnątrz swojego aktywatora ^^
