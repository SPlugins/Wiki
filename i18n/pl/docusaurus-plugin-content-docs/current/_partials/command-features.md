---
description: >-
  Dowiedz się, jak działają detailedCommands i registerCommand: rejestracja
  komend na serwerze, uzupełnianie tabem i unikanie „Unknown command” w
  ExecutableItems.
source_hash: dd51810cf51b3bae
translated_at: '2026-12-08T14:10:03.450Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
### detailedCommands

* Info: Funkcja dla aktywatorów związanych z komendami. Pozwala wybrać jako warunek komendę, z którą aktywator ma się uruchamiać.
* Przykład:

```yaml
activators:  
  activator1: # Activator ID, you can create as many activator on the activators list    
    option: YOUR_ACTIVATOR_WITH_COMMAND # replace that with the correct activator name
    detailedCommands:
    - customHealCommand
    playerCommands:
    - SEND_MESSAGE &dYou have been healed !
    - REGAIN HEALTH 10
```

### registerCommand

* Info: Wartość logiczna (boolean), domyślnie `false`. Tylko dla `PLAYER_WRITE_COMMAND`. Bez tej opcji aktywator się uruchamia, ale komenda nie istnieje dla serwera: pasek czatu pokazuje ją na czerwono, a serwer odpowiada „Unknown command”. Z `registerCommand: true` komendy `detailedCommands` są rejestrowane na serwerze:
  * Koniec z „Unknown command”, a od wersji 1.13+ pasek czatu nie pokazuje już komendy na czerwono.
  * Uzupełnianie tabem nazwy komendy i słów wpisanych po niej w `detailedCommands` (`/promo summer` i `/promo winter` podpowiadają `summer` i `winter`).
  * Zarejestrowana komenda sama w sobie nic nie robi: aktywator nadal uruchamia się tylko raz, tak jak wcześniej.
  * Nigdy nie zastępuje istniejącej komendy (komendy Minecraft lub innego pluginu): w konsoli pojawia się ostrzeżenie, dla tej komendy nic nie jest rejestrowane, a aktywator nadal się uruchamia, gdy komenda zostanie wpisana.
  * Kilka aktywatorów (lub ExecutableItems i ExecutableEvents) może używać tej samej komendy: jest ona rejestrowana tylko raz.
  * Zarejestrowane komendy podążają za configami: są aktualizowane po przeładowaniu, zapisie w edytorze lub usunięciu, a po wyłączeniu pluginu zostają usunięte.
  * Aktywator z `registerCommand: true`, ale bez `detailedCommands`, niczego nie rejestruje.
* Przykład:

```yaml
activators:
  activator1:
    option: PLAYER_WRITE_COMMAND
    detailedCommands:
    - promo summer
    - promo winter
    registerCommand: true
    playerCommands:
    - SEND_MESSAGE &aPromo: %arg1%
```
