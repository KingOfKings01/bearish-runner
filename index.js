import { data2 } from './data.js'
import { identifier } from './actions/identifier.js'
import { entryChecker } from './actions/entryChecker.js'
import { stopLossChecker } from './actions/stopLossChecker.js'
import { takeProfitChecker } from './actions/takeProfitChecker.js'

const candles = data2
// ================================
// FIND ENTRY
// ================================
function findEntry(startIndex) {
    let isIdentifier = false
    let bearishEngulfingCandle = null

    for (let i = startIndex; i < candles.length - 1; i++) {

        if (isIdentifier) {
            const nextCandle = candles[i + 1]
            const entry = entryChecker(nextCandle, bearishEngulfingCandle)

            if (entry) {
                console.log("Entry found at index:", i + 1)
                return i + 1
            }
        }

        const currentCandle = candles[i]
        const previousCandle = candles[i + 1]

        const identifierAns = identifier([currentCandle, previousCandle])

        if (identifierAns.isIdentifier) {
            console.log(identifierAns.isIdentifier)
            isIdentifier = true
            bearishEngulfingCandle = identifierAns.currentCandle
        }
    }

    return -1
}


// ================================
// EXECUTE TRADE
// ================================
function executeTrade(entryIndex) {

    const entryCandle = candles[entryIndex]
    const stopLoss = entryCandle.ST10x2

    const tp1 = entryCandle.open - 1.5 * (stopLoss - entryCandle.open)
    const tp2 = entryCandle.open - 2.5 * (stopLoss - entryCandle.open)
    const tp3 = entryCandle.open - 4 * (stopLoss - entryCandle.open)
    const tp4 = entryCandle.open - 5 * (stopLoss - entryCandle.open)

    console.table(entryCandle)
    console.log("Stop Loss:", stopLoss)
    console.log("TP1:", tp1)
    console.log("TP2:", tp2)
    console.log("TP3:", tp3)
    console.log("TP4:", tp4)

    const tradeState = {
        isActive: true,
        takeProfits: [tp1, tp2, tp3, tp4],
        tpLogger: {
            tp1Hit: false,
            tp2Hit: false,
            tp3Hit: false,
            tp4Hit: false
        }
    }

    for (let i = entryIndex + 1; i < candles.length; i++) {

        const currentCandle = candles[i]
        if (!currentCandle) break

        // Take Profit Check
        const tpResult = takeProfitChecker(currentCandle, tradeState)
        if (tpResult) {
            console.log("Trade closed via TP at index:", i)
        }

        // Stop Loss Check
        const trailingStopLoss = currentCandle.ST10x2
        const slResult = stopLossChecker(currentCandle, trailingStopLoss)

        if (slResult) {
            console.log("Trade closed via SL at index:", i)
            return i
        }
    }

    return candles.length - 1
}

// ================================
// MAIN LOOP
// ================================
let index = 0

while (index < candles.length - 1) {

    const entryIndex = findEntry(index)

    if (entryIndex === -1) {
        console.log("No more entries found.")
        break
    }

    const exitIndex = executeTrade(entryIndex)

    index = exitIndex + 1

    console.log("---------------------------------------------------")
}