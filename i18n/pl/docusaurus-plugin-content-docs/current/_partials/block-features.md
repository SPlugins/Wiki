---
description: >-
  Dowiedz się, jak używać blockCommands, detailedBlocks i blockConditions w
  aktywatorach powiązanych z blokami w ExecutableItems oraz placeholderów
  bloków.
source_hash: e670b85f3ec02fc8
translated_at: '2026-12-08T14:09:58.831Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
import CustomTag from '@site/src/components/CustomTag';

### blockCommands 

Commands to lista komend uruchamianych z konsoli, gdy aktywator spełni wszystkie warunki i wymagania. Możesz tu używać komend vanilla, komend SCore i komend innych pluginów.

* Wszystkie linie komend z tej listy są najpierw parsowane przez placeholdery z Ssomar Plugins, a następnie przez PAPI. 
  * Zalecamy sprawdzić [Placeholders](/tools-for-all-plugins-score/placeholders), aby zobaczyć, jakich placeholderów możesz używać w każdym aktywatorze.
* W komendach występują trzy typy celów będących encjami
  * Player: gracz/użytkownik, który wywołał aktywator na ExecutableItem
  * Target: gracz będący celem/przeciwnik zaangażowany w aktywator.
  * Entity: encja/mob/przeciwnik zaangażowany w aktywator.
* Kategoria aktywatora: PLAYER\_BLOCK
* Info: lista komend, które normalnie są uruchamiane na bloku, gdy aktywator się wywoła.
  * Oznacza to, że w aktywatorze musi brać udział blok. Na przykład PLAYER\_HIT\_PLAYER jest aktywatorem, ale nie dotyczy bloku, więc blockCommands nie są tu dostępne. W aktywatorze PLAYER\_BLOCK\_BREAK bierze udział blok, więc blockCommands są tu dostępne.
  * Inny przykład: PLAYER\_RIGHT\_CLICK ma activatorFeature o nazwie typeTarget, który domyślnie ma wartość ONLY\_AIR, więc blockCommands nie są dostępne, ponieważ aktywator nie dotyczy bloku. Jednak typeTarget można zmienić na ONLY\_BLOCK i wtedy aktywator będzie miał dostępne blockCommands, więcej informacji tutaj -> \<IF I FORGOT PLS PING VAYK>
  * Listę blockCommands znajdziesz tutaj -> [Block commands](/tools-for-all-plugins-score/custom-commands/block-commands)
* Przykład:

```yaml
activators: 
  activator0: # Activator ID, you can create as many activator on the activators list    
    option: PLAYER_BLOCK_BREAK
    blockCommands:
    - EXPLODE
```

* Pamiętaj, że jeśli w twoim aktywatorze bierze udział również gracz, możesz użyć playerCommands, dzięki czemu możemy mieć na przykład: 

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

* Info: tutaj możesz wybrać jako warunek typ bloków, na których ten aktywator ma się wywołać, używając tej funkcji.
  * Możesz wybierać bloki z Minecraft Vanilla, na przykład:
    * "STONE"
  * <CustomTag type="premium" /> <CustomTag type="version" version="1.13" /> Możesz wybierać bloki z Minecraft Vanilla z NBT (info: [Block\_states](https://minecraft.fandom.com/wiki/Block_states)), na przykład: 
    * `FURNACE{lit:true}`
  * Możesz wybierać bloki z ItemsAdder, na przykład:
    * "ITEMSADDER:\<id>"
  * Możesz wybierać bloki z ExecutableBlocks, na przykład:
    * "EXECUTABLEBLOCKS:\<id>"
  * Możesz dodać bloki do czarnej listy, dodając ! na początku, na przykład:
    * "!DIRT"
  * Możesz dodawać tagi bloków, na przykład: 
    * "#MINECRAFT\:MINEABLE/PICKAXE"
  * Możesz dodawać grupy bloków, na przykład
    * "ALL\_ORES"

<details>

<summary>Lista grup bloków</summary>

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

* Przykład:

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

* Info: tutaj możesz ustawić warunki dla zaangażowanego bloku.
* [Block conditions](/tools-for-all-plugins-score/custom-conditions/block-conditions.md)

### Block placeholders

Gdy główną rolę w zdarzeniu odgrywa blok, możesz używać w konfiguracji aktywatora (komendy, warunki i inne) [placeholderów bloków](/tools-for-all-plugins-score/placeholders#-block-placeholders)
