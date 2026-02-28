export function stopLossChecker(currentCandle,ST10x2) {
    if (currentCandle.close > ST10x2) {
        const currentCandleTime = new Date(currentCandle.time * 1000).toLocaleString()
        console.log("Stop Loss hit at", currentCandleTime, "Price:", currentCandle.close)
        return true
    }
    return false
}