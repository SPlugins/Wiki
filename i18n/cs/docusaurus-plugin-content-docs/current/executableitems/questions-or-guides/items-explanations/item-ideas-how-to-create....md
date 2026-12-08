---
description: >-
  Nápady a rychlé návody, jak vytvořit běžné vlastní předměty pomocí aktivátorů,
  podmínek a příkazů v pluginu ExecutableItems.
source_hash: 267b9196d0e24db3
translated_at: '2026-12-08T14:38:05.299Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
# Nápady na předměty - Jak vytvořit...?

## Co je tato stránka?

* Tato stránka obecně vysvětluje časté nápady na předměty, na které se lidé ptají, jak je udělat. Takže pokud chceš něco vytvořit.. a nevíš jak, mrkni nejdřív sem. Možná tu najdeš svou otázku nebo podobný postup, který si podle toho, jak plugin funguje, dokážeš přizpůsobit ^^

:::info
Tato stránka ti říká, jak něco udělat, nebo ti dává nápad. Pokud nevíš, jak funguje nějaká podmínka, příkaz, placeholder apod., tady se to nenaučíš. Projdi si příslušné sekce ve wiki. Tady dostaneš jen myšlenku, ne návod.
:::

### Chtěl bych, aby schopnost mého ExecutableItem nefungovala v určité oblasti

* V aktivátoru, který obsahuje tvou „schopnost“, jdi do **playerConditions**, najdi „**ifNotInRegion**“ a použij ji, jak potřebuješ. Díky ní můžeš regiony zařadit na **blacklist**.

### Chtěl bych, aby schopnost mého ExecutableItem fungovala jen v určité oblasti

* V aktivátoru, který obsahuje tvou „schopnost“, jdi do **playerConditions**, najdi „**ifInRegion**“ a použij ji, jak potřebuješ. Díky ní můžeš regiony zařadit na **whitelist**.

### Chtěl bych, aby můj předmět vyžadoval potvrzení před použitím

* Stačí v aktivátoru použít vlastní podmínku EI a zapnout „ifNeedPlayerConfirmation“

### Brnění, které zapálí nepřítele, jenž tě udeří

* Vytvoř aktivátor **PLAYER\_RECEIVE\_HIT\_BY\_PLAYER** a do **targetCommands** přidej příkaz BURN \<seconds>
* Pokud chceš totéž pro entity, udělej to stejně, ale s **PLAYER\_RECEIVE\_HIT\_BY\_ENTITY**

:::info
Nezapomeň nastavit správné **detailedSlots**
:::

### Předmět, který funguje jen na vlastním claimu

* Do aktivátoru, který chceš, přidej **playerCondition ifPlayerMustBeOnHisClaim**

### Předmět, který funguje jen na vlastním claimu a ne v neclaimnutých oblastech

* V aktivátoru, který chceš, vytvoř podmínku placeholderu v tomto formátu
  * **PLAYER\_STRING**
  * **NOT EQUALS**
  * part1: %griefprevention\_currentclaim\_ownername%
  * part2: Unclaimed

### Jak vytvořit předmět, který k tobě přitahuje ostatní hráče?

* V aktivátoru, který chceš, použij v commands příkaz AROUND v kombinaci s CUSTOMDASH1 a placeholdery pozice hráče. Když tedy klikneš pravým tlačítkem, příkaz CUSTOMDASH1 rozpohybuje lidi kolem TEBE (AROUND) k TVÝM SOUŘADNICÍM, takže je v podstatě přitáhne.

### Jak vytvořit treecapitator?

* Aktivátor **PLAYER\_BREAK\_BLOCK** a v **blockCommands** použij příkaz **VEINBREAKER**

### Chtěl bych zakázat nasazování předmětu na hlavu hráče

* Vytvoř aktivátor **PLAYER\_EQUIP\_THE\_EI** a zapni **cancelEvent**

### Zakázání jmenovky při kliknutí

* Vytvoř aktivátor PLAYER\_CLICK\_ON\_ENTITY -> detailedClick right a zapni cancel event

### Chtěl bych vytvořit brnění, které dává víc..

* Pokud chceš přidat **heart containers**, **rychlost**, **odolnost proti odhození**, **brnění** apod. na své brnění, meč, krumpáč nebo cokoli jiného, musíš pracovat s **atributy**.

### Jak spustit příkaz po kliknutí na hráče

* Stačí použít aktivátor PLAYER\_CLICK\_ON\_PLAYER a do commands přidat, co chceš

:::info
Totéž platí, pokud chceš příkaz spustit při úderu, ale s aktivátorem PLAYER\_HIT\_PLAYER
:::

### Předmět, který vypíná odhození

* Nejlepší způsob je použít atributy a KNOCKBACK RESISTANCE, ale pokud chceš, aby to fungovalo kdekoli v inventáři, vytvoř aktivátor PLAYER\_RECEIVE\_HIT\_GLOBAL a teleportuj hráče na něj samotného, například takto:
  * execute at %player% run tp %player% \~ \~ \~

### Chtěl bych předmět, který způsobí zpomalení všem lidem kolem mě

* Použij příkaz AROUND a efekt udělej pomocí placeholderů z around. Další informace najdeš u příkazu AROUND ve wiki.

### Zakázání barvení cedulí a obojků vlků

* Pro CEDULI:
  * Aktivátor: PLAYER\_RIGHT\_CLICK
  * ONLY\_BLOCK
  * detailedBlocks: \<Here add the signs you want to block>
  * A zapni cancel event
* Pro obojky vlků:
  * Aktivátor: PLAYER\_CLICK\_ON\_ENTITY
  * detailedClick: RIGHT
  * detailedEntities: WOLF
  * A zapni cancel event

### Vytvoření vlka, který zůstane „x“ sekund a pak zmizí

Pokud chceš vytvořit něco jako vlka-mazlíčka, který vydrží „x“ sekund, přidej toto:

```
playerCommands:
- execute at %player% run summon wolf ~ ~ ~ {Owner: %player%,Tags:["%player%wolf"]}
- DELAY 10
- execute run kill @e[tag=%player%wolf]
just modify the delay depending the time you want the wolf to be alive
```

### Brnění, které vypíná poškození lávou a ohněm

* Vytvoř aktivátor PLAYER\_RECEIVE\_HIT\_GLOBAL, do detailedDamage přidej LAVA, FIRE\_TICK a FIRE a pak v tomto aktivátoru zapni cancelEvent.
*   Ujisti se, že vybereš správný detailedSlot části brnění, kterou používáš

    Pokud chceš vypnout animaci ohně, nejblíže se k tomu dostaneš vytvořením loop aktivátoru s příkazem REMOVEBURN.

### Brnění, které umožňuje dýchat pod vodou

* Vytvoř LOOP aktivátor, vyber správný detailedSlot a dej hráči efekt water\_breathing.

### Zakázání smývání barvy z kožených brnění v kotlíku

* Stačí vytvořit aktivátor RIGHT\_CLICK, pak typeTarget: ONLY\_BLOCK\_CLICK, detailedBlocks: CAULDRON a zapnout cancel event.

### Předmět, který otevírá GUI

* Pluginy s GUI mají obvykle místo pro zadání hráče. Například příkaz by byl /opengui \<player>, takže do svého předmětu musíš přidat /opengui %player%
  * pokud je příkaz jiný, prostě ho změň, například /enchanttable %player%
* Pokud tvůj plugin tuto možnost nemá, místo zadání hráče použij SUDOOP, například:
  * SUDOOP opengui
  * SUDOOP enchanttable

### Zabránění vrhání trojzubce

* Přidej aktivátor PLAYER\_LAUNCH\_PROJECTILE a nastav cancelEvent na true

### Chtěl bych vypnout poškození pádem pro své brnění

* Použij aktivátor PLAYER\_RECEIVE\_HIT\_GLOBAL, do detailedDamage zadej FALL a pak zapni cancel event

### Zakázání nabírání vody do lahve

* PLAYER\_RIGHT\_CLICK a zapni cancel event

### Zjištění, zda hráč zrovna chytá hráče na udici

* Použij aktivátory PROJECTILE\_HIT\_PLAYER, PLAYER\_FISH\_PLAYER, LOOP aktivátor a proměnnou. (Plus nějaké aktivátory, které předcházejí chybám)
  * Jakmile udice zasáhne hráče, spustí se PROJECTILE\_HIT\_PLAYER, takže nastav svou proměnnou na „%target%“
  * Loop aktivátor bude fungovat jen tehdy, když se proměnná liší od „NO“, a pomocí proměnné můžeš zacílit chyceného hráče.
  * A pokud hráč hráče CHYTÍ (FISH), nastav proměnnou na „NO“, aby se resetovala a přestala fungovat
  * Aktivátory pro předcházení chybám jsou PLAYER\_DROP\_THE\_EI a PLAYER\_DESELECT\_THE\_EI. V nich proměnnou resetuj NEBO zruš událost.

### Vyvolání blesku na kurzoru

* Nejdřív vytvoř aktivátor PLAYER\_ALL\_CLICK nebo PLAYER\_RIGHT\_CLICK nebo PLAYER\_LEFT\_CLICK
* Pak v commands použij vlastní příkaz [SPAWNENTITYONCURSOR](/tools-for-all-plugins/custom-commands/player-and-target-commands#spawnentityoncursor) [LIGHTNING](https://hub.spigotmc.org/javadocs/spigot/org/bukkit/entity/EntityType.html#LIGHTNING) 1
  * Ve výchozím stavu nezpůsobuje poškození, takže navíc můžeš přidat vlastní příkaz `DAMAGE <number>`

### Jak zvýšit maximální život o „x“ při každém spuštění aktivátoru

* Ke zvýšení maximálního života potřebuješ PlaceholderAPI a expanzi Player a použiješ tento příkaz:
  * execute run attribute %player% minecraft\:generic.max\_health base set %player\_max\_health%+2

### Jak regenerovat zdraví za každý úder

* V aktivátoru souvisejícím s úderem, například PLAYER\_HIT\_PLAYER a PLAYER\_HIT\_ENTITY, použij příkaz REGAIN\_HEALTH v playerCommands. Další informace najdeš u tohoto příkazu v sekci Commands.
* Pokud chceš obnovit stejné poškození, jaké jsi způsobil, použij placeholder EI **%last\_damage**_**\_**_**dealt%**

### Luk, který exploduje, když střela zasáhne blok

* Vytvoř na svém předmětu aktivátor PROJECTILE\_HIT\_BLOCK a v commands můžeš použít
  * EXPLODE blockCommand
  * execute at %player% run summon tnt %block\_x\_int% %block\_y\_int% %block\_z\_int%
    * Po tomto řádku budeš potřebovat execute run kill %projectile\_uuid%
  * nebo totéž jako předtím, ale s přivoláním creepera

### Chtěl bych vypnout natahování luku nebo kuše

* To zatím pomocí ExecutableItems není možné. EI umí jen zabránit tomu, aby luk nebo kuše vystřelily projektil, ale natahování? Ne.

### Jak vytvořit brnění, které vypíná mrznutí hráče (1.18)

* Můžeš spouštět příkaz FREEZE ve smyčce, přesně takto:

```
    playerCommands:
    - 'LOOP START: 20'
    - GLACIAL_FREEZE 1
    - DELAYTICK 1
    - LOOP END
```

### Chci, aby aktivátor fungoval, jen když má hráč určitou hodnotu na scoreboardu

Stačí použít expanzi Scoreboard pro PlaceholderAPI a její placeholdery pak použít v sekci placeholderCondition ve svém aktivátoru ^^
