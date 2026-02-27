// isActive = true/false
// TPs = {"tp1":true, "tp2": true, ...}

const {data} = require('./data.js')

const entry = require('./actions/entry.js')
const identifier = require('./actions/identifier.js')
const e = require('express')
const candles = data.ohlc

let isIdentifier = false
let bearishEngulfingCandle = null

function runner (){
    for(let i = 0; i < candles.length-1; i++){
            if(isIdentifier){
                const nextCandle = candles[i+1]
    
                const ans = entry(nextCandle, bearishEngulfingCandle)
                
                if(ans){
                    const nextCandleTime = new Date(nextCandle.time * 1000).toLocaleString()
                    console.log("Entry condition met. Place the order on the next candle open.")
                    console.log("Current candle time is:", nextCandleTime)
                    return
                }
                
            } else {
                const currentCandle = candles[i]
                const previousCandle = candles[i+1]
        
                const twoCandles = [currentCandle, previousCandle]
                const identifierAns = identifier(twoCandles)
                console.log(identifierAns.isIdentifier)
        
                if(!!identifierAns.isIdentifier){
                    isIdentifier = true
                    bearishEngulfingCandle = identifierAns.currentCandle
                }
            }
    
    }
}


runner()