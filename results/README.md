# InfoFlow 5-minute Up/Down results

One file per coin and month, for example `btc-5m/2026-12.csv`. Updated every six hours by [`scripts/update-results.mjs`](../scripts/update-results.mjs).

| Column | Meaning |
|---|---|
| `round_start_utc` | When the round started, in UTC. A round lasts five minutes. |
| `result` | `Up`: the price at the end was at or above the price at the start. `Down`: it was below. `Void`: the round has no winner. |

A round that is missing has no result yet.

<!-- results:start -->
Updated 2027-01-01 07:13 UTC.

| Last 30 days | Rounds | Up | Down | Longest run of Up | Longest run of Down |
|---|---:|---:|---:|---:|---:|
| Bitcoin | 8,640 | 49.4% | 50.6% | 11 | 12 |
| Ethereum | 8,639 | 49.4% | 50.6% | 10 | 9 |
| Solana | 8,639 | 49.1% | 50.9% | 14 | 10 |

| Since 2026-09-12 | Rounds | Up | Down | Longest run of Up | Longest run of Down |
|---|---:|---:|---:|---:|---:|
| Bitcoin | 31,434 | 49.6% | 50.4% | 12 | 13 |
| Ethereum | 31,432 | 49.4% | 50.6% | 14 | 12 |
| Solana | 31,433 | 49.1% | 50.9% | 14 | 13 |

How often the next round goes Up, by how many rounds in a row went the same way before it:

| In a row | Bitcoin, after Up | Bitcoin, after Down | Ethereum, after Up | Ethereum, after Down | Solana, after Up | Solana, after Down |
|---|---:|---:|---:|---:|---:|---:|
| 1 | 50.3% of 7,906 | 48.4% of 7,908 | 49.6% of 8,008 | 49.1% of 8,010 | 50.3% of 7,895 | 48.9% of 7,895 |
| 2 | 49.1% of 3,979 | 50.7% of 4,081 | 47.9% of 3,974 | 50.8% of 4,074 | 47.5% of 3,971 | 49.6% of 4,037 |
| 3 | 45.8% of 1,954 | 52.1% of 2,011 | 46.4% of 1,901 | 50.2% of 2,004 | 48.5% of 1,885 | 49.9% of 2,032 |
| 4 | 49.1% of 895 | 51.6% of 964 | 46.2% of 883 | 54.8% of 998 | 45.2% of 915 | 50.3% of 1,018 |
| 5 | 49.0% of 439 | 54.4% of 467 | 46.1% of 408 | 55.0% of 451 | 44.4% of 414 | 50.2% of 506 |
| 6 or more | 46.7% of 403 | 50.4% of 423 | 46.7% of 353 | 55.9% of 363 | 49.2% of 362 | 50.5% of 499 |
<!-- results:end -->

Past rounds do not predict the next one.
