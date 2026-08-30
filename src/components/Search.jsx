import React, { useContext, useState, useEffect } from 'react'
import { mockResults } from '../constants/mock'
import { XMarkIcon, MagnifyingGlassIcon } from '@heroicons/react/24/solid'
import SearchResults from './SearchResults';
import ThemeContext from '../context/ThemeContext';
import { searchSymbol } from '../api/Api-stock';

const Search = () => {

    const [input, setInput] = useState(""); //this is to get the input from the users for the company they wanna look for
    const [bestSearchMatches, setBestSearchMatches] = useState([]);

    const {darkMode} = useContext(ThemeContext)

    const clear = () => {
        setInput("");
        setBestSearchMatches([]);
    }

    const updateBestMatches = async () => {
        try {
            if (input) {
                const searchResults = await searchSymbol(input)
                const result = searchResults['bestMatches']
                setBestSearchMatches(result)
            }
        } catch (error) {
            setBestSearchMatches([])
            console.log(error)
        }
    }

  return (
    <div className={`flex items-center my-4 border-2 rounded-md relative z-50 w-96 
    ${darkMode ? "bg-gray-900 border-gray-800" : "bg-white border-neutral-200"}
    `}>
        <input type='text' value={input} 
        className={`w-full px-4 py-2 focus:outline-none rounded-md 
            ${darkMode ? "bg-gray-900" : null}
        `}
        placeholder='Search Company Stock' 
        onChange={(event) => {setInput(event.target.value)}} 
        onKeyDown ={(event) => { 
            if(event.key === "Enter"){
                updateBestMatches();
        } }}/>

        {input && (
            <button onClick={clear}>
            <XMarkIcon className='h-4 w-4 fill-gray-300 mx-0.5' />
        </button>
        )}

        <button onClick={updateBestMatches} aria-label='Search' className='h-8 w-8 bg-indigo-600 rounded-md flex justify-center items-center m-1 p-2'>
            <MagnifyingGlassIcon className='h-4 w-4 fill-gray-300'/>
        </button>


        {input && bestSearchMatches.length > 0 ? <SearchResults results={bestSearchMatches} /> : null}
    </div>
  )
}

export default Search