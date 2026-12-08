---
description: >-
  Veja todos os recursos de blocos do ExecutableBlocks: configurações básicas,
  containers, fornalhas, colmeias, funis, displays e muito mais.
source_hash: 38e8949ad82d8da7
translated_at: '2026-12-04T21:20:41.216Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
import CustomTag from '@site/src/components/CustomTag';

# Recursos de bloco

Os recursos premium são identificados com a tag: <CustomTag type="premium" />


## Ativadores

* Recursos muito importantes que permitem adicionar habilidades aos seus blocos
* Wiki dedicada a este recurso: [Lista de ativadores do EB](/executableblocks/configurations/activator-configuration/list-of-the-activators.md) e [Recursos dos ativadores do EB](/executableblocks/configurations/activator-configuration/activators-features.md)


## Configurações básicas

### CreationType

* A forma de criar o EB
  * BASIC\_CREATION
  * DISPLAY\_CREATION
  * IMPORT FROM EI
  * IMPORT FROM ITEMSADDER
  * IMPORT FROM NEXO
  * IMPORT FROM ORAXEN

### MATERIAL

* Info: O item base do Minecraft do bloco executável. [Material](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/Material.html)
  * Info extra: O item precisa ser um bloco colocável.

```yaml
material: DIRT
```

:::info
Ele suporta spawners! Então, se você quiser definir um tipo para o seu spawner, adicione:

`spawnerType: CHICKEN`

[Lista de EntityType](https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/entity/EntityType.html)
:::


### DISPLAYNAME

* Info: O nome do bloco
* Exemplo: 

```yaml
name: '&cEpic Sword'
```

### LORE

* Info: A lore do bloco
* Exemplo:

```yaml
lore:
- §6>> §e----------- §6<<
- §aClick on this block
- §awhen it is placed !
- §aand see the custom structures !
- §6>> §e----------- §6<<
```

* Placeholders que você pode usar na lore: %player%, [%usage%](block-features.md#hide-usage-1.14+), etc.

### DROP BLOCK IF IT IS BROKEN

* Info: Define se o seu Executable Block poderá ser obtido ao ser quebrado ou não
* Exemplo: 

```yaml
dropBlockIfItIsBroken: true
```

* Obrigatório: NÃO (Padrão: true)

### DROP BLOCK IF IT IS BURNS

* Info: Define se o seu Executable Block poderá ser obtido ao ser quebrado ou não
* Exemplo: 

```yaml
dropBlockWhenItBurns: true
```

* Obrigatório: NÃO (Padrão: true)

### DROP BLOCK WHEN IT EXPLODES

* Info: Define se o seu Executable Block poderá ser obtido ao ser destruído por qualquer explosão
* Exemplo:

```yaml
dropBlockWhenItExplodes: true
```

* Obrigatório: NÃO (Padrão: true)

### DROP TYPE

* Info: Selecione o tipo de drop que o bloco EB terá
* Tipos de drop:
  * IN\_THE\_INVENTORY
  * ON\_THE\_GROUND

### ONLY BREAKABLE WITH EI

* Info: Exige ter pelo menos o Executable Item necessário na mão principal ou na mão secundária para quebrar o bloco executável
* Exemplo:

```yaml
onlyBreakableWithEI:
- firework
```

* Obrigatório: NÃO (Padrão: vazio)

### CANBEMOVED

* Info: Define se o bloco pode ser movido por um pistão ou não.
* Exemplo:

```yaml
canBeMoved: false
```

### EXECUTABLE ITEMS ID

* Info: É basicamente uma opção que permite sincronizar o seu bloco executável com um item executável.
  * Info extra: O bloco executável copia o nome, o material e a lore do item executável. Por isso, se você tentar editar o nome, o material ou a lore do EB, nada será alterado. Você precisa editar o nome, o material e a lore do EI para que as mudanças sejam aplicadas no EB
* Exemplo: 

```yaml
executableItem: hack
```

* Obrigatório: NÃO

## Recursos de título <CustomTag type="premium" />

No Minecraft 1.20.4 e superior, o título é um text display do jogo: não é necessário nenhum plugin de holograma. Para usar o [DecentHolograms](https://www.spigotmc.org/resources/96927/), o [HolographicDisplays](https://dev.bukkit.org/projects/holographic-displays) ou o [CMI](https://www.spigotmc.org/resources/3742/) no lugar, defina `hologramsPlugin` na [config do SCore](/tools-for-all-plugins-score/score/general-config.md). Em versões mais antigas, um desses três plugins é necessário.

### ACTIVE TITLE 

* Info: Define se o holograma do título estará ativado ou não
* Exemplo:

```yaml
activeTitle: false
```

* Obrigatório: NÃO

### TITLE NAME 

* Info: O texto exibido do holograma
* Exemplo: 

```yaml
title: '&7&oDefault title'
```

* (Com HolographicDisplay) Você pode exibir um item no título com ITEM::MATERIAL

```yaml
title: 
- '&7&oDefault title'
- 'ITEM::DIAMOND'
```

* Obrigatório: NÃO

### TITLE ADJUSTMENT 

* Info: O quanto a elevação do holograma do título é ajustada para cima ou para baixo
* Exemplo:

```yaml
titleAdjustment: 0.5
```

* Obrigatório: NÃO
  * Info extra: Número positivo para cima, número negativo para baixo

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

## Configurações de uso personalizado

#### USAGE

* Info: O valor de quantas vezes você pode usá-lo. Usado principalmente na função de modificação de uso dos ativadores.
* Exemplo: 

```yaml
usage: 0
```

Para uso infinito do bloco:

```yaml
usage: -1
```

* Obrigatório: NÃO (Padrão: 0)

:::info
usage: 0 equivale a usage:1, mas não exibirá o texto "Remaining use:..." na lore.
:::

## Recursos de container

:::info
Os filtros de itens suportam corretamente a tag `{CUSTOMODELDATA:X}`, então você pode criar um funil que pega apenas um item com uma textura específica
:::

### whitelistMaterials

* Aqui você pode adicionar uma lista de materiais que podem ser colocados dentro do seu bloco

```
containerFeatures:
  whitelistMaterials:
  - DIRT
```

### blacklistMaterials

* Aqui você pode adicionar uma lista de materiais que não podem ser colocados dentro do seu bloco

```
containerFeatures:
  blacklistMaterials:
  - STONE
```

:::info
No caso de FUNIS (HOPPERS), a whitelist e a blacklist restringem os itens que o funil pode sugar.
:::

### isLocked

* Define se o container está trancado ou não

### lockedName

* Caso esteja trancado, você precisa definir o nome da chave

```
containerFeatures:
  isLocked: true
  lockedName: ThisIsMyKey
```

### inventoryTitle

* O título do inventário do container 

```
containerFeatures:
  inventoryTitle: INVENTORY TITLE
```

## Recursos de fornalha <CustomTag type="premium" />

### furnaceSpeed

* Permite personalizar a velocidade da sua fornalha.
* Exemplo:

```
furnaceFeatures:
  furnaceSpeed: 2.0
```

:::info
Padrão -> 1

2 vezes a velocidade padrão -> 2

Metade da velocidade padrão -> 0.5
:::

### infiniteFuel

* Faz com que o bloco não precise de combustível para funcionar

```
furnaceFeatures:
  infiniteFuel: true
```

### infiniteVisualLit

* Faz com que o bloco pareça aceso

```
furnaceFeatures:
  infiniteVisualLit: true
```

### fortuneMultiplier

* Multiplicador do resultado.

```
furnaceFeatures:
  fortuneMultiplier: 5
```

:::info
Pode ser negativo para remover itens do armazenamento de resultado.
:::

### fortuneChance

* Chance de o fortune ser aplicado

```
furnaceFeatures:
  fortuneChance: 0.95
```

## Recursos direcionais

### forceBlockFaceOnPlace

* Força o bloco a ser colocado olhando para uma determinada direção
* Exemplo:

```
directionalFeatures:
  forceBlockFaceOnPlace: true
```

### blockFaceOnPlace

* Define a face do bloco quando ele é colocado
* Exemplo:

```
directionalFeatures:
  forceBlockFaceOnPlace: true
  blockFaceOnPlace: NORTH
```

:::info
`blockFaceOnPlace` só é aplicado quando `forceBlockFaceOnPlace` é `true`. Sem isso, o bloco mantém a direção com a qual foi colocado. Essas opções giram apenas os blocos direcionais (os blocos com um `facing`).

O comando [/eb place](/executableblocks/commands-and-permissions#place-an-eb-at-a-specific-position) também pode receber uma direção, que tem prioridade sobre essas opções.
:::

## Recursos de colmeia <CustomTag type="version" version="1.15" /> {#beehive-features}

Preenche previamente uma colmeia ou um ninho de abelhas quando ele é colocado. Apenas para os ExecutableBlocks cujo material é `BEEHIVE` ou `BEE_NEST` (criados com `BASIC_CREATION` ou `IMPORT_FROM_EXECUTABLE_ITEMS`); as opções não fazem nada nos outros blocos. No editor dentro do jogo, o botão só aparece para esses dois materiais.

As duas opções são opcionais: quando nenhuma delas é definida, o bloco não é modificado e nada é escrito na config.

### honeyLevel

* Info: Nível de mel do bloco colocado, de `0` (vazio) a `5` (cheio, o mel pode ser coletado). Não definido: o nível de mel não é modificado.

### bees

* Info: Número de abelhas colocadas dentro do bloco colocado. Não definido ou `0`: nenhuma abelha. Uma colmeia comporta 3 abelhas por padrão, as abelhas extras não são adicionadas.

* Exemplo:

```yaml
material: BEE_NEST
beehiveFeatures:
  honeyLevel: 5
  bees: 2
```

:::tip
Com um [ativador LOOP e `loopTimerPerBlock: true`](/executableblocks/configurations/activator-configuration/list-of-the-activators#loop-), um ninho de abelhas colhido pode ser colocado novamente (e assim preenchido novamente) um tempo fixo após ter sido colocado.
:::

## Recursos de estande de poções <CustomTag type="premium" />

### brewingStandSpeed

* Permite personalizar a velocidade do seu brewingStand
* Exemplo:

```
brewingStandFeatures:
  brewingStandSpeed: 1.0
```

:::info
Padrão -> 1

2 vezes a velocidade padrão -> 2

Metade da velocidade padrão -> 0.5
:::

## Recursos de funil <CustomTag type="premium" />

### amountItemsTransferred

* Permite personalizar a quantidade de itens transferidos a cada transferência do funil.
* Aplica-se tanto quando o funil empurra itens para o container para o qual está voltado quanto (desde a 26.11) quando ele puxa itens do container acima dele.
* Exemplo:

```yaml
hopperFeatures:
  amountItemsTransferred: 5
```

## Recursos de display

### Material

* Material do item que será exibido
* Exemplo:

```
DisplayFeatures:
  material: PAPER
```

### Custom model data

* Custom model data do material que será exibido
* Exemplo:

```
DisplayFeatures:
  customModelData: 3
```

### Scale

* Escala do display
* Exemplo:

```
DisplayFeatures:
  scale: 1
```

### aligned

* Se você quer que o display seja alinhado
* Exemplo:

```
DisplayFeatures:
```
aligned: false

### customPitch

* Selecione o pitch personalizado
* Exemplo:

```
DisplayFeatures:
  customPitch: 1
```

### customY

* Selecione o Y personalizado
* Exemplo:

```
DisplayFeatures:
  customY: 1.0
```

### Glow

* Com brilho ou não
* Exemplo:

```
DisplayFeatures:
  glow: false
```

### Recursos da zona de interação

* Largura do display
* Altura do display
* Colidível ou não
* Exemplo:

```
DisplayFeatures:
  InteractionZoneFeatures:
    width: 1.0
    height: 1.0
    isCollidable: false
```

### Click to break

* Quantidade de cliques necessários para quebrar a criação de display
* Exemplo:

```
DisplayFeatures:
  clickToBreak: 3
```

## Estante de livros entalhada

### occupiedSlots

* Define quais slots (índice 0-5) terão um livro

```
chiseledBookshelfFeatures:
  occupiedSlots:
  - '2'
  - '5'
```

## Cancelar

### cancelLiquidDestroy

* Info: Cancela a destruição de sementes e de cabeças de jogador por água/lava
* Exemplo: 

```
cancelLiquidDestroy: true
```
