---
description: Here you can read about the commands usage and its permissions
---

# ⌨️ Commands & Permissions

:::info
To give the permissions of all commands, I advice you to download a permission plugin like [**Luckperms**](https://www.spigotmc.org/resources/luckperms.28140/), once you have a perm plugin you just need to give the permission **`ec.*`**, for Luckperm the command is  **`/lp group default permission set ec.* true`**
:::

## Commands

#### Reload the plugin

* Command: **/ec reload**
* Permission: `ec.cmd.reload`

#### Create a new ExecutableCrafting recipe

* Command: **/ec create \<id>**
* Permission: `ec.cmd.create`

#### Edit a specific recipe

* Command: **/ec edit \<id>**
* Permission: `ec.cmd.edit`

#### Delete a ExecutableCrafting recipe

* Command: **/ec delete \<id> confirm**
* Without `confirm` the command only asks you to confirm.
* Permission: `ec.cmd.delete`

#### Open the GUI Editor to create new ExecutableCraftings

* Command: **/ec show or /ec editor**
* Permission: `ec.cmd.show` or `ec.cmd.editor` (the permission of the sub-command you type)

#### Create a new ExecutableCrafting recipe group

* Command: **/ec groups-create \<id>**
* Permission: `ec.cmd.groups-create`

#### Delete a ExecutableCrafting recipe group

* Command: **/ec groups-delete \<id> confirm**
* Without `confirm` the command only asks you to confirm.
* Permission: `ec.cmd.groups-delete`

#### Open the list of the recipe groups

* Command: **/ec groups**
* Permission: `ec.cmd.groups`

#### Open a recipe book

* Command: **/ec book \<player> \<book>**
* Permission: `ec.cmd.book`

#### Open the list of the recipe books

* Command: **/ec books**
* Permission: `ec.cmd.books`

#### Show one recipe to a player

* Command: **/ec recipe \<player> \<recipe\_id>**
* It opens the view of this recipe, as in a recipe book. Crafting and furnace recipes only.
* Permission: `ec.cmd.recipe`

#### Activate the debug mode for yourself

* Command: **/ec debug** (run it again to turn it off)
* While it is on, each time you put items in a crafting grid (crafting table or inventory), you get an `[EC debug]` line in the chat:
  * `recipe matched`: the EC recipe that matches the grid, or `none`
  * `result now`: what is in the result slot after every plugin, or `empty`
  * `plugins after EC`: the plugins that act on the craft after ExecutableCrafting. If an EC recipe matched but the result is empty, its conditions failed or one of these plugins emptied the result.
  * `recipe book`: the state sent to the vanilla recipe book, see [accurateRecipeBook](/executablecrafting/configurations/general-configuration#accurate-vanilla-recipe-book)
* Permission: `ec.cmd.debug`

## Permissions

* `ec.*`: every permission of ExecutableCrafting
* `ec.cmds`: every command
* `ec.cmd.{command}`: one command, with the sub-command as it is typed
* `ec.recipebook.craftinside`: in the view of a recipe of a recipe book, lets the player craft the recipe from the book with the items of their inventory (operators have it)
