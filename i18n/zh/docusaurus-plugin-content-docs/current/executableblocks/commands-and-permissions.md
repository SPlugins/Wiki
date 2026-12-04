---
description: 了解 ExecutableBlocks 插件的全部命令与权限节点，包括创建、给予、放置、移除、重载 EB，以及冷却绕过权限和放置数量限制的设置方法。
source_hash: 7d1dcd9970642cdc
translated_at: '2026-12-04T21:42:09.975Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
# ⌨️ 命令与权限

## 权限

**新手提示：**

:::info
想要一次性给予所有物品的权限，建议你下载权限插件，例如 [**LuckPerms**](https://www.spigotmc.org/resources/luckperms.28140/)。安装权限插件后，你只需要给予权限 **`eb.block.*`**，在 LuckPerms 中对应的命令是 **`/lp group default permission set eb.block.* true`**
:::

#### 方块权限

* 权限：`eb.block.{id}`
* 否定权限：`-eb.block.{id}` 
* 示例：`eb.block.Test`
* 给予所有物品的权限：`eb.block.*` 

#### 给予 EB 的所有权限

* 权限：`eb.*`

#### 给予 EB 的所有命令权限

* 权限：`eb.cmds`
* 单个命令：`eb.cmd.{command}`，子命令按输入时的写法填写（例如 `eb.cmd.show-placed` 或 `eb.cmd.delete`）。

#### 绕过冷却的权限

* 权限：`eb.nocd.{id}` `eb.nocd.*`
* 说明：将此自定义权限给予你的 VIP 玩家，即可为他们禁用冷却
* （请务必在没有 OP 权限的状态下进行测试）

**EB 的数量限制**

* 权限：`eb.limit.{amount}`
* 说明：设置玩家可以放置 EB 的最大数量。

#### 限制特定的 EB

* 权限：`eb.block.ID.limit.{amount}`
* 说明：限制玩家可以放置的特定 EB ID 的数量

## 命令

#### 创建新的 ExecutableBlock

* 命令：**/eb create \{id\}**
* 提示： 
  * 如果你想要**复制其他插件的物品/方块**，或者原版自定义方块（旗帜、自定义方块等），你需要安装我的另一个插件 ExecutableItems，输入 **/ei create \{id\}**，然后在 ExecutableBlocks 中导入你的 ExecutableItem。
* 权限：`eb.cmd.create`

####

#### 打开已放置 EB 的 GUI

* 命令：**/eb show-placed** \[sort:\{sort\}] \[filter:\{filter\}:\{value\}]
* 排序方式：`EB_ID`，`LOCATION`，`OWNER_NAME`
* 过滤器：`EB_ID`，`WORLD`，`OWNER_NAME`，`FOLDER`
* 示例：`/eb show-placed sort:OWNER_NAME filter:WORLD:world`
* 权限：`eb.cmd.show-placed`

#### 打开编辑器 / 菜单

* 命令：**/eb editor** 或 **/eb show**
* 权限：`eb.cmd.editor` 或 `eb.cmd.show`

#### 打开编辑器以编辑特定的 EB

* 命令：**/eb edit \{BlockID\}**
* 权限：`eb.cmd.edit`

#### 重载插件

* 命令：**/eb reload**
* 权限：`eb.cmd.reload`

#### 重载插件（仅 1 个方块）

* 命令：**/eb reload \{block\_id\}**
* 权限：`eb.cmd.reload`

**重载一个文件夹**

* 命令：**/eb reload folder\:Name\_Of\_My\_Folder**
* 权限：`eb.cmd.reload`

#### 删除 ExecutableBlock

* 命令：**/eb delete \{id\} confirm**
* 该 EB 已放置的方块也会一并被移除。如果没有 `confirm`，该命令只会要求你确认。
* 权限：`eb.cmd.delete`

#### 显示 ExecutableBlock 的文件

* 命令：**/eb path \{id\}**
* 权限：`eb.cmd.path`

#### 显示你手持的 EB 的信息

* 命令：**/eb inspect**
* 它会显示你主手中方块物品的 id、使用次数、所有者和变量。
* 权限：`eb.cmd.inspect`

#### 列出 ExecutableBlocks 监听的事件

* 命令：**/eb checkevents**
* 列表会发送到控制台：插件只会监听你的方块所使用的事件。
* 权限：`eb.cmd.checkevents`

#### 重载 ExecutableBlock 的默认方块

* 命令：**/eb default\_blocks**
* 权限：`eb.cmd.default_blocks`

#### 清除 EB 的所有冷却和延迟命令

* 命令：**/eb clear** **\[playerName]**
* 权限：`eb.cmd.clear`

:::info
它同样支持实体，只需使用实体 UUID 代替玩家名称即可
:::

#### 启用 / 禁用 EB 的 actionbar

* 命令：**/eb actionbar** **\{on or off\}**
* 权限：`eb.cmd.actionbar`

#### 在特定位置放置 EB

* 命令：**/eb place \{id\} \{x\} \{y\} \{z\} \{world\}** \[direction]
* 权限：`eb.cmd.place`
* `[direction]`：（可选）`NORTH`，`SOUTH`，`EAST`，`WEST`，`UP` 或 `DOWN`（不区分大小写，支持 Tab 补全）。放置的方块会朝向该方向。
  * 它的优先级高于方块的[朝向功能](/executableblocks/configurations/block-configuration/block-features#directional-features)（`blockFaceOnPlace` 与 `forceBlockFaceOnPlace: true` 搭配使用）。
  * 它适用于可以转向的方块：有朝向的方块（熔炉、侦测器、蜂巢等）、可旋转的方块（告示牌、头颅、旗帜：不包括 `UP` / `DOWN`）以及带有轴的方块（原木、柱子：`UP` / `DOWN` = 垂直）。方块不接受的方向会被忽略。
  * 仅适用于使用 `BASIC_CREATION` 或 `IMPORT_FROM_EXECUTABLE_ITEMS` 创建的 ExecutableBlocks，且服务器版本需为 1.13 及以上。
  * 如果不填写该参数，则不会有任何变化：方块会像以前一样被放置。
* 示例：`/eb place my_furnace 100 64 -20 world EAST`

#### 移除特定位置的 EB

* 命令：**/eb remove \{x\} \{y\} \{z\} \{world\}** \[replaceWithAir default true]
* 权限：`eb.cmd.remove`

#### 移除所有已放置的 EB

* 命令：**/eb remove-all** \[replaceWithAir default true] \[world]
* 两个参数都是可选的，顺序不限：`true` / `false` 即为 `replaceWithAir`，其他内容均视为世界名称。
* 权限：`eb.cmd.remove-all`

#### 用 EB 填充选区

* 要求：此命令需要安装插件 [**worldEdit**](https://dev.bukkit.org/projects/worldedit)
* 命令：**/eb we-place \{id\}**
* 权限：`eb.cmd.we-place`

#### 用 EB 填充 WorldGuard 区域

* 要求：此命令需要安装插件 WorldGuard
* 命令：**/eb wg-fill-region \{world\} \{region\_name\} stone:70,MyEb:30**
* 权限：`eb.cmd.wg-fill-region`

#### 用 EB 替换选区中的方块

* 要求：此命令需要安装插件 [**worldEdit**](https://dev.bukkit.org/projects/worldedit)
* 命令：**/eb we-replace \{material or id of the EB to replace\} \{id of the new EB\}**
* 权限：`eb.cmd.we-replace`

#### 移除方块选区中的所有 EB

* 要求：此命令需要安装插件 [**worldEdit**](https://dev.bukkit.org/projects/worldedit)
* 命令：**/eb we-remove \{replaceTheEBByAir true or false\}**
* 权限：`eb.cmd.we-remove`

#### 修改 EB 变量

* 命令：/eb modification \{set/modification\} variable \{world\} \{x\} \{y\} \{z\} \{variableName\} \{value\} 

#### 修改 EB 使用次数

* /eb modification \{set/modification\} usage \{world\} \{x\} \{y\} \{z\} \{value\}

### 给予与收回命令

#### 给予命令

* （对离线玩家同样有效）
* 命令： 
  * **/eb give \{playername\} \{id\}**\{Variables:\{var\_id\:val\},Usage\:val\}** **\{quantity\}** \[giveOfflinePlayer default true]
* 权限：`eb.cmd.give`
* 示例：
  * 示例： 
    * **/eb give %player% Genesis\_Crystal\{Variables:\{vibraniun:10,proton:30\},Usage:10\} 3** 
    * **/eb give %player% SurgeBlade\{Variables:\{charge:%var\_charge%+1\},Usage:%usage%-1\} 1**
    * **/eb give %player% BoneBlade 1**

#### 收回命令

* 命令： 
  * **/eb take \{playername\} \{id\} \{quantity\}**
* 权限：`eb.cmd.take`

#### GiveAll 命令

* 命令： 
  * **/eb giveall \{id\} \{quantity\}** **\[world]**
* 权限：`eb.cmd.giveall`

#### 将 EB 给予玩家的特定栏位 

* 命令： 
  * **/eb giveslot \{playername\} \{id\}**\{Variables:\{var\_id\:val\},Usage\:val\}** **\{quantity\} \{slot\}**  **\[override true or false]**
  * 示例： 
    * **/eb giveslot Ssomar test\{Variables:\{x:"Hey",world:"Island"\},Usage:50\} 1 0**  
    * **/eb giveslot Special70 rum\{Usage:69420,Variables:\{tell\_me:"why",aint\_nothing:"BUT A HEARTBREAK"\\}\} 1 %slot%**
    * **/eb giveslot Ssomar xyz\{Variables:\{test:"Hello boss!"\},Usage:5\} 1 5**
  * _默认使用次数：你的 EB 配置中设定的使用次数_
  * _Override 允许 EB 占用该栏位，如果该栏位原本有物品，该物品会被移到其他栏位或掉落到地面上。_
* 权限：`eb.cmd.giveslot`

**将特定文件夹中的所有 EB 给予玩家**

* 命令：
  * **/eb givefolder \{playername\} \{folder\} \{quantity\}**

### 掉落命令

#### 在特定位置 / 坐标掉落 EB 

* 命令： 
  * **/eb drop \{id\}** **\[quantity] \[world] \[x] \[y] \[z]**
  * _默认数量：1_
  * _默认位置：执行此命令的玩家所在的位置_
* 权限：`eb.cmd.drop`

### Custom Triggers

命令：

* /eb run-custom-trigger trigger:\{activatorId\} // 它会对所有已放置且拥有指定 ID 激活器的 EB 执行该激活器。
* /eb run-custom-trigger trigger:\{activatorId\} block:\{world,x,y,z\} // 它只会对位于指定位置、且拥有指定 ID 激活器的已放置 EB 执行该激活器。
