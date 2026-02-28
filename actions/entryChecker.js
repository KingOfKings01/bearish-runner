export function entryChecker(currentcandle, bearishEngulfingCandle) {
    if (currentcandle === undefined || bearishEngulfingCandle === undefined) return false

    if (currentcandle.close >= bearishEngulfingCandle.low) return false

    if (currentcandle.close >= currentcandle.ST10x2) return false

    const nextCandleTime = new Date(currentcandle.time * 1000).toLocaleString()
    console.log("Entry condition met. Place the order on the next candle open.")
    console.log("Current candle time is:", nextCandleTime)
    return true
}