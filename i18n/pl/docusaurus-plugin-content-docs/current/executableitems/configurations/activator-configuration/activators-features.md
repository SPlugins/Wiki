---
description: >-
  Opcje aktywatorów w ExecutableItems: sloty, auto update item, warunki,
  cooldowny i funkcje zależne od typu aktywatora do tworzenia przedmiotów.
source_hash: c1b2157347497341
translated_at: '2026-12-08T13:58:25.080Z'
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


# Funkcje aktywatorów

Wszystkie te funkcje znajdują się wewnątrz aktywatora. Przypominamy, że aktywatory pozwalają wykonywać niestandardowe akcje na twoim ExecutableItem: mogą mieć warunki, uruchamiać komendy, mieć cooldown itd.

Funkcje premium są oznaczone tagiem: <CustomTag type="premium" />

## Ogólne funkcje aktywatora

<GeneralActivatorsFeatures />

## Funkcje aktywatorów EI

### Detailed slots

* Info: Lista liczb całkowitych, które reprezentują sloty ekwipunku, w których aktywator będzie mógł działać. Oznacza to, że jeśli zdarzenie wystąpi w slocie, którego tu nie ma, aktywator nie zostanie uruchomiony. 

![](https://media.ssomar.com/m/docs-img-slots-info.png)
* Przykład:

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    detailedSlots:
  - -1 # Slot for mainhand, this is not a static slot but having it on mainhand
  - 40 # This is a static slot, it represents the offhand slot.
```

### Auto update item

* Info: Ta funkcja aktywatora sprawia, że przedmiot jest aktualizowany w jednej z funkcji z listy. Uważaj! Może to być zbędne, zależnie od tego, co chcesz osiągnąć. Niektóre rzeczy aktualizują się automatycznie, na przykład komendy w aktywatorze, warunki, cooldown itd. są aktualizowane automatycznie bez tej funkcji. 
* Ta funkcja dotyczy głównie wizualnych aspektów przedmiotu. Jeśli więc kiedyś stworzyłeś ExecutableItem z id\:ex\_sword o nazwie wyświetlanej „\&dExcalibur” i rozdałeś ten przedmiot wszystkim graczom, a teraz chcesz, aby wszystkie ExecutableItems „ex\_sword” miały nową nazwę wyświetlaną „\&eEpic Sword”, musisz włączyć tę funkcję w jednym z aktywatorów przedmiotu. Włączasz funkcję (autoUpdateItem) + funkcję aktualizacji nazwy (updateName).
* Żeby było jasne: ta funkcja nadpisze bieżącą wartość, zależnie od włączonych opcji, aktualną wartością z pliku konfiguracji, i jest używana tylko do funkcji wizualnych. Nie jest potrzebna przy zwykłych zmianach, które nie dotyczą opcji tej funkcji.
  * `autoUpdateItem`: Wartość logiczna określająca, czy ta funkcja jest włączona dla aktywatora.
  * `updateName`: Wartość logiczna do aktualizacji nazwy wyświetlanej ExecutableItem. Jeśli ma wartość true, nadpisze bieżącą nazwę wyświetlaną przedmiotu aktualną/zaktualizowaną nazwą przedmiotu ustawioną w pliku konfiguracji ExecutableItem.
  * `updateLore`: Wartość logiczna do aktualizacji lore ExecutableItem. Jeśli ma wartość true, nadpisze bieżące lore przedmiotu aktualnym/zaktualizowanym lore ustawionym w pliku konfiguracji ExecutableItem.
  * `updateDurability`: Wartość logiczna do aktualizacji bieżącej wytrzymałości ExecutableItem. Jeśli ma wartość true, nadpisze bieżącą wytrzymałość przedmiotu aktualną/zaktualizowaną wytrzymałością ustawioną w pliku konfiguracji ExecutableItem.
  * `updateAttributes`: Wartość logiczna do aktualizacji wszystkich atrybutów ExecutableItem. Jeśli ma wartość true, nadpisze bieżące atrybuty przedmiotu aktualnymi/zaktualizowanymi atrybutami ustawionymi w pliku konfiguracji ExecutableItem.
  * `updateEnchants`: Wartość logiczna do aktualizacji zaklęć ExecutableItem. Jeśli ma wartość true, nadpisze bieżące zaklęcia przedmiotu aktualnymi/zaktualizowanymi zaklęciami ustawionymi w pliku konfiguracji ExecutableItem.
  * `updateCustomModelData`: Wartość logiczna do aktualizacji wartości custom model data ExecutableItem. Jeśli ma wartość true, nadpisze bieżące custom model data przedmiotu aktualną/zaktualizowaną wartością customModelData ustawioną w pliku konfiguracji ExecutableItem.
  * `updateArmorSettings`: Wartość logiczna do aktualizacji ustawień zbroi ExecutableItem. Jeśli ma wartość true, nadpisze bieżące ustawienia zbroi przedmiotu aktualnymi/zaktualizowanymi ustawieniami zbroi z pliku konfiguracji ExecutableItem, np. (kolor zbroi).
  * `updateMaterial`: Wartość logiczna do aktualizacji materiału ExecutableItem. Jeśli ma wartość true, nadpisze bieżący materiał przedmiotu aktualnym/zaktualizowanym materiałem ustawionym w pliku konfiguracji ExecutableItem.
  * `updateHiders`: Wartość logiczna do aktualizacji konfiguracji hiderów ExecutableItem. Jeśli ma wartość true, nadpisze bieżącą konfigurację hiderów aktualną/zaktualizowaną konfiguracją hiderów z pliku konfiguracji ExecutableItem.
  * `updateEquippable`: Wartość logiczna do aktualizacji konfiguracji hiderów ExecutableItem. Jeśli ma wartość true, nadpisze bieżący komponent equippable przedmiotu aktualną/zaktualizowaną konfiguracją equippable z pliku konfiguracji ExecutableItem.
* Przykład:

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

* Info: Możesz używać tych warunków we wszystkich typach aktywatorów
* [World conditions](/tools-for-all-plugins-score/custom-conditions/world-conditions.md)

### placeholdersConditions

* Info: Możesz używać tych warunków we wszystkich typach aktywatorów
* [PlaceholdersConditions](/tools-for-all-plugins-score/custom-conditions/placeholder-conditions.md)

### itemConditions

* Info: Możesz używać tych warunków we wszystkich typach aktywatorów
* [Item conditions](/tools-for-all-plugins-score/custom-conditions/item-conditions.md)


### otherEICooldowns

* Info: Ta funkcja pozwala nałożyć cooldown gracza na wybrane ExecutableItems i opcjonalnie na wybrane aktywatory. 
  * `executableItem`: ID ExecutableItem, na który chcesz nałożyć cooldown.
  * `activators`: Lista ciągów znaków, które są ID aktywatorów, na które chcesz nałożyć cooldown w podanym ExecutableItem. Jeśli żaden nie zostanie wybrany, cooldown zostanie nałożony na wszystkie aktywatory podanego ExecutableItem.
  * `cooldown`: Wartość całkowita, która określa czas trwania nakładanego cooldownu.
  * `isCooldownInTicks`: Wartość logiczna określająca, czy wartość cooldownu jest podana w sekundach, czy w tickach. (20 ticków = 1 sekunda)
* Wskazówki:
  * Możesz podać ExecutableItem, który sam uruchamia tę funkcję. Na przykład, jeśli chcesz, aby jeden aktywator nakładał cooldown na inny aktywator w tym samym przedmiocie.
  * Innym pomysłem może być nałożenie cooldownu na wszystkie przedmioty związane z obrażeniami, jeśli użyjesz jednego z nich.
  * Kolejnym przykładem jest użycie tej funkcji, aby pozwolić graczowi wybrać jeden z kilku ExecutableItems: gdy wybierze jeden i go uruchomi, nie może użyć ani wybranego, bo jest na cooldownie, ani pozostałych, bo również są na cooldownie.
* Przykład:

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


## Funkcje zależne od typu aktywatora

Aby łatwiej zrozumieć, w których aktywatorach działają poszczególne funkcje, stworzymy 4 kategorie grupujące aktywatory. Jeśli więc przy jakiejś funkcji pojawi się jedna z tych kategorii, będziesz wiedzieć, że funkcja działa we wszystkich aktywatorach z tej kategorii.  

* <CustomTag type="player_block" />: Opisuje aktywatory obejmujące gracza, który uruchomił ExecutableItem, oraz blok zaangażowany w aktywator. Skrót \[P\_B]
  * PLAYER\_ALL\_CLICK (z funkcją typeTarget: ONLY\_BLOCK)
  * PLAYER\_BLOCK\_BREAK <CustomTag type="premium" compact />
  * PLAYER\_BLOCK\_PLACE <CustomTag type="premium" compact />
  * PLAYER\_BRUSH\_BLOCK <CustomTag type="premium" compact />
  * PLAYER\_FERTILIZE\_BLOCK <CustomTag type="premium" compact />
  * PLAYER\_FISH\_BLOCK <CustomTag type="premium" compact />
  * PLAYER\_HARVEST\_BLOCK
  * PLAYER\_LEFT\_CLICK (z funkcją typeTarget: ONLY\_BLOCK)
  * PLAYER\_RIGHT\_CLICK (z funkcją typeTarget: ONLY\_BLOCK)
  * PROJECTILE\_HIT\_BLOCK <CustomTag type="premium" compact />
  * Itd., więcej informacji w [Activators info](list-of-the-activators)
* <CustomTag type="player_entity" />: Opisuje aktywatory obejmujące gracza, który uruchomił ExecutableItem, oraz byt zaangażowany w aktywator. Skrót \[P\_E]
  * PLAYER\_BLOCK\_HIT\_OF\_ENTITY <CustomTag type="premium" compact />
  * PLAYER\_BUCKET\_ENTITY
  * PLAYER\_CLICK\_ON\_ENTITY <CustomTag type="premium" compact />
  * PLAYER\_CUSTOM\_LAUNCH (bytem jest wystrzeliwany pocisk) <CustomTag type="premium" compact />
  * PLAYER\_DISMOUNT <CustomTag type="premium" compact />
  * PLAYER\_FISH\_ENTITY <CustomTag type="premium" compact />
  * PLAYER\_HIT\_ENTITY <CustomTag type="premium" compact />
  * PLAYER\_KILL\_ENTITY <CustomTag type="premium" compact />
  * PLAYER\_RECEIVE\_HIT\_BY\_ENTITY <CustomTag type="premium" compact />
  * PLAYER\_SHEAR\_ENTITY <CustomTag type="premium" compact />
  * PLAYER\_TARGETED\_BY\_AN\_ENTITY <CustomTag type="premium" compact />
  * PROJECTILE\_HIT\_ENTITY <CustomTag type="premium" compact />
  * Itd., więcej informacji w [Activators info](list-of-the-activators)
* <CustomTag type="player_target" />: Opisuje aktywatory obejmujące gracza, który uruchomił ExecutableItem, oraz innego gracza, nazywanego „celem”, który jest traktowany jako cel lub przeciwnik. Skrót \[P\_T]
  * PLAYER\_BLOCK\_HIT\_OF\_PLAYER <CustomTag type="premium" compact />
  * PLAYER\_BREAK\_SHIELD\_OF\_PLAYER <CustomTag type="premium" compact />
  * PLAYER\_CLICK\_ON\_PLAYER
  * PLAYER\_FISH\_PLAYER <CustomTag type="premium" compact />
  * PLAYER\_HIT\_PLAYER
  * PLAYER\_KILL\_PLAYER <CustomTag type="premium" compact />
  * PLAYER\_RECEIVE\_HIT\_BY\_PLAYER <CustomTag type="premium" compact />
  * PLAYER\_SHIELD\_BREAK\_BY\_PLAYER <CustomTag type="premium" compact />
  * PROJECTILE\_HIT\_PLAYER
  * Itd., więcej informacji w [Activators info](list-of-the-activators)
* <CustomTag type="specific_activators" /> Jeśli istnieje funkcja obejmująca różne aktywatory z różnych kategorii, dla lepszego zrozumienia tworzymy nową tymczasową listę, o której wspomnimy przy danej funkcji. Skrót \[S\_A]  

## Dla \[P\_B] <CustomTag type="player_block" />

<BlockFeatures />

## Dla \[P\_E] <CustomTag type="player_entity" />

<EntityFeatures />

## Dla \[P\_T] <CustomTag type="player_target" />

<TargetPlayerFeatures />

## Dla \[S\_A] <CustomTag type="specific_activators" />
 
<TargetItemFeatures />
* Dla:
  * PLAYER_DROP_ITEM
  * PLAYER_CONSUME
  * EI_CLICK_ON_ANOTHER_INVENTORY_ITEM
  * EI_CLICKED_BY_ANOTHER_INVENTORY_ITEM


### mustBeAProjectileLaunchWithTheSameEI

* Typ kategorii aktywatora: Specific Activator List
  * PROJECTILE\_ENTER\_IN\_LIQUID <CustomTag type="premium" compact />
  * PROJECTILE\_HIT\_BLOCK <CustomTag type="premium" compact />
  * PROJECTILE\_HIT\_ENTITY <CustomTag type="premium" compact />
  * PROJECTILE\_HIT\_PLAYER
* Info: Funkcja aktywatora związana z pociskami. Określa, czy aktywator ma się uruchamiać dla pocisków, które nie zostały wystrzelone przez to samo EI.
  * Przykład: istnieje aktywator PROJECTILE\_HIT\_ENTITY, detailedSlots: \[all slots] oraz w playerCommands: \["say hi"]
    * Jeśli funkcja jest włączona, zadziała tylko wtedy, gdy ten ExecutableItem ma inny aktywator z komendą LAUNCH, czyli pocisk zostanie wystrzelony z EI i wtedy warunek zostanie spełniony
    * Jeśli funkcja jest wyłączona, aktywator uruchomią wszystkie pociski, takie jak: zwykły łuk z vanilla, zwykła śnieżka z vanilla, pociski z innych ExecutableItems oraz pociski z samego ExecutableItem.
* Ważne: Gdy `mustBeAProjectileLaunchWithTheSameEI` ma wartość `true`, plugin nie może ze 100% pewnością zagwarantować, w którym konkretnym slocie ekwipunku znajdował się przedmiot w momencie wystrzału. Aktywuje pierwszą pasującą kopię EI znalezioną w ekwipunku gracza. Z tego powodu **zawsze konfiguruj `detailedSlots` aktywatora tak, aby obejmowało wszystkie sloty**, nie ograniczaj go tylko do głównej ręki. Jeśli aktywator jest ograniczony do głównej ręki, może się nie uruchomić, gdy jako pierwszy zostanie sprawdzony pasujący przedmiot z innego slotu.
  * Przykład:

```yaml
activators:
  activator1: # Activator ID, you can create as many activators on the activators list
    option: PROJECTILE_HIT_ENTITY
    mustBeAProjectileLaunchWithTheSameEI: true
    detailedSlots: [] # Empty list = all slots (-1 through 40)
```

<DamageCauseFeatures />
* Dla:
  * PLAYER_BLOCK_HIT_OF_ENTITY
  * PLAYER_BLOCK_HIT_OF_PLAYER
  * PLAYER_DEATH
  * PLAYER_HIT_ENTITY
  * PLAYER_HIT_PLAYER
  * PLAYER_RECEIVE_HIT_BY_ENTITY
  * PLAYER_RECEIVE_HIT_BY_PLAYER
  * PLAYER_RECEIVE_HIT_GLOBAL

<EffectFeatures />
* Dla:
  * PLAYER_RECEIVE_EFFECT

<CommandFeatures />
* Dla:
  * PLAYER_WRITE_COMMAND

<DropFeatures />
* Dla:
  * PLAYER_BLOCK_BREAK
  * PLAYER_FISH_FISH
  * PLAYER_KILL_ENTITY
  * PLAYER_KILL_PLAYER

<TypeTargetFeatures />
* Dla
  * PLAYER\_ALL\_CLICK
  * PLAYER\_RIGHT\_CLICK
  * PLAYER\_LEFT\_CLICK

<ClickFeatures />
* Dla:
  * PLAYER_CLICK_ON_ENTITY
  * PLAYER_CLICK_ON_PLAYER
  * INVENTORY_CLICK

<DelayFeatures />
* Dla:
  * LOOP

<InputFeatures />
* Dla:
  * PLAYER_INPUT
