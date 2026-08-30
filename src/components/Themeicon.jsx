import React, { useContext } from 'react'
import { MoonIcon } from '@heroicons/react/24/solid'
import ThemeContext from '../context/ThemeContext'

const Themeicon = () => {
  const { darkMode, setDarkMode } = useContext(ThemeContext)

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
  }
  return (
    <button className={`rounded-lg border-1 border-neutral-400 p-2 absolute right-10 shadow-lg 
      ${ darkMode ? "shadow-gray-800" : null}
      `}
      onClick={toggleDarkMode}
      aria-label="Toggle dark mode"
    >
        <MoonIcon className={`h-6 w-6 cursor-pointer stroke-1 fill-none stroke-neutral-400 
          ${darkMode ? "fill-yellow-400 stroke-yellow-400" : "fill-none stroke-neutral-400"}
          `}/>
    </button>
  )
}

export default Themeicon