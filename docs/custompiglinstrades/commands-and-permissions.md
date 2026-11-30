# ⌨ Commands & Permissions

## Permissions

* `cpt.*`: every permission of CustomPiglinsTrades
* `cpt.cmds`: every command
* `cpt.cmd.{command}`: one command, with the sub-command as it is typed (for example `cpt.cmd.editor`)
* `cpt.nocd.{id}` or `cpt.nocd.*`: skips the cooldown of a trade (test it without being op)

## Commands

#### Create a new Trade

* Command: ****/cpt create \{id\}****
* Permission: `cpt.cmd.create`

#### Open the editor / menu

* Command: ****/cpt editor**** or ****/cpt show****
* Permission: `cpt.cmd.editor` or `cpt.cmd.show`

#### Edit a Trade

* Command: ****/cpt edit \{id\}****
* Permission: `cpt.cmd.edit`

#### Reload the plugin

* Command: ****/cpt reload****
* Permission: `cpt.cmd.reload`

#### Delete a Trade

* Command: ****/cpt delete \{id\} confirm****
* Without `confirm` the command only asks you to confirm.
* Permission: `cpt.cmd.delete`
