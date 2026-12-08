---
description: >-
  Dowiedz się, jak wyświetlać cząsteczki w SCore, konfigurować kształty z
  XParticle, kolory, offset i punkt startowy oraz ustawienia każdego kształtu.
source_hash: ed81d3ba4c1a5e8c
translated_at: '2026-12-08T14:07:35.937Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
# ✨    Cząsteczki SCore

<iframe width="560" height="315" src="https://www.youtube.com/embed/_GavkHnQcvg" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>

Score zawiera wiele gotowych kształtów cząsteczek z biblioteki XParticle oraz kilka niestandardowych.

## Jak wyświetlić cząsteczki

Komenda do wyświetlania cząsteczek to `/score particles`

Musisz wybrać kształt i poprawnie skonfigurować komendę, aby uzyskać zamierzony efekt.

### Jak usunąć wyświetlone cząsteczki

Komenda do usunięcia wyświetlonych cząsteczek to `/score clear {player} PARTICLES`

## Ustawienia ogólne dla wszystkich kształtów

### Określenie punktu startowego

Aby określić, gdzie kształt zostanie wyświetlony, masz dwie możliwości: podać bezpośrednio lokalizację albo ustawić UUID encji.

#### Użycie UUID gracza/encji

Gdy użyjesz UUID encji, **kształt będzie podążał za graczem/encją, jeśli ta się porusza**. Może to zdeformować kształt lub stworzyć ciekawy efekt.

```css
target:{uuid of the target}
/* Example using flat UUID */
target:b33183ad-e9c0-4d48-8eea-f8c9358d3568
/* Example using a placeholder */
target:%player_uuid%
```

:::danger
Musisz podać UUID gracza lub encji. Nazwa gracza nie działa!
:::

#### Użycie konkretnej lokalizacji

Używając lokalizacji, masz pewność, że kształt nie zostanie zdeformowany i pozostanie statyczny.

```css
location:{world},{x},{y},{z}
/* Example using flat location */
location:world,100,50,500
/* Example using placeholders */
location:%player_world%,%player_x%,%player_y%,%player_z%
```

### Definicja cząsteczek

#### Typ cząsteczki

Określ cząsteczkę używaną przez kształt. Domyślnie będzie to cząsteczka FLAME

```css
particle:{the particle type}
/* Example */
particle:CLOUD
```

Lista dostępnych cząsteczek: [Lista cząsteczek Spigot ](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/Particle.html)

#### Kolor

**Zamiast** używać `particle:{particle name}`  , jeśli chcesz użyć cząsteczek REDSTONE / DUST, możesz bezpośrednio użyć ustawienia color z [niestandardowym kolorem](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/Color.html).

Możesz ustawić dwa kolory oddzielone znakiem , aby uzyskać przejście kolorów.

```css
color:{color Name}
/* Example one color */
color:RED
/* Example two colors with transition */
color:AQUA,BLUE
```

Możesz też użyć wartości RGB, aby zastosować niestandardowe kolory w cząsteczkach SCore (0-255).

Przykład: `color:RGB-156-82-84`

#### Cząsteczki bloków

**Zamiast** używać `particle:{particle name}`  , jeśli chcesz użyć cząsteczek BLOCK\_CRACK / BLOCK, możesz bezpośrednio użyć ustawienia blockdata z [materiałem](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/Material.html).

```css
blockdata:{material}
/* Example */
blockdata:LAVA
```

#### Cząsteczki przedmiotów

**Zamiast** używać `particle:{particle name}`  , jeśli chcesz użyć cząsteczek ITEM\_CRACK / ITEM, możesz bezpośrednio użyć ustawienia itemstack z [materiałem](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/Material.html).

```css
itemstack:{material}
/* Example */
itemstack:DIAMOND_SHOVEL
```

### Offset / przesunięcie punktu startowego kształtu

Możesz zdefiniować offset w określonym kierunku, co pozwala na przykład wyświetlić kształt wokół gracza / encji bez skomplikowanych obliczeń.

* offsetPitch: kierunek pitch, w którym zostanie skierowany offset
* offsetYaw: kierunek yaw, w którym zostanie skierowany offset
* offsetSitance: odległość offsetu
* offsetX: zwiększa offset lokalizacji X
* offsetY: zwiększa offset lokalizacji Y
* offsetZ: zwiększa offset lokalizacji Z

Domyślnie wszystkie te ustawienia mają wartość 0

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

## Ustawienia kształtów

### Atom

Tworzy zestaw eliptycznych orbit z małą kulą cząsteczek pośrodku, przypominający atom.

* `orbits`: liczba eliptycznych orbit.
* `radius`: promień orbit w blokach
* `rate`: liczba cząsteczek na orbitę.

```yaml
# Examples that you can run manually in-game
/score particles shape:atom color:BLUE,YELLOW orbits:4 radius:5.0 rate:100 offsetY:1
/score particles shape:atom particle:CLOUD orbits:10 radius:20.5 rate:100 offsetY:1
# Examples that you can include into your commands

```

### Atomic

Animowana wersja `atom` z krążącymi cząsteczkami.

* `orbits`: liczba orbitujących ścieżek.
* `radius`: promień orbity w blokach.
* `rate`: tempo orbity.
* `time`: czas trwania w tickach.

```yaml
# Examples that you can run manually in-game**
/score particles shape:atomic orbits:15 radius:5 rate:100 offsetY:1 time:200

# Examples that you can include into your commands
```

### BlackSun

Wiele koncentrycznych okręgów o rosnącym rozmiarze.

* `radius`: maksymalny promień w blokach.
* `radiusRate`: różnica promienia między kolejnymi okręgami.
* `rate`: gęstość cząsteczek.
* `rateChange`: zmiana tempa na warstwę.

```yaml
# Examples that you can run manually in-game
/score particles shape:blacksun radius:10 radiusRate:0.5 rate:200 rateChange:10

# Examples that you can include into your commands
```

### BlackHole

Dynamiczny efekt wiru cząsteczek.

* `points`: liczba ramion spirali.
* `radius`: odległość od środka.
* `rate`: tempo obrotu.
* `mode`: od 0 do 4 dla różnych stylów wiru.
* `time`: czas trwania w tickach.

```yaml
# Examples that you can run manually in-game**
/score particles particle:SMOKE shape:blackhole points:30 radius:2.5 rate:1 mode:2 time:50

# Examples that you can include into your commands
```

### ChaoticDoublePendulum

Symuluje efekt chaotycznego wahadła podwójnego.

* `radius`: promień wychylenia.
* `gravity`: siła grawitacji (zwykle -1).
* `length`, `length2`: długości wahadeł.
* `mass1`, `mass2`: masa każdego wahadła.
* `dimension3`: czy użyć obrotu 3D.
* `speed`: szybkość animacji.
* `time`: czas trwania w tickach.

```yaml
# Examples that you can run manually in-game
/score particles shape:chaoticDoublePendulum radius:2 gravity:-1 length:200 length2:200 mass1:50 mass2:50 dimension3:false speed:2 time:200
/score particles shape:chaoticDoublePendulum color:RED,YELLOW radius:1 gravity:-1 length:200 length2:2000 mass1:50 mass2:50 dimension3:true speed:2 time:200
/score particles shape:chaoticDoublePendulum particle:FLAME radius:2 gravity:5 length:200 length2:200 mass1:50 mass2:50 dimension3:false speed:2 time:200
# Examples that you can include into your commands
```

### Circle

Wyświetla okrąg z cząsteczek.

* `radius`: promień okręgu
* `density`: liczba cząsteczek na blok (im więcej, tym gęściej).
* `drawMode`: clockWise, counterClockWise, random
* `fillMode`: disk, spiral, ring
* `time`: czas w tickach potrzebny na animację całego kształtu. (0 = natychmiast)
* `directionPitch`: kierunek pitch okręgu
* `directionYaw`: kierunek yaw okręgu

Przykłady:

```yaml
# Examples that you can include into your commands
# Display multiple Green circles in front the player
playerCommands:
- FOR [+20,-20,+40,-40,+60,-60,+80,-80,+100,-100] > for3
- score particles shape:circle location:%player_world_initial%,%player_x_initial%,%player_y_initial%,%player_z_initial% color:GREEN,WHITE radius:3 density:100 time:10 drawMode:clockwise offsetDistance:8 offsetPitch:0 offsetYaw:%player_yaw_initial%%for3%  directionYaw:%player_yaw_initial%%for3% fillMode:disk directionPitch:-90 offsetY:-1
- END_FOR for3
```

### CircularBeam

Animowana wiązka ze zmieniającymi się w czasie rozmiarami okręgów.

* `maxRadius`: maksymalny promień okręgu w blokach.
* `rate`: tempo punktów na okrąg.
* `radiusRate`: zmiana promienia.
* `extend`: odległość rozciągnięcia w blokach.
* `time`: czas trwania w tickach.

```yaml
# Examples that you can run manually in-game
/score particles shape:circularBeam color:PURPLE maxRadius:5 rate:500 radiusRate:15 extend:1 time:100

# Examples that you can include into your commands
```

### Cone

Stożek zbudowany z ułożonych jeden na drugim okręgów.

* `height`: wysokość stożka.
* `radius`: promień podstawy.
* `rate`: odstęp między okręgami.
* `circleRate`: gęstość punktów.
* `fillMode`: tryb wypełnienia „disk”, „ring”, „spiral”, domyślnie disk

```yaml
# Examples that you can run manually in-game
/score particles shape:cone color:GREEN,YELLOW height:3 radius:2 rate:0.4 circleRate:40 fillMode:ring

# Examples that you can include into your commands
```

### Crescent

Renderuje sierp księżyca za pomocą dwóch nakładających się okręgów.

* `radius`: rozmiar zewnętrznego łuku.
* `rate`: rozdzielczość krzywej.
* `directionYaw`: kierunek sierpa w stopniach

```yaml
# Examples that you can run manually in-game
/score particles shape:crescent radius:3 rate:100 directionYaw:90 color:RED,YELLOW

# Examples that you can include into your commands
```

### Cylinder

* `radius`: promień walca
* `height`: wysokość walca
* `density`: liczba cząsteczek na blok (im więcej, tym gęściej).
* `drawMode`: clockWise, counterClockWise, random
* `timeToDisplay`: czas w tickach potrzebny na animację całego kształtu.
* `directionPitch`: kierunek pitch kwadratu
* `directionYaw`: kierunek yaw kwadratu

Przykłady:

```yaml
# Examples that you can include into your commands
# Display two green cylinder in front of the player
- FOR [+20,-20] > for3
- score particles shape:cylinder location:%player_world_initial%,%player_x_initial%,%player_y_initial%,%player_z_initial% color:GREEN,WHITE radius:1 density:100 timeToDisplay:5 drawMode:clockwise offsetDistance:8 offsetPitch:0 offsetYaw:%player_yaw_initial%%for3%  directionYaw:%player_yaw_initial%%for3% directionPitch:-90 offsetY:-1 height:3
- END_FOR for3
```

### Diamond

Tworzy kształt diamentu (rombu) w 2D lub 3D.

* `radiusRate`: kontroluje szerokość.
* `rate`: odstęp między punktami.
* `height`: całkowita wysokość.

```yaml
# Examples that you can run manually in-game
/score particles shape:diamond color:BLUE,AQUA radiusRate:0.6 rate:0.4 height:3

# Examples that you can include into your commands
```

### DNA

Wyświetla podwójną helisę DNA z wiązaniami wodorowymi.

* `radius`: promień helis.
* `rate`: odstęp między punktami.
* `extension`: współczynnik rozciągnięcia helisy.
* `height`: całkowita wysokość.

```yaml
# Examples that you can run manually in-game
/score particles shape:dna color:BLUE,AQUA radius:10 rate:0.1 height:4 extension:15

# Examples that you can include into your commands
```

### DNA Replication

Symuluje replikację DNA z wiązaniami i kolorami.

* `radius`, `rate`, `extension`, `height`: tak samo jak w `DNA`.
* `speed`: szybkość animacji.
* `hydrogenBondDist`: odległość między wiązaniami.

```yaml
# Examples that you can run manually in-game
/score particles shape:dnaReplication color:BLUE,AQUA radius:4 rate:0.2 height:3 extension:5 hydrogenBondDist:1 speed:1

# Examples that you can include into your commands
```

### Ellipse

* `start`, `end`: kąty początkowy i końcowy.
* `rate`: odstęp kątowy.
* `radius`, `otherRadius`: promienie X i Y.

```yaml
# Examples that you can run manually in-game
/score particles shape:ellipse color:BLUE,AQUA radius:3 rate:0.8 otherRadius:2 start:50 end:200 offsetY:1

# Examples that you can include into your commands
```

### ExplosionWave

Falująca animacja przedstawiająca falę uderzeniową wybuchu.

* `rate`: gęstość cząsteczek w fali.
* `start`: początkowa odległość od środka, od której zaczyna się fala.
* `height`: pionowa amplituda fali.

```yaml
# Examples that you can run manually in-game
/score particles shape:explosionWave rate:5 start:-3 height:3
/score particles shape:explosionWave rate:5 height:1 offsetY:-1
/score particles shape:explosionWave rate:10
# Examples that you can include into your commands
```

### Eye

Rysuje owalny kształt przypominający oko.

* `radius`, `radius2`: główne promienie.
* `rate`: rozdzielczość.
* `extension`: współczynnik wydłużenia
* `directionPitch`: kierunek pitch oka
* `directionYaw`: kierunek yaw oka

```yaml
# Examples that you can run manually in-game
/score particles shape:eye particle:INFESTED radius:2 radius2:2 extension:1 rate:100 directionYaw:-164

# Examples that you can include into your commands
```

### Heart

Rysuje serce za pomocą krzywej biegunowej.

* `cut`, `cutAngle`: dostosowują płaty serca.
* `depth`: głębokość centralnego wcięcia.
* `compressHeight`: pionowe ściśnięcie.
* `rate`: rozdzielczość.
* `directionPitch`: kierunek pitch serca
* `directionYaw`: kierunek yaw serca

```yaml
# Examples that you can run manually in-game
/score particles shape:heart particle:HEART cut:4 cutAngle:2 depth:2 compressHeight:1 rate:100 offsetY:-1 directionYaw:-75

# Examples that you can include into your commands
```

### Helix

Rysuje animowane helisy 3D.

* `strings`: liczba helis.
* `radius`: promień helisy.
* `rate`, `extension`: odstęp i siła spirali.
* `height`: całkowita wysokość.
* `speed`: szybkość animacji.
* `fadeUp`, `fadeDown`: stopniowa zmiana promienia.

```yaml
# Examples that you can run manually in-game
/score particles shape:helix particle:TOTEM_OF_UNDYING strings:3 radius:2.5 rate:0.1 extension:2 height:3 speed:2 fadeUp:true fadeDown:true

# Examples that you can include into your commands
```

### Illuminati

Tworzy kształt symbolu nieskończoności w 3D.

* `size`: rozmiar kształtu.
* `extension`: rozciągnięcie oka iluminatów.

```yaml
# Examples that you can run manually in-game
/score particles shape:illuminati particle:SCULK_SOUL size:5 extension:15

# Examples that you can include into your commands
```

### Infinity

### MagicCircles

Wyświetla rozszerzające się pierścienie przypominające magiczne glify.

* `radius`: początkowy promień.
* `rate`: odstęp między punktami.
* `radiusRate`: szybkość wzrostu.
* `distance`: odstęp między pierścieniami.
* `time`: czas trwania w tickach.

```yaml
# Examples that you can run manually in-game
/score particles shape:magicCircles radius:1 rate:3 radiusRate:1 time:20

# Examples that you can include into your command
```

### MeguminExplosion

Stylizowany efekt magicznego wybuchu.

* `size`: ogólny rozmiar wybuchu.

```yaml
# Examples that you can run manually in-game
/score particles shape:meguminExplosion color:RED size:5

# Examples that you can include into your commands
```

### Polygon

Rysuje wielokąt z opcjonalnymi połączeniami wewnętrznymi

* `points`: liczba wierzchołków.
* `connection`: ile wierzchołków połączyć.
* `size`: promień wielokąta.
* `rate`: rozdzielczość.
* `extend`: współczynnik rozszerzenia połączeń.

```yaml
# Examples that you can run manually in-game
/score particles shape:polygon points:5 connection:5 size:5 rate:1 extend:1

# Examples that you can include into your commands
```

### Rainbow

Wyświetla ułożone jeden na drugim łuki tęczy z kolorowymi warstwami.

* `radius`: promień tęczy
* `rate`: tempo punktów, więcej = więcej punktów
* `curve`: krzywizna, 1 w górę i -1 w dół
* `layers`: liczba łuków.
* `compact`: zmniejsza odstęp między łukami.

```yaml
# Examples that you can run manually in-game
/score particles shape:rainbow radius:3 rate:100 curve:2 layers:1 compact:1

# Examples that you can include into your commands
```

### Ring

Rysuje płaski pierścień (annulus).

* `radius`: promień pierścienia.
* `density`: gęstość cząsteczek.
* `time`: czas wyświetlania w tickach.
* `drawMode`: kolejność rysowania: clockWise, counterClockWise lub random
* `directionPitch`: kierunek pitch okręgu
* `directionYaw`: kierunek yaw okręgu

```yaml
# Examples that you can run manually in-game
/score particles particle:SONIC_BOOM shape:ring radius:5 density:100 time:0

# Examples that you can include into your commands
```

### Sphere

Rysuje pełną kulę 3D.

* `radius`: promień kuli.
* `rate`: gęstość punktów

```yaml
# Examples that you can run manually in-game
/score particles particle:SNEEZE shape:sphere radius:5 rate:30

# Examples that you can include into your commands
```

### SpikeSphere

Rysuje kulę z losowymi kolcami.

* `radius`, `rate`: parametry bazowej kuli.
* `chance`: szansa na kolec.
* `minRandomDistance`, `maxRandomDistance`: zakres długości kolców.

```yaml
# Examples that you can run manually in-game
/score particles particle:GLOW shape:spikeSphere radius:4 rate:20 chance:30 minRandomDistance:2 maxRandomDistance:4

# Examples that you can include into your commands
```

### Square

* `height`: wysokość w blokach wzdłuż osi pionowej.
* `length`: długość w blokach wzdłuż wektora kierunku.
* `width`: szerokość w blokach prostopadle do kierunku ściany.
* `density`: liczba cząsteczek na blok (im więcej, tym gęściej).
* `timeToDisplay`: czas w tickach potrzebny na animację całego kształtu.
* `drawMode`: „vertical” lub „horizontal”, kontroluje kolejność iteracji.
* `verticalOrder`: „up” lub „down”, kolejność wzdłuż wysokości.
* `horizontalOrder`: „near” lub „far”, kolejność wzdłuż długości.
* `directionPitch`: kierunek pitch kwadratu
* `directionYaw`: kierunek yaw kwadratu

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

Tworzy gwiazdę 3D z animowanymi kolcami.

* `points`: liczba boków podstawy.
* `spikes`: liczba wierzchołków gwiazdy.
* `rate`: ile razy wyświetlić punkty
* `spikeLength`: długość wierzchołka.
* `coreRadius`: promień rdzenia.
* `neuron`: krzywizna wierzchołków.
* `prototype`: użyj helis zamiast linii.
* `speed`: szybkość animacji.

```yaml
# Examples that you can run manually in-game
/score particles shape:star points:5 spikes:5 rate:20 spikeLength:20 coreRadius:4 speed:1 neuron:3

# Examples that you can include into your commands
```

### Tesseract

Rysuje teserakt

* `size`: ogólny rozmiar.
* `rate`: gęstość.
* `speed`: szybkość.
* `time`: czas wyświetlania.

```yaml
# Examples that you can run manually in-game
/score particles shape:tesseract size:3 rate:100 speed:2 time:200 offsetY:2 particle:END_ROD

# Examples that you can include into your commands
```

### Vortex

Efekt spirali przypominający galaktykę lub tornado.

* `points`: liczba ramion spirali.
* `rate`: szybkość obrotu.
* `time`: czas trwania.

```yaml
# Examples that you can run manually in-game
/score particles shape:vortex particle:ENCHANT points:5 rate:25 time:100 offsetY:2

# Examples that you can include into your commands
```
