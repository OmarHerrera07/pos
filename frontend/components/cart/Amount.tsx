import React from 'react'
import { formatCurrency } from '../../src/utils';

type AmountProps = {
    label: string
    amount: number
    discount?: boolean
}

export default function Amount({ label, amount,discount }: AmountProps) {
    return (
        <div className={`${discount && 'bg-green-400 text-green-800'} flex justify-between`}>
            <dt className='font-bold'>
                {label}
            </dt>
            <dd>
                {discount && '- '}
                { formatCurrency(amount)}
            </dd>
        </div>
    )
}
