import { createMarket, tick } from "./simulation/market";
import { formatDollars } from "./util/format";

const TICK_DELAY_MS = 500;

const market = createMarket();

setInterval(() => {
    tick(market, Math.random);

    for (const company of market.companies) {
        console.log(`Tick ${market.tickCount}: ${company.name} ${formatDollars(company.priceCents)}`);
    }
}, TICK_DELAY_MS);
