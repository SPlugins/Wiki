---
description: >-
  Komendy bloków w ExecutableBlocks: AROUND, MINEINCUBE, VEIN_BREAKER, SETBLOCK
  i inne, z opisem ustawień i przykładami użycia.
source_hash: 40b874a98f7a89ac
translated_at: '2026-12-08T14:05:10.122Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
import LinkPreview from '@site/src/components/LinkPreview';

# Komendy bloków

:::tip
Kompatybilność „multi-world” dla komend vanilla.

`execute in <<NAME_OF_YOUR_WORLD>> run ...`

Przykład: chcesz przyzwać Zombie w świecie SsomarWorld:

`execute in <<SsomarWorld>> run summon zombie 100 50 100`

Przykład z placeholderem:

`execute in <<%block_world%>> run summon zombie 100 50 100`
:::

:::info
`In AROUND and MOB_AROUND commands, the true/false argument are not to be included in the command as they serve no purpose.`
:::

:::info
Włącz **HIDE USAGE**, gdy używasz dużej liczby w **MINEINCUBE**, ponieważ może to skrócić lagi, które często występują, gdy używasz na przykład `MINEINCUBE 8`
:::

## Komendy niestandardowe

_Posortowane alfabetycznie_

### &lt;+&gt; (Around Command Connector)

* Info: Pozwala dodać więcej komend w jednej linii komendy. Dobrze działa tylko z `AROUND` i `MOB_AROUND`.
* Przykład: 

```text
- AROUND 10 execute at %around_target% run summon lightning_bolt ~ ~ ~ <+> SENDMESSAGE &You got smited!
```

```text
- MOB_AROUND 7 STUN_ENABLE <+> DELAY 5 <+> STUN_DISABLE
```

### AROUND

* Info: Wybiera graczy w określonym promieniu i sprawia, że wykonują komendy
* Ustawienia komendy
    * `{distance}`: Jak daleko w promieniu komenda będzie wybierać graczy
    * `{affectThePlayerThatActivesTheActivator}`: true/false (domyślnie true). Jeśli true, gracz, który uruchomił aktywator, również jest objęty działaniem.
      * Przykładowa sytuacja: gdy uruchamiasz aktywator ExecutableItem i ten aktywator obsługuje komendy bloków,
      z `affectThePlayerThatActivesTheActivator:false` ignoruje osobę, która uruchomiła aktywator. Z `true` (domyślnie) obejmuje także ciebie.
    * `{throughBlocks}`: określa, czy komenda obejmie moby znajdujące się za blokami
    * `{limit}`: Liczba celów, które mogą zostać objęte działaniem
    * `{sort}`: Przydatne dla opcji limit.
    * NEAREST : Wybiera encje najbliższe punktowi początkowemu.
    * RANDOM : Losowo wybiera dowolną encję w zasięgu komendy.
    * `{regionCheck}`: true/false. Jeśli true, komenda AROUND sprawdzi, czy cel znajduje się na dziczy albo w claimie rzucającego (kontekst pluginu GriefPrevention) (wkrótce zostanie zaktualizowana o sprawdzanie z innymi pluginami claimów)
    * `{command}`: Komenda, którą wykonają wybrani gracze
* Przykład:

```
- AROUND 20 execute at %around_target% run summon lightning_bolt
```

* To przyzywa piorun na graczy w promieniu 20 bloków wokół klikniętego bloku.

:::info
**Liczba celów:** `%around_target_count%` podaje liczbę graczy wybranych przez komendę. Jest taka sama dla każdego celu i uwzględnia cele pozostałe po `distance`, `affectThePlayerThatActivesTheActivator`, `throughBlocks`, `regionCheck` i `limit`. `CONDITIONS(...)` sprawdzane dla każdego celu nie są brane pod uwagę. Akceptuje skrót `+N` / `-N`: `%around_target_count%-1`.

Przykład: `AROUND 10 SEND_MESSAGE &e%around_target_count% players are around the block`
:::

#### Możesz dodać warunki do komendy AROUND

* Warunek wygląda tak: AROUND \<distance> CONDITIONS(\<conditions>) \<command>
* Warunki działają z placeholderami, ale muszą mieć postać %::\_::% zamiast %\_%
  * Na przykład %::player\_health::%
* Aby dodać WIĘCEJ niż 1 warunek, użyj „&&” między warunkami
* Przykład:

```
- AROUND 10 CONDITIONS(%::player_health::%>10&&%::player_name::%=2Ssomar) SENDMESSAGE &eclick
```

:::info
Pamiętaj, że część CONDITIONS() parsuje zawarte w niej placeholdery względem gracza wybranego przez komendę AROUND. Dlatego w powyższych placeholderach faktycznie sprawdzane jest, czy zdrowie celu jest większe niż 10 oraz czy gracz wybrany przez komendę AROUND nazywa się „2Ssomar”
:::

### APPLY\_BONEMEAL

* Info: Wywołuje ten sam efekt, który występuje, gdy gracz użyje mączki kostnej na bloku (uprawie)
* Brak ustawień komendy
* Przykład:

```yaml
- APPLY_BONEMEAL
```

### BREAK

* Info: Niszczy docelowy blok
* Brak ustawień komendy
* Przykład:

```
 - BREAK
```

### CONTENT\_ADD

* Info: Dodaje przedmiot do kontenera
* Ustawienia komendy
  * \{Item\}: Przedmiot do dodania
  * \[Amount]: Ilość do dodania (domyślnie 1)
* Przykład:

```
- CONTENT_ADD STONE 1
- CONTENT_ADD EI:Myitem 1
- CONTENT_ADD EI:test{Usage:1,Variables:{var1:"My text",var2:2}} 1
```

### CONTENT\_CLEAR

* Info: Czyści kontener
* Brak ustawień komendy
* Przykład:

```
- CONTENT_CLEAR
```

### CONTENT\_REMOVE

* Info: Usuwa przedmiot z kontenera
* Ustawienia komendy
  * \{Item\}: Przedmiot do usunięcia
  * \[Amount]: Ilość do usunięcia (domyślnie 1)
* Przykład:

```
- CONTENT_REMOVE STONE 1
```

:::info
Nie usunie ExecutableItems, jeśli materiał się zgadza. Jedynym sposobem jest podanie za pomocą EXECUTABLEITEMS:`{id}`
:::

### CONSOLEMESSAGE

* Info: Wysyła wiadomość do konsoli
* Ustawienie komendy
  * `{text}`: Tekst do wysłania do konsoli
* Przykład:

```yaml
- CONSOLEMESSAGE This is a debug message
```

### CHANGE\_BLOCK\_TYPE

* Info: Zmienia typ bloku wybranego przez aktywator
* Ustawienie komendy
* Przykład:

```
- CHANGE_BLOCK_TYPE STONE
```

:::info
Działa z ItemsAdder
:::

```
- CHANGE_BLOCK_TYPE ITEMSADDER:MyIA
```

### CROPS\_GROWTH\_BOOST

* Info: Przyspiesza wzrost upraw wokół bloku
* Komenda: CROPS\_GROWTH\_BOOST \{radius\} \{delay between two growths in ticks\} \{total duration in ticks\} \{chance 0-100\}
* Przykład:

```yaml
- CROPS_GROWTH_BOOST 5 10 100 50
```

### DROPEXECUTABLEITEM

* Info: Wyrzuca ExecutableItem w lokalizacji bloku
* Ustawienia komendy
  * `{id}`: ID przedmiotu ExecutableItem
  * `{quantity}`: Liczba przedmiotów executable, które zostaną wyrzucone
  * `[owner]`: (Opcjonalne) Właściciel wyrzuconego przedmiotu (nick gracza lub UUID)
  * `[itemdata]`: (Opcjonalne) Ustawienia danych przedmiotu zawierające:
    * `Usage`: Ustawia wartość użyć
    * `Variables`: Ustawia niestandardowe zmienne (format: `{key:value}`)
    * `Durability`: Ustawia wartość wytrzymałości
* Przykład:

```
- DROPEXECUTABLEITEM epicsnowball 1
- DROPEXECUTABLEITEM id:epicsnowball amount:1 owner:Special70 itemdata:Usage:50,Variables:{level:5}
```

### DROPEXECUTABLEBLOCK

* Info: Wyrzuca ExecutableBlock w lokalizacji bloku
* Ustawienia komendy
  * `{id}`: ID przedmiotu ExecutableBlock
  * `{quantity}`: Liczba bloków executable, które zostaną wyrzucone
* Przykład:

```
- DROPEXECUTABLEBLOCK House 1
```

### DRAIN IN CUBE

* Info: osusza w sześcianie o promieniu „r” źródła lawy i/lub wody
* Ustawienia komendy
  * `{radius}`: Promień w blokach (limit to 9), możesz obejść limit, dodając * przed promieniem (na własne ryzyko).
  * `{drainType}`: LAVA lub WATER (niepotrzebne, jeśli chcesz oba)
  * `[waterlogged]`: (Opcjonalne) (domyślnie = false) Jeśli true i woda jest osuszana (`WATER` lub brak `{drainType}`), osusza także zawodnione bloki w sześcianie (płyty, schody, płoty...) i usuwa bloki `KELP`, `KELP_PLANT`, `SEAGRASS`, `TALL_SEAGRASS` i `BUBBLE_COLUMN` bez wyrzucania czegokolwiek, tak jak robi to gąbka. Tylko dla serwerów 1.13+.
* Przykład:

```
DRAININCUBE 4 WATER
DRAININCUBE *12 WATER
DRAININCUBE 4 WATER waterlogged:true
```

:::info
Bez `waterlogged:true` zawodnione bloki zachowują wodę, która może wpłynąć z powrotem do osuszonego obszaru.
:::

### DROPITEM

* Info: Wyrzuca przedmiot w lokalizacji bloku
* Ustawienia komendy
  * `{material}`: Typ przedmiotu.
    
<LinkPreview
  url="https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/Material.html"
  title="Material"
/>
  
* `{quantity}`: Liczba przedmiotów, które zostaną wyrzucone
* Przykład:

```
- DROPITEM BEDROCK 1
```

### EXPLODE

* Info: Niszczy blok, na który celowałeś, i tworzy w tym miejscu aktywowany TNT
* Brak ustawień komendy
* Przykład:

```
- EXPLODE
```

### FARMINCUBE

* Info: Niszczy wszystkie uprawy w podanym promieniu
* Ustawienia komendy
  * `{radius}`: Promień obszaru upraw, które chcesz zniszczyć. **(LIMIT TO 9)**
  * `{drop}`: (domyślnie = true) Czy blok wyrzuca łup, czy nie
  * `{onlyMaxAge}`: (domyślnie = true) Zniszczy tylko uprawy w maksymalnym wieku
  * `{replant}`: (domyślnie = false) Czy uprawa zostanie zasadzona ponownie, czy nie
  * `{event}`: (domyślnie = false, true z `runActivatorOnBlocks:true`) Czy uprawa wygeneruje zdarzenie zniszczenia bloku, czy nie.
  * `[runActivatorOnBlocks]`: (Opcjonalne) (domyślnie = false) Tylko ExecutableItems. Jeśli true, uprawy zniszczone przez komendę również uruchamiają aktywator, który ją wywołał, zobacz [runActivatorOnBlocks](#runactivatoronblocks). Można go zapisać w dowolnym miejscu komendy i włącza `{event}`, chyba że `{event}` jest ustawione na false.
* Przykład:

```
- FARMINCUBE 9 true true true false
- FARMINCUBE 4 true true true runActivatorOnBlocks:true
```

### FERTILIZEINCUBE

* Info: Użyźnia pobliskie uprawy o 1 etap wzrostu, działa jak mączka kostna, ale roślina rośnie w 100% przypadków.
* Ustawienie komendy
  * `{radius}`: Promień obszaru upraw, które chcesz użyźnić **(LIMIT TO 9)**
* Przykład:

```
- FERTILIZEINCUBE 9
```

### INLINE\_MINEINCUBE

* Info: Niszczy bloki w promieniu w kształcie prostokąta. Każdy blok zniszczony przez tę komendę jest liczony jako zdarzenie zniszczenia bloku przez gracza.
* Ustawienia komendy
  * `{radius}`: Promień wielkości sześcianu
  * `{depth}`: Jak głęboki będzie prostokąt.
  * `{drop}`: Czy blok wyrzuca łup, czy nie
  * `{createBBEvent}`: czy plugin wygeneruje blockBreakEvent dla każdego bloku zniszczonego przez MINEINCUBE (domyślnie true)
  * `[direction]`: (Opcjonalne) (domyślnie = kierunek gracza) Jeśli chcesz wymusić kierunek. 
    * Opcje:
      * `north/n/-z` : Północ
      * `south/s/+z` : Południe
      * `east/e/+x` : Wschód
      * `west/w/-x` : Zachód
      * `up` : Góra
      * `down` : Dół
      * `auto` : Używa logiki %player_direction_xz% z Player Expansion PlaceholderAPI do określenia kierunków `N/W/S/E`. Dla logiki Góra/Dół: kierunek `UP`, jeśli pitch jest `<=` -45; kierunek `DOWN`, jeśli pitch `>=` 45. 
  * `[smelt]`: (Opcjonalne) (domyślnie = false) Używa logiki komendy SMELT. Jeśli blok można przetopić, wyrzuca zamiast tego wersję przetopioną. W przeciwnym razie normalnie wyrzuci zniszczony blok.
* Przykład:

```
- INLINE_MINEINCUBE 1 4 true true
- INLINE_MINEINCUIBE radius:2 depth:4 drop:true createBBEvent:true direction:auto smelt:true
```

:::info
Obsługuje %player\_direction\_xz% z PlaceholderAPI (Player expansion)\
Przykład: INLINE\_MINEINCUBE 1 1 true true %player\_direction\_xz%
:::

### LAUNCH

* Info: Sprawia, że docelowy blok wystrzeliwuje pociski
* Ustawienia komendy
  * `{projectile}`: typ pocisku
  * `{speed}`: prędkość pocisku
  * `{despawnDelay}`: opóźnienie zniknięcia w sekundach (domyślnie 10)
* Przykład:

```
- LAUNCH ARROW 2 5
```

:::info
Blok musi być kierunkowy, aby komenda LAUNCH poprawnie wystrzeliła pocisk.

Przykład: AmethystCluster, Barrel, Bed, Beehive, Bell, BigDripleaf, CalibratedSculkSensor, Campfire, Chest, ChiseledBookshelf, Cocoa, CommandBlock, Comparator, CoralWallFan, DecoratedPot, Dispenser, Door, Dripleaf, EnderChest, EndPortalFrame, Furnace, Gate, Grindstone, Hopper, Ladder, Lectern, LightningRod, Observer, PinkPetals, Piston, PistonHead, RedstoneWallTorch, Repeater, SmallDripleaf, Stairs, Switch, TechnicalPiston, TrapDoor, TripwireHook, Vault, WallHangingSign, WallSign, WallSkull
:::

### MINEINCUBE

* Info: Niszczy bloki w promieniu w kształcie prostopadłościanu. Każdy blok zniszczony przez tę komendę jest liczony jako zdarzenie zniszczenia bloku przez gracza.
* Ustawienia komendy
  * `{radius}`: Promień sześcianu bloków, które chcesz zniszczyć **(LIMIT TO 9)**
  * `{droploot}`: Czy blok wyrzuca łup, czy nie
  * `{createEvent}`: czy plugin wygeneruje blockBreakEvent dla każdego bloku zniszczonego przez MINEINCUBE (domyślnie true)
  * `{offsetBreak}`: Czy obszar bloków zaczyna się niszczyć od zniszczonego bloku, czy od „środka”, aby obszar faktycznie miał wybrany „promień”. (domyślnie false)
  * `[smelt]`: (Opcjonalne) (domyślnie = false) Używa logiki komendy SMELT. Jeśli blok można przetopić, wyrzuca zamiast tego wersję przetopioną. W przeciwnym razie normalnie wyrzuci zniszczony blok.
  * `[runActivatorOnBlocks]`: (Opcjonalne) (domyślnie = false) Tylko ExecutableItems. Jeśli true, bloki zniszczone przez komendę również uruchamiają aktywator, który ją wywołał, zobacz [runActivatorOnBlocks](#runactivatoronblocks). Pozostaw `{createEvent}` ustawione na true.
* Przykład:

```
- MINEINCUBE 4 true false
- MINEINCUBE radius:3 droploot:true createEvent:true offsetBreak:false smelt:false
- MINEINCUBE radius:1 droploot:true createEvent:true runActivatorOnBlocks:true
```

### MINEINSPHERE

* Info: Niszczy bloki w promieniu w kształcie kuli. Każdy blok zniszczony przez tę komendę jest liczony jako zdarzenie zniszczenia bloku przez gracza.
* Ustawienia komendy
  * `{radius}`: Promień kuli
  * `{drop}`: Czy blok wyrzuca łup, czy nie
  * `{create blockBreakEvent}`: czy plugin wygeneruje blockBreakEvent dla każdego bloku zniszczonego przez komendę
  * `[smelt]`: (Opcjonalne) (domyślnie = false) Używa logiki komendy SMELT. Jeśli blok można przetopić, wyrzuca zamiast tego wersję przetopioną. W przeciwnym razie normalnie wyrzuci zniszczony blok.
* Przykład:

```
- MINEINSPHERE 4 true false
```

### MOB\_AROUND

* Info: Wybiera encje w określonym promieniu i sprawia, że wykonują komendy
* Ustawienia komendy
  * `{distance}`: Jak daleko w promieniu komenda będzie wybierać encje
  * `{displayMsgIfNoEntity}`: (true lub false) Powiadamia użytkownika przedmiotu, jeśli nie udało się wybrać żadnych mobów.
    * **Ustaw false, aby ukryć wiadomość**
  * `{throughBlocks}`: określa, czy komenda obejmie moby znajdujące się za blokami
  * `{safeDistance}`: Jeśli odległość między celem a wywołującym jest mniejsza lub równa wartości safeDistance, cel nie zostanie objęty działaniem.
  * `{offsetYaw}`: Kierunek yaw, w którym ma być przesunięcie (niezależny od wartości yaw punktu początkowego)
  * `{offsetPitch}`: Kierunek pitch, w którym ma być przesunięcie (niezależny od wartości yaw punktu początkowego)
  * `{offsetDistance}`: Po obliczeniu offsetYaw i offsetPitch, na podstawie tej wartości przesunie pozycję/punkt środkowy komendy AROUND względem położenia xyz punktu początkowego.
  * `{limit}`: Liczba celów, które mogą zostać objęte działaniem
  * `{sort}`: Przydatne dla opcji limit.
    * NEAREST : Wybiera encje najbliższe punktowi początkowemu.
    * RANDOM : Losowo wybiera dowolną encję w zasięgu komendy.
  * `{regionCheck}`: true/false. Jeśli true, komenda AROUND sprawdzi, czy cel znajduje się na dziczy albo w claimie rzucającego (kontekst pluginu GriefPrevention) (wkrótce zostanie zaktualizowana o sprawdzanie z innymi pluginami claimów)
  * `{nonliving}`: true/false. Jeśli true, obejmie także inne encje, takie jak strzały i armor standy. Błędy występujące przy wykonywaniu komend encji przy włączonym tym argumencie najprawdopodobniej zostaną zignorowane z powodu rozrostu zakresu.
  * Możesz dodać encje do BLACKLIST lub WHITELIST, wpisując jedną z tych opcji w dowolnym miejscu komendy:
    * BLACKLIST(ZOMBIE,ARMOR\_STAND)
    * WHITELIST(CHICKEN)
* Przykład:

```
- MOB_AROUND 3 false BURN 10
- MOB_AROUND 5 execute at %around_target_uuid% run summon lightning_bolt
- MOB_AROUND 5 BLACKLIST(ZOMBIE,ARMORSTAND) DAMAGE 20
- MOB_AROUND 5 effect give %around_target_uuid% poison 10 10
```

Aby używać NBT encji w polu WHITELIST/BLACKLIST, musisz zainstalować plugin NBT API

<LinkPreview
  url="https://www.spigotmc.org/resources/nbt-api.7939/"
  title="NBTAPI Plugin"
/>

Obsługuje tagi NBT, więc możesz na przykład dodać coś takiego: `ZOMBIE{IsBaby:1}`

<LinkPreview
  url="https://minecraft.fandom.com/wiki/Tutorials/Command_NBT_tags#Entities"
  title="Entities tags"
/>

```
- MOB_AROUND 7 BLACKLIST(ZOMBIE{CustomName:"Test Test"},ZOMBIE{CustomName:"Miyamoto"}) false BURN 3
- MOB_AROUND 5 WHITELIST(ZOMBIE{IsBaby:1}) DAMAGE 20
- MOB_AROUND 9 WHITELIST(WOLF{Owner:"%player%"}) HEAL 5
- MOB_AROUND 9 WHITELIST(WOLF{Owner:%player_uuid%}) HEAL 5
```

### MOVE

* Info: Przesuwa wszystkie encje znajdujące się nad blokiem w kierunku bloku (dla lepszego zrozumienia: działa jak taśmociąg)
* Brak ustawień komendy
* Przykład:

```
- MOVE
```

:::info
**Ta komenda działa tylko na blokach kierunkowych.**
:::

### MOB\_NEAREST

* Info: Wybiera najbliższego moba względem gracza/celu.
* Ustawienia komendy
    * `{max accepted distance}`:  Maksymalna akceptowana odległość, w jakiej może znajdować się „encja”.
    * `{command(s)}`: Komenda, która zostanie wykonana
* Przykład:

Zadaje obrażenia najbliższemu graczowi

```
- MOB_NEAREST 10 DAMAGE 5
```

### NEAREST

* Info: Wybiera najbliższego gracza względem gracza/celu.
* Ustawienia komendy
    * `{max accepted distance}`: Maksymalna akceptowana odległość, w jakiej może znajdować się „cel”.
    * `{command}`: Komenda, która zostanie wykonana
* Przykład:

Zadaje obrażenia najbliższemu graczowi

```
- NEAREST 8 DAMAGE 5
```

### OPENDOOR

* Otwiera lub zamyka blok, który można otworzyć.
* Brak ustawień komendy
* Przykład:

```
- OPENDOOR
```

### OPMESSAGE

* Info: Wysyła wiadomość do graczy OP będących online i do konsoli
* Ustawienie komendy
  * `{text}`: Tekst do wysłania
* Przykład:

```
- OPMESSAGE This is my debug message
```

### PARTICLE

* Info: Tworzy cząsteczki w lokalizacji bloku
* Ustawienia komendy
  * `{type}`: Typ cząsteczki.

<LinkPreview
  url="https://hub.spigotmc.org/javadocs/spigot/org/bukkit/Particle.html"
  title="Particles"
/>

* `{quantity}`: Liczba cząsteczek, które się pojawią
* `{offset}`: Promień obszaru, w którym cząsteczki mogą się pojawić w lokalizacji bloku
* `{speed}`: Jak szybkie lub jak duże będą cząsteczki
* Przykład:

```
- PARTICLE COMPOSTER 10 0.1 0.5
```

### PLACELIQUID
* Info: Umieszcza ciecz w lokalizacji. Jeśli w tej lokalizacji znajduje się kocioł, napełnia go. Jeśli znajduje się tam blok, który można zawodnić, zawadnia go. W przeciwnym razie nic nie robi
* Ustawienia komendy
  * `{type}`: Typ cieczy (domyślnie: WATER). Opcje: WATER/LAVA
* Przykład:

```
- PLACELIQUID type:WATER
- PLACELIQUID type:LAVA
```

### PLANT\_IN\_SQUARE

* Info: Sadzi w kwadracie względem wybranego bloku.
* Ustawienia komendy
  * `{radius}`: Promień kwadratu
  * `{takeFromInv}`: Domyślnie true, pobiera nasiona z ekwipunku gracza, w przeciwnym razie generuje nasiona
  * `{acceptEI}`: Domyślnie false, akceptuje EI jako nasiona
  * `{cropType}`: domyślnie akceptowane są wszystkie nasiona (pobiera nasiona zależnie od ich kolejności w ekwipunku)
    * FARMLAND - WHEAT, CARROTS, BEETROOTS, POTATOES, SWEET\_BERRY\_BUSH, MELON\_STEM, PUMPKIN\_STEM, TORCHFLOWER\_CROP
    * SOUL SAND - NETHER\_WART
    * JUNGLE WOOD/LOG - COCOA
  * `{isCube}`: Zmienia obszar sadzenia z kwadratu na sześcian. Przydatne przy sadzeniu kakao na obszarze
* Przykład:

```
- PLANT_IN_SQUARE 3
```

### REMOVEBLOCK

* Info: Usuwa blok, bez dropów, po prostu usuwa
* Brak ustawień komendy
* Przykład:

```
- REMOVEBLOCK
```

### SELL\_CONTENT

* Info: Sprzedaje całą zawartość skrzyni / pieca / wszystkich bloków posiadających ekwipunek.
* Ustawienia komendy
  * `{price_boost}`: Mnożnik float dla sprzedawanych przedmiotów. Na przykład wartość 2 sprawi, że sprzedane przedmioty dadzą dwukrotność ceny sprzedaży.
  * `{deleteUnsellable}`: Wartość boolean określająca, czy usuwać przedmioty, których nie można sprzedać
* Przykład:

```
- SELL_CONTENT priceBoost:1.0 deleteUnsellable:false
```

:::info
Wymaga ShopGUIPlus (priorytet) oraz Vault i cen CMI
:::

### SETBLOCK

* Info: Zastępuje docelowy blok innym blokiem
* Ustawienie komendy
  * `{material}`: Materiał do ustawienia
* Przykład:

```
- SETBLOCK STONE
```

### SETTEMPBLOCK

* Info: Zastępuje docelowy blok tymczasowym blokiem.
* Ustawienia komendy
  * `{material}`: Materiał do ustawienia
  * `{time}`: Czas w tickach (20 ticków = 1 sekunda)
* Przykład:

```
- SETTEMPBLOCK STONE 100
```

:::warning
Nie zastępuje bloków, które mają dodatkowe dane (ekwipunek, rotacja itp.)
:::

### SET\_TEMP\_BLOCK\_POS

* Info: Zastępuje docelowy blok tymczasowym blokiem
* Komenda: SET\_TEMP\_BLOCK\_POS x:\{x\} y:\{y\} z:\{z\} material:\{material\} time:\{\} bypassProtection:\{boolean\} whitelistCurrentBlock:\{list of materials\}
* Przykład:

```
- SET_TEMP_BLOCK_POS x:0.0 y:0.0 z:0.0 material:STONE time:10 bypassProtection:true whitelistCurrentBlock:SAND,DIRT
```

:::warning
Nie zastępuje bloków, które mają dodatkowe dane (ekwipunek, rotacja itp.)
:::

### SETBLOCKPOS

* Info: Ustawia blok w określonej pozycji
* Ustawienia komendy
  * `{x}`: Pozycja X bloku
  * `{y}`: Pozycja Y bloku
  * `{z}`: Pozycja Z bloku
  * `{material}`: Typ bloku
  * `{bypassWG}`: Czy WorldGuard będzie ingerował w umieszczenie bloku, czy nie
* Przykład:

```
- SETBLOCKPOS %block_x_int% %block_y_int% %block_z_int% STONE true
```

### SETEXECUTABLEBLOCK

* Info: Komenda setblock, ale dla Executable Blocks
* Ustawienia komendy
  * `{id}`: ID Executable Block
  * `{x}`: Współrzędna X
  * `{y}`: Współrzędna Y
  * `{z}`: Współrzędna Z
  * `{world}`: Świat, w którym ma znajdować się Executable Block
  * `{replace}`: Czy chcesz zastąpić blok istniejący w tej lokalizacji, czy nie
  * `{bypassProtection}`: (Domyślnie false) Czy chcesz zastąpić blok, nawet jeśli znajduje się tam ochrona terenu z pluginu. 
  * `[ownerUUID]`: (Opcjonalne) (domyślnie = brak właściciela) UUID gracza, który będzie właścicielem EB
* Przykład:

```
- SETEXECUTABLEBLOCK BLOCKS_001_STONE %block_x_int% %block_y_int% %block_z_int% %block_world% true
```

### SILK\_SPAWNER

* Info: Zbiera spawner biorący udział w zdarzeniu
* Brak ustawień komendy
* Przykład:

```
- SILK_SPAWNER
```

:::info
Komenda SILK\_SPAWNER jest kompatybilna tylko z następującymi pluginami:

* RoseStacker
* WildStacker

I oczywiście ze spawnerami vanilla.
:::

### SMELT

* Info: Przetapia docelowy blok, wyrzucając przetopiony przedmiot, na przykład iron\_ore -> iron\_ingot, obsługuje fortunę, jeśli nie da się go przetopić, nic się nie stanie. Łup z bloku nie ulegnie zmianie.
* Ustawienie komendy
  * `[generateEvent]`: (Opcjonalne) (domyślnie = true) Czy generuje zdarzenie zniszczenia bloku, czy nie
* Przykład:

```
- SMELT 
- SMELT false
```

### STRIKELIGHTNING

* Info: Uderza piorunem bez obrażeń w blok, który uruchamia komendę
* Brak ustawień komendy
* Przykład:

```
- STRIKELIGHTNING
```

### VEIN\_BREAKER

* Info: Niszczy bloki w żyłach przy zniszczeniu jednego bloku
* Ustawienia komendy
  * `{maxVeinSize}`: (domyślnie = 10) Maksymalna liczba bloków, które komenda może zniszczyć
  * `[createBBEvent]`: (Opcjonalne) (domyślnie = true) Czy generuje zdarzenie zniszczenia bloku, czy nie
  * `[smelt]`: (Opcjonalne) (domyślnie = false) Używa logiki komendy SMELT. Jeśli blok można przetopić, wyrzuca zamiast tego wersję przetopioną. W przeciwnym razie normalnie wyrzuci zniszczony blok.
  * `[runActivatorOnBlocks]`: (Opcjonalne) (domyślnie = false) Tylko ExecutableItems. Jeśli true, bloki żyły również uruchamiają aktywator, który wywołał komendę, zobacz [runActivatorOnBlocks](#runactivatoronblocks). Pozostaw `createBBEvent` ustawione na true.
* Przykład:

```
- VEIN_BREAKER 20
- VEIN_BREAKER maxVeinSize:10 createBBEvent:true smelt:false runActivatorOnBlocks:false
- VEIN_BREAKER maxVeinSize:16 runActivatorOnBlocks:true
```

:::info
`triggerEvent` nie jest ustawieniem VEIN\_BREAKER. Stary szablon edytora w grze zapisywał `VEIN_BREAKER maxVeinSize:10 triggerEvent:true`: część `triggerEvent:true` nie ma żadnego efektu, możesz ją usunąć. Aby wybrać, czy komenda generuje zdarzenia zniszczenia bloków, użyj `createBBEvent`.
:::

#### runActivatorOnBlocks

`runActivatorOnBlocks` jest ustawieniem VEIN\_BREAKER, [MINEINCUBE](#mineincube) i [FARMINCUBE](#farmincube). Jest odczytywane tylko przez ExecutableItems.

* Bez niego (domyślnie `false`) bloki zniszczone przez komendę nie uruchamiają aktywatora, który zawiera komendę: to zapobiega pętli niszczenia bloków. Pozostałe aktywatory twoich przedmiotów (te bez komendy niszczącej) nadal się uruchamiają dla tych bloków.
* Z `runActivatorOnBlocks:true` każdy blok zniszczony przez komendę również uruchamia aktywator, który ją wywołał, tak jakby gracz sam go zniszczył: jego warunki, `desactiveDrops` (brak vanilla dropów), jego pozostałe komendy (na przykład `DROPITEM`), jego `usageModification` oraz modyfikacje zmiennych dotyczą każdego bloku. `cancelEvent: true` również działa: takie bloki nie zostaną wtedy zniszczone.
* Komenda niszcząca nie jest uruchamiana ponownie dla tych bloków, więc nie ma pętli.
* Cooldowny, użycia dziennie i wymagane funkcje (`requiredItems`, `requiredExecutableItems`, `requiredMoney`...) nie są sprawdzane dla tych bloków: są sprawdzane i pobierane raz, dla bloku, który uruchomił aktywator. W przeciwnym razie cooldown zatrzymałby żyłę po pierwszym bloku.
* Aktywator otrzymuje te bloki poprzez ich zdarzenia zniszczenia bloku: pozostaw `createBBEvent` (VEIN\_BREAKER) lub `{createEvent}` (MINEINCUBE) ustawione na `true`, czyli domyślnie. FARMINCUBE generuje zdarzenia samodzielnie z `runActivatorOnBlocks:true`, chyba że jego argument `{event}` ma wartość `false`.
* Te zdarzenia to zniszczenia bloków, więc działa to tylko wtedy, gdy komenda znajduje się w aktywatorze PLAYER\_BLOCK\_BREAK.

Przykład: każdy blok żyły wyrzuca 1 diament zamiast swoich vanilla dropów i kosztuje 1 użycie.

```yaml
activators:
  activator0:
    option: PLAYER_BLOCK_BREAK
    desactiveDrops: true
    usageModification: -1
    blockCommands:
    - VEIN_BREAKER maxVeinSize:16 runActivatorOnBlocks:true
    - DROPITEM DIAMOND 1
```
