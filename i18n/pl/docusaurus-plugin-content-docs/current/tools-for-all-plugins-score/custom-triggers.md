---
description: >-
  Custom Triggers w ExecutableItems i ExecutableBlocks: zapisuj listy komend i
  uruchamiaj je ręcznie lub według harmonogramu, z argumentami.
source_hash: 2eab89bbd32500f6
translated_at: '2026-12-08T14:07:06.505Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
# 🔘 Custom Triggers

Custom Triggers to potężny sposób na przechowywanie i wykonywanie list komend, ręcznie za pomocą komend lub automatycznie dzięki systemowi harmonogramu.

## Przegląd

**Custom Triggers** pozwalają Ci:
- ✅ Przechowywać sekwencje komend do wielokrotnego użytku
- ✅ Wykonywać komendy ręcznie za pomocą prostej komendy triggera
- ✅ Planować automatyczne wykonanie o określonych porach
- ✅ Przekazywać argumenty, aby dostosować działanie
- ✅ Porządkować rozbudowane konfiguracje komend

## Szybki start

### Krok 1: Utwórz aktywator

1. Otwórz edytor swojego pluginu (`/ei`, `/eb` lub `/ee`)
2. Utwórz nowy aktywator
3. Wybierz **CUSTOM_TRIGGER** jako opcję
4. Dodaj swoje komendy w sekcji komend

### Krok 2: Wykonaj trigger

Użyj odpowiedniej komendy dla swojego pluginu:

```bash
# ExecutableItems
/ei run-custom-trigger trigger:{activatorID}

# ExecutableBlocks
/eb run-custom-trigger trigger:{activatorID}

# ExecutableEvents
/ee run-custom-trigger trigger:{activatorID}
```

## Kontekst komend w poszczególnych pluginach

Każdy plugin zapewnia inny kontekst wykonywania komend:

### 🗡️ ExecutableItems
- **Wymaganie:** przedmiot musi znajdować się w ekwipunku gracza
- **Dostępne playerCommands:** komendy gracza
- **Placeholdery:** placeholdery oparte na graczu (`%player%` itd.)

### 🧱 ExecutableBlocks
- **Wymaganie:** blok musi być postawiony
- **Dostępne playerCommands:** komendy bloku, komendy właściciela (jeśli włączone)
- **Placeholdery:** placeholdery bloku i właściciela

### 🎯 ExecutableEvents
- **Wymaganie:** brak (trigger działa globalnie)
- **Dostępne playerCommands:** tylko komendy konsoli
- **Placeholdery:** ograniczone (użyj argumentów, aby wskazać gracza)

## Typy triggerów

### 1. Triggery wywoływane
Wykonywane wyłącznie za pomocą komendy:
```yaml
activators:
  my_trigger:
    option: CUSTOM_TRIGGER
    playerCommands:
    - "say Hello World!"
```

### 2. Triggery zaplanowane
Wykonują się automatycznie o określonych porach:
```yaml
activators:
  scheduled_trigger:
    option: CUSTOM_TRIGGER
    scheduleFeatures:
      when:
      - '%%%%:::%%:::%%:::22:::00:::XX'  # Daily at 22:00
    playerCommands:
    - "say It's 10 PM!"
```

## Składnia komend

### ExecutableItems
```bash
/ei run-custom-trigger trigger:{activatorID} [player:{name}] [slot:{slot}] [args...]
```

| Parametr | Opis | Wymagany |
|-----------|-------------|----------|
| `trigger` | ID aktywatora | ✅ Tak |
| `player` | Nazwa docelowego gracza | ❌ Nie (jeśli pominięty, dotyczy wszystkich) |
| `slot` | Slot ekwipunku (-1 dla głównej ręki) | ❌ Nie |
| `args...` | Dodatkowe argumenty dostępne przez %arg0%, %arg1% itd. | ❌ Nie |

**Przykłady:**
```bash
/ei run-custom-trigger trigger:daily_reward
/ei run-custom-trigger trigger:boost player:Steve slot:-1
/ei run-custom-trigger trigger:message player:Alex Hello World
```

### ExecutableBlocks
```bash
/eb run-custom-trigger trigger:{activatorID} [block:{location}] [args...]
```

| Parametr | Opis | Wymagany |
|-----------|-------------|----------|
| `trigger` | ID aktywatora | ✅ Tak |
| `block` | Lokalizacja bloku (world,x,y,z) | ❌ Nie (jeśli pominięta, dotyczy wszystkich) |
| `args...` | Dodatkowe argumenty | ❌ Nie |

**Przykłady:**
```bash
/eb run-custom-trigger trigger:harvest_all
/eb run-custom-trigger trigger:activate block:world,100,64,200
```

### ExecutableEvents
```bash
/ee run-custom-trigger trigger:{activatorID} [args...]
```

| Parametr | Opis | Wymagany |
|-----------|-------------|----------|
| `trigger` | ID aktywatora | ✅ Tak |
| `args...` | Dodatkowe argumenty | ❌ Nie |

**Przykłady:**
```bash
/ee run-custom-trigger trigger:server_event
/ee run-custom-trigger trigger:player_reward Steve
```

## System harmonogramu

### Format harmonogramu

System harmonogramu używa dwóch formatów określania czasu:

#### Format 1: oparty na dacie i godzinie
```
{YEAR}:::{MONTH}:::{DAY}:::{HOUR}:::{MIN}:::{SEC}
```
- Użyj `%%%%` dla dowolnego roku
- Użyj `%%` dla dowolnego miesiąca/dnia/godziny/minuty
- Użyj `XX` dla dowolnej sekundy
- Użyj `[value1,value2]` dla wielu wartości

#### Format 2: oparty na dniach tygodnia
```
{YEAR}:!:{WEEK}:!:{DAYSTRING}:!:{HOUR}:!:{MIN}:!:{SEC}
```
- `DAYSTRING` może przyjmować wartości: MONDAY, TUESDAY itd.

### Typowe przykłady harmonogramu

```yaml
scheduleFeatures:
  when:
  # Every minute
  - '%%%%:::%%:::%%:::%%:::%%:::XX'

  # Every day at 22:00
  - '%%%%:::%%:::%%:::22:::00:::XX'

  # Every Monday at 14:00
  - '%%%%:!:%%:!:MONDAY:!:14:!:00:!:XX'

  # December 24-26 at 16:00
  - '%%%%:::12:::[24,25,26]:::16:::00:::XX'

  # At 10, 14, and 18 hours daily
  - '%%%%:::%%:::%%:::[10,14,18]:::00:::XX'
```

## Praktyczne przykłady

### Przykład 1: przedmiot z codzienną nagrodą

```yaml
name: '&eDaily Reward Token'
material: GOLD_INGOT
activators:
  daily_reward:
    option: CUSTOM_TRIGGER
    scheduleFeatures:
      when:
      - '%%%%:::%%:::%%:::[10,14,18]:::00:::XX'
    playerCommands:
    - "money give %player% 500"
    - "SEND_MESSAGE &aYou received your daily reward!"
```

### Przykład 2: trigger wydarzenia serwerowego

```yaml
# In ExecutableEvents
activators:
  new_year_celebration:
    option: CUSTOM_TRIGGER
    scheduleFeatures:
      when:
      - '2025:::01:::01:::00:::00:::00'
    consoleCommands:
    - "broadcast &6&lHAPPY NEW YEAR 2025!"
    - "ei giveall firework_item 10"
```

### Przykład 3: system zbioru bloków

```yaml
# In ExecutableBlocks
activators:
  harvest_crops:
    option: CUSTOM_TRIGGER
    playerCommands:
    - "DROPEXECUTABLEITEM wheat_item 5"
    - "score run-player-command player:%owner% SEND_MESSAGE &aHarvest complete!"
```

### Przykład 4: komendy gracza z poziomu wydarzeń

Ponieważ ExecutableEvents nie mają kontekstu gracza, użyj argumentów:

```yaml
# ExecutableEvent
activators:
  player_boost:
    option: CUSTOM_TRIGGER
    consoleCommands:
    - "score run-player-command player:%arg0% EFFECT SPEED 2 60"
```

Wykonaj za pomocą: `/ee run-custom-trigger trigger:player_boost Steve`

## Dobre praktyki

### ✅ RÓB
- Używaj unikalnych ID aktywatorów, aby uniknąć konfliktów
- Przetestuj triggery ręcznie, zanim je zaplanujesz
- Używaj argumentów, aby triggery były elastyczne i nadawały się do wielokrotnego użytku
- Porządkuj rozbudowane sekwencje komend w triggerach

### ❌ NIE RÓB
- Nie używaj zduplikowanych ID aktywatorów (wszystkie wykonają się jednocześnie)
- Nie zapominaj o sprawdzeniu kontekstów pluginów (komendy gracza/bloku/konsoli)
- Nie komplikuj prostych konfiguracji, które nie potrzebują triggerów

## Rozwiązywanie problemów

### Trigger się nie wykonuje
- ✅ Sprawdź, czy ID aktywatora dokładnie się zgadza
- ✅ Sprawdź, czy przedmiot/blok/wydarzenie istnieje i jest poprawnie skonfigurowane
- ✅ Upewnij się, że masz odpowiednie uprawnienia do wykonywania komend

### Harmonogram nie działa
- ✅ Sprawdź składnię formatu harmonogramu
- ✅ Sprawdź, czy czas serwera zgadza się z oczekiwanym harmonogramem
- ✅ Upewnij się, że zakres startDate/endDate obejmuje aktualny czas

### Komendy się nie wykonują
- ✅ Sprawdź kontekst komendy (gracz/blok/konsola)
- ✅ Sprawdź dostępność placeholderów w danym kontekście
- ✅ Najpierw przetestuj komendy ręcznie

## Zaawansowane wskazówki

### Łączenie triggerów w łańcuch
Twórz złożone sekwencje, sprawiając, że triggery wywołują inne triggery:

```yaml
trigger_1:
  option: CUSTOM_TRIGGER
  playerCommands:
  - "ei run-custom-trigger trigger:trigger_2"
  - "ei run-custom-trigger trigger:trigger_3"
```

### Wydarzenia globalne
Połącz triggery ExecutableEvents z triggerami innych pluginów, aby tworzyć wydarzenia obejmujące cały serwer:

```yaml
# Step 1: EE trigger broadcasts and activates items/blocks
server_event:
  option: CUSTOM_TRIGGER
  consoleCommands:
  - "broadcast &cSERVER EVENT STARTING!"
  - "ei run-custom-trigger trigger:event_items"
  - "eb run-custom-trigger trigger:event_blocks"
```

## Powiązana dokumentacja

- [Placeholders](/tools-for-all-plugins-score/placeholders)
