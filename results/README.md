# InfoFlow 5-minute Up/Down results

One file per coin and month, for example `btc-5m/2026-12.csv`. Updated every six hours by [`scripts/update-results.mjs`](../scripts/update-results.mjs).

| Column | Meaning |
|---|---|
| `round_start_utc` | When the round started, in UTC. A round lasts five minutes. |
| `result` | `Up`: the price at the end was at or above the price at the start. `Down`: it was below. `Void`: the round has no winner. |

A round that is missing has no result yet.

<!-- results:start -->
Updated 2026-12-29 14:05 UTC.

| Last 30 days | Rounds | Up | Down | Longest run of Up | Longest run of Down |
|---|---:|---:|---:|---:|---:|
| Bitcoin | 8,639 | 49.4% | 50.6% | 10 | 12 |
| Ethereum | 8,639 | 49.6% | 50.4% | 10 | 9 |
| Solana | 8,639 | 49.0% | 51.0% | 14 | 10 |

| Since 2026-09-12 | Rounds | Up | Down | Longest run of Up | Longest run of Down |
|---|---:|---:|---:|---:|---:|
| Bitcoin | 30,652 | 49.6% | 50.4% | 12 | 13 |
| Ethereum | 30,651 | 49.4% | 50.6% | 14 | 12 |
| Solana | 30,652 | 49.1% | 50.9% | 14 | 13 |

How often the next round goes Up, by how many rounds in a row went the same way before it:

| In a row | Bitcoin, after Up | Bitcoin, after Down | Ethereum, after Up | Ethereum, after Down | Solana, after Up | Solana, after Down |
|---|---:|---:|---:|---:|---:|---:|
| 1 | 50.2% of 7,722 | 48.5% of 7,723 | 49.6% of 7,820 | 49.2% of 7,821 | 50.3% of 7,711 | 48.8% of 7,711 |
| 2 | 49.2% of 3,879 | 50.8% of 3,979 | 47.8% of 3,874 | 50.6% of 3,970 | 47.3% of 3,881 | 49.7% of 3,947 |
| 3 | 45.8% of 1,908 | 52.2% of 1,957 | 46.6% of 1,851 | 50.4% of 1,959 | 48.3% of 1,834 | 50.4% of 1,984 |
| 4 | 48.7% of 874 | 51.8% of 935 | 45.8% of 863 | 54.9% of 972 | 45.0% of 886 | 50.4% of 985 |
| 5 | 48.4% of 426 | 54.5% of 451 | 45.6% of 395 | 55.9% of 438 | 43.9% of 399 | 50.3% of 489 |
| 6 or more | 46.1% of 382 | 49.8% of 412 | 46.4% of 336 | 55.6% of 347 | 48.4% of 339 | 50.4% of 482 |
<!-- results:end -->

Past rounds do not predict the next one.
