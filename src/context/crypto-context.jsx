import {createContext, useContext, useEffect, useState} from "react";
import {Spin, Statistic} from "antd";
import {percentDifference} from "../utils.js";
import {ArrowDownOutlined, ArrowUpOutlined} from "@ant-design/icons";
import {fakeCryptoFetch, fakeAssetsFetch} from '../api.js'

const CryptoContext = createContext({
    assets: [],
    crypto: [],
    loading: false,
})

export function CryptoContextProvider({children}) {
    const [loading, setLoading] = useState(false);
    const [crypto, setCrypto] = useState([])
    const [assets, setAssets] = useState([])

    useEffect(() => {
        async function preload() {
            setLoading(true);
            try {
                const { result } = await fakeCryptoFetch();
                const assets = await fakeAssetsFetch();

                setAssets(
                    assets.map((asset) => {
                        const coin = result.find((c) => c.id === asset.id);
                        if (!coin) return asset;

                        return {
                            grow: asset.price < coin.price,
                            growPercent: percentDifference(asset.price, coin.price),
                            totalAmount: asset.amount * coin.price,
                            totalProfit: asset.amount * coin.price - asset.amount * asset.price,
                            ...asset,
                        };
                    }),
                );

                setCrypto(result);
            } finally {
                setLoading(false);
            }
        }

        preload();
    }, []);
    return <CryptoContext.Provider value={{loading, crypto, assets,}}>{children}</CryptoContext.Provider>
}

export default CryptoContext

export function useCrypto () {
    return useContext(CryptoContext)
}