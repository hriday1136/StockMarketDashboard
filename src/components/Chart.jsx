import React, { useContext, useState } from 'react'
import { mockHistoryData } from '../constants/mock'
import { AreaChart, Area, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import Card from './Card';
import ChartFilter from './ChartFilter';
import { int } from '../constants/intervals';
import ThemeContext from '../context/ThemeContext';

const Chart = ({ apiData }) => {
    const [filter, setFilter] = useState("1D");
    const {darkMode} = useContext(ThemeContext)

    const transformData = (data) => {

      if (!data?.["Time Series (Daily)"]) {
            return [];
        }

    const timeSeries = data["Time Series (Daily)"];


    if (chartData.length === 0) {
        return (
            <Card>
                <div className="flex items-center justify-center h-64">
                    <p>Loading chart data...</p>
                </div>
            </Card>
        );
    }
    
    
    return Object.entries(timeSeries)
      .map(([date, values]) => ({
        date: date,
        open: parseFloat(values["1. open"]),
      }))
      // Sort by date (oldest first)
      .sort((a, b) => new Date(a.date) - new Date(b.date));
  };

  const formatXAxisTick = (tickItem, index) => {
    const currentDate = new Date(tickItem);
    const currentMonth = currentDate.getMonth();
    const currentYear = currentDate.getFullYear();
    
    // Show first date of the dataset
    if (index === 0) return tickItem;
    
    // Check if this is the first occurrence of a new month
    if (index > 0) {
      const previousDate = new Date(chartData[index - 1].date);
      const previousMonth = previousDate.getMonth();
      const previousYear = previousDate.getFullYear();
      
      if (currentMonth !== previousMonth || currentYear !== previousYear) {
        return tickItem;
      }
    }
    
    return ''; // Hide this tick
  };

  const chartData = transformData(apiData);

  // Custom tooltip to show formatted values
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border border-gray-300 rounded shadow-lg">
          <p className="font-semibold">{`Date: ${label}`}</p>
          <p className="text-blue-600">{`Open: $${payload[0].value.toFixed(2)}`}</p>
        </div>
      );
    }
    return null;
  };

  return (

        

    <Card>
        
      <ResponsiveContainer>
        <AreaChart
          data={chartData}
        >
            <defs>
                <linearGradient id='chartColor' x1="0" y1='0' x2='0' y2='1'>
                    <stop 
                        offset='5%'
                        stopColor={darkMode ? "#312e81" : "rgb(199, 210, 254)"}
                        stopOpacity={0.8}
                    />
                    <stop
                        offset='95%'
                        stopColor={darkMode ? "#312e81" : "rgb(199, 210, 254)"}
                        stopOpacity={0} 
                    />
                </linearGradient>
            </defs>
          <XAxis 
            dataKey="date" 
            angle={-45}
            textAnchor="end"
            height={80}
            tickFormatter={formatXAxisTick}
            interval={0}
          />
          <YAxis 
            domain={['auto', 'dataMax + 1']}
            tickFormatter={(value) => `$${value.toFixed(2)}`}
          />
          <Tooltip 
            contentStyle={darkMode ? { backgroundColor: "#111827"} : null} itemStyle={darkMode ? {color: "#818cf8"} : null}
          />
          <Legend />
          <Area 
            type="monotone" 
            dataKey="open" 
            stroke="#312e81" 
            strokeWidth={0.5}
            name="Open Price"
            fill='url(#chartColor)'
          />
        </AreaChart>
      </ResponsiveContainer>
    </Card>
    
  );
    
}


export default Chart