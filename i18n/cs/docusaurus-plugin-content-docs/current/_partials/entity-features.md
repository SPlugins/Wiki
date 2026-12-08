---
description: >-
  Zjisti, jak v ExecutableItems používat entityCommands, detailedEntities,
  entityConditions a entity placeholdery u aktivátorů, které se týkají entity.
source_hash: 54a0eb1b19c50558
translated_at: '2026-12-08T14:44:19.014Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
import CustomTag from '@site/src/components/CustomTag';

### entityCommands

Commands je seznam příkazů, které se spouštějí z konzole, když aktivátor splní všechny podmínky a požadavky. Můžeš zde používat vanilla příkazy, příkazy SCore i příkazy jiných pluginů.

* Všechny řádky příkazů v tomto seznamu se nejprve zpracují placeholdery z Ssomar Plugins a poté přes PAPI.
  * Doporučujeme zkontrolovat [Placeholders](/tools-for-all-plugins-score/placeholders), kde zjistíš, jaké placeholdery můžeš použít u jednotlivých aktivátorů.
* U příkazů existují tři typy cílových entit
  * Player: hráč/uživatel, který spustil aktivátor na ExecutableItem
  * Target: hráč, na kterého se míří, nebo nepřítel zapojený do aktivátoru.
  * Entity: entita/mob/nepřítel zapojený do aktivátoru.
* Typ kategorie aktivátoru: PLAYER\_ENTITY
* Info: Seznam příkazů, které se běžně spouštějí proti entitě, když se aktivátor spustí.
  * Entitou se myslí entita/mob/nepřítel zapojený do aktivátoru.
  * Víme, že hráč se také považuje za entitu, ale entita zapojená do aktivátorů je pouze mob/nepřítel zapojený do události.
  * Seznam příkazů pro entity najdeš zde: [Entity commands](/tools-for-all-plugins-score/custom-commands/entity-commands)
* Příklad:

```yaml
activators:
  activator1: # Activator ID, you can create as many activator on the activators list    
    option: YOUR_ACTIVATOR_WITH_AN_ENTITY # replace that with the correct activator name
    entityCommands:
    - DAMAGE 10
    - BURN 5
```

* Je důležité pochopit, že pokud je v tvém aktivátoru zapojen také hráč, můžeš použít playerCommands, takže můžeme mít například:

```yaml
activators:
  activator1: # Activator ID, you can create as many activator on the activators list    
    option: YOUR_ACTIVATOR_WITH_AN_ENTITY  # replace that with the correct activator name
    playerCommands:
    - SEND_MESSAGE &cThe power of the fire will rise in 5 seconds on the entity
    entityCommands:
    - DELAY 5
    - DAMAGE 10
    - BURN 2
```

### detailedEntities

* Info: U aktivátorů, které se týkají entity, můžeš pomocí této funkce jako podmínku zvolit typ entity (nebo entit), na kterou se tento aktivátor spustí.
  * Můžeš zvolit vanilla entitu Minecraft (info: [EntityType list](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/entity/EntityType.html)), například:
    * "ZOMBIE"
  * <CustomTag type="premium" /> Vyžaduje [NBTAPI Plugin](https://modrinth.com/plugin/nbtapi). Můžeš zvolit vanilla mob Minecraft s NBT (info: [NBT Tags of entities](https://minecraft.fandom.com/wiki/Tutorials/Command_NBT_tags#Entities)), například:
    *  `ZOMBIE{isBaby:1}`
    * `ZOMBIE{CustomName:"*"}`
  * Můžeš zvolit mob z MythicMobs, například:
    * "MM-\<ID>"
  * Mob můžeš zařadit na blacklist pomocí !, například:
    * !SKELETON

```yaml
activators:  
  activator1: # Activator ID, you can create as many activator on the activators list    
    option: YOUR_ACTIVATOR_WITH_AN_ENTITY  # replace that with the correct activator name
    detailedEntities:
    - MM-Giant
    - MM-MyMob
    - '!SKELETON'
    - ZOMBIE{CustomName:"*"}
    - ZOMBIE{IsBaby:1}
```

### entityConditions

* Info: Funkce pro aktivátory, které se týkají entity. Zde můžeš nastavit podmínky pro zapojenou entitu.
* [Entity conditions](/tools-for-all-plugins-score/custom-conditions/entity-conditions.md)

### Entity placeholders

Když je hlavním aktérem události entita, můžeš ve konfiguraci svého aktivátoru (příkazy, podmínky a další) použít [entity placeholdery](/tools-for-all-plugins-score/placeholders#entity-placeholders)
