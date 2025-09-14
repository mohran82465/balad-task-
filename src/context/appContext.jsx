// import axios from "axios";
import axios from "axios";
import { createContext, useContext, useEffect, useState } from "react";


export const appContent = createContext();

export const AppContextProvider = (props) => {
    const [isVisible, setIsVisible] = useState(false);
    const [country, setCountry] = useState(null);
    const [info, setInfo] = useState(null);
    const [countryCode, setCountryCode] = useState(null);
    const [news, setNews] = useState(null);
    const [currencyCode, setCurrencyCode] = useState(null);
    const [exchangeRates, setExchangeRates] = useState(null);
    const [latitude, setLatitude] = useState(null);
    const [longitude, setlongitude] = useState(null);
    const [praysTimes , setPraysTimes] = useState(null); 

    const today = new Date();
    const day = String(today.getDate()).padStart(2, "0");
    const month = String(today.getMonth() + 1).padStart(2, "0"); // months are 0-based
    const year = today.getFullYear();
    const formattedDate = `${day}-${month}-${year}`;

    const getCountry = async () => {
        try {
            const { data } = await axios.get(`https://restcountries.com/v3.1/name/${country}`)
            setInfo(data[0]);
            setCountryCode(data[0]?.cca2)
            setCurrencyCode(Object.keys(data[0]?.currencies)[0]);
            setLatitude(data[0]?.latlng[0]);
            setlongitude(data[0].latlng[1]);

        } catch (error) {

        }
    }
    const getNews = async () => {
        try {
            const { data } = await axios.get(`https://api.worldnewsapi.com/search-news?api-key=50477c7268d64c70a7a6fe24c7bfe163&source-countries=${countryCode}`)
            console.log(data.news);
            setNews(data.news);
        } catch (error) {

        }
    }
    const getPrayTimes = async () => {
        try {
            const { data } = await axios.get(`https://api.aladhan.com/v1//timings/${formattedDate}?latitude=${latitude}&longitude=${longitude}`)
            console.log(data.data.timings);
            
            setPraysTimes(data.data.timings); 

        } catch (error) {

        }
    }
    const getExchangeRates = async () => {
        try {
            const { data } = await axios.get('https://api.currencyfreaks.com/v2.0/rates/latest?apikey=6142897d332a4fee96eb6420e4cdf07c')
            console.log(data);
            setExchangeRates(data.rates);

        } catch (error) {

        }
    }

    const value = {
        isVisible,
        setIsVisible,
        country,
        setCountry,
        info,
        news,
        currencyCode,
        exchangeRates,
        praysTimes

    }

    useEffect(() => {
        getExchangeRates()

    }, [])
    useEffect(() => {
        getCountry()
    }, [country])
    useEffect(() => {
        getPrayTimes(); 
        getNews();
    }, [countryCode])
    return (
        <appContent.Provider value={value}>
            {props.children}
        </appContent.Provider>
    )

}