---
layout:
  width: default
  title:
    visible: true
  description:
    visible: true
  tableOfContents:
    visible: true
  outline:
    visible: true
  pagination:
    visible: true
  metadata:
    visible: true
description: >-
  Kompletní seznam aktivátorů v ExecutableItems s popisem, funkcemi specifickými
  pro každý aktivátor a příklady použití pro tvoje vlastní předměty.
source_hash: 7a0c050ed0ea5e9b
translated_at: '2026-12-08T14:34:47.220Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
import CustomTag from '@site/src/components/CustomTag';

# Seznam aktivátorů

## Aktivátory ExecutableItems

Tady najdeš seznam dostupných aktivátorů s jejich popisem a několika příklady. Aktivátory ti umožňují spouštět vlastní akce, mohou mít podmínky, spouštět příkazy, mít cooldown atd.

:::warning
Aktivátor, jehož `option:` není v tomto seznamu (překlep, aktivátor jiného pluginu…), je **vypnutý**: nikdy se nespustí a konzole při načtení předmětu zobrazí chybu s názvy nejbližších možností.
:::

Premium aktivátory jsou označeny tagem: <CustomTag type="premium" />

Funkce aktivátorů jsou funkce, které jsou exkluzivní pro daný aktivátor.

### PLAYER\_ALL\_CLICK

* Info: Aktivátor, který se spustí, když hráč klikne předmětem levým nebo pravým tlačítkem.
  * Kliknutí nelze rozlišit, k tomu použij jiné aktivátory, například PLAYER\_RIGHT\_CLICK nebo PLAYER\_LEFT\_CLICK.
* activatorFeatures: Normálně sdílejí všechny aktivátory stejné funkce, ale některé jsou exkluzivní pro určité aktivátory. Pokud tomu tak je, budou tyto funkce uvedeny zde.
  * [TypeTarget](/executableitems/configurations/activator-configuration/activators-features#s_a_l-typetarget)
  * Pokud je typeTarget: ONLY\_BLOCK, budou dostupné tyto funkce.
    * [Block commands
      ](/executableitems/configurations/activator-configuration/activators-features#p_b-blockcommands/executableitems/configurations/activator-configuration/activators-features#p_b-detailedblocks)
    * [DetailedBlocks](/executableitems/configurations/activator-configuration/activators-features#p_b-blockcommands/executableitems/configurations/activator-configuration/activators-features#p_b-detailedblocks)
* Příklady:
  * Warping Stone: Okamžitě teleportuje hráče o 5 bloků ve směru, kterým se dívá. Cooldown: 10 sekund.
  * Healing Totem: Po kliknutí vyléčí hráče o 4 srdce a udělí mu Regeneration I na 5 sekund.
  * Thunder Rod: Udeří bleskem do nejbližšího nepřítele do vzdálenosti 10 bloků.
  * Gravity Boots: Vymrští hráče 3 bloky do vzduchu a na 5 sekund zruší poškození pádem.
  * Explosive Rune: Vytvoří malý výbuch na pozici hráče, který odhodí nedaleké moby, ale nepoškodí terén.

### PLAYER\_BED\_ENTER <CustomTag type="premium" />

* Info: Aktivátor, který se spustí, když hráč klikne pravým tlačítkem na postel a vleze do ní. Pokud hráč do postele nevleze, aktivátor se nespustí. Nespustí se, když hráč spí, ale pouze při akci vstupu do postele.
* Příklady:
  * Void Sleep: Po vstupu do postele je hráč teleportován do vlastnoručně vytvořené snové dimenze, kterou může prozkoumávat.
  * Lunar Shield: Při spaní v posteli udělí Absorption IV na 5 minut a poskytne dočasné bonusové zdraví.
  * Nightmare Curse: Když hráč vstoupí do postele, nad ní se objeví nepřátelský phantom a hráč musí bojovat, než bude moci klidně spát.
  * Dreamwalker’s Blessing: Při vstupu do postele hráč získá Regeneration II, dokud se nevzbudí (akce probuzení by byla aktivátor PLAYER\_BED\_LEAVE).

### PLAYER\_BED\_LEAVE <CustomTag type="premium" />

* Info: Aktivátor, který se spustí, když hráč opustí postel. Pozor! Tento aktivátor se spustí, když hráč spí a nastane den, takže postel opustí, ale spustí se i tehdy, když hráč opustí postel uprostřed spánku. Jde pouze o akci opuštění postele.
  * Pokud chceš aktivátor spustit jen tehdy, když hráč opravdu prospal noc, můžeš použít tento aktivátor + worldCondition -> ifWorldTime a zkontrolovat, zda je skutečně den.
* Příklady:
  * Morning Boost: Po opuštění postele hráč získá Speed II a Haste II na 60 sekund, aby začal den plný energie.
  * Phantom's Warning: Pokud hráč opustí postel dřív, než se plně vyspí, poblíž se jako následek objeví phantom.
  * Dream Collector: Po probuzení hráč dostane náhodnou očarovanou knihu jako „vzpomínku ze snu“.
  * Energy Surge: Při opuštění postele se hráči plně obnoví lišta hladu, jako by měl dobře odpočatou noc.

### PLAYER\_BEFORE\_DEATH

* Info: Aktivátor, který se spustí, když hráč umírá. Rozdíl mezi tímto aktivátorem a aktivátorem PLAYER\_DEATH je v tom, že se tento spustí jako první, takže umožňuje hráče zachránit dřív, než zemře.
  * Pro lepší pochopení: vanilla totemy nesmrtelnosti se spouštějí právě tímto aktivátorem, aby uplatnily své efekty.
* Příklady:
  * Soulbound Amulet: Když má hráč zemřít, je místo toho teleportován na svůj spawn point s 2 srdci a dočasnou Regeneration II.
  * Last Stand Shield: Těsně před smrtí hráč získá Resistance III a Absorption na 5 sekund, což mu dá šanci bojovat dál.
  * Phoenix Blessing: Když je smrt nevyhnutelná, hráč vybuchne v plamenech, způsobí nepřátelům poškození ohněm a oživne s polovinou zdraví.
  * Undead Pact: Pokud by hráč zemřel, je místo toho oživen se 3 srdci, ale 10 sekund nemůže používat zbraně.

### PLAYER\_BLOCK\_BREAK <CustomTag type="premium" />

* Info: Aktivátor, který se spustí, když hráč rozbije blok.
* activatorFeatures: Normálně sdílejí všechny aktivátory stejné funkce, ale některé jsou exkluzivní pro určité aktivátory. Pokud tomu tak je, budou tyto funkce uvedeny zde.
  * [Block commands](/executableitems/configurations/activator-configuration/activators-features#p_b-blockcommands)
  * [DetailedBlocks](/executableitems/configurations/activator-configuration/activators-features#p_b-detailedblocks)
* Příklady:
  * Ore Booster Pickaxe: Při rozbití rudy je 20% šance, že se drop zdvojnásobí.
  * Nature’s Wrath Axe: Rozbití kmene má 10% šanci přivolat nepřátelského stromového ducha (vlastní mob).
  * Cursed Excavation: Při rozbití kamene je 5% šance, že se objeví rybenky nebo se na 5 sekund aplikuje Mining Fatigue.
  * Explosive Demolition Hammer: Při rozbití bloku se rozbijí i okolní bloky, takže můžeš těžit v oblasti 3x3.

### PLAYER\_BLOCK\_HIT\_OF\_ENTITY <CustomTag type="premium" />

* Info: Aktivátor, který se spustí, když hráč štítem zablokuje úder od entity.
* activatorFeatures: Normálně sdílejí všechny aktivátory stejné funkce, ale některé jsou exkluzivní pro určité aktivátory. Pokud tomu tak je, budou tyto funkce uvedeny zde.
  * [DetailedEntities](/executableitems/configurations/activator-configuration/activators-features#p_e-detailedentities)
  * [Entity commands](/executableitems/configurations/activator-configuration/activators-features#p_e-entitycommands)
  * [DetailedDamageCauses](/executableitems/configurations/activator-configuration/activators-features#s_a_l-detaileddamagecauses)
* Příklady:
  * Thorned Shield: Při zablokování útoku útočník utrpí poškození ve výši 3 srdcí.
  * Shockwave Defense: Úspěšné zablokování útoku odhodí všechny nepřátele v okruhu 5 bloků.
  * Energy Absorption: Při zablokování útoku hráč regeneruje 1 srdce a na 3 sekundy získá Resistance I.
  * Frozen Guard: Pokud je útok zablokován, útočník je na 2 sekundy zmrazen na místě (Slowness IV).
  * Blazing Counter: Zablokování útoku zapálí útočníka na 4 sekundy.

### PLAYER\_BLOCK\_HIT\_OF\_PLAYER <CustomTag type="premium" />

* Info: Aktivátor, který se spustí, když hráč štítem zablokuje úder od jiného hráče.
* activatorFeatures: Normálně sdílejí všechny aktivátory stejné funkce, ale některé jsou exkluzivní pro určité aktivátory. Pokud tomu tak je, budou tyto funkce uvedeny zde.
  * [Target commands](/executableitems/configurations/activator-configuration/activators-features#p_t-targetcommands)
  * [DetailedDamageCauses](/executableitems/configurations/activator-configuration/activators-features#s_a_l-detaileddamagecauses)
* Příklady:
  * Retribution Shield: Při zablokování útoku od hráče je útočník okamžitě odzbrojen a jeho zbraň spadne na zem.
  * Vampiric Guard: Při úspěšném zablokování útoku hráč vstřebá část zdraví útočníka (vyléčí 2 srdce).
  * Dimensional Rift: Pokud je útok hráče zablokován, je 20% šance, že bude teleportován o 10 bloků v náhodném směru.
  * Adrenaline Block: Při zablokování útoku hráč okamžitě získá Speed II a Strength I na 5 sekund, což mu umožní rychlý protiútok.

### PLAYER\_BLOCK\_PLACE <CustomTag type="premium" />

* Info: Aktivátor, který se spustí, když hráč položí blok.
* activatorFeatures: Normálně sdílejí všechny aktivátory stejné funkce, ale některé jsou exkluzivní pro určité aktivátory. Pokud tomu tak je, budou tyto funkce uvedeny zde.
  * [Block commands](/executableitems/configurations/activator-configuration/activators-features#p_b-blockcommands)
  * [DetailedBlocks](/executableitems/configurations/activator-configuration/activators-features#p_b-detailedblocks)
* Příklady:
  * Living Roots: Při položení sazenice je 10% šance, že okamžitě vyroste ve strom.
  * Runic Inscription: Položení kamenného bloku má 5% šanci proměnit ho v Runed Stone, který vydává částice a nedalekým hráčům poskytne Haste I na 10 sekund.
  * Při položení TNT je malá šance (5%), že se okamžitě zapálí a způsobí nečekaný výbuch.

### PLAYER\_BREAK\_SHIELD\_OF\_PLAYER <CustomTag type="premium" />

* Info: Aktivátor, který se spustí, když hráč rozbije štít jiného hráče (obvykle nazývaného target).
* activatorFeatures: Normálně sdílejí všechny aktivátory stejné funkce, ale některé jsou exkluzivní pro určité aktivátory. Pokud tomu tak je, budou tyto funkce uvedeny zde.
  * [Target commands](/executableitems/configurations/activator-configuration/activators-features#p_t-targetcommands)
* Příklady:
  * Shatter Strike: Při rozbití štítu hráče získá útočník na 5 sekund Strength I, což zesílí jeho další útok.
  * Po zničení štítu dojde na pozici cíle k malému výbuchu, který ho odhodí o 5 bloků.
  * Když se štít roztříští, cíl získá **Wither I** na **5 sekund**, což pomalu vyčerpává jeho zdraví.
  * Dimensional Fracture: Při rozbití štítu hráče je cíl na okamžik teleportován o 5 bloků nahoru, zmate ho to a pak spadne zpět dolů.

### PLAYER\_BRUSH\_BLOCK <CustomTag type="premium" />

* Info: Aktivátor, který se spustí, když hráč oklepává blok štětcem.
* activatorFeatures: Normálně sdílejí všechny aktivátory stejné funkce, ale některé jsou exkluzivní pro určité aktivátory. Pokud tomu tak je, budou tyto funkce uvedeny zde.
  * [Block commands](/executableitems/configurations/activator-configuration/activators-features#p_b-blockcommands)
  * [DetailedBlocks](/executableitems/configurations/activator-configuration/activators-features#p_b-detailedblocks)
* Příklady:
  * Cursed Dust: Pokud hráč oklepává podezřelý blok, je 10% šance, že bude dočasně oslepen, když kolem něj vybuchne oblak prokletého prachu.
  * Buried Riches: Oklepávání bloku má malou šanci odměnit hráče zlatým nuggetem nebo smaragdem, jako by objevil ztracený poklad.
  * Temporal Echoes: Při oklepávání bloku s artefaktem hráč uslyší slabé šepoty z minulosti, které naznačují tajemství příběhu ukrytá poblíž.

### PLAYER\_BUCKET\_ENTITY

* Info: Aktivátor, který se spustí, když hráč pomocí kbelíku zachytí entitu.
  * Příkladem je uložení ryby do kbelíku s vodou.
  * Pokud chceš něco spustit při „pokusu“ zachytit entitu, kterou nelze do kbelíku zachytit, tento aktivátor se nespustí, použij PLAYER\_CLICK\_ON\_ENTITY.
* activatorFeatures: Normálně sdílejí všechny aktivátory stejné funkce, ale některé jsou exkluzivní pro určité aktivátory. Pokud tomu tak je, budou tyto funkce uvedeny zde.
  * [Entity commands](/executableitems/configurations/activator-configuration/activators-features#p_e-entitycommands/executableitems/configurations/activator-configuration/activators-features#p_e-detailedentities)
  * [DetailedEntities](/executableitems/configurations/activator-configuration/activators-features#p_e-entitycommands/executableitems/configurations/activator-configuration/activators-features#p_e-detailedentities)
* Příklady:
  * Instant Fillet: Místo zachycení ryby do kbelíku hráč okamžitě dostane do inventáře syrovou rybu, jako by ji na místě mistrně vyfiletoval.
  * Essence Extraction: Při použití kbelíku na axolotla ho hráč nezachytí, ale dostane lektvar „Axolotl Mucus“, který udělí Regeneration I na 10 sekund.

### PLAYER\_CHANGE\_WORLD

* Info: Aktivátor, který se spustí, když hráč přejde do jiného světa.
* activatorFeatures: Normálně sdílejí všechny aktivátory stejné funkce, ale některé jsou exkluzivní pro určité aktivátory. Pokud tomu tak je, budou tyto funkce uvedeny zde.
* Příklady:
  * Dimensional Adaptation: Když hráč vstoupí do nového světa, získá náhodný dočasný bonus (Speed, Strength nebo Night Vision na 30 sekund), jak se jeho tělo přizpůsobuje novému prostředí.
  * Weight of Realms: Pokud hráč vstoupí do Netheru nebo Endu, dočasně získá Slowness II na 10 sekund, což simuluje náhlou změnu gravitace.
  * Forgotten Memories: Při přepnutí světů je malá šance (5%), že hráč ztratí náhodný předmět z inventáře, jako by se „vzpomínka“ zapomněla.
  * Realmwalker’s Favor: Vstup do nového světa udělí záhadnou lootovou položku tematicky laděnou k dané dimenzi (např. Nether dá náhodný zlatý ingot, End dá Ender Pearl atd.), jako by to byl dar od neznámé síly.

### PLAYER\_CLICK\_ON\_ENTITY <CustomTag type="premium" />

* Info: Aktivátor, který se spustí, když hráč klikne na entitu nebo na Citizen NPC.
* activatorFeatures: Normálně sdílejí všechny aktivátory stejné funkce, ale některé jsou exkluzivní pro určité aktivátory. Pokud tomu tak je, budou tyto funkce uvedeny zde.
  * [DetailedClick](/executableitems/configurations/activator-configuration/activators-features#s_a_l-detailedclick)
  * [Entity commands](/executableitems/configurations/activator-configuration/activators-features#p_e-entitycommands/executableitems/configurations/activator-configuration/activators-features#p_e-detailedentities)
  * [DetailedEntities](/executableitems/configurations/activator-configuration/activators-features#p_e-entitycommands/executableitems/configurations/activator-configuration/activators-features#p_e-detailedentities)
* Příklady:
  * Beast Tamer’s Bond: Kliknutí na vlka, kočku nebo koně se speciálním předmětem v ruce (např. Golden Apple) mu udělí dočasné Speed II a Regeneration na 60 sekund.
  * Hidden Pocket: Kliknutí na Zombie Piglina se zlatými ingoty má 5% šanci okamžitě dát náhodný netherový loot, takže není nutné obchodovat.
  * Gourmet’s Choice: Kliknutí na krávu, prase nebo kuře s nožem (vlastní předmět) v ruce okamžitě poskytne kvalitnější drop masa (např. Cooked Steak místo Raw Beef).
  * Battle Focus: Kliknutí na Iron Golema se štítem v ruce mu na 30 sekund dá Resistance II a odolnost proti odhození, takže vydrží víc poškození.
  * Final Tribute: Kliknutí na skeleton nebo Wither Skeleton s bloky kostí v ruce dá hráči krátký bonus Speed II, jako by absorboval energii prastarého válečníka.

### PLAYER\_CLICK\_ON\_PLAYER

* Info: Aktivátor, který se spustí, když hráč klikne na jiného hráče (obvykle nazývaného target).
* activatorFeatures: Normálně sdílejí všechny aktivátory stejné funkce, ale některé jsou exkluzivní pro určité aktivátory. Pokud tomu tak je, budou tyto funkce uvedeny zde.
  * [DetailedClick](/executableitems/configurations/activator-configuration/activators-features#s_a_l-detailedclick)
  * [Target commands](/executableitems/configurations/activator-configuration/activators-features#p_t-targetcommands)
* Příklady:
  * Shared Fortune: Kliknutí na hráče s Emerald Blockem v ruce rozdělí tvoje levely XP napůl a druhý hráč okamžitě dostane ztracené XP.
  * Kliknutí na spoluhráče s Potion of Healing v ruce na něj okamžitě přenese polovinu tvého zdraví, takže jde o strategickou záchranu na poslední chvíli.
  * Tactical Mark: Kliknutí na jiného hráče při plížení na něj na 10 sekund umístí zářící efekt, takže je v PvP boji viditelný pro spoluhráče.
  * Oath of Protection: Kliknutí na hráče se štítem v ruce mu na 30 sekund udělí Resistance I, což funguje jako dočasný ochranný efekt.

### PLAYER\_CONNECTION <CustomTag type="premium" />

* Info: Aktivátor, který se spustí, když se hráč přihlásí na server.
* Příklady:
  * Realm’s Welcome: Při přihlášení hráč získá dočasný bonus Speed I a Haste I na 30 sekund, což simuluje příval energie při vstupu do světa.
  * Echo of the Past: První zpráva, kterou hráč v chatu uvidí, je přizpůsobená zpráva „vzpomínky“.
  * Daily Fortune: Po přihlášení hráč získá náhodný drobný bonus nebo postih na 10 minut (např. Luck I, Speed I nebo Slowness I), takže každá hra je trochu jiná.
  * Dimensional Echo: Pokud se hráč přihlásí z jiného světa (Nether nebo End), na okamžik zažije vířivý efekt částic a na několik sekund uslyší zkreslené okolní zvuky, než se plně stabilizuje.

### PLAYER\_CONSUME

* Info: Aktivátor, který se spustí, když hráč úspěšně sní / spotřebuje předmět.\
  Pozor, funguje pouze pro předměty z Minecraftu, které jsou jedlé, nebo pro ty, které se na jedlé předměty změní pomocí [Consumable Features](/executableitems/configurations/item-configuration/item-features#consumablefeatures).

### PLAYER\_CONSUME\_THE\_EI

* Info: Aktivátor, který se spustí, když hráč úspěšně sní / spotřebuje samotný ExecutableItem.\
  Pozor, funguje pouze pro Executable Items, které jsou jedlé, nebo pro ty, které se na jedlé předměty změní pomocí [Consumable Features](/executableitems/configurations/item-configuration/item-features#consumablefeatures).

### PLAYER\_CUSTOM\_LAUNCH

* Info: Aktivátor, který se spustí, když hráč vystřelí projektil pomocí příkazu SCore, například:
  * [LAUNCH](/tools-for-all-plugins-score/custom-commands/player-and-target-commands#launch)
  * [LOCATED\_LAUNCH](/tools-for-all-plugins-score/custom-commands/player-and-target-commands#located_launch)
  * [LAUNCH\_ENTITY](/tools-for-all-plugins-score/custom-commands/mixed-commands-player-and-entity#launchentity)
* activatorFeatures: Normálně sdílejí všechny aktivátory stejné funkce, ale některé jsou exkluzivní pro určité aktivátory. Pokud tomu tak je, budou tyto funkce uvedeny zde.
  * [entityCommands](/executableitems/configurations/activator-configuration/activators-features#p_e-entitycommands) (V tomto aktivátoru je entitou projektil)
  * [Projectile placeholders](/tools-for-all-plugins-score/placeholders#projectile-placeholders)
  * [detailedEntities](/executableitems/configurations/activator-configuration/activators-features#p_e-detailedentities) (Pro whitelist/blacklist některých projektilů)

### PLAYER\_DEATH

* Info: Aktivátor, který se spustí, když hráč zemře.
* activatorFeatures: Normálně sdílejí všechny aktivátory stejné funkce, ale některé jsou exkluzivní pro určité aktivátory. Pokud tomu tak je, budou tyto funkce uvedeny zde.
  * [DetailedDamageCauses](/executableitems/configurations/activator-configuration/activators-features#s_a_l-detaileddamagecauses)

### PLAYER\_DESELECT\_THE\_EI <CustomTag type="premium" />

* Info: Aktivátor, který se spustí, když hráč přestane držet ExecutableItem.
  * Stane se to, když je ExecutableItem v hlavní ruce a poté změníš předmět, který držíš, takže ho „odznačíš“.

### PLAYER\_DISABLE\_FLY

* Info: Aktivátor, který se spustí, když hráč přestane létat.
  * Létání znamená doslova let, nejde o plachtění ani o pobyt ve vzduchu kvůli pádu.

### PLAYER\_DISABLE\_GLIDE

* Info: Aktivátor, který se spustí, když hráč přestane plachtit.

### PLAYER\_DISABLE\_SNEAK <CustomTag type="premium" />

* Info: Aktivátor, který se spustí, když se hráč přestane plížit.

### PLAYER\_DISABLE\_SPRINT <CustomTag type="premium" />

* Info: Aktivátor, který se spustí, když hráč přestane sprintovat.

### PLAYER\_DISABLE\_SWIM

* Info: Aktivátor, který se spustí, když hráč přestane plavat (plavání z verze 1.13)
* 
### PLAYER\_DISCONNECT

* Info: Aktivátor, který se spustí, když se hráč odhlásí ze serveru.

### PLAYER\_DISMOUNT

* Info: Aktivátor, který se spustí, když hráč sesedne / vystoupí z entity, na které jel.
* activatorFeatures: Normálně sdílejí všechny aktivátory stejné funkce, ale některé jsou exkluzivní pro určité aktivátory. Pokud tomu tak je, budou tyto funkce uvedeny zde.
  * [Entity commands](/executableitems/configurations/activator-configuration/activators-features#p_e-entitycommands/executableitems/configurations/activator-configuration/activators-features#p_e-detailedentities)
  * [DetailedEntities](/executableitems/configurations/activator-configuration/activators-features#p_e-entitycommands/executableitems/configurations/activator-configuration/activators-features#p_e-detailedentities)

### PLAYER\_DROP\_ITEM

* Info: Aktivátor, který se spustí, když hráč zahodí předmět.

### PLAYER\_DROP\_THE\_EI <CustomTag type="premium" />

* Info: Aktivátor, který se spustí, když hráč zahodí ExecutableItem.
* activatorFeatures: Normálně sdílejí všechny aktivátory stejné funkce, ale některé jsou exkluzivní pro určité aktivátory. Pokud tomu tak je, budou tyto funkce uvedeny zde.
  * [Entity commands](/executableitems/configurations/activator-configuration/activators-features#p_e-entitycommands/executableitems/configurations/activator-configuration/activators-features#p_e-detailedentities)
  * [DetailedEntities](/executableitems/configurations/activator-configuration/activators-features#p_e-entitycommands/executableitems/configurations/activator-configuration/activators-features#p_e-detailedentities)

### PLAYER\_EDIT\_BOOK <CustomTag type="premium" />

* Info: Aktivátor, který se spustí, když hráč provede změny v knize s brkem a klikne na hotovo nebo knihu podepíše.

### PLAYER\_EI\_BREAK <CustomTag type="premium" />

* Info: Aktivátor, který se spustí, když hráč zničí ExecutableItem kvůli vanilla ztrátě odolnosti.

### PLAYER\_EMPTY\_BUCKET

* Info: Aktivátor, který se spustí, když hráč vyprázdní kbelík typu ExecutableItem. Spustí se také například tehdy, když naplníš blok vodou (waterlog) nebo naplníš kotlík danou kapalinou.
* activatorFeatures: Normálně sdílejí všechny aktivátory stejné funkce, ale některé jsou exkluzivní pro určité aktivátory. Pokud tomu tak je, budou tyto funkce uvedeny zde.
  * [Block commands](/executableitems/configurations/activator-configuration/activators-features#p_b-blockcommands)
  * [DetailedBlocks](/executableitems/configurations/activator-configuration/activators-features#p_b-detailedblocks)
* Když se tento aktivátor spustí, cílovým blokem je pozice, kam se má voda umístit. S touto informací můžeš pomocí SETBLOCK nahradit vodu něčím jiným, pokud chceš.

### PLAYER\_ENABLE\_FLY <CustomTag type="premium" />

* Info: Aktivátor, který se spustí, když hráč **začne** létat. Tento aktivátor se spustí akcí „dvojitého stisknutí mezerníku, pokud máš oprávnění létat“.
  * To znamená, že se nespustí, pokud už letíš, spustí se akcí změny stavu létání pomocí „dvojitého stisknutí mezerníku“.
* Příklady:
  * Lightning Takeoff: Když se aktivuje let, na pozici hráče udeří malý blesk bez poškození pro dramatický efekt.
  * Aerial Boost: Při zahájení letu hráč získá dočasný efekt Speed III na 5 sekund, který simuluje mocný vzlet.
  * Gale Force Wings: Když hráč začne létat, silný vítr odhodí všechny entity kolem hráče.

### PLAYER\_ENABLE\_GLIDE

* Info: Aktivátor, který se spustí, když hráč začne plachtit.

### PLAYER\_ENABLE\_SNEAK <CustomTag type="premium" />

* Info: Aktivátor, který se spustí, když se hráč začne plížit.

### PLAYER\_ENABLE\_SPRINT <CustomTag type="premium" />

* Info: Aktivátor, který se spustí, když hráč začne sprintovat.

### PLAYER\_ENABLE\_SWIM

* Info: Aktivátor, který se spustí, když hráč začne plavat (plavání z verze 1.13)

### PLAYER\_ENTER\_IN\_THEIR\_LAND <CustomTag type="premium" />

* Info: Aktivátor, který se spustí, pokud vstoupíš do své land nebo do land, kde máš důvěru (trusted)
  * Podporované pluginy:
    * Lands

### PLAYER\_ENTER\_IN\_THEIR\_PLOT <CustomTag type="premium" />

* Info: Aktivátor, který se spustí, pokud vstoupíš na plot.
  * Podporované pluginy:
    * PlotSquared

### PLAYER\_EQUIP\_THE\_EI <CustomTag type="premium" />

* Info: Aktivátor, který se spustí, pokud si oblékneš / vložíš kus brnění do slotu pro brnění.
  * `detailedSlots` ji může omezit na jeden slot brnění: 36 boty, 37 kalhoty, 38 náprsník, 39 helma (slot, do kterého se kus vkládá), navíc -1 pro ruku, ze které pochází.
  * <CustomTag type="version" version="1.21.3" /> Předmět s [equippable features](/executableitems/configurations/item-configuration/item-features#equippable-features-) se vloží do `slot` těchto funkcí, i když to není slot jeho materiálu: vyřezávaná dýně s možností nasazení na nohy se počítá jako kalhoty (37). Při kliknutí pravým tlačítkem se nasadí, jen pokud je jeho `swappable` true.
  * Pozor! Plugin CMI může způsobit, že tento aktivátor nebude fungovat, kvůli oprávnění cmi.inventoryhat nastavenému na true. Pokud chceš, aby tento aktivátor fungoval, nastav toto oprávnění na false.
  * Addony pro Fabric mohou tento aktivátor obejít.

### PLAYER\_EXPERIENCE\_CHANGE

* Info: Aktivátor, který se spustí, když se zkušenosti hráče změní přirozeně.
  * To znamená, že se tento aktivátor nespustí kvůli změnám zkušeností pomocí příkazů. Výjimkou jsou příkazy, které přivolají experience orb, protože ten by změnil zkušenosti „přirozeně“.

### PLAYER\_FERTILIZE\_BLOCK <CustomTag type="premium" />

* Info: Aktivátor, který se spustí, pokud hráč pohnojí blok pomocí bone meal.
* activatorFeatures: Normálně sdílejí všechny aktivátory stejné funkce, ale některé jsou exkluzivní pro určité aktivátory. Pokud tomu tak je, budou tyto funkce uvedeny zde.
  * [Block commands](/executableitems/configurations/activator-configuration/activators-features#p_b-blockcommands/executableitems/configurations/activator-configuration/activators-features#p_b-detailedblocks)
  * [DetailedBlocks](/executableitems/configurations/activator-configuration/activators-features#p_b-blockcommands/executableitems/configurations/activator-configuration/activators-features#p_b-detailedblocks)

### PLAYER\_FILL\_BUCKET

* Info: Aktivátor, který se spustí, když hráč naplní kbelík vodou nebo lávou.
  * Pozor! Když ExecutableItem naplní kbelík a ten se změní na „water\_bucket“ nebo „lava\_bucket“, už to není ExecutableItem, ale vanilla předmět a nelze to vrátit zpět.
* activatorFeatures: Normálně sdílejí všechny aktivátory stejné funkce, ale některé jsou exkluzivní pro určité aktivátory. Pokud tomu tak je, budou tyto funkce uvedeny zde.
  * [Block commands](/executableitems/configurations/activator-configuration/activators-features#p_b-blockcommands/executableitems/configurations/activator-configuration/activators-features#p_b-detailedblocks)
  * [DetailedBlocks](/executableitems/configurations/activator-configuration/activators-features#p_b-blockcommands/executableitems/configurations/activator-configuration/activators-features#p_b-detailedblocks)

### PLAYER\_FISH\_BLOCK <CustomTag type="premium" />

* Info: Aktivátor, který se spustí, když hráč klikne pravým tlačítkem na rybářský prut, zatímco splávek leží na bloku.
  * Nespustí se, pokud splávek není na bloku. Pokud chceš aktivátor spustit ve vzduchu, použij aktivátor [PLAYER_FISH_NOTHING](/executableitems/configurations/activator-configuration/list-of-the-activators-for-executableitems#player_fish_nothing)
* activatorFeatures: Normálně sdílejí všechny aktivátory stejné funkce, ale některé jsou exkluzivní pro určité aktivátory. Pokud tomu tak je, budou tyto funkce uvedeny zde.
  * [Block commands](/executableitems/configurations/activator-configuration/activators-features#p_b-blockcommands/executableitems/configurations/activator-configuration/activators-features#p_b-detailedblocks)
  * [DetailedBlocks](/executableitems/configurations/activator-configuration/activators-features#p_b-blockcommands/executableitems/configurations/activator-configuration/activators-features#p_b-detailedblocks)

### PLAYER\_FISH\_ENTITY <CustomTag type="premium" />

* Spustí se, když hráč klikne pravým tlačítkem na rybářský prut, zatímco splávek zachytí entitu nebo Citizens NPC.
* activatorFeatures: Normálně sdílejí všechny aktivátory stejné funkce, ale některé jsou exkluzivní pro určité aktivátory. Pokud tomu tak je, budou tyto funkce uvedeny zde.
  * [Entity commands](/executableitems/configurations/activator-configuration/activators-features#p_e-entitycommands/executableitems/configurations/activator-configuration/activators-features#p_e-detailedentities)
  * [DetailedEntities](/executableitems/configurations/activator-configuration/activators-features#p_e-entitycommands/executableitems/configurations/activator-configuration/activators-features#p_e-detailedentities)

### PLAYER\_FISH\_FISH <CustomTag type="premium" />

* Info: Aktivátor, který se spustí, když hráč klikne pravým tlačítkem na rybářský prut, zatímco splávek zachytí předmět ve vodě díky systému rybářského lootu.
* activatorFeatures: Normálně sdílejí všechny aktivátory stejné funkce, ale některé jsou exkluzivní pro určité aktivátory. Pokud tomu tak je, budou tyto funkce uvedeny zde.
  * [Disable Drops](/executableitems/configurations/activator-configuration/activators-features#s_a_l-desactivedrops)
  * [Entity commands](/executableitems/configurations/activator-configuration/activators-features#p_e-entitycommands/executableitems/configurations/activator-configuration/activators-features#p_e-detailedentities)
  * [DetailedEntities](/executableitems/configurations/activator-configuration/activators-features#p_e-entitycommands/executableitems/configurations/activator-configuration/activators-features#p_e-detailedentities)

:::tip
Entitou cílenou pomocí `entityCommands` je **ulovený předmět**. Použij příkaz entity [CHANGE\_INTO\_ITEM](/tools-for-all-plugins-score/custom-commands/entity-commands#change_into_item), abys z úlovku udělal vanilla předmět nebo ExecutableItem, viz průvodce [Vlastní rybářský loot](/executableitems/questions-or-guides/methods-or-template/custom-fishing-loot).
:::

### PLAYER\_FISH\_NOTHING <CustomTag type="premium" />

* Info: Aktivátor, který se spustí, když hráč nic neulovil, to znamená, že splávek nebyl ani na bloku, ani na entitě, ani na hráči.
* activatorFeatures: Normálně sdílejí všechny aktivátory stejné funkce, ale některé jsou exkluzivní pro určité aktivátory. Pokud tomu tak je, budou tyto funkce uvedeny zde.
  * [Entity commands](/executableitems/configurations/activator-configuration/activators-features#p_e-entitycommands/executableitems/configurations/activator-configuration/activators-features#p_e-detailedentities)
  * [DetailedEntities](/executableitems/configurations/activator-configuration/activators-features#p_e-entitycommands/executableitems/configurations/activator-configuration/activators-features#p_e-detailedentities)

### PLAYER\_FISH\_PLAYER <CustomTag type="premium" />

* Info: Aktivátor, který se spustí, když hráč klikne pravým tlačítkem na rybářský prut, zatímco splávek zachytí jiného hráče (obvykle nazývaného target).
* activatorFeatures: Normálně sdílejí všechny aktivátory stejné funkce, ale některé jsou exkluzivní pro určité aktivátory. Pokud tomu tak je, budou tyto funkce uvedeny zde.
  * [Target commands](/executableitems/configurations/activator-configuration/activators-features#p_t-targetcommands)

### PLAYER\_FISH\_XIAOMOMI\_FISH <CustomTag type="premium" />

* Info: Aktivátor, který se spustí, když hráč úspěšně něco uloví pomocí pluginu CustomFishing (dříve známého jako Xiaomomi Fish). Tento aktivátor vyžaduje, aby byl na tvém serveru nainstalován [plugin CustomFishing](https://modrinth.com/plugin/customfishing).
* activatorFeatures: Normálně sdílejí všechny aktivátory stejné funkce, ale některé jsou exkluzivní pro určité aktivátory. Pokud tomu tak je, budou tyto funkce uvedeny zde.
  * [Entity commands](/executableitems/configurations/activator-configuration/activators-features#p_e-entitycommands/executableitems/configurations/activator-configuration/activators-features#p_e-detailedentities)
  * [DetailedEntities](/executableitems/configurations/activator-configuration/activators-features#p_e-entitycommands/executableitems/configurations/activator-configuration/activators-features#p_e-detailedentities)
* Dostupné placeholdery:
  * `%result%` - Výsledek rybaření (např. SUCCESS, FAILURE atd.)
  * `%fish_hook%` - Název použitého háčku
  * `%loot%` - ID ulovené loot položky
* Příklady:
  * Custom Fishing Rewards: Při ulovení vzácné ryby pomocí CustomFishing hráč získá bonusové zkušenosti nebo speciální měnovou odměnu.
  * Lucky Catch: Při úspěšném rybaření s konkrétním prutem je šance získat dodatečné vlastní lootové předměty z pluginu CustomFishing.
  * Fishing Skill Progression: Sleduj úspěšné úlovky a zvyšuj úrovně rybářské dovednosti hráče podle vzácnosti ulovených ryb.

:::info
Tento aktivátor funguje, pouze pokud máš nainstalovaný plugin **CustomFishing**. Integruje se s FishingResultEvent z CustomFishing, aby poskytl rozšířené rybářské mechaniky.
:::

### PLAYER\_HARVEST\_BLOCK

* Info: Aktivátor, který se spustí, když hráč sklidí blok
* activatorFeatures: Normálně sdílejí všechny aktivátory stejné funkce, ale některé jsou exkluzivní pro určité aktivátory. Pokud tomu tak je, budou tyto funkce uvedeny zde.
  * [Block commands](/executableitems/configurations/activator-configuration/activators-features#p_b-blockcommands/executableitems/configurations/activator-configuration/activators-features#p_b-detailedblocks)
  * [DetailedBlocks](/executableitems/configurations/activator-configuration/activators-features#p_b-blockcommands/executableitems/configurations/activator-configuration/activators-features#p_b-detailedblocks)
* Příklady:
  * Při kliknutí pravým tlačítkem na keř sladkých bobulí kvůli sklizni je 10% šance, že keř „kousne zpátky“, způsobí poloviční srdce poškození, ale hráč získá na 5 sekund Strength I jako efekt „chuti krve“.
  * Bountiful Touch: Při sklizni plodin je 15% šance, že se okamžitě znovu zasadí v plně vyrostlém stavu, což umožňuje nepřetržité farmaření.
  * Mystic Bloom: Při sklizni květiny je 5% šance, že z ní vypadne náhodný očarovaný předmět prosycený energií přírody.

### PLAYER\_HIT\_ENTITY <CustomTag type="premium" />

* Info: Aktivátor, který se spustí, když hráč udeří entitu.
  * Tento aktivátor funguje, jen když jde o poškození, to znamená, že hráč entitu skutečně zasáhl. Pokud chceš, aby fungoval při kliknutí na entitu, použij [PLAYER_CLICK_ON_ENTITY](/executableitems/configurations/activator-configuration/list-of-the-activators-for-executableitems#player_click_on_entity)
* activatorFeatures: Normálně sdílejí všechny aktivátory stejné funkce, ale některé jsou exkluzivní pro určité aktivátory. Pokud tomu tak je, budou tyto funkce uvedeny zde.
  * [Entity commands](/executableitems/configurations/activator-configuration/activators-features#p_e-entitycommands/executableitems/configurations/activator-configuration/activators-features#p_e-detailedentities)
  * [DetailedEntities](/executableitems/configurations/activator-configuration/activators-features#p_e-entitycommands/executableitems/configurations/activator-configuration/activators-features#p_e-detailedentities)
  * [DetailedDamageCauses](/executableitems/configurations/activator-configuration/activators-features#s_a_l-detaileddamagecauses)

### PLAYER\_HIT\_PLAYER

* Info: Aktivátor, který se spustí, když hráč udeří jiného hráče (obvykle nazývaného target).
  * Tento aktivátor funguje, jen když jde o poškození, to znamená, že hráč druhého hráče skutečně zasáhl. Pokud chceš, aby fungoval při kliknutí na hráče, použij [PLAYER_CLICK_ON_PLAYER](/executableitems/configurations/activator-configuration/list-of-the-activators-for-executableitems#player_click_on_player)
* activatorFeatures: Normálně sdílejí všechny aktivátory stejné funkce, ale některé jsou exkluzivní pro určité aktivátory. Pokud tomu tak je, budou tyto funkce uvedeny zde.
  * [DetailedDamageCauses](/executableitems/configurations/activator-configuration/activators-features#s_a_l-detaileddamagecauses)
  * [Target commands](/executableitems/configurations/activator-configuration/activators-features#p_t-targetcommands)

### PLAYER\_INPUT <CustomTag type="premium" /> <CustomTag type="version" version="1.21.3" />

* Info: Aktivátor, který se spustí, když hráč stiskne klávesu. (dopředu, dozadu, doleva, doprava, skok, sprint, plížení)

### PLAYER\_ITEM\_BREAK <CustomTag type="premium" />

* Info: Aktivátor, který se spustí, když hráč zničí ExecutableItem tím, že ztratí veškerou jeho odolnost.

### PLAYER\_JUMP <CustomTag type="premium" />

* Info: Aktivátor, který se spustí, když hráč skočí.
  * <CustomTag type="version" version="1.21.2" /> může se spustit, i když se hráč pokusil skočit uprostřed vzduchu.

### PLAYER\_KICK

* Info: Aktivátor, který se spustí, když je hráč vyhozen (kick)

### PLAYER\_KILL\_ENTITY <CustomTag type="premium" />

* Info: Aktivátor, který se spustí, když hráč zabije entitu nebo Citizens NPC.
* activatorFeatures: Normálně sdílejí všechny aktivátory stejné funkce, ale některé jsou exkluzivní pro určité aktivátory. Pokud tomu tak je, budou tyto funkce uvedeny zde.
  * [Entity commands](/executableitems/configurations/activator-configuration/activators-features#p_e-entitycommands/executableitems/configurations/activator-configuration/activators-features#p_e-detailedentities)
  * [DetailedEntities](/executableitems/configurations/activator-configuration/activators-features#p_e-entitycommands/executableitems/configurations/activator-configuration/activators-features#p_e-detailedentities)
  * [Disable Drops](/executableitems/configurations/activator-configuration/activators-features#s_a_l-desactivedrops)

### PLAYER\_KILL\_PLAYER <CustomTag type="premium" />

* Info: Aktivátor, který se spustí, když hráč zabije jiného hráče (obvykle nazývaného target).
* activatorFeatures: Normálně sdílejí všechny aktivátory stejné funkce, ale některé jsou exkluzivní pro určité aktivátory. Pokud tomu tak je, budou tyto funkce uvedeny zde.
  * [Disable Drops](/executableitems/configurations/activator-configuration/activators-features#s_a_l-desactivedrops)
  * [Target commands](/executableitems/configurations/activator-configuration/activators-features#p_t-targetcommands)

### PLAYER\_LAUNCH\_PROJECTILE

* Info: Aktivátor, který se spustí, když hráč vystřelí projektil.
* activatorFeatures: Normálně sdílejí všechny aktivátory stejné funkce, ale některé jsou exkluzivní pro určité aktivátory. Pokud tomu tak je, budou tyto funkce uvedeny zde.
  * [Entity commands](/executableitems/configurations/activator-configuration/activators-features#p_e-entitycommands/executableitems/configurations/activator-configuration/activators-features#p_e-detailedentities)
  * [DetailedEntities](/executableitems/configurations/activator-configuration/activators-features#p_e-entitycommands/executableitems/configurations/activator-configuration/activators-features#p_e-detailedentities)

### PLAYER\_LEAVE\_THEIR\_LAND

* Info: Aktivátor, který se spustí, pokud opustíš svou land nebo land, kde máš důvěru (trusted)
  * Podporované pluginy:
    * Lands

### PLAYER\_LEAVE\_THEIR\_PLOT <CustomTag type="premium" />

* Info: Aktivátor, který se spustí, pokud opustíš plot.
  * Podporované pluginy:
    * PlotSquared

### PLAYER\_LEFT\_CLICK

* Info: Aktivátor, který se spustí, když hráč klikne na předmět levým tlačítkem.
* activatorFeatures: Normálně sdílejí všechny aktivátory stejné funkce, ale některé jsou exkluzivní pro určité aktivátory. Pokud tomu tak je, budou tyto funkce uvedeny zde.
  * [TypeTarget](/executableitems/configurations/activator-configuration/activators-features#s_a_l-typetarget)
  * Pokud je typeTarget: ONLY\_BLOCK, budou dostupné tyto funkce.
    * [blockCommands](/executableitems/configurations/activator-configuration/activators-features#p_b-blockcommands) : Pro psaní [block commands](../../../tools-for-all-plugins-score/custom-commands/block-commands.md)
    * [DetailedBlocks](/executableitems/configurations/activator-configuration/activators-features#p_b-blockcommands/executableitems/configurations/activator-configuration/activators-features#p_b-detailedblocks)

### PLAYER\_MEND\_THE\_EI

* Info: Aktivátor, který se spustí, když hráč opraví ExecutableItem pomocí kouzla mending.

### PLAYER\_OPEN\_INVENTORY

* Info: Aktivátor, který se spustí, když hráč otevře inventáře, ale **NE svůj vlastní inventář**.

:::info
V současnosti není možné zjistit, kdy hráč otevře **svůj vlastní** inventář, protože se to děje pouze na straně klienta.

Událost se spustí, jen když někdo hráče přinutí otevřít jeho inventář nebo když hráč otevře vlastní inventáře, inventáře bloků nebo obchodníků.
:::

### PLAYER\_PICKUP\_THE\_EI <CustomTag type="premium" />

* Info: Aktivátor, který se spustí, když hráč zvedne ExecutableItem.

### PLAYER\_PORTAL

* Info: Aktivátor, který se spustí, když hráč použije portál.

### PLAYER\_RECEIVE\_EFFECT <CustomTag type="premium" />

* Info: Aktivátor, který se spustí, když hráč získá efekt lektvaru.
* activatorFeatures: Normálně sdílejí všechny aktivátory stejné funkce, ale některé jsou exkluzivní pro určité aktivátory. Pokud tomu tak je, budou tyto funkce uvedeny zde.
  * [DetailedEffects](/executableitems/configurations/activator-configuration/activators-features#s_a_l-detailedeffects)

### PLAYER\_RECEIVE\_HIT\_BY\_ENTITY <CustomTag type="premium" />

* Info: Aktivátor, který se spustí, když je hráč udeřen entitou.
* activatorFeatures: Normálně sdílejí všechny aktivátory stejné funkce, ale některé jsou exkluzivní pro určité aktivátory. Pokud tomu tak je, budou tyto funkce uvedeny zde.
  * [Entity commands](/executableitems/configurations/activator-configuration/activators-features#p_e-entitycommands/executableitems/configurations/activator-configuration/activators-features#p_e-detailedentities)
  * [DetailedEntities](/executableitems/configurations/activator-configuration/activators-features#p_e-entitycommands/executableitems/configurations/activator-configuration/activators-features#p_e-detailedentities)
  * [DetailedDamageCauses](/executableitems/configurations/activator-configuration/activators-features#s_a_l-detaileddamagecauses)

### PLAYER\_RECEIVE\_HIT\_BY\_PLAYER <CustomTag type="premium" />

* Info: Aktivátor, který se spustí, když je hráč udeřen jiným hráčem (obvykle nazývaným target).
* activatorFeatures: Normálně sdílejí všechny aktivátory stejné funkce, ale některé jsou exkluzivní pro určité aktivátory. Pokud tomu tak je, budou tyto funkce uvedeny zde.
  * [DetailedDamageCauses](/executableitems/configurations/activator-configuration/activators-features#s_a_l-detaileddamagecauses)
  * [Target commands](/executableitems/configurations/activator-configuration/activators-features#p_t-targetcommands)

### PLAYER\_RECEIVE\_HIT\_GLOBAL <CustomTag type="premium" />

* Info: Aktivátor, který se spustí, když je hráč zasažen.
* activatorFeatures: Normálně sdílejí všechny aktivátory stejné funkce, ale některé jsou exkluzivní pro určité aktivátory. Pokud tomu tak je, budou tyto funkce uvedeny zde.
  * [DetailedDamageCauses](/executableitems/configurations/activator-configuration/activators-features#s_a_l-detaileddamagecauses)

### PLAYER\_REGAIN\_HEALTH

* Info: Aktivátor, který se spustí, když hráč přirozeně získá zpět zdraví.

### PLAYER\_RESPAWN <CustomTag type="premium" />

* Info: Aktivátor, který se spustí, když se hráč znovu objeví (respawn).
  * Jako vždy fungují všechny aktivátory ExecutableItem, když má hráč předmět v inventáři, takže pokud se hráč znovu objeví bez předmětu v inventáři, tento aktivátor se nespustí.

### PLAYER\_RIGHT\_CLICK

* Info: Aktivátor, který se spustí, když hráč klikne na předmět pravým tlačítkem.
  * Kvůli omezením Spigotu se tento aktivátor spustí, jen pokud máš v ruce nějaký předmět (jakýkoli).
* Vlastní funkce tohoto aktivátoru:
  * [typeTarget](/executableitems/configurations/activator-configuration/activators-features#s_a_l-typetarget) : Pro určení typu kliknutí (ONLY\_AIR, ONLY\_BLOCK, NO\_TYPE\_TARGET)
  * Pokud je typeTarget: ONLY\_BLOCK, budou dostupné tyto funkce:
    * [blockCommands](/executableitems/configurations/activator-configuration/activators-features#p_b-blockcommands) : Pro psaní [block commands](../../../tools-for-all-plugins-score/custom-commands/block-commands.md)
    * [detailedBlocks](/executableitems/configurations/activator-configuration/activators-features#p_b-detailedblocks) : Pro určení, které typy bloků jsou platné

### PLAYER\_RIPTIDE

* Info: Aktivátor, který se spustí, když hráč použije riptide.

### PLAYER\_SELECT\_THE\_EI <CustomTag type="premium" />

* Info: Aktivátor, který se spustí, když hráč vybere ExecutableItem na hotbaru, to znamená, že ho začne držet v hlavní ruce.

### PLAYER\_SHEAR\_ENTITY <CustomTag type="premium" />

* Info: Aktivátor, který se spustí, když hráč ostříhá entitu.
* activatorFeatures: Normálně sdílejí všechny aktivátory stejné funkce, ale některé jsou exkluzivní pro určité aktivátory. Pokud tomu tak je, budou tyto funkce uvedeny zde.
  * [Entity commands](/executableitems/configurations/activator-configuration/activators-features#p_e-entitycommands/executableitems/configurations/activator-configuration/activators-features#p_e-detailedentities)
  * [DetailedEntities](/executableitems/configurations/activator-configuration/activators-features#p_e-entitycommands/executableitems/configurations/activator-configuration/activators-features#p_e-detailedentities)

### PLAYER\_SHIELD\_BREAK\_BY\_PLAYER <CustomTag type="premium" />

* Info: Aktivátor, který se spustí, když je štít hráče rozbit jiným hráčem (obvykle nazývaným target).
* activatorFeatures: Normálně sdílejí všechny aktivátory stejné funkce, ale některé jsou exkluzivní pro určité aktivátory. Pokud tomu tak je, budou tyto funkce uvedeny zde.
  * [Target commands](/executableitems/configurations/activator-configuration/activators-features#p_t-targetcommands)

### PLAYER\_SPAWN\_CHANGE

* Info: Aktivátor, který se spustí, když se změní spawnpoint hráče.

### PLAYER\_SWAPHAND\_THE\_EI

* Info: Aktivátor, který se spustí, když hráč prohodí ExecutableItem mezi rukama (swaphand). To znamená zkratku pro přesun z hlavní ruky do druhé ruky a naopak.

### PLAYER\_TARGETED\_BY\_AN\_ENTITY <CustomTag type="premium" />

* Info: Aktivátor, který se spustí, když entita zacílí na hráče.
* activatorFeatures: Normálně sdílejí všechny aktivátory stejné funkce, ale některé jsou exkluzivní pro určité aktivátory. Pokud tomu tak je, budou tyto funkce uvedeny zde.
  * [Entity commands](/executableitems/configurations/activator-configuration/activators-features#p_e-entitycommands/executableitems/configurations/activator-configuration/activators-features#p_e-detailedentities)
  * [DetailedEntities](/executableitems/configurations/activator-configuration/activators-features#p_e-entitycommands/executableitems/configurations/activator-configuration/activators-features#p_e-detailedentities)

### PLAYER\_TRAMPLE\_CROP

* Info: Aktivátor, který se spustí, když hráč pošlape plodinu.
* activatorFeatures: Normálně sdílejí všechny aktivátory stejné funkce, ale některé jsou exkluzivní pro určité aktivátory. Pokud tomu tak je, budou tyto funkce uvedeny zde.
  * [Block commands
    ](/executableitems/configurations/activator-configuration/activators-features#p_b-blockcommands/executableitems/configurations/activator-configuration/activators-features#p_b-detailedblocks)
  * [DetailedBlocks](/executableitems/configurations/activator-configuration/activators-features#p_b-blockcommands/executableitems/configurations/activator-configuration/activators-features#p_b-detailedblocks)

### PLAYER\_UNEQUIP\_THE\_EI <CustomTag type="premium" />

* Info: Aktivátor, který se spustí, když hráč sundá ExecutableItem.
  * `detailedSlots` ji může omezit na jeden slot brnění: 36 boty, 37 kalhoty, 38 náprsník, 39 helma (slot, ze kterého se kus sundává).
  * Pozor! Plugin CMI může způsobit, že tento aktivátor nebude fungovat, kvůli oprávnění cmi.inventoryhat nastavenému na true. Pokud chceš, aby tento aktivátor fungoval, nastav toto oprávnění na false.
  * Addony pro Fabric mohou tento aktivátor obejít.

### PLAYER\_WALK <CustomTag type="premium" />

* Info: Aktivátor, který se spustí, když hráč jde.
  * Tento aktivátor se spouští v každém ticku, kdy hráč chodí, takže je velmi náročný na výkon, používej ho opatrně. Můžeš přidat funkci use cooldown, abys snížil jeho dopad.

### PLAYER\_WRITE\_COMMAND <CustomTag type="premium" />

* Info: Aktivátor, který se spustí, když hráč zadá / napíše příkaz.
* activatorFeatures: Normálně sdílejí všechny aktivátory stejné funkce, ale některé jsou exkluzivní pro určité aktivátory. Pokud tomu tak je, budou tyto funkce uvedeny zde.
  * [DetailedCommands](/executableitems/configurations/activator-configuration/activators-features#s_a_l-detailedcommands)

### PROJECTILE\_ENTER\_IN\_LIQUID <CustomTag type="premium" />

* Info: Aktivátor, který se spustí, když vystřelený projektil hráče vstoupí do vody.
* activatorFeatures: Normálně sdílejí všechny aktivátory stejné funkce, ale některé jsou exkluzivní pro určité aktivátory. Pokud tomu tak je, budou tyto funkce uvedeny zde.
  * [Block commands](/executableitems/configurations/activator-configuration/activators-features#p_b-blockcommands/executableitems/configurations/activator-configuration/activators-features#p_b-detailedblocks)
  * [DetailedBlocks](/executableitems/configurations/activator-configuration/activators-features#p_b-blockcommands/executableitems/configurations/activator-configuration/activators-features#p_b-detailedblocks)
  * [Must Be A Projectile Launch With The Same EI](/executableitems/configurations/activator-configuration/activators-features#s_a_l-mustbeaprojectilelaunchwiththesameei)

### PROJECTILE\_HIT\_BLOCK <CustomTag type="premium" />

* Info: Aktivátor, který se spustí, když projektil vystřelený hráčem zasáhne blok.
* activatorFeatures: Normálně sdílejí všechny aktivátory stejné funkce, ale některé jsou exkluzivní pro určité aktivátory. Pokud tomu tak je, budou tyto funkce uvedeny zde.
  * [Block commands](/executableitems/configurations/activator-configuration/activators-features#p_b-blockcommands/executableitems/configurations/activator-configuration/activators-features#p_b-detailedblocks)
  * [DetailedBlocks](/executableitems/configurations/activator-configuration/activators-features#p_b-blockcommands/executableitems/configurations/activator-configuration/activators-features#p_b-detailedblocks)
  * [Must Be A Projectile Launch With The Same EI](/executableitems/configurations/activator-configuration/activators-features#s_a_l-mustbeaprojectilelaunchwiththesameei)

### PROJECTILE\_HIT\_ENTITY <CustomTag type="premium" />

* Info: Aktivátor, který se spustí, když projektil vystřelený hráčem zasáhne entitu.\
  Pozor, nespustí se, když projektil zasáhne hráče (k tomu použij PROJECTILE\_HIT\_PLAYER).
* activatorFeatures: Normálně sdílejí všechny aktivátory stejné funkce, ale některé jsou exkluzivní pro určité aktivátory. Pokud tomu tak je, budou tyto funkce uvedeny zde.
  * [Entity commands](/executableitems/configurations/activator-configuration/activators-features#p_e-entitycommands/executableitems/configurations/activator-configuration/activators-features#p_e-detailedentities)
  * [DetailedEntities](/executableitems/configurations/activator-configuration/activators-features#p_e-entitycommands/executableitems/configurations/activator-configuration/activators-features#p_e-detailedentities)
  * [Must Be A Projectile Launch With The Same EI](/executableitems/configurations/activator-configuration/activators-features#s_a_l-mustbeaprojectilelaunchwiththesameei)

### PROJECTILE\_HIT\_PLAYER

* Info: Aktivátor, který se spustí, když projektil vystřelený hráčem zasáhne jiného hráče (obvykle nazývaného target).
* activatorFeatures: Normálně sdílejí všechny aktivátory stejné funkce, ale některé jsou exkluzivní pro určité aktivátory. Pokud tomu tak je, budou tyto funkce uvedeny zde.
  * [Target commands](/executableitems/configurations/activator-configuration/activators-features#p_t-targetcommands)
  * [Must Be A Projectile Launch With The Same EI](/executableitems/configurations/activator-configuration/activators-features#s_a_l-mustbeaprojectilelaunchwiththesameei)

### CUSTOM\_TRIGGER

* Info: Aktivátor, který lze spustit příkazem nebo ho lze naplánovat.
  * Tento aktivátor je společný pro všechny pluginy, proto je vysvětlen na stránce [Custom triggers](/tools-for-all-plugins-score/custom-triggers)

### EI\_CLICK\_ON\_ANOTHER\_INVENTORY\_ITEM 

* Info: Aktivátor, který se spustí, když je ExecutableItem v inventáři položen na jiný předmět.

### EI\_CLICKED\_BY\_ANOTHER\_INVENTORY\_ITEM

* Info: Aktivátor, který se spustí, když je v inventáři na ExecutableItem položen jiný předmět.

### EI\_ENTER\_IN\_THE\_PLAYER\_INVENTORY <CustomTag type="premium" />

* Info: Aktivátor, který se spustí, když ExecutableItem vstoupí do inventáře hráče.
  * Pokud používáš jiný plugin, který spravuje dávání předmětů, a ExecutableItem je předán, ale tento aktivátor se nespustí, obrať se na jejich podporu a požádej je, aby tuto metodu volali.
  * Počítají se i přesuny uvnitř inventáře: prohození do druhé ruky (klávesa F), prohození číselnou klávesou a na serverech Paper také pick block / pick item (prostřední tlačítko). Při těchto přesunech se EI\_LEAVE\_THE\_PLAYER\_INVENTORY vždy spustí před tímto aktivátorem.

### EI\_LEAVE\_THE\_PLAYER\_INVENTORY <CustomTag type="premium" />

* Info: Aktivátor, který se spustí, když předmět opustí inventář hráče.
  * K správné funkci tohoto aktivátoru je potřeba ProtocolLib.

### INVENTORY\_CLICK <CustomTag type="premium" />

* Info: Aktivátor, který se spustí, když hráč klikne na předmět ve svém inventáři.
* activatorFeatures: Normálně sdílejí všechny aktivátory stejné funkce, ale některé jsou exkluzivní pro určité aktivátory. Pokud tomu tak je, budou tyto funkce uvedeny zde.
  * [DetailedClick](/executableitems/configurations/activator-configuration/activators-features#s_a_l-detailedclick)

### LOOP <CustomTag type="premium" />

* Info: Aktivátor, který se opakovaně spouští, dokud je předmět v inventáři hráče. Je to v podstatě cyklus, který spouští příkazy každých \<delay> \<seconds/ticks> podle konfigurace tohoto aktivátoru.
* Když podmínka aktivátoru LOOP není splněna, výchozí chybová zpráva (`You can't activate this item > invalid condition`) se neodešle: hráč nic neaktivoval. Vlastní zpráva (`{theCondition}Msg`) se odešle i tak.
* Pro bonus, dokud je nasazeno několik kusů, použij místo LOOP [sets](/executableitems/configurations/sets-configuration).
* activatorFeatures: Normálně sdílejí všechny aktivátory stejné funkce, ale některé jsou exkluzivní pro určité aktivátory. Pokud tomu tak je, budou tyto funkce uvedeny zde.
  * [Delay](/executableitems/configurations/activator-configuration/activators-features#s_a_l-delay-and-delaytick)
