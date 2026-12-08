---
description: >-
  Přehled aktivátorů s blokem v ExecutableItems: blockCommands, detailedBlocks,
  blockConditions a block placeholders, včetně příkladů použití.
source_hash: e670b85f3ec02fc8
translated_at: '2026-12-08T14:44:06.330Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
import CustomTag from '@site/src/components/CustomTag';

### blockCommands 

blockCommands je seznam příkazů, které se spustí z konzole, když aktivátor splní všechny podmínky a požadavky. Můžeš zde používat vanilla příkazy, příkazy SCore a příkazy jiných pluginů.

* Všechny řádky příkazů v tomto seznamu se nejprve zpracují placeholdery od Ssomar Plugins a poté přes PAPI. 
  * Doporučujeme podívat se na [Placeholders](/tools-for-all-plugins-score/placeholders), kde zjistíš, jaké placeholdery můžeš použít u jednotlivých aktivátorů.
* U příkazů existují tři typy cílů:
  * Player: hráč/uživatel, který spustil aktivátor na ExecutableItem.
  * Target: hráč, který je cílem/nepřítelem zapojeným do aktivátoru.
  * Entity: entita/mob/nepřítel zapojený do aktivátoru.
* Typ kategorie aktivátoru: PLAYER\_BLOCK
* Info: Seznam příkazů, které se normálně spouštějí na bloku, když se aktivátor spustí.
  * To znamená, že v aktivátoru musí být zapojen blok. Například PLAYER\_HIT\_PLAYER je aktivátor, ve kterém není zapojen žádný blok, takže blockCommands zde nejsou dostupné. U aktivátoru PLAYER\_BLOCK\_BREAK je blok zapojen, takže blockCommands zde dostupné jsou.
  * Další příklad: PLAYER\_RIGHT\_CLICK má activatorFeature s názvem typeTarget, který je ve výchozím nastavení ONLY\_AIR, takže blockCommands nejsou dostupné, protože aktivátor není s blokem spojen. typeTarget však můžeš změnit na ONLY\_BLOCK a aktivátor pak bude mít blockCommands mezi dostupnými funkcemi, více informací zde -> \<IF I FORGOT PLS PING VAYK>
  * Seznam blockCommands najdeš zde -> [Block commands](/tools-for-all-plugins-score/custom-commands/block-commands)
* Příklad:

```yaml
activators: 
  activator0: # Activator ID, you can create as many activator on the activators list    
    option: PLAYER_BLOCK_BREAK
    blockCommands:
    - EXPLODE
```

* Je důležité pochopit, že pokud má tvůj aktivátor také hráče, můžeš použít playerCommands, takže například můžeme mít: 

```yaml
activators:
  activator0: # Activator ID, you can create as many activator on the activators list    
    option: PLAYER_BLOCK_BREAK
    playerCommands:
    - SEND_MESSAGE &6You have broken a block, it will explode in 5 seconds !
    blockCommands:
    - DELAY 5
    - EXPLODE
```

### detailedBlocks

* Info: Pomocí této funkce můžeš jako podmínku vybrat typ bloků, na kterých se tento aktivátor spustí.
  * Můžeš vybrat bloky z vanilla Minecraftu, například:
    * "STONE"
  * <CustomTag type="premium" /> <CustomTag type="version" version="1.13" /> Můžeš vybrat bloky z vanilla Minecraftu s NBT (info: [Block\_states](https://minecraft.fandom.com/wiki/Block_states)), například: 
    * `FURNACE{lit:true}`
  * Můžeš vybrat bloky z ItemsAdder, například:
    * "ITEMSADDER:\<id>"
  * Můžeš vybrat bloky z ExecutableBlocks, například:
    * "EXECUTABLEBLOCKS:\<id>"
  * Určité bloky můžeš zakázat přidáním ! na začátek, například:
    * "!DIRT"
  * Můžeš přidat Block Tags, například: 
    * "#MINECRAFT\:MINEABLE/PICKAXE"
  * Můžeš přidat skupiny bloků, například:
    * "ALL\_ORES"

<details>

<summary>Seznam skupin bloků</summary>

```
    ALL_CHESTS,
    ALL_FURNACES,
    ALL_PLANKS,
    ALL_LOGS,
    ALL_STRIPPED_LOGS,
    ALL_STRIPPED_WOODS,
    ALL_WOODS,
    ALL_ORES,
    ALL_WOOLS,
    ALL_SLABS,
    ALL_STAIRS,
    ALL_FENCES,
    ALL_SAPLINGS,
    ALL_CROPS,
    ALL_DOORS,
    ALL_TRAPDOORS,
    ALL_BEDS,
    ALL_TERRACOTTA,
    ALL_NORMAL_TERRACOTTA,
    ALL_GLAZED_TERRACOTTA,
    ALL_CONCRETE,
    ALL_CONCRETE_POWDERS,
    ALL_GLASS,
    ALL_STAINED_GLASS,
    ALL_SHULKER_BOXES,
    ALL_LEAVES,
    ALL_CARPETS;
```

</details>

* Příklad:

```yaml
activators:  
  activator0: # Activator ID, you can create as many activator on the activators list    
    option: PLAYER_BLOCK_BREAK
    detailedBlocks:
      blocks:
      - STONE
      - COBBLESTONE
      - ANDESITE
      - FURNACE{lit:true} #(🎇 **BLOCK STATE FEATURE IS PREMIUM EXCLUSIVE ONLY AND FOR 1.13+** 🎇)
      - ITEMSADDER:turquoise_block
      - EXECUTABLEBLOCKS:CUSTOMDIRT
      - !DIRT
      - ALL_ORES
      - '#MINECRAFT:MINEABLE/PICKAXE'
      cancelEventIfNotValid: false
```

### blockConditions

* Info: Zde můžeš nastavit podmínky pro zapojený blok.
* [Block conditions](/tools-for-all-plugins-score/custom-conditions/block-conditions.md)

### Block placeholders

Když je hlavním účastníkem události blok, můžeš v konfiguraci aktivátoru (příkazy, podmínky a další) použít [block placeholders](/tools-for-all-plugins-score/placeholders#-block-placeholders)
