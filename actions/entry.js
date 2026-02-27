function entry(currentcandle, bearishEngulfingCandle){
    if(currentcandle === undefined || bearishEngulfingCandle === undefined) return false

    if(currentcandle.close >= bearishEngulfingCandle.low) return false

    if(currentcandle.close >= currentcandle.indicators.ST10x2) return false

    return true
}


module.exports = entry