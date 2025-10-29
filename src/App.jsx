import { useState } from 'react'
import './App.css'
import Dashboard from './components/Dashboard.jsx'
import ThemeContext from './context/ThemeContext.jsx'
import StockContext from './context/StockContext.jsx'

function App() {

   const [darkMode, setDarkMode] = useState(true)
   const [stockSymbol, setStockSymbol] = useState("IBM")

  return (
    <ThemeContext.Provider value={{ darkMode, setDarkMode }}>
      <StockContext.Provider value={{ stockSymbol, setStockSymbol }}>
        <Dashboard />
      </StockContext.Provider>
    </ThemeContext.Provider>
    
  )
}

export default App
