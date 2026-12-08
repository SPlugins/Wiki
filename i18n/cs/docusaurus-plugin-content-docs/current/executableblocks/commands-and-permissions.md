---
description: >-
  Přehled všech příkazů a oprávnění pluginu ExecutableBlocks: vytváření,
  umisťování, načítání, give a take příkazy a limity pro hráče.
source_hash: 7d1dcd9970642cdc
translated_at: '2026-12-08T14:41:20.057Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
# ⌨️ Příkazy a oprávnění

## Oprávnění

**TIP pro začátečníky:**

:::info
Abys udělil oprávnění pro všechny předměty, doporučuji ti stáhnout plugin pro oprávnění, například [**Luckperms**](https://www.spigotmc.org/resources/luckperms.28140/). Jakmile ho máš, stačí ti udělit oprávnění **`eb.block.*`**, pro Luckperms je příkaz **`/lp group default permission set eb.block.* true`**
:::

#### Oprávnění pro blok

* Oprávnění: `eb.block.{id}`
* Negativní oprávnění: `-eb.block.{id}` 
* Příklad: `eb.block.Test`
* Oprávnění pro všechny předměty: `eb.block.*` 

#### Udělení všech oprávnění EB

* Oprávnění: `eb.*`

#### Udělení oprávnění ke všem příkazům EB

* Oprávnění: `eb.cmds`
* Jeden příkaz: `eb.cmd.{command}`, s podpříkazem tak, jak se píše (například `eb.cmd.show-placed` nebo `eb.cmd.delete`).

#### Oprávnění k obejití cooldownu

* Oprávnění: `eb.nocd.{id}` `eb.nocd.*`
* Popis: Udělením tohoto vlastního oprávnění vypneš cooldown svým VIP hráčům
* (Ujisti se, že testuješ bez statusu op)

**Limit EB**

* Oprávnění: `eb.limit.{amount}`
* Popis: Nastaví maximální počet EB, které může hráč umístit.

#### Limit pro konkrétní EB

* Oprávnění: `eb.block.ID.limit.{amount}`
* Popis: Omezí počet EB s konkrétním ID, které může hráč umístit

## Příkazy

#### Vytvoření nového ExecutableBlock

* Příkaz: **/eb create \{id\}**
* Tip: 
  * Pokud chceš **zkopírovat předmět/blok z jiného pluginu** nebo vlastní vanilla blok (Banner, Custom block, ...), musíš nainstalovat můj druhý plugin, ExecutableItems, zadat **/ei create \{id\}** a poté importovat svůj ExecutableItem do ExecutableBlocks.
* Oprávnění: `eb.cmd.create`

####

#### Otevření GUI umístěných EB

* Příkaz: **/eb show-placed** \[sort:\{sort\}] \[filter:\{filter\}:\{value\}]
* Řazení: `EB_ID`, `LOCATION`, `OWNER_NAME`
* Filtry: `EB_ID`, `WORLD`, `OWNER_NAME`, `FOLDER`
* Příklad: `/eb show-placed sort:OWNER_NAME filter:WORLD:world`
* Oprávnění: `eb.cmd.show-placed`

#### Otevření editoru / menu

* Příkaz: **/eb editor** nebo **/eb show**
* Oprávnění: `eb.cmd.editor` nebo `eb.cmd.show`

#### Otevření editoru pro úpravu konkrétního EB

* Příkaz: **/eb edit \{BlockID\}**
* Oprávnění: `eb.cmd.edit`

#### Znovunačtení pluginu

* Příkaz: **/eb reload**
* Oprávnění: `eb.cmd.reload`

#### Znovunačtení pluginu (pouze 1 blok)

* Příkaz: **/eb reload \{block\_id\}**
* Oprávnění: `eb.cmd.reload`

**Znovunačtení složky**

* Příkaz: **/eb reload folder\:Name\_Of\_My\_Folder**
* Oprávnění: `eb.cmd.reload`

#### Smazání ExecutableBlock

* Příkaz: **/eb delete \{id\} confirm**
* Umístěné bloky tohoto EB se odstraní také. Bez `confirm` tě příkaz pouze požádá o potvrzení.
* Oprávnění: `eb.cmd.delete`

#### Zobrazení souboru ExecutableBlock

* Příkaz: **/eb path \{id\}**
* Oprávnění: `eb.cmd.path`

#### Zobrazení informací o EB, který držíš

* Příkaz: **/eb inspect**
* Zobrazí id, usage, vlastníka a proměnné předmětu bloku v tvé hlavní ruce.
* Oprávnění: `eb.cmd.inspect`

#### Výpis událostí, které ExecutableBlocks poslouchá

* Příkaz: **/eb checkevents**
* Seznam se odešle do konzole: plugin poslouchá pouze události, které tvé bloky používají.
* Oprávnění: `eb.cmd.checkevents`

#### Znovunačtení výchozích bloků ExecutableBlock

* Příkaz: **/eb default\_blocks**
* Oprávnění: `eb.cmd.default_blocks`

#### Vymazání všech cooldownů a zpožděných příkazů EB

* Příkaz: **/eb clear** **\[playerName]**
* Oprávnění: `eb.cmd.clear`

:::info
Podporuje i entity, stačí použít UUID entity místo jména hráče
:::

#### Zapnutí / vypnutí actionbaru EB

* Příkaz: **/eb actionbar** **\{on or off\}**
* Oprávnění: `eb.cmd.actionbar`

#### Umístění EB na konkrétní pozici

* Příkaz: **/eb place \{id\} \{x\} \{y\} \{z\} \{world\}** \[direction]
* Oprávnění: `eb.cmd.place`
* `[direction]`: (volitelné) `NORTH`, `SOUTH`, `EAST`, `WEST`, `UP` nebo `DOWN` (na velikosti písmen nezáleží, s doplňováním pomocí Tab). Umístěný blok se otočí tímto směrem.
  * Má přednost před [směrovými funkcemi](/executableblocks/configurations/block-configuration/block-features#directional-features) bloku (`blockFaceOnPlace` s `forceBlockFaceOnPlace: true`).
  * Funguje na blocích, které lze otočit: směrové bloky (pece, observery, včelí hnízda...), otočné bloky (cedule, hlavy, bannery: ne `UP` / `DOWN`) a bloky s osou (kmeny, sloupy: `UP` / `DOWN` = svisle). Směr, který blok nepřijímá, se ignoruje.
  * Pouze pro ExecutableBlocks vytvořené pomocí `BASIC_CREATION` nebo `IMPORT_FROM_EXECUTABLE_ITEMS`, na serverech 1.13+.
  * Bez tohoto argumentu se nic nemění: blok se umístí jako dříve.
* Příklad: `/eb place my_furnace 100 64 -20 world EAST`

#### Odstranění EB na konkrétní pozici

* Příkaz: **/eb remove \{x\} \{y\} \{z\} \{world\}** \[replaceWithAir default true]
* Oprávnění: `eb.cmd.remove`

#### Odstranění všech umístěných EB

* Příkaz: **/eb remove-all** \[replaceWithAir default true] \[world]
* Oba argumenty jsou volitelné, v libovolném pořadí: `true` / `false` je `replaceWithAir`, cokoli jiného je název světa.
* Oprávnění: `eb.cmd.remove-all`

#### Vyplnění vybrané oblasti pomocí EB

* Požadavek: Tento příkaz vyžaduje plugin [**worldEdit**](https://dev.bukkit.org/projects/worldedit)
* Příkaz: **/eb we-place \{id\}**
* Oprávnění: `eb.cmd.we-place`

#### Vyplnění regionu WorldGuard pomocí EB

* Požadavek: Tento příkaz vyžaduje plugin WorldGuard
* Příkaz: **/eb wg-fill-region \{world\} \{region\_name\} stone:70,MyEb:30**
* Oprávnění: `eb.cmd.wg-fill-region`

#### Nahrazení bloků ve výběru pomocí EB

* Požadavek: Tento příkaz vyžaduje plugin [**worldEdit**](https://dev.bukkit.org/projects/worldedit)
* Příkaz: **/eb we-replace \{material or id of the EB to replace\} \{id of the new EB\}**
* Oprávnění: `eb.cmd.we-replace`

#### Odstranění všech EB ve vybrané oblasti bloků

* Požadavek: Tento příkaz vyžaduje plugin [**worldEdit**](https://dev.bukkit.org/projects/worldedit)
* Příkaz: **/eb we-remove \{replaceTheEBByAir true or false\}**
* Oprávnění: `eb.cmd.we-remove`

#### Úprava proměnné EB

* Příkaz: /eb modification \{set/modification\} variable \{world\} \{x\} \{y\} \{z\} \{variableName\} \{value\} 

#### Úprava usage EB

* /eb modification \{set/modification\} usage \{world\} \{x\} \{y\} \{z\} \{value\}

### Příkazy give a take

#### Příkaz give

* (Funguje i pro offline hráče)
* Příkaz: 
  * **/eb give \{playername\} \{id\}**\{Variables:\{var\_id\:val\},Usage\:val\}** **\{quantity\}** \[giveOfflinePlayer default true]
* Oprávnění: `eb.cmd.give`
* Příklady:
  * Příklady: 
    * **/eb give %player% Genesis\_Crystal\{Variables:\{vibraniun:10,proton:30\},Usage:10\} 3** 
    * **/eb give %player% SurgeBlade\{Variables:\{charge:%var\_charge%+1\},Usage:%usage%-1\} 1**
    * **/eb give %player% BoneBlade 1**

#### Příkaz take

* Příkaz: 
  * **/eb take \{playername\} \{id\} \{quantity\}**
* Oprávnění: `eb.cmd.take`

#### Příkaz giveall

* Příkaz: 
  * **/eb giveall \{id\} \{quantity\}** **\[world]**
* Oprávnění: `eb.cmd.giveall`

#### Předání EB do konkrétního slotu hráče 

* Příkaz: 
  * **/eb giveslot \{playername\} \{id\}**\{Variables:\{var\_id\:val\},Usage\:val\}** **\{quantity\} \{slot\}**  **\[override true or false]**
  * Příklady: 
    * **/eb giveslot Ssomar test\{Variables:\{x:"Hey",world:"Island"\},Usage:50\} 1 0**  
    * **/eb giveslot Special70 rum\{Usage:69420,Variables:\{tell\_me:"why",aint\_nothing:"BUT A HEARTBREAK"\\}\} 1 %slot%**
    * **/eb giveslot Ssomar xyz\{Variables:\{test:"Hello boss!"\},Usage:5\} 1 5**
  * _Výchozí usage: usage, které je v configu tvého EB_
  * _Override umožní EB zabrat daný slot, a pokud tam byl nějaký předmět, přesune se do jiného slotu nebo spadne na zem._
* Oprávnění: `eb.cmd.giveslot`

**Předání všech EB z konkrétní složky hráči**

* Příkaz:
  * **/eb givefolder \{playername\} \{folder\} \{quantity\}**

### Příkazy drop

#### Vyhození EB na konkrétní místo / pozici 

* Příkaz: 
  * **/eb drop \{id\}** **\[quantity] \[world] \[x] \[y] \[z]**
  * _Výchozí množství: 1_
  * _Výchozí místo: pozice hráče, který tento příkaz provedl_
* Oprávnění: `eb.cmd.drop`

### Custom trigger

Příkazy:

* /eb run-custom-trigger trigger:\{activatorId\} // Provede aktivátor(y) u všech umístěných EB, které mají aktivátor se zadaným ID.
* /eb run-custom-trigger trigger:\{activatorId\} block:\{world,x,y,z\} // Provede aktivátor(y) pouze u EB umístěného na zadané pozici a pouze pokud má aktivátor se zadaným ID.
