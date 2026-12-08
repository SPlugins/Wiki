---
description: >-
  Přehled příkazů SCore: mazání obsahu, cooldowny, Discord webhook a ruční
  spouštění příkazů pro hráče, bloky, entity a předměty.
source_hash: efcb318717cf1c47
translated_at: '2026-12-08T14:42:55.410Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
# Příkazy

## Vymazání věcí ze SCore

* Tento příkaz ti umožňuje vymazat většinu probíhajícího obsahu SCore
* Můžeš vymazat:
  * [ACTIONBARS](/tools-for-all-plugins-score/custom-commands/player-and-target-commands#actionbar)
  * COOLDOWNS
  * DELAYED_COMMANDS (příkazy SCore spuštěné se zpožděním)
  * [WHILE](/tools-for-all-plugins-score/custom-commands/utility-commands#while)
  * [BOSSBARS](/tools-for-all-plugins-score/custom-commands/player-and-target-commands#bossbar)
  * [PARTICLES](/tools-for-all-plugins-score/score-particles)
  * ALL
* Příkaz: /score clear \{player\} \{WHAT_YOU_WANT_TO_CLEAR\}

## Vymazání cooldownů 

* Příkaz pro vymazání konkrétního cooldownu (pro konkrétního hráče / entitu)
* Příkaz: /score cooldowns clear \{cooldown\_id\} \[UUID]
  * `{cooldown_id}`: Příklad -> EI\:myitem\:myactivator
  * `[UUID]`: (Volitelné) UUID hráče / entity

## Kontrola smyček, užitečné pro ladění

* Příkaz: /score inspect-loop

Znovu načtení konfigurací proměnných, projektilů a tvrdosti SCore

* Příkaz: /score reload

## Discord webhook
Odeslání zprávy na Discord pomocí webhooku

* /score webhook \{url\} \{debug\} [allowed_mentions] \{message...\}
  * `{url}`: URL webhooku
  * `{debug}`: zda se má vykonavateli oznámit, že se má odeslat zpráva přes webhook, nebo ne
  * `[allowed_mentions]`: může to být users\:id\[,id,...\] nebo roles\:id\[,id,...\] nebo nic
  * `{message...}`: zpráva, kterou odešle cílový webhook


## Příkazy pro částice

Podívej se na [SCore Particles](/tools-for-all-plugins-score/score-particles)

## Příkazy pro proměnné

Podívej se na [SCore Variables](/tools-for-all-plugins-score/score-variables)

## Ruční spouštění příkazů SCore

### Příkazy hráče

* Info: Příkaz, který umožňuje zvenčí i zevnitř pluginů Ssomar spustit vlastní příkaz ze SCore pro konkrétního hráče.
* Při použití tohoto příkazu se celý řádek příkazu zpracuje přes PlaceholdersAPI, takže do něj můžeš přidávat placeholdery.

* Příkaz: /score run-player-command player:\{player\} \{command\}
  * `player`: Jméno cílového hráče
  * `command`: Příkaz hráče SCore, který se aplikuje na \{player\}

* Příklady:
  * /score run-player-command player\:SsomarPluginsPlayer SENDMESSAGE &eHello
  * /score run-player-command player\:SsomarPluginsPlayer SENDMESSAGE &eHello player\:Ssomar +++ DELAY 10 +++ SWING_MAIN_HAND
  * /score run-player-command player\:SsomarPluginsPlayer SENDMESSAGE &eHello my name is %player% and my life is %player_health%

### Příkazy bloku

* Info: Příkaz, který umožňuje zvenčí i zevnitř pluginů Ssomar spustit vlastní příkaz ze SCore pro konkrétní blok.

* Příkaz: /score run-block-command \[player:\{player\}\] block:\{world\},\{x\},\{y\},\{z\} \{command\}
  * `player`: Hráč, který je do tohoto aktivátoru zapojen
    * Je volitelný, protože ho některé příkazy potřebují, například

                MOB_AROUND: Kdo způsobí poškození? Příkaz způsobuje poškození mobům v okolí, ale poškození se započítá jako způsobené hráčem \{player\}, takže se kontroluje, zda hráč může mobovi skutečně ublížit, poškození i zabití se počítají jemu atd.

                VEIN_BREAKER: Kdo rozbil bloky? Příkaz rozbíjí bloky ve tvaru žíly, ale bloky se započítají jako rozbité hráčem \{player\}, takže se kontroluje, zda hráč může blok skutečně rozbít, rozbitý blok se počítá jemu atd.

  * `block`
      * `world`: Svět, ve kterém se blok nachází
      * `x`: Souřadnice X bloku
      * `y`: Souřadnice Y bloku
      * `z`: Souřadnice Z bloku
  * `command`: Příkaz bloku, který se spustí na bloku a, pokud existuje, hráčem.
    * [Placeholdery bloku](/tools-for-all-plugins-score/placeholders#block-placeholders) (`%block%`, `%block_lower%`, `%block_x%`...) v příkazu jsou placeholdery tohoto bloku.

* Příklady:
  * /score run-block-command block\:world,-23,-61,27 BREAK
  * /score run-block-command player\:SsomarPluginsPlayer block\:world,-23,-61,27 MINEINCUBE 1 false

### Příkazy entity

* Info: Příkaz, který umožňuje zvenčí i zevnitř pluginů Ssomar spustit vlastní příkaz ze SCore pro konkrétní entitu

* Příkaz: /score run-entity-command \[player:\{player\}\] entity:\{entityUUID\} \{command\}
  * `player`: (Volitelné) jméno nebo UUID zapojeného hráče: v příkazu pak lze použít placeholdery hráče (`%player%`, `%player_health%`...), například v `IF`.
  * `entityUUID`: UUID cílové entity
  * `command`: Příkaz entity, který se spustí na entitě.
* Příklad:
  * /score run-entity-command entity\:c4d5338b-6f8e-4b97-9f18-9dbc47f60131 JUMP 1
  * /score run-entity-command entity:%entity_uuid% JUMP 1
  * /score run-entity-command player:Steve entity:%entity_uuid% IF %player_health%>10 SET_ENTITY_NAME name:&cTamed

### Příkazy předmětu

* Info: Příkaz, který umožňuje zvenčí i zevnitř pluginů Ssomar spustit vlastní [příkaz předmětu](/tools-for-all-plugins-score/custom-commands/item-commands) na předmětu v inventáři hráče.

* Příkaz: /score run-item-command player:\{player\} slot:\{slot\} \{command\}
  * `player`: jméno nebo UUID hráče, který má předmět
  * `slot`: slot předmětu v inventáři hráče: `0` až `8` pro hotbar, `9` až `35` pro zbytek inventáře, `36` až `39` pro brnění (od bot po helmu), `40` pro druhou ruku
  * `command`: Příkaz předmětu, který se spustí na tomto předmětu. Lze v něm použít placeholdery hráče.
  * Nic se nestane, pokud je hráč offline nebo je slot prázdný.
* Příklady:
  * /score run-item-command player:Steve slot:0 SET_ITEM_NAME name:&6Excalibur
  * /score run-item-command player:Steve slot:0 IF %player_health%>=20 ADD_ITEM_ENCHANTMENT enchantment:sharpness level:5
