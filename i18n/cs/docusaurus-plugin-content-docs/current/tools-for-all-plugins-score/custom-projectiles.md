---
description: >-
  Zjisti, jak vytvářet vlastní projektily v in-game editoru, nastavit jejich
  vlastnosti a vystřelit je. Stránka patří k pluginu SCore.
source_hash: 6fa479a1613c4cb0
translated_at: '2026-12-08T14:40:54.531Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
import CustomTag from '@site/src/components/CustomTag';

# 🏹 Custom Projectiles

Tato stránka ti pomůže naučit se vytvářet vlastní projektily a vystřelovat je.\
Pro snadnou úpravu jsme pro tebe připravili in-game editor. **Využij ho.**

:::info 
Vystřelit je jde snadno pomocí příkazů [LAUNCH](/tools-for-all-plugins-score/custom-commands/player-and-target-commands#launch) nebo [LOCATED\_LAUNCH](/tools-for-all-plugins-score/custom-commands/player-and-target-commands#located_launch). Tyto projektily nelze dávat hráčům.
:::

### Příkazy:

| Příkaz                          | Funkce                                                      |
| ------------------------------- | ----------------------------------------------------------- |
| /score projectiles              | Zobrazí všechny projektily a umožní je upravit              |
| /score projectiles-create \<id> | Otevře editor pro vytvoření nového projektilu               |
| /score projectiles-delete \<id> | Smaže projektil (vyžaduje potvrzení)                        |
| /score reload                   | Znovu načte plugin (užitečné, když upravíš projektil v .yml) |

## **Základní informace**

### Type

Toto je první věc, kterou musíš nastavit: typ projektilu, který chceš vytvořit. Score podporuje:

* ARROW
* SPECTRAL\_ARROW
* EGG
* ENDER\_PEARL
* FIREBALL
* SPLASH\_POTION
* SHULKER\_BULLET
* SNOWBALL
* TRIDENT
* WITHER\_SKULL
* DRAGON\_FIREBALL
* THROWNEXPBOTTLE
* WIND\_CHARGE
* LLAMASPIT
* FISHHOOK
* FIREWORK

Příklad:

```yaml
type: ARROW
```

### Custom name visible

* Umožňuje zobrazit vlastní název nad projektilem
* Možnosti:
  * true
  * false
* Příklad:

```yaml
customNameVisible: true
```

### Custom Name

* Toto je NÁZEV projektilu, užitečný pro customNameVisible a práci s placeholdery.
* Příklad:

```yaml
customName: '&eBullet'
```

### Visual fire

* Možnost zobrazit na projektilu vizuální oheň
* Příklad:

```yaml
visualFire: true
```

### Invisible

* Určuje, zda bude projektil neviditelný, nebo ne. Vyžaduje [ProtocolLib](https://www.spigotmc.org/resources/protocollib.1997/)
```yaml
invisible: false
```

### Pickup status

* Možnost nastavit, zda lze projektil sebrat
* Možnosti: [Pickup status](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/entity/AbstractArrow.PickupStatus.html)
* Příklad:

```yaml
pickupStatus: CREATIVE_ONLY # DISALLOWED, ALLOWED
```

### Glowing

* Určuje, zda bude mít projektil efekt zářivosti, nebo ne
* Možnosti:
  * true
  * false
* Příklad:

```yaml
glowing: true
```

### Bounce

* Určuje, zda se projektil odrazí od entity během jejího stavu nezranitelnosti.
* Možnosti:
  * true
  * false
* Příklad:

```yaml
bounce: true
```

### Gravity

* Určuje, zda bude projektil ovlivněn gravitací, nebo ne
* Možnosti:
  * true
  * false
* Příklad:

```yaml
gravity: true
```

### Velocity

* Jak rychlý bude projektil
  * <CustomTag type="version" version="1.20.5" /> Funguje také u FIREBALL, WITHER\_SKULL a DRAGON\_FIREBALL: `2.0` letí dvakrát rychleji, `1` zachovává vanilla rychlost. Před verzí 1.20.5 si zachovávají vanilla rychlost.
* Příklad:

```yaml
velocity: 2.0
```

:::danger
POŠKOZENÍ STŘELY **ARROW** BUDE TOUTO MOŽNOSTÍ OVLIVNĚNO

Rovnice: `velocity x 1 = Arrow Damage`
:::

### Particles

* Zde můžeš upravit, jaké particles se budou zobrazovat kolem projektilu.
 * `particlesType`: Typ particle 
 * `particlesAmount`: Kolik particles se vytvoří pokaždé                                                                 
 * `particlesOffSet`: Jak blízko projektilu se particles objeví                                                                
 * `particlesSpeed`: Jak rychle se particles pohybují                                                                 
 * `redstoneColor`: Změna barvy redstone particle. [Barvy](https://helpch.at/docs/1.12.2/org/bukkit/Color.html)
 * `blockType`: Z jakého bloku particle pochází. Pouze pro: BLOCK\_CRACK, BLOCK\_DUST, BLOCK\_MARKER
 * `particleDensity`: Hustota particles, užitečné, když chceš čistou stopu za projektilem

* Příklad:

```yaml
particles:
  1:
    particlesType: FLAME
    particlesAmount: 10
    particlesOffSet: 1
    particlesSpeed: 2
  2:
    particlesType: REDSTONE
    particlesAmount: 10
    particlesOffSet: 0.2
    particlesSpeed: 0.5
    redstoneColor: GRAY
  3:
    particlesType: BLOCK_DUST
    particlesAmount: 10
    particlesOffSet: 1.0
    particlesSpeed: 1.0
    particlesDelay: 1
    blockType: SPONGE
```

### Despawn delay

* Jak dlouho bude projektil existovat, v sekundách. (Podporuje desetinná čísla)
* Příklad:

```yaml
despawnDelay: 10
```

### Knockback strength

* Jak silný odhoz projektil způsobí svým cílům
* Rovnice:

`Knockback strength x 3` = Počet bloků, o které je cíl odhozen
```yaml
knockbackStrengt: 1
```

### Remove when hit block

* Určuje, zda projektil zmizí, když narazí do bloku
* Možnosti:
  * true
  * false
* Příklad:

```yaml
removeWhenHitBlock: true
```

## **Vlastní informace**

* Všechny následující informace jsou omezeny typem projektilu.

### Visual item:

* Umožňuje zamaskovat projektil za předmět
* Dostupné projektily:
* **EGG**
* **ENDER\_PEARL**
* **SNOWBALL**

Příklad:

```yaml
visualItem: diamond_sword
```

:::info
visualItem je kompatibilní s vlastní hlavou a s přidáním textur na tuto hlavu
:::

#### Custom model data

* Visual item podporuje také custom model data předmětu.

```yaml
customModelData: 37
```

#### Item Model

* Od verze 1.21.2 můžeš upravit item model projektilu.

```yaml
itemModel: mypack:mymodel
```

### Arrow

#### Critical

* Určuje, zda projektil **ARROW** za sebou zanechá stopu kritických particles
* Možnosti:
  * true
  * false
* Příklad:

```yaml
critical: true
```

:::info
Pouze pro projektil ARROW
:::

#### Damage

* Kolik poškození šíp způsobí
* Rovnice:

`<Damage> x 3` = Poškození šípu 

* Výchozí hodnota: -1
* Příklad:

```yaml
damage: 10.0
```

:::info
Nepoužívej záporné hodnoty, nic se nezmění.
:::

#### Pierce level

* Kolik mobů bude zasaženo jedním projektilem, než zmizí
* Rovnice:

`<PierceLevel> + 1` = Počet mobů, které budou zasaženy

* Pokud je hodnota nastavena na -1, projektil zmizí po zásahu 1 moba.
* Příklad:

```yaml
pierceLevel: 4
```

#### Active color | Color

* **Active color** nastavené na **true** umožňuje úpravu Color. [Barvy](https://helpch.at/docs/1.12.2/org/bukkit/Color.html)

```yaml
activeColor: true
```

* Je to barva, kterou bude šíp vyzařovat

```yaml
color: AQUA
```

#### Silent

* Určuje, zda bude šíp vydávat zvuk
* Možnosti:
  * true
  * false
* Příklad:

```yaml
silent: true
```

#### Hit sound

<CustomTag type="paper" />
* Nastav zvuk, který se přehraje, když šíp něco zasáhne. [Zvuky](https://jd.papermc.io/paper/1.21.8/org/bukkit/Sound.html)
* Funguje pro ARROW, TRIDENT a SPECTRAL\_ARROW

* Příklad:

```yaml
hitSound: BLOCK_BELL_USE
```

### Wither skull

#### Charged

* Určuje, zda je wither\_skull nabitá, nebo ne
* Možnosti:
  * true
  * false
* Příklad:

```yaml
charged: true
```

### Fireball

#### Radius

* Poloměr výbuchu
* Příklad

```yaml
radius: 3
```

#### Incendiary

* Určuje, zda projektil fireball po zásahu něčeho způsobí oheň, nebo ne
* Možnosti:
  * true
  * false
* Příklad:

```yaml
incendiary: true
```

### Firework

**Lifetime**

* Jak dlouho může ohňostroj vydržet, než zmizí (podobně jako počet použitých střelných prachů)
* Příklad:

```yaml
lifeTime: 3
```

**fireworkExplosions:**

* Nastavení barev výbuchu ohňostroje
* Příklad:

```yaml
fireworkExplosions:
    explosion_0:
      colors:
      - RGB-94-84-214
      fadeColors:
      - RGB-1-2-33
      type: BALL_LARGE
      hasTrail: true
      hasTwinkle: true
```

U barev můžeš použít buď běžné [názvy barev](https://hub.spigotmc.org/javadocs/spigot/org/bukkit/ChatColor.html), nebo `RGB-<0-255>-<0-255>-<0-255>`

## YML config

* Některé funkce zatím nelze upravit přímo ve hře

### Enchantments (TRIDENT)

<CustomTag type="version" version="1.16.4" />
* Umožňuje očarovat trojzubce.

```yaml
enchantments:
 enchantment1:
   enchantment: unbreaking
   level: 1
 enchantment3:
   enchantment: mending
   level: 1
```

### Potion effects (Splash potion)

* Umožňuje upravit efekty splash potion. [Efekty lektvarů](https://hub.spigotmc.org/javadocs/spigot/org/bukkit/potion/PotionEffectType.html)

```yaml
potionEffects:
 1:
  potionEffectType: SPEED
  duration: 20
  amplifier: 2
 2:
  potionEffectType: INCREASE_DAMAGE
  duration: 10
  amplifier: 4
```

## Kompletní YAML config

```yaml
type: TRIDENT
customNameVisible: false
customName: "Trident2"
visualFire: true
invisible: false
pickupStatus: DISALLOWED
glowing: true
critical: false
bounce: true
gravity: true
damage: -1
velocity: 1
knockbackStrength: -1
pierceLevel: -1
despawnDelay: 3
removeWhenHitBlock: false
enchantments:
  enchantment1:
    enchantment: unbreaking
    level: 1
  enchantment3:
    enchantment: mending
    level: 1
particles:
  1:
    particlesType: WATER_BUBBLE
    particlesAmount: 10
    particlesOffSet: 0.5
    particlesSpeed: 0.3
    particlesDelay: 1
#visualItem: DIAMOND_SWORD
#customModelData: 5
#critical: true
#charged: true
#radius: 3
#incendiary: true
#lifeTime: 3
#fireworkExplosions:
#    explosion_0:
#      colors:
#      - RGB-94-84-214
#      fadeColors:
#      - RGB-1-2-33
#      type: BALL_LARGE
#      hasTrail: true
#      hasTwinkle: true
```
