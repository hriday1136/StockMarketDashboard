const basePath = 'https://www.alphavantage.co/query'

export const searchSymbol = async (query) => {
    const url = `${basePath}?function=SYMBOL_SEARCH&keywords=${query}&apikey=CRE24HRA24L2DNMY`
    console.log('Fetching URL:', url)
    
    const response = await fetch(url)
    console.log('Response status:', response.status, response.statusText)

    if(!response.ok){
        const message = `An error has occured: ${response.status}`
        throw new Error(message)
    }

    const data = await response.json()
    console.log('Search Symbol Data:', data)
    return data
}

export const companyProf = async (stockSymbol) => {
    const url = `${basePath}?function=OVERVIEW&symbol=${stockSymbol}&apikey=CRE24HRA24L2DNMY`
    console.log('Fetching URL:', url)
    
    const response = await fetch(url)
    console.log('Response status:', response.status, response.statusText)

    if(!response.ok){
        const message = `An error has occured: ${response.status}`
        throw new Error(message)
    }

    const data = await response.json()
    console.log('Company Profile Data:', data)
    return data
}

export const compQuote = async (stockSymbol) => {
    const url = `${basePath}?function=GLOBAL_QUOTE&symbol=${stockSymbol}&apikey=CRE24HRA24L2DNMY`
    console.log('Fetching URL:', url)
    
    const response = await fetch(url)
    console.log('Response status:', response.status, response.statusText)

    if(!response.ok){
        const message = `An error has occured: ${response.status}`
        throw new Error(message)
    }

    const data = await response.json()
    console.log('Quote Data:', data)
    return data
}

export const dailyStock = async (stockSymbol) => {
    const url = `${basePath}?function=TIME_SERIES_DAILY&symbol=${stockSymbol}&apikey=CRE24HRA24L2DNMY`
    console.log('Fetching URL:', url)
    
    const response = await fetch(url)
    console.log('Response status:', response.status, response.statusText)

    if(!response.ok){
        const message = `An error has occured: ${response.status}`
        throw new Error(message)
    }

    const data = await response.json()
    console.log('Daily Stock Data:', data)
    return data
}