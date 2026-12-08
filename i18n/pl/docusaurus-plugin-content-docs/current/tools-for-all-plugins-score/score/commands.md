---
description: >-
  Lista komend pluginu SCore: czyszczenie cooldownów, webhook Discord,
  uruchamianie komend gracza, bloku, encji i przedmiotu oraz inspekcja pętli.
source_hash: efcb318717cf1c47
translated_at: '2026-12-08T14:08:24.933Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
# Komendy

## Czyszczenie danych SCore

* Ta komenda pozwala wyczyścić większość trwających zawartości SCore
* Możesz wyczyścić:
  * [ACTIONBARS](/tools-for-all-plugins-score/custom-commands/player-and-target-commands#actionbar)
  * COOLDOWNS
  * DELAYED_COMMANDS (komendy SCore uruchamiane z opóźnieniem)
  * [WHILE](/tools-for-all-plugins-score/custom-commands/utility-commands#while)
  * [BOSSBARS](/tools-for-all-plugins-score/custom-commands/player-and-target-commands#bossbar)
  * [PARTICLES](/tools-for-all-plugins-score/score-particles)
  * ALL
* Komenda: /score clear \{player\} \{WHAT_YOU_WANT_TO_CLEAR\}

## Czyszczenie cooldownów 

* Komenda do wyczyszczenia konkretnego cooldownu (dla konkretnego gracza / encji)
* Komenda: /score cooldowns clear \{cooldown\_id\} \[UUID]
  * `{cooldown_id}`: Przykład -> EI\:myitem\:myactivator
  * `[UUID]`: (Opcjonalne) UUID gracza / encji

## Inspekcja pętli, przydatna do debugowania

* Komenda: /score inspect-loop

Przeładowanie zmiennych, pocisków i konfiguracji twardości bloków SCore

* Komenda: /score reload

## Webhook Discord
Wysyłanie wiadomości na Discord przez webhook

* /score webhook \{url\} \{debug\} [allowed_mentions] \{message...\}
  * `{url}`: adres url webhooka
  * `{debug}`: określa, czy wykonujący komendę ma otrzymać informację o tym, że wiadomość webhooka zostanie wysłana
  * `[allowed_mentions]`: może to być users\:id\[,id,...\] lub roles\:id\[,id,...\] lub nic
  * `{message...}`: wiadomość, która zostanie wysłana przez docelowy webhook


## Komendy cząsteczek

Zobacz [SCore Particles](/tools-for-all-plugins-score/score-particles)

## Komendy zmiennych

Zobacz [SCore Variables](/tools-for-all-plugins-score/score-variables)

## Ręczne uruchamianie komend SCore

### Komendy gracza

* Info: Komenda, która pozwala spoza Ssomar Plugins i z ich wnętrza uruchomić niestandardową komendę z SCore dla konkretnego gracza.
* Podczas używania tej komendy cała linia komendy jest przetwarzana przez PlaceholdersAPI, więc możesz w niej używać placeholderów.

* Komenda: /score run-player-command player:\{player\} \{command\}
  * `player`: Nazwa wybranego gracza
  * `command`: komenda gracza SCore, która zostanie zastosowana do \{player\}

* Przykłady:
  * /score run-player-command player\:SsomarPluginsPlayer SENDMESSAGE &eHello
  * /score run-player-command player\:SsomarPluginsPlayer SENDMESSAGE &eHello player\:Ssomar +++ DELAY 10 +++ SWING_MAIN_HAND
  * /score run-player-command player\:SsomarPluginsPlayer SENDMESSAGE &eHello my name is %player% and my life is %player_health%

### Komendy bloku

* Info: Komenda, która pozwala spoza Ssomar Plugins i z ich wnętrza uruchomić niestandardową komendę z SCore dla konkretnego bloku.

* Komenda: /score run-block-command \[player:\{player\}\] block:\{world\},\{x\},\{y\},\{z\} \{command\}
  * `player`: Gracz zaangażowany w ten aktywator
    * Jest opcjonalny, ponieważ niektóre komendy go wymagają, na przykład

                MOB_AROUND: Kto zada obrażenia? Komenda zadaje obrażenia mobom wokół, ale obrażenia zostaną zaliczone jako zadane przez \{player\}, więc sprawdzane jest, czy gracz faktycznie może zranić moba, a obrażenia i zabójstwa liczą się jemu itd.

                VEIN_BREAKER: Kto zniszczył bloki? Komenda niszczy bloki w kształcie żyły, ale bloki zostaną zaliczone jako zniszczone przez \{player\}, więc sprawdzane jest, czy gracz faktycznie może zniszczyć blok, a zniszczone bloki liczą się jemu itd.

  * `block`
      * `world`: Świat, w którym znajduje się blok
      * `x`: Współrzędna X bloku
      * `y`: Współrzędna Y bloku
      * `z`: Współrzędna Z bloku
  * `command`: Komenda bloku, która zostanie uruchomiona dla bloku i, jeśli istnieje, przez gracza.
    * [Placeholdery bloku](/tools-for-all-plugins-score/placeholders#block-placeholders) (`%block%`, `%block_lower%`, `%block_x%`...) w komendzie odnoszą się do tego bloku.

* Przykłady:
  * /score run-block-command block\:world,-23,-61,27 BREAK
  * /score run-block-command player\:SsomarPluginsPlayer block\:world,-23,-61,27 MINEINCUBE 1 false

### Komendy encji

* Info: Komenda, która pozwala spoza Ssomar Plugins i z ich wnętrza uruchomić niestandardową komendę z SCore dla konkretnej encji

* Komenda: /score run-entity-command \[player:\{player\}\] entity:\{entityUUID\} \{command\}
  * `player`: (Opcjonalne) nazwa lub UUID zaangażowanego gracza: placeholdery gracza (`%player%`, `%player_health%`...) mogą być wtedy używane w komendzie, na przykład w `IF`.
  * `entityUUID`: UUID wybranej encji
  * `command`: Komenda encji, która zostanie uruchomiona dla encji.
* Przykład:
  * /score run-entity-command entity\:c4d5338b-6f8e-4b97-9f18-9dbc47f60131 JUMP 1
  * /score run-entity-command entity:%entity_uuid% JUMP 1
  * /score run-entity-command player:Steve entity:%entity_uuid% IF %player_health%>10 SET_ENTITY_NAME name:&cTamed

### Komendy przedmiotu

* Info: Komenda, która pozwala spoza Ssomar Plugins i z ich wnętrza uruchomić niestandardową [komendę przedmiotu](/tools-for-all-plugins-score/custom-commands/item-commands) na przedmiocie z ekwipunku gracza.

* Komenda: /score run-item-command player:\{player\} slot:\{slot\} \{command\}
  * `player`: nazwa lub UUID gracza, który posiada przedmiot
  * `slot`: slot przedmiotu w ekwipunku gracza: od `0` do `8` dla paska szybkiego dostępu, od `9` do `35` dla reszty ekwipunku, od `36` do `39` dla zbroi (od butów do hełmu), `40` dla drugiej ręki
  * `command`: Komenda przedmiotu, która zostanie uruchomiona na tym przedmiocie. Można w niej używać placeholderów gracza.
  * Nic się nie dzieje, gdy gracz jest offline lub gdy slot jest pusty.
* Przykłady:
  * /score run-item-command player:Steve slot:0 SET_ITEM_NAME name:&6Excalibur
  * /score run-item-command player:Steve slot:0 IF %player_health%>=20 ADD_ITEM_ENCHANTMENT enchantment:sharpness level:5
