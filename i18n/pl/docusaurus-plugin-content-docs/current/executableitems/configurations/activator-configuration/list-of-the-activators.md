---
layout:
  width: default
  title:
    visible: true
  description:
    visible: true
  tableOfContents:
    visible: true
  outline:
    visible: true
  pagination:
    visible: true
  metadata:
    visible: true
description: >-
  Pełna lista aktywatorów ExecutableItems z opisami i przykładami: wyzwalaj
  niestandardowe akcje, warunki, komendy i cooldowny dla swoich przedmiotów.
source_hash: 7a0c050ed0ea5e9b
translated_at: '2026-12-08T14:00:54.669Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
import CustomTag from '@site/src/components/CustomTag';

# Lista aktywatorów

## Aktywatory ExecutableItems

Poniżej znajdziesz listę dostępnych aktywatorów wraz z opisami i kilkoma przykładami. Aktywatory pozwalają wykonywać niestandardowe akcje, mogą mieć warunki, uruchamiać komendy, mieć cooldown itd.

:::warning
Aktywator, którego `option:` nie znajduje się na tej liście (literówka, aktywator innego pluginu…), jest **wyłączony**: nigdy się nie uruchamia, a konsola wyświetla błąd z nazwami najbardziej zbliżonych opcji podczas ładowania przedmiotu.
:::

Aktywatory premium są oznaczone tagiem: <CustomTag type="premium" />

Activator features to funkcje dostępne wyłącznie dla danego aktywatora.

### PLAYER\_ALL\_CLICK

* Info: Aktywator uruchamiany, gdy gracz kliknie przedmiotem lewym lub prawym przyciskiem myszy. 
  * Nie możesz rozróżnić kliknięć, do tego użyj osobnych aktywatorów, takich jak PLAYER\_RIGHT\_CLICK lub PLAYER\_LEFT\_CLICK.
* activatorFeatures: Zwykle wszystkie aktywatory mają wspólne funkcje, ale niektóre są dostępne tylko dla wybranych aktywatorów. W takim przypadku zostaną one wymienione tutaj.
  * [TypeTarget](/executableitems/configurations/activator-configuration/activators-features#s_a_l-typetarget)
  * Jeśli typeTarget: ONLY\_BLOCK, te funkcje będą dostępne.
    * [Block commands
      ](/executableitems/configurations/activator-configuration/activators-features#p_b-blockcommands/executableitems/configurations/activator-configuration/activators-features#p_b-detailedblocks)
    * [DetailedBlocks](/executableitems/configurations/activator-configuration/activators-features#p_b-blockcommands/executableitems/configurations/activator-configuration/activators-features#p_b-detailedblocks)
* Przykłady: 
  * Warping Stone – Natychmiast teleportuje gracza o 5 bloków w kierunku, w którym patrzy. Cooldown: 10 sekund.
  * Healing Totem – Po kliknięciu leczy gracza o 4 serca i nadaje Regeneration I na 5 sekund.
  * Thunder Rod – Uderza piorunem w najbliższego wroga w promieniu 10 bloków.
  * Gravity Boots – Wyrzuca gracza 3 bloki w powietrze i na 5 sekund znosi obrażenia od upadku.
  * Explosive Rune – Tworzy niewielką eksplozję w miejscu gracza, która odpycha pobliskie moby, ale nie niszczy terenu.

### PLAYER\_BED\_ENTER <CustomTag type="premium" />

* Info: Aktywator uruchamiany, gdy gracz kliknie prawym przyciskiem myszy łóżko i do niego wejdzie. Jeśli gracz nie wejdzie do łóżka, ten aktywator nie zostanie uruchomiony. Nie uruchamia się, gdy gracz śpi, a jedynie przy akcji wejścia do łóżka.
* Przykłady:
  * Void Sleep – Po wejściu do łóżka gracz zostaje teleportowany do własnoręcznie zbudowanego wymiaru snów, który może eksplorować.
  * Lunar Shield – Nadaje Absorption IV na 5 minut podczas snu w łóżku, zapewniając tymczasowe dodatkowe zdrowie.
  * Nightmare Curse – Przywołuje wrogiego phantoma nad łóżkiem, gdy gracz do niego wejdzie, zmuszając go do walki, zanim będzie mógł spokojnie spać.
  * Dreamwalker’s Blessing – Po wejściu do łóżka gracz otrzymuje Regeneration II do momentu przebudzenia (akcją przebudzenia byłby aktywator PLAYER\_BED\_LEAVE).

### PLAYER\_BED\_LEAVE <CustomTag type="premium" />

* Info: Aktywator uruchamiany, gdy gracz opuszcza łóżko. Uważaj! Ten aktywator uruchamia się, gdy gracz się wyśpi i jest dzień, więc wstaje z łóżka, ale uruchamia się również wtedy, gdy gracz opuści łóżko w trakcie snu. Chodzi po prostu o akcję opuszczenia łóżka.
  * Jeśli chcesz, aby uruchamiał się tylko wtedy, gdy gracz się wyśpi, możesz użyć tego aktywatora razem z worldCondition -> ifWorldTime, aby sprawdzić, czy faktycznie jest dzień.
* Przykłady:
  * Morning Boost – Po opuszczeniu łóżka gracz otrzymuje Speed II i Haste II na 60 sekund, aby zacząć dzień pełen energii.
  * Phantom's Warning – Jeśli gracz opuści łóżko, zanim w pełni się wyśpi, w pobliżu pojawia się phantom jako konsekwencja.
  * Dream Collector – Po przebudzeniu gracz otrzymuje losową zaklętą książkę jako „wspomnienie ze snu”.
  * Energy Surge – Po opuszczeniu łóżka pasek głodu gracza zostaje w pełni odnowiony, co symuluje dobrze przespaną noc.

### PLAYER\_BEFORE\_DEATH

* Info: Aktywator uruchamiany, gdy gracz umiera. Różnica między tym aktywatorem a aktywatorem PLAYER\_DEATH polega na tym, że ten uruchamia się jako pierwszy, dzięki czemu można uratować gracza, zanim umrze.
  * Aby lepiej to zrozumieć: totemy nieśmiertelności z vanilli są uruchamiane właśnie przez ten aktywator, aby zastosować swoje działanie.
* Przykłady:
  * Soulbound Amulet – Gdy gracz ma umrzeć, zostaje zamiast tego teleportowany do swojego punktu odrodzenia z 2 sercami i tymczasowym Regeneration II.
  * Last Stand Shield – Przy krytycznym stanie zdrowia gracz otrzymuje Resistance III i Absorption na 5 sekund, co daje mu szansę na kontratak.
  * Phoenix Blessing – Gdy śmierć jest nieuchronna, gracz wybucha płomieniami, zadając obrażenia od ognia wrogom i odradzając się z połową zdrowia.
  * Undead Pact – Jeśli gracz miałby umrzeć, zostaje zamiast tego wskrzeszony z 3 sercami, ale przez 10 sekund nie może używać broni.

### PLAYER\_BLOCK\_BREAK <CustomTag type="premium" />

* Info: Aktywator uruchamiany, gdy gracz niszczy blok.
* activatorFeatures: Zwykle wszystkie aktywatory mają wspólne funkcje, ale niektóre są dostępne tylko dla wybranych aktywatorów. W takim przypadku zostaną one wymienione tutaj.
  * [Block commands](/executableitems/configurations/activator-configuration/activators-features#p_b-blockcommands)
  * [DetailedBlocks](/executableitems/configurations/activator-configuration/activators-features#p_b-detailedblocks)
* Przykłady:
  * Ore Booster Pickaxe – Podczas niszczenia bloku rudy istnieje 20% szans na podwojenie dropu.
  * Nature’s Wrath Axe – Zniszczenie kłody ma 10% szans na przywołanie wrogiego ducha drzewa (niestandardowy mob).
  * Cursed Excavation – Podczas niszczenia kamienia istnieje 5% szans na pojawienie się silverfisha lub nałożenie Mining Fatigue na 5 sekund.
  * Explosive Demolition Hammer – Podczas niszczenia bloków zniszczone zostają także otaczające bloki, co pozwala kopać obszar 3x3.

### PLAYER\_BLOCK\_HIT\_OF\_ENTITY <CustomTag type="premium" />

* Info: Aktywator uruchamiany, gdy gracz zablokuje tarczą uderzenie zadane przez byt.
* activatorFeatures: Zwykle wszystkie aktywatory mają wspólne funkcje, ale niektóre są dostępne tylko dla wybranych aktywatorów. W takim przypadku zostaną one wymienione tutaj.
  * [DetailedEntities](/executableitems/configurations/activator-configuration/activators-features#p_e-detailedentities)
  * [Entity commands](/executableitems/configurations/activator-configuration/activators-features#p_e-entitycommands)
  * [DetailedDamageCauses](/executableitems/configurations/activator-configuration/activators-features#s_a_l-detaileddamagecauses)
* Przykłady:
  * Thorned Shield – Podczas blokowania ataku atakujący otrzymuje 3 serca obrażeń.
  * Shockwave Defense – Skuteczne zablokowanie ataku odpycha wszystkich pobliskich wrogów w promieniu 5 bloków.
  * Energy Absorption – Podczas blokowania ataku gracz regeneruje 1 serce i otrzymuje Resistance I na 3 sekundy.
  * Frozen Guard – Jeśli atak zostanie zablokowany, atakujący zostaje unieruchomiony (Slowness IV) na 2 sekundy.
  * Blazing Counter – Zablokowanie ataku podpala atakującego na 4 sekundy.

### PLAYER\_BLOCK\_HIT\_OF\_PLAYER <CustomTag type="premium" />

* Info: Aktywator uruchamiany, gdy gracz zablokuje tarczą uderzenie zadane przez innego gracza.
* activatorFeatures: Zwykle wszystkie aktywatory mają wspólne funkcje, ale niektóre są dostępne tylko dla wybranych aktywatorów. W takim przypadku zostaną one wymienione tutaj.
  * [Target commands](/executableitems/configurations/activator-configuration/activators-features#p_t-targetcommands)
  * [DetailedDamageCauses](/executableitems/configurations/activator-configuration/activators-features#s_a_l-detaileddamagecauses)
* Przykłady:
  * Retribution Shield – Podczas blokowania ataku gracza atakujący zostaje natychmiast rozbrojony i upuszcza broń na ziemię.
  * Vampiric Guard – Po skutecznym zablokowaniu ataku gracz absorbuje część zdrowia atakującego (leczy 2 serca).
  * Dimensional Rift – Jeśli atak gracza zostanie zablokowany, istnieje 20% szans, że zostanie on teleportowany o 10 bloków w losowym kierunku.
  * Adrenaline Block – Podczas blokowania ataku gracz natychmiast otrzymuje Speed II i Strength I na 5 sekund, co pozwala na szybki kontratak.

### PLAYER\_BLOCK\_PLACE <CustomTag type="premium" />

* Info: Aktywator uruchamiany, gdy gracz stawia blok.
* activatorFeatures: Zwykle wszystkie aktywatory mają wspólne funkcje, ale niektóre są dostępne tylko dla wybranych aktywatorów. W takim przypadku zostaną one wymienione tutaj.
  * [Block commands](/executableitems/configurations/activator-configuration/activators-features#p_b-blockcommands)
  * [DetailedBlocks](/executableitems/configurations/activator-configuration/activators-features#p_b-detailedblocks)
* Przykłady:
  * Living Roots – Po postawieniu sadzonki istnieje 10% szans, że natychmiast urośnie w drzewo.
  * Runic Inscription – Postawienie bloku kamienia ma 5% szans na zamianę go w Runed Stone, który emituje cząsteczki i daje pobliskim graczom Haste I na 10 sekund.
  * Po postawieniu TNT istnieje niewielka szansa (5%), że natychmiast się zapali i spowoduje niespodziewaną eksplozję.

### PLAYER\_BREAK\_SHIELD\_OF\_PLAYER <CustomTag type="premium" />

* Info: Aktywator uruchamiany, gdy gracz niszczy tarczę innego gracza (zwykle nazywanego targetem).
* activatorFeatures: Zwykle wszystkie aktywatory mają wspólne funkcje, ale niektóre są dostępne tylko dla wybranych aktywatorów. W takim przypadku zostaną one wymienione tutaj.
  * [Target commands](/executableitems/configurations/activator-configuration/activators-features#p_t-targetcommands)
* Przykłady:
  * Shatter Strike – Po zniszczeniu tarczy gracza atakujący otrzymuje Strength I na 5 sekund, wzmacniając swój następny atak.
  * Po zniszczeniu tarczy w miejscu targetu następuje niewielka eksplozja, która odpycha go o 5 bloków.
  * Gdy tarcza zostanie rozbita, target otrzymuje **Wither I** na **5 sekund**, co powoli drenuje jego zdrowie.
  * Dimensional Fracture – Po zniszczeniu tarczy gracza target zostaje na chwilę teleportowany 5 bloków w górę, dezorientując go, zanim spadnie z powrotem.

### PLAYER\_BRUSH\_BLOCK <CustomTag type="premium" />

* Info: Aktywator uruchamiany, gdy gracz czyści blok pędzlem.
* activatorFeatures: Zwykle wszystkie aktywatory mają wspólne funkcje, ale niektóre są dostępne tylko dla wybranych aktywatorów. W takim przypadku zostaną one wymienione tutaj.
  * [Block commands](/executableitems/configurations/activator-configuration/activators-features#p_b-blockcommands)
  * [DetailedBlocks](/executableitems/configurations/activator-configuration/activators-features#p_b-detailedblocks)
* Przykłady:
  * Cursed Dust – Jeśli gracz oczyści pędzlem podejrzany blok, istnieje 10% szans, że zostanie tymczasowo oślepiony, gdy wokół niego wzniesie się chmura przeklętego pyłu.
  * Buried Riches – Czyszczenie bloku pędzlem ma niewielką szansę nagrodzić gracza złotą grudką lub szmaragdem, symulując odkrycie zaginionego skarbu.
  * Temporal Echoes – Podczas czyszczenia bloku artefaktu gracz słyszy słabe szepty z przeszłości, które wskazują na ukryte w pobliżu sekrety związane z lore.

### PLAYER\_BUCKET\_ENTITY

* Info: Aktywator uruchamiany, gdy gracz za pomocą wiadra łapie byt do wiadra.
  * Przykładem jest umieszczenie ryby w wiadrze z wodą.
  * Jeśli chcesz coś uruchomić przy „próbie” złapania bytu, którego nie da się złapać do wiadra, ten aktywator się nie uruchomi, powinieneś użyć PLAYER\_CLICK\_ON\_ENTITY.
* activatorFeatures: Zwykle wszystkie aktywatory mają wspólne funkcje, ale niektóre są dostępne tylko dla wybranych aktywatorów. W takim przypadku zostaną one wymienione tutaj.
  * [Entity commands](/executableitems/configurations/activator-configuration/activators-features#p_e-entitycommands/executableitems/configurations/activator-configuration/activators-features#p_e-detailedentities)
  * [DetailedEntities](/executableitems/configurations/activator-configuration/activators-features#p_e-entitycommands/executableitems/configurations/activator-configuration/activators-features#p_e-detailedentities)
* Przykłady:
  * Instant Fillet – Zamiast łapać rybę do wiadra, gracz natychmiast otrzymuje w ekwipunku surową rybę, tak jakby fachowo wypatroszył ją na miejscu.
  * Essence Extraction – Po użyciu wiadra na axolotlu, zamiast go łapać, gracz otrzymuje miksturę „Axolotl Mucus”, która daje Regeneration I na 10 sekund.

### PLAYER\_CHANGE\_WORLD

* Info: Aktywator uruchamiany, gdy gracz przechodzi do innego świata.
* activatorFeatures: Zwykle wszystkie aktywatory mają wspólne funkcje, ale niektóre są dostępne tylko dla wybranych aktywatorów. W takim przypadku zostaną one wymienione tutaj.
* Przykłady:
  * Dimensional Adaptation – Gdy gracz wejdzie do nowego świata, otrzymuje losowy tymczasowy bonus (Speed, Strength lub Night Vision na 30 sekund), gdy jego ciało dostosowuje się do nowego środowiska.
  * Weight of Realms – Jeśli gracz wejdzie do Netheru lub Endu, tymczasowo otrzymuje Slowness II na 10 sekund, co symuluje nagłą zmianę grawitacji.
  * Forgotten Memories – Podczas zmiany świata istnieje niewielka szansa (5%), że gracz straci losowy przedmiot z ekwipunku, co symuluje „zapomnienie” wspomnienia.
  * Realmwalker’s Favor – Wejście do nowego świata daje tajemniczy łup związany z danym wymiarem (np. Nether daje losową sztabkę złota, End daje Ender Pearl itd.), jakby podarowany przez nieznaną siłę.

### PLAYER\_CLICK\_ON\_ENTITY <CustomTag type="premium" />

* Info: Aktywator uruchamiany, gdy gracz kliknie byt lub NPC z Citizens.
* activatorFeatures: Zwykle wszystkie aktywatory mają wspólne funkcje, ale niektóre są dostępne tylko dla wybranych aktywatorów. W takim przypadku zostaną one wymienione tutaj.
  * [DetailedClick](/executableitems/configurations/activator-configuration/activators-features#s_a_l-detailedclick)
  * [Entity commands](/executableitems/configurations/activator-configuration/activators-features#p_e-entitycommands/executableitems/configurations/activator-configuration/activators-features#p_e-detailedentities)
  * [DetailedEntities](/executableitems/configurations/activator-configuration/activators-features#p_e-entitycommands/executableitems/configurations/activator-configuration/activators-features#p_e-detailedentities)
* Przykłady:
  * Beast Tamer’s Bond – Kliknięcie wilka, kota lub konia z specjalnym przedmiotem w ręku (np. Golden Apple) nadaje mu tymczasowo Speed II i Regeneration na 60 sekund.
  * Hidden Pocket – Kliknięcie zombie piglina ze sztabkami złota ma 5% szans na natychmiastowe otrzymanie losowego łupu z Netheru zamiast konieczności handlu wymiennego.
  * Gourmet’s Choice – Kliknięcie krowy, świni lub kurczaka z Knife (niestandardowy przedmiot) w ręku natychmiast daje mięso wyższej jakości (np. Cooked Steak zamiast Raw Beef).
  * Battle Focus – Kliknięcie iron golema z Shield w ręku nadaje mu tymczasowo Resistance II i odporność na odrzut na 30 sekund, dzięki czemu może przyjąć więcej obrażeń.
  * Final Tribute – Kliknięcie szkieletu lub wither szkieletu z blokami kości w ręku daje graczowi krótki bonus Speed II, jakby pochłaniał starożytną energię wojownika.

### PLAYER\_CLICK\_ON\_PLAYER

* Info: Aktywator uruchamiany, gdy gracz kliknie innego gracza (zwykle nazywanego targetem).
* activatorFeatures: Zwykle wszystkie aktywatory mają wspólne funkcje, ale niektóre są dostępne tylko dla wybranych aktywatorów. W takim przypadku zostaną one wymienione tutaj.
  * [DetailedClick](/executableitems/configurations/activator-configuration/activators-features#s_a_l-detailedclick)
  * [Target commands](/executableitems/configurations/activator-configuration/activators-features#p_t-targetcommands)
* Przykłady:
  * Shared Fortune – Kliknięcie gracza z Emerald Block w ręku dzieli twoje poziomy doświadczenia na pół i natychmiast przekazuje utracone doświadczenie drugiemu graczowi.
  * Kliknięcie członka drużyny z Potion of Healing w ręku natychmiast przenosi na niego połowę twojego zdrowia, co czyni to strategicznym ratunkiem w ostatniej chwili.
  * Tactical Mark – Kliknięcie innego gracza podczas skradania się nakłada na niego efekt świecenia na 10 sekund, dzięki czemu jest widoczny dla członków drużyny podczas walki PvP.
  * Oath of Protection – Kliknięcie gracza z Shield w ręku daje mu Resistance I na 30 sekund, działając jako tymczasowy efekt strażnika.

### PLAYER\_CONNECTION <CustomTag type="premium" />

* Info: Aktywator uruchamiany, gdy gracz loguje się na serwer.
* Przykłady:
  * Realm’s Welcome – Po zalogowaniu gracz otrzymuje tymczasowy bonus Speed I i Haste I na 30 sekund, co symuluje przypływ energii po wejściu do świata.
  * Echo of the Past – Pierwszą wiadomością, jaką gracz widzi na czacie, jest spersonalizowana wiadomość „wspomnienia”.
  * Daily Fortune – Po zalogowaniu gracz otrzymuje losowy drobny bonus lub karę na 10 minut (np. Luck I, Speed I lub Slowness I), dzięki czemu każda sesja jest nieco inna.
  * Dimensional Echo – Jeśli gracz loguje się z innego świata (Nether lub End), przez chwilę widzi wirujący efekt cząsteczek i słyszy zniekształcone dźwięki otoczenia, zanim w pełni się ustabilizuje.

### PLAYER\_CONSUME

* Info: Aktywator uruchamiany, gdy gracz pomyślnie zje / skonsumuje przedmiot.\
  Uważaj, działa tylko dla przedmiotów z Minecraft, które są jadalne, lub tych, które zostały zamienione w jadalne za pomocą [Consumable Features](/executableitems/configurations/item-configuration/item-features#consumablefeatures).

### PLAYER\_CONSUME\_THE\_EI

* Info: Aktywator uruchamiany, gdy gracz pomyślnie zje / skonsumuje sam ExecutableItem. \
  Uważaj, działa tylko dla Executable Items, które są jadalne, lub tych, które zostały zamienione w jadalne za pomocą [Consumable Features](/executableitems/configurations/item-configuration/item-features#consumablefeatures).

### PLAYER\_CUSTOM\_LAUNCH

* Info: Aktywator uruchamiany, gdy gracz wystrzeli pocisk za pomocą komendy SCore, takiej jak:
  * [LAUNCH](/tools-for-all-plugins-score/custom-commands/player-and-target-commands#launch)
  * [LOCATED\_LAUNCH](/tools-for-all-plugins-score/custom-commands/player-and-target-commands#located_launch)
  * [LAUNCH\_ENTITY](/tools-for-all-plugins-score/custom-commands/mixed-commands-player-and-entity#launchentity)
* activatorFeatures: Zwykle wszystkie aktywatory mają wspólne funkcje, ale niektóre są dostępne tylko dla wybranych aktywatorów. W takim przypadku zostaną one wymienione tutaj.
  * [entityCommands](/executableitems/configurations/activator-configuration/activators-features#p_e-entitycommands) (W tym aktywatorze bytem jest pocisk)
  * [Projectile placeholders](/tools-for-all-plugins-score/placeholders#projectile-placeholders)
  * [detailedEntities](/executableitems/configurations/activator-configuration/activators-features#p_e-detailedentities) (Aby dodać niektóre pociski do białej/czarnej listy)

### PLAYER\_DEATH

* Info: Aktywator uruchamiany, gdy gracz umiera.
* activatorFeatures: Zwykle wszystkie aktywatory mają wspólne funkcje, ale niektóre są dostępne tylko dla wybranych aktywatorów. W takim przypadku zostaną one wymienione tutaj. 
  * [DetailedDamageCauses](/executableitems/configurations/activator-configuration/activators-features#s_a_l-detaileddamagecauses)

### PLAYER\_DESELECT\_THE\_EI <CustomTag type="premium" />

* Info: Aktywator uruchamiany, gdy gracz przestaje trzymać ExecutableItem w ręku.
  * Dzieje się tak, gdy ExecutableItem znajduje się w głównej ręce, a następnie zmieniasz trzymany przedmiot, więc go „odznaczasz”. 

### PLAYER\_DISABLE\_FLY

* Info: Aktywator uruchamiany, gdy gracz przestaje latać. 
  * Latanie oznacza dosłownie lot, a nie szybowanie ani znajdowanie się w powietrzu z powodu upadku.

### PLAYER\_DISABLE\_GLIDE

* Info: Aktywator uruchamiany, gdy gracz przestaje szybować. 

### PLAYER\_DISABLE\_SNEAK <CustomTag type="premium" />

* Info: Aktywator uruchamiany, gdy gracz przestaje się skradać. 

### PLAYER\_DISABLE\_SPRINT <CustomTag type="premium" />

* Info: Aktywator uruchamiany, gdy gracz przestaje sprintować 

### PLAYER\_DISABLE\_SWIM

* Info: Aktywator uruchamiany, gdy gracz przestaje pływać (pływanie z wersji 1.13)
* 
### PLAYER\_DISCONNECT

* Info: Aktywator uruchamiany, gdy gracz wylogowuje się z serwera.

### PLAYER\_DISMOUNT

* Info: Aktywator uruchamiany, gdy gracz zsiada z bytu / przestaje na nim jechać. 
* activatorFeatures: Zwykle wszystkie aktywatory mają wspólne funkcje, ale niektóre są dostępne tylko dla wybranych aktywatorów. W takim przypadku zostaną one wymienione tutaj.
  * [Entity commands](/executableitems/configurations/activator-configuration/activators-features#p_e-entitycommands/executableitems/configurations/activator-configuration/activators-features#p_e-detailedentities)
  * [DetailedEntities](/executableitems/configurations/activator-configuration/activators-features#p_e-entitycommands/executableitems/configurations/activator-configuration/activators-features#p_e-detailedentities)

### PLAYER\_DROP\_ITEM

* Info: Aktywator uruchamiany, gdy gracz wyrzuca przedmiot. 

### PLAYER\_DROP\_THE\_EI <CustomTag type="premium" />

* Info: Aktywator uruchamiany, gdy gracz wyrzuca ExecutableItem. 
* activatorFeatures: Zwykle wszystkie aktywatory mają wspólne funkcje, ale niektóre są dostępne tylko dla wybranych aktywatorów. W takim przypadku zostaną one wymienione tutaj.
  * [Entity commands](/executableitems/configurations/activator-configuration/activators-features#p_e-entitycommands/executableitems/configurations/activator-configuration/activators-features#p_e-detailedentities)
  * [DetailedEntities](/executableitems/configurations/activator-configuration/activators-features#p_e-entitycommands/executableitems/configurations/activator-configuration/activators-features#p_e-detailedentities)

### PLAYER\_EDIT\_BOOK <CustomTag type="premium" />

* Info: Aktywator uruchamiany, gdy gracz wprowadzi zmiany w książce z piórem i kliknie done lub podpisze książkę. 

### PLAYER\_EI\_BREAK <CustomTag type="premium" />

* Info: Aktywator uruchamiany, gdy gracz niszczy ExecutableItem z powodu wyczerpania wytrzymałości w standardowy sposób (jak w vanilli).

### PLAYER\_EMPTY\_BUCKET

* Info: Aktywator uruchamiany, gdy gracz opróżnia wiadro będące ExecutableItem. Uruchamia się również na przykład wtedy, gdy zalewasz blok wodą (waterlog) lub napełniasz kocioł tą cieczą.
* activatorFeatures: Zwykle wszystkie aktywatory mają wspólne funkcje, ale niektóre są dostępne tylko dla wybranych aktywatorów. W takim przypadku zostaną one wymienione tutaj.
  * [Block commands](/executableitems/configurations/activator-configuration/activators-features#p_b-blockcommands)
  * [DetailedBlocks](/executableitems/configurations/activator-configuration/activators-features#p_b-detailedblocks)
* Gdy ten aktywator zostanie uruchomiony, docelowym blokiem jest miejsce, w którym ma zostać umieszczona woda. Dzięki tej informacji możesz użyć SETBLOCK, aby w razie potrzeby zastąpić wodę czymś innym.

### PLAYER\_ENABLE\_FLY <CustomTag type="premium" />

* Info: Aktywator uruchamiany, gdy gracz **zaczyna** latać. Ten aktywator uruchamia się przez akcję „dwukrotnego naciśnięcia spacji przy posiadaniu uprawnienia do latania”.
  * Oznacza to, że nie uruchamia się, jeśli już latasz, a jedynie przez akcję zmiany stanu latania poprzez „dwukrotne naciśnięcie spacji”.
* Przykłady:
  * Lightning Takeoff – Po aktywacji lotu w miejscu gracza uderza niewielki piorun bez obrażeń, dla dramatycznego efektu.
  * Aerial Boost – Po rozpoczęciu lotu gracz otrzymuje tymczasowy efekt Speed III na 5 sekund, aby zasymulować potężny start.
  * Gale Force Wings – Po rozpoczęciu lotu silny podmuch wiatru odpycha wszystkie byty wokół gracza.

### PLAYER\_ENABLE\_GLIDE

* Info: Aktywator uruchamiany, gdy gracz zaczyna szybować. 

### PLAYER\_ENABLE\_SNEAK <CustomTag type="premium" />

* Info: Aktywator uruchamiany, gdy gracz zaczyna się skradać. 

### PLAYER\_ENABLE\_SPRINT <CustomTag type="premium" />

* Info: Aktywator uruchamiany, gdy gracz zaczyna sprintować.

### PLAYER\_ENABLE\_SWIM

* Info: Aktywator uruchamiany, gdy gracz zaczyna pływać (pływanie z wersji 1.13)

### PLAYER\_ENTER\_IN\_THEIR\_LAND <CustomTag type="premium" />

* Info: Aktywator uruchamiany, gdy wejdziesz na swój teren (land) lub na teren, na którym masz zaufanie (trusted) 
  * Obsługiwane pluginy:
    * Lands

### PLAYER\_ENTER\_IN\_THEIR\_PLOT <CustomTag type="premium" />

* Info: Aktywator uruchamiany, gdy wejdziesz na działkę (plot).
  * Obsługiwane pluginy:
    * PlotSquared 

### PLAYER\_EQUIP\_THE\_EI <CustomTag type="premium" />

* Info: Aktywator uruchamiany, gdy założysz element zbroi / umieścisz go w slocie zbroi.
  * `detailedSlots` może ograniczyć go do jednego slotu zbroi: 36 buty, 37 spodnie, 38 napierśnik, 39 hełm (slot, do którego trafia element), a dodatkowo -1 dla ręki, z której został wzięty.
  * <CustomTag type="version" version="1.21.3" /> Przedmiot z [equippable features](/executableitems/configurations/item-configuration/item-features#equippable-features-) trafia do `slot` tych funkcji, nawet jeśli nie jest to slot jego materiału: wyrzeźbiona dynia (carved pumpkin) z możliwością założenia na nogi liczy się jako spodnie (37). Przy kliknięciu prawym przyciskiem zostaje założony tylko wtedy, gdy jego `swappable` ma wartość true.
  * Uważaj! Plugin CMI może spowodować, że ten aktywator nie będzie działał, jeśli uprawnienie cmi.inventoryhat jest ustawione na true. Jeśli chcesz, aby ten aktywator działał, ustaw to uprawnienie na false. 
  * Dodatki Fabric mogą omijać ten aktywator.

### PLAYER\_EXPERIENCE\_CHANGE

* Info: Aktywator uruchamiany, gdy doświadczenie gracza zmienia się w naturalny sposób. 
  * Oznacza to, że ten aktywator nie uruchamia się przy zmianach doświadczenia wywołanych komendami. Wyjątkiem są komendy przywołujące orb doświadczenia, ponieważ sprawiają one, że doświadczenie zmienia się „naturalnie”.

### PLAYER\_FERTILIZE\_BLOCK <CustomTag type="premium" />

* Info: Aktywator uruchamiany, gdy gracz nawozi blok mączką kostną. 
* activatorFeatures: Zwykle wszystkie aktywatory mają wspólne funkcje, ale niektóre są dostępne tylko dla wybranych aktywatorów. W takim przypadku zostaną one wymienione tutaj.
  * [Block commands](/executableitems/configurations/activator-configuration/activators-features#p_b-blockcommands/executableitems/configurations/activator-configuration/activators-features#p_b-detailedblocks)
  * [DetailedBlocks](/executableitems/configurations/activator-configuration/activators-features#p_b-blockcommands/executableitems/configurations/activator-configuration/activators-features#p_b-detailedblocks)

### PLAYER\_FILL\_BUCKET

* Info: Aktywator uruchamiany, gdy gracz napełnia wiadro wodą lub lawą. 
  * Uważaj! Gdy ExecutableItem napełnia wiadro i zamienia się ono w „water\_bucket” lub „lava\_bucket”, przestaje być ExecutableItem, zamienia się w przedmiot z vanilli i nie można tego cofnąć.
* activatorFeatures: Zwykle wszystkie aktywatory mają wspólne funkcje, ale niektóre są dostępne tylko dla wybranych aktywatorów. W takim przypadku zostaną one wymienione tutaj.
  * [Block commands](/executableitems/configurations/activator-configuration/activators-features#p_b-blockcommands/executableitems/configurations/activator-configuration/activators-features#p_b-detailedblocks)
  * [DetailedBlocks](/executableitems/configurations/activator-configuration/activators-features#p_b-blockcommands/executableitems/configurations/activator-configuration/activators-features#p_b-detailedblocks)

### PLAYER\_FISH\_BLOCK <CustomTag type="premium" />

* Info: Aktywator uruchamiany, gdy gracz kliknie prawym przyciskiem myszy wędką, a spławik wędki znajduje się na bloku. 
  * Nie uruchamia się, gdy spławik nie jest na bloku. Jeśli chcesz, aby uruchamiał się w powietrzu, użyj aktywatora [PLAYER_FISH_NOTHING](/executableitems/configurations/activator-configuration/list-of-the-activators-for-executableitems#player_fish_nothing)
* activatorFeatures: Zwykle wszystkie aktywatory mają wspólne funkcje, ale niektóre są dostępne tylko dla wybranych aktywatorów. W takim przypadku zostaną one wymienione tutaj.
  * [Block commands](/executableitems/configurations/activator-configuration/activators-features#p_b-blockcommands/executableitems/configurations/activator-configuration/activators-features#p_b-detailedblocks)
  * [DetailedBlocks](/executableitems/configurations/activator-configuration/activators-features#p_b-blockcommands/executableitems/configurations/activator-configuration/activators-features#p_b-detailedblocks)

### PLAYER\_FISH\_ENTITY <CustomTag type="premium" />

* Uruchamia się, gdy gracz kliknie prawym przyciskiem myszy wędką, a spławik wędki zahaczy byt lub NPC z Citizens.
* activatorFeatures: Zwykle wszystkie aktywatory mają wspólne funkcje, ale niektóre są dostępne tylko dla wybranych aktywatorów. W takim przypadku zostaną one wymienione tutaj. 
  * [Entity commands](/executableitems/configurations/activator-configuration/activators-features#p_e-entitycommands/executableitems/configurations/activator-configuration/activators-features#p_e-detailedentities)
  * [DetailedEntities](/executableitems/configurations/activator-configuration/activators-features#p_e-entitycommands/executableitems/configurations/activator-configuration/activators-features#p_e-detailedentities)

### PLAYER\_FISH\_FISH <CustomTag type="premium" />

* Info: Aktywator uruchamiany, gdy gracz kliknie prawym przyciskiem myszy wędką, a spławik wędki złowi przedmiot w wodzie dzięki systemowi łupów z łowienia ryb. 
* activatorFeatures: Zwykle wszystkie aktywatory mają wspólne funkcje, ale niektóre są dostępne tylko dla wybranych aktywatorów. W takim przypadku zostaną one wymienione tutaj.
  * [Disable Drops](/executableitems/configurations/activator-configuration/activators-features#s_a_l-desactivedrops)
  * [Entity commands](/executableitems/configurations/activator-configuration/activators-features#p_e-entitycommands/executableitems/configurations/activator-configuration/activators-features#p_e-detailedentities)
  * [DetailedEntities](/executableitems/configurations/activator-configuration/activators-features#p_e-entitycommands/executableitems/configurations/activator-configuration/activators-features#p_e-detailedentities)

:::tip
Bytem, na który działa `entityCommands`, jest **złowiony przedmiot**. Użyj komendy bytu [CHANGE\_INTO\_ITEM](/tools-for-all-plugins-score/custom-commands/entity-commands#change_into_item), aby zamienić zdobycz w przedmiot z vanilli lub ExecutableItem, zobacz poradnik [Custom fishing loot](/executableitems/questions-or-guides/methods-or-template/custom-fishing-loot).
:::

### PLAYER\_FISH\_NOTHING <CustomTag type="premium" />

* Info: Aktywator uruchamiany, gdy gracz nic nie łowi, to znaczy spławik nie znajdował się ani na bloku, ani na bycie, ani na graczu.
* activatorFeatures: Zwykle wszystkie aktywatory mają wspólne funkcje, ale niektóre są dostępne tylko dla wybranych aktywatorów. W takim przypadku zostaną one wymienione tutaj.
  * [Entity commands](/executableitems/configurations/activator-configuration/activators-features#p_e-entitycommands/executableitems/configurations/activator-configuration/activators-features#p_e-detailedentities)
  * [DetailedEntities](/executableitems/configurations/activator-configuration/activators-features#p_e-entitycommands/executableitems/configurations/activator-configuration/activators-features#p_e-detailedentities)

### PLAYER\_FISH\_PLAYER <CustomTag type="premium" />

* Info: Aktywator uruchamiany, gdy gracz kliknie prawym przyciskiem myszy wędką, a spławik wędki zahaczy innego gracza (zwykle nazywanego targetem).
* activatorFeatures: Zwykle wszystkie aktywatory mają wspólne funkcje, ale niektóre są dostępne tylko dla wybranych aktywatorów. W takim przypadku zostaną one wymienione tutaj.
  * [Target commands](/executableitems/configurations/activator-configuration/activators-features#p_t-targetcommands)

### PLAYER\_FISH\_XIAOMOMI\_FISH <CustomTag type="premium" />

* Info: Aktywator uruchamiany, gdy gracz pomyślnie złowi coś za pomocą pluginu CustomFishing (dawniej znanego jako Xiaomomi Fish). Ten aktywator wymaga zainstalowania na serwerze [pluginu CustomFishing](https://modrinth.com/plugin/customfishing).
* activatorFeatures: Zwykle wszystkie aktywatory mają wspólne funkcje, ale niektóre są dostępne tylko dla wybranych aktywatorów. W takim przypadku zostaną one wymienione tutaj.
  * [Entity commands](/executableitems/configurations/activator-configuration/activators-features#p_e-entitycommands/executableitems/configurations/activator-configuration/activators-features#p_e-detailedentities)
  * [DetailedEntities](/executableitems/configurations/activator-configuration/activators-features#p_e-entitycommands/executableitems/configurations/activator-configuration/activators-features#p_e-detailedentities)
* Dostępne placeholdery:
  * `%result%` - Wynik łowienia (np. SUCCESS, FAILURE itd.)
  * `%fish_hook%` - Nazwa użytego haczyka
  * `%loot%` - ID złowionego łupu
* Przykłady:
  * Custom Fishing Rewards – Po złowieniu rzadkiej ryby za pomocą CustomFishing przyznaj graczowi dodatkowe doświadczenie lub specjalną nagrodę w postaci waluty.
  * Lucky Catch – Podczas udanego łowienia określoną wędką istnieje szansa na otrzymanie dodatkowych niestandardowych przedmiotów z pluginu CustomFishing.
  * Fishing Skill Progression – Śledź udane połowy i zwiększaj poziomy umiejętności łowienia gracza w zależności od rzadkości złowionych ryb.

:::info
Ten aktywator działa tylko wtedy, gdy masz zainstalowany plugin **CustomFishing**. Integruje się z FishingResultEvent z CustomFishing, aby zapewnić rozbudowane mechaniki łowienia.
:::

### PLAYER\_HARVEST\_BLOCK

* Info: Aktywator uruchamiany, gdy gracz zbiera plon z bloku
* activatorFeatures: Zwykle wszystkie aktywatory mają wspólne funkcje, ale niektóre są dostępne tylko dla wybranych aktywatorów. W takim przypadku zostaną one wymienione tutaj. 
  * [Block commands](/executableitems/configurations/activator-configuration/activators-features#p_b-blockcommands/executableitems/configurations/activator-configuration/activators-features#p_b-detailedblocks)
  * [DetailedBlocks](/executableitems/configurations/activator-configuration/activators-features#p_b-blockcommands/executableitems/configurations/activator-configuration/activators-features#p_b-detailedblocks)
* Przykłady:
  * Podczas zbierania plonów z krzaka słodkich jagód prawym przyciskiem myszy istnieje 10% szans, że krzak ugryzie w odpowiedzi, zadając pół serca obrażeń, ale dając graczowi Strength I na 5 sekund jako efekt „smaku krwi”.
  * Bountiful Touch – Podczas zbierania plonów istnieje 15% szans na natychmiastowe ponowne zasadzenie ich w pełni dorosłych, co pozwala na ciągłą uprawę.
  * Mystic Bloom – Podczas zbierania kwiatu istnieje 5% szans, że wypadnie z niego losowy zaklęty przedmiot przepełniony energią natury.

### PLAYER\_HIT\_ENTITY <CustomTag type="premium" />

* Info: Aktywator uruchamiany, gdy gracz uderza byt.
  * Ten aktywator działa tylko wtedy, gdy zadawane są obrażenia, to znaczy gracz faktycznie uderzył byt. Jeśli chcesz, aby działał przy kliknięciu bytu, użyj [PLAYER_CLICK_ON_ENTITY](/executableitems/configurations/activator-configuration/list-of-the-activators-for-executableitems#player_click_on_entity)
* activatorFeatures: Zwykle wszystkie aktywatory mają wspólne funkcje, ale niektóre są dostępne tylko dla wybranych aktywatorów. W takim przypadku zostaną one wymienione tutaj.
  * [Entity commands](/executableitems/configurations/activator-configuration/activators-features#p_e-entitycommands/executableitems/configurations/activator-configuration/activators-features#p_e-detailedentities)
  * [DetailedEntities](/executableitems/configurations/activator-configuration/activators-features#p_e-entitycommands/executableitems/configurations/activator-configuration/activators-features#p_e-detailedentities)
  * [DetailedDamageCauses](/executableitems/configurations/activator-configuration/activators-features#s_a_l-detaileddamagecauses)

### PLAYER\_HIT\_PLAYER

* Info: Aktywator uruchamiany, gdy gracz uderza innego gracza (zwykle nazywanego targetem).
  * Ten aktywator działa tylko wtedy, gdy zadawane są obrażenia, to znaczy gracz faktycznie uderzył drugiego gracza. Jeśli chcesz, aby działał przy kliknięciu gracza, użyj [PLAYER_CLICK_ON_PLAYER](/executableitems/configurations/activator-configuration/list-of-the-activators-for-executableitems#player_click_on_player)
* activatorFeatures: Zwykle wszystkie aktywatory mają wspólne funkcje, ale niektóre są dostępne tylko dla wybranych aktywatorów. W takim przypadku zostaną one wymienione tutaj.
  * [DetailedDamageCauses](/executableitems/configurations/activator-configuration/activators-features#s_a_l-detaileddamagecauses)
  * [Target commands](/executableitems/configurations/activator-configuration/activators-features#p_t-targetcommands)

### PLAYER\_INPUT <CustomTag type="premium" /> <CustomTag type="version" version="1.21.3" />

* Info: Aktywator uruchamiany, gdy gracz naciśnie klawisz. (do przodu, do tyłu, w lewo, w prawo, skok, sprint, skradanie)

### PLAYER\_ITEM\_BREAK <CustomTag type="premium" />

* Info: Aktywator uruchamiany, gdy gracz niszczy ExecutableItem, tracąc całą jego wytrzymałość. 

### PLAYER\_JUMP <CustomTag type="premium" />

* Info: Aktywator uruchamiany, gdy gracz skacze.
  * <CustomTag type="version" version="1.21.2" /> może się uruchomić, nawet jeśli gracz próbował skoczyć w powietrzu.

### PLAYER\_KICK

* Info: Aktywator uruchamiany, gdy gracz zostaje wyrzucony z serwera (kick) 

### PLAYER\_KILL\_ENTITY <CustomTag type="premium" />

* Info: Aktywator uruchamiany, gdy gracz zabija byt lub NPC z Citizens. 
* activatorFeatures: Zwykle wszystkie aktywatory mają wspólne funkcje, ale niektóre są dostępne tylko dla wybranych aktywatorów. W takim przypadku zostaną one wymienione tutaj.
  * [Entity commands](/executableitems/configurations/activator-configuration/activators-features#p_e-entitycommands/executableitems/configurations/activator-configuration/activators-features#p_e-detailedentities)
  * [DetailedEntities](/executableitems/configurations/activator-configuration/activators-features#p_e-entitycommands/executableitems/configurations/activator-configuration/activators-features#p_e-detailedentities)
  * [Disable Drops](/executableitems/configurations/activator-configuration/activators-features#s_a_l-desactivedrops)

### PLAYER\_KILL\_PLAYER <CustomTag type="premium" />

* Info: Aktywator uruchamiany, gdy gracz zabija innego gracza (zwykle nazywanego targetem).
* activatorFeatures: Zwykle wszystkie aktywatory mają wspólne funkcje, ale niektóre są dostępne tylko dla wybranych aktywatorów. W takim przypadku zostaną one wymienione tutaj.
  * [Disable Drops](/executableitems/configurations/activator-configuration/activators-features#s_a_l-desactivedrops)
  * [Target commands](/executableitems/configurations/activator-configuration/activators-features#p_t-targetcommands)

### PLAYER\_LAUNCH\_PROJECTILE

* Info: Aktywator uruchamiany, gdy gracz wystrzeliwuje pocisk. 
* activatorFeatures: Zwykle wszystkie aktywatory mają wspólne funkcje, ale niektóre są dostępne tylko dla wybranych aktywatorów. W takim przypadku zostaną one wymienione tutaj.
  * [Entity commands](/executableitems/configurations/activator-configuration/activators-features#p_e-entitycommands/executableitems/configurations/activator-configuration/activators-features#p_e-detailedentities)
  * [DetailedEntities](/executableitems/configurations/activator-configuration/activators-features#p_e-entitycommands/executableitems/configurations/activator-configuration/activators-features#p_e-detailedentities)

### PLAYER\_LEAVE\_THEIR\_LAND

* Info: Aktywator uruchamiany, gdy opuścisz swój teren (land) lub teren, na którym masz zaufanie (trusted) 
  * Obsługiwane pluginy:
    * Lands

### PLAYER\_LEAVE\_THEIR\_PLOT <CustomTag type="premium" />

* Info: Aktywator uruchamiany, gdy opuścisz działkę (plot).
  * Obsługiwane pluginy:
    * PlotSquared 

### PLAYER\_LEFT\_CLICK

* Info: Aktywator uruchamiany, gdy gracz kliknie przedmiotem lewym przyciskiem myszy. 
* activatorFeatures: Zwykle wszystkie aktywatory mają wspólne funkcje, ale niektóre są dostępne tylko dla wybranych aktywatorów. W takim przypadku zostaną one wymienione tutaj.
  * [TypeTarget](/executableitems/configurations/activator-configuration/activators-features#s_a_l-typetarget)
  * Jeśli typeTarget: ONLY\_BLOCK, te funkcje będą dostępne.
    * [blockCommands](/executableitems/configurations/activator-configuration/activators-features#p_b-blockcommands) : Aby napisać [block commands](../../../tools-for-all-plugins-score/custom-commands/block-commands.md)
    * [DetailedBlocks](/executableitems/configurations/activator-configuration/activators-features#p_b-blockcommands/executableitems/configurations/activator-configuration/activators-features#p_b-detailedblocks)

### PLAYER\_MEND\_THE\_EI

* Info: Aktywator uruchamiany, gdy gracz naprawia ExecutableItem za pomocą zaklęcia mending. 

### PLAYER\_OPEN\_INVENTORY

* Info: Aktywator uruchamiany, gdy gracz otwiera ekwipunki, ale **NIE swój własny ekwipunek**. 

:::info
Obecnie nie można wykryć, kiedy gracz otwiera **swój własny** ekwipunek, ponieważ dzieje się to wyłącznie po stronie klienta. 

Zdarzenie jest uruchamiane tylko wtedy, gdy ktoś zmusi gracza do otwarcia ekwipunku lub gdy gracz otworzy ekwipunki niestandardowe, blokowe lub kupieckie.
:::

### PLAYER\_PICKUP\_THE\_EI <CustomTag type="premium" />

* Info: Aktywator uruchamiany, gdy gracz podnosi ExecutableItem. 

### PLAYER\_PORTAL

* Info: Aktywator uruchamiany, gdy gracz korzysta z portalu.

### PLAYER\_RECEIVE\_EFFECT <CustomTag type="premium" />

* Info: Aktywator uruchamiany, gdy gracz otrzymuje efekt mikstury. 
* activatorFeatures: Zwykle wszystkie aktywatory mają wspólne funkcje, ale niektóre są dostępne tylko dla wybranych aktywatorów. W takim przypadku zostaną one wymienione tutaj.
  * [DetailedEffects](/executableitems/configurations/activator-configuration/activators-features#s_a_l-detailedeffects)

### PLAYER\_RECEIVE\_HIT\_BY\_ENTITY <CustomTag type="premium" />

* Info: Aktywator uruchamiany, gdy gracz zostaje uderzony przez byt. 
* activatorFeatures: Zwykle wszystkie aktywatory mają wspólne funkcje, ale niektóre są dostępne tylko dla wybranych aktywatorów. W takim przypadku zostaną one wymienione tutaj.
  * [Entity commands](/executableitems/configurations/activator-configuration/activators-features#p_e-entitycommands/executableitems/configurations/activator-configuration/activators-features#p_e-detailedentities)
  * [DetailedEntities](/executableitems/configurations/activator-configuration/activators-features#p_e-entitycommands/executableitems/configurations/activator-configuration/activators-features#p_e-detailedentities)
  * [DetailedDamageCauses](/executableitems/configurations/activator-configuration/activators-features#s_a_l-detaileddamagecauses)

### PLAYER\_RECEIVE\_HIT\_BY\_PLAYER <CustomTag type="premium" />

* Info: Aktywator uruchamiany, gdy gracz zostaje uderzony przez innego gracza (zwykle nazywanego targetem).
* activatorFeatures: Zwykle wszystkie aktywatory mają wspólne funkcje, ale niektóre są dostępne tylko dla wybranych aktywatorów. W takim przypadku zostaną one wymienione tutaj.
  * [DetailedDamageCauses](/executableitems/configurations/activator-configuration/activators-features#s_a_l-detaileddamagecauses)
  * [Target commands](/executableitems/configurations/activator-configuration/activators-features#p_t-targetcommands)

### PLAYER\_RECEIVE\_HIT\_GLOBAL <CustomTag type="premium" />

* Info: Aktywator uruchamiany, gdy gracz zostaje uderzony. 
* activatorFeatures: Zwykle wszystkie aktywatory mają wspólne funkcje, ale niektóre są dostępne tylko dla wybranych aktywatorów. W takim przypadku zostaną one wymienione tutaj.
  * [DetailedDamageCauses](/executableitems/configurations/activator-configuration/activators-features#s_a_l-detaileddamagecauses)

### PLAYER\_REGAIN\_HEALTH

* Info: Aktywator uruchamiany, gdy gracz odzyskuje zdrowie w sposób naturalny.

### PLAYER\_RESPAWN <CustomTag type="premium" />

* Info: Aktywator uruchamiany, gdy gracz się odradza.
  * Jak zawsze, wszystkie aktywatory ExecutableItem działają, gdy gracz ma przedmiot w ekwipunku, więc jeśli gracz odrodzi się bez tego przedmiotu w ekwipunku, ten aktywator się nie uruchomi.

### PLAYER\_RIGHT\_CLICK

* Info: Aktywator uruchamiany, gdy gracz kliknie przedmiotem prawym przyciskiem myszy. 
  * Z powodu ograniczeń Spigot ten aktywator uruchomi się tylko wtedy, gdy masz w ręku jakiś przedmiot (dowolny).
* Funkcje niestandardowe tego aktywatora:
  * [typeTarget](/executableitems/configurations/activator-configuration/activators-features#s_a_l-typetarget) : Aby określić typ kliknięcia (ONLY\_AIR, ONLY\_BLOCK, NO\_TYPE\_TARGET)
  * Jeśli typeTarget: ONLY\_BLOCK, te funkcje będą dostępne:
    * [blockCommands](/executableitems/configurations/activator-configuration/activators-features#p_b-blockcommands) : Aby napisać [block commands](../../../tools-for-all-plugins-score/custom-commands/block-commands.md)
    * [detailedBlocks](/executableitems/configurations/activator-configuration/activators-features#p_b-detailedblocks) : Aby określić, które typy bloków są prawidłowe

### PLAYER\_RIPTIDE

* Info: Aktywator uruchamiany, gdy gracz używa riptide.

### PLAYER\_SELECT\_THE\_EI <CustomTag type="premium" />

* Info: Aktywator uruchamiany, gdy gracz wybiera ExecutableItem na pasku szybkiego dostępu, to znaczy zaczyna trzymać go w głównej ręce. 

### PLAYER\_SHEAR\_ENTITY <CustomTag type="premium" />

* Info: Aktywator uruchamiany, gdy gracz strzyże byt. 
* activatorFeatures: Zwykle wszystkie aktywatory mają wspólne funkcje, ale niektóre są dostępne tylko dla wybranych aktywatorów. W takim przypadku zostaną one wymienione tutaj.
  * [Entity commands](/executableitems/configurations/activator-configuration/activators-features#p_e-entitycommands/executableitems/configurations/activator-configuration/activators-features#p_e-detailedentities)
  * [DetailedEntities](/executableitems/configurations/activator-configuration/activators-features#p_e-entitycommands/executableitems/configurations/activator-configuration/activators-features#p_e-detailedentities)

### PLAYER\_SHIELD\_BREAK\_BY\_PLAYER <CustomTag type="premium" />

* Info: Aktywator uruchamiany, gdy tarcza gracza zostaje zniszczona przez innego gracza (zwykle nazywanego targetem).
* activatorFeatures: Zwykle wszystkie aktywatory mają wspólne funkcje, ale niektóre są dostępne tylko dla wybranych aktywatorów. W takim przypadku zostaną one wymienione tutaj.
  * [Target commands](/executableitems/configurations/activator-configuration/activators-features#p_t-targetcommands)

### PLAYER\_SPAWN\_CHANGE

* Info: Aktywator uruchamiany, gdy punkt odrodzenia gracza zostaje zmieniony. 

### PLAYER\_SWAPHAND\_THE\_EI

* Info: Aktywator uruchamiany, gdy gracz zamienia ExecutableItem między rękami (swaphand). Chodzi o skrót przenoszący przedmiot z głównej ręki do drugiej ręki i odwrotnie. 

### PLAYER\_TARGETED\_BY\_AN\_ENTITY <CustomTag type="premium" />

* Info: Aktywator uruchamiany, gdy byt obiera gracza za cel. 
* activatorFeatures: Zwykle wszystkie aktywatory mają wspólne funkcje, ale niektóre są dostępne tylko dla wybranych aktywatorów. W takim przypadku zostaną one wymienione tutaj.
  * [Entity commands](/executableitems/configurations/activator-configuration/activators-features#p_e-entitycommands/executableitems/configurations/activator-configuration/activators-features#p_e-detailedentities)
  * [DetailedEntities](/executableitems/configurations/activator-configuration/activators-features#p_e-entitycommands/executableitems/configurations/activator-configuration/activators-features#p_e-detailedentities)

### PLAYER\_TRAMPLE\_CROP

* Info: Aktywator uruchamiany, gdy gracz tratuje uprawę. 
* activatorFeatures: Zwykle wszystkie aktywatory mają wspólne funkcje, ale niektóre są dostępne tylko dla wybranych aktywatorów. W takim przypadku zostaną one wymienione tutaj.
  * [Block commands
    ](/executableitems/configurations/activator-configuration/activators-features#p_b-blockcommands/executableitems/configurations/activator-configuration/activators-features#p_b-detailedblocks)
  * [DetailedBlocks](/executableitems/configurations/activator-configuration/activators-features#p_b-blockcommands/executableitems/configurations/activator-configuration/activators-features#p_b-detailedblocks)

### PLAYER\_UNEQUIP\_THE\_EI <CustomTag type="premium" />

* Info: Aktywator uruchamiany, gdy gracz zdejmuje ExecutableItem. 
  * `detailedSlots` może ograniczyć go do jednego slotu zbroi: 36 buty, 37 spodnie, 38 napierśnik, 39 hełm (slot, z którego pochodzi element).
  * Uważaj! Plugin CMI może spowodować, że ten aktywator nie będzie działał, jeśli uprawnienie cmi.inventoryhat jest ustawione na true. Jeśli chcesz, aby ten aktywator działał, ustaw to uprawnienie na false.
  * Dodatki Fabric mogą omijać ten aktywator.

### PLAYER\_WALK <CustomTag type="premium" />

* Info: Aktywator uruchamiany, gdy gracz chodzi. 
  * Ten aktywator jest uruchamiany w każdym ticku, w którym gracz chodzi, więc jest bardzo kosztowny dla wydajności, używaj go ostrożnie. Możesz dodać funkcję use cooldown, aby zmniejszyć jego wpływ.

### PLAYER\_WRITE\_COMMAND <CustomTag type="premium" />

* Info: Aktywator uruchamiany, gdy gracz wpisuje / wprowadza komendę. 
* activatorFeatures: Zwykle wszystkie aktywatory mają wspólne funkcje, ale niektóre są dostępne tylko dla wybranych aktywatorów. W takim przypadku zostaną one wymienione tutaj.
  * [DetailedCommands](/executableitems/configurations/activator-configuration/activators-features#s_a_l-detailedcommands)

### PROJECTILE\_ENTER\_IN\_LIQUID <CustomTag type="premium" />

* Info: Aktywator uruchamiany, gdy wystrzelony przez gracza pocisk wpada do wody.
* activatorFeatures: Zwykle wszystkie aktywatory mają wspólne funkcje, ale niektóre są dostępne tylko dla wybranych aktywatorów. W takim przypadku zostaną one wymienione tutaj.
  * [Block commands](/executableitems/configurations/activator-configuration/activators-features#p_b-blockcommands/executableitems/configurations/activator-configuration/activators-features#p_b-detailedblocks)
  * [DetailedBlocks](/executableitems/configurations/activator-configuration/activators-features#p_b-blockcommands/executableitems/configurations/activator-configuration/activators-features#p_b-detailedblocks)
  * [Must Be A Projectile Launch With The Same EI](/executableitems/configurations/activator-configuration/activators-features#s_a_l-mustbeaprojectilelaunchwiththesameei)

### PROJECTILE\_HIT\_BLOCK <CustomTag type="premium" />

* Info: Aktywator uruchamiany, gdy pocisk wystrzelony przez gracza uderza w blok. 
* activatorFeatures: Zwykle wszystkie aktywatory mają wspólne funkcje, ale niektóre są dostępne tylko dla wybranych aktywatorów. W takim przypadku zostaną one wymienione tutaj.
  * [Block commands](/executableitems/configurations/activator-configuration/activators-features#p_b-blockcommands/executableitems/configurations/activator-configuration/activators-features#p_b-detailedblocks)
  * [DetailedBlocks](/executableitems/configurations/activator-configuration/activators-features#p_b-blockcommands/executableitems/configurations/activator-configuration/activators-features#p_b-detailedblocks)
  * [Must Be A Projectile Launch With The Same EI](/executableitems/configurations/activator-configuration/activators-features#s_a_l-mustbeaprojectilelaunchwiththesameei)

### PROJECTILE\_HIT\_ENTITY <CustomTag type="premium" />

* Info: Aktywator uruchamiany, gdy pocisk wystrzelony przez gracza uderza w byt. \
  Uważaj, nie uruchamia się, gdy pocisk trafia w gracza (do tego użyj PROJECTILE\_HIT\_PLAYER).
* activatorFeatures: Zwykle wszystkie aktywatory mają wspólne funkcje, ale niektóre są dostępne tylko dla wybranych aktywatorów. W takim przypadku zostaną one wymienione tutaj.
  * [Entity commands](/executableitems/configurations/activator-configuration/activators-features#p_e-entitycommands/executableitems/configurations/activator-configuration/activators-features#p_e-detailedentities)
  * [DetailedEntities](/executableitems/configurations/activator-configuration/activators-features#p_e-entitycommands/executableitems/configurations/activator-configuration/activators-features#p_e-detailedentities)
  * [Must Be A Projectile Launch With The Same EI](/executableitems/configurations/activator-configuration/activators-features#s_a_l-mustbeaprojectilelaunchwiththesameei)

### PROJECTILE\_HIT\_PLAYER

* Info: Aktywator uruchamiany, gdy pocisk wystrzelony przez gracza uderza w innego gracza (zwykle nazywanego targetem).
* activatorFeatures: Zwykle wszystkie aktywatory mają wspólne funkcje, ale niektóre są dostępne tylko dla wybranych aktywatorów. W takim przypadku zostaną one wymienione tutaj.
  * [Target commands](/executableitems/configurations/activator-configuration/activators-features#p_t-targetcommands)
  * [Must Be A Projectile Launch With The Same EI](/executableitems/configurations/activator-configuration/activators-features#s_a_l-mustbeaprojectilelaunchwiththesameei)

### CUSTOM\_TRIGGER

* Info: Aktywator, który można uruchomić za pomocą komendy lub zaplanować. 
  * Ten aktywator jest wspólny dla wszystkich pluginów, dlatego jest opisany na stronie [Custom triggers](/tools-for-all-plugins-score/custom-triggers)

### EI\_CLICK\_ON\_ANOTHER\_INVENTORY\_ITEM 

* Info: Aktywator uruchamiany, gdy ExecutableItem zostaje umieszczony na innym przedmiocie w ekwipunku.

### EI\_CLICKED\_BY\_ANOTHER\_INVENTORY\_ITEM

* Info: Aktywator uruchamiany, gdy przedmiot zostaje umieszczony na ExecutableItem w ekwipunku.

### EI\_ENTER\_IN\_THE\_PLAYER\_INVENTORY <CustomTag type="premium" />

* Info: Aktywator uruchamiany, gdy ExecutableItem trafia do ekwipunku gracza.
  * Jeśli używasz innego pluginu zarządzającego wydawaniem przedmiotów i ExecutableItem zostanie wydany, a ten aktywator się nie uruchomi, skontaktuj się z ich supportem i poproś o wywołanie tej metody.
  * Przesunięcia wewnątrz ekwipunku również się liczą: zamiana z drugą ręką (klawisz F), zamiana klawiszem numerycznym oraz, na serwerach Paper, pick block / pick item (środkowy przycisk myszy). Dla takich przesunięć EI\_LEAVE\_THE\_PLAYER\_INVENTORY zawsze uruchamia się przed tym aktywatorem.

### EI\_LEAVE\_THE\_PLAYER\_INVENTORY <CustomTag type="premium" />

* Info: Aktywator uruchamiany, gdy przedmiot opuszcza ekwipunek gracza.
  * Do prawidłowego działania tego aktywatora wymagany jest ProtocolLib. 

### INVENTORY\_CLICK <CustomTag type="premium" />

* Info: Aktywator uruchamiany, gdy gracz klika przedmiot w swoim ekwipunku. 
* activatorFeatures: Zwykle wszystkie aktywatory mają wspólne funkcje, ale niektóre są dostępne tylko dla wybranych aktywatorów. W takim przypadku zostaną one wymienione tutaj.
  * [DetailedClick](/executableitems/configurations/activator-configuration/activators-features#s_a_l-detailedclick)

### LOOP <CustomTag type="premium" />

* Info: Aktywator uruchamiany cyklicznie, dopóki przedmiot znajduje się w ekwipunku gracza. To w zasadzie pętla, która uruchamia komendy co \<delay> \<seconds/ticks>, w zależności od konfiguracji tego aktywatora.
* Gdy warunek aktywatora LOOP nie jest spełniony, domyślny komunikat o błędzie (`You can't activate this item > invalid condition`) nie jest wysyłany: gracz niczego nie aktywował. Niestandardowy komunikat (`{theCondition}Msg`) nadal jest wysyłany.
* Aby uzyskać bonus, gdy noszonych jest kilka elementów, użyj zamiast LOOP [sets](/executableitems/configurations/sets-configuration).
* activatorFeatures: Zwykle wszystkie aktywatory mają wspólne funkcje, ale niektóre są dostępne tylko dla wybranych aktywatorów. W takim przypadku zostaną one wymienione tutaj.
  * [Delay](/executableitems/configurations/activator-configuration/activators-features#s_a_l-delay-and-delaytick)
