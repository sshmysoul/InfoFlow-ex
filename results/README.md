# InfoFlow 5-minute Up/Down results

One file per coin and month, for example `btc-5m/2026-12.csv`. Updated every six hours by [`scripts/update-results.mjs`](../scripts/update-results.mjs).

| Column | Meaning |
|---|---|
| `round_start_utc` | When the round started, in UTC. A round lasts five minutes. |
| `result` | `Up`: the price at the end was at or above the price at the start. `Down`: it was below. `Void`: the round has no winner. |

A round that is missing has no result yet.

<!-- results:start -->
Updated 2027-01-02 18:34 UTC.

| Last 30 days | Rounds | Up | Down | Longest run of Up | Longest run of Down |
|---|---:|---:|---:|---:|---:|
| Bitcoin | 8,640 | 49.5% | 50.5% | 11 | 10 |
| Ethereum | 8,640 | 49.6% | 50.4% | 10 | 10 |
| Solana | 8,639 | 49.4% | 50.6% | 14 | 10 |

| Since 2026-09-12 | Rounds | Up | Down | Longest run of Up | Longest run of Down |
|---|---:|---:|---:|---:|---:|
| Bitcoin | 31,858 | 49.6% | 50.4% | 12 | 13 |
| Ethereum | 31,857 | 49.4% | 50.6% | 14 | 12 |
| Solana | 31,857 | 49.1% | 50.9% | 14 | 13 |

How often the next round goes Up, by how many rounds in a row went the same way before it:

| In a row | Bitcoin, after Up | Bitcoin, after Down | Ethereum, after Up | Ethereum, after Down | Solana, after Up | Solana, after Down |
|---|---:|---:|---:|---:|---:|---:|
| 1 | 50.3% of 8,012 | 48.4% of 8,013 | 49.7% of 8,111 | 49.1% of 8,112 | 50.3% of 8,006 | 48.9% of 8,006 |
| 2 | 49.1% of 4,031 | 50.7% of 4,135 | 47.9% of 4,029 | 50.8% of 4,130 | 47.5% of 4,024 | 49.6% of 4,089 |
| 3 | 46.0% of 1,980 | 52.2% of 2,039 | 46.4% of 1,928 | 50.2% of 2,030 | 48.6% of 1,912 | 49.8% of 2,059 |
| 4 | 48.9% of 910 | 51.4% of 975 | 46.3% of 895 | 54.6% of 1,010 | 45.0% of 929 | 50.5% of 1,033 |
| 5 | 49.2% of 445 | 54.4% of 474 | 46.4% of 414 | 55.1% of 459 | 44.4% of 417 | 50.1% of 511 |
| 6 or more | 46.2% of 407 | 49.9% of 433 | 47.1% of 363 | 55.5% of 371 | 49.0% of 363 | 50.6% of 504 |
<!-- results:end -->

Past rounds do not predict the next one.
