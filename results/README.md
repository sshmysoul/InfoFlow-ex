# InfoFlow 5-minute Up/Down results

One file per coin and month, for example `btc-5m/2026-12.csv`. Updated every six hours by [`scripts/update-results.mjs`](../scripts/update-results.mjs).

| Column | Meaning |
|---|---|
| `round_start_utc` | When the round started, in UTC. A round lasts five minutes. |
| `result` | `Up`: the price at the end was at or above the price at the start. `Down`: it was below. `Void`: the round has no winner. |

A round that is missing has no result yet.

<!-- results:start -->
Updated 2026-12-31 06:47 UTC.

| Last 30 days | Rounds | Up | Down | Longest run of Up | Longest run of Down |
|---|---:|---:|---:|---:|---:|
| Bitcoin | 8,639 | 49.4% | 50.6% | 11 | 12 |
| Ethereum | 8,639 | 49.4% | 50.6% | 10 | 9 |
| Solana | 8,639 | 48.9% | 51.1% | 14 | 10 |

| Since 2026-09-12 | Rounds | Up | Down | Longest run of Up | Longest run of Down |
|---|---:|---:|---:|---:|---:|
| Bitcoin | 31,140 | 49.6% | 50.4% | 12 | 13 |
| Ethereum | 31,139 | 49.4% | 50.6% | 14 | 12 |
| Solana | 31,140 | 49.1% | 50.9% | 14 | 13 |

How often the next round goes Up, by how many rounds in a row went the same way before it:

| In a row | Bitcoin, after Up | Bitcoin, after Down | Ethereum, after Up | Ethereum, after Down | Solana, after Up | Solana, after Down |
|---|---:|---:|---:|---:|---:|---:|
| 1 | 50.3% of 7,842 | 48.5% of 7,843 | 49.6% of 7,934 | 49.2% of 7,935 | 50.3% of 7,828 | 48.8% of 7,828 |
| 2 | 49.1% of 3,947 | 50.8% of 4,040 | 47.9% of 3,936 | 50.8% of 4,033 | 47.4% of 3,937 | 49.7% of 4,008 |
| 3 | 45.8% of 1,938 | 52.2% of 1,987 | 46.4% of 1,886 | 50.1% of 1,985 | 48.4% of 1,865 | 50.0% of 2,015 |
| 4 | 48.9% of 888 | 51.7% of 949 | 45.9% of 876 | 54.8% of 990 | 45.2% of 903 | 50.5% of 1,008 |
| 5 | 48.8% of 434 | 54.8% of 458 | 46.3% of 402 | 55.3% of 447 | 43.6% of 408 | 50.5% of 499 |
| 6 or more | 46.5% of 396 | 50.0% of 414 | 46.9% of 350 | 55.6% of 360 | 48.9% of 348 | 50.5% of 489 |
<!-- results:end -->

Past rounds do not predict the next one.
