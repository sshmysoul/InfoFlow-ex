# InfoFlow 5-minute Up/Down results

One file per coin and month, for example `btc-5m/2026-12.csv`. Updated every six hours by [`scripts/update-results.mjs`](../scripts/update-results.mjs).

| Column | Meaning |
|---|---|
| `round_start_utc` | When the round started, in UTC. A round lasts five minutes. |
| `result` | `Up`: the price at the end was at or above the price at the start. `Down`: it was below. `Void`: the round has no winner. |

A round that is missing has no result yet.

<!-- results:start -->
Updated 2027-01-02 06:44 UTC.

| Last 30 days | Rounds | Up | Down | Longest run of Up | Longest run of Down |
|---|---:|---:|---:|---:|---:|
| Bitcoin | 8,640 | 49.3% | 50.7% | 11 | 10 |
| Ethereum | 8,639 | 49.5% | 50.5% | 10 | 10 |
| Solana | 8,639 | 49.3% | 50.7% | 14 | 10 |

| Since 2026-09-12 | Rounds | Up | Down | Longest run of Up | Longest run of Down |
|---|---:|---:|---:|---:|---:|
| Bitcoin | 31,716 | 49.5% | 50.5% | 12 | 13 |
| Ethereum | 31,714 | 49.4% | 50.6% | 14 | 12 |
| Solana | 31,715 | 49.1% | 50.9% | 14 | 13 |

How often the next round goes Up, by how many rounds in a row went the same way before it:

| In a row | Bitcoin, after Up | Bitcoin, after Down | Ethereum, after Up | Ethereum, after Down | Solana, after Up | Solana, after Down |
|---|---:|---:|---:|---:|---:|---:|
| 1 | 50.3% of 7,974 | 48.4% of 7,976 | 49.7% of 8,073 | 49.1% of 8,074 | 50.3% of 7,966 | 48.9% of 7,966 |
| 2 | 49.1% of 4,013 | 50.6% of 4,117 | 47.8% of 4,010 | 50.8% of 4,110 | 47.6% of 4,004 | 49.6% of 4,072 |
| 3 | 45.9% of 1,969 | 52.1% of 2,033 | 46.5% of 1,917 | 50.2% of 2,023 | 48.7% of 1,904 | 49.9% of 2,052 |
| 4 | 48.8% of 904 | 51.3% of 974 | 46.2% of 892 | 54.5% of 1,007 | 44.9% of 927 | 50.5% of 1,029 |
| 5 | 49.0% of 441 | 54.4% of 474 | 46.6% of 412 | 55.2% of 458 | 44.5% of 416 | 50.1% of 509 |
| 6 or more | 46.5% of 404 | 49.9% of 433 | 47.1% of 363 | 55.4% of 370 | 49.0% of 363 | 50.5% of 503 |
<!-- results:end -->

Past rounds do not predict the next one.
