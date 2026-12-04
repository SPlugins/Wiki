---
description: >-
  Daftar lengkap fitur blok ExecutableBlocks: pengaturan dasar, container,
  furnace, hopper, beehive, display, dan opsi lainnya untuk blok Anda.
source_hash: 38e8949ad82d8da7
translated_at: '2026-12-04T21:39:03.014Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
import CustomTag from '@site/src/components/CustomTag';

# Fitur Blok

Fitur premium ditandai dengan tag: <CustomTag type="premium" />


## Aktivator

* Fitur yang sangat penting yang memungkinkan Anda menambahkan kemampuan pada blok Anda
* Wiki khusus untuk fitur ini: [Daftar Aktivator EB](/executableblocks/configurations/activator-configuration/list-of-the-activators.md) dan [Fitur Aktivator EB](/executableblocks/configurations/activator-configuration/activators-features.md)


## Pengaturan Dasar

### CreationType

* Cara untuk membuat EB
  * BASIC\_CREATION
  * DISPLAY\_CREATION
  * IMPORT FROM EI
  * IMPORT FROM ITEMSADDER
  * IMPORT FROM NEXO
  * IMPORT FROM ORAXEN

### MATERIAL

* Info: Item Minecraft dasar dari executable block. [Material](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/Material.html)
  * Info tambahan: Item tersebut harus berupa blok yang dapat ditempatkan.

```yaml
material: DIRT
```

:::info
Spawner juga didukung! Jadi, jika Anda ingin menentukan tipe untuk spawner Anda, tambahkan:

`spawnerType: CHICKEN`

[Daftar EntityType](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/entity/EntityType.html)
:::


### DISPLAYNAME

* Info: Nama dari blok
* Contoh: 

```yaml
name: '&cEpic Sword'
```

### LORE

* Info: Lore dari blok
* Contoh:

```yaml
lore:
- §6>> §e----------- §6<<
- §aClick on this block
- §awhen it is placed !
- §aand see the custom structures !
- §6>> §e----------- §6<<
```

* Placeholder yang dapat Anda gunakan di lore: %player%, [%usage%](block-features.md#hide-usage-1.14+), dll.

### DROP BLOCK IF IT IS BROKEN

* Info: Apakah Anda ingin Executable Block Anda dapat diperoleh dengan cara dihancurkan atau tidak
* Contoh: 

```yaml
dropBlockIfItIsBroken: true
```

* Wajib: TIDAK (Default: true)

### DROP BLOCK IF IT IS BURNS

* Info: Apakah Anda ingin Executable Block Anda dapat diperoleh dengan cara dihancurkan atau tidak
* Contoh: 

```yaml
dropBlockWhenItBurns: true
```

* Wajib: TIDAK (Default: true)

### DROP BLOCK WHEN IT EXPLODES

* Info: Apakah Anda ingin Executable Block Anda dapat diperoleh ketika dihancurkan oleh ledakan apa pun
* Contoh:

```yaml
dropBlockWhenItExplodes: true
```

* Wajib: TIDAK (Default: true)

### DROP TYPE

* Info: Pilih tipe drop yang akan dimiliki oleh blok EB
* Tipe drop:
  * IN\_THE\_INVENTORY
  * ON\_THE\_GROUND

### ONLY BREAKABLE WITH EI

* Info: Persyaratan untuk setidaknya memegang Executable Item yang dibutuhkan di tangan utama atau tangan kedua agar dapat menghancurkan executable block
* Contoh:

```yaml
onlyBreakableWithEI:
- firework
```

* Wajib: TIDAK (Default: kosong)

### CANBEMOVED

* Info: Apakah blok dapat dipindahkan menggunakan piston atau tidak.
* Contoh:

```yaml
canBeMoved: false
```

### EXECUTABLE ITEMS ID

* Info: Pada dasarnya ini adalah opsi yang memungkinkan Anda menyinkronkan executable block Anda dengan sebuah executable item.
  * Info tambahan: Executable block menyalin nama, material, dan lore dari executable item, jadi ketika Anda mencoba mengedit nama, material, atau lore dari eb, tidak akan ada yang berubah. Anda harus mengedit nama, material, dan lore dari ei agar perubahan pada eb berlaku
* Contoh: 

```yaml
executableItem: hack
```

* Wajib: TIDAK

## Fitur Title <CustomTag type="premium" />

Pada Minecraft 1.20.4 ke atas, title adalah text display bawaan game: tidak diperlukan plugin hologram. Untuk menggunakan [DecentHolograms](https://www.spigotmc.org/resources/96927/), [HolographicDisplays](https://dev.bukkit.org/projects/holographic-displays) atau [CMI](https://www.spigotmc.org/resources/3742/) sebagai gantinya, atur `hologramsPlugin` di [config SCore](/tools-for-all-plugins-score/score/general-config.md). Pada versi yang lebih lama, salah satu dari ketiga plugin ini diperlukan.

### ACTIVE TITLE 

* Info: Apakah hologram title diaktifkan atau tidak
* Contoh:

```yaml
activeTitle: false
```

* Wajib: TIDAK

### TITLE NAME 

* Info: Teks yang ditampilkan pada hologram
* Contoh: 

```yaml
title: '&7&oDefault title'
```

* (Dengan HolographicDisplay) Anda dapat menampilkan item pada title dengan tipe ITEM::MATERIAL

```yaml
title: 
- '&7&oDefault title'
- 'ITEM::DIAMOND'
```

* Wajib: TIDAK

### TITLE ADJUSTMENT 

* Info: Seberapa tinggi atau rendah penyesuaian ketinggian hologram title
* Contoh:

```yaml
titleAdjustment: 0.5
```

* Wajib: TIDAK
  * Info tambahan: Angka positif untuk ke atas, angka negatif untuk ke bawah

```yaml
titleFeatures:
  # Active the title
  activeTitle: true
  # The title
  title:
   - Hello
   - &6It's support color
   - and %placeholder%
  titleAdjustment: 0.5
```

## Pengaturan Penggunaan Kustom

#### USAGE

* Info: Nilai yang menentukan berapa kali blok dapat digunakan. Sebagian besar digunakan untuk fungsi modifikasi usage pada aktivator.
* Contoh: 

```yaml
usage: 0
```

Untuk penggunaan blok tanpa batas:

```yaml
usage: -1
```

* Wajib: TIDAK (Default: 0)

:::info
usage: 0 sama dengan usage:1, tetapi teks "Remaining use:..." tidak akan ditampilkan di lore.
:::

## Fitur Container

:::info
Filter item mendukung tag `{CUSTOMODELDATA:X}` dengan benar, sehingga Anda dapat membuat hopper yang hanya mengambil item dengan tekstur tertentu
:::

### whitelistMaterials

* Di sini Anda dapat menambahkan daftar material yang dapat ditempatkan di dalam blok Anda

```
containerFeatures:
  whitelistMaterials:
  - DIRT
```

### blacklistMaterials

* Di sini Anda dapat menambahkan daftar material yang tidak dapat ditempatkan di dalam blok Anda

```
containerFeatures:
  blacklistMaterials:
  - STONE
```

:::info
Pada kasus HOPPER, whitelist dan blacklist membatasi item yang dapat disedot oleh hopper.
:::

### isLocked

* Apakah container terkunci atau tidak

### lockedName

* Jika terkunci, Anda harus memilih nama dari kunci

```
containerFeatures:
  isLocked: true
  lockedName: ThisIsMyKey
```

### inventoryTitle

* Judul inventory dari container 

```
containerFeatures:
  inventoryTitle: INVENTORY TITLE
```

## Fitur Furnace <CustomTag type="premium" />

### furnaceSpeed

* Memungkinkan Anda menyesuaikan kecepatan furnace Anda.
* Contoh:

```
furnaceFeatures:
  furnaceSpeed: 2.0
```

:::info
Default -> 1

2 kali kecepatan default -> 2

Setengah kecepatan default -> 0.5
:::

### infiniteFuel

* Membuat blok tidak membutuhkan bahan bakar untuk berjalan

```
furnaceFeatures:
  infiniteFuel: true
```

### infiniteVisualLit

* Membuat blok terlihat menyala

```
furnaceFeatures:
  infiniteVisualLit: true
```

### fortuneMultiplier

* Pengali dari hasil.

```
furnaceFeatures:
  fortuneMultiplier: 5
```

:::info
Nilainya bisa negatif untuk mengurangi item dari penyimpanan hasil.
:::

### fortuneChance

* Peluang fortune diterapkan

```
furnaceFeatures:
  fortuneChance: 0.95
```

## Fitur Directional

### forceBlockFaceOnPlace

* Memaksa blok ditempatkan menghadap ke arah tertentu
* Contoh:

```
directionalFeatures:
  forceBlockFaceOnPlace: true
```

### blockFaceOnPlace

* Mengatur sisi dari blok ketika ditempatkan
* Contoh:

```
directionalFeatures:
  forceBlockFaceOnPlace: true
  blockFaceOnPlace: NORTH
```

:::info
`blockFaceOnPlace` hanya diterapkan ketika `forceBlockFaceOnPlace` bernilai `true`. Tanpa itu, blok mempertahankan arah saat ditempatkan. Opsi-opsi ini hanya memutar blok directional (blok yang memiliki `facing`).

Perintah [/eb place](/executableblocks/commands-and-permissions#place-an-eb-at-a-specific-position) juga dapat menerima arah, yang lebih diutamakan daripada opsi-opsi ini.
:::

## Fitur Beehive <CustomTag type="version" version="1.15" /> {#beehive-features}

Mengisi sebelumnya sebuah beehive atau bee nest saat ditempatkan. Hanya untuk ExecutableBlocks yang materialnya `BEEHIVE` atau `BEE_NEST` (dibuat dengan `BASIC_CREATION` atau `IMPORT_FROM_EXECUTABLE_ITEMS`), opsi ini tidak berpengaruh pada blok lainnya. Di editor dalam game, tombolnya hanya muncul untuk kedua material ini.

Kedua opsi bersifat opsional: ketika tidak ada yang diatur, blok tidak dimodifikasi dan tidak ada yang ditulis di config.

### honeyLevel

* Info: Level madu dari blok yang ditempatkan, dari `0` (kosong) hingga `5` (penuh, madu dapat dipanen). Tidak diatur: level madu tidak dimodifikasi.

### bees

* Info: Jumlah lebah yang dimasukkan ke dalam blok yang ditempatkan. Tidak diatur atau `0`: tanpa lebah. Sebuah sarang menampung 3 lebah secara default, lebah tambahan tidak akan ditambahkan.

* Contoh:

```yaml
material: BEE_NEST
beehiveFeatures:
  honeyLevel: 5
  bees: 2
```

:::tip
Dengan [aktivator LOOP dan `loopTimerPerBlock: true`](/executableblocks/configurations/activator-configuration/list-of-the-activators#loop-), sebuah bee nest yang sudah dipanen dapat ditempatkan lagi (dan dengan demikian diisi lagi) setelah waktu tetap sejak ditempatkan.
:::

## Fitur Brewing Stand <CustomTag type="premium" />

### brewingStandSpeed

* Memungkinkan Anda menyesuaikan kecepatan brewingStand Anda
* Contoh:

```
brewingStandFeatures:
  brewingStandSpeed: 1.0
```

:::info
Default -> 1

2 kali kecepatan default -> 2

Setengah kecepatan default -> 0.5
:::

## Fitur Hopper <CustomTag type="premium" />

### amountItemsTransferred

* Memungkinkan Anda menyesuaikan jumlah item yang dipindahkan pada setiap transfer hopper.
* Ini berlaku baik ketika hopper mendorong item ke container yang dihadapinya maupun (sejak 26.11) ketika hopper menarik item dari container di atasnya.
* Contoh:

```yaml
hopperFeatures:
  amountItemsTransferred: 5
```

## Fitur Display

### Material

* Material dari item yang akan ditampilkan
* Contoh:

```
DisplayFeatures:
  material: PAPER
```

### Custom model data

* Custom model data dari material yang akan ditampilkan
* Contoh:

```
DisplayFeatures:
  customModelData: 3
```

### Scale

* Skala dari display
* Contoh:

```
DisplayFeatures:
  scale: 1
```

### aligned

* Jika Anda ingin display disejajarkan
* Contoh:

```
DisplayFeatures:
```
aligned: false

### customPitch

* Pilih pitch kustom
* Contoh:

```
DisplayFeatures:
  customPitch: 1
```

### customY

* Pilih Y kustom
* Contoh:

```
DisplayFeatures:
  customY: 1.0
```

### Glow

* Bercahaya atau tidak
* Contoh:

```
DisplayFeatures:
  glow: false
```

### Fitur Interaction zone

* Lebar dari display
* Tinggi dari display
* Dapat bertabrakan (collidable) atau tidak
* Contoh:

```
DisplayFeatures:
  InteractionZoneFeatures:
    width: 1.0
    height: 1.0
    isCollidable: false
```

### Click to break

* Jumlah klik yang dibutuhkan untuk menghancurkan display creation
* Contoh:

```
DisplayFeatures:
  clickToBreak: 3
```

## Chiseled Bookshelf

### occupiedSlots

* Mengatur slot mana (indeks 0-5) yang akan berisi buku

```
chiseledBookshelfFeatures:
  occupiedSlots:
  - '2'
  - '5'
```

## Cancel

### cancelLiquidDestroy

* Info: Ini akan membatalkan penghancuran bibit dan kepala pemain oleh air/lava
* Contoh: 

```
cancelLiquidDestroy: true
```
