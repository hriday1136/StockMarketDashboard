import React, { useContext, useEffect, useState } from 'react'
import Card from './Card'
import { mockCompanyProfile, mockHistoryData } from '../constants/mock'
import { Quote } from '../constants/mock'
import Header from './Header'
import Details from './Details'
import Overview from './Overview'
import Chart from './Chart'
import ThemeContext from '../context/ThemeContext'
import StockContext from '../context/StockContext'
import { companyProf, compQuote, dailyStock } from '../api/Api-stock'

const Dashboard = () => {

  const { darkMode } = useContext(ThemeContext)
  const { stockSymbol } = useContext(StockContext)

 const [stkDet, setStkDet] = useState({})
 const [qte, setQte] = useState({})
 const [chrt, setChrt] = useState({})
 
  useEffect(() => {
    const updateStockDetails = async () => {
      try {
        const result = await companyProf(stockSymbol)
        setStkDet(result)
      } catch (error) {
        setStkDet({})
        console.log(error)
      }
    }

    const updateStockQuote = async () => {
      try {
        const result = await compQuote(stockSymbol)
        setQte(result)
      } catch (error) {
        setQte({})
        console.log(error)
      }
    }

   /* const updateChart = async () => {
      try {
        const result = await dailyStock(stockSymbol)
        setChrt(result)
      } catch (error) {
        setChrt({})
        console.group(error)
      }
    } */


    updateStockDetails()
    updateStockQuote()
    //updateChart()
  }, [stockSymbol])

  return (
    <div className={`h-screen grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 grid-rows-8 md:grid-rows-7 xl:grid-rows-5 auto-rows-fr gap-6 p-10 font-quicksand ${
      darkMode ? "bg-gray-900 text-gray-300" : "bg-neutral-100"
    }`}>
        <div className="col-span-1 md:col-span-2 xl:col-span-3 row-span-1 flex justify-start items-center">
            <Header name={stkDet.Name}/>
        </div>
         <div className="md:col-span-2 row-span-4">
            <Chart apiData={chrt}/>
        </div>
         <div>
            <Overview symbol={stkDet.Symbol} price={qte?.['Global Quote']?.['05. price']} currency={"USD"} change={qte?.['Global Quote']?.['09. change']} changePercentage={qte?.['Global Quote']?.['10. change percent']}/>
        </div>
         <div className="row-span-2 xl:row-span-3">
            <Details details={stkDet}/>
        </div>
    </div>
  )
}

export default Dashboard