---
description: >-
  Dowiedz się, jak tworzyć niestandardowe tekstury przedmiotów w Minecraft 1.13
  - 1.21.3 za pomocą Custom Model Data i paczki zasobów w ExecutableItems.
source_hash: 0009e0522a21f996
translated_at: '2026-12-08T14:02:15.872Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
# Niestandardowe tekstury przedmiotów (Minecraft 1.13 - 1.21.3)

Ten obszerny poradnik pokaże ci, jak tworzyć niestandardowe tekstury przedmiotów w wersjach Minecraft od 1.13 do 1.21.3 za pomocą Custom Model Data i paczek zasobów.

:::warning Tekstury zbroi
Ten poradnik **nie** obejmuje zmiany tekstur zbroi. Do zbroi musisz użyć OptiFine CIT (Custom Item Textures). Wyszukaj frazę „OptiFine armor retexturing”, aby znaleźć poradniki dotyczące tej metody.
:::

:::danger Ważne zasady nazewnictwa
**WSZYSTKIE nazwy plików i folderów MUSZĄ składać się wyłącznie z małych liter.**

Użycie wielkich liter spowoduje, że tekstury się nie załadują. Zawsze używaj `custom_sword` zamiast `CustomSword`.
:::

## Poradnik wideo

Jeśli wolisz format wideo, ten poradnik powstał na podstawie poniższego filmu:

<iframe width="560" height="315" src="https://www.youtube.com/embed/y-t1YMslFLM" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>

## Wymagania wstępne

- **Edytor tekstu**: użyj Notepad++, VS Code lub podobnego (NIE zwykłego Notatnika)
- **Edytor grafiki**: Photoshop, Paint.NET, GIMP lub Paint 3D
- **Narzędzie do kompresji**: WinRAR, 7-Zip lub wbudowana kompresja systemu
- **Podstawowa znajomość JSON** (przydatna, ale niewymagana)

:::tip Rozszerzenia plików
Żaden z plików, które tworzysz, nie jest plikiem `.txt`. Upewnij się, że twój edytor potrafi zapisywać pliki określonych typów, takich jak `.json`, `.mcmeta` i `.png`.
:::

## Część 1: Przygotowanie ExecutableItem

### Krok 1: Utwórz swój przedmiot

Najpierw utwórz ExecutableItem, który będzie używać niestandardowej tekstury:

```
/ei create my_custom_pickaxe
```

### Krok 2: Skonfiguruj podstawowe właściwości

Ustaw nazwę wyświetlaną przedmiotu, opis (lore) i wszystkie inne funkcje, które chcesz mieć:

```
/ei edit my_custom_pickaxe
```

Przykładowa konfiguracja:
- **Name**: `&b&lCustom Pickaxe`
- **Material**: `DIAMOND_PICKAXE`
- **Lore**: dodaj dowolny tekst opisowy

## Część 2: Tworzenie tekstury

### Krok 3: Zaprojektuj obraz tekstury

Utwórz swoją niestandardową teksturę w edytorze grafiki:

**Wymagania:**
- **Format**: PNG z obsługą przezroczystości
- **Rozdzielczość**: 16x16 pikseli (lub potęga liczby 2: 32x32, 64x64, 128x128 itd.)
- **Nazwa pliku**: używaj małych liter z podkreśleniami (np. `custom_pickaxe.png`)

:::tip Rozdzielczość obrazu
Standardem jest 16x16, ale możesz użyć wyższych rozdzielczości, takich jak 32x32 lub 64x64, aby uzyskać bardziej szczegółowe tekstury. Pamiętaj tylko, żeby była to potęga liczby 2.
:::

Zapisz plik tekstury, bo będzie ci potrzebny w następnej sekcji.

## Część 3: Budowanie paczki zasobów

### Krok 4: Utwórz strukturę folderów

Utwórz następującą strukturę folderów:

```
ExecutableItemsTexturePack/
├── pack.mcmeta
├── pack.png (optional)
└── assets/
    └── minecraft/
        ├── textures/
        │   └── item/
        │       └── custom_textures/
        │           └── custom_pickaxe.png
        └── models/
            └── item/
                ├── diamond_pickaxe/
                │   └── 1.json
                └── diamond_pickaxe.json
```

### Krok 5: Utwórz pack.mcmeta

W folderze głównym utwórz `pack.mcmeta`:

```json
{
  "pack": {
    "pack_format": 15,
    "description": "§eExecutableItems Custom Textures"
  }
}
```

:::info Pack Format według wersji
Wybierz właściwy `pack_format` dla swojej wersji Minecraft:
- **15** = 1.20.5 - 1.21.1
- **34** = 1.20.2 - 1.20.4
- **18** = 1.20 - 1.20.1
- **15** = 1.19.4
- **13** = 1.19.3
- **12** = 1.19 - 1.19.2
- **9** = 1.18 - 1.18.2
- **8** = 1.17 - 1.17.1
- **6** = 1.16.2 - 1.16.5

Zobacz [pełną listę pack format](https://minecraft.wiki/w/Pack_format) dla wszystkich wersji.
:::

### Krok 6: Dodaj plik tekstury

1. Przejdź do `assets/minecraft/textures/item/custom_textures/`
2. Umieść tutaj swój plik tekstury PNG (np. `custom_pickaxe.png`)

### Krok 7: Ustal bazowy materiał przedmiotu

Musisz znać Minecraft ID przedmiotu bazowego:

1. Naciśnij **F3 + H** w Minecraft, aby włączyć Advanced Tooltips
2. Najedź kursorem na przedmiot, aby zobaczyć jego ID (np. `minecraft:diamond_pickaxe`)
3. W nazwach plików użyj części po dwukropku (np. `diamond_pickaxe`)

![Item ID shown with Advanced Tooltips](https://media.ssomar.com/m/docs-img-image-185.png)

:::warning Kluczowe: użyj Minecraft ID
Nazwa pliku MUSI odpowiadać Minecraft ID przedmiotu, a nie:
- ❌ nazwie wyświetlanej twojego przedmiotu
- ❌ nazwie pliku twojej tekstury
- ❌ ID twojego ExecutableItem
- ✅ ID materiału Minecraft (np. `diamond_pickaxe`)
:::

### Krok 8: Utwórz bazowy plik modelu

W `assets/minecraft/models/item/` utwórz `diamond_pickaxe.json`:

```json
{
    "parent": "minecraft:item/generated",
    "textures": {
        "layer0": "minecraft:item/diamond_pickaxe"
    },
    "overrides": [
        {
            "predicate": {
                "custom_model_data": 1
            },
            "model": "item/diamond_pickaxe/1"
        }
    ]
}
```

**Objaśnienie pól:**

- `"parent"`: bazowy typ modelu
  - Użyj `"generated"` w przypadku większości przedmiotów
  - Użyj `"handheld"`, jeśli przedmiot wygląda źle podczas trzymania w ręce
- `"layer0"`: domyślna tekstura vanilla
- `"overrides"`: tablica mapowań custom model data
- `"custom_model_data"`: liczba, którą ustawisz w ExecutableItems
- `"model"`: ścieżka do twojego pliku niestandardowego modelu

:::tip Wiele niestandardowych tekstur
Aby dodać kolejne niestandardowe tekstury dla tego samego przedmiotu, dodaj więcej wpisów override:

```json
"overrides": [
    {
        "predicate": {
            "custom_model_data": 1
        },
        "model": "item/diamond_pickaxe/1"
    },
    {
        "predicate": {
            "custom_model_data": 2
        },
        "model": "item/diamond_pickaxe/2"
    },
    {
        "predicate": {
            "custom_model_data": 3
        },
        "model": "item/diamond_pickaxe/3"
    }
]
```
:::

### Krok 9: Utwórz plik niestandardowego modelu

1. Utwórz folder: `assets/minecraft/models/item/diamond_pickaxe/`
2. Utwórz w tym folderze plik: `1.json`

Zawartość `1.json`:

```json
{
    "parent": "item/handheld",
    "textures": {
        "layer0": "item/custom_textures/custom_pickaxe"
    }
}
```

**Objaśnienie ścieżki tekstury:**

Wartość `"layer0"` to ścieżka względna wobec `assets/minecraft/textures/`:
- Ścieżka: `item/custom_textures/custom_pickaxe`
- Pełna ścieżka: `assets/minecraft/textures/item/custom_textures/custom_pickaxe.png`

:::danger Częsty błąd: nieprawidłowa ścieżka tekstury
Najczęstszym błędem jest ustawienie złej ścieżki w `layer0`. Upewnij się dokładnie, że:
1. Ścieżka odpowiada twojej strukturze folderów
2. Nie dodajesz rozszerzenia `.png`
3. Ścieżka zaczyna się od wnętrza folderu `textures/`
:::

### Krok 10: Spakuj paczkę zasobów

#### Dla Windows (WinRAR/7-Zip):
1. Zaznacz `pack.mcmeta` i folder `assets`
2. Kliknij prawym przyciskiem myszy → Add to archive / Compress
3. Wybierz format `.zip`
4. Nazwij go `ExecutableItemsTexturePack.zip`

#### Dla Mac/Linux:
1. Zaznacz `pack.mcmeta` i folder `assets`
2. Skompresuj do ZIP za pomocą wbudowanej kompresji
3. Albo umieść w folderze i użyj w takiej postaci do lokalnych testów

![Creating ZIP file](https://media.ssomar.com/m/docs-img-image-244.png)

![Change to .ZIP format](https://media.ssomar.com/m/docs-img-image-158.png)

### Krok 11: Zainstaluj paczkę zasobów

1. Umieść plik `.zip` w `.minecraft/resourcepacks/`
2. Uruchom Minecraft
3. Przejdź do Options → Resource Packs
4. Włącz swoją paczkę, klikając strzałkę

## Część 4: Połączenie ExecutableItems z teksturą

### Krok 12: Ustaw Custom Model Data

Edytuj swój ExecutableItem:

```
/ei edit my_custom_pickaxe
```

Przejdź do konfiguracji `customModelData` i ustaw ją tak, aby odpowiadała twojemu override:

![Custom Model Data setting](https://media.ssomar.com/m/docs-img-image-163.png)

Ustaw wartość `1` (albo dowolną liczbę, której użyłeś w override):

![Setting value to 1](https://media.ssomar.com/m/docs-img-image-61.png)

**W pliku konfiguracyjnym wygląda to tak:**

```yaml
customModelData: 1
```

### Krok 13: Przetestuj niestandardową teksturę

Daj sobie przedmiot:

```
/ei give my_custom_pickaxe
```

Powinieneś teraz zobaczyć swoją niestandardową teksturę!

![Custom texture in inventory](https://media.ssomar.com/m/docs-img-image-364.png)

![Custom texture when held](https://media.ssomar.com/m/docs-img-image-392.png)

## Rozwiązywanie problemów

| Problem | Rozwiązanie |
|---------|----------|
| **Tekstura się nie wyświetla** | Sprawdź, czy wszystkie nazwy plików składają się z małych liter |
| **Fioletowa/czarna tekstura** | Sprawdź, czy ścieżka `layer0` odpowiada lokalizacji twojej tekstury |
| **Paczka się nie ładuje** | Sprawdź, czy `pack_format` odpowiada twojej wersji Minecraft |
| **Nieprawidłowy wygląd przedmiotu** | Zmień `"generated"` na `"handheld"` w parent modelu |
| **Przedmiot wygląda jak vanilla** | Sprawdź, czy `customModelData` w EI odpowiada liczbie z twojego override |

## Zaawansowane wskazówki

### Organizowanie wielu tekstur

Utwórz podfoldery dla różnych typów przedmiotów:

```
custom_textures/
├── weapons/
│   ├── sword_fire.png
│   └── sword_ice.png
├── tools/
│   └── pickaxe_emerald.png
└── misc/
    └── wand_magic.png
```

Odpowiednio zaktualizuj swoje ścieżki:
```json
"layer0": "item/custom_textures/weapons/sword_fire"
```

### Używanie modeli 3D

Dla modeli 3D utworzonych w [Blockbench](https://www.blockbench.net/):

1. Utwórz swój model w Blockbench
2. Wyeksportuj jako „Java Block/Item”
3. Zastąp zawartość swojego `1.json` wyeksportowanym modelem
4. Upewnij się, że ścieżki tekstur odpowiadają strukturze twojej paczki

### Wdrożenie na serwerze

Aby używać niestandardowych tekstur na serwerze, musisz umieścić paczkę zasobów online. Instrukcje znajdziesz w naszym [poradniku wgrywania paczki tekstur](./uploading-texture-pack.md).

## Pobierz przykładową paczkę

Jeśli masz trudności z wykonaniem kroków, pobierz tę przykładową paczkę, aby zobaczyć prawidłową strukturę:

[Pobierz ExecutableItemsTexturePackExample.zip](/img/ExecutableItemsTexturePackExample.zip)

## Dodatkowe zasoby

- [Minecraft Wiki: Resource Pack](https://minecraft.wiki/w/Resource_pack)
- [Minecraft Wiki: Model Format](https://minecraft.wiki/w/Model)
- [Pack Format Version History](https://minecraft.wiki/w/Pack_format)
- [Blockbench - Free 3D Model Editor](https://www.blockbench.net/)

---

Potrzebujesz pomocy? Dołącz do naszej [społeczności na Discordzie](https://discord.gg/ExecutableItems) i zapytaj na kanałach wsparcia!
