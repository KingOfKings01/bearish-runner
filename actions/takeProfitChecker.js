export function takeProfitChecker(currentCandle, tradeState) {
    const { takeProfits, tpLogger } = tradeState
    const [tp1, tp2, tp3, tp4] = takeProfits

    const price = currentCandle.close
    const time = new Date(currentCandle.time * 1000).toLocaleString()

    if (!tpLogger.tp1Hit && price <= tp1) {
        console.log("TP1 hit at", time, "Price:", price)
        tpLogger.tp1Hit = true
        return "TP1_HIT"
    }

    if (!tpLogger.tp2Hit && price <= tp2) {
        console.log("TP2 hit at", time, "Price:", price)
        tpLogger.tp2Hit = true
        return "TP2_HIT"    
    }

    if (!tpLogger.tp3Hit && price <= tp3) {
        console.log("TP3 hit at", time, "Price:", price)
        tpLogger.tp3Hit = true
        return "TP3_HIT"
    }

    if (!tpLogger.tp4Hit && price <= tp4) {
        console.log("TP4 hit at", time, "Price:", price)
        tpLogger.tp4Hit = true
        return "FINAL_TP4_HIT"
    }
}