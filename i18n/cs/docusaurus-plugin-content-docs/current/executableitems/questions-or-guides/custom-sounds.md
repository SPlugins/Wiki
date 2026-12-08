---
description: >-
  Zjisti, jak přidat vlastní zvuky do ExecutableItems pomocí balíčku zdrojů,
  sounds.json a příkazu PLAYSOUND, bez nahrazení vanilla zvuků.
source_hash: 66cf4b862fca2e2f
translated_at: '2026-12-08T14:41:45.823Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
# Vlastní zvuky

:::info
Tato metoda přidává nové vlastní zvuky **bez** nahrazení jakýchkoli existujících vanilla zvuků.
:::

Vlastní zvuky se v Minecraft spravují pomocí balíčků zdrojů.

## Přehled

Chceš-li přidat vlastní zvuky do svých ExecutableItems, budeš muset:
1. Vytvořit balíček zdrojů s vlastními zvukovými soubory
2. Nastavit soubor sounds.json, aby své zvuky zaregistroval
3. Použít příkaz /playsound v ExecutableItems k jejich přehrání

## Návod krok za krokem

### Krok 1: Vytvoř základní strukturu balíčku zdrojů

Nejdřív vytvoř základní strukturu složek balíčku zdrojů:

```
RESOURCE_PACK/
  ├── assets/
  ├── pack.mcmeta
  └── pack.png
```

- `pack.mcmeta` - Obsahuje metadata balíčku zdrojů (verze, popis)
- `pack.png` - Ikona balíčku zdrojů (volitelná, ale doporučená)

### Krok 2: Přidej složku vlastního namespace

Ve složce `assets` vytvoř složku svého vlastního namespace. Měl by to být unikátní název, aby nevznikaly konflikty:

```
RESOURCE_PACK/
  ├── assets/
  │   ├── minecraft/
  │   └── customsounds/    # Your custom namespace
  ├── pack.mcmeta
  └── pack.png
```

:::tip Pojmenování namespace
Zvol popisný namespace, například název svého serveru nebo pluginu. Příklady: `myserver`, `customitems`, `epicrpg`
:::

### Krok 3: Vytvoř sounds.json

Ve složce svého vlastního namespace vytvoř soubor `sounds.json`:

```
RESOURCE_PACK/
  ├── assets/
  │   ├── minecraft/
  │   └── customsounds/
  │       └── sounds.json
  ├── pack.mcmeta
  └── pack.png
```

### Krok 4: Nastav sounds.json

Uprav soubor `sounds.json` a zaregistruj své vlastní zvuky:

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

#### Vysvětlení struktury sounds.json

- **Sound ID** (např. `epic_sword_slash`): Název, který budeš používat v příkazech
- **subtitle**: Volitelný text zobrazený, když jsou zapnuté titulky
- **sounds**: Pole cest k zvukovým souborům (bez přípony .ogg)

:::info Cesty ke zvukům
`"customsounds:sword_slash1"` znamená, že soubor se nachází v:
`assets/customsounds/sounds/sword_slash1.ogg`

Formát je: `namespace:path_inside_sounds_folder`
:::

### Krok 5: Přidej své zvukové soubory

Ve svém namespace vytvoř složku `sounds` a přidej do ní své zvukové soubory .ogg:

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

:::warning Požadavky na zvukové soubory
- **Formát**: Musí to být formát .ogg (Ogg Vorbis)
- **Doporučeno mono**: Stereo funguje, ale mono je lepší pro pozicovaný zvuk
- **Vzorkovací frekvence**: Doporučeno 44,1 kHz nebo 48 kHz
- **Velikost souboru**: Udržuj soubory malé pro rychlejší stahování
:::

### Krok 6: Vytvoř pack.mcmeta

Vytvoř soubor `pack.mcmeta` se správným formátováním verze:

```json
{
  "pack": {
    "pack_format": 15,
    "description": "Custom sounds for MyServer"
  }
}
```

#### Verze pack formátu

| Verze Minecraft | pack_format |
|-------------------|-------------|
| 1.20.2 - 1.20.4   | 18          |
| 1.20 - 1.20.1     | 15          |
| 1.19.4            | 13          |
| 1.19 - 1.19.3     | 12          |
| 1.18 - 1.18.2     | 9           |

Ostatní verze najdeš na Googlu.

## Použití vlastních zvuků v ExecutableItems

Jakmile je tvůj balíček zdrojů vytvořen a aplikován, použij příkaz PLAYSOUND:

### Základní použití

```yaml
activators:
  sword_attack:
    option: PLAYER_ALL_CLICK
    playerCommands:
    - "minecraft:playsound customsounds:epic_sword_slash master @a"
```


### Poziční zvuk

```yaml
activators:
  boss_spawn:
    option: PROJECTILE_HIT_BLOCK
    blockCommands:
    - "minecraft:playsound customsounds:boss_roar master @a %block_x% %block_y% %block_z% %world%"
    # Plays at specific coordinates
```

## Převod zvukových souborů do OGG

Pokud máš MP3, WAV nebo jiné zvukové formáty, musíš je převést do OGG:

### Pomocí Audacity (zdarma)

1. Stáhni Audacity: https://www.audacityteam.org/
2. Otevři svůj zvukový soubor
3. Volitelně: Převeď na mono (Tracks → Mix → Mix Stereo down to Mono)
4. File → Export → Export as OGG
5. Vyber nastavení kvality (kvalita 5-7 je dobrý kompromis)

### Pomocí online převodníků

- CloudConvert: https://cloudconvert.com/mp3-to-ogg
- Online-Convert: https://audio.online-convert.com/convert-to-ogg

## Nasazení balíčku zdrojů

### Metoda 1: Balíček zdrojů serveru (doporučeno)

Nahraj svůj balíček zdrojů a nastav ho v `server.properties`:

```properties
resource-pack=https://your-url.com/resourcepack.zip
resource-pack-sha1=<SHA1 hash>
require-resource-pack=true
```

:::tip Možnosti hostingu
- Dropbox (získej přímý odkaz)
- Google Drive (použij převodník odkazu ke stažení)
- Vlastní webový server
- Vydání na GitHub
:::

## Řešení problémů

### Zvuky se nepřehrávají

**Problém**: Příkazy se provedou, ale žádný zvuk se nepřehraje

**Řešení**:
1. ✅ Ověř, že je balíček zdrojů aplikován (`/playsound` otestuj to vanilla zvukem)
2. ✅ Zkontroluj, že zvukový soubor je ve formátu .ogg (ne .mp3, .wav atd.)
3. ✅ Ověř syntaxi souboru sounds.json (použij validátor JSON)
4. ✅ Zkontroluj, že cesta k souboru přesně odpovídá (rozlišují se malá a velká písmena)
5. ✅ Otestuj pomocí `/playsound customsounds:your_sound master @s`

### Balíček zdrojů se nenačítá

**Problém**: Balíček zdrojů serveru se hráčům nestáhne

**Řešení**:
1. ✅ Ověř, že URL balíčku zdrojů je odkaz na přímé stažení
2. ✅ Zkontroluj, že formát verze v pack.mcmeta odpovídá verzi serveru
3. ✅ Ujisti se, že velikost balíčku je pod 100 MB (limit klienta)
4. ✅ Ověř, že hash SHA1 v server.properties odpovídá souboru

### Přehrává se špatný zvuk

**Problém**: Přehrává se jiný zvuk, než se očekává

**Řešení**:
1. ✅ Zkontroluj, zda se v sounds.json nevyskytují duplicitní sound ID
2. ✅ Ověř, že namespace je správný a psaný malými písmeny (customsounds: vs minecraft:)
3. ✅ Zkontroluj, zda se v názvech zvukových souborů nevyskytují překlepy


## Související dokumentace

- [Formát balíčku zdrojů (Minecraft Wiki)](https://minecraft.wiki/w/Resource_Pack)
- [Seznam aktivátorů](/executableitems/configurations/activator-configuration/list-of-the-activators)

## Další zdroje

- **Stažení Audacity**: https://www.audacityteam.org/
- **Zvukové efekty zdarma**:
  - Freesound: https://freesound.org/
  - Zapsplat: https://www.zapsplat.com/
- **Převodníky OGG**: https://cloudconvert.com/mp3-to-ogg
- **Validátor JSON**: https://jsonlint.com/
