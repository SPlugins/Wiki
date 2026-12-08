---
description: >-
  Zjisti, jak v ExecutableItems nastavit omezení a odolnosti předmětů: globální
  i individuální, například zákaz zahazování nebo vložení do kovadliny.
source_hash: bf6b77f864065099
translated_at: '2026-12-08T14:40:40.869Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
# Omezení/odolnosti předmětů

Na této stránce se dozvíš o omezeních předmětů a některých odolnostech. Umožní ti upravit chování předmětu v určitých situacích.

## Globální omezení

* Info: Pokud chceš přidat některé z omezení předmětů ke všem předmětům, které jsi v pluginu vytvořil, můžeš konfiguraci požadovaných omezení přidat do souboru config.yml pluginu.
* Příklad: Chci přidat omezení zakazující použití kovadliny a brusného kamene ke všem ExecutableItems, které už existují i které teprve vzniknou


```yaml
# ----------------------------------
# -
#       ExecutableItems
# -
#         By: Ssomar
# -
# ----------------------------------
# -
# WIKI HERE : https://splugins.net/docs/executableitems/information-ei
# DISCORD HERE : https://discord.com/invite/TRmSwJaYNv
# -

## Start of default config features
pickup-limit: -1
disable-world: [ ]
premium-enable-cooldown-for-op: true #Premium only
checkVersionMsg: true
disableTestItems: false # If you have a big server with a lot of players, it's recommended to turn this option on true
silentEIGive: false
silentMessagePreventionErrorHeadDBError: false
disableBackup: false #<- Backup your items config at each start / reload of the server
deleteBackupsAfterDays: 7 #<- It will deletes backups older than this number of days
## End of default config features
## 
## Start for manually added restrictions to apply on all ExecutableItems
restrictions:
  cancel-anvil: true
  cancel-grind-stone: true
## End for manually added restrictions to apply on all ExecutableItems
```


## Individuální omezení

V této sekci se dozvíš, jak přidat individuální omezení pouze pro ExecutableItem, který právě upravuješ.

### Zrušení zahození předmětu

* Info: Boolean hodnota, která hráči zabrání zahodit executable item.
* Poznámka: pokud se předmět nemůže vrátit do inventáře (například byl na kurzoru, když se inventář zavřel, a všechny sloty jsou plné), zahození se povolí, místo aby byl předmět smazán.
* Příklad:

```yaml
restrictions:
  cancel-item-drop: true
```

### Zrušení umístění bloku na zem.

* Info: Boolean hodnota, která hráči zabrání umístit Executable Items na zem v případě, že je předmět blok.
* Příklad:

```yaml
restrictions:
  cancel-item-place: true
```

### Zrušení použití předmětu v jakýchkoli receptech na pracovním stole

* Info: Boolean hodnota, která hráči zabrání vyrábět s ExecutableItem vanilla recepty.
* Příklad:

```yaml
restrictions:
  cancel-item-craft: true
```

### Zrušení použití předmětu pouze ve vanilla receptech, bez ovlivnění vlastních

* Info: Boolean hodnota, která hráči zabrání vyrábět s ExecutableItem vanilla recepty, ale předmět lze stále použít ve vlastních receptech.
* Příklad:

```yaml
restrictions:
  cancel-item-craft-no-custom: true
```

### Zrušení interakce pro zdobení minecraftových nádob

* Info: Boolean hodnota, která hráči zabrání vkládat ExecutableItems do zdobených nádob.
* Příklad:

```yaml
restrictions:
  cancel-decorated-pot: true
```

### Zrušení umístění předmětu na polici

* Info: Boolean hodnota, která hráči zabrání umístit ExecutableItem na polici (Minecraft 1.21.9+, všechny druhy dřeva).
  * Hodí se pro předmět, který se sám vrací přes své aktivátory (například „nekonečný“ kbelík s vodou): bez tohoto omezení předmět položený na polici na ní zůstane, zatímco aktivátor dá hráči nový.
* Příklad:

```yaml
restrictions:
  cancel-shelf: true
```

### Zrušení vkládání předmětu do úložiště

* Info: Boolean hodnota, která hráči zabrání vložit ExecutableItem do následujících bloků:
  * Chest
  * Ender Chest
  * Trapped Chest
  * Barrel
  * Shulker Box
* Příklad: (Tato funkce nefunguje v creative)

```yaml
restrictions:
  cancel-deposit-in-chest: true
```

### Zrušení vkládání předmětu do pece

* Info: Boolean hodnota, která hráči zabrání vložit ExecutableItem do následujících bloků:
  * Furnace
  * Blast Furnace
  * Smoker
* Příklad: (Tato funkce nefunguje v creative)

```yaml
restrictions:
  cancel-deposit-in-furnace: true
```

### Zrušení spálení předmětu v ohni a lávě

* Info: Boolean hodnota, která zabrání spálení ExecutableItem v ohni nebo lávě.
* Příklad:

```yaml
restrictions:
  cancel-item-burn: true
```

### Zrušení smazání předmětu kvůli interakci s kaktusem

* Info: Boolean hodnota, která zabrání smazání ExecutableItem při dotyku s blokem kaktusu.
* Příklad:

```yaml
restrictions:
  cancel-item-delete-by-cactus: true
```

### Zrušení smazání předmětu při zásahu bleskem

* Info: Boolean hodnota, která zabrání smazání ExecutableItem, když do něj udeří blesk.
* Config: `cancel-item-delete-by-lightning: true`
* Příklad:

```yaml
restrictions:
  cancel-item-delete-by-lightning: true
```

### Zrušení očarování předmětu

* Info: Boolean hodnota, která zabrání očarování předmětu.
* Příklad:

```yaml
restrictions:
  cancel-enchant: true
```

### Zrušení vložení předmětu do kovadliny

* Info: Boolean hodnota, která hráči zabrání vložit ExecutableItem do kovadliny. Tím se zabrání i jeho umístění, takže nelze předmět ani přejmenovat či očarovat.
* Příklad:

```yaml
restrictions:
  cancel-anvil: true
```

### Zrušení přejmenování pomocí kovadliny

* Info: Boolean hodnota, která hráči zabrání přejmenovat ExecutableItem pomocí kovadliny.
* Příklad:

```yaml
restrictions:
  cancel-rename-anvil: true
```

:::tip
Předmět, který se v kovadlině opraví nebo očaruje **bez přejmenování**, si díky [keepNameInAnvil](/executableitems/configurations/general-configuration#keepnameinanvil) (ve výchozím nastavení zapnuto) zachová své barevné / gradientní jméno. Tato volba patří do `plugins/ExecutableItems/config.yml`, ne do souboru předmětu.
:::

### Zrušení očarování pomocí kovadliny

* Info: Boolean hodnota, která hráči zabrání očarovat ExecutableItem pomocí kovadliny.
* Příklad:

```yaml
restrictions:
  cancel-enchant-anvil: true
```

### Zrušení interakce předmětu s koněm/mulou/lamou

* Info: Boolean hodnota, která zabrání interakci ExecutableItems s koňmi/mulami/lamami. Zakáže to i úložiště.
* Příklad:

```yaml
restrictions:
  cancel-horse: true
```

### Zrušení konzumace/snězení předmětu

* Info: Boolean hodnota, která hráči zabrání spotřebovat nebo sníst ExecutableItem.
* Příklad:

```yaml
restrictions:
  cancel-consumption: true
```

### Zrušení použití předmětu v bloku crafter

* Info: Boolean hodnota, která hráči zabrání vložit ExecutableItems do bloku crafter.
* Config: `cancel-crafter: false`

```yaml
restrictions:
  cancel-crafter: true
```

### Omezení zamknutí v inventáři

* Info: Boolean hodnota, která způsobí, že ExecutableItem zůstane ve slotu, kde je, a hráč s ním nemůže nijak pohnout.
* Příklad (Tato funkce nefunguje v creative)

```yaml
restrictions:
  locked-in-inventory: true
```

### Zrušení interakcí nástroje

* Info: Boolean hodnota, která hráči zabrání použít interakce nástroje spouštěné ExecutableItem. Např. (pravý klik na blok sekerou pro oloupání kůry, použití motyky na zorání bloku trávy)
* Příklad:

```yaml
restrictions:
  cancel-tool-interactions: true
```

### Zrušení umístění předmětu do rámu na předměty

* Info: Boolean hodnota, která hráči zabrání vložit ExecutableItem do rámu na předměty.
* Příklad:

```yaml
restrictions:
  cancel-item-frame: true
```

### Zrušení interakce s kovářským stolem

* Info: Boolean hodnota, která hráči zabrání vložit ExecutableItem do kovářského stolu.
* Příklad:

```yaml
restrictions:
  cancel-smithing-table: true
```

### Zrušení interakce s brusným kamenem

* Info: Boolean hodnota, která hráči zabrání vložit ExecutableItem do brusného kamene.
* Příklad:

```yaml
restrictions:
  cancel-grind-stone: true
```

### Zrušení interakce s kamenařskou pilou

* Info: Boolean hodnota, která hráči zabrání vložit ExecutableItem do kamenařské pily.
* Příklad:

```yaml
restrictions:
  cancel-stone-cutter: true
```

### Zrušení interakce s varným stojanem

* Info: Boolean hodnota, která hráči zabrání vložit ExecutableItem do varného stojanu.
* Příklad:

```yaml
restrictions:
  cancel-brewing: true
```

### Zrušení interakce s majákem

* Info: Boolean hodnota, která hráči zabrání vložit ExecutableItem do majáku.
* Příklad:

```yaml
restrictions:
  cancel-beacon: true
```

### Zrušení interakce s kartografickým stolem

* Info: Zabrání hráči vložit ExecutableItem do kartografického stolu.
* Příklad:

```yaml
restrictions:
  cancel-cartography: true
```

### Zrušení interakce s kompostérem

* Info: Boolean hodnota, která hráči zabrání vložit ExecutableItem do kompostéru.
* Příklad:

```yaml
restrictions:
  cancel-composter: true
```

### Zrušení interakce s dispenserem.

* Info: Boolean hodnota, která hráči zabrání vložit ExecutableItem do bloku dispenseru.
* Příklad:

```yaml
restrictions:
  cancel-dispenser: true
```

### Zrušení interakce s dropperem

* Info: Boolean hodnota, která hráči zabrání vložit ExecutableItem do bloku dropperu.
* Příklad:

```yaml
restrictions:
  cancel-dropper: true
```

### Zrušení interakce s násypkou

* Info: Boolean hodnota, která hráči zabrání vložit předměty ExecutableItem do násypky. To znamená ponechání předmětu uvnitř kontejneru násypky. Nebrání to vstupu předmětu do násypky, pokud je zahozen na její horní stranu.
* Příklad:

```yaml
restrictions:
  cancel-hopper: true
```

### Zrušení interakce s pultem

* Info: Boolean hodnota, která hráči zabrání vložit ExecutableItem do bloku pultu.
* Příklad:

```yaml
restrictions:
  cancel-lectern: true
```

### Zrušení interakce s vesničanem obchodníkem

* Info: Boolean hodnota, která hráči zabrání vložit ExecutableItem do obchodu s vesničanem/obchodníkem.
* Příklad:

```yaml
restrictions:
  cancel-merchant: true
```

### Zrušení prohození předmětů mezi rukama

* Info: Boolean hodnota, která hráči zabrání prohodit předměty z jedné ruky do druhé. Obvykle pomocí klávesy F na klávesnici pro „Swap items with offhand“.
* Příklad:

```yaml
restrictions:
  cancel-swap-hand: true
```

### Zrušení interakce s rohem

* Info: Boolean hodnota, která hráči zabrání zahrát na roh, pokud je ExecutableItem roh.
* Příklad:

```yaml
restrictions:
  cancel-horn: true
```

### CANCEL ARMOR STAND

* Info: Zabrání hráči umístit ExecutableItem na stojan na zbroj.
* Příklad:

```yaml
restrictions:
  cancel-armorstand: true
```

### CANCEL SPAWNER

* Info: Zabrání hráči použít spawn egg ExecutableItem na spawneru jeho vanilla způsobem.
* Příklad:

```yaml
restrictions:
  cancel-spawner: true
```

### CANCEL PLACE IN BUNDLE

* Info: Zabrání hráči vložit ExecutableItem do sady.
* Příklad:

```yaml
restrictions:
  cancel-place-in-bundle: true
```
