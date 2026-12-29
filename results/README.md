# InfoFlow 5-minute Up/Down results

One file per coin and month, for example `btc-5m/2026-12.csv`. Updated every six hours by [`scripts/update-results.mjs`](../scripts/update-results.mjs).

| Column | Meaning |
|---|---|
| `round_start_utc` | When the round started, in UTC. A round lasts five minutes. |
| `result` | `Up`: the price at the end was at or above the price at the start. `Down`: it was below. `Void`: the round has no winner. |

A round that is missing has no result yet.

<!-- results:start -->
Updated 2026-12-29 23:46 UTC.

| Last 30 days | Rounds | Up | Down | Longest run of Up | Longest run of Down |
|---|---:|---:|---:|---:|---:|
| Bitcoin | 8,639 | 49.4% | 50.6% | 10 | 12 |
| Ethereum | 8,639 | 49.5% | 50.5% | 10 | 9 |
| Solana | 8,639 | 49.0% | 51.0% | 14 | 10 |

| Since 2026-09-12 | Rounds | Up | Down | Longest run of Up | Longest run of Down |
|---|---:|---:|---:|---:|---:|
| Bitcoin | 30,768 | 49.6% | 50.4% | 12 | 13 |
| Ethereum | 30,767 | 49.4% | 50.6% | 14 | 12 |
| Solana | 30,768 | 49.1% | 50.9% | 14 | 13 |

How often the next round goes Up, by how many rounds in a row went the same way before it:

| In a row | Bitcoin, after Up | Bitcoin, after Down | Ethereum, after Up | Ethereum, after Down | Solana, after Up | Solana, after Down |
|---|---:|---:|---:|---:|---:|---:|
| 1 | 50.2% of 7,750 | 48.5% of 7,751 | 49.6% of 7,846 | 49.2% of 7,847 | 50.3% of 7,738 | 48.8% of 7,739 |
| 2 | 49.2% of 3,894 | 50.7% of 3,994 | 47.8% of 3,889 | 50.7% of 3,986 | 47.2% of 3,895 | 49.7% of 3,962 |
| 3 | 45.8% of 1,915 | 52.3% of 1,967 | 46.6% of 1,858 | 50.3% of 1,965 | 48.3% of 1,840 | 50.3% of 1,992 |
| 4 | 48.8% of 877 | 51.8% of 938 | 45.8% of 865 | 54.9% of 977 | 45.2% of 889 | 50.3% of 990 |
| 5 | 48.6% of 428 | 54.4% of 452 | 45.7% of 396 | 55.8% of 441 | 43.8% of 402 | 50.4% of 492 |
| 6 or more | 46.0% of 385 | 49.9% of 413 | 46.6% of 339 | 55.2% of 353 | 48.4% of 341 | 50.4% of 484 |
<!-- results:end -->

Past rounds do not predict the next one.
