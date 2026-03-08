// mockData.js — Realistic fake DEX token pairs

const MOCK_PAIRS = [
  { rank: 1, symbol: "BONK", name: "Bonk", quoteCurrency: "SOL", chain: "SOL", price: 0.00002341, age: "2d", ageHours: 48, txns: 184320, volume: 48200000, makers: 12400, change5m: 1.24, change1h: 3.87, change6h: -2.14, change24h: 18.44, pairAddress: "DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263", boosts: 420, liquidity: 4200000, marketCap: 580000000, fdv: 650000000, imageUrl: "https://assets.coingecko.com/coins/images/28600/small/bonk.jpg" },
  { rank: 2, symbol: "WIF", name: "dogwifhat", quoteCurrency: "SOL", chain: "SOL", price: 2.4821, age: "5d", ageHours: 120, txns: 98210, volume: 32100000, makers: 9800, change5m: -0.43, change1h: -1.22, change6h: 4.11, change24h: -8.32, pairAddress: "EKpQGSJtjMFqKZ9KQanSqYXRcF8fBopzLHYxdM65zcjm", boosts: 310, liquidity: 8100000, marketCap: 2480000000, fdv: 2480000000, imageUrl: "https://assets.coingecko.com/coins/images/33566/small/wif.png" },
  { rank: 3, symbol: "POPCAT", name: "Popcat", quoteCurrency: "SOL", chain: "SOL", price: 0.7823, age: "12d", ageHours: 288, txns: 72340, volume: 24800000, makers: 7210, change5m: 2.11, change1h: 5.33, change6h: 8.91, change24h: 22.17, pairAddress: "FRhB8L7Y9Qq41qZXYaJgL6gWWFwFt7FezwpY2b5S8DnZ", boosts: 190, liquidity: 3400000, marketCap: 780000000, fdv: 780000000, imageUrl: "https://assets.coingecko.com/coins/images/39730/small/popcat.jpeg" },
  { rank: 4, symbol: "FARTCOIN", name: "Fartcoin", quoteCurrency: "SOL", chain: "SOL", price: 0.3412, age: "3d", ageHours: 72, txns: 61200, volume: 18700000, makers: 5430, change5m: 0.87, change1h: 2.14, change6h: -1.88, change24h: 6.71, pairAddress: "9BB6NFEcjBCtnNLFko2FqVQBq8HHM13kCyYcdQbgpump", boosts: 88, liquidity: 2100000, marketCap: 340000000, fdv: 340000000 },
  { rank: 5, symbol: "MOODENG", name: "Moo Deng", quoteCurrency: "SOL", chain: "SOL", price: 0.05621, age: "8d", ageHours: 192, txns: 54890, volume: 15200000, makers: 4980, change5m: -1.33, change1h: -3.77, change6h: -7.22, change24h: -15.44, pairAddress: "ED5nyyWEzpPPiWimP8vYm7sD7TD3LAt3Q3gRTWHzc8yy", boosts: 55, liquidity: 1800000, marketCap: 56200000, fdv: 56200000 },
  { rank: 6, symbol: "PENGU", name: "Pudgy Penguins", quoteCurrency: "SOL", chain: "SOL", price: 0.01843, age: "15d", ageHours: 360, txns: 48120, volume: 12400000, makers: 4100, change5m: 0.21, change1h: 0.88, change6h: 1.44, change24h: 3.21, pairAddress: "2zMMhcVQEXDtdE6vsFS7S7D5oUodfJHE8vd1gnBouauv", boosts: 145, liquidity: 2900000, marketCap: 1840000000, fdv: 1840000000 },
  { rank: 7, symbol: "AI16Z", name: "ai16z", quoteCurrency: "SOL", chain: "SOL", price: 0.4123, age: "22d", ageHours: 528, txns: 43780, volume: 9800000, makers: 3890, change5m: 3.41, change1h: 7.22, change6h: 12.88, change24h: 31.44, pairAddress: "HeLp6NuQkmYB4pYWo2zYs22mESHXPQYzXbB8n4V98jwC", boosts: 280, liquidity: 5400000, marketCap: 412000000, fdv: 412000000 },
  { rank: 8, symbol: "TRUMP", name: "OFFICIAL TRUMP", quoteCurrency: "SOL", chain: "SOL", price: 9.8410, age: "45d", ageHours: 1080, txns: 38920, volume: 48100000, makers: 3210, change5m: -0.77, change1h: -2.11, change6h: -4.33, change24h: -11.22, pairAddress: "6p6xgHyF7AeE6TZkSmFsko444wqoP15icUSqi2jfGiPN", boosts: 512, liquidity: 22000000, marketCap: 1960000000, fdv: 1960000000, imageUrl: "https://assets.coingecko.com/coins/images/53095/small/trump.png" },
  { rank: 9, symbol: "MELANIA", name: "MELANIA MEME", quoteCurrency: "SOL", chain: "SOL", price: 2.1200, age: "43d", ageHours: 1032, txns: 31240, volume: 7200000, makers: 2870, change5m: 0.44, change1h: 1.22, change6h: 2.11, change24h: 5.88, pairAddress: "FUAfBo2jgks6gB4Z4LfZkqSZgzNucisEHqnNebaRxM1P", boosts: 201, liquidity: 4100000, marketCap: 212000000, fdv: 212000000 },
  { rank: 10, symbol: "PNUT", name: "Peanut the Squirrel", quoteCurrency: "SOL", chain: "SOL", price: 0.2341, age: "60d", ageHours: 1440, txns: 28400, volume: 6100000, makers: 2540, change5m: -2.11, change1h: -4.88, change6h: -9.22, change24h: -20.11, pairAddress: "2qEHjDLDLbuBgRYvsxhc5D6uDWAivNFZGan56P1tpump", boosts: 67, liquidity: 1400000, marketCap: 234000000, fdv: 234000000 },
  { rank: 11, symbol: "PEPE", name: "Pepe", quoteCurrency: "WETH", chain: "ETH", price: 0.00001341, age: "90d", ageHours: 2160, txns: 24100, volume: 82000000, makers: 9800, change5m: 1.88, change1h: 3.44, change6h: 5.11, change24h: 12.33, pairAddress: "0xa43fe16908251ee70ef74718545e4fe6c5ccec9f", boosts: 334, liquidity: 18000000, marketCap: 5600000000, fdv: 5600000000, imageUrl: "https://assets.coingecko.com/coins/images/29850/small/pepe-token.jpeg" },
  { rank: 12, symbol: "SHIB", name: "Shiba Inu", quoteCurrency: "WETH", chain: "ETH", price: 0.00001821, age: "180d", ageHours: 4320, txns: 19800, volume: 45000000, makers: 7100, change5m: 0.33, change1h: 0.77, change6h: 1.22, change24h: 2.44, pairAddress: "0x811beed0119b4afce20d2583eb608c6f7af1954f", boosts: 122, liquidity: 12000000, marketCap: 10700000000, fdv: 10700000000, imageUrl: "https://assets.coingecko.com/coins/images/11939/small/shiba.png" },
  { rank: 13, symbol: "FLOKI", name: "FLOKI", quoteCurrency: "WBNB", chain: "BSC", price: 0.0001231, age: "120d", ageHours: 2880, txns: 17200, volume: 28000000, makers: 5400, change5m: -0.88, change1h: -1.44, change6h: -2.11, change24h: -5.33, pairAddress: "0x43bbf5bbfa8f8c8e49d1cedc9e7ca5cd28e7b3a1", boosts: 88, liquidity: 6800000, marketCap: 1230000000, fdv: 1230000000 },
  { rank: 14, symbol: "DOGE", name: "Dogecoin", quoteCurrency: "WETH", chain: "ETH", price: 0.1821, age: "365d", ageHours: 8760, txns: 15800, volume: 120000000, makers: 6700, change5m: 0.11, change1h: 0.33, change6h: 0.88, change24h: 1.77, pairAddress: "0xc0067d751fb1172dbab1fa003efe214ee8f419b6", boosts: 445, liquidity: 45000000, marketCap: 26000000000, fdv: 26000000000, imageUrl: "https://assets.coingecko.com/coins/images/5/small/dogecoin.png" },
  { rank: 15, symbol: "BRETT", name: "Brett", quoteCurrency: "WETH", chain: "BASE", price: 0.08421, age: "55d", ageHours: 1320, txns: 14300, volume: 22000000, makers: 4210, change5m: 2.44, change1h: 5.11, change6h: 9.88, change24h: 25.44, pairAddress: "0x6a7a6c8b23d2a0b6a7a6c8b23d2a0b6a7a6c8b2", boosts: 156, liquidity: 7400000, marketCap: 840000000, fdv: 840000000 },
  { rank: 16, symbol: "VIRTUAL", name: "Virtuals Protocol", quoteCurrency: "WETH", chain: "BASE", price: 1.8421, age: "40d", ageHours: 960, txns: 12800, volume: 18000000, makers: 3780, change5m: 1.11, change1h: 2.44, change6h: 4.88, change24h: 11.22, pairAddress: "0x3fc91a3afd70395cd496c647d5a6cc9d4b2b7fad", boosts: 213, liquidity: 8900000, marketCap: 1840000000, fdv: 1840000000 },
  { rank: 17, symbol: "CAKE", name: "PancakeSwap Token", quoteCurrency: "WBNB", chain: "BSC", price: 2.4100, age: "200d", ageHours: 4800, txns: 11200, volume: 14000000, makers: 2980, change5m: -0.44, change1h: -0.88, change6h: -1.44, change24h: -3.77, pairAddress: "0x0ed7e52944161450477ee417de9cd3a859b14fd0", boosts: 78, liquidity: 5600000, marketCap: 480000000, fdv: 480000000 },
  { rank: 18, symbol: "SLERF", name: "Slerf", quoteCurrency: "SOL", chain: "SOL", price: 0.04231, age: "25d", ageHours: 600, txns: 10800, volume: 4200000, makers: 2340, change5m: -3.22, change1h: -6.44, change6h: -11.88, change24h: -28.11, pairAddress: "7BgBvyjrZX1YKz4oh9mjb8ZScatkkwb8DzFx7ByaEven", boosts: 34, liquidity: 890000, marketCap: 42300000, fdv: 42300000 },
  { rank: 19, symbol: "JUP", name: "Jupiter", quoteCurrency: "SOL", chain: "SOL", price: 0.6821, age: "120d", ageHours: 2880, txns: 9800, volume: 31000000, makers: 4120, change5m: 0.88, change1h: 1.77, change6h: 3.44, change24h: 8.11, pairAddress: "JUPyiwrYJFskUPiHa7hkeR8VUtAeFoSYbKedZNsDvCN", boosts: 198, liquidity: 12000000, marketCap: 682000000, fdv: 682000000, imageUrl: "https://assets.coingecko.com/coins/images/34188/small/jup.png" },
  { rank: 20, symbol: "RAY", name: "Raydium", quoteCurrency: "SOL", chain: "SOL", price: 3.2100, age: "150d", ageHours: 3600, txns: 8900, volume: 22000000, makers: 3100, change5m: 1.44, change1h: 3.11, change6h: 6.22, change24h: 14.88, pairAddress: "6UmmUiYoBjSrhakAobJw8BYUs93RkCebBUdZFvskvwqo", boosts: 167, liquidity: 9400000, marketCap: 321000000, fdv: 321000000, imageUrl: "https://assets.coingecko.com/coins/images/13928/small/PSigc4ie_400x400.jpg" },
  { rank: 21, symbol: "ONDO", name: "Ondo Finance", quoteCurrency: "WETH", chain: "ETH", price: 1.1240, age: "180d", ageHours: 4320, txns: 7800, volume: 42000000, makers: 2800, change5m: 0.55, change1h: 1.11, change6h: 2.22, change24h: 5.44, pairAddress: "0x9e0905249ceefffb9605e034b534544684a58be6", boosts: 145, liquidity: 18000000, marketCap: 3360000000, fdv: 11200000000 },
  { rank: 22, symbol: "HYPE", name: "Hyperliquid", quoteCurrency: "USDC", chain: "SOL", price: 18.4200, age: "90d", ageHours: 2160, txns: 6900, volume: 38000000, makers: 2410, change5m: 2.11, change1h: 4.44, change6h: 8.88, change24h: 19.77, pairAddress: "3ne4mWqdYuNiYrYZC9TrztkcE6pCkfitE1enLMEpV1AV", boosts: 322, liquidity: 24000000, marketCap: 6140000000, fdv: 6140000000 },
  { rank: 23, symbol: "GRASS", name: "Grass", quoteCurrency: "SOL", chain: "SOL", price: 1.8412, age: "75d", ageHours: 1800, txns: 6200, volume: 14000000, makers: 2100, change5m: -1.22, change1h: -2.44, change6h: -4.88, change24h: -10.11, pairAddress: "Grass7B4RdKfBCjTKgSqnXkqjwiGvQyFbuSCUJr3XXjs", boosts: 89, liquidity: 4200000, marketCap: 184000000, fdv: 1840000000 },
  { rank: 24, symbol: "ORCA", name: "Orca", quoteCurrency: "SOL", chain: "SOL", price: 2.9410, age: "200d", ageHours: 4800, txns: 5800, volume: 8400000, makers: 1890, change5m: 0.33, change1h: 0.77, change6h: 1.44, change24h: 3.22, pairAddress: "Jd4M8bfJG3sAkd82RsGWyEXoaBXQP7njFzBwEaCTuDa", boosts: 112, liquidity: 3100000, marketCap: 294000000, fdv: 294000000 },
  { rank: 25, symbol: "DRIFT", name: "Drift Protocol", quoteCurrency: "SOL", chain: "SOL", price: 0.5821, age: "95d", ageHours: 2280, txns: 5400, volume: 7200000, makers: 1720, change5m: 1.88, change1h: 3.77, change6h: 7.55, change24h: 16.22, pairAddress: "DriFtupJYLTosbwoN8koMbEYSx54aFAVLddWsbksjwg7", boosts: 78, liquidity: 2800000, marketCap: 87300000, fdv: 582000000 },
  { rank: 26, symbol: "KMNO", name: "Kamino Finance", quoteCurrency: "SOL", chain: "SOL", price: 0.09841, age: "110d", ageHours: 2640, txns: 4900, volume: 5800000, makers: 1540, change5m: -0.66, change1h: -1.33, change6h: -2.44, change24h: -6.11, pairAddress: "kmNo1hgSMjFqTLYGjR5Q6SgEqFt4UAhgDXLRMPPHUUG", boosts: 45, liquidity: 1900000, marketCap: 98400000, fdv: 984000000 },
  { rank: 27, symbol: "PYTH", name: "Pyth Network", quoteCurrency: "SOL", chain: "SOL", price: 0.2841, age: "160d", ageHours: 3840, txns: 4600, volume: 12000000, makers: 2100, change5m: 0.44, change1h: 0.88, change6h: 1.77, change24h: 4.44, pairAddress: "HZ1JovNiVvGqNLPHQJtEBzjjLD8gAypdzZZyZMCPCVZs", boosts: 134, liquidity: 5400000, marketCap: 284000000, fdv: 1420000000 },
  { rank: 28, symbol: "W", name: "Wormhole", quoteCurrency: "SOL", chain: "SOL", price: 0.1421, age: "140d", ageHours: 3360, txns: 4200, volume: 18000000, makers: 2890, change5m: -1.44, change1h: -2.88, change6h: -5.77, change24h: -12.33, pairAddress: "85VBFQZC9TZkfaptBWjvUw7YbZjy52A6mjtPGjstQAmQ", boosts: 67, liquidity: 6800000, marketCap: 142000000, fdv: 1420000000 },
  { rank: 29, symbol: "ZEUS", name: "Zeus Network", quoteCurrency: "SOL", chain: "SOL", price: 0.3214, age: "50d", ageHours: 1200, txns: 3900, volume: 4400000, makers: 1320, change5m: 3.11, change1h: 6.22, change6h: 11.44, change24h: 28.88, pairAddress: "ZEUS1aR7aX8DFFkNHByLegkGF8tLU3QRkjcRqHnCkMNU", boosts: 201, liquidity: 1800000, marketCap: 64300000, fdv: 321000000 },
  { rank: 30, symbol: "BOME", name: "BOOK OF MEME", quoteCurrency: "SOL", chain: "SOL", price: 0.00612, age: "20d", ageHours: 480, txns: 3700, volume: 3200000, makers: 1180, change5m: -2.44, change1h: -4.88, change6h: -9.77, change24h: -22.44, pairAddress: "DSUvc5qf5LJHHV5e2tD184ixotSnCnwj7i4jJa4Xsrmt", boosts: 23, liquidity: 720000, marketCap: 6120000, fdv: 6120000 },
  { rank: 31, symbol: "AERO", name: "Aerodrome Finance", quoteCurrency: "WETH", chain: "BASE", price: 0.8412, age: "100d", ageHours: 2400, txns: 8400, volume: 24000000, makers: 3210, change5m: 1.33, change1h: 2.66, change6h: 5.33, change24h: 12.77, pairAddress: "0x7f36182dee28c45de6072a34d29855bae0056ed1", boosts: 178, liquidity: 11000000, marketCap: 841000000, fdv: 841000000 },
  { rank: 32, symbol: "DEGEN", name: "Degen", quoteCurrency: "WETH", chain: "BASE", price: 0.004821, age: "65d", ageHours: 1560, txns: 7200, volume: 8800000, makers: 2100, change5m: 0.77, change1h: 1.55, change6h: 3.11, change24h: 7.44, pairAddress: "0xc9034c3e7f58003e6ae0c8438e7c8f4598312f71", boosts: 89, liquidity: 2400000, marketCap: 482000000, fdv: 482000000 },
  { rank: 33, symbol: "HIGHER", name: "higher", quoteCurrency: "WETH", chain: "BASE", price: 0.06821, age: "30d", ageHours: 720, txns: 6400, volume: 5600000, makers: 1780, change5m: 4.22, change1h: 8.44, change6h: 16.88, change24h: 42.11, pairAddress: "0x5c7bc4ab762c53e8673232b4a7e72b94e0869d21", boosts: 134, liquidity: 1800000, marketCap: 68200000, fdv: 68200000 },
  { rank: 34, symbol: "MOON", name: "Moon Token", quoteCurrency: "WBNB", chain: "BSC", price: 0.0003421, age: "18d", ageHours: 432, txns: 9800, volume: 3400000, makers: 2340, change5m: 5.44, change1h: 10.88, change6h: 21.77, change24h: 55.44, pairAddress: "0x4a81704d8c16d9fb0d7f813b2bac9c3c3c3c3c3c", boosts: 312, liquidity: 890000, marketCap: 34210000, fdv: 34210000 },
  { rank: 35, symbol: "PUMP", name: "Pump.fun Token", quoteCurrency: "SOL", chain: "SOL", price: 0.001234, age: "1d", ageHours: 24, txns: 12400, volume: 2800000, makers: 3400, change5m: 8.77, change1h: 17.55, change6h: 35.11, change24h: 88.22, pairAddress: "PumpFunTokenXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX", boosts: 445, liquidity: 420000, marketCap: 1234000, fdv: 1234000 },
  { rank: 36, symbol: "LINK", name: "Chainlink", quoteCurrency: "WETH", chain: "ETH", price: 14.8210, age: "365d", ageHours: 8760, txns: 8900, volume: 88000000, makers: 4100, change5m: 0.22, change1h: 0.44, change6h: 0.88, change24h: 2.11, pairAddress: "0xa6cc3c2531fdaa6ae1a3ca84c2855806728693e8", boosts: 234, liquidity: 42000000, marketCap: 8690000000, fdv: 8690000000, imageUrl: "https://assets.coingecko.com/coins/images/877/small/chainlink-new-logo.png" },
  { rank: 37, symbol: "UNI", name: "Uniswap", quoteCurrency: "WETH", chain: "ETH", price: 7.2100, age: "365d", ageHours: 8760, txns: 7800, volume: 64000000, makers: 3800, change5m: -0.33, change1h: -0.66, change6h: -1.33, change24h: -3.22, pairAddress: "0xd3d2e2692501a5c9ca623199d38826e513033a17", boosts: 189, liquidity: 28000000, marketCap: 4330000000, fdv: 7210000000, imageUrl: "https://assets.coingecko.com/coins/images/12504/small/uni.jpg" },
  { rank: 38, symbol: "AAVE", name: "Aave", quoteCurrency: "WETH", chain: "ETH", price: 198.40, age: "365d", ageHours: 8760, txns: 5400, volume: 48000000, makers: 2100, change5m: 0.55, change1h: 1.11, change6h: 2.22, change24h: 5.55, pairAddress: "0x5ab53ee1d48a9e0f284f4b95b0b4b6b1cbe3b7a", boosts: 167, liquidity: 22000000, marketCap: 2970000000, fdv: 2970000000, imageUrl: "https://assets.coingecko.com/coins/images/12645/small/AAVE.png" },
  { rank: 39, symbol: "PONKE", name: "PONKE", quoteCurrency: "SOL", chain: "SOL", price: 0.1821, age: "35d", ageHours: 840, txns: 5100, volume: 4800000, makers: 1540, change5m: 2.88, change1h: 5.77, change6h: 11.55, change24h: 29.11, pairAddress: "5z3EqYQo9HiCEs3R84RCDMu2n7anpDMxRhdK31CR8Ada", boosts: 156, liquidity: 1200000, marketCap: 91100000, fdv: 182000000 },
  { rank: 40, symbol: "SILLY", name: "Silly Dragon", quoteCurrency: "SOL", chain: "SOL", price: 0.03421, age: "28d", ageHours: 672, txns: 4800, volume: 3600000, makers: 1320, change5m: -1.88, change1h: -3.77, change6h: -7.55, change24h: -18.88, pairAddress: "7EYnhQoR9YM3N7UoaKRoA44Uy8JeaZV3qyouov88awMs", boosts: 45, liquidity: 840000, marketCap: 34200000, fdv: 34200000 },
  { rank: 41, symbol: "MYRO", name: "Myro", quoteCurrency: "SOL", chain: "SOL", price: 0.01241, age: "70d", ageHours: 1680, txns: 4400, volume: 2200000, makers: 1100, change5m: 1.44, change1h: 2.88, change6h: 5.77, change24h: 14.44, pairAddress: "HhJpBhRRn4g56VsyLuT8DL5Bv31HkXqsrahTTUCZeZg4", boosts: 67, liquidity: 620000, marketCap: 12410000, fdv: 12410000 },
  { rank: 42, symbol: "NEIRO", name: "Neiro on ETH", quoteCurrency: "WETH", chain: "ETH", price: 0.0008421, age: "80d", ageHours: 1920, txns: 6200, volume: 14000000, makers: 2800, change5m: 3.22, change1h: 6.44, change6h: 12.88, change24h: 32.22, pairAddress: "0x1a9c8182c09f50c8318d769245bea52c32be35bc", boosts: 211, liquidity: 4200000, marketCap: 842000000, fdv: 842000000 },
  { rank: 43, symbol: "COQ", name: "Coq Inu", quoteCurrency: "WAVAX", chain: "SOL", price: 0.0000091, age: "90d", ageHours: 2160, txns: 3800, volume: 1800000, makers: 980, change5m: -0.55, change1h: -1.11, change6h: -2.22, change24h: -5.55, pairAddress: "4HX1LKqSXRcm2Dv5KxEzVPMmcFRKHiM2cJy5DfR7abc", boosts: 34, liquidity: 480000, marketCap: 9100000, fdv: 9100000 },
  { rank: 44, symbol: "PUPS", name: "PUPS•WORLD•PEACE", quoteCurrency: "SOL", chain: "SOL", price: 5.8410, age: "55d", ageHours: 1320, txns: 3200, volume: 8400000, makers: 1240, change5m: 0.88, change1h: 1.77, change6h: 3.55, change24h: 8.88, pairAddress: "GKvZi9HYhpjPBXuVrYAMfnHaF5r5Q8HaGpvYSMmXkeE", boosts: 123, liquidity: 2800000, marketCap: 584000000, fdv: 584000000 },
  { rank: 45, symbol: "ZETA", name: "ZetaChain", quoteCurrency: "WETH", chain: "ETH", price: 0.5821, age: "100d", ageHours: 2400, txns: 4100, volume: 22000000, makers: 1890, change5m: 1.55, change1h: 3.11, change6h: 6.22, change24h: 15.55, pairAddress: "0x3fc91a3afd70395cd496c647d5a6cc9d4b2b7fab", boosts: 145, liquidity: 8400000, marketCap: 192000000, fdv: 582000000 },
  { rank: 46, symbol: "VINE", name: "Vine Coin", quoteCurrency: "SOL", chain: "SOL", price: 0.002341, age: "5d", ageHours: 120, txns: 18400, volume: 6800000, makers: 4210, change5m: 12.44, change1h: 24.88, change6h: 49.77, change24h: 124.44, pairAddress: "VineXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX", boosts: 678, liquidity: 1200000, marketCap: 2341000, fdv: 2341000 },
  { rank: 47, symbol: "PEIPEI", name: "PeiPei on ETH", quoteCurrency: "WETH", chain: "ETH", price: 0.0000341, age: "40d", ageHours: 960, txns: 3400, volume: 4200000, makers: 1420, change5m: -2.11, change1h: -4.22, change6h: -8.44, change24h: -21.11, pairAddress: "0x6982508145454ce325ddbe47a25d4ec3d2311933", boosts: 56, liquidity: 1200000, marketCap: 34100000, fdv: 34100000 },
  { rank: 48, symbol: "HIPPO", name: "Hippo Token", quoteCurrency: "WBNB", chain: "BSC", price: 0.0001841, age: "12d", ageHours: 288, txns: 8900, volume: 2400000, makers: 2100, change5m: 6.88, change1h: 13.77, change6h: 27.55, change24h: 69.11, pairAddress: "0x7a250d5630b4cf539739df2c5dacb4c659f2488d", boosts: 234, liquidity: 580000, marketCap: 18410000, fdv: 18410000 },
  { rank: 49, symbol: "MOCHI", name: "Mochi", quoteCurrency: "SOL", chain: "SOL", price: 0.008421, age: "18d", ageHours: 432, txns: 5600, volume: 1800000, makers: 1640, change5m: 3.44, change1h: 6.88, change6h: 13.77, change24h: 34.44, pairAddress: "MochiXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX", boosts: 178, liquidity: 420000, marketCap: 8421000, fdv: 8421000 },
  { rank: 50, symbol: "BANANA", name: "Banana Gun", quoteCurrency: "WETH", chain: "ETH", price: 42.1800, age: "130d", ageHours: 3120, txns: 2800, volume: 18000000, makers: 1340, change5m: 0.44, change1h: 0.88, change6h: 1.77, change24h: 4.44, pairAddress: "0x43de4318b6eb91a7cf37975dbb574396a7b5b5c6", boosts: 145, liquidity: 8400000, marketCap: 421800000, fdv: 421800000 }
];

// Chain color mapping
const CHAIN_COLORS = {
  SOL: "#9945FF",
  ETH: "#627EEA",
  BSC: "#F3BA2F",
  BASE: "#0052FF",
  MATIC: "#8247E5",
  AVAX: "#E84142",
  ARB: "#28A0F0",
  TON: "#0088CC"
};

// Chain display names
const CHAIN_NAMES = {
  SOL: "Solana",
  ETH: "Ethereum",
  BSC: "BNB Chain",
  BASE: "Base",
  MATIC: "Polygon",
  AVAX: "Avalanche",
  ARB: "Arbitrum",
  TON: "TON"
};

// Generate fake OHLC candle data for charts
function generateOHLC(basePrice, count = 120) {
  const candles = [];
  let price = basePrice;
  const now = Date.now();
  const interval = 5 * 60 * 1000; // 5 min intervals

  for (let i = count; i >= 0; i--) {
    const volatility = price * 0.02;
    const open = price;
    const change = (Math.random() - 0.48) * volatility;
    const close = Math.max(open + change, open * 0.001);
    const high = Math.max(open, close) + Math.random() * volatility * 0.5;
    const low = Math.min(open, close) - Math.random() * volatility * 0.5;
    const volume = Math.random() * 100000 + 10000;

    candles.push({
      time: Math.floor((now - i * interval) / 1000),
      open: parseFloat(open.toPrecision(6)),
      high: parseFloat(high.toPrecision(6)),
      low: parseFloat(Math.max(low, open * 0.001).toPrecision(6)),
      close: parseFloat(close.toPrecision(6)),
      volume
    });

    price = close;
  }
  return candles;
}

// Generate fake recent trades
function generateTrades(pair, count = 30) {
  const trades = [];
  const now = Date.now();
  for (let i = 0; i < count; i++) {
    const isBuy = Math.random() > 0.45;
    const price = pair.price * (1 + (Math.random() - 0.5) * 0.01);
    const amount = Math.random() * 10000 + 100;
    trades.push({
      time: now - i * (Math.random() * 30000 + 5000),
      type: isBuy ? "buy" : "sell",
      price,
      amount: parseFloat(amount.toFixed(2)),
      total: parseFloat((price * amount).toFixed(2)),
      maker: randomAddress(pair.chain)
    });
  }
  return trades;
}

function randomAddress(chain) {
  if (chain === "SOL") {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz123456789";
    return Array.from({ length: 44 }, () => chars[Math.floor(Math.random() * chars.length)]).join("");
  }
  return "0x" + Array.from({ length: 40 }, () => "0123456789abcdef"[Math.floor(Math.random() * 16)]).join("");
}
