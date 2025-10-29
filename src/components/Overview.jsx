import React from 'react'
import Card from './Card'

const Overview = ({ symbol, price, currency, change, changePercentage }) => {
  return (
    <Card>
        <span className='absolute left-2 top-2 text-neutral-400 text-lg'>
            {symbol}
        </span>
        <div className='w-full h-full flex items-center justify-around'>
         <span className='text-2xl flex items-center'>
            ${price}
            <span className='text-lg xl:text-xl 2xl:text-2xl text-neutral-400 m-2'>
                {currency}
            </span>
        </span>  

        <span className={`text-lg xl:text-xl 2xl:text-2xl ${ change > 0 ? "text-lime-500" : "text-red-500"}`}>
           {change} <span>({changePercentage})</span>
            </span>    
        </div>
    </Card>
  )
}

export default Overview