import {expect, test} from "vitest";
import { createMarket, tick, randomBetween} from "./market";

test('lowest roll', () => {
    expect(randomBetween(-5, 5, () => 0)).toBe(-5)
})

test('highest roll', () => {
    expect(randomBetween(-5, 5, () => 0.99)).toBe(5)
})

test('Changes add up: three ticks in a row build on each other', () => {
    const market = createMarket()

    for (let i = 0; i < 3; i++) {
        tick(market, () => 0.999)
    }

    expect(market.companies[0]?.priceCents).toBe(115)
})

test('Lowest Price: stock prices does not go below 1 cent', () => {
    const market = createMarket()

    for (let i = 0; i < 1000; i++) {
        tick(market, () => 0)
    }

    expect(market.companies[0]?.priceCents).toBe(1)
})


test('Tick Count: goes up by 1 each tick', () => {
    const market = createMarket()

    for (let i = 0; i < 3; i++) {
        tick(market, () => 0)
    }

    expect(market.tickCount).toBe(3)
})

test('Every Company moves', () => {
    const market = {
        tickCount: 0,
        companies: [{ name: "Pear", priceCents: 1 }, { name: "Aqua", priceCents: 1 }],
    };

    for (let i = 0; i < 3; i++) {
        tick(market, () => 0.999)
    }

    expect(market.companies[0]?.priceCents).toBe(16)
    expect(market.companies[1]?.priceCents).toBe(16)
})

test('Prices stay valid: after 10,000 ticks with Math.random', () => {
    const market = createMarket()

    for (let i = 0; i < 10000; i++) {
        tick(market, Math.random)

        expect(Number.isInteger(market.companies[0]?.priceCents)).toBe(true);
        expect(market.companies[0]?.priceCents).toBeGreaterThanOrEqual(1)
    }
})