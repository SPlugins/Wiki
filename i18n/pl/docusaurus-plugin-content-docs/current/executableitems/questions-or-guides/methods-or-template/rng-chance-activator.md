---
description: >-
  Dowiedz się, jak użyć warunku RNG i PlaceholderAPI, by aktywator
  ExecutableItems uruchamiał się z wybraną szansą, np. do uników.
source_hash: e2c9077e189d3702
translated_at: '2026-12-08T14:07:59.820Z'
translator: claude sonnet (SPluginsWebsite/scripts/i18n/translate-docs.mjs)
---
# Aktywator RNG Chance

No cóż, jakiś czas temu chciałem zrobić zbroję NINJA i pomysł był taki.. ok, część trafień jest unikana, a część nie, ale.. jak zrobić ten „unik”? Po długim zastanawianiu wymyśliłem tę metodę, więc ją wyjaśnijmy.

:::info
Ten poradnik będzie powiązany z powyższym przykładem, ale chodzi o to, żebyś zrozumiał istotę metody i zastosował ją tak, jak chcesz.
:::

### Stwórzmy przedmiot

:::info
Sam **przedmiot** wymaga wersji premium + PlaceholderAPI + RNG Expansion
:::

![](https://media.ssomar.com/m/docs-img-image-204.png)

* Po dodaniu nazwy, lore i materiału..

![](https://media.ssomar.com/m/docs-img-image-237.png)

### Stwórzmy aktywator, który zrobi całą magię

* Na początek pomysł polega na utworzeniu RECEIVE\_HIT\_BY\_GLOBAL i anulowaniu eventu.

<img src="https://media.ssomar.com/m/docs-img-imgur-ywpudsl.png" alt="" />

<img src="https://media.ssomar.com/m/docs-img-imgur-qj9rwav.png" alt="" />

<img src="https://media.ssomar.com/m/docs-img-imgur-tpgpdss.png" alt="" />

<img src="https://media.ssomar.com/m/docs-img-imgur-yi878ll.png" alt="" />

<img src="https://media.ssomar.com/m/docs-img-imgur-4wtkxti.png" alt="" />

<img src="https://media.ssomar.com/m/docs-img-imgur-bw6zczo.png" alt="" />

* Teraz aktywator anuluje KAŻDE otrzymane trafienie. Żeby czasem anulował, a czasem nie, musimy sprawić, by sam aktywator uruchamiał się tylko czasami, więc dodamy warunek związany z RNG. W skrócie: losowa liczba od 1 do 4, jeśli wypadnie 1, aktywator się uruchomi, co daje prawdopodobieństwo 25% -> to jest szansa, której chcemy, dodajmy go.
*

    <img src="https://media.ssomar.com/m/docs-img-imgur-riqfiao.png" alt="" />

<img src="https://media.ssomar.com/m/docs-img-imgur-6q81hpl.png" alt="" />

PLAYER\_NUMBER

![](https://media.ssomar.com/m/docs-img-image-178.png)

A w pierwszej części dodamy „%rng\_1,4%” (wymaga to PlaceholderAPI i RNG Expansion)

![](https://media.ssomar.com/m/docs-img-image-111.png)

EQUALS

![](https://media.ssomar.com/m/docs-img-image-175.png)

„1” (ponieważ chcemy, aby uruchamiał się tylko wtedy, gdy losowa liczba od 1 do 4 wynosi 1)

![](https://media.ssomar.com/m/docs-img-image-224.png)

I przedmiot jest gotowy

:::info
DLA CELÓW DEBUGOWANIA DODAM, ŻE AKTYWATOR PISZE „dodge”, A JEŚLI PLACEHOLDER SIĘ NIE ZGADZA, PISZE „didn't dodge”.\
\
Gdy to przetestujemy, będziemy wiedzieć, czy działa prawidłowo.
:::

![](https://media.ssomar.com/m/docs-img-image-378.png)

I zadziałało, aktywator uruchamia się tylko 1 raz na 4.

Jeśli masz jakieś pytania, śmiało zadaj je na Discordzie EI, miłego dnia :P

## Jak ustawić prawidłowe wartości, aby uzyskać wybrany procent szansy

<iframe width="560" height="315" src="https://www.youtube.com/embed/jXTDlqoE8dc" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
