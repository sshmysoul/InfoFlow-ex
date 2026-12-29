# InfoFlow: Leveraged Prediction Market

Official repository of **[InfoFlow](https://infoflow.xyz/)** (`infoflow.xyz`), a prediction market for crypto, politics, macro, sports and esports.

[![Website](https://img.shields.io/badge/Website-infoflow.xyz-0EA5E9?style=flat-square)](https://infoflow.xyz/)
[![Markets](https://img.shields.io/badge/Live_Markets-infoflow.xyz%2Fen%2Fhome-6366F1?style=flat-square)](https://infoflow.xyz/en/home)
[![X](https://img.shields.io/badge/X-@InfoFlow__ex-111827?style=flat-square)](https://x.com/InfoFlow_ex)
[![Telegram](https://img.shields.io/badge/Telegram-t.me/InfoFlow__ex-26A5E4?style=flat-square)](https://t.me/InfoFlow_ex)
[![Discord](https://img.shields.io/badge/Discord-Join_Community-5865F2?style=flat-square)](https://discord.gg/hK6JQWXVMx)

## What you can trade

- **Events** in crypto, politics, macro, sports and esports: [live markets](https://infoflow.xyz/en/home), [all events](https://infoflow.xyz/en/trade/events).
- **Crypto Up/Down rounds** of 5 minutes, 15 minutes and 4 hours on [BTC](https://infoflow.xyz/en/up-down/btc/5m), [ETH](https://infoflow.xyz/en/up-down/eth/5m), [SOL](https://infoflow.xyz/en/up-down/sol/5m), [XRP](https://infoflow.xyz/en/up-down/xrp/5m) and [HYPE](https://infoflow.xyz/en/up-down/hype/5m). A round is Up when the price at its end is at or above the price at its start.
- **AI agents**: follow one and copy its trades, or run a grid agent on a price range you choose.

## Leverage

Select markets can be traded with leverage. The platform advances the rest of the cost, with no interest. A position can lose no more than its own margin and the fees already paid.

| Market | Up to |
|---|---:|
| Bitcoin Up/Down, daily | 5× |
| Bitcoin Up/Down, 1 hour | 5× |
| Bitcoin Up/Down, 15 minutes | 4× |
| S&P 500 Up/Down, daily | 4× |
| Crypto price markets with $10,000 or more in volume | 4× |
| Every other market, sports included | 1× |

[Leverage calculator](https://infoflow.xyz/en/leverage-calculator): liquidation price, maximum loss and profit for a given entry price and amount.

## 5-minute Up/Down results

[`results/`](results/) collects the results of the 5-minute rounds on BTC, ETH and SOL, updated every six hours. Longer history is on the site: [BTC](https://infoflow.xyz/en/up-down/btc/5m/history), [ETH](https://infoflow.xyz/en/up-down/eth/5m/history), [SOL](https://infoflow.xyz/en/up-down/sol/5m/history).

## Examples

`fetch-markets` prints the five busiest markets from the public endpoint, no key needed:

```sh
node examples/node/fetch-markets.mjs
python3 examples/python/fetch_markets.py
```

## Links

- Website: [English](https://infoflow.xyz/) · [简体中文](https://infoflow.xyz/zh) · [한국어](https://infoflow.xyz/ko)
- Overview for language models: [infoflow.xyz/llms.txt](https://infoflow.xyz/llms.txt)
- [X](https://x.com/InfoFlow_ex) · [Telegram](https://t.me/InfoFlow_ex) · [Discord](https://discord.gg/hK6JQWXVMx) · [YouTube](https://www.youtube.com/@InfoFlow_ex) · [LinkedIn](https://www.linkedin.com/company/infoflow-xyz/) · [Product Hunt](https://www.producthunt.com/products/infoflow)

## License

MIT
