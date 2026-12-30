# InfoFlow 5-minute Up/Down results

One file per coin and month, for example `btc-5m/2026-12.csv`. Updated every six hours by [`scripts/update-results.mjs`](../scripts/update-results.mjs).

| Column | Meaning |
|---|---|
| `round_start_utc` | When the round started, in UTC. A round lasts five minutes. |
| `result` | `Up`: the price at the end was at or above the price at the start. `Down`: it was below. `Void`: the round has no winner. |

A round that is missing has no result yet.

<!-- results:start -->
Updated 2026-12-30 06:48 UTC.

| Last 30 days | Rounds | Up | Down | Longest run of Up | Longest run of Down |
|---|---:|---:|---:|---:|---:|
| Bitcoin | 8,640 | 49.5% | 50.5% | 10 | 12 |
| Ethereum | 8,640 | 49.6% | 50.4% | 10 | 9 |
| Solana | 8,640 | 48.9% | 51.1% | 14 | 10 |

| Since 2026-09-12 | Rounds | Up | Down | Longest run of Up | Longest run of Down |
|---|---:|---:|---:|---:|---:|
| Bitcoin | 30,853 | 49.6% | 50.4% | 12 | 13 |
| Ethereum | 30,852 | 49.4% | 50.6% | 14 | 12 |
| Solana | 30,853 | 49.1% | 50.9% | 14 | 13 |

How often the next round goes Up, by how many rounds in a row went the same way before it:

| In a row | Bitcoin, after Up | Bitcoin, after Down | Ethereum, after Up | Ethereum, after Down | Solana, after Up | Solana, after Down |
|---|---:|---:|---:|---:|---:|---:|
| 1 | 50.3% of 7,771 | 48.5% of 7,773 | 49.6% of 7,866 | 49.2% of 7,868 | 50.3% of 7,758 | 48.8% of 7,759 |
| 2 | 49.2% of 3,909 | 50.7% of 4,001 | 47.8% of 3,903 | 50.7% of 3,995 | 47.3% of 3,905 | 49.7% of 3,973 |
| 3 | 45.8% of 1,922 | 52.3% of 1,970 | 46.7% of 1,866 | 50.3% of 1,967 | 48.3% of 1,847 | 50.2% of 1,997 |
| 4 | 48.8% of 881 | 51.8% of 940 | 45.7% of 871 | 54.9% of 977 | 45.2% of 893 | 50.4% of 995 |
| 5 | 48.6% of 430 | 54.5% of 453 | 45.7% of 398 | 55.8% of 441 | 43.6% of 404 | 50.5% of 493 |
| 6 or more | 45.9% of 386 | 49.9% of 413 | 46.8% of 342 | 55.2% of 353 | 48.4% of 341 | 50.4% of 484 |
<!-- results:end -->

Past rounds do not predict the next one.
