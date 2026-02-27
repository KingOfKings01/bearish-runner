

function identifier(candles = []){
    if(candles.length === 0 ) return false

    const currentCandle = candles.at(-1)    
    const previousCandle = candles.at(-2)
    
    // condition 1
    if(!(isRed(currentCandle) && isGreen(previousCandle))) return false

    // condition 2
    if(!(currentCandle.open >= previousCandle.close && currentCandle.close <= previousCandle.open)) return false

    // condition 3
    const body = currentCandle.close - currentCandle.open
    const absBody = Math.abs(body)
    const sizeOfBearishEngulfingCandle = 0.6 * currentCandle.indicators.ATR14
    if(absBody < sizeOfBearishEngulfingCandle) return false

    // condition 4
    // if(currentCandle.close >= currentCandle.indicators.ST10x2) return false

    const currentCandleTime = new Date(currentCandle.time * 1000).toLocaleString()
    
    return {isIdentifier: "Bearish engulfing candle found. Time: " + currentCandleTime, currentCandle}
}

const isGreen = (candle) => {
    return candle.close > candle.open
}

const isRed = (candle) => {
    return candle.close < candle.open
}

module.exports = identifier