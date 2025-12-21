import {cryptoData, cryptoAssets} from "./data.js";


export function fakeCryptoFetch() {
    return new Promise((resolve) =>{
        setTimeout(()=>{
            resolve(cryptoData)
        }, 1)
    })
}

export function fakeAssetsFetch() {
    return new Promise((resolve) =>{
        setTimeout(()=>{
            resolve(cryptoAssets)
        }, 1)
    })
}