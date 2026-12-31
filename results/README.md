# InfoFlow 5-minute Up/Down results

One file per coin and month, for example `btc-5m/2026-12.csv`. Updated every six hours by [`scripts/update-results.mjs`](../scripts/update-results.mjs).

| Column | Meaning |
|---|---|
| `round_start_utc` | When the round started, in UTC. A round lasts five minutes. |
| `result` | `Up`: the price at the end was at or above the price at the start. `Down`: it was below. `Void`: the round has no winner. |

A round that is missing has no result yet.

<!-- results:start -->
Updated 2026-12-31 19:58 UTC.

| Last 30 days | Rounds | Up | Down | Longest run of Up | Longest run of Down |
|---|---:|---:|---:|---:|---:|
| Bitcoin | 8,639 | 49.4% | 50.6% | 11 | 12 |
| Ethereum | 8,639 | 49.3% | 50.7% | 10 | 9 |
| Solana | 8,639 | 49.0% | 51.0% | 14 | 10 |

| Since 2026-09-12 | Rounds | Up | Down | Longest run of Up | Longest run of Down |
|---|---:|---:|---:|---:|---:|
| Bitcoin | 31,298 | 49.6% | 50.4% | 12 | 13 |
| Ethereum | 31,297 | 49.4% | 50.6% | 14 | 12 |
| Solana | 31,298 | 49.1% | 50.9% | 14 | 13 |

How often the next round goes Up, by how many rounds in a row went the same way before it:

| In a row | Bitcoin, after Up | Bitcoin, after Down | Ethereum, after Up | Ethereum, after Down | Solana, after Up | Solana, after Down |
|---|---:|---:|---:|---:|---:|---:|
| 1 | 50.3% of 7,875 | 48.4% of 7,877 | 49.6% of 7,974 | 49.1% of 7,976 | 50.3% of 7,858 | 48.8% of 7,859 |
| 2 | 49.1% of 3,964 | 50.7% of 4,062 | 47.9% of 3,955 | 50.7% of 4,055 | 47.4% of 3,955 | 49.6% of 4,023 |
| 3 | 45.8% of 1,945 | 52.1% of 2,002 | 46.5% of 1,892 | 50.3% of 2,000 | 48.6% of 1,876 | 49.9% of 2,026 |
| 4 | 48.9% of 891 | 51.6% of 958 | 46.0% of 879 | 54.8% of 995 | 45.2% of 911 | 50.4% of 1,015 |
| 5 | 48.9% of 436 | 54.5% of 464 | 46.0% of 404 | 55.1% of 450 | 44.2% of 412 | 50.3% of 503 |
| 6 or more | 46.6% of 399 | 50.1% of 421 | 46.9% of 350 | 55.8% of 362 | 49.3% of 359 | 50.3% of 497 |
<!-- results:end -->

Past rounds do not predict the next one.
