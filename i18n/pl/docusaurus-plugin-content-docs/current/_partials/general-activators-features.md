---
description: >-
  Poznaj opcje aktywatora w ExecutableItems: cooldown, wymagania, cancelEvent,
  silenceOutput i modyfikacje zmiennych wraz z przykładami konfiguracji.
source_hash: a103e5315ef03316
translated_at: '2026-12-08T14:11:19.841Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
import CustomTag from '@site/src/components/CustomTag';

### Nazwa wyświetlana aktywatora

* Info: Wartość tekstowa (String) z nazwą wyświetlaną aktywatora. Nie ma wielu zastosowań, służy twórcy do odróżniania jednego aktywatora od drugiego. Pojawia się także w domyślnej wiadomości "timeLeft" w pliku locale.yml.
* Przykład: 

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    name: '&eThor activator'
```

### Modyfikacja użyć aktywatora <CustomTag type="premium" />

* Info: Bardzo ważna funkcja. Wartość usage przedmiotu zostanie zmodyfikowana o tę liczbę całkowitą. Oznacza to, że jeśli wartość jest dodatnia, usage wzrośnie, a jeśli jest ujemna, usage zmaleje.
* Przykład: (zwiększenie wartości usage o 1 przy każdym uruchomieniu tego aktywatora)

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list
    usageModification: 1
```

### Modyfikacja zmiennych

* Info: Lista modyfikacji zmiennych, które zostaną zastosowane do zmiennych w twoim przedmiocie. Przydaje się na przykład do zwiększenia wartości zmiennej, nadpisania starej wartości zmiennej inną wartością itp.
  * `variableName`: Nazwa zmiennej, której dotyczy variableModification
  * `type`: Typ używanego variableModification
    * SET: Nadpisuje starą wartość zmiennej i ustawia wartość modyfikacji.
    * ADD: Wykonuje działanie matematyczne na bieżącej wartości zmiennej, używając wartości modyfikacji. Wymaga, aby zmienna była typu NUMBER. Jeśli wartość modyfikacji jest dodatnia, wartość zmiennej wzrośnie, a jeśli jest ujemna, zmaleje.
    * LIST\_ADD: Stosowany do zmiennej typu LIST, dopisuje wartość modyfikacji do listy zmiennej.
    * LIST\_CLEAR: Stosowany do zmiennej typu LIST, czyści listę zmiennej.
    * LIST\_REMOVE: Stosowany do zmiennej typu LIST, usuwa wartość modyfikacji z listy zmiennej.
  * `modification`: Wartość modyfikacji. Jest stosowana do zmiennej zgodnie z typem modyfikacji.
* Przykład:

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

* Bądź ostrożny, używając tutaj placeholderów! Nie ma z tym problemu, upewnij się tylko, że zwracany wynik to NUMBER, w przeciwnym razie będziesz musiał użyć funkcji STRING. Na przykład zaktualizujmy variableModification za pomocą innej zmiennej, o której wiemy, że zwraca NUMBER.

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

* Info: Wartość logiczna (Boolean) określająca, czy event powiązany z aktywatorem zostanie anulowany.
  * Może to być trudne do zrozumienia i myślę, że to jedna z rzeczy, których większość osób nie rozumie. Żeby to wyjaśnić, musisz wiedzieć, że każdy ACTIVATOR jest powiązany z eventem Minecraft. Najpierw ten event następuje, a potem uruchamiany jest ACTIVATOR. Jeśli włączymy cancelEvent, czyli funkcję aktywatora, event następuje, prawie w tym samym momencie aktywator zostaje uruchomiony i anuluje event. Aktywator nadal wykonuje wszystkie swoje włączone funkcje, ale event się nie odbył, bo został anulowany. Na przykład:
    * Jeśli aktywatorem jest PLAYER\_HIT\_PLAYER i włączymy cancelEvent, gracz nie będzie mógł uderzyć gracza, ponieważ wszystkie uderzenia są anulowane/ignorowane.
    * Jeśli aktywatorem jest PLAYER\_BLOCK\_BREAK i włączymy cancelEvent, gracz nie będzie mógł niszczyć bloków, ponieważ event jest anulowany/ignorowany. 
* Przykład: 

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    option: PLAYER_BLOCK_BREAK
    cancelEvent: true
```

### noActivatorRunIfTheEventIsCancelled

* Info: Wartość logiczna (Boolean), która po włączeniu uniemożliwia uruchomienie aktywatora, jeśli inny plugin już anulował event, który go wywołuje.
  * Przydaje się, gdy masz pluginy takie jak WorldGuard, które anulują eventy obrażeń (np. w strefach bez PvP), albo inne ExecutableItems, które anulują eventy obrażeń (np. buty z PLAYER\_RECEIVE\_HIT\_GLOBAL + cancelEvent). Bez tej funkcji aktywatory takie jak PLAYER\_BEFORE\_DEATH nadal by się uruchamiały, mimo że obrażenia zostały anulowane, ponieważ reagują na surowe obliczenie obrażeń, a nie na ostateczny wynik.
  * Typowy przypadek użycia to niestandardowy przedmiot Totem of Undying z aktywatorem PLAYER\_BEFORE\_DEATH. Bez włączonej tej funkcji totem aktywowałby się i zostałby zużyty nawet wtedy, gdy gracz znajduje się w strefie chronionej przez WorldGuard, w której obrażenia są anulowane, co marnuje przedmiot. Włączenie tej funkcji gwarantuje, że totem aktywuje się tylko przy rzeczywistych śmiertelnych obrażeniach.
* Przykład:

```yaml
activators:
  activator0: # Activator ID, you can create as many activators on the activators list
    option: PLAYER_BEFORE_DEATH
    noActivatorRunIfTheEventIsCancelled: true
```

### silenceOutput

* Info: Wartość logiczna (Boolean), dzięki której wszystkie komendy uruchamiane z funkcji komend, takich jak (playerCommands, blockCommands, entityCommands i targetCommands), nie będą wyświetlać wyniku w **konsoli**.
  * Na przykład użycie vanillowej komendy Minecraft effect give \[...] zwykle wyświetla w konsoli wynik w takim formacie: "Applied effect strength to \<playerName>". Aby wyłączyć ten wynik, możesz włączyć tę funkcję.    
* Przykład: 

```yaml
activators:
  activator1: # Activator ID, you can create as many activators on the activator    
    playerCommands:
    - effect give %player% strength 5 5
    silenceOutput: true
```

* Ważne jest, aby zrozumieć, że ta funkcja służy do wyłączania wyników vanillowych komend. Jeśli używasz komendy innego pluginu, która ma wynik w konsoli, to nie naszą rolą jest to naprawiać, to ten inny plugin powinien zapewnić sposób ukrywania tych wiadomości. Mimo to, ponieważ jesteśmy uprzejmi, masz możliwość dostosowania wiadomości, które mają być ukrywane, dzięki czemu możesz mieć domyślne wiadomości wyciszone przez silenceOutput + niestandardowe wiadomości, które chcesz dodać. Ten proces jest obsługiwany przez plik konfiguracyjny Score, więcej informacji znajdziesz tutaj, a jak to zrobić, tutaj: [General config](/tools-for-all-plugins-score/score/general-config).

## Cooldown

### Cooldown gracza

* Info: Opcje cooldownu to cooldown nakładany na gracza, który uruchomił ten aktywator, dla tego aktywatora.
* Jeśli aktywatorem jest PLAYER\_RIGHT\_CLICK, ma on jakieś komendy \[], a cooldown wynosi 30 sekund, to gracz, który uruchomi ten aktywator, będzie musiał odczekać 30 sekund, aby uruchomić go ponownie. Nie uniemożliwia to innym graczom uruchomienia go w tych 30 sekundach, o ile ci gracze również nie mają cooldownu. To funkcja działająca per gracz.
  * `cooldown`: Wartość całkowita (Integer) określająca, jak długo będzie trwał cooldown tego aktywatora.
  * `isCooldownInTicks`: Wartość logiczna (Boolean), która ustawia czas cooldownu w tickach (20 ticków = 1 sekunda)
  * `cooldownMsg`: Wartość tekstowa (String) wyświetlana, gdy gracz próbuje uruchomić aktywator, który ma cooldown
  * `displayCooldownMessage`: Wartość logiczna (Boolean) pozwalająca włączyć lub wyłączyć wyświetlanie wiadomości cooldownMsg, gdy gracz próbuje uruchomić aktywator, mając cooldown.
    * Placeholdery, których można użyć:
      * %time% -> cały cooldown w sekundach
      * %time\_H% -> część godzinowa cooldownu
      * %time\_M% -> część minutowa cooldownu
      * %time\_S% -> część sekundowa cooldownu 
  * `cancelEventIfInCooldown`: Wartość logiczna (Boolean), która anuluje event aktywatora, jeśli gracz ma cooldown. Oznacza to, że jeśli aktywatorem jest PLAYER\_HIT\_ENTITY, to gdy gracz ma cooldown, wszystkie eventy PLAYER\_HIT\_ENTITY tego gracza będą anulowane, a więc ignorowane, co uniemożliwia graczowi atakowanie bytów (przypomnienie: ten aktywator dotyczy wszystkich bytów poza graczami)
  * `pauseWhenOffline`: Wartość logiczna (Boolean), która wstrzymuje cooldown, gdy gracz jest offline. Dla lepszego zrozumienia: jeśli ma wartość false, czas cooldownu nie jest zatrzymywany, więc gracz może opuścić serwer, poczekać na koniec cooldownu i wrócić, a wtedy będzie mógł ponownie uruchomić aktywator. Jeśli jednak ta funkcja jest włączona i gracz opuścił serwer podczas cooldownu, po ponownym dołączeniu będzie miał taki sam pozostały czas cooldownu, jaki miał w chwili wyjścia.
  * `pausePlaceholdersConditions`: Działa podobnie do pauseWhenOffline, ale wstrzymuje cooldown tylko w zależności od określonych placeholdersConditions. Przykładem użycia może być wstrzymywanie cooldownu, jeśli gracz ma rangę VIP. Dzięki temu ranga VIP ma dostęp do tej funkcji.
  * `enableVisualCooldown`: Włącza wizualny cooldown dla przedmiotu.
* Przykład: 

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

### Globalny cooldown

* Info: To ten sam pomysł co cooldown, ale zamiast być nakładany na gracza, jest to globalny cooldown stosowany do wszystkich graczy. Oznacza to, że jeśli ktoś uruchomi aktywator, który ma 30 sekund globalnego cooldownu, nikt inny nie będzie mógł go użyć, dopóki te 30 sekund nie upłynie. Ma te same funkcje co cooldown.
  * `cooldown`: Wartość całkowita (Integer) określająca, jak długo będzie trwał cooldown tego aktywatora.
  * `isCooldownInTicks`: Wartość logiczna (Boolean), która ustawia czas cooldownu w tickach (20 ticków = 1 sekunda)
  * `cooldownMsg`: Wartość tekstowa (String) wyświetlana, gdy gracz próbuje uruchomić ten aktywator, który ma cooldown
  * `displayCooldownMessage`: Wartość logiczna (Boolean) pozwalająca włączyć lub wyłączyć wyświetlanie wiadomości cooldownMsg, gdy gracz próbuje uruchomić aktywator, który ma cooldown.
    * Placeholdery, których można użyć:
      * %time% -> cały cooldown w sekundach
      * %time\_H% -> część godzinowa cooldownu
      * %time\_M% -> część minutowa cooldownu
      * %time\_S% -> część sekundowa cooldownu 
  * `cancelEventIfInCooldown`: Wartość logiczna (Boolean), która anuluje event aktywatora, jeśli gracz ma cooldown. Oznacza to, że jeśli aktywatorem jest PLAYER\_HIT\_ENTITY, to gdy gracz ma cooldown, wszystkie eventy PLAYER\_HIT\_ENTITY tego gracza będą anulowane, a więc ignorowane, co uniemożliwia graczowi atakowanie bytów (przypomnienie: ten aktywator dotyczy wszystkich bytów poza graczami)
  * `enableVisualCooldown`: Włącza wizualny cooldown dla przedmiotu.
* Przykład:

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

## Wymagane funkcje <CustomTag type="premium" />

Ta sekcja służy do konfigurowania funkcji związanych z wymaganiami, które trzeba spełnić, aby uruchomić aktywator. Oznacza to, że jeśli event wystąpi, aktywator uruchomi się tylko wtedy, gdy gracz spełnia te wymagania. Przedmioty zostaną przy tym zużyte.

* Jeśli nie chcesz, aby przedmioty były zużywane, nie używaj funkcji "required", tylko warunków, które są zwykłymi warunkami i niczego nie zużywają.

### requiredExecutableItems <CustomTag type="premium" />

* Info: Ta funkcja pozwala ustawić jako wymaganie aktywatora jeden lub więcej ExecutableItem. Jeśli gracz spełnia to wymaganie, zostanie ono zużyte, a aktywator się uruchomi.
  * `cancelEventIfError`: Wartość logiczna (Boolean) określająca, czy event zostanie anulowany, jeśli gracz nie spełnia wymagania.
    * Oznacza to na przykład, że gdy wystąpi event PLAYER\_HIT\_ENTITY, ale gracz nie spełnia wymagań potrzebnych do uruchomienia aktywatora, to przy włączonej tej funkcji event PLAYER\_HIT\_ENTITY zostanie anulowany. Mimo że gracz klika/uderza byt, byt nie otrzymuje obrażeń, ponieważ w rzeczywistości event nie następuje, bo jest anulowany.
  * `errorMessage`: Wiadomość tekstowa (String), która zostanie wysłana do gracza, jeśli nie spełnia wymagania.
  * `executableItem`: ID ExecutableItem potrzebnego jako wymaganie
  * `amount`: Liczba całkowita (Integer) określająca ilość przedmiotów potrzebnych jako wymaganie.
  * `usageConditions`: Opcjonalny warunek tekstowy (String) w formacie `(==, !=, >, <, >=, <=){number}` dotyczący warunku usage dla ExecutableItem.
    * Oznacza to, że jeśli warunek to >=5, wymaganiem jest, aby wybrany ExecutableItem znajdował się w ekwipunku gracza (ponieważ jest to wymaganie), a także miał usage większe lub równe 5.
* Przykład:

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

* Info: Ta funkcja pozwala ustawić jako wymaganie aktywatora jeden lub więcej vanillowych przedmiotów. Jeśli gracz spełnia to wymaganie, zostanie ono zużyte, a aktywator się uruchomi.
  * `cancelEventIfError`: Wartość logiczna (Boolean) określająca, czy event zostanie anulowany, jeśli gracz nie spełnia wymagania.
    * Oznacza to na przykład, że gdy wystąpi event PLAYER\_HIT\_ENTITY, ale gracz nie spełnia wymagań potrzebnych do uruchomienia aktywatora, to przy włączonej tej funkcji event PLAYER\_HIT\_ENTITY zostanie anulowany. Mimo że gracz klika/uderza byt, byt nie otrzymuje obrażeń, ponieważ w rzeczywistości event nie następuje, bo jest anulowany.
  * `errorMessage`: Wiadomość tekstowa (String), która zostanie wysłana do gracza, jeśli nie spełnia wymagania.
  * `material`: Vanillowy MATERIAL potrzebny jako wymaganie.
  * `amount`: Liczba całkowita (Integer) określająca ilość przedmiotów potrzebnych jako wymaganie.
  * `notExecutableItem`: Wartość logiczna (Boolean) określająca, czy wymaganie może zostać spełnione przez ExecutableItem.
    * Oznacza to, że jeśli wymaganiem jest STONE, a ta funkcja nie jest włączona, wymaganie zostanie spełnione zarówno przez vanillowe STONE, jak i przez ExecutableItem z materiałem STONE, które zostaną zużyte. Jeśli nie chcesz, aby tak się działo, włącz tę funkcję.
* Przykład:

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

* Info: Ta funkcja wymaga pluginu o nazwie "Vault". Pozwala ustawić jako wymaganie aktywatora pieniądze z Vault. Jeśli gracz spełnia to wymaganie, zostanie ono zużyte, a aktywator się uruchomi.
  * `cancelEventIfError`: Wartość logiczna (Boolean) określająca, czy event zostanie anulowany, jeśli gracz nie spełnia wymagania.
    * Oznacza to na przykład, że gdy wystąpi event PLAYER\_HIT\_ENTITY, ale gracz nie spełnia wymagań potrzebnych do uruchomienia aktywatora, to przy włączonej tej funkcji event PLAYER\_HIT\_ENTITY zostanie anulowany. Mimo że gracz klika/uderza byt, byt nie otrzymuje obrażeń, ponieważ w rzeczywistości event nie następuje, bo jest anulowany.
  * `errorMessage`: Wiadomość tekstowa (String), która zostanie wysłana do gracza, jeśli nie spełnia wymagania.
  * `requiredMoney`: Wartość zmiennoprzecinkowa (Float) określająca ilość pieniędzy potrzebnych jako wymaganie.
* Przykład:

```yaml
activators:  
  activator1: # Activator ID, you can create as many activators on the activator
    requiredMoney:
      requiredMoney: 1200.0
      cancelEventIfError: true
      errorMessage: '&c You dont meet the requirement'
```

### requiredLevel <CustomTag type="premium" />

* Info: Ta funkcja pozwala ustawić jako wymaganie aktywatora vanillowe poziomy doświadczenia. Jeśli gracz spełnia to wymaganie, zostanie ono zużyte, a aktywator się uruchomi. Nie myl poziomów doświadczenia z doświadczeniem, więcej informacji tutaj: [Experience](https://minecraft.fandom.com/wiki/Experience)
  * `cancelEventIfError`: Wartość logiczna (Boolean) określająca, czy event zostanie anulowany, jeśli gracz nie spełnia wymagania.
    * Oznacza to na przykład, że gdy wystąpi event PLAYER\_HIT\_ENTITY, ale gracz nie spełnia wymagań potrzebnych do uruchomienia aktywatora, to przy włączonej tej funkcji event PLAYER\_HIT\_ENTITY zostanie anulowany. Mimo że gracz klika/uderza byt, byt nie otrzymuje obrażeń, ponieważ w rzeczywistości event nie następuje, bo jest anulowany.
  * `errorMessage`: Wiadomość tekstowa (String), która zostanie wysłana do gracza, jeśli nie spełnia wymagania.
  * `requiredLevel`: Wartość całkowita (Integer) określająca liczbę vanillowych poziomów doświadczenia Minecraft potrzebnych jako wymaganie.
* Przykład:

```yaml
 activators:  
  activator1: # Activator ID, you can create as many activators on the activator
     requiredLevel:
      requiredLevel: 50
      errorMessage: '&c You dont meet the requirement'
      cancelEventIfError: true
```

### requiredExperience <CustomTag type="premium" />

* Info: Ta funkcja pozwala ustawić jako wymaganie aktywatora vanillowe doświadczenie Minecraft. Jeśli gracz spełnia to wymaganie, zostanie ono zużyte, a aktywator się uruchomi. Nie myl doświadczenia z poziomami doświadczenia, to różne rzeczy, więcej informacji tutaj: [Experience](https://minecraft.fandom.com/wiki/Experience)
  * `cancelEventIfError`: Wartość logiczna (Boolean) określająca, czy event zostanie anulowany, jeśli gracz nie spełnia wymagania.
    * Oznacza to na przykład, że gdy wystąpi event PLAYER\_HIT\_ENTITY, ale gracz nie spełnia wymagań potrzebnych do uruchomienia aktywatora, to przy włączonej tej funkcji event PLAYER\_HIT\_ENTITY zostanie anulowany. Mimo że gracz klika/uderza byt, byt nie otrzymuje obrażeń, ponieważ w rzeczywistości event nie następuje, bo jest anulowany.
  * `errorMessage`: Wiadomość tekstowa (String), która zostanie wysłana do gracza, jeśli nie spełnia wymagania.
  * `requiredExperience`: Wartość całkowita (Integer) określająca ilość doświadczenia potrzebnego jako wymaganie.
* Przykład:

```yaml
activators:  
  activator1: # Activator ID, you can create as many activators on the activator
    requiredExperience:
      requiredExperience: 20
      errorMessage: '&c You dont meet the requirement'
      cancelEventIfError: true
```

### RequiredMana <CustomTag type="premium" />

* Info: Ta funkcja pozwala ustawić jako wymaganie aktywatora manę z [**AureliumSkills**](https://www.spigotmc.org/resources/auraskills.81069/), [**MMOCore**](https://www.spigotmc.org/resources/%E2%AD%90-mmocore-%E2%AD%90-classes-skills-levels-skill-trees-professions-mana-waypoints.70575/) i [**AuraSkills**](https://www.spigotmc.org/resources/auraskills.81069/). Jeśli gracz spełnia to wymaganie, zostanie ono zużyte, a aktywator się uruchomi.
  * `cancelEventIfError`: Wartość logiczna (Boolean) określająca, czy event zostanie anulowany, jeśli gracz nie spełnia wymagania.
    * Oznacza to na przykład, że gdy wystąpi event PLAYER\_HIT\_ENTITY, ale gracz nie spełnia wymagań potrzebnych do uruchomienia aktywatora, to przy włączonej tej funkcji event PLAYER\_HIT\_ENTITY zostanie anulowany. Mimo że gracz klika/uderza byt, byt nie otrzymuje obrażeń, ponieważ w rzeczywistości event nie następuje, bo jest anulowany.
  * `errorMessage`: Wiadomość tekstowa (String), która zostanie wysłana do gracza, jeśli nie spełnia wymagania.
  * `requiredMana`: Wartość całkowita (Integer) określająca ilość many potrzebnej jako wymaganie.
* Przykład:

```yaml
activators:  
  activator1: # Activator ID, you can create as many activators on the activator
    requiredMana:
      requiredMana: 10
      errorMessage: '&c You dont meet the requirement'
```

:::info
Kompatybilne z AureliumSkills, MMOCore i AuraSkills
:::

### RequiredMagic (EcoSkills) <CustomTag type="premium" />

* Info: Ta funkcja pozwala ustawić jako wymaganie aktywatora magię z [**EcoSkills**](https://www.spigotmc.org/resources/ecoskills-%E2%AD%95-addictive-mmorpg-skills-%E2%9C%85-create-skills-stats-effects-mana-%E2%9C%A8-plug-play.95541/). Jeśli gracz spełnia to wymaganie, zostanie ono zużyte, a aktywator się uruchomi.
  * `cancelEventIfError`: Wartość logiczna (Boolean) określająca, czy event zostanie anulowany, jeśli gracz nie spełnia wymagania.
    * Oznacza to na przykład, że gdy wystąpi event PLAYER\_HIT\_ENTITY, ale gracz nie spełnia wymagań potrzebnych do uruchomienia aktywatora, to przy włączonej tej funkcji event PLAYER\_HIT\_ENTITY zostanie anulowany. Mimo że gracz klika/uderza byt, byt nie otrzymuje obrażeń, ponieważ w rzeczywistości event nie następuje, bo jest anulowany.
  * `errorMessage`: Wiadomość tekstowa (String), która zostanie wysłana do gracza, jeśli nie spełnia wymagania.
  * `magicID`: ID magii w EcoSkills.
  * `amount`: Ilość magii o magicID potrzebna jako wymaganie.

```yaml
activators:  
  activator1: # Activator ID, you can create as many activators on the activator
    requiredMagics:
      requiredMagic_0: # requiredMagic ID, you can create as many requiredMagic on the requiredMagics
        magicID: mana
        amount: 70
      errorMessage: '&c You dont meet the requirement'
```
