---
description: >-
  Dowiedz się, jak tworzyć niestandardowe pociski w SCore: edytor w grze, typy,
  cząsteczki, prędkość, obrażenia i komendy do ich wystrzeliwania.
source_hash: 6fa479a1613c4cb0
translated_at: '2026-12-08T14:06:43.787Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
import CustomTag from '@site/src/components/CustomTag';

# 🏹 Niestandardowe pociski

Ta strona pomoże Ci nauczyć się tworzyć niestandardowe pociski i je wystrzeliwać.\
Przygotowaliśmy dla Ciebie edytor w grze, który upraszcza edycję. **Skorzystaj z niego.**

:::info 
Aby je wystrzelić, wystarczy użyć komend [LAUNCH](/tools-for-all-plugins-score/custom-commands/player-and-target-commands#launch) lub [LOCATED\_LAUNCH](/tools-for-all-plugins-score/custom-commands/player-and-target-commands#located_launch). Tych pocisków nie można dawać graczom.
:::

### Komendy:

| Komenda                         | Funkcja                                                     |
| ------------------------------- | ----------------------------------------------------------- |
| /score projectiles              | Pokazuje wszystkie pociski i pozwala je edytować            |
| /score projectiles-create \<id> | Otwiera edytor, aby utworzyć nowy pocisk                    |
| /score projectiles-delete \<id> | Akcja usuwająca pocisk (wymaga potwierdzenia)               |
| /score reload                   | Przeładowuje plugin (przydatne, gdy edytujesz pocisk w .yml) |

## **Podstawowe informacje**

### Type

To pierwsza rzecz, którą musisz ustawić: typ pocisku, który chcesz utworzyć. Score obsługuje:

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

Przykład:

```yaml
type: ARROW
```

### Custom name visible

* Pozwala pokazać niestandardową nazwę nad pociskiem
* Opcje:
  * true
  * false
* Przykład:

```yaml
customNameVisible: true
```

### Custom Name

* To jest NAZWA pocisku, przydatna dla customNameVisible oraz placeholderów.
* Przykład:

```yaml
customName: '&eBullet'
```

### Visual fire

* Opcja pozwalająca włączyć wizualny ogień na pocisku
* Przykład:

```yaml
visualFire: true
```

### Invisible

* Określa, czy pocisk będzie niewidoczny. Wymaga [ProtocolLib](https://www.spigotmc.org/resources/protocollib.1997/)
```yaml
invisible: false
```

### Pickup status

* Opcja konfigurująca, czy pocisk można podnieść
* Opcje: [Pickup status](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/entity/AbstractArrow.PickupStatus.html)
* Przykład:

```yaml
pickupStatus: CREATIVE_ONLY # DISALLOWED, ALLOWED
```

### Glowing

* Określa, czy pocisk będzie miał efekt świecenia
* Opcje:
  * true
  * false
* Przykład:

```yaml
glowing: true
```

### Bounce

* Określa, czy pocisk odbije się od encji w czasie jej stanu nietykalności.
* Opcje:
  * true
  * false
* Przykład:

```yaml
bounce: true
```

### Gravity

* Określa, czy pocisk będzie podlegał grawitacji
* Opcje:
  * true
  * false
* Przykład:

```yaml
gravity: true
```

### Velocity

* Jak szybki będzie pocisk
  * <CustomTag type="version" version="1.20.5" /> Działa też na FIREBALL, WITHER\_SKULL i DRAGON\_FIREBALL: `2.0` leci dwa razy szybciej, `1` zachowuje prędkość z vanilli. Przed wersją 1.20.5 zachowują one prędkość z vanilli.
* Przykład:

```yaml
velocity: 2.0
```

:::danger
OBRAŻENIA **ARROW** BĘDĄ ZALEŻEĆ OD TEJ OPCJI

Wzór: `velocity x 1 = Arrow Damage`
:::

### Particles

* Pozwala edytować, jakie cząsteczki będą wyświetlane wokół pocisku.
 * `particlesType`: Typ cząsteczki 
 * `particlesAmount`: Ile cząsteczek zostanie wyemitowanych za każdym razem                                                                 
 * `particlesOffSet`: Jak blisko pocisku będą pojawiać się cząsteczki                                                                
 * `particlesSpeed`: Jak szybko będą poruszać się cząsteczki                                                                 
 * `redstoneColor`: Zmienia kolor cząsteczki redstone. [Colors](https://helpch.at/docs/1.12.2/org/bukkit/Color.html)
 * `blockType`: Jaki blok ma wyglądać cząsteczka. Tylko dla: BLOCK\_CRACK, BLOCK\_DUST, BLOCK\_MARKER
 * `particleDensity`: Gęstość cząsteczek, przydatna, gdy chcesz uzyskać czysty ślad za pociskiem

* Przykład:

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

* Jak długo będzie trwać życie pocisku, w sekundach. (Obsługuje liczby dziesiętne)
* Przykład:

```yaml
despawnDelay: 10
```

### Knockback strength

* Jak silne odrzucenie pocisk zadaje swoim celom
* Wzór:

`Knockback strength x 3` = liczba bloków, o którą cel zostaje odrzucony
```yaml
knockbackStrengt: 1
```

### Remove when hit block

* Określa, czy pocisk znika po trafieniu w blok
* Opcje:
  * true
  * false
* Przykład:

```yaml
removeWhenHitBlock: true
```

## **Informacje niestandardowe**

* Wszystkie poniższe informacje są ograniczone typem pocisku.

### Visual item:

* Pozwala zamaskować pocisk przedmiotem
* Dostępne pociski:
* **EGG**
* **ENDER\_PEARL**
* **SNOWBALL**

Przykład:

```yaml
visualItem: diamond_sword
```

:::info
visualItem jest kompatybilny z niestandardową głową oraz z dodawaniem tekstur do tej głowy
:::

#### Custom model data

* Visual item obsługuje również custom model data przedmiotu.

```yaml
customModelData: 37
```

#### Item Model

* Od wersji 1.21.2 możesz edytować item Model pocisku.

```yaml
itemModel: mypack:mymodel
```

### Arrow

#### Critical

* Określa, czy pocisk **ARROW** zostawi ślad krytycznych cząsteczek
* Opcje:
  * true
  * false
* Przykład:

```yaml
critical: true
```

:::info
Tylko dla pocisku ARROW
:::

#### Damage

* Ile obrażeń zada strzała
* Wzór:

`<Damage> x 3` = obrażenia strzały 

* Domyślnie: -1
* Przykład:

```yaml
damage: 10.0
```

:::info
Nie używaj wartości ujemnych, nic się nie zmieni.
:::

#### Pierce level

* Ile mobów zostanie trafionych jednym pociskiem, zanim zniknie
* Wzór:

`<PierceLevel> + 1` = liczba mobów, które zostaną trafione

* Jeśli wartość jest ustawiona na -1, pocisk zniknie po trafieniu 1 moba.
* Przykład:

```yaml
pierceLevel: 4
```

#### Active color | Color

* **Active color** ustawione na **true** pozwala edytować Color. [Colors](https://helpch.at/docs/1.12.2/org/bukkit/Color.html)

```yaml
activeColor: true
```

* To kolor, który będzie emitować strzała

```yaml
color: AQUA
```

#### Silent

* Określa, czy strzała będzie wydawać dźwięk
* Opcje:
  * true
  * false
* Przykład:

```yaml
silent: true
```

#### Hit sound

<CustomTag type="paper" />
* Konfiguruje dźwięk, który zostanie odtworzony, gdy strzała w coś trafi. [Sounds](https://jd.papermc.io/paper/1.21.8/org/bukkit/Sound.html)
* Działa dla ARROW, TRIDENT i SPECTRAL\_ARROW

* Przykład:

```yaml
hitSound: BLOCK_BELL_USE
```

### Wither skull

#### Charged

* Określa, czy wither\_skull jest naładowany
* Opcje:
  * true
  * false
* Przykład:

```yaml
charged: true
```

### Fireball

#### Radius

* Promień eksplozji
* Przykład

```yaml
radius: 3
```

#### Incendiary

* Określa, czy pocisk fireball wywoła ogień po trafieniu w coś
* Opcje:
  * true
  * false
* Przykład:

```yaml
incendiary: true
```

### Firework

**Lifetime**

* Jak długo firework może trwać, zanim zniknie (np. ile prochu strzelniczego użyto)
* Przykład:

```yaml
lifeTime: 3
```

**fireworkExplosions:**

* Ustawienia kolorów eksplozji fajerwerku
* Przykład:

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

Dla kolorów możesz użyć zwykłych [nazw kolorów](https://hub.spigotmc.org/javadocs/spigot/org/bukkit/ChatColor.html) lub `RGB-<0-255>-<0-255>-<0-255>`

## Konfiguracja YML

* Istnieją funkcje, których na razie nie da się edytować w grze

### Enchantments (TRIDENT)

<CustomTag type="version" version="1.16.4" />
* Pozwala zaklinać trójzęby.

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

* Pozwala edytować efekty mikstury rzucanej. [Potion effects](https://hub.spigotmc.org/javadocs/spigot/org/bukkit/potion/PotionEffectType.html)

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

## Pełna konfiguracja YAML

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
