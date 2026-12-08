---
description: >-
  Zjisti, jak vytvořit vlastní textury předmětů ve verzích Minecraft 1.13 až
  1.21.3 pomocí Custom Model Data a balíčku zdrojů v ExecutableItems.
source_hash: 0009e0522a21f996
translated_at: '2026-12-08T14:36:41.572Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
# Vlastní textury předmětů (Minecraft 1.13 - 1.21.3)

Tento podrobný návod tě naučí, jak vytvořit vlastní textury předmětů ve verzích Minecraft 1.13 až 1.21.3 pomocí Custom Model Data a balíčků zdrojů.

:::warning Textury brnění
Tento tutoriál **nepokrývá** změnu textur brnění. Pro brnění budeš muset použít OptiFine CIT (Custom Item Textures). Pro návody k této metodě vyhledej "OptiFine armor retexturing".
:::

:::danger Důležitá pravidla pojmenování
**VŠECHNY názvy souborů a složek MUSÍ být pouze malými písmeny.**

Použití velkých písmen způsobí, že se textury nenačtou. Vždy používej `custom_sword` místo `CustomSword`.
:::

## Video tutoriál

Pokud dáváš přednost videu, tento tutoriál vychází z následujícího videa:

<iframe width="560" height="315" src="https://www.youtube.com/embed/y-t1YMslFLM" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>

## Předpoklady

- **Textový editor**: Použij Notepad++, VS Code nebo podobný (NE běžný Notepad)
- **Editor obrázků**: Photoshop, Paint.NET, GIMP nebo Paint 3D
- **Nástroj pro kompresi**: WinRAR, 7-Zip nebo komprese zabudovaná v operačním systému
- **Základní znalost JSON** (užitečná, ale není nutná)

:::tip Přípony souborů
Žádný ze souborů, které vytvoříš, není soubor `.txt`. Ujisti se, že tvůj editor umí ukládat konkrétní typy souborů, jako `.json`, `.mcmeta` a `.png`.
:::

## Část 1: Nastavení tvého ExecutableItem

### Krok 1: Vytvoř svůj předmět

Nejprve vytvoř ExecutableItem, který bude používat vlastní texturu:

```
/ei create my_custom_pickaxe
```

### Krok 2: Nastav základní vlastnosti

Nastav zobrazovaný název předmětu, lore a další funkce, které chceš:

```
/ei edit my_custom_pickaxe
```

Příklad konfigurace:
- **Name**: `&b&lCustom Pickaxe`
- **Material**: `DIAMOND_PICKAXE`
- **Lore**: Přidej libovolný popisný text

## Část 2: Vytvoření textury

### Krok 3: Navrhni obrázek textury

Vytvoř svou vlastní texturu v editoru obrázků:

**Požadavky:**
- **Formát**: PNG s podporou průhlednosti
- **Rozlišení**: 16x16 pixelů (nebo mocnina čísla 2: 32x32, 64x64, 128x128 atd.)
- **Název souboru**: Použij malá písmena s podtržítky (např. `custom_pickaxe.png`)

:::tip Rozlišení obrázku
Standardem je 16x16, ale pro detailnější textury můžeš použít vyšší rozlišení, například 32x32 nebo 64x64. Jen zachovej mocninu čísla 2.
:::

Ulož soubor s texturou, budeš ho potřebovat v další části.

## Část 3: Vytvoření balíčku zdrojů

### Krok 4: Vytvoř strukturu složek

Vytvoř následující strukturu složek:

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

### Krok 5: Vytvoř pack.mcmeta

V kořenové složce vytvoř `pack.mcmeta`:

```json
{
  "pack": {
    "pack_format": 15,
    "description": "§eExecutableItems Custom Textures"
  }
}
```

:::info Pack format podle verze
Vyber správný `pack_format` pro svou verzi Minecraft:
- **15** = 1.20.5 - 1.21.1
- **34** = 1.20.2 - 1.20.4
- **18** = 1.20 - 1.20.1
- **15** = 1.19.4
- **13** = 1.19.3
- **12** = 1.19 - 1.19.2
- **9** = 1.18 - 1.18.2
- **8** = 1.17 - 1.17.1
- **6** = 1.16.2 - 1.16.5

Všechny verze najdeš v [úplném seznamu pack formátů](https://minecraft.wiki/w/Pack_format).
:::

### Krok 6: Přidej soubor s texturou

1. Přejdi do `assets/minecraft/textures/item/custom_textures/`
2. Vlož sem svůj PNG soubor s texturou (např. `custom_pickaxe.png`)

### Krok 7: Zjisti základní materiál předmětu

Potřebuješ znát Minecraft ID základního předmětu:

1. Stiskni v Minecraftu **F3 + H** pro zapnutí pokročilých popisků (Advanced Tooltips)
2. Najeď na předmět a zobrazí se jeho ID (např. `minecraft:diamond_pickaxe`)
3. Pro názvy souborů použij část za dvojtečkou (např. `diamond_pickaxe`)

![ID předmětu zobrazené pomocí Advanced Tooltips](https://media.ssomar.com/m/docs-img-image-185.png)

:::warning Důležité: použij Minecraft ID
Název souboru MUSÍ odpovídat Minecraft ID předmětu, nikoli:
- ❌ zobrazovanému názvu tvého předmětu
- ❌ názvu tvého souboru s texturou
- ❌ ID tvého ExecutableItem
- ✅ Minecraft ID materiálu (např. `diamond_pickaxe`)
:::

### Krok 8: Vytvoř soubor základního modelu

V `assets/minecraft/models/item/` vytvoř `diamond_pickaxe.json`:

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

**Vysvětlení polí:**

- `"parent"`: Typ základního modelu
  - Pro většinu předmětů použij `"generated"`
  - Použij `"handheld"`, pokud předmět vypadá špatně, když ho držíš v ruce
- `"layer0"`: Výchozí vanilla textura
- `"overrides"`: Pole mapování custom model data
- `"custom_model_data"`: Číslo, které nastavíš v ExecutableItems
- `"model"`: Cesta k tvému souboru vlastního modelu

:::tip Více vlastních textur
Chceš-li přidat další vlastní textury pro stejný předmět, přidej další položky override:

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

### Krok 9: Vytvoř soubor vlastního modelu

1. Vytvoř složku: `assets/minecraft/models/item/diamond_pickaxe/`
2. Uvnitř této složky vytvoř soubor: `1.json`

Obsah souboru `1.json`:

```json
{
    "parent": "item/handheld",
    "textures": {
        "layer0": "item/custom_textures/custom_pickaxe"
    }
}
```

**Vysvětlení cesty k textuře:**

Hodnota `"layer0"` je cesta relativní k `assets/minecraft/textures/`:
- Cesta: `item/custom_textures/custom_pickaxe`
- Úplná cesta: `assets/minecraft/textures/item/custom_textures/custom_pickaxe.png`

:::danger Častá chyba: nesprávná cesta k textuře
Nejčastější chybou je nastavení špatné cesty v `layer0`. Dvakrát zkontroluj, že:
1. Cesta odpovídá struktuře tvých složek
2. Nezahrnuješ příponu `.png`
3. Cesta začíná uvnitř složky `textures/`
:::

### Krok 10: Zabal balíček zdrojů

#### Pro Windows (WinRAR/7-Zip):
1. Vyber `pack.mcmeta` a složku `assets`
2. Klikni pravým tlačítkem → Add to archive / Compress
3. Zvol formát `.zip`
4. Pojmenuj ho `ExecutableItemsTexturePack.zip`

#### Pro Mac/Linux:
1. Vyber `pack.mcmeta` a složku `assets`
2. Zkomprimuj do ZIP pomocí zabudované komprese
3. Nebo ho vlož do složky a pro lokální testování použij tak, jak je

![Vytvoření souboru ZIP](https://media.ssomar.com/m/docs-img-image-244.png)

![Změna na formát .ZIP](https://media.ssomar.com/m/docs-img-image-158.png)

### Krok 11: Nainstaluj balíček zdrojů

1. Vlož soubor `.zip` do `.minecraft/resourcepacks/`
2. Spusť Minecraft
3. Přejdi do Options → Resource Packs
4. Aktivuj svůj balíček kliknutím na šipku

## Část 4: Propojení ExecutableItems s texturou

### Krok 12: Nastav Custom Model Data

Uprav svůj ExecutableItem:

```
/ei edit my_custom_pickaxe
```

Přejdi do konfigurace `customModelData` a nastav ji tak, aby odpovídala tvému override:

![Nastavení Custom Model Data](https://media.ssomar.com/m/docs-img-image-163.png)

Nastav hodnotu na `1` (nebo na jakékoli číslo, které jsi použil v override):

![Nastavení hodnoty na 1](https://media.ssomar.com/m/docs-img-image-61.png)

**V konfiguračním souboru to vypadá takto:**

```yaml
customModelData: 1
```

### Krok 13: Otestuj svou vlastní texturu

Dej si předmět:

```
/ei give my_custom_pickaxe
```

Nyní bys měl vidět svou vlastní texturu!

![Vlastní textura v inventáři](https://media.ssomar.com/m/docs-img-image-364.png)

![Vlastní textura v ruce](https://media.ssomar.com/m/docs-img-image-392.png)

## Řešení problémů

| Problém | Řešení |
|---------|----------|
| **Textura se nezobrazuje** | Zkontroluj, že všechny názvy souborů jsou psané malými písmeny |
| **Fialová/černá textura** | Ověř, že cesta `layer0` odpovídá umístění tvé textury |
| **Balíček se nenačítá** | Zkontroluj, že `pack_format` odpovídá tvé verzi Minecraft |
| **Nesprávný vzhled předmětu** | Změň `"generated"` na `"handheld"` v parentu modelu |
| **Předmět vypadá jako vanilla** | Ověř, že `customModelData` v EI odpovídá číslu v tvém override |

## Pokročilé tipy

### Organizace více textur

Vytvoř podsložky pro různé typy předmětů:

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

Podle toho uprav své cesty:
```json
"layer0": "item/custom_textures/weapons/sword_fire"
```

### Použití 3D modelů

Pro 3D modely vytvořené v [Blockbench](https://www.blockbench.net/):

1. Vytvoř svůj model v Blockbench
2. Exportuj jako "Java Block/Item"
3. Nahraď obsah svého `1.json` exportovaným modelem
4. Ujisti se, že cesty k texturám odpovídají struktuře tvého balíčku

### Nasazení na server

Chceš-li používat vlastní textury na serveru, budeš muset balíček zdrojů hostovat online. Návod najdeš v naší [příručce k nahrání balíčku textur](./uploading-texture-pack.md).

## Stáhnout ukázkový balíček

Pokud máš problém postupovat podle kroků, stáhni si tento ukázkový balíček a podívej se na správnou strukturu:

[Stáhnout ExecutableItemsTexturePackExample.zip](/img/ExecutableItemsTexturePackExample.zip)

## Další zdroje

- [Minecraft Wiki: Resource Pack](https://minecraft.wiki/w/Resource_pack)
- [Minecraft Wiki: Model Format](https://minecraft.wiki/w/Model)
- [Historie verzí pack formátu](https://minecraft.wiki/w/Pack_format)
- [Blockbench - bezplatný editor 3D modelů](https://www.blockbench.net/)

---

Potřebuješ pomoc? Připoj se k naší [komunitě na Discordu](https://discord.gg/ExecutableItems) a zeptej se v kanálech podpory!
