export type Rng = () => number;

export interface Company {
    name: string;
    priceCents: number;
}

export interface Market {
    tickCount: number;
    companies: Company[];
}

const MIN_PRICE_CENTS = 1;
const MIN_CHANGE_CENTS = -5;
const MAX_CHANGE_CENTS = 5;

export function createMarket(): Market {
    return {
        tickCount: 0,
        companies: [{ name: "Pear", priceCents: 100 }],
    };
}

/** Advances the market by one step: every price moves once. */
export function tick(market: Market, rng: Rng): void {
    for (const company of market.companies) {
        const change = randomBetween(MIN_CHANGE_CENTS, MAX_CHANGE_CENTS, rng);
        company.priceCents = Math.max(MIN_PRICE_CENTS, company.priceCents + change);
    }
    market.tickCount += 1;
}

/** Returns a whole number from min to max, including both ends. */
export function randomBetween(min: number, max: number, rng: Rng): number {
    return Math.floor(min + rng() * (max - min + 1));
}
