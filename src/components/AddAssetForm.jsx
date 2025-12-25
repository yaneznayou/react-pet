import React, { useState } from 'react';
import {Flex, Select, Space, Typography, Form, Input,} from "antd";
import { useCrypto } from '../context/crypto-context';

const AddAssetForm = () => {
    const [coin, setCoin] = useState(null);
    const { crypto } = useCrypto();

    if (!coin) {
        return (

            <Select
                style={{
                    width: '100%',
                }}
                onSelect={(v) => setCoin(crypto.find((c) => c.id === v))}
                placeholder="Select coin"
                options={crypto.map((coin) => ({
                    label: coin.name,
                    value: coin.id,
                    icon: coin.icon,
                }))}
                optionRender={(option) => (
                    <Space>
                        <img
                            style={{ width: 20 }}
                            src={option.data.icon}
                            alt={option.data.label}
                        />{' '}
                        {option.data.label}
                    </Space>
                )}
            />
        );
    }

    return <form>

            <Flex align='center'>
                <img src={coin.icon} alt={coin.name} style={{width: 40, marginRight: 10}}/>
                <Typography.Title level={2} style={{margin: 0}}> {coin.name}</Typography.Title>
            </Flex>

        <Form.Item label="Amount" name="amount">
            <Input />
            <Form.Item name="amount" label="Price" >
                <Input />
            </Form.Item>
        </Form.Item>

    </form>
};

export default AddAssetForm;