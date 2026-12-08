---
description: >-
  Přehled všech funkcí předmětů v ExecutableItems: materiál, název, lore, výdrž,
  atributy, Custom Triggers, Hiders, proměnné a mnoho dalšího.
source_hash: c5f39c19c8bc6025
translated_at: '2026-12-08T14:34:24.169Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
import CustomTag from '@site/src/components/CustomTag';

# Funkce předmětů

Seznam funkcí předmětů. Tohle je první věc, kterou bys měl na svém předmětu nastavit.

Prémiové funkce jsou označeny tagem:  <CustomTag type="premium" />

### Activators

* Velmi důležité funkce, které ti umožňují přidávat schopnosti na tvůj předmět
* Samostatná wiki k této funkci: [Seznam aktivátorů EI](../activator-configuration/list-of-the-activators.md) a [Funkce aktivátorů EI](/executableitems/configurations/activator-configuration/activators-features.md)


### Materiál předmětu

* Info: Materiál Minecraft předmětu, který tvoří Executable Item
* Příklad: Pokud chci, aby ExecutableItem měl jako základní předmět DIAMOND, bude to vypadat takto

```yaml
material: DIAMOND
```

* Informace o seznamu materiálů najdeš na tomto odkazu: [Seznam materiálů](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/Material.html)
* Pokud chceš jako materiál předmětu nastavit vlastní hlavu, podívej se na tento odkaz: [Nastavení hlav](/executableitems/configurations/item-configuration/item-features#head-settings).

### Název neboli DisplayName předmětu

* Info: Zobrazovaný název předmětu. Je to viditelné jméno.
* Příklad: Pokud chci, aby měl můj předmět jako zobrazovaný název červený nadpis „Epic Sword“, bude to vypadat takto

```yaml
name: '&cEpic Sword'
```

* Pokud chceš v zobrazovaném názvu použít HEX barvy, postupuj takto:
  * Otevři web, který ti pomůže vybrat barvu a získat její hex kód. Doporučujeme [https://htmlcolorcodes.com/](https://htmlcolorcodes.com/)
  * Poté si vyber barvu a zapiš si / zkopíruj její hex kód. [Reference](https://imgur.com/a/tNWtA0a)
  * K tomuto hex kódu musíš na začátek přidat „#“ a výsledek patří před text, který chceš obarvit. #\<HEX\_COLOR\_CODE>\<What you want to color>
  * Nakonec dostaneš něco jako **`#DB6725&lPractice`** a text bude mít vybranou barvu [ve hře](https://imgur.com/a/7umxduF).

### Lore neboli popis předmětu

* Info: Lore neboli popis předmětu
* Příklad:

```yaml
lore:
- '&7Insta-Boom Bomb'
- ''
- '&f&lABILITIES:'
- '&f&l - &a&lInsta-Boom &f&l(&3&lRIGHT-CLICK&f&l)'
- '&fRight-Click on a block to use. Can only'
- '&fharvest blocks mined using your bare hands.'
- '&fBlows up a 5x5x5 area from where you used'
- '&fthe bomb. Will mostly blow up the type of block'
- '&fthat you clicked and sometimes the blocks around it.'
```

* V lore můžeš používat placeholdery. Jen mysli na to, že pokud použiješ placeholdery mimo plugin a poté do lore přidáš nový obsah, například vlastní očarování nebo vlastní text, a některý z placeholderů se obnoví, všechno, co bylo přidáno mimo pluginy Ssomar, bude smazáno. Abys tomu předešel, nesmíš lore obnovovat, ale to znamená, že se placeholdery nebudou aktualizovat. Musíš si vybrat, co preferuješ. Závěrem: EXTRA VĚCI V LORE znamená ŽÁDNÝ REFRESH znamená ŽÁDNÉ vlastní placeholdery EI v lore, prosím.

:::info
Pokud chceš mezi řádky lore nechat prázdné místo, přidej v konfiguračním souboru ''. Pokud lore upravuješ přímo v Minecraftu pomocí vlastního GUI, musíš místo toho použít '\&f'.
:::

:::info
U bezplatné verze ExecutableItems se objeví řádek „Made with ExecutableItems“: nelze ho odstranit, je to protiváha aktualizace, která zvýšila počet předmětů z 25 na 500.
:::

### Efekt záře (záře očarovaného předmětu)

* Info: Boolean hodnota, která určuje, zda executable item získá vzhled záře / očarování.
* Příklad: 

```yaml
glow: true
```

### Vypnutí záře očarování <CustomTag type="version" version="1.20.5" />

* Info: Boolean hodnota, která vynutí, aby předmět neměl efekt záře, i když je očarovaný. 
* Příklad: 

```yaml
disableEnchantGlow : true
```

:::info
TIP: Efekt záře můžeš odstranit i z některých vanilla předmětů, například z nether star.
:::

### Zobrazení podmínek v lore předmětu

* Info: Umožňuje zobrazit podmínky v lore předmětu.
* Příklad: 

```yaml
displayConditions:
  playerConditions:
    ifSneaking: true
  worldConditions: {}
  itemConditions: {}
  placeholdersConditions: {}
  enableFeature: true
```

### Výdrž předmětu

* Info: Nastav hodnotu výdrže předmětu.
  * Pro verze do 1.20.5: Hodnota výdrže musí být rovna maximální vanilla výdrži zvoleného předmětu nebo nižší.
  * Příklad: 
```yaml
durability: 150
```
  * Pro verze 1.20.5++: Možnost výdrže lze přizpůsobit, což umožňuje nové funkce, například synchronizaci použití ExecutableItem s hodnotou výdrže. Také umožňuje zvolit vlastní maximální výdrž.
  * Příklad:
```yaml
isDurabilityBasedOnUsage: true
maxDurability: 20 
durability: 19
```

### Očarování předmětu

* Info: Nastaví počáteční očarování, která bude mít executable item při vydání.
* Příklad:

```yaml
enchantments:
  enchantment1: #ID Of this enchantment, you can add as many as you want
    enchantment: sharpness
    level: 1
```

### Unbreakable

* Info: Boolean hodnota, která určuje, zda bude executable item nezničitelný, nebo ne
* Příklad: 

```yaml
unbreakable: true
```

### Atributy <CustomTag type="version" version="1.12" />

* Info: Můžeš vybrat atributy ExecutableItem.
  * `attribute`: Typ atributu. Seznam najdeš zde [Seznam atributů](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/attribute/Attribute.html)
  * `uuid`: Kód, který Minecraft potřebuje pro přiřazení modifikátorů atributů. Můžeš ho ignorovat.
  * `name`: Zobrazovaný název Attribute Modifier. Hodí se k tomu, abys do něj napsal, co dělá. Nemá žádný jiný vliv než zobrazení v GUI.
  * `operation`: Typ operace, kterou AttributeModifier provede. Seznam najdeš zde [Operace](https://hub.spigotmc.org/javadocs/spigot/org/bukkit/attribute/AttributeModifier.Operation.html)
  * `amount`: Hodnota pro AttributeModifier, bude aplikována na atribut pomocí zvolené operace.
  * `slot`: Slot, ve kterém bude AttributeModifier fungovat.
  * Příklad:

```yaml
attributes:
  attribute1: #Id of this attribute, you can add as many as you want
    attribute: GENERIC_ARMOR
    name: '&#x26;eDefault name'
    uuid: 8d6b9b6a-c84d-4c76-9b4d-81a1f44a04a0
    amount: 1.0
    operation: ADD_NUMBER
    slot: HAND
```

:::info
**Pokud používáš verzi 1.12, musíš provést tyto kroky:**

* Tento postup vyžaduje prémiovou verzi EI <CustomTag type="premium" />
* Vygeneruj svůj předmět s atributy na webu. Doporučujeme [https://mapmaking.fr/give1.12/](https://mapmaking.fr/give1.12/)
* Poté si předmět dej v Minecraftu
* Když ho držíš v ruce, spusť příkaz /ei create \<id>
* A je hotovo! Tvůj EI má nyní atributy naimportované automaticky.
:::

#### **Keep default attributes**

* Info: Boolean hodnota určující, zda se mají ponechat výchozí atributy předmětu, nebo ne.
* Příklad:

```yaml
keepDefaultAttributes: true
ignoreKeepDefaultAttributesFeature: false
```

:::warning
Na verzi 1.21+ předmět bez vlastních atributů, který tyto dva řádky nemá, **ztrácí výchozí atributy svého materiálu**: meč bije jako pěst, kus brnění nedává žádné brnění. ExecutableItems vypíše takové předměty do konzole po každém načtení. Chceš-li opravit všechny své předměty najednou: `/ei util-set-keepdefaultattributes-all-ei true`.
:::

:::info Smithing table
S `keepDefaultAttributes: true` získá předmět vylepšený na smithing table (diamant na netherit) výchozí atributy svého nového materiálu (brnění, odolnost a odolnost proti odhození u netheritu). Atributy samotného předmětu zůstanou zachovány.
:::

* Na tomto odkazu najdeš návod k atributům a jejich funkcím.

<iframe width="560" height="315" src="https://www.youtube.com/embed/HqyF0QBYIY4" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>


#### **ignoreKeepDefaultAttributesFeature:** 

* Info: Ignoruje nastavení keep default attributes. Hodí se pro třetí případ ve vysvětlení v této tabulce:
* Příklad:

```yaml
ignoreKeepDefaultAttributesFeature: true
```

### Custom model data <CustomTag type="version" version="1.14" />

* Info: 
  * Pro verze Minecraftu před 1.21.4: Celé číslo, kterým nastavíš hodnotu funkce customModelData předmětu. Hodí se k vytvoření různých textur pro jeden předmět.
  * Od verze Minecraftu 1.21.4 můžeš nově přidávat text a boolean.
* Příklad: 

```yaml
# For the Minecraft version before 1.21.4
customModelData: 2232

# Since the 1.21.4
# Use ; to separate your data
customModelData: 1.0;true;hello;5.0;false;true;my text 2

# A vanilla item like this : /give @p brick[custom_model_data={floats:[1.0],flags:[true],strings:["hello"]}] 1
# Will look like this in EI : 
customModelData: 1.0;true;hello
```

* Návod: [https:/.ssomar.com/executableitems/questions-or-guides/premium-custom-textures](https:/.ssomar.com/executableitems/questions-or-guides/premium-custom-textures)

### Funkce Item Rarity <CustomTag type="version" version="1.20.5" />

* Info: Rarity je vanilla statistika přiřazená předmětům a blokům, která naznačuje jejich hodnotu a obtížnost získání. Nemá absolutně žádný vliv na hratelnost. Existují čtyři úrovně vzácnosti: Common, Uncommon, Rare a Epic.
  * `enableRarity`: Boolean, který určuje, zda je funkce zapnutá, nebo ne
  * `rarity`: Typ vzácnosti
* Příklad:

```yaml
itemRarity:
  enableRarity: false
  rarity: COMMON
```

### Funkce Equippable <CustomTag type="version" version="1.21.2" />

* Info: Tato sekce nastavuje chování nasaditelného předmětu. Když je zapnutá, lze předmět nasadit do určeného slotu, případně se spuštěním zvukového efektu. Můžeš také zadat vlastní model pro nasazený předmět, určit, zda se poškozuje, když je nositel zraněn, a nastavit příznaky, které povolí nebo omezí výměnu a odhazování. Navíc můžeš omezit, které entity smějí předmět nasadit.
  * `enable`: Nastav na true, aby bylo možné tento předmět nasadit
  * `slot`: Slot výbavy (např. CHEST, HEAD, LEGS, FEET), do kterého se předmět nasazuje
  * `enableSound`: Boolean, který určuje, zda se při nasazení předmětu přehraje zvuk
  * `sound`: Zvukový efekt, který se přehraje při nasazení
  * `equipModel`: (Volitelné) vlastní model pro nasazený předmět (např. „mynamespace:mymodel“)
  * `cameraOverlay`: (Volitelné) vlastní překrytí kamery, když je předmět nasazen
  * `damageableOnHurt`: Boolean, který určuje, zda předmět ztrácí výdrž, když je nositel zraněn
  * `dispensable`: Boolean, který určuje, zda lze předmět zahodit (odebrat / vyhodit)
  * `swappable`: Boolean, který určuje, zda lze předmět nasadit kliknutím pravým tlačítkem (vymění se s předmětem nošeným v daném slotu)
  * `allowedEntities`: Seznam entit, které smějí tento předmět nasadit
* Příklad:

```yaml
equippableFeatures:
    enable: false
    slot: CHEST
    enableSound: false
    sound: ITEM_ARMOR_EQUIP_DIAMOND

    equipModel: "" # Example: "mynamespace:mymodel"
    cameraOverlay: "" # Example: "mynamespace:mymodel"

    damageableOnHurt: false
    dispensable: true
    swappable: true

    allowedEntities:
     - PLAYER
```

### Funkce Repairable <CustomTag type="version" version="1.21.2" />

* Info: Funkce související s opravou ExecutableItem.
  * `enable`: Boolean hodnota, která určuje, zda je funkce zapnutá, nebo ne
  * `repairCost`: Celočíselná hodnota, která představuje cenu opravy na kovadlině
* Příklad:

```yaml
repairableFeatures:
    enable: false
    repairCost: 2 
```

### Glider <CustomTag type="version" version="1.21.2" />

* Info: Funkce, která umožňuje plachtit s předmětem stejně, jako to normálně děláš s vanilla předmětem „elytra“.
* Příklad:

```yaml
glider: false
```

### itemModel <CustomTag type="version" version="1.21.2" />

* Info: Cesta k vlastnímu modelu předmětu v balíčku textur ve formátu \<mynamespace\:model\_id>, který bude mířit do assets/\<mynamespace>/models/item/\<model\_id>.
* Příklad:

```yaml
itemModel: "" # "mynamespace:mymodel"
```

### tooltipModel <CustomTag type="premium" /> <CustomTag type="version" version="1.21.2" />

* Info: Cesta k vlastnímu modelu tooltipu v balíčku textur ve formátu \<mynamespace\:model\_id>, který bude mířit do /assets/\<mynamespace>/textures/gui/sprites/tooltip/\<id>\_frame
* Příklad:

```yaml
tootipModel: "" # "mynamespace:mymodel"
```

### Funkce související s vyhozeným předmětem

Zde se dozvíš o funkcích, které jsou viditelné jen tehdy, když je předmět vyhozen na zem.

#### Glowing on drop

* Info: Když je předmět vyhozen, má efekt záře
* Příklad: 

```yaml
dropFeatures:
  glowDrop: false
```

#### Glowing color when dropped

* Info: Pokud má předmět zapnutý glowEffect, můžeš vybrat barvu efektu záře po vyhození.
* Možné barvy: [Přehled barev](https://hub.spigotmc.org/javadocs/spigot/org/bukkit/ChatColor.html)
* Příklad:

```yaml
dropFeatures:
  glowDrop: false
  glowDropColor: WHITE
```

#### Display name when the item is dropped

* Info: Vyber, zda předmět zobrazí svůj zobrazovaný název jako plovoucí text, když je vyhozen.
* Příklad: 

```yaml
dropFeatures:
  displayNameDrop: true
```

###  NBT Tags

* Info: Vyžaduje plugin [**NBTAPI**](https://www.spigotmc.org/resources/nbt-api.7939/) dostupný na Spigot.
Tato funkce ti umožňuje přidat do ExecutableItem vlastní nbt tagy.
  * `type`: Typ hodnoty, kterou ukládáš, např.:
    * BOOLEAN: true | false
    * STRING: car
    * INTEGER: 6
    * DOUBLE: 17.6
    * COMPOUND: Příklad níže, závisí na tvých potřebách a na tom, co chceš přidat.
  * `key`: Řetězcový klíč, který představuje toto nbt úložiště
  * `value`: Hodnota NBT Tagu, který přidáváš
* Příklad:

```yaml
nbt:
 '1': #Id of this nbt, you can add as many as you want
    type: INT
    key: 'MyKeyTag'
    value: 3
 '2': #Id of this nbt, you can add as many as you want
    type: STRING
    key: 'MyOtherKey'
    value: 'myValue'
 '3': #Id of this nbt, you can add as many as you want
    type: BOOLEAN
    key: 'KeyKeyKeykey'
    value: true
 '4': #Id of this nbt, you can add as many as you want
    type: DOUBLE
    key: 'KeyKeyKeykeykeykey'
    value: 0.5
 '5': #Id of this nbt, you can add as many as you want
    type: BYTE
    key: 'IsCustom'
    value: 1
 '6': #Id of this nbt, you can add as many as you want
    key: ExtraAttributes
    type: COMPOUND
    value:
      nbt:
        '0':
          key: id
          type: STRING
          value: TRIAL_OF_THE_SUN_GOD
 '7': #Id of this nbt, you can add as many as you want
    key: CanDestroy
    type: STRING_LIST
    value:
    - minecraft:stone
 '8':
    key: PublicBukkitValues
    type: COMPOUND
    value:
      nbt:
        '0':
          key: auraskills:item_modifiers
          type: COMPOUND_LIST
          value:
            '0':
              key: comp0
              nbt:
                '0':
                  type: COMPOUND
                  value:
                    nbt:
                      '0':
                        key: auraskills:stat
                        type: STRING
                        value: auraskills/wisdom
                      '1':
                        key: auraskills:value
                        type: DOUBLE
                        value: '%rand:1|10000%'
                      '2':
                        key: auraskills:operation
                        type: STRING
                        value: add
```

### Bukkit tags

* Info: Do svého ExecutableItem můžeš přidávat hodnoty bukkit tagů.
* Příklad:

```yaml
tags:
 - mytag:blabla1
 - myothertag:blabla2
```

Ve hře se zobrazí v PublicBukkitValues, takto

```yaml
"executableitems:mytag":"blabla1"
"executableitems:myothertag":"blabla2"
```

Do pole hodnoty u NBT můžeš také psát placeholdery %rand%. Funguje pouze pro datové typy STRING, INTEGER a DOUBLE
```yaml
nbt:
 '1': #Id of this nbt, you can add as many as you want
    type: INT
    key: 'MyKeyTag'
    value: '%rand:-100|100%'
```
Funguje to i v editoru ve hře
```
INTEGER::foo::%rand:1|2%
```  
  
Pokud chceš, můžeš nbt ukládat také do PDC (Persistent Data Container).
* Příklad ve hře: `integer::take::0::true`
* Config předmětu:
```yml
nbt:
  '0':
    key: take
    saveInPDC: true
    type: INT
    value: 0
```

### Funkce Hiders

* Info: Nastavení související se skrýváním funkcí, které se u tvého ExecutableItem normálně zobrazují. Všechny funkce zůstanou funkční, i když jsou skryté.
  * `hideEnchantments`: Boolean hodnota, která určuje, zda se očarování na ExecutableItem zobrazí v lore, nebo ne.
  * `hideUnbreakable`: Boolean hodnota, která určuje, zda se popis nezničitelnosti zobrazí v lore, nebo ne.
  * `hideAttributes`: Boolean hodnota, která určuje, zda se atributy ExecutableItem zobrazí v lore, nebo ne.
  * `hidePotionEffects`: Boolean hodnota, která určuje, zda se efekty lektvaru ExecutableItem zobrazí v lore, nebo ne. Ve verzích 1.20.5 a novějších použij hideAdditionalTooltip.
  *   hideAdditionalTooltip (dostupné pouze ve verzi 1.20.5++) 

      Nastavení pro zobrazení / skrytí efektů lektvarů, informací o knihách a ohňostrojích, tooltipů map, vzorů praporů a očarování očarovaných knih. Nahrazuje starý hidePotionEffects

  * `hideUsage`: Boolean hodnota, která určuje, zda se vlastní funkce Usage z pluginu ExecutableItem u samotného předmětu zobrazí v lore, nebo ne.
    * Usage můžeš zobrazit ručně pomocí placeholderu %usage%, který přidáš při úpravě lore.
  * `hideDye`: Boolean hodnota, která určuje, zda se barva barviva (#\<color>) ExecutableItem zobrazí v lore, nebo ne.
  * `hideArmorTrim`: Boolean hodnota, která určuje, zda se výzdoba brnění (armor trim) ExecutableItem zobrazí v lore, nebo ne.
  * `hidePlacedOn`: Boolean hodnota, která určuje, zda se NBT Tag „Can be placed on: \[...]“ ExecutableItem zobrazí v lore, nebo ne.
  * `hideDestroys`: Boolean hodnota, která určuje, zda se NBT Tag „Can destroy: \[...]“ ExecutableItem zobrazí v lore, nebo ne.
  * `hideToolTip`: Boolean hodnota, která určuje, zda je tooltip skrytý, nebo ne. (Dostupné pouze ve verzi 1.20.5++)
* Příklad:

```yaml
hiders:
  hideEnchantments: false
  hideUnbreakable: false
  hideAttributes: false
  hidePotionEffects: false
  hideAdditionalTooltip: false
  hideUsage: false
  hideDye: false
  hideArmorTrim: false
  hidePlacedOn: false
  hideDestroys: false
  hideToolTip: false
```

### Funkce Usage

Tato sekce vysvětluje, co je usage, a jeho funkce.

#### Usage

* Info: Usage je celočíselná hodnota uložená uvnitř tvého ExecutableItem, lze ji měnit pomocí usageModification uvnitř aktivátoru nebo pomocí příkazů. Není to ale jen uložená hodnota, je vytvořená tak, aby představovala „vlastní systém výdrže“ tvého ExecutableItem, což znamená, že pokud se usage nějak dostane na 0, tvůj předmět bude smazán.
* Příklad: 
  * Usage 1 neznamená, že předmět má výdrž jedna, jak jsme už vysvětlili, jde o vlastní systém výdrže. Vydrží tak dlouho, dokud usage nedosáhne 0. Pokud například přidáš k předmětu aktivátor s funkcí usageModification s hodnotou „-1“, jakmile se aktivátor jednou spustí, tvůj předmět zmizí.
  * Podle stejné myšlenky, pokud máme usage 1 a nemáme žádné aktivátory, které usage předmětu mění, náš předmět vydrží donekonečna, dokud ho opět nějak příkaz nebo nově přidaný aktivátor nezmění na hodnotu rovnou 0 nebo nižší, pak bude předmět smazán.
    * ```yaml
      usage: 1
      ```
  * Usage, jak jsme řekli, nepovažuj jen za systém výdrže, protože může i růst! Například pokud máme aktivátor, který má v usageModification místo záporné hodnoty kladnou, usage se po spuštění aktivátoru zvýší ^^
  * Pokud nechceš, aby se tvůj předmět ani zvyšoval, ani snižoval, tedy v zásadě tuto vlastní hodnotu nepoužívat, můžeš usage nastavit na -1.
    * ```yaml
      usage: -1
      ```

#### Usage limit <CustomTag type="premium" />

* Info: Celočíselná hodnota, která omezuje horní hranici, kterou může usage dosáhnout. (Hodnota nesmí být 0)
* Příklad: 

```yaml
usageLimit: 600 #Usage will not be able to go up more than this value, -1 to don't take it into account
```

#### Uses per day

* Info: Omezuje, kolikrát můžeš předmět použít každý den v reálném čase
* Příklad: 

```yaml
usePerDay:
  maxUsePerDay: 200 # -1 to ignore it
  messageIfMaxReached: '&4&l[ERROR] &c&oYou have reached the max use per day'
  cancelEventIfMaxReached: false
```

### Funkce Food <CustomTag type="version" version="1.20.5" />

* Info: Tato funkce ti umožňuje přizpůsobit nastavení jídla související s tvým ExecutableItem
  * `nutrition`: Celočíselná hodnota, která představuje množství „půl-jídla“, o které se hráč po snězení předmětu nasytí
    * Pro lepší pochopení: hráč má maximálně 20 nutrition, ve hře se zobrazuje jako 10 ikon hladu, přičemž každou ikonu lze rozdělit na 2.
  * `saturation`: Celočíselná hodnota, která představuje saturaci, kterou hráč po snězení předmětu získá.
  * `isMeat`: Boolean hodnota, díky které bude předmět považován za jídlo. Vynucuje se, což znamená, že pokud tuto hodnotu nastavíš na true, jakýkoli předmět, i ten, který nelze sníst, bude považován za jídlo, a bude tedy konzumovatelný.
  * `canAlwaysEat`: Boolean hodnota, která určuje, zda lze předmět sníst vždy, i když má hráč plný ukazatel jídla.
*  Příklad:

```yaml
foodFeatures:
  nutrition: 1
  saturation: 1
  isMeat: false
  canAlwaysEat: true
```

### Funkce Consumable <CustomTag type="version" version="1.21.4" />

* Info: Funkce související s konzumovatelnými předměty, umožňují přizpůsobit možnosti konzumace, jsou blízké funkci food.
  * `enable`: Boolean, který určuje zapnutí nebo vypnutí funkcí consumable
  * `animation`: ANIMATION\_TYPE, který se přehraje při jedení / konzumaci ExecutableItem
  * `sound`: SOUND, který se přehraje při jedení / konzumaci předmětu
  * `hasConsumeParticles`: Boolean hodnota, která určuje, zda předmět při snězení vypustí částice
  * `consumeSeconds`: Počet sekund, po které se předmět jí / konzumuje.
* Příklad:

```yaml
consumableFeatures:
  enable: true
  animation: SPYGLASS
  sound: ITEM.ARMOR.EQUIP_DIAMOND
  hasConsumeParticles: false
  consumeSeconds: 3
```

### Nastavení lektvaru

Zde můžeš přizpůsobit funkce lektvaru svého ExecutableItem, pokud je materiálem předmětu lektvar.

#### Potion color

* Info: Celé číslo MapInfo Color, které představuje barvu. Použij stránku jako [https://www.tydac.ch/color/](https://www.tydac.ch/color/), abys získal hodnotu MapInfo pro danou barvu.
* Příklad:

```yaml
potionFeatures:
  potionColor: 10265481
```

#### Potion type

* Info: Typ lektvaru (Potion Type), kterým má lektvar být. Je to jen vizuální funkce, neovlivňuje skutečné chování lektvaru. Seznam je dostupný zde [Typy lektvarů](https://hub.spigotmc.org/javadocs/spigot/org/bukkit/potion/PotionType.html)
* Příklad:

```yaml
potionFeatures:
  potionType: WIND_CHARGED
```

#### Potion effects

* Info: Zde můžeš vytvořit efekty lektvaru, které bude tvůj předmět mít
  * `potionEffectType`: Zvolený PotionEffectType, seznam je dostupný zde [Efekty lektvarů](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/potion/PotionEffectType.html)
  * `isAmbient: Boolean hodnota, která z lektvaru udělá ambientní, takže efekt lektvaru vytváří více průsvitných částic.
  * `duration`: Celočíselná hodnota v ticích (20 ticků = 1 sekunda), která představuje trvání efektu lektvaru.
  * `amplifier`: Celočíselná hodnota, která představuje úroveň / stupeň / sílu efektu lektvaru. Amplifier 0 znamená úroveň 1, amplifier 1 znamená úroveň 2 a tak dále.
  * `hasParticles`: Boolean hodnota, která zapíná nebo vypíná zobrazování částic efektu kolem hráče.
  * `hasIcon`: Boolean hodnota, která zapíná nebo vypíná zobrazování ikony efektu vpravo nahoře na obrazovce hráče.
* Příklad:

```yaml
potionFeatures:
  potionColor: 10265481
  potionType: FIRE_RESISTANCE
  potionEffects:
    pEffect0:
      isAmbient: false
      duration: 30
      potionEffectType: HEALTH_BOOST
      amplifier: 0
      hasParticles: false
      hasIcon: false
```

### Armor color

* Info: Pokud je tvůj ExecutableItem kožené brnění, můžeš zde vybrat hodnotu MapInfo Color, kterou získáš na tomto webu [https://www.tydac.ch/color/](https://www.tydac.ch/color/), a změnit tak barvu.
  * <CustomTag type="version" version="1.21.3" /> Na Paper je `armorColor` dostupné také u ostatních kusů brnění (helma, náprsník, kalhoty, boty z libovolného materiálu, brnění pro koně a vlka) a u elytry. Nastavuje jejich vanilla komponentu `dyed_color`, kterou vlastní modely (Nexo, ItemsAdder...) používají pro své odstíny: bez ní může být takový model neviditelný. `/ei create` zachová tuto barvu z předmětu ve tvé ruce.
* Příklad:

```yaml
armorColor: 7702341
```

### Nastavení hlav

Zde můžeš zvolit konfiguraci nastavení hlav, tedy vlastní hlavu z hodnoty hlavy hráče nebo z databáze.

#### Pokud nemáš plugin pro databázi hlav <CustomTag type="version" version="1.13" />

* Pokud chceš přidat vlastní hlavu pro 1.13++ bez pluginu s databází, postupuj takto:
  * Nastav materiál ExecutableItem na PLAYER\_HEAD
  * Navštiv stránku s vlastními hlavami, například tuto [https://minecraft-heads.com/custom-heads](https://minecraft-heads.com/custom-heads)
  *   Poté získej hodnotu (Value) hlavy\

      
  * Nyní tuto hodnotu zkopíruj a vlož ji do funkce headValue v ExecutableItems
  * Příklad:
  * ```yaml
    headValue: eyJ0ZXh0dXJlcyI6eyJTS0lOIjp7InVybCI6Imh0dHA6Ly90ZXh0dXJlcy5taW5lY3JhZnQubmV0L3RleHR1cmUvMTk4ZGY0MmY0NzdmMjEzZmY1ZTlkN2ZhNWE0Y2M0YTY5ZjIwZDljZWYyYjkwYzRhZTRmMjliZDE3Mjg3YjUifX19
    ```

#### Pokud máš plugin Head Database <CustomTag type="version" version="1.12" />

* Pokud chceš přidat vlastní hlavu pro 1.12++ a máš plugin head database, postupuj takto:
  * Otevři GUI svého pluginu a zjisti ID hlavy, kterou chceš
  * Poté ho vlož do funkcí hlavy do headDBID
  * Příklad:
  * ```yaml
    headDBID: 44328
    ```
* Zde jsou odkazy pro případ, že plugin nemáš a chceš ho.
  * Prémiová verze: [Head Database](https://www.spigotmc.org/resources/head-database.14280/)
  * Bezplatná verze: [Head DB](https://www.spigotmc.org/resources/headdb-head-menu-auto-update-free.84967/)

### whitelistedWorlds

* Info: Seznam řetězců s názvy světů, ve kterých chceš hráčům zabránit v používání ExecutableItem, nebo jim to naopak povolit.
* Příklad:

```yaml
whitelistedWorlds:
- ZombieSurvivalWorld_the_end # This allows the use of the EI in that world
- '!ApocalypseWorld' # Using ! Disables the use of the EI in that world
```

### Store item info

* Info: Boolean hodnota, která určuje, zda se informace ukládají přímo do předmětu. Aktuálně se ukládá funkce „owner“. Pokud tedy chceš používat placeholder %owner% nebo podmínky související s ownerem, musíš ji mít zapnutou.
* Příklad:

```yaml
storeItemInfo: false
```

### Funkce Owner

#### canBeUsedOnlyByTheOwner

* Info: Boolean hodnota, která určuje, zda může předmět používat pouze owner, nebo ne.
  * Funguje to jen tehdy, pokud je zapnuté store item info, aby měl předmět ownera.
* Příklad: 

```yaml
canBeUsedOnlyByTheOwner: false
```

#### cancelEventIfNotOwner

* Info: Boolean hodnota, která určuje, že pokud předmět nepoužívá owner, jsou všechny eventy zrušeny. To znamená, že pokud je aktivátor například PLAYER\_BREAK\_BLOCK a někdo, kdo není owner, se pokusí tento předmět použít, nebude moct rozbít žádný blok, protože všechny eventy budou zrušeny.
  * Funguje to jen tehdy, pokud je zapnuté store item info, aby měl předmět ownera.
* Příklad: 

```yaml
cancelEventIfNotOwner: false
```

#### onlyOwnerBlackListedActivators

* Info: Seznam ID aktivátorů tvého ExecutableItem, jde o blacklist, který vypíná zapnuté funkce canBeUsedOnlyByTheOwner, což znamená, že všechny zde uvedené ID aktivátorů, které míří na aktivátor ExecutableItem, bude moct používat kdokoli, i když je canBeUsedOnlyByTheOwner nastaveno na true.
  * Funguje to jen tehdy, pokud je zapnuté store item info, aby měl předmět ownera.
* Příklad: 

```yaml
onlyOwnerBlackListedActivators:
- activator0
- activator1
```

### cancelEventIfNoPermission

* Info: Boolean hodnota, která určuje, že pokud hráč nemá oprávnění (ei.item.\<id>) k použití předmětu, jsou všechny eventy zrušeny. To znamená, že pokud je aktivátor například PLAYER\_BREAK\_BLOCK a někdo, kdo nemá oprávnění tento předmět použít, se ho pokusí použít, nebude moct rozbít žádný blok, protože všechny eventy budou zrušeny.

```yaml
cancelEventIfNoPermission: true
```

### Keep item on death

* Info: Boolean hodnota, která určuje, zda si hráč po smrti předmět ponechá, nebo ne.
* Příklad: 

```yaml
keepItemOnDeath: true
```

:::info
Je kompatibilní s funkcí keepInventory ve WorldGuard i s vanilla gamerule keepInventory
:::

### Disable stack <CustomTag type="premium" />

* Info: Boolean hodnota, která určuje, zda se ExecutableItem může stackovat, nebo ne. Nastavení této funkce na true způsobí, že customStackSize tohoto předmětu bude 1.
* Příklad: 

```yaml
disableStack: true
```

### customStackSize <CustomTag type="premium" /> <CustomTag type="version" version="1.20.5" />

* Info: Celočíselná hodnota pro nastavení velikosti stacku tohoto předmětu. Přepíše aktuální velikost stacku.
* Pro lepší pochopení: vanilla diamond\_sword má velikost stacku 1, protože ho nelze stackovat, touto funkcí tuto hodnotu můžeš zvýšit. Naopak dirt má velikost stacku 64, ale tímto ji můžeš snížit, například na velikost stacku 20.
* Příklad: 

```yaml
customStackSize: 32
```

### Nastavení Variables

* Info: Variables jsou způsob, jak ukládat informace přímo do tvého ExecutableItem. Umožňují sledovat množství, ukládat pozice, vlastně můžeš uložit cokoli. Pomáhají vytvářet dynamické a přizpůsobitelné chování předmětů, tím myslíme, že variables ti umožňují vytvořit pro každý předmět jedinečné chování tak, že ukládají a sledují data specifická pro daný předmět. Můžeš například sledovat, kolikrát hráč určitý předmět použil nebo kolik hráčů s ním zabil.
  * `variableName`: Název proměnné, bude se používat jako reference pomocí %var\_\<name>% pro použití v lore, uvnitř příkazů atd. Tento název nesmí být „id“ ani „usage“ ani obsahovat mezery.
  * `type`: VariableType proměnné, může být následujících typů s příklady použití:
    * STRING: S tímto typem proměnné můžeš ukládat hodnoty STRING, například slova, čísla, písmena, znaky atd. Můžeš například uložit jméno posledního zasaženého hráče. Tento typ proměnné nepodporuje `variableModification(type:MODIFICATION)` zvyšování ani snižování hodnoty. Je statická, dokud ji nenahradí `variableModification(type:SET)`, který starou hodnotu přepíše.
    * NUMBER: S tímto typem proměnné můžeš ukládat hodnoty FLOAT, tedy čísla. Například pokud chceš ukládat počet rozbitých bloků, počet zabití, sledovat sekundy před tím, než se něco stane, atd. Tento typ proměnné podporuje `variableModification(type:MODIFICATION)` a `variableModification(type:SET)`.
    * LIST: Tato proměnná je typu seznam, který ukládá hodnoty STRING. Hodí se k uložení seznamu věcí, například ke sledování kliknutých bloků a jejich přidávání do tohoto seznamu, nebo k přidávání zabitých hráčů atd.
  * `isRefreshableClean`: Boolean hodnota, která zapíná refresh clean. Umožňuje přidávat vlastní řádky lore a nechat je při aktualizaci proměnné neodstraněné. Doporučujeme mít ji nastavenou na true.
  * `refreshTagDoNotEdit`: Automaticky generováno pluginem. Pomáhá správné funkci `isRefreshableClean`. Takže se jí prostě nedotýkej.
  * `papiParser`: Řetězcová hodnota, která obsahuje řetězec PlaceholderAPI, ve kterém je hodnota proměnné pro parsování. Jejím účelem je umožnit ti vkládat hodnoty proměnných do placeholderů PlaceholderAPI a zobrazovat výsledky v lore. 
    * Př.:
      * ID proměnné: `level`
      * Řetězcová hodnota papiParser: `%math_<VAR>*<VAR>%`
        * Řetězec `<VAR>` představuje aktuální hodnotu proměnné při parsování. Pokud chceš hodnotu umístit do více částí řetězce placeholderu PlaceholderAPI, stačí napsat `<VAR>` na místa, kde ji potřebuješ mít.
      * Řetězec placeholderu, který vložíš do lore: `%var_level_papi%`
* Příklad
  * ```yaml
    variables:
      var2:
        variableName: ThisVariableIsTypeIntegerAndICanDoModifications
        type: NUMBER
        default: 10.0
      var1:
        variableName: anotherVariable # This variable is type string
        type: STRING
        default: '' #It starts with no value, we can then change it from an activator or using commands
      var0:
        variableName: nameOfVariable
        type: LIST
        default:
        - value1
        - value2
        - '1'
        - '2'
    ```
* Další informace o ostatních typech proměnných najdeš na další stránce:
  * [Proměnné SCore](/tools-for-all-plugins-score/score-variables)

### Custom give first join features

* Info: Zde můžeš přizpůsobit funkci vydání předmětu, když se hráč poprvé připojí na server.
  * giveFirstJoin: Boolean hodnota, která určuje, zda je funkce zapnutá, nebo ne
  * giveFirstJoinAmount: Celočíselná hodnota, která určuje, kolik kusů tohoto ExecutableItem hráč dostane.
  * giveFirstJoinSlot: Slot, do kterého bude ExecutableItem hráči vydán.
* Příklad:

```yaml
giveFirstJoinFeatures:
  giveFirstJoin: false
  giveFirstJoinAmount: 1
  giveFirstJoinSlot: 0
```

### Funkce Item Recognition <CustomTag type="premium" />

* Info: Tato funkce umožňuje, aby se jiné předměty, které nejsou ExecutableItem, chovaly, jako by byly ExecutableItem, který upravuješ. V zásadě jde o práci s recognitions, což je seznam typů rozpoznání: pokud se jedno z nich shoduje mezi tvým ExecutableItem a jiným předmětem (i když to není ExecutableItem), funkce, které ExecutableItem má, bude mít i tento jiný předmět. Funguje to tak dlouho, dokud je rozpoznán podle požadavků daných recognitions.
  * Dostupné možnosti recognitions:
    * NAME:  Zapne rozpoznání pro všechny předměty, které se shodují s vlastním názvem ExecutableItem
    * MATERIAL: Zapne rozpoznání pro všechny předměty, které se shodují s materiálem ExecutableItem
    * LORE: Zapne rozpoznání pro všechny předměty, které se shodují s lore ExecutableItem
* Například pokud vytvoříš ExecutableItem diamantový krumpáč, který má aktivátor PLAYER\_RIGHT\_CLICK a v příkazech „SEND\_MESSAGE I am a pickaxe“, při každém kliknutí pravým tlačítkem se tato zpráva odešle do chatu Minecraftu. Pokud nyní zapneš item recognition, řekněme pro materiál, spustí tento aktivátor VŠECHNY diamantové krumpáče na serveru, a zpráva se tak zobrazí.
* Příklad: 

```yaml
recognitions:
- NAME
- MATERIAL  
- LORE 
```

* Ukázkové scénáře:
  * Pokud má EI předmět pouze item recognition `MATERIAL` a je to DIAMOND, všechny diamanty, které na serveru existují, se budou chovat jako tento EI předmět
  * Pokud má EI předmět pouze item recognition `NAME` a jmenuje se „\&dAngle“, pokud se pokusíš použít libovolný předmět s názvem „\&dAngle“, bude se chovat jako původní EI předmět. ALE pokud by název byl „\&eAngle“ nebo jiný, nebude to fungovat.
  * Pokud má EI předmět pouze item recognition `LORE`, předmět se bude chovat jako EI jen tehdy, pokud má PŘESNĚ stejné barevné kódy na řádcích lore a každé velké a malé písmeno a znak je shodný.
  * Pokud má EI předmět pouze item recognition `MATERIAL` a `NAME`, musí mít předměty PŘESNĚ stejný NÁZEV a MATERIÁL jako EI předmět, aby byly považovány za EI předmět.
* Měj na paměti, že pokud má jeden z tvých ExecutableItems zapnuté item recognitions na MATERIAL, neměl bys používat další item recognitions založené na MATERIAL u jiného ExecutableItem se stejným MATERIAL. Důvodem je, že pokud existují 2 ExecutableItems s povoleným rozpoznáním MATERIAL a oba jsou DIAMOND\_BLOCK, bude mít největší prioritu pouze ten první v abecedním pořadí, pokud někdo spustí DIAMOND\_BLOCK.

## Funkce Use cooldown <CustomTag type="version" version="1.21.2" /> <CustomTag type="premium" />

* Info: Funkce, která přidává předmětu cooldown použití ve vanilla stylu, podobný cooldownu u ender pearls nebo chorus fruit.
  * `cooldownGroup`: Řetězcová hodnota, která definuje skupinu cooldownu. Předměty se stejnou skupinou cooldownu sdílejí stejný cooldown. Musí být malými písmeny a dodržovat formát NamespacedKey (např. „mygroup“ nebo „namespace:mygroup“)
  * `vanillaUseCooldown`: Celočíselná hodnota, která představuje délku cooldownu v sekundách
* Oba klíče jsou v kořeni configu předmětu (ne v sekci)
* Příklad:

```yaml
cooldownGroup: "custom_weapon_group"
vanillaUseCooldown: 5
```

:::info
Tento cooldown se liší od systému cooldownu aktivátorů. Je to vanilla cooldown Minecraftu, který během doby cooldownu zobrazuje předmět v hotbaru jako „zašedlý“.
:::


## V závislosti na typu předmětu

### Funkce Container

* Info: Zde můžeš přizpůsobit funkce kontejneru, pokud je blok kontejnerem, například truhla nebo barel.
  * `isLocked`: Boolean hodnota, která určuje, zda je kontejner zamčený, nebo ne
  * `lockedName`: Řetězcová hodnota, která představuje název klíče, pokud je kontejner zamčený. Je to funkce Minecraftu: pokud máš předmět se stejným názvem jako lockedName, budeš moct truhlu otevřít, jinak ne.
  * `containerContent`: Seznam materiálů uvnitř kontejneru po položení ve formátu slot:\<slot>;\<material>
* Příklad:

```yaml
containerFeatures:
  isLocked: true
  lockedName: thisIsTheKey
  containerContent:
  - slot:0;minecraft:loom
```

### Tool Rules <CustomTag type="version" version="1.20.5" />

Info: Zde můžeš nastavit pravidla nástrojů.

#### Enable

* Info: Boolean hodnota pro výběr, zda jsou Tool Rules zapnuté, nebo ne.
* Příklad:

```yaml
toolRules:
  enable: true
```

#### Default mining speed

* Info: Float hodnota pro nastavení výchozí rychlosti těžení ExecutableItem.
* Příklad:

```yaml
toolRules:
  enable: true
  defaultMiningSpeed: 1.0
```

#### Damage per block break

* Info: Celočíselná hodnota, kterou nastavíš výdrž, která se odečte poté, co ExecutableItem rozbije blok. 
* Příklad:

```yaml
toolRules:
  enable: false
  damagePerBlock: 1
```

#### Specific tool rules

* Info: Můžeš zvolit rychlost těžení a to, zda blok něco vypustí, pro určité bloky s ExecutableItem, a tím nástroj přizpůsobit.
  * `miningSpeed`: Float hodnota pro nastavení rychlosti těžení ExecutableItem pro vybrané bloky v pravidle nástroje.
  * `correctForDrops`: Boolean hodnota, která určuje, zda blok při použití ExecutableItems něco vypustí, nebo ne.
  * `blocks`: Seznam BLOCKS, na které se pravidla nástroje aplikují.
* Příklad:

```yaml
toolRules:
  toolRule0: #ID Of this tool rule, you can add as many as you want
    miningSpeed: 1.0
    correctForDrops: true
    blocks:
    - STONE
  enable: true
```

### chargedProjectiles

* Info: Funkce, která umožňuje mít již nabité projektily, pokud je ExecutableItem kuše a je vydán hráči.
  * Formát materiálu musí být `minecraft:<id>`. Zatím podporuje vanilla předměty.
* Příklad:

```yaml
material: CROSSBOW
chargedProjectiles:
- minecraft:arrow
```

### bundleContent

* Info: Funkce, která umožňuje mít již vložený obsah, pokud je ExecutableItems bundle (sáček) a je vydán hráči.
  * Formát materiálu musí být `minecraft:<id>`. Zatím podporuje vanilla předměty.
* Příklad:

```yaml
material: BUNDLE
bundleContent:
- minecraft:stone
- minecraft:dirt
```

### Firework features

* Info: Funkce, která umožňuje mít přizpůsobené funkce ohňostroje, pokud je ExecutableItems ohňostroj.
* Příklad:

```yaml
fireworkFeatures:
  lifeTime: 1
  fireworkExplosions:
    explosion_0:
      colors:
      - BLUE
      fadeColors:
      - RED
      type: BALL_LARGE
      hasTrail: true
      hasTwinkle: true
    explosion_1:
      colors:
      - GREEN
      fadeColors: []
      type: CREEPER
      hasTrail: true
      hasTwinkle: true
```

Pro barvy můžeš použít buď běžné [názvy barev](https://hub.spigotmc.org/javadocs/spigot/org/bukkit/ChatColor.html)  nebo `RGB-<0-255>-<0-255>-<0-255>`

### Funkce Spawner <CustomTag type="version" version="1.20.5" />

* Info: Funkce, která umožňuje vytvářet vlastní spawnery pomocí ExecutableItems
* Nastavení:
  * `spawnCount`: Určuje, kolik entit se objeví při každém spawnu
  * `spawnDelay`: Určuje zpoždění prvního spawnu po položení spawneru (v ticích, 20 ticků = 1 sekunda)
  * `spawnRange`: Dosah spawnu
  * `requiredPlayerRange`: Určuje, v jaké maximální vzdálenosti musí hráč být, aby se spawner aktivoval
  * `minSpawnDelay`: Minimální zpoždění mezi jednotlivými spawny  (v ticích, 20 ticků = 1 sekunda)
  * `minSpawnDelay`: Maximální zpoždění mezi jednotlivými spawny  (v ticích, 20 ticků = 1 sekunda)
  * `maxNearbyEntities`: Maximální počet entit kolem spawneru
  * `addSpawnerNbtToItem`: Zda se do předmětu přidá, nebo nepřidá tag komponent spawneru (je lepší nechat false). Když je false, plugin přidá tagy až při položení spawneru.
  * `potentialSpawns`: Určuje potentialSpawns tvého spawneru s váhou

:::tip
Je lepší nejprve vytvořit spawner v [MCStaker](https://mcstacker.net/?cmd=give), poté si ho dát ve hře, držet ho v ruce a použít /ei create.\
Funkce spawneru se automaticky naimportují do tvých ExecutableItems.
:::

* Příklad:

```yaml
spawnerFeatures:
  spawnCount: 4
  spawnDelay: 20
  spawnRange: 4
  requiredPlayerRange: 16
  minSpawnDelay: 200
  maxSpawnDelay: 800
  maxNearbyEntities: 6
  potentialSpawns:
  # {THE ENTITY};the weight for this SpawnerEntry, when added to a spawner entries with higher weight will spawn more often.
  - '{BlockState:{Name:"minecraft:diorite"},id:"minecraft:falling_block"};1' 
  - '{id:"minecraft:chicken"};1' 
  addSpawnerNbtToItem: false
```

### Funkce Instrument <CustomTag type="version" version="1.20.5" />

* Info: Funkce, která ti umožňuje přizpůsobit zvuk kozího rohu u předmětů. Tato funkce funguje pouze u předmětů s materiálem GOAT_HORN.
  * `enable`: Boolean hodnota, která zapíná nebo vypíná funkce instrumentu
  * `instrument`: Zvuk hudebního nástroje, který se přehraje při použití kozího rohu. [Hudební nástroje](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/MusicInstrument.html)
* Příklad:

```yaml
material: GOAT_HORN
instrumentFeatures:
  enable: true
  instrument: DREAM_GOAT_HORN
```

### Funkce Weapon <CustomTag type="version" version="1.21.5" /> <CustomTag type="paper" />

* Info: Funkce, která ti umožňuje nastavit bojová nastavení specifická pro zbraně u předmětů.
  * `enable`: Boolean hodnota, která zapíná nebo vypíná funkce zbraně
  * `disableBlockingTime`: Celočíselná hodnota, která představuje, jak dlouho (v sekundách) bude štít cíle po zásahu touto zbraní vypnutý
  * `damagePerAttack`: Celočíselná hodnota, která představuje poškození výdrže, které tato zbraň utrpí při každém útoku (výchozí: 5)
* Příklad:

```yaml
weaponFeatures:
  enable: true
  disableBlockingTime: 3
  damagePerAttack: 2
```


### Funkce Blocks attacks <CustomTag type="version" version="1.21.5" /> <CustomTag type="paper" />

* Info: Funkce, která ti umožňuje nastavit, jak předměty blokují útoky, podobně jako štíty. Díky tomu může libovolný předmět blokovat poškození.
  * `enable`: Boolean hodnota, která zapíná nebo vypíná funkce blokování útoků
  * `blockDelay`: Celočíselná hodnota, která představuje zpoždění v sekundách, než může předmět po použití znovu blokovat
  * `blockSound`: Zvuk, který se přehraje při úspěšném zablokování útoku
  * `disableSound`: Zvuk, který se přehraje, když je blokování vypnuto (po přemožení)
  * `disableCooldownScale`: Hodnota double (násobitel) určující, jak dlouho trvá vypnutí blokování po přemožení (výchozí: 1.0)
  * `damageReductions`: Seznam konfigurací snížení poškození, které určují, o kolik se poškození sníží podle typu poškození
  * `bypassedBy`: Typ poškození, který toto blokování zcela obchází
* Příklad:

```yaml
blockAttacksFeatures:
  enable: true
  blockDelay: 1
  blockSound: ITEM_SHIELD_BLOCK
  disableSound: ITEM_SHIELD_BREAK
  disableCooldownScale: 1.5
  damageReductions:
    reduction_0:
      baseDamageBlocked: 2.0
      factorDamageBlocked: 0.5
      horizontalBlockingAngle: 90.0
      damageTypes:
      - ARROW
      - MOB_ATTACK
    reduction_1:
      baseDamageBlocked: 1.0
      factorDamageBlocked: 0.25
      horizontalBlockingAngle: 180.0
      damageTypes:
      - EXPLOSION
  bypassedBy: VOID
```

#### Konfigurace Damage Reduction

Každý záznam snížení poškození má tato nastavení:
* `baseDamageBlocked`: Základní množství zablokovaného poškození (pevné snížení)
* `factorDamageBlocked`: Procento zablokovaného poškození (0.5 = snížení o 50 %)
* `horizontalBlockingAngle`: Úhel ve stupních, ze kterého lze útoky blokovat (90 = přední čtvrtina, 180 = přední polovina, 360 = všechny směry). Musí být větší než 0.
* `damageTypes`: Seznam typů poškození, na které se toto snížení vztahuje. Dostupné typy najdeš v [Damage Types](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/damage/DamageType.html).

:::tip
Pomocí této funkce můžeš vytvářet vlastní „štíty“ z různých materiálů. Například můžeš vytvořit knihu, která blokuje magické poškození, nebo diamant, který blokuje fyzické útoky!
:::
