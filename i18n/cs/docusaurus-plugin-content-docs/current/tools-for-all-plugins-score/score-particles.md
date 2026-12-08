---
description: >-
  Přehled tvarů částic SCore: jak je zobrazit a odstranit, nastavení bodu
  spawnu, barev a offsetu a parametry všech tvarů, od Atom po Vortex.
source_hash: ed81d3ba4c1a5e8c
translated_at: '2026-12-08T14:41:50.532Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
# ✨    SCore částice

<iframe width="560" height="315" src="https://www.youtube.com/embed/_GavkHnQcvg" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>

SCore obsahuje mnoho předpřipravených tvarů částic z knihovny XParticle a také několik vlastních. 

## Jak zobrazit částice

Příkaz pro zobrazení částice je `/score particles`

Musíš vybrat tvar a správně nakonfigurovat příkaz, aby dělal přesně to, co chceš.

### Jak odstranit zobrazené částice

Příkaz pro odstranění zobrazených částic je `/score clear {player} PARTICLES` 

## Obecná nastavení pro všechny tvary

### Určení bodu spawnu

K určení, kde se tvar zobrazí, máš dvě možnosti: buď přímo uvedeš pozici, nebo nastavíš UUID entity. 

#### Použití UUID hráče/entity

Když se rozhodneš použít UUID entity, **tvar bude hráče/entitu následovat, pokud se pohne**. Tvar se tak může zdeformovat nebo vytvořit zajímavý efekt.

```css
target:{uuid of the target}
/* Example using flat UUID */
target:b33183ad-e9c0-4d48-8eea-f8c9358d3568
/* Example using a placeholder */
target:%player_uuid%
```

:::danger
Musíš zadat UUID hráče nebo entity. Jméno hráče nefunguje!
:::

#### Použití konkrétní pozice

Při použití pozice máš jistotu, že se tvar nezdeformuje a zůstane statický.

```css
location:{world},{x},{y},{z}
/* Example using flat location */
location:world,100,50,500
/* Example using placeholders */
location:%player_world%,%player_x%,%player_y%,%player_z%
```

### Definice částic

#### Typ částice

Určuje částici použitou tvarem. Ve výchozím nastavení je to částice FLAME.

```css
particle:{the particle type}
/* Example */
particle:CLOUD
```

Seznam dostupných částic najdeš zde: [Seznam částic Spigot ](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/Particle.html)

#### Barva

**Místo** použití `particle:{particle name}` můžeš, pokud chceš použít částice REDSTONE / DUST, přímo použít nastavení color s [vlastní barvou](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/Color.html).

Můžeš zadat dvě barvy oddělené znakem , a získat tak barevný přechod.

```css
color:{color Name}
/* Example one color */
color:RED
/* Example two colors with transition */
color:AQUA,BLUE
```

Pro vlastní barvy v částicích SCore můžeš také použít hodnoty RGB (0-255).

Příklad: `color:RGB-156-82-84`

#### Částice bloků

**Místo** použití `particle:{particle name}` můžeš, pokud chceš použít částice BLOCK\_CRACK / BLOCK, přímo použít nastavení blockdata s [materiálem](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/Material.html).

```css
blockdata:{material}
/* Example */
blockdata:LAVA
```

#### Částice předmětů

**Místo** použití `particle:{particle name}` můžeš, pokud chceš použít částice ITEM\_CRACK / ITEM, přímo použít nastavení itemstack s [materiálem](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/Material.html).

```css
itemstack:{material}
/* Example */
itemstack:DIAMOND_SHOVEL
```

### Offset / posunutí bodu spawnu tvaru 

Můžeš definovat offset v určitém směru. Díky tomu můžeš například zobrazit tvar kolem hráče / entity, aniž bys musel provádět složité výpočty.

* offsetPitch: směr pitch, kterým bude offset namířen
* offsetYaw: směr yaw, kterým bude offset namířen
* offsetSitance: vzdálenost offsetu
* offsetX: zvýší offset v poloze X
* offsetY: zvýší offset v poloze Y
* offsetZ: zvýší offset v poloze Z

Ve výchozím nastavení jsou všechna tato nastavení rovna 0

```css
offsetPitch:{the pitch direction}
offsetYaw:{the yaw direction}
offsetDistance:{the distance}
offsetX:{x bonus}
offsetY:{y bonus}
offsetZ:{z bonus}
/* Example with flat values */
offsetPitch:0
offsetYaw:-90
offsetDistance:5
offsetY:-1
/* Example with placeholders */
offsetPitch:%player_pitch_initial%+30
offsetYaw:%player_yaw_initial%
offsetDistance:%var_myvar%
```

## Nastavení tvarů

### Atom

Vytvoří sadu eliptických drah s malou kulí z částic uprostřed, podobně jako atom.

* `orbits`: Počet eliptických drah.
* `radius`: Poloměr drah v blocích
* `rate`: Počet částic na jednu dráhu.

```yaml
# Examples that you can run manually in-game
/score particles shape:atom color:BLUE,YELLOW orbits:4 radius:5.0 rate:100 offsetY:1
/score particles shape:atom particle:CLOUD orbits:10 radius:20.5 rate:100 offsetY:1
# Examples that you can include into your commands

```

### Atomic

Animovaná verze tvaru `atom` s obíhajícími částicemi.

* `orbits`: Počet oběžných drah.
* `radius`: Poloměr oběžné dráhy v blocích.
* `rate`: Rychlost oběhu.
* `time`: Doba trvání v ticích.

```yaml
# Examples that you can run manually in-game**
/score particles shape:atomic orbits:15 radius:5 rate:100 offsetY:1 time:200

# Examples that you can include into your commands
```

### BlackSun

Několik soustředných kruhů se zvětšující se velikostí.

* `radius`: Maximální poloměr v blocích.
* `radiusRate`: Rozdíl poloměrů mezi jednotlivými kruhy.
* `rate`: Hustota částic.
* `rateChange`: Změna rychlosti na jednu vrstvu.

```yaml
# Examples that you can run manually in-game
/score particles shape:blacksun radius:10 radiusRate:0.5 rate:200 rateChange:10

# Examples that you can include into your commands
```

### BlackHole

Dynamický efekt částicového víru.

* `points`: Počet spirálových ramen.
* `radius`: Vzdálenost od středu.
* `rate`: Rychlost rotace.
* `mode`: 0 až 4 pro různé styly víru.
* `time`: Doba trvání v ticích.

```yaml
# Examples that you can run manually in-game**
/score particles particle:SMOKE shape:blackhole points:30 radius:2.5 rate:1 mode:2 time:50

# Examples that you can include into your commands
```

### ChaoticDoublePendulum

Simuluje efekt chaotického dvojitého kyvadla.

* `radius`: Poloměr kyvu.
* `gravity`: Síla gravitace (typicky -1).
* `length`, `length2`: Délky kyvadel.
* `mass1`, `mass2`: Hmotnost jednotlivých kyvadel.
* `dimension3`: Zda se má použít 3D rotace.
* `speed`: Rychlost animace.
* `time`: Doba trvání v ticích.

```yaml
# Examples that you can run manually in-game
/score particles shape:chaoticDoublePendulum radius:2 gravity:-1 length:200 length2:200 mass1:50 mass2:50 dimension3:false speed:2 time:200
/score particles shape:chaoticDoublePendulum color:RED,YELLOW radius:1 gravity:-1 length:200 length2:2000 mass1:50 mass2:50 dimension3:true speed:2 time:200
/score particles shape:chaoticDoublePendulum particle:FLAME radius:2 gravity:5 length:200 length2:200 mass1:50 mass2:50 dimension3:false speed:2 time:200
# Examples that you can include into your commands
```

### Circle

Zobrazí kruh z částic.

* `radius`: poloměr kruhu
* `density`: počet částic na blok (vyšší = hustší).
* `drawMode`: clockWise, counterClockWise, random
* `fillMode`: disk, spiral, ring
* `time`: čas v ticích pro animaci celého zobrazení. (0 = okamžitě)
* `directionPitch`: směr pitch kruhu
* `directionYaw`: směr yaw kruhu

Příklady:

```yaml
# Examples that you can include into your commands
# Display multiple Green circles in front the player
playerCommands:
- FOR [+20,-20,+40,-40,+60,-60,+80,-80,+100,-100] > for3
- score particles shape:circle location:%player_world_initial%,%player_x_initial%,%player_y_initial%,%player_z_initial% color:GREEN,WHITE radius:3 density:100 time:10 drawMode:clockwise offsetDistance:8 offsetPitch:0 offsetYaw:%player_yaw_initial%%for3%  directionYaw:%player_yaw_initial%%for3% fillMode:disk directionPitch:-90 offsetY:-1
- END_FOR for3
```

### CircularBeam

Animovaný paprsek s kruhy, jejichž velikost se v čase mění.

* `maxRadius`: Maximální poloměr kruhu v blocích.
* `rate`: Hustota bodů na jeden kruh.
* `radiusRate`: Změna poloměru.
* `extend`: Délka prodloužení v blocích.
* `time`: Doba trvání v ticích.

```yaml
# Examples that you can run manually in-game
/score particles shape:circularBeam color:PURPLE maxRadius:5 rate:500 radiusRate:15 extend:1 time:100

# Examples that you can include into your commands
```

### Cone

Kužel složený z naskládaných kruhů.

* `height`: Výška kužele.
* `radius`: Poloměr základny.
* `rate`: Rozestup kruhů.
* `circleRate`: Hustota bodů.
* `fillMode`: režim vyplnění „disk“, „ring“, „spiral“, ve výchozím nastavení je to disk

```yaml
# Examples that you can run manually in-game
/score particles shape:cone color:GREEN,YELLOW height:3 radius:2 rate:0.4 circleRate:40 fillMode:ring

# Examples that you can include into your commands
```

### Crescent

Vykreslí srpek měsíce pomocí dvou překrývajících se kruhů.

* `radius`: velikost vnějšího oblouku.
* `rate`: rozlišení křivky.
* `directionYaw`: směr srpku ve stupních

```yaml
# Examples that you can run manually in-game
/score particles shape:crescent radius:3 rate:100 directionYaw:90 color:RED,YELLOW

# Examples that you can include into your commands
```

### Cylinder

* `radius`: poloměr válce
* `height`: výška válce
* `density`: počet částic na blok (vyšší = hustší).
* `drawMode`: clockWise, counterClockWise, random
* `timeToDisplay`: čas v ticích pro animaci celého zobrazení.
* `directionPitch`: směr pitch čtverce
* `directionYaw`: směr yaw čtverce

Příklady:

```yaml
# Examples that you can include into your commands
# Display two green cylinder in front of the player
- FOR [+20,-20] > for3
- score particles shape:cylinder location:%player_world_initial%,%player_x_initial%,%player_y_initial%,%player_z_initial% color:GREEN,WHITE radius:1 density:100 timeToDisplay:5 drawMode:clockwise offsetDistance:8 offsetPitch:0 offsetYaw:%player_yaw_initial%%for3%  directionYaw:%player_yaw_initial%%for3% directionPitch:-90 offsetY:-1 height:3
- END_FOR for3
```

### Diamond

Vytvoří tvar diamantu (kosočtverce) ve 2D nebo 3D.

* `radiusRate`: Řídí šířku.
* `rate`: Rozestup mezi body.
* `height`: Celková výška.

```yaml
# Examples that you can run manually in-game
/score particles shape:diamond color:BLUE,AQUA radiusRate:0.6 rate:0.4 height:3

# Examples that you can include into your commands
```

### DNA

Zobrazí dvojitou šroubovici DNA s vodíkovými vazbami.

* `radius`: Poloměr šroubovic.
* `rate`: Rozestup mezi body.
* `extension`: Faktor natažení šroubovice.
* `height`: Celková výška.

```yaml
# Examples that you can run manually in-game
/score particles shape:dna color:BLUE,AQUA radius:10 rate:0.1 height:4 extension:15

# Examples that you can include into your commands
```

### DNA Replication

Simuluje replikaci DNA s vazbami a barvami.

* `radius`, `rate`, `extension`, `height`: Stejné jako u `DNA`.
* `speed`: Rychlost animace.
* `hydrogenBondDist`: Vzdálenost mezi vazbami.

```yaml
# Examples that you can run manually in-game
/score particles shape:dnaReplication color:BLUE,AQUA radius:4 rate:0.2 height:3 extension:5 hydrogenBondDist:1 speed:1

# Examples that you can include into your commands
```

### Ellipse

* `start`, `end`: Počáteční a koncový úhel.
* `rate`: Úhlový rozestup.
* `radius`, `otherRadius`: Poloměry na osách X a Y.

```yaml
# Examples that you can run manually in-game
/score particles shape:ellipse color:BLUE,AQUA radius:3 rate:0.8 otherRadius:2 start:50 end:200 offsetY:1

# Examples that you can include into your commands
```

### ExplosionWave

Vlnitá animace představující rázovou vlnu výbuchu.

* `rate`: Hustota částic uvnitř vlny.
* `start`: počáteční vzdálenost od středu, ze které vlna začíná.
* `height`: vertikální amplituda vlny.

```yaml
# Examples that you can run manually in-game
/score particles shape:explosionWave rate:5 start:-3 height:3
/score particles shape:explosionWave rate:5 height:1 offsetY:-1
/score particles shape:explosionWave rate:10
# Examples that you can include into your commands
```

### Eye

Vykreslí oválný tvar připomínající oko.

* `radius`, `radius2`: Hlavní poloměry.
* `rate`: Rozlišení.
* `extension`: Faktor protažení
* `directionPitch`: směr pitch oka
* `directionYaw`: směr yaw oka

```yaml
# Examples that you can run manually in-game
/score particles shape:eye particle:INFESTED radius:2 radius2:2 extension:1 rate:100 directionYaw:-164

# Examples that you can include into your commands
```

### Heart

Vykreslí srdce pomocí polární křivky.

* `cut`, `cutAngle`: Upravují laloky srdce.
* `depth`: Hloubka středového zářezu.
* `compressHeight`: Vertikální stlačení.
* `rate`: Rozlišení.
* `directionPitch`: směr pitch srdce
* `directionYaw`: směr yaw srdce

```yaml
# Examples that you can run manually in-game
/score particles shape:heart particle:HEART cut:4 cutAngle:2 depth:2 compressHeight:1 rate:100 offsetY:-1 directionYaw:-75

# Examples that you can include into your commands
```

### Helix

Vykreslí animované 3D šroubovice.

* `strings`: Počet šroubovic.
* `radius`: Poloměr šroubovice.
* `rate`, `extension`: Rozestup a síla spirály.
* `height`: Celková výška.
* `speed`: Rychlost animace.
* `fadeUp`, `fadeDown`: Postupná změna poloměru.

```yaml
# Examples that you can run manually in-game
/score particles shape:helix particle:TOTEM_OF_UNDYING strings:3 radius:2.5 rate:0.1 extension:2 height:3 speed:2 fadeUp:true fadeDown:true

# Examples that you can include into your commands
```

### Illuminati

Vytvoří 3D symbol nekonečna.

* `size`: Velikost tvaru.
* `extension`: Rozšíření oka Illuminati.

```yaml
# Examples that you can run manually in-game
/score particles shape:illuminati particle:SCULK_SOUL size:5 extension:15

# Examples that you can include into your commands
```

### Infinity

### MagicCircles

Zobrazí rozšiřující se prstence jako magické glyfy.

* `radius`: Počáteční poloměr.
* `rate`: Rozestup bodů.
* `radiusRate`: Rychlost růstu.
* `distance`: Rozestup mezi prstenci.
* `time`: Doba trvání v ticích.

```yaml
# Examples that you can run manually in-game
/score particles shape:magicCircles radius:1 rate:3 radiusRate:1 time:20

# Examples that you can include into your command
```

### MeguminExplosion

Stylizovaný magický výbuch.

* `size`: Celková velikost výbuchu.

```yaml
# Examples that you can run manually in-game
/score particles shape:meguminExplosion color:RED size:5

# Examples that you can include into your commands
```

### Polygon

Vykreslí mnohoúhelník s volitelnými vnitřními spojnicemi

* `points`: Počet rohů.
* `connection`: Kolik rohů se má spojit.
* `size`: Poloměr mnohoúhelníku.
* `rate`: Rozlišení.
* `extend`: Faktor prodloužení spojnic.

```yaml
# Examples that you can run manually in-game
/score particles shape:polygon points:5 connection:5 size:5 rate:1 extend:1

# Examples that you can include into your commands
```

### Rainbow

Zobrazí naskládané duhové oblouky s barevnými vrstvami.

* `radius`: Poloměr duhy
* `rate`: Hustota bodů, více = více bodů
* `curve`: Zakřivení, 1 pro nahoru a -1 pro dolů
* `layers`: Počet oblouků.
* `compact`: Zmenšuje rozestup mezi oblouky.

```yaml
# Examples that you can run manually in-game
/score particles shape:rainbow radius:3 rate:100 curve:2 layers:1 compact:1

# Examples that you can include into your commands
```

### Ring

Vykreslí plochý prstenec (mezikruží).

* `radius`: Poloměr prstence.
* `density`: Hustota částic.
* `time`: Doba zobrazení v ticích.
* `drawMode`: Pořadí vykreslování: clockWise, counterClockWise nebo random
* `directionPitch`: směr pitch kruhu
* `directionYaw`: směr yaw kruhu

```yaml
# Examples that you can run manually in-game
/score particles particle:SONIC_BOOM shape:ring radius:5 density:100 time:0

# Examples that you can include into your commands
```

### Sphere

Vykreslí plnou 3D kouli.

* `radius`: Poloměr koule.
* `rate`: Hustota bodů

```yaml
# Examples that you can run manually in-game
/score particles particle:SNEEZE shape:sphere radius:5 rate:30

# Examples that you can include into your commands
```

### SpikeSphere

Vykreslí kouli s náhodnými hroty.

* `radius`, `rate`: Parametry základní koule.
* `chance`: Pravděpodobnost hrotu.
* `minRandomDistance`, `maxRandomDistance`: Rozsah délky hrotů.

```yaml
# Examples that you can run manually in-game
/score particles particle:GLOW shape:spikeSphere radius:4 rate:20 chance:30 minRandomDistance:2 maxRandomDistance:4

# Examples that you can include into your commands
```

### Square

* `height`: výška v blocích podél svislé osy.
* `length`: délka v blocích podél směrového vektoru.
* `width`: šířka v blocích kolmo na směr stěny.
* `density`: počet částic na blok (vyšší = hustší).
* `timeToDisplay`: čas v ticích pro animaci celého zobrazení.
* `drawMode`: „vertical“ nebo „horizontal“, řídí pořadí iterace.
* `verticalOrder`: „up“ nebo „down“, pořadí podél výšky.
* `horizontalOrder`: „near“ nebo „far“, pořadí podél délky.
* `directionPitch`: směr pitch čtverce
* `directionYaw`: směr yaw čtverce

```yaml
# Examples that you can run manually in-game
...

# Examples that you can include into your commands
playerCommands:
# A line of explosion
- score particles shape:square location:%player_world_initial%,%player_x_initial%,%player_y_initial%,%player_z_initial% particle:EXPLOSION height:1 length:30 timeToDisplay:20 density:1 directionYaw:%player_yaw_initial% directionPitch:%player_pitch_initial% verticalOrder:up horizontalOrder:near offsetY:-1
# A wall of flame
- score particles shape:square location:%player_world_initial%,%player_x_initial%,%player_y
```

### Star

Vytvoří 3D hvězdu s animovanými hroty.

* `points`: Počet stran základny.
* `spikes`: Počet cípů hvězdy.
* `rate`: Kolik bodů se zobrazí
* `spikeLength`: Délka cípu.
* `coreRadius`: Poloměr jádra.
* `neuron`: Zakřivení cípu.
* `prototype`: Použít šroubovice místo čar.
* `speed`: Rychlost animace.

```yaml
# Examples that you can run manually in-game
/score particles shape:star points:5 spikes:5 rate:20 spikeLength:20 coreRadius:4 speed:1 neuron:3

# Examples that you can include into your commands
```

### Tesseract

Vykreslí tesserakt

* `size`: Celková velikost.
* `rate`: Hustota.
* `speed`: rychlost.
* `time`: Doba zobrazení.

```yaml
# Examples that you can run manually in-game
/score particles shape:tesseract size:3 rate:100 speed:2 time:200 offsetY:2 particle:END_ROD

# Examples that you can include into your commands
```

### Vortex

Spirálový efekt jako galaxie nebo tornádo.

* `points`: Počet spirálových ramen.
* `rate`: Rychlost rotace.
* `time`: Doba trvání.

```yaml
# Examples that you can run manually in-game
/score particles shape:vortex particle:ENCHANT points:5 rate:25 time:100 offsetY:2

# Examples that you can include into your commands
```
