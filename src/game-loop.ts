import { Market, tick } from "./simulation/market";

const TICK_DELAY_MS = 500;

export function startGameLoop(market: Market, onTick: (market: Market) => void) {
    setInterval(() => {
        tick(market, Math.random);
        onTick(market);
    }, TICK_DELAY_MS);
}