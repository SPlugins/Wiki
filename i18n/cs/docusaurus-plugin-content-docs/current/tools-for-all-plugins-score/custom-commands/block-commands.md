---
description: >-
  Seznam příkazů bloků v ExecutableItems a ExecutableBlocks: AROUND, MINEINCUBE,
  VEIN_BREAKER, SETBLOCK a další, s nastavením a příklady použití.
source_hash: 40b874a98f7a89ac
translated_at: '2026-12-08T14:39:22.789Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
import LinkPreview from '@site/src/components/LinkPreview';

# Příkazy bloků

:::tip
Kompatibilita „multi-world“ pro vanilla příkazy.

`execute in <<NAME_OF_YOUR_WORLD>> run ...`

Příklad: chceš přivolat Zombie ve světě SsomarWorld:

`execute in <<SsomarWorld>> run summon zombie 100 50 100`

Příklad s placeholderem:

`execute in <<%block_world%>> run summon zombie 100 50 100`
:::

:::info
`In AROUND and MOB_AROUND commands, the true/false argument are not to be included in the command as they serve no purpose.`
:::

:::info
Zapni **HIDE USAGE**, když v **MINEINCUBE** používáš velké číslo, protože to může zkrátit lagy, které se často objevují například při použití `MINEINCUBE 8`
:::

## Vlastní příkazy

_Seřazeno podle abecedy_

### &lt;+&gt; (Around Command Connector)

* Info: Umožňuje přidat více příkazů do jednoho řádku příkazu. Bude fungovat správně jen s `AROUND` a `MOB_AROUND`.
* Příklad: 

```text
- AROUND 10 execute at %around_target% run summon lightning_bolt ~ ~ ~ <+> SENDMESSAGE &You got smited!
```

```text
- MOB_AROUND 7 STUN_ENABLE <+> DELAY 5 <+> STUN_DISABLE
```

### AROUND

* Info: Zacílí na hráče v určitém poloměru a přiměje je spustit příkazy
* Nastavení příkazu
    * `{distance}`: Do jakého poloměru příkaz vybírá hráče
    * `{affectThePlayerThatActivesTheActivator}`: true/false (výchozí true). Pokud je true, ovlivní to i hráče, který aktivoval aktivátor.
      * Příklad situace: Když spustíš aktivátor ExecutableItem a tento aktivátor podporuje příkazy bloků,
      s `affectThePlayerThatActivesTheActivator:false` ignoruje osobu, která aktivátor aktivovala. S `true` (výchozí) ovlivní i tebe.
    * `{throughBlocks}`: určuje, zda to ovlivní moby, které jsou za bloky, nebo ne
    * `{limit}`: Počet cílů, které mohou být ovlivněny
    * `{sort}`: Užitečné pro možnost limit.
    * NEAREST : Vybere entity nejblíže počátku.
    * RANDOM : Náhodně vybere libovolnou entitu v dosahu příkazu.
    * `{regionCheck}`: true/false. Pokud je true, příkaz AROUND zkontroluje, zda je cíl buď v divočině, nebo v claimu zaklínače (v kontextu pluginu GriefPrevention) (Brzy bude aktualizováno, aby kontrolovalo i s dalšími claim pluginy)
    * `{command}`: Příkaz, který zacílení hráči provedou
* Příklad:

```
- AROUND 20 execute at %around_target% run summon lightning_bolt
```

* Tohle přivolá blesk na hráče v poloměru 20 bloků kolem kliknutého bloku.

:::info
**Počet cílů:** `%around_target_count%` udává počet hráčů vybraných příkazem. Je stejný pro každý cíl a počítá cíle, které zůstaly po `distance`, `affectThePlayerThatActivesTheActivator`, `throughBlocks`, `regionCheck` a `limit`. `CONDITIONS(...)` kontrolované u každého cíle se nezohledňují. Přijímá zkrácený zápis `+N` / `-N`: `%around_target_count%-1`.

Příklad: `AROUND 10 SEND_MESSAGE &e%around_target_count% players are around the block`
:::

#### K příkazu AROUND můžeš přidat podmínky

* Podmínka vypadá takto: AROUND \<distance> CONDITIONS(\<conditions>) \<command>
* Podmínky fungují s placeholdery, ale musí být zapsány jako %::\_::% místo %\_%
  * Například %::player\_health::%
* Pro přidání VÍCE než 1 podmínky použij mezi podmínkami "&&"
* Příklad:

```
- AROUND 10 CONDITIONS(%::player_health::%>10&&%::player_name::%=2Ssomar) SENDMESSAGE &eclick
```

:::info
Pamatuj, že část CONDITIONS() zpracovává placeholdery v ní s hráčem vybraným příkazem AROUND. Takže ve výše uvedených placeholderech se ve skutečnosti kontroluje, zda je zdraví cíle větší než 10 a zda se hráč vybraný příkazem AROUND jmenuje "2Ssomar"
:::

### APPLY\_BONEMEAL

* Info: Aplikuje stejný efekt, jaký nastane, když hráč použije kostní moučku na blok (plodinu)
* Bez nastavení příkazu
* Příklad:

```yaml
- APPLY_BONEMEAL
```

### BREAK

* Info: Rozbije cílový blok
* Bez nastavení příkazu
* Příklad:

```
 - BREAK
```

### CONTENT\_ADD

* Info: Přidá předmět do kontejneru
* Nastavení příkazu
  * \{Item\}: Předmět, který se má přidat
  * \[Amount]: Množství k přidání (výchozí je 1)
* Příklad:

```
- CONTENT_ADD STONE 1
- CONTENT_ADD EI:Myitem 1
- CONTENT_ADD EI:test{Usage:1,Variables:{var1:"My text",var2:2}} 1
```

### CONTENT\_CLEAR

* Info: Vyprázdní kontejner
* Bez nastavení příkazu
* Příklad:

```
- CONTENT_CLEAR
```

### CONTENT\_REMOVE

* Info: Odebere předmět z kontejneru
* Nastavení příkazu
  * \{Item\}: Předmět, který se má odebrat
  * \[Amount]: Množství k odebrání (výchozí je 1)
* Příklad:

```
- CONTENT_REMOVE STONE 1
```

:::info
Neodebere ExecutableItems, pokud se shoduje materiál. Jediný způsob je zadat to přes EXECUTABLEITEMS:`{id}`
:::

### CONSOLEMESSAGE

* Info: Pošle zprávu do konzole
* Nastavení příkazu
  * `{text}`: Text, který se pošle do konzole
* Příklad:

```yaml
- CONSOLEMESSAGE This is a debug message
```

### CHANGE\_BLOCK\_TYPE

* Info: Změní typ bloku vybraného aktivátorem
* Nastavení příkazu
* Příklad:

```
- CHANGE_BLOCK_TYPE STONE
```

:::info
Funguje s ItemsAdder
:::

```
- CHANGE_BLOCK_TYPE ITEMSADDER:MyIA
```

### CROPS\_GROWTH\_BOOST

* Info: Urychlí růst plodin kolem bloku
* Příkaz: CROPS\_GROWTH\_BOOST \{radius\} \{delay between two growths in ticks\} \{total duration in ticks\} \{chance 0-100\}
* Příklad:

```yaml
- CROPS_GROWTH_BOOST 5 10 100 50
```

### DROPEXECUTABLEITEM

* Info: Vyhodí Executable Item na pozici bloku
* Nastavení příkazu
  * `{id}`: ID předmětu ExecutableItem
  * `{quantity}`: Množství executable itemu, které se vyhodí
  * `[owner]`: (Volitelné) Vlastník vyhozeného předmětu (IGN hráče nebo UUID)
  * `[itemdata]`: (Volitelné) Nastavení dat předmětu obsahující:
    * `Usage`: Nastaví hodnotu usage
    * `Variables`: Nastaví vlastní proměnné (formát: `{key:value}`)
    * `Durability`: Nastaví hodnotu durability
* Příklad:

```
- DROPEXECUTABLEITEM epicsnowball 1
- DROPEXECUTABLEITEM id:epicsnowball amount:1 owner:Special70 itemdata:Usage:50,Variables:{level:5}
```

### DROPEXECUTABLEBLOCK

* Info: Vyhodí Executable Block na pozici bloku
* Nastavení příkazu
  * `{id}`: ID předmětu ExecutableBlock
  * `{quantity}`: Množství executable blocku, které se vyhodí
* Příklad:

```
- DROPEXECUTABLEBLOCK House 1
```

### DRAIN IN CUBE

* Info: vysaje v krychli o poloměru "r" zdroje lávy a/nebo vody
* Nastavení příkazu
  * `{radius}`: Poloměr v blocích (limit je 9), limit můžeš obejít přidáním * před poloměr (na vlastní riziko).
  * `{drainType}`: LAVA nebo WATER (nemusíš zadávat, pokud chceš obojí)
  * `[waterlogged]`: (Volitelné) (výchozí = false) Pokud je true a voda je vysáta (`WATER` nebo bez `{drainType}`), vysuší také zavodněné bloky v krychli (půlbloky, schody, ploty...) a odstraní bloky `KELP`, `KELP_PLANT`, `SEAGRASS`, `TALL_SEAGRASS` a `BUBBLE_COLUMN` bez vyhození čehokoli, stejně jako houba. Pouze pro servery 1.13+.
* Příklad:

```
DRAININCUBE 4 WATER
DRAININCUBE *12 WATER
DRAININCUBE 4 WATER waterlogged:true
```

:::info
Bez `waterlogged:true` si zavodněné bloky ponechají vodu a ta může zpětně natéct do vysáté oblasti.
:::

### DROPITEM

* Info: Vyhodí předmět na pozici bloku
* Nastavení příkazu
  * `{material}`: Typ předmětu.
    
<LinkPreview
  url="https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/Material.html"
  title="Material"
/>
  
* `{quantity}`: Množství předmětu, které se vyhodí
* Příklad:

```
- DROPITEM BEDROCK 1
```

### EXPLODE

* Informace: Rozbije blok, na který jsi zacílil, a na jeho pozici přivolá aktivovaný TNT
* Bez nastavení příkazu
* Příklad:

```
- EXPLODE
```

### FARMINCUBE

* Informace: Rozbije všechny plodiny v zadaném poloměru
* Nastavení příkazu
  * `{radius}`: Poloměr oblasti s plodinami, které chceš rozbít. **(LIMIT JE 9)**
  * `{drop}`: (výchozí = true) Zda blok vyhodí kořist, nebo ne
  * `{onlyMaxAge}`: (výchozí = true) Rozbije pouze plodiny s maximálním stářím
  * `{replant}`: (výchozí = false) Zda se plodina znovu zasadí, nebo ne
  * `{event}`: (výchozí = false, true s `runActivatorOnBlocks:true`) Zda plodina vyvolá událost rozbití bloku, nebo ne.
  * `[runActivatorOnBlocks]`: (Volitelné) (výchozí = false) Pouze ExecutableItems. Pokud je true, plodiny rozbité příkazem také spustí aktivátor, který ho spustil, viz [runActivatorOnBlocks](#runactivatoronblocks). Lze ho napsat kamkoli do příkazu a zapne `{event}`, pokud není `{event}` zapsáno jako false.
* Příklad:

```
- FARMINCUBE 9 true true true false
- FARMINCUBE 4 true true true runActivatorOnBlocks:true
```

### FERTILIZEINCUBE

* Info: Zahnojí okolní plodiny o 1 stupeň stáří, je to jako použití kostní moučky, ale plodina vyroste ve 100 % případů.
* Nastavení příkazu
  * `{radius}`: Poloměr oblasti s plodinami, které chceš zahnojit **(LIMIT JE 9)**
* Příklad:

```
- FERTILIZEINCUBE 9
```

### INLINE\_MINEINCUBE

* Info: Zničí bloky v poloměru ve tvaru obdélníku. Každý blok rozbitý tímto příkazem se počítá jako událost rozbití bloku hráčem.
* Nastavení příkazu
  * `{radius}`: Poloměr krychle
  * `{depth}`: Jak hluboký bude obdélník.
  * `{drop}`: Zda blok vyhodí kořist, nebo ne
  * `{createBBEvent}`: zda plugin vygeneruje blockBreakEvent pro každý blok rozbitý příkazem MINEINCUBE (výchozí true)
  * `[direction]`: (Volitelné) (výchozí = směr hráče) Pokud chceš vynutit směr. 
    * Možnosti:
      * `north/n/-z` : Sever
      * `south/s/+z` : Jih
      * `east/e/+x` : Východ
      * `west/w/-x` : Západ
      * `up` : Nahoru
      * `down` : Dolů
      * `auto` : Používá logiku %player_direction_xz% z Player Expansion pluginu PlaceholderAPI k určení směrů `N/W/S/E`. Pro logiku Up/Down: směr `UP`, pokud je pitch `<=` -45; směr `DOWN`, pokud je pitch `>=` 45. 
  * `[smelt]`: (Volitelné) (výchozí = false) Používá logiku příkazu SMELT. Pokud lze blok vypálit, vyhodí místo něj vypálenou verzi. Jinak správně vyhodí rozbitý blok.
* Příklad:

```
- INLINE_MINEINCUBE 1 4 true true
- INLINE_MINEINCUIBE radius:2 depth:4 drop:true createBBEvent:true direction:auto smelt:true
```

:::info
Podporuje %player\_direction\_xz% z PlaceholderAPI - Player expansion\
Příklad: INLINE\_MINEINCUBE 1 1 true true %player\_direction\_xz%
:::

### LAUNCH

* Info: Přiměje cílový blok vystřelovat projektily
* Nastavení příkazu
  * `{projectile}`: typ projektilu
  * `{speed}`: rychlost projektilu
  * `{despawnDelay}`: zpoždění zmizení v sekundách (výchozí 10)
* Příklad:

```
- LAUNCH ARROW 2 5
```

:::info
Blok musí být směrový, aby LAUNCH správně vystřelil projektil.

Příklad: AmethystCluster, Barrel, Bed, Beehive, Bell, BigDripleaf, CalibratedSculkSensor, Campfire, Chest, ChiseledBookshelf, Cocoa, CommandBlock, Comparator, CoralWallFan, DecoratedPot, Dispenser, Door, Dripleaf, EnderChest, EndPortalFrame, Furnace, Gate, Grindstone, Hopper, Ladder, Lectern, LightningRod, Observer, PinkPetals, Piston, PistonHead, RedstoneWallTorch, Repeater, SmallDripleaf, Stairs, Switch, TechnicalPiston, TrapDoor, TripwireHook, Vault, WallHangingSign, WallSign, WallSkull
:::

### MINEINCUBE

* Info: Zničí bloky v poloměru ve tvaru kvádru. Každý blok rozbitý tímto příkazem se počítá jako událost rozbití bloku hráčem.
* Nastavení příkazu
  * `{radius}`: Poloměr krychle bloků, které chceš rozbít **(LIMIT JE 9)**
  * `{droploot}`: Zda blok vyhodí kořist, nebo ne
  * `{createEvent}`: zda plugin vygeneruje blockBreakEvent pro každý blok rozbitý příkazem MINEINCUBE (výchozí true)
  * `{offsetBreak}`: Zda se oblast bloků začne rozbíjet od rozbitého bloku, nebo od "středu", aby oblast skutečně fungovala podle zvoleného "poloměru". (výchozí false)
  * `[smelt]`: (Volitelné) (výchozí = false) Používá logiku příkazu SMELT. Pokud lze blok vypálit, vyhodí místo něj vypálenou verzi. Jinak správně vyhodí rozbitý blok.
  * `[runActivatorOnBlocks]`: (Volitelné) (výchozí = false) Pouze ExecutableItems. Pokud je true, bloky rozbité příkazem také spustí aktivátor, který ho spustil, viz [runActivatorOnBlocks](#runactivatoronblocks). Nech `{createEvent}` na true.
* Příklad:

```
- MINEINCUBE 4 true false
- MINEINCUBE radius:3 droploot:true createEvent:true offsetBreak:false smelt:false
- MINEINCUBE radius:1 droploot:true createEvent:true runActivatorOnBlocks:true
```

### MINEINSPHERE

* Info: Zničí bloky v poloměru ve tvaru koule. Každý blok rozbitý tímto příkazem se počítá jako událost rozbití bloku hráčem.
* Nastavení příkazu
  * `{radius}`: Poloměr koule
  * `{drop}`: Zda blok vyhodí kořist, nebo ne
  * `{create blockBreakEvent}`: zda plugin vygeneruje blockBreakEvent pro každý blok rozbitý příkazem
  * `[smelt]`: (Volitelné) (výchozí = false) Používá logiku příkazu SMELT. Pokud lze blok vypálit, vyhodí místo něj vypálenou verzi. Jinak správně vyhodí rozbitý blok.
* Příklad:

```
- MINEINSPHERE 4 true false
```

### MOB\_AROUND

* Info: Zacílí na entity v určitém poloměru a přiměje je spustit příkazy
* Nastavení příkazu
  * `{distance}`: Do jakého poloměru příkaz vybírá entity
  * `{displayMsgIfNoEntity}`: (true nebo false) Upozorní uživatele předmětu, pokud se mu nepodařilo zacílit žádné moby.
    * **Nastav na false pro skrytí zprávy**
  * `{throughBlocks}`: určuje, zda to ovlivní moby, které jsou za bloky, nebo ne
  * `{safeDistance}`: Pokud je vzdálenost mezi cílem a spouštěčem menší nebo rovna hodnotě safeDistance, cíl nebude ovlivněn.
  * `{offsetYaw}`: Směr yaw, do kterého chceš mít offset (nezávisle na hodnotě yaw počátku)
  * `{offsetPitch}`: Směr pitch, do kterého chceš mít offset (nezávisle na hodnotě yaw počátku)
  * `{offsetDistance}`: Po výpočtu offsetYaw a offsetPitch pomocí této hodnoty posune pozici/střed příkazu AROUND od xyz pozice počátku.
  * `{limit}`: Počet cílů, které mohou být ovlivněny
  * `{sort}`: Užitečné pro možnost limit.
    * NEAREST : Vybere entity nejblíže počátku.
    * RANDOM : Náhodně vybere libovolnou entitu v dosahu příkazu.
  * `{regionCheck}`: true/false. Pokud je true, příkaz AROUND zkontroluje, zda je cíl buď v divočině, nebo v claimu zaklínače (v kontextu pluginu GriefPrevention) (Brzy bude aktualizováno, aby kontrolovalo i s dalšími claim pluginy)
  * `{nonliving}`: true/false. Pokud je true, zacílí i na jiné entity, například šípy a armor standy. Případné chyby, které nastanou při spouštění příkazů entit s povoleným tímto argumentem, budou s největší pravděpodobností ignorovány kvůli rozrůstání rozsahu.
  * Entity můžeš dát na BLACKLIST nebo WHITELIST přidáním jedné z těchto možností kamkoli do příkazu:
    * BLACKLIST(ZOMBIE,ARMOR\_STAND)
    * WHITELIST(CHICKEN)
* Příklad:

```
- MOB_AROUND 3 false BURN 10
- MOB_AROUND 5 execute at %around_target_uuid% run summon lightning_bolt
- MOB_AROUND 5 BLACKLIST(ZOMBIE,ARMORSTAND) DAMAGE 20
- MOB_AROUND 5 effect give %around_target_uuid% poison 10 10
```

Pro použití entity nbt v poli WHITELIST/BLACKLIST musíš nainstalovat plugin NBT API

<LinkPreview
  url="https://www.spigotmc.org/resources/nbt-api.7939/"
  title="NBTAPI Plugin"
/>

Podporuje NBT Tags, takže můžeš přidat například něco takového: `ZOMBIE{IsBaby:1}`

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

* Info: Posune všechny entity nad blokem ve směru bloku (pro lepší pochopení: je to jako to, co dělá dopravník)
* Bez nastavení příkazu
* Příklad:

```
- MOVE
```

:::info
**Tento příkaz funguje pouze na směrových blocích.**
:::

### MOB\_NEAREST

* Info: Zacílí na nejbližšího moba od hráče/cíle.
* Nastavení příkazu
    * `{max accepted distance}`:  Maximální přijatelná vzdálenost, ve které může "entita" být.
    * `{command(s)}`: Příkaz, který se provede
* Příklad:

Poškodí nejbližšího hráče

```
- MOB_NEAREST 10 DAMAGE 5
```

### NEAREST

* Info: Zacílí na nejbližšího hráče od hráče/cíle.
* Nastavení příkazu
    * `{max accepted distance}`: Maximální přijatelná vzdálenost, ve které může "cíl" být.
    * `{command}`: Příkaz, který se provede
* Příklad:

Poškodí nejbližšího hráče

```
- NEAREST 8 DAMAGE 5
```

### OPENDOOR

* Otevře nebo zavře otevíratelný blok.
* Bez nastavení příkazu
* Příklad:

```
- OPENDOOR
```

### OPMESSAGE

* Info: Pošle zprávu online hráčům s OP a konzoli
* Nastavení příkazu
  * `{text}`: Text k odeslání
* Příklad:

```
- OPMESSAGE This is my debug message
```

### PARTICLE

* Info: Vytvoří částice na pozici bloku
* Nastavení příkazu
  * `{type}`: Typ částice.

<LinkPreview
  url="https://hub.spigotmc.org/javadocs/spigot/org/bukkit/Particle.html"
  title="Particles"
/>

* `{quantity}`: Počet částic, které se objeví
* `{offset}`: Poloměr oblasti, ve které se částice mohou objevit na pozici bloku
* `{speed}`: Jak rychlé nebo jak velké částice budou
* Příklad:

```
- PARTICLE COMPOSTER 10 0.1 0.5
```

### PLACELIQUID
* Info: Umístí tekutinu na pozici. Pokud je na této pozici kotlík, naplní ho. Pokud je tam blok, který lze zavodnit, zavodní ho. Jinak neudělá nic
* Nastavení příkazu
  * `{type}`: Typ tekutiny (výchozí: WATER). Možnosti: WATER/LAVA
* Příklad:

```
- PLACELIQUID type:WATER
- PLACELIQUID type:LAVA
```

### PLANT\_IN\_SQUARE

* Info: Zasadí plodiny ve čtverci podle vybraného bloku.
* Nastavení příkazu
  * `{radius}`: Poloměr čtverce
  * `{takeFromInv}`: Výchozí true, vezme semínka z inventáře hráče, jinak je vygeneruje
  * `{acceptEI}`: Výchozí false, přijímá EI pro semínka
  * `{cropType}`: ve výchozím stavu jsou přijata všechna semínka (semínka se berou podle jejich pořadí v inventáři)
    * FARMLAND - WHEAT, CARROTS, BEETROOTS, POTATOES, SWEET\_BERRY\_BUSH, MELON\_STEM, PUMPKIN\_STEM, TORCHFLOWER\_CROP
    * SOUL SAND - NETHER\_WART
    * JUNGLE WOOD/LOG - COCOA
  * `{isCube}`: Změní oblast sázení ze čtverce na krychli. Užitečné pro sázení kakaa na ploše
* Příklad:

```
- PLANT_IN_SQUARE 3
```

### REMOVEBLOCK

* Info: Odstraní blok, bez dropů, jen ho odstraní
* Bez nastavení příkazu
* Příklad:

```
- REMOVEBLOCK
```

### SELL\_CONTENT

* Info: Prodá veškerý obsah truhly / pece / všech bloků, které mají inventář.
* Nastavení příkazu
  * `{price_boost}`: Float násobitel pro prodané předměty. Například pokud je zde hodnota 2, prodané předměty ti dají dvojnásobek prodejní ceny.
  * `{deleteUnsellable}`: Boolean hodnota určující, zda se mají smazat neprodejné předměty
* Příklad:

```
- SELL_CONTENT priceBoost:1.0 deleteUnsellable:false
```

:::info
Vyžaduje ShopGUIPlus (priorita) a Vault a ceny z CMI
:::

### SETBLOCK

* Info: Nahradí cílový blok jiným blokem
* Nastavení příkazu
  * `{material}`: Materiál, který se nastaví
* Příklad:

```
- SETBLOCK STONE
```

### SETTEMPBLOCK

* Info: Nahradí cílový blok dočasným blokem.
* Nastavení příkazu
  * `{material}`: Materiál, který se nastaví
  * `{time}`: Čas v ticích (20 ticků = 1 s)
* Příklad:

```
- SETTEMPBLOCK STONE 100
```

:::warning
Nenahrazuje bloky, které mají dodatečná data (inventář, rotaci atd.)
:::

### SET\_TEMP\_BLOCK\_POS

* Info: Nahradí zacílený blok dočasným blokem
* Příkaz: SET\_TEMP\_BLOCK\_POS x:\{x\} y:\{y\} z:\{z\} material:\{material\} time:\{\} bypassProtection:\{boolean\} whitelistCurrentBlock:\{list of materials\}
* Příklad:

```
- SET_TEMP_BLOCK_POS x:0.0 y:0.0 z:0.0 material:STONE time:10 bypassProtection:true whitelistCurrentBlock:SAND,DIRT
```

:::warning
Nenahrazuje bloky, které mají dodatečná data (inventář, rotaci atd.)
:::

### SETBLOCKPOS

* Info: Nastaví blok na určité pozici
* Nastavení příkazu
  * `{x}`: Pozice bloku X
  * `{y}`: Pozice bloku Y
  * `{z}`: Pozice bloku Z
  * `{material}`: Typ bloku
  * `{bypassWG}`: Zda WorldGuard bude zasahovat do umístění bloku, nebo ne
* Příklad:

```
- SETBLOCKPOS %block_x_int% %block_y_int% %block_z_int% STONE true
```

### SETEXECUTABLEBLOCK

* Info: Příkaz setblock, ale pro Executable Blocks
* Nastavení příkazu
  * `{id}`: ID Executable Blocku
  * `{x}`: Souřadnice X
  * `{y}`: Souřadnice Y
  * `{z}`: Souřadnice Z
  * `{world}`: Svět, ve kterém má Executable Block být
  * `{replace}`: Zda chceš nahradit blok, který na dané pozici existuje, nebo ne
  * `{bypassProtection}`: (Výchozí false) Zda chceš nahradit blok i tehdy, když je tam ochrana terénu z pluginu. 
  * `[ownerUUID]`: (Volitelné) (výchozí = bez vlastníka) UUID hráče, který bude vlastníkem eb
* Příklad:

```
- SETEXECUTABLEBLOCK BLOCKS_001_STONE %block_x_int% %block_y_int% %block_z_int% %block_world% true
```

### SILK\_SPAWNER

* Info: Sebere spawner, kterého se událost týká
* Bez nastavení příkazu
* Příklad:

```
- SILK_SPAWNER
```

:::info
Příkaz SILK\_SPAWNER je kompatibilní pouze s těmito pluginy:

* RoseStacker
* WildStacker

A samozřejmě s vanilla spawnery.
:::

### SMELT

* Info: Vypálí cílový blok a vyhodí vypálený předmět, například iron\_ore -> iron\_ingot, podporuje fortune, pokud nelze vypálit, nestane se nic. Kořist bloku se nezmění.
* Nastavení příkazu
  * `[generateEvent]`: (Volitelné) (výchozí = true) Zda se vygeneruje událost rozbití bloku, nebo ne
* Příklad:

```
- SMELT 
- SMELT false
```

### STRIKELIGHTNING

* Info: Udeří bleskem bez poškození na blok, který příkaz spouští
* Bez nastavení příkazu
* Příklad:

```
- STRIKELIGHTNING
```

### VEIN\_BREAKER

* Info: Rozbije bloky v žíle jedním rozbitím bloku
* Nastavení příkazu
  * `{maxVeinSize}`: (výchozí = 10) Maximální počet bloků, které příkaz může rozbít
  * `[createBBEvent]`: (Volitelné) (výchozí = true) Zda se vygeneruje událost rozbití bloku, nebo ne
  * `[smelt]`: (Volitelné) (výchozí = false) Používá logiku příkazu SMELT. Pokud lze blok vypálit, vyhodí místo něj vypálenou verzi. Jinak správně vyhodí rozbitý blok.
  * `[runActivatorOnBlocks]`: (Volitelné) (výchozí = false) Pouze ExecutableItems. Pokud je true, bloky žíly také spustí aktivátor, který příkaz spustil, viz [runActivatorOnBlocks](#runactivatoronblocks). Nech `createBBEvent` na true.
* Příklad:

```
- VEIN_BREAKER 20
- VEIN_BREAKER maxVeinSize:10 createBBEvent:true smelt:false runActivatorOnBlocks:false
- VEIN_BREAKER maxVeinSize:16 runActivatorOnBlocks:true
```

:::info
`triggerEvent` není nastavení příkazu VEIN\_BREAKER. Stará šablona editoru ve hře zapisovala `VEIN_BREAKER maxVeinSize:10 triggerEvent:true`: část `triggerEvent:true` nemá žádný účinek, můžeš ji odstranit. Chceš-li určit, zda příkaz generuje události rozbití bloku, použij `createBBEvent`.
:::

#### runActivatorOnBlocks

`runActivatorOnBlocks` je nastavení příkazů VEIN\_BREAKER, [MINEINCUBE](#mineincube) a [FARMINCUBE](#farmincube). Čte ho pouze ExecutableItems.

* Bez něj (výchozí `false`) bloky rozbité příkazem nespouštějí aktivátor, který příkaz obsahuje: právě to zabraňuje smyčce rozbíjení bloků. Ostatní aktivátory tvých předmětů (ty bez příkazu rozbití) se pro tyto bloky stále spouštějí.
* S `runActivatorOnBlocks:true` každý blok rozbitý příkazem také spustí aktivátor, který ho spustil, jako by ho rozbil hráč: uplatní se jeho podmínky, `desactiveDrops` (žádné vanilla dropy), jeho další příkazy (například `DROPITEM`), jeho `usageModification` a úpravy jeho proměnných pro každý blok. Platí i `cancelEvent: true`: tyto bloky pak nejsou rozbity.
* Příkaz rozbití se pro tyto bloky nespouští znovu, takže nevznikne smyčka.
* Cooldowny, použití za den a požadované funkce (`requiredItems`, `requiredExecutableItems`, `requiredMoney`...) se pro tyto bloky nekontrolují: kontrolují se a odečítají jednou, pro blok, který aktivátor spustil. Jinak by cooldown zastavil žílu po prvním bloku.
* Aktivátor tyto bloky přijímá prostřednictvím jejich událostí rozbití bloku: nech `createBBEvent` (VEIN\_BREAKER) nebo `{createEvent}` (MINEINCUBE) na `true`, což je jejich výchozí hodnota. FARMINCUBE generuje události sám pomocí `runActivatorOnBlocks:true`, pokud jeho argument `{event}` není `false`.
* Tyto události jsou rozbití bloků, takže to funguje, jen když je příkaz v aktivátoru PLAYER\_BLOCK\_BREAK.

Příklad: každý blok žíly vyhodí 1 diamant místo svých vanilla dropů a stojí 1 použití.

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
