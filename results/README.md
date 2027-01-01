# InfoFlow 5-minute Up/Down results

One file per coin and month, for example `btc-5m/2026-12.csv`. Updated every six hours by [`scripts/update-results.mjs`](../scripts/update-results.mjs).

| Column | Meaning |
|---|---|
| `round_start_utc` | When the round started, in UTC. A round lasts five minutes. |
| `result` | `Up`: the price at the end was at or above the price at the start. `Down`: it was below. `Void`: the round has no winner. |

A round that is missing has no result yet.

<!-- results:start -->
Updated 2027-01-01 20:00 UTC.

| Last 30 days | Rounds | Up | Down | Longest run of Up | Longest run of Down |
|---|---:|---:|---:|---:|---:|
| Bitcoin | 8,639 | 49.2% | 50.8% | 11 | 12 |
| Ethereum | 8,640 | 49.5% | 50.5% | 10 | 10 |
| Solana | 8,639 | 49.2% | 50.8% | 14 | 10 |

| Since 2026-09-12 | Rounds | Up | Down | Longest run of Up | Longest run of Down |
|---|---:|---:|---:|---:|---:|
| Bitcoin | 31,587 | 49.5% | 50.5% | 12 | 13 |
| Ethereum | 31,587 | 49.4% | 50.6% | 14 | 12 |
| Solana | 31,587 | 49.1% | 50.9% | 14 | 13 |

How often the next round goes Up, by how many rounds in a row went the same way before it:

| In a row | Bitcoin, after Up | Bitcoin, after Down | Ethereum, after Up | Ethereum, after Down | Solana, after Up | Solana, after Down |
|---|---:|---:|---:|---:|---:|---:|
| 1 | 50.4% of 7,939 | 48.4% of 7,941 | 49.7% of 8,041 | 49.1% of 8,043 | 50.3% of 7,934 | 48.9% of 7,934 |
| 2 | 49.1% of 3,999 | 50.6% of 4,098 | 47.8% of 3,994 | 50.8% of 4,092 | 47.5% of 3,991 | 49.6% of 4,055 |
| 3 | 45.9% of 1,963 | 52.0% of 2,023 | 46.5% of 1,910 | 50.2% of 2,012 | 48.7% of 1,897 | 49.9% of 2,042 |
| 4 | 48.9% of 901 | 51.4% of 970 | 46.3% of 889 | 54.7% of 1,002 | 45.1% of 923 | 50.5% of 1,023 |
| 5 | 49.0% of 441 | 54.1% of 471 | 46.6% of 412 | 54.8% of 454 | 44.5% of 416 | 50.2% of 506 |
| 6 or more | 46.5% of 404 | 49.9% of 433 | 47.1% of 363 | 55.4% of 370 | 49.0% of 363 | 50.5% of 499 |
<!-- results:end -->

Past rounds do not predict the next one.
