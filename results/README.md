# InfoFlow 5-minute Up/Down results

One file per coin and month, for example `btc-5m/2026-12.csv`. Updated every six hours by [`scripts/update-results.mjs`](../scripts/update-results.mjs).

| Column | Meaning |
|---|---|
| `round_start_utc` | When the round started, in UTC. A round lasts five minutes. |
| `result` | `Up`: the price at the end was at or above the price at the start. `Down`: it was below. `Void`: the round has no winner. |

A round that is missing has no result yet.

<!-- results:start -->
Updated 2026-12-30 23:49 UTC.

| Last 30 days | Rounds | Up | Down | Longest run of Up | Longest run of Down |
|---|---:|---:|---:|---:|---:|
| Bitcoin | 8,640 | 49.4% | 50.6% | 11 | 12 |
| Ethereum | 8,639 | 49.4% | 50.6% | 10 | 9 |
| Solana | 8,639 | 48.8% | 51.2% | 14 | 10 |

| Since 2026-09-12 | Rounds | Up | Down | Longest run of Up | Longest run of Down |
|---|---:|---:|---:|---:|---:|
| Bitcoin | 31,057 | 49.6% | 50.4% | 12 | 13 |
| Ethereum | 31,055 | 49.4% | 50.6% | 14 | 12 |
| Solana | 31,056 | 49.1% | 50.9% | 14 | 13 |

How often the next round goes Up, by how many rounds in a row went the same way before it:

| In a row | Bitcoin, after Up | Bitcoin, after Down | Ethereum, after Up | Ethereum, after Down | Solana, after Up | Solana, after Down |
|---|---:|---:|---:|---:|---:|---:|
| 1 | 50.3% of 7,822 | 48.5% of 7,823 | 49.6% of 7,914 | 49.1% of 7,915 | 50.3% of 7,805 | 48.8% of 7,805 |
| 2 | 49.1% of 3,937 | 50.8% of 4,031 | 47.9% of 3,923 | 50.7% of 4,025 | 47.3% of 3,928 | 49.6% of 3,998 |
| 3 | 45.8% of 1,931 | 52.3% of 1,984 | 46.6% of 1,876 | 50.2% of 1,982 | 48.4% of 1,858 | 50.0% of 2,012 |
| 4 | 48.8% of 885 | 51.8% of 946 | 45.8% of 875 | 54.9% of 987 | 45.2% of 900 | 50.4% of 1,005 |
| 5 | 48.8% of 432 | 54.8% of 456 | 46.1% of 401 | 55.5% of 445 | 43.7% of 407 | 50.6% of 498 |
| 6 or more | 46.3% of 393 | 49.9% of 413 | 47.0% of 349 | 55.3% of 358 | 48.9% of 348 | 50.4% of 488 |
<!-- results:end -->

Past rounds do not predict the next one.
