import { createMarket, tick } from "./market";

const TICK_DELAY_MS = 500;

const market = createMarket();

setInterval(() => {
    tick(market, Math.random);

}, TICK_DELAY_MS);

function formatDollars(cents: number): string {
    return `$${(cents / 100).toFixed(2)}`;
}
