---
description: >-
  Список команд и прав (permissions) плагина ExecutableBlocks: создание, выдача,
  размещение и удаление ExecutableBlocks, перезагрузка плагина и многое другое.
source_hash: 7d1dcd9970642cdc
translated_at: '2026-12-04T21:23:26.215Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
# ⌨️ Команды и права

## Права

**СОВЕТ для новичков:**

:::info
Чтобы выдать права на все предметы, советую скачать плагин для управления правами, например [**Luckperms**](https://www.spigotmc.org/resources/luckperms.28140/). Когда у вас будет плагин для прав, достаточно выдать право **`eb.block.*`**. Для Luckperms команда такая: **`/lp group default permission set eb.block.* true`**
:::

#### Право на блок

* Право: `eb.block.{id}`
* Отрицательное право: `-eb.block.{id}` 
* Пример: `eb.block.Test`
* Выдать право на все предметы: `eb.block.*` 

#### Выдать все права EB

* Право: `eb.*`

#### Выдать права на все команды EB

* Право: `eb.cmds`
* Одна команда: `eb.cmd.{command}`, с подкомандой в том виде, в котором она вводится (например, `eb.cmd.show-placed` или `eb.cmd.delete`).

#### Право на обход кулдауна

* Право: `eb.nocd.{id}` `eb.nocd.*`
* Описание: выдайте это кастомное право, чтобы отключить кулдаун для ваших VIP-игроков
* (Обязательно проверьте без прав оператора)

**Лимит EB**

* Право: `eb.limit.{amount}`
* Описание: задаёт максимальное количество EB, которое игрок может разместить.

#### Ограничить конкретный EB

* Право: `eb.block.ID.limit.{amount}`
* Описание: ограничивает количество EB с конкретным ID, которое игрок может разместить

## Команды

#### Создать новый ExecutableBlock

* Команда: **/eb create \{id\}**
* Совет: 
  * Если вы хотите **скопировать предмет/блок из другого плагина** или кастомный ванильный блок (баннер, кастомный блок и т. д.), вам нужно установить мой другой плагин, ExecutableItems, ввести **/ei create \{id\}**, а затем импортировать ваш ExecutableItem в ExecutableBlocks.
* Право: `eb.cmd.create`

####

#### Открыть GUI размещённых EB

* Команда: **/eb show-placed** \[sort:\{sort\}] \[filter:\{filter\}:\{value\}]
* Сортировки: `EB_ID`, `LOCATION`, `OWNER_NAME`
* Фильтры: `EB_ID`, `WORLD`, `OWNER_NAME`, `FOLDER`
* Пример: `/eb show-placed sort:OWNER_NAME filter:WORLD:world`
* Право: `eb.cmd.show-placed`

#### Открыть редактор / меню

* Команда: **/eb editor** или **/eb show**
* Право: `eb.cmd.editor` или `eb.cmd.show`

#### Открыть редактор для изменения конкретного EB

* Команда: **/eb edit \{BlockID\}**
* Право: `eb.cmd.edit`

#### Перезагрузить плагин

* Команда: **/eb reload**
* Право: `eb.cmd.reload`

#### Перезагрузить плагин (только 1 блок)

* Команда: **/eb reload \{block\_id\}**
* Право: `eb.cmd.reload`

**Перезагрузить папку**

* Команда: **/eb reload folder\:Name\_Of\_My\_Folder**
* Право: `eb.cmd.reload`

#### Удалить ExecutableBlock

* Команда: **/eb delete \{id\} confirm**
* Размещённые блоки этого EB тоже удаляются. Без `confirm` команда лишь просит вас подтвердить действие.
* Право: `eb.cmd.delete`

#### Показать файл ExecutableBlock

* Команда: **/eb path \{id\}**
* Право: `eb.cmd.path`

#### Показать информацию об EB, который вы держите

* Команда: **/eb inspect**
* Показывает id, использование, владельца и переменные предмета-блока в вашей основной руке.
* Право: `eb.cmd.inspect`

#### Список событий, которые прослушивает ExecutableBlocks

* Команда: **/eb checkevents**
* Список отправляется в консоль: плагин прослушивает только те события, которые используют ваши блоки.
* Право: `eb.cmd.checkevents`

#### Перезагрузить блоки ExecutableBlock по умолчанию

* Команда: **/eb default\_blocks**
* Право: `eb.cmd.default_blocks`

#### Очистить все кулдауны и отложенные команды EB

* Команда: **/eb clear** **\[playerName]**
* Право: `eb.cmd.clear`

:::info
Поддерживаются и сущности: просто используйте UUID сущности вместо имени игрока
:::

#### Включить / отключить actionbar EB

* Команда: **/eb actionbar** **\{on or off\}**
* Право: `eb.cmd.actionbar`

#### Разместить EB в определённой позиции

* Команда: **/eb place \{id\} \{x\} \{y\} \{z\} \{world\}** \[direction]
* Право: `eb.cmd.place`
* `[direction]`: (необязательно) `NORTH`, `SOUTH`, `EAST`, `WEST`, `UP` или `DOWN` (в любом регистре, с автодополнением по Tab). Размещённый блок поворачивается в этом направлении.
  * Он приоритетнее [направленных функций](/executableblocks/configurations/block-configuration/block-features#directional-features) блока (`blockFaceOnPlace` с `forceBlockFaceOnPlace: true`).
  * Работает с блоками, которые можно повернуть: направленные блоки (печи, наблюдатели, ульи и т. д.), вращаемые блоки (таблички, головы, баннеры: не `UP` / `DOWN`) и блоки с осью (брёвна, колонны: `UP` / `DOWN` = вертикально). Направление, которое блок не принимает, игнорируется.
  * Только для ExecutableBlocks, созданных с `BASIC_CREATION` или `IMPORT_FROM_EXECUTABLE_ITEMS`, на серверах версии 1.13+.
  * Без аргумента ничего не меняется: блок размещается как раньше.
* Пример: `/eb place my_furnace 100 64 -20 world EAST`

#### Удалить EB в определённой позиции

* Команда: **/eb remove \{x\} \{y\} \{z\} \{world\}** \[replaceWithAir default true]
* Право: `eb.cmd.remove`

#### Удалить все размещённые EB

* Команда: **/eb remove-all** \[replaceWithAir default true] \[world]
* Оба аргумента необязательны, порядок любой: `true` / `false` означает `replaceWithAir`, всё остальное считается названием мира.
* Право: `eb.cmd.remove-all`

#### Заполнить выделенную область с помощью EB

* Требование: для этой команды нужен плагин [**worldEdit**](https://dev.bukkit.org/projects/worldedit)
* Команда: **/eb we-place \{id\}**
* Право: `eb.cmd.we-place`

#### Заполнить регион WorldGuard с помощью EB

* Требование: для этой команды нужен плагин WorldGuard
* Команда: **/eb wg-fill-region \{world\} \{region\_name\} stone:70,MyEb:30**
* Право: `eb.cmd.wg-fill-region`

#### Заменить блоки выделенной области на EB

* Требование: для этой команды нужен плагин [**worldEdit**](https://dev.bukkit.org/projects/worldedit)
* Команда: **/eb we-replace \{material or id of the EB to replace\} \{id of the new EB\}**
* Право: `eb.cmd.we-replace`

#### Удалить все EB в выделенной области блоков

* Требование: для этой команды нужен плагин [**worldEdit**](https://dev.bukkit.org/projects/worldedit)
* Команда: **/eb we-remove \{replaceTheEBByAir true or false\}**
* Право: `eb.cmd.we-remove`

#### Изменение переменной EB

* Команда: /eb modification \{set/modification\} variable \{world\} \{x\} \{y\} \{z\} \{variableName\} \{value\} 

#### Изменение использования EB

* /eb modification \{set/modification\} usage \{world\} \{x\} \{y\} \{z\} \{value\}

### Команды give и take

#### Команда give

* (Работает для игроков, находящихся не в сети)
* Команда: 
  * **/eb give \{playername\} \{id\}**\{Variables:\{var\_id\:val\},Usage\:val\}** **\{quantity\}** \[giveOfflinePlayer default true]
* Право: `eb.cmd.give`
* Примеры:
  * Примеры: 
    * **/eb give %player% Genesis\_Crystal\{Variables:\{vibraniun:10,proton:30\},Usage:10\} 3** 
    * **/eb give %player% SurgeBlade\{Variables:\{charge:%var\_charge%+1\},Usage:%usage%-1\} 1**
    * **/eb give %player% BoneBlade 1**

#### Команда take

* Команда: 
  * **/eb take \{playername\} \{id\} \{quantity\}**
* Право: `eb.cmd.take`

#### Команда giveall

* Команда: 
  * **/eb giveall \{id\} \{quantity\}** **\[world]**
* Право: `eb.cmd.giveall`

#### Выдать EB в определённый слот игрока 

* Команда: 
  * **/eb giveslot \{playername\} \{id\}**\{Variables:\{var\_id\:val\},Usage\:val\}** **\{quantity\} \{slot\}**  **\[override true or false]**
  * Примеры: 
    * **/eb giveslot Ssomar test\{Variables:\{x:"Hey",world:"Island"\},Usage:50\} 1 0**  
    * **/eb giveslot Special70 rum\{Usage:69420,Variables:\{tell\_me:"why",aint\_nothing:"BUT A HEARTBREAK"\\}\} 1 %slot%**
    * **/eb giveslot Ssomar xyz\{Variables:\{test:"Hello boss!"\},Usage:5\} 1 5**
  * _Использование по умолчанию: то, что указано в конфиге вашего EB_
  * _Override позволяет EB занять этот слот, а если там был предмет, он переместится в другой слот или будет выброшен на землю._
* Право: `eb.cmd.giveslot`

**Выдать игроку все EB из определённой папки**

* Команда:
  * **/eb givefolder \{playername\} \{folder\} \{quantity\}**

### Команды drop

#### Выбросить EB в определённом месте / позиции 

* Команда: 
  * **/eb drop \{id\}** **\[quantity] \[world] \[x] \[y] \[z]**
  * _Количество по умолчанию: 1_
  * _Место по умолчанию: позиция игрока, выполнившего эту команду_
* Право: `eb.cmd.drop`

### Custom trigger

Команды:

* /eb run-custom-trigger trigger:\{activatorId\} // Выполнит активатор(ы) для всех размещённых EB, у которых есть активатор с указанным ID.
* /eb run-custom-trigger trigger:\{activatorId\} block:\{world,x,y,z\} // Выполнит активатор(ы) только для EB, размещённого в указанной позиции, если у него есть активатор с указанным ID.
