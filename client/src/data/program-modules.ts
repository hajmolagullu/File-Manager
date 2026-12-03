import { ArrowLeftRight, Boxes, CandlestickChart, Layers, Search, TrendingUp } from "lucide-react";
import { SiBitcoin, SiEthereum } from "react-icons/si";

export const programModules = [
  {
    title: "Financial Markets",
    topics: ["Stocks", "Commodities", "Cryptocurrencies"],
    Icon: TrendingUp,
    duration: "~1h",
  },
  {
    title: "Blockchain Fundamentals",
    topics: ["Blockchain & crypto", "Cryptography", "Nodes & blocks"],
    Icon: Boxes,
    duration: "~1h",
  },
  {
    title: "Bitcoin",
    topics: ["What is Bitcoin?", "Proof of work", "Miners & mining"],
    Icon: SiBitcoin,
    duration: "~1h",
  },
  {
    title: "Ethereum & Smart Contracts",
    topics: ["What is Ethereum?", "Smart contracts", "DApps & DeFi"],
    Icon: SiEthereum,
    duration: "~1h",
  },
  {
    title: "Centralized Exchanges",
    topics: ["What is a CEX?", "Walkthrough", "Pros and cons"],
    Icon: CandlestickChart,
    duration: "~1h",
  },
  {
    title: "Decentralized Exchanges",
    topics: ["What is a DEX?", "Walkthrough (practical)", "Pros and cons"],
    Icon: ArrowLeftRight,
    duration: "~1h",
  },
  {
    title: "Important Narratives (Utilities)",
    topics: ["Stablecoins", "Tokenization", "AI in blockchain"],
    Icon: Layers,
    duration: "~1h",
  },
  {
    title: "Important Research Platforms",
    topics: ["Platform walkthrough", "Crypto project analysis", "Airdrops & ICOs"],
    Icon: Search,
    duration: "~1h",
  },
];

export const programModuleCount = programModules.length;
