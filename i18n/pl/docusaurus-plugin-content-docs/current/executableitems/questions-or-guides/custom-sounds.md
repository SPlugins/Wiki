---
description: >-
  Jak dodać niestandardowe dźwięki do ExecutableItems przez paczkę zasobów,
  sounds.json i komendę PLAYSOUND, bez zastępowania dźwięków vanilla.
source_hash: 66cf4b862fca2e2f
translated_at: '2026-12-08T14:07:35.952Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
# Niestandardowe dźwięki

:::info
Ta metoda dodaje nowe niestandardowe dźwięki **bez** zastępowania istniejących dźwięków vanilla.
:::

Niestandardowe dźwięki w Minecraft są zarządzane przez paczki zasobów.

## Przegląd

Aby dodać niestandardowe dźwięki do swoich ExecutableItems, musisz:
1. Utworzyć paczkę zasobów z własnymi plikami dźwiękowymi
2. Skonfigurować plik sounds.json, aby zarejestrować dźwięki
3. Użyć komendy /playsound w ExecutableItems, aby je odtworzyć

## Przewodnik krok po kroku

### Krok 1: Utwórz podstawową strukturę paczki zasobów

Najpierw utwórz podstawową strukturę folderów paczki zasobów:

```
RESOURCE_PACK/
  ├── assets/
  ├── pack.mcmeta
  └── pack.png
```

- `pack.mcmeta` - Zawiera metadane paczki zasobów (wersja, opis)
- `pack.png` - Ikona paczki zasobów (opcjonalna, ale zalecana)

### Krok 2: Dodaj folder własnej przestrzeni nazw

Wewnątrz folderu `assets` utwórz folder własnej przestrzeni nazw (namespace). Powinna to być unikalna nazwa, aby uniknąć konfliktów:

```
RESOURCE_PACK/
  ├── assets/
  │   ├── minecraft/
  │   └── customsounds/    # Your custom namespace
  ├── pack.mcmeta
  └── pack.png
```

:::tip Nazewnictwo namespace
Wybierz opisową nazwę namespace, na przykład nazwę swojego serwera lub pluginu. Przykłady: `myserver`, `customitems`, `epicrpg`
:::

### Krok 3: Utwórz sounds.json

Wewnątrz folderu własnego namespace utwórz plik `sounds.json`:

```
RESOURCE_PACK/
  ├── assets/
  │   ├── minecraft/
  │   └── customsounds/
  │       └── sounds.json
  ├── pack.mcmeta
  └── pack.png
```

### Krok 4: Skonfiguruj sounds.json

Edytuj plik `sounds.json`, aby zarejestrować swoje niestandardowe dźwięki:

```json
{
  "epic_sword_slash": {
    "subtitle": "Epic Sword Slash",
    "sounds": [
      "customsounds:sword_slash1"
    ]
  },
  "magic_spell_cast": {
    "subtitle": "Magic Spell Cast",
    "sounds": [
      "customsounds:spell_cast1",
      "customsounds:spell_cast2"
    ]
  },
  "boss_roar": {
    "sounds": [
      "customsounds:dragon_roar"
    ]
  }
}
```

#### Struktura sounds.json w skrócie

- **Sound ID** (np. `epic_sword_slash`): Nazwa, której używasz w komendach
- **subtitle**: Opcjonalny tekst wyświetlany, gdy napisy są włączone
- **sounds**: Tablica ścieżek do plików dźwiękowych (bez rozszerzenia .ogg)

:::info Ścieżki dźwięków
`"customsounds:sword_slash1"` oznacza, że plik znajduje się w:
`assets/customsounds/sounds/sword_slash1.ogg`

Format to: `namespace:path_inside_sounds_folder`
:::

### Krok 5: Dodaj swoje pliki dźwiękowe

Utwórz folder `sounds` wewnątrz swojego namespace i dodaj do niego pliki dźwiękowe .ogg:

```
RESOURCE_PACK/
  ├── assets/
  │   ├── minecraft/
  │   └── customsounds/
  │       ├── sounds.json
  │       └── sounds/
  │           ├── sword_slash1.ogg
  │           ├── spell_cast1.ogg
  │           ├── spell_cast2.ogg
  │           └── dragon_roar.ogg
  ├── pack.mcmeta
  └── pack.png
```

:::warning Wymagania dotyczące plików dźwiękowych
- **Format**: Musi to być format .ogg (Ogg Vorbis)
- **Zalecane mono**: Stereo też działa, ale mono jest lepsze dla dźwięku pozycyjnego
- **Częstotliwość próbkowania**: Zalecane 44,1 kHz lub 48 kHz
- **Rozmiar pliku**: Utrzymuj małe pliki, aby przyspieszyć pobieranie
:::

### Krok 6: Utwórz pack.mcmeta

Utwórz plik `pack.mcmeta` z poprawnym formatem wersji:

```json
{
  "pack": {
    "pack_format": 15,
    "description": "Custom sounds for MyServer"
  }
}
```

#### Wersje pack format

| Wersja Minecraft | pack_format |
|-------------------|-------------|
| 1.20.2 - 1.20.4   | 18          |
| 1.20 - 1.20.1     | 15          |
| 1.19.4            | 13          |
| 1.19 - 1.19.3     | 12          |
| 1.18 - 1.18.2     | 9           |

Sprawdź w Google, jakie wartości obowiązują dla pozostałych wersji

## Używanie niestandardowych dźwięków w ExecutableItems

Gdy paczka zasobów jest już utworzona i zastosowana, użyj komendy PLAYSOUND:

### Podstawowe użycie

```yaml
activators:
  sword_attack:
    option: PLAYER_ALL_CLICK
    playerCommands:
    - "minecraft:playsound customsounds:epic_sword_slash master @a"
```


### Dźwięk pozycyjny

```yaml
activators:
  boss_spawn:
    option: PROJECTILE_HIT_BLOCK
    blockCommands:
    - "minecraft:playsound customsounds:boss_roar master @a %block_x% %block_y% %block_z% %world%"
    # Plays at specific coordinates
```

## Konwersja plików audio do OGG

Jeśli masz pliki MP3, WAV lub w innych formatach audio, musisz je przekonwertować do OGG:

### Użycie Audacity (darmowe)

1. Pobierz Audacity: https://www.audacityteam.org/
2. Otwórz swój plik audio
3. Opcjonalnie: Przekonwertuj na mono (Tracks → Mix → Mix Stereo down to Mono)
4. File → Export → Export as OGG
5. Wybierz ustawienia jakości (jakość 5-7 to dobry kompromis)

### Użycie konwerterów online

- CloudConvert: https://cloudconvert.com/mp3-to-ogg
- Online-Convert: https://audio.online-convert.com/convert-to-ogg

## Wdrażanie paczki zasobów

### Metoda 1: Paczka zasobów serwera (zalecana)

Wgraj swoją paczkę zasobów i skonfiguruj ją w `server.properties`:

```properties
resource-pack=https://your-url.com/resourcepack.zip
resource-pack-sha1=<SHA1 hash>
require-resource-pack=true
```

:::tip Opcje hostingu
- Dropbox (pobierz bezpośredni link)
- Google Drive (użyj konwertera linków pobierania)
- Własny serwer WWW
- Wydania na GitHub
:::

## Rozwiązywanie problemów

### Dźwięki się nie odtwarzają

**Problem**: Komendy się wykonują, ale nie słychać dźwięku

**Rozwiązania**:
1. ✅ Sprawdź, czy paczka zasobów jest zastosowana (`/playsound` test z dźwiękiem vanilla)
2. ✅ Sprawdź, czy plik dźwiękowy ma format .ogg (a nie .mp3, .wav itp.)
3. ✅ Sprawdź składnię sounds.json (użyj walidatora JSON)
4. ✅ Sprawdź, czy ścieżka do pliku zgadza się dokładnie (wielkość liter ma znaczenie)
5. ✅ Przetestuj za pomocą `/playsound customsounds:your_sound master @s`

### Paczka zasobów się nie ładuje

**Problem**: Paczka zasobów serwera nie pobiera się u graczy

**Rozwiązania**:
1. ✅ Sprawdź, czy URL paczki zasobów to bezpośredni link do pobrania
2. ✅ Sprawdź, czy format wersji w pack.mcmeta zgadza się z wersją serwera
3. ✅ Upewnij się, że rozmiar paczki nie przekracza 100 MB (limit klienta)
4. ✅ Sprawdź, czy hash SHA1 w server.properties zgadza się z plikiem

### Odtwarza się zły dźwięk

**Problem**: Odtwarza się inny dźwięk, niż oczekiwano

**Rozwiązania**:
1. ✅ Sprawdź, czy w sounds.json nie ma zduplikowanych sound ID
2. ✅ Sprawdź, czy namespace jest poprawny i zapisany małymi literami (customsounds: zamiast minecraft:)
3. ✅ Sprawdź, czy w nazwach plików dźwiękowych nie ma literówek


## Powiązana dokumentacja

- [Format paczki zasobów (Minecraft Wiki)](https://minecraft.wiki/w/Resource_Pack)
- [Lista aktywatorów](/executableitems/configurations/activator-configuration/list-of-the-activators)

## Dodatkowe zasoby

- **Pobieranie Audacity**: https://www.audacityteam.org/
- **Darmowe efekty dźwiękowe**:
  - Freesound: https://freesound.org/
  - Zapsplat: https://www.zapsplat.com/
- **Konwertery OGG**: https://cloudconvert.com/mp3-to-ogg
- **Walidator JSON**: https://jsonlint.com/
