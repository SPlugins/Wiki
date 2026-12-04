---
description: >-
  Veja todos os comandos e permissões do ExecutableBlocks: criar, recarregar,
  colocar, remover, dar e dropar EB, além de limites e bypass de cooldown.
source_hash: 7d1dcd9970642cdc
translated_at: '2026-12-04T21:20:22.466Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
# ⌨️ Comandos e Permissões

## Permissões

**DICA para iniciantes:**

:::info
Para dar as permissões de todos os itens, recomendo que você baixe um plugin de permissões como o [**Luckperms**](https://www.spigotmc.org/resources/luckperms.28140/). Depois de ter um plugin de permissões, basta dar a permissão **`eb.block.*`**. No Luckperms, o comando é **`/lp group default permission set eb.block.* true`**
:::

#### Permissão de bloco

* Permissão: `eb.block.{id}`
* Permissão negativa: `-eb.block.{id}` 
* Exemplo: `eb.block.Test`
* Permissão para todos os itens: `eb.block.*` 

#### Dar todas as permissões do EB

* Permissão: `eb.*`

#### Dar as permissões de todos os comandos do EB

* Permissão: `eb.cmds`
* Um comando: `eb.cmd.{command}`, com o subcomando como é digitado (por exemplo `eb.cmd.show-placed` ou `eb.cmd.delete`).

#### Permissão de bypass de cooldown

* Permissão: `eb.nocd.{id}` `eb.nocd.*`
* Descrição: Dê esta permissão personalizada para desativar o cooldown dos seus jogadores vip
* (Lembre-se de testar sem ser op)

**Limite de EB**

* Permissão: `eb.limit.{amount}`
* Descrição: Define o valor máximo de EB(s) que um jogador pode colocar.

#### Limitar um EB específico

* Permissão: `eb.block.ID.limit.{amount}`
* Descrição: Limita a quantidade de um ID de EB específico que um jogador pode colocar

## Comandos

#### Criar um novo ExecutableBlock

* Comando: **/eb create \{id\}**
* Dica: 
  * Se você quiser **copiar o item/bloco de outro plugin**, ou um bloco vanilla personalizado (Banner, bloco personalizado, ...), você precisa instalar meu outro plugin, o ExecutableItems, digitar **/ei create \{id\}** e depois importar seu ExecutableItem no ExecutableBlocks.
* Permissão: `eb.cmd.create`

####

#### Abrir a GUI dos EB(s) colocados

* Comando: **/eb show-placed** \[sort:\{sort\}] \[filter:\{filter\}:\{value\}]
* Ordenações: `EB_ID`, `LOCATION`, `OWNER_NAME`
* Filtros: `EB_ID`, `WORLD`, `OWNER_NAME`, `FOLDER`
* Exemplo: `/eb show-placed sort:OWNER_NAME filter:WORLD:world`
* Permissão: `eb.cmd.show-placed`

#### Abrir o editor / menu

* Comando: **/eb editor** ou **/eb show**
* Permissão: `eb.cmd.editor` ou `eb.cmd.show`

#### Abrir o editor para editar um EB específico

* Comando: **/eb edit \{BlockID\}**
* Permissão: `eb.cmd.edit`

#### Recarregar o plugin

* Comando: **/eb reload**
* Permissão: `eb.cmd.reload`

#### Recarregar o plugin (apenas 1 bloco)

* Comando: **/eb reload \{block\_id\}**
* Permissão: `eb.cmd.reload`

**Recarregar uma pasta**

* Comando: **/eb reload folder\:Name\_Of\_My\_Folder**
* Permissão: `eb.cmd.reload`

#### Excluir um ExecutableBlock

* Comando: **/eb delete \{id\} confirm**
* Os blocos colocados desse EB também são removidos. Sem `confirm`, o comando apenas pede que você confirme.
* Permissão: `eb.cmd.delete`

#### Mostrar o arquivo de um ExecutableBlock

* Comando: **/eb path \{id\}**
* Permissão: `eb.cmd.path`

#### Mostrar as informações do EB que você está segurando

* Comando: **/eb inspect**
* Mostra o id, o usage, o dono e as variáveis do item de bloco na sua mão principal.
* Permissão: `eb.cmd.inspect`

#### Listar os eventos que o ExecutableBlocks escuta

* Comando: **/eb checkevents**
* A lista é enviada ao console: o plugin só escuta os eventos usados pelos seus blocos.
* Permissão: `eb.cmd.checkevents`

#### Recarregar os blocos padrão do ExecutableBlock

* Comando: **/eb default\_blocks**
* Permissão: `eb.cmd.default_blocks`

#### Limpar todos os cooldowns e comandos com delay do EB

* Comando: **/eb clear** **\[playerName]**
* Permissão: `eb.cmd.clear`

:::info
Também funciona com entidades, basta usar o UUID da entidade no lugar do nome do jogador
:::

#### Ativar / Desativar a actionbar do EB

* Comando: **/eb actionbar** **\{on or off\}**
* Permissão: `eb.cmd.actionbar`

#### Colocar um EB em uma posição específica

* Comando: **/eb place \{id\} \{x\} \{y\} \{z\} \{world\}** \[direction]
* Permissão: `eb.cmd.place`
* `[direction]`: (Opcional) `NORTH`, `SOUTH`, `EAST`, `WEST`, `UP` ou `DOWN` (maiúsculas ou minúsculas, com completar via Tab). O bloco colocado é virado para essa direção.
  * Ela tem prioridade sobre os [recursos direcionais](/executableblocks/configurations/block-configuration/block-features#directional-features) do bloco (`blockFaceOnPlace` com `forceBlockFaceOnPlace: true`).
  * Funciona nos blocos que podem ser virados: blocos direcionais (fornalhas, observers, colmeias...), blocos rotacionáveis (placas, cabeças, banners: não `UP` / `DOWN`) e blocos com eixo (troncos, pilares: `UP` / `DOWN` = vertical). Uma direção que o bloco não aceita é ignorada.
  * Apenas para os ExecutableBlocks criados com `BASIC_CREATION` ou `IMPORT_FROM_EXECUTABLE_ITEMS`, em servidores 1.13+.
  * Sem o argumento, nada muda: o bloco é colocado como antes.
* Exemplo: `/eb place my_furnace 100 64 -20 world EAST`

#### Remover um EB em uma posição específica

* Comando: **/eb remove \{x\} \{y\} \{z\} \{world\}** \[replaceWithAir default true]
* Permissão: `eb.cmd.remove`

#### Remover todos os EB colocados

* Comando: **/eb remove-all** \[replaceWithAir default true] \[world]
* Os dois argumentos são opcionais, em qualquer ordem: `true` / `false` significa `replaceWithAir`, qualquer outra coisa é um nome de mundo.
* Permissão: `eb.cmd.remove-all`

#### Preencher uma seleção de região com um EB

* Requisito: Este comando exige o plugin [**worldEdit**](https://dev.bukkit.org/projects/worldedit)
* Comando: **/eb we-place \{id\}**
* Permissão: `eb.cmd.we-place`

#### Preencher uma região do WorldGuard com um EB

* Requisito: Este comando exige o plugin WorldGuard
* Comando: **/eb wg-fill-region \{world\} \{region\_name\} stone:70,MyEb:30**
* Permissão: `eb.cmd.wg-fill-region`

#### Substituir blocos de uma seleção por um EB

* Requisito: Este comando exige o plugin [**worldEdit**](https://dev.bukkit.org/projects/worldedit)
* Comando: **/eb we-replace \{material or id of the EB to replace\} \{id of the new EB\}**
* Permissão: `eb.cmd.we-replace`

#### Remover todos os EB presentes em uma seleção de blocos

* Requisito: Este comando exige o plugin [**worldEdit**](https://dev.bukkit.org/projects/worldedit)
* Comando: **/eb we-remove \{replaceTheEBByAir true or false\}**
* Permissão: `eb.cmd.we-remove`

#### Modificação de variável do EB

* Comando: /eb modification \{set/modification\} variable \{world\} \{x\} \{y\} \{z\} \{variableName\} \{value\} 

#### Modificação de usage do EB

* /eb modification \{set/modification\} usage \{world\} \{x\} \{y\} \{z\} \{value\}

### Comandos Give e Take

#### Comando Give

* (Funciona para jogadores offline)
* Comando: 
  * **/eb give \{playername\} \{id\}**\{Variables:\{var\_id\:val\},Usage\:val\}** **\{quantity\}** \[giveOfflinePlayer default true]
* Permissão: `eb.cmd.give`
* Exemplos:
  * Exemplos: 
    * **/eb give %player% Genesis\_Crystal\{Variables:\{vibraniun:10,proton:30\},Usage:10\} 3** 
    * **/eb give %player% SurgeBlade\{Variables:\{charge:%var\_charge%+1\},Usage:%usage%-1\} 1**
    * **/eb give %player% BoneBlade 1**

#### Comando Take

* Comando: 
  * **/eb take \{playername\} \{id\} \{quantity\}**
* Permissão: `eb.cmd.take`

#### Comando GiveAll

* Comando: 
  * **/eb giveall \{id\} \{quantity\}** **\[world]**
* Permissão: `eb.cmd.giveall`

#### Dar um EB em um slot específico de um jogador 

* Comando: 
  * **/eb giveslot \{playername\} \{id\}**\{Variables:\{var\_id\:val\},Usage\:val\}** **\{quantity\} \{slot\}**  **\[override true or false]**
  * Exemplos: 
    * **/eb giveslot Ssomar test\{Variables:\{x:"Hey",world:"Island"\},Usage:50\} 1 0**  
    * **/eb giveslot Special70 rum\{Usage:69420,Variables:\{tell\_me:"why",aint\_nothing:"BUT A HEARTBREAK"\\}\} 1 %slot%**
    * **/eb giveslot Ssomar xyz\{Variables:\{test:"Hello boss!"\},Usage:5\} 1 5**
  * _Usage padrão : O usage que está na config do seu EB_
  * _Override permite que o EB ocupe esse slot e, se havia um item ali, ele será movido para outro slot ou dropado no chão._
* Permissão: `eb.cmd.giveslot`

**Dar todos os EB de uma pasta específica a um jogador**

* Comando:
  * **/eb givefolder \{playername\} \{folder\} \{quantity\}**

### Comandos Drop

#### Dropar um EB em uma localização / posição específica 

* Comando: 
  * **/eb drop \{id\}** **\[quantity] \[world] \[x] \[y] \[z]**
  * _Quantidade padrão : 1_
  * _Localização padrão : A localização do jogador que executou este comando_
* Permissão: `eb.cmd.drop`

### Custom trigger

Comandos:

* /eb run-custom-trigger trigger:\{activatorId\} // Executa o(s) ativador(es) de todos os EB colocados que tenham um ativador com o ID especificado.
* /eb run-custom-trigger trigger:\{activatorId\} block:\{world,x,y,z\} // Executa o(s) ativador(es) apenas do EB colocado na localização especificada, e somente se ele tiver um ativador com o ID especificado.
