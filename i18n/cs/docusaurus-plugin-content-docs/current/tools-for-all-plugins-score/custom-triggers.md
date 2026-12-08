---
description: >-
  Zjisti, jak fungují Custom Triggers: ukládej seznamy příkazů, spouštěj je
  ručně nebo podle plánu. Platí pro ExecutableItems, ExecutableBlocks a
  ExecutableEvents.
source_hash: 2eab89bbd32500f6
translated_at: '2026-12-08T14:41:12.050Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
# 🔘 Custom Triggers

Custom Triggers jsou výkonný způsob, jak ukládat a spouštět seznamy příkazů, a to buď ručně pomocí příkazů, nebo automaticky pomocí systému plánování.

## Přehled

**Custom Triggers** ti umožňují:
- ✅ Ukládat znovupoužitelné sekvence příkazů
- ✅ Spouštět příkazy ručně jednoduchým příkazem triggeru
- ✅ Naplánovat automatické spuštění v určených časech
- ✅ Předávat argumenty pro přizpůsobení chování
- ✅ Organizovat složitá nastavení příkazů

## Rychlý start

### Krok 1: Vytvoř aktivátor

1. Otevři editor svého pluginu (`/ei`, `/eb` nebo `/ee`)
2. Vytvoř nový aktivátor
3. Jako možnost vyber **CUSTOM_TRIGGER**
4. Přidej své příkazy do sekce příkazů

### Krok 2: Spusť trigger

Použij příslušný příkaz pro svůj plugin:

```bash
# ExecutableItems
/ei run-custom-trigger trigger:{activatorID}

# ExecutableBlocks
/eb run-custom-trigger trigger:{activatorID}

# ExecutableEvents
/ee run-custom-trigger trigger:{activatorID}
```

## Kontext příkazů podle pluginu

Každý plugin poskytuje jiný kontext pro spouštění příkazů:

### 🗡️ ExecutableItems
- **Požadavek:** Předmět musí být v inventáři hráče
- **Dostupné playerCommands:** Příkazy hráče
- **Placeholdery:** Placeholdery založené na hráči (`%player%` atd.)

### 🧱 ExecutableBlocks
- **Požadavek:** Blok musí být umístěn
- **Dostupné playerCommands:** Příkazy bloku, příkazy vlastníka (pokud jsou povoleny)
- **Placeholdery:** Placeholdery bloku a vlastníka

### 🎯 ExecutableEvents
- **Požadavek:** Žádný (spouští se globálně)
- **Dostupné playerCommands:** Pouze příkazy konzole
- **Placeholdery:** Omezené (pro zacílení na hráče použij argumenty)

## Typy triggerů

### 1. Callable Triggers
Spouštějí se pouze příkazem:
```yaml
activators:
  my_trigger:
    option: CUSTOM_TRIGGER
    playerCommands:
    - "say Hello World!"
```

### 2. Scheduled Triggers
Spouštějí se automaticky v určených časech:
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

## Syntaxe příkazů

### ExecutableItems
```bash
/ei run-custom-trigger trigger:{activatorID} [player:{name}] [slot:{slot}] [args...]
```

| Parametr | Popis | Povinný |
|-----------|-------------|----------|
| `trigger` | ID aktivátoru | ✅ Ano |
| `player` | Jméno cílového hráče | ❌ Ne (pokud je vynecháno, zacílí na všechny) |
| `slot` | Slot inventáře (-1 pro hlavní ruku) | ❌ Ne |
| `args...` | Další argumenty dostupné přes %arg0%, %arg1% atd. | ❌ Ne |

**Příklady:**
```bash
/ei run-custom-trigger trigger:daily_reward
/ei run-custom-trigger trigger:boost player:Steve slot:-1
/ei run-custom-trigger trigger:message player:Alex Hello World
```

### ExecutableBlocks
```bash
/eb run-custom-trigger trigger:{activatorID} [block:{location}] [args...]
```

| Parametr | Popis | Povinný |
|-----------|-------------|----------|
| `trigger` | ID aktivátoru | ✅ Ano |
| `block` | Poloha bloku (world,x,y,z) | ❌ Ne (pokud je vynecháno, zacílí na všechny) |
| `args...` | Další argumenty | ❌ Ne |

**Příklady:**
```bash
/eb run-custom-trigger trigger:harvest_all
/eb run-custom-trigger trigger:activate block:world,100,64,200
```

### ExecutableEvents
```bash
/ee run-custom-trigger trigger:{activatorID} [args...]
```

| Parametr | Popis | Povinný |
|-----------|-------------|----------|
| `trigger` | ID aktivátoru | ✅ Ano |
| `args...` | Další argumenty | ❌ Ne |

**Příklady:**
```bash
/ee run-custom-trigger trigger:server_event
/ee run-custom-trigger trigger:player_reward Steve
```

## Systém plánování

### Formát plánu

Systém plánování používá dva formáty pro určení času:

#### Formát 1: Založený na datu a čase
```
{YEAR}:::{MONTH}:::{DAY}:::{HOUR}:::{MIN}:::{SEC}
```
- Pro libovolný rok použij `%%%%`
- Pro libovolný měsíc/den/hodinu/minutu použij `%%`
- Pro libovolnou sekundu použij `XX`
- Pro více hodnot použij `[value1,value2]`

#### Formát 2: Založený na týdnu
```
{YEAR}:!:{WEEK}:!:{DAYSTRING}:!:{HOUR}:!:{MIN}:!:{SEC}
```
- `DAYSTRING` může být: MONDAY, TUESDAY atd.

### Běžné příklady plánů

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

## Praktické příklady

### Příklad 1: Předmět s denní odměnou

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

### Příklad 2: Trigger serverové události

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

### Příklad 3: Systém sklizně bloků

```yaml
# In ExecutableBlocks
activators:
  harvest_crops:
    option: CUSTOM_TRIGGER
    playerCommands:
    - "DROPEXECUTABLEITEM wheat_item 5"
    - "score run-player-command player:%owner% SEND_MESSAGE &aHarvest complete!"
```

### Příklad 4: Příkazy hráče z eventů

Protože ExecutableEvents nemají kontext hráče, použij argumenty:

```yaml
# ExecutableEvent
activators:
  player_boost:
    option: CUSTOM_TRIGGER
    consoleCommands:
    - "score run-player-command player:%arg0% EFFECT SPEED 2 60"
```

Spusť pomocí: `/ee run-custom-trigger trigger:player_boost Steve`

## Osvědčené postupy

### ✅ DĚLEJ
- Používej jedinečná ID aktivátorů, aby nedocházelo ke konfliktům
- Před naplánováním otestuj triggery ručně
- Používej argumenty pro flexibilní, znovupoužitelné triggery
- Složité sekvence příkazů organizuj do triggerů

### ❌ NEDĚLEJ
- Nepoužívej duplicitní ID aktivátorů (spustí se všechny současně)
- Nezapomeň zkontrolovat kontexty pluginů (příkazy hráče/bloku/konzole)
- Nekomplikuj jednoduchá nastavení, která triggery nepotřebují

## Řešení problémů

### Trigger se nespouští
- ✅ Ověř, že ID aktivátoru přesně odpovídá
- ✅ Zkontroluj, zda předmět/blok/event existuje a je správně nakonfigurován
- ✅ Zajisti správná oprávnění pro spuštění příkazu

### Plán nefunguje
- ✅ Zkontroluj syntaxi formátu plánu
- ✅ Ověř, že čas serveru odpovídá očekávanému plánu
- ✅ Zajisti, aby rozsah startDate/endDate zahrnoval aktuální čas

### Příkazy se nespouští
- ✅ Ověř kontext příkazů (hráč/blok/konzole)
- ✅ Zkontroluj dostupnost placeholderů v daném kontextu
- ✅ Nejprve příkazy otestuj ručně

## Pokročilé tipy

### Řetězení triggerů
Vytvoř složité sekvence tím, že necháš triggery volat jiné triggery:

```yaml
trigger_1:
  option: CUSTOM_TRIGGER
  playerCommands:
  - "ei run-custom-trigger trigger:trigger_2"
  - "ei run-custom-trigger trigger:trigger_3"
```

### Globální eventy
Kombinuj triggery ExecutableEvents s triggery jiných pluginů pro eventy v celém serveru:

```yaml
# Step 1: EE trigger broadcasts and activates items/blocks
server_event:
  option: CUSTOM_TRIGGER
  consoleCommands:
  - "broadcast &cSERVER EVENT STARTING!"
  - "ei run-custom-trigger trigger:event_items"
  - "eb run-custom-trigger trigger:event_blocks"
```

## Související dokumentace

- [Placeholders](/tools-for-all-plugins-score/placeholders)
