import {Flex, Tag, Typography, Divider} from "antd";

const CoinInfoModal = ({coin}) => {
    return (
        <>
            <Flex align='center'>
                <img src={coin.icon} alt={coin.name} style={{width: 40, marginRight: 10}}/>
                <Typography.Title level={2} style={{margin: 0}}>{coin.symbol} {coin.name}</Typography.Title>
            </Flex>
            <Divider/>
            <Typography.Paragraph>{coin.description}</Typography.Paragraph>
            <Typography.Text strong> 1 hours:
                <Tag color={coin.priceChange1h > 0 ? 'green' : 'red'}>{coin.priceChange1h.toFixed(2)}%</Tag>
            </Typography.Text>
            <Typography.Text strong> 1 day:
                <Tag color={coin.priceChange1d > 0 ? 'green' : 'red'}>{coin.priceChange1d.toFixed(2)}%</Tag>
            </Typography.Text>
            <Typography.Text strong> 1 week:
                <Tag color={coin.priceChange1w > 0 ? 'green' : 'red'}>{coin.priceChange1w.toFixed(2)}%</Tag>
            </Typography.Text>
            <Typography.Paragraph>Price: {coin.price.toFixed(2)}$</Typography.Paragraph>
            <Typography.Paragraph>Market Cap: {coin.marketCap.toFixed(2)}$</Typography.Paragraph>
            <Typography.Paragraph>Price BTC: {coin.priceBtc.toFixed(2)}</Typography.Paragraph>
            {coin.contractAddress &&
                <Typography.Paragraph>Contract Address: {coin.contractAddress}</Typography.Paragraph>}

        </>

    );
};

export default CoinInfoModal;
