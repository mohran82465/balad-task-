import React, { useContext, useState } from 'react'
import { appContent } from '../context/appContext'
import { assets } from '../assets/assets';
import { FaUsers } from "react-icons/fa";
import { FaMapMarkedAlt } from "react-icons/fa";
import { MdAccessTimeFilled } from "react-icons/md";
import { FaHome } from "react-icons/fa";
import { FaCalendarAlt } from "react-icons/fa";
import { FaPersonPraying } from "react-icons/fa6";
import { FiCheck } from "react-icons/fi";
import { FiX } from "react-icons/fi";

const CountryInfo = () => {
  const { info, currencyCode, exchangeRates, praysTimes } = useContext(appContent);
  const [amount, setAmount] = useState(1);
  const [targetCurrency, setTargetCurrency] = useState("USD");

  // Conversion logic
  const countryRate = exchangeRates?.[currencyCode];   // country vs USD
  const targetRate = exchangeRates?.[targetCurrency]; // target vs USD

  let converted = null;
  if (countryRate && targetRate) {
    converted = (amount * targetRate) / countryRate;
  } return (
    <>
      <div className='mt-48 bg-white pl-10 md:pl-32'>
        <h2 className='text-2xl md:text-6xl font-extrabold text-slate-700'>Country Informations</h2>
        <p className='text-xl max-w-4xl font-thin pt-7 leading-9 text-gray-700'>For the beginning of a new paragraph marks a change of topic or a step in the development of an
          argument or of a story. In writing essays or other compositions too include.</p>
      </div>
      <div className="pt-14 grid grid-cols-1 sm:grid-cols-2  lg:grid-cols-4 gap-8 mx-auto">
        <div className="w-72 h-72 bg-slate-50 flex flex-col justify-center items-center rounded-3xl shadow-2xl">
          <div className="hover:-translate-y-5 hover:text-red-500 transition-all duration-700 flex flex-col justify-center items-center">
            <img src={info?.flags?.png} alt="" className="h-32 w-32" />
            <h3 className="mt-11 font-bold text-3xl">Flag</h3>
          </div>
        </div>

        <div className="w-72 h-72 bg-slate-50 flex justify-center items-center rounded-3xl shadow-2xl">
          <div className="hover:-translate-y-5 hover:text-red-500 transition-all duration-700 flex flex-col justify-center items-center">
            <img src={info?.coatOfArms?.png} alt="" className="h-32" />
            <h3 className="mt-11 font-bold text-3xl">Coat Of Arms</h3>
          </div>
        </div>

        <div className="w-72 h-72 bg-slate-50 flex justify-center items-center rounded-3xl shadow-2xl">
          <div className="hover:-translate-y-5 hover:text-red-500 transition-all duration-700 flex flex-col justify-center items-center">
            <img src={assets.UN} alt="" className="h-32" />
            <h3 className="mt-11 font-bold text-3xl flex justify-center items-center">
              United Nations {info?.unMember ? <FiCheck/> :<FiX/>}
            </h3>
          </div>
        </div>

        <div className="w-72 h-72 mb-32 bg-slate-50 flex justify-center items-center rounded-3xl shadow-2xl">
          <div className="hover:-translate-y-5 hover:text-red-500 transition-all duration-700 flex flex-col justify-center items-center">
            <img src={assets.independent} alt="" className="h-32" />
            <h3 className="mt-11 font-bold text-3xl flex justify-center items-center">
              Independent {info?.independent ? <FiCheck/> : <FiX/>}
            </h3>
          </div>
        </div>
      </div>

      <div className={`  bg-cover  bg-center  py-7  px-6 md:px-32  `} style={{ backgroundImage: `url(${assets.background})` }} >


        <div className='gap-5 flex flex-col justify-around items-center md:flex-row'>

          <div className="flex flex-col items-center group">
            <div
              className="w-20 h-20 rounded-full border-2 border-red-500 flex items-center justify-center 
               text-3xl transition-all duration-300  group-hover:border-spacing-3 group-hover:border-4 group-hover:border-red-50
                  group-hover:scale-125"
            >

              <FaUsers className='w-14 h-14 text-yellow-400 group-hover:text-slate-100 group-hover:border-2 rounded-full group-hover:border-red-500' />
            </div>
            <p className="text-gray-300 mt-7 text-xl font-bold group-hover:text-red-400 ">{info?.population.toLocaleString()}</p>
            <h3 className="m text-white font-thin ">Population</h3>
          </div>
          <div className='hidden md:block md:border-gray-400 md:border-l md:h-56' ></div>
          <div className="flex flex-col items-center group  ">
            <div
              className="w-20 h-20 rounded-full border-2 border-red-500 flex items-center justify-center 
               text-3xl transition-all duration-300  group-hover:border-spacing-3 group-hover:border-4 group-hover:border-red-50
                  group-hover:scale-125"
            >

              <FaMapMarkedAlt className='w-14 h-14 text-yellow-400 group-hover:text-slate-100 group-hover:border-2 rounded-full group-hover:border-red-500' />
            </div>
            <p className="text-gray-300 mt-7 text-xl font-bold group-hover:text-red-400 ">{info?.region}</p>
            <h3 className="m text-white font-thin ">Region</h3>
          </div>
          <div className='hidden md:block md:border-gray-400 md:border-l md:h-56' ></div>

          <div className="flex flex-col items-center group ">
            <div
              className="w-20 h-20 rounded-full border-2 border-red-500 flex items-center justify-center 
               text-3xl transition-all duration-300  group-hover:border-spacing-3 group-hover:border-4 group-hover:border-red-50
                  group-hover:scale-125"
            >
              <FaCalendarAlt className='w-14 h-14 text-yellow-400 group-hover:text-slate-100 group-hover:border-2 group-hover:rounded-full group-hover:border-red-500' />
            </div>
            <p className="text-gray-300 mt-7 text-xl font-bold group-hover:text-red-400 ">{info?.startOfWeek}</p>
            <h3 className="m text-white font-thin ">Start Of Week</h3>
          </div>
          <div className='hidden md:block md:border-gray-400 md:border-l md:h-56' ></div>
          <div className="flex flex-col items-center group">
            <div
              className="w-20 h-20 rounded-full border-2 border-red-500 flex items-center justify-center 
               text-3xl transition-all duration-300  group-hover:border-spacing-3 group-hover:border-4 group-hover:border-red-50
                  group-hover:scale-125"
            >
              <MdAccessTimeFilled className='w-14 h-14 text-yellow-400 group-hover:text-slate-100 group-hover:border-2 group-hover:rounded-full group-hover:border-red-500' />
            </div>
            <p className="text-gray-300 mt-7 text-xl font-bold group-hover:text-red-400 ">{info?.timezones?.[0]}</p>
            <h3 className="m text-white font-thin ">Time zone</h3>
          </div>
          <div className='hidden md:block md:border-gray-400 md:border-l md:h-56' ></div>
          <div className="flex flex-col items-center group">
            <div
              className="w-20 h-20 rounded-full border-2 border-red-500 flex items-center justify-center 
               text-3xl transition-all duration-300  group-hover:border-spacing-3 group-hover:border-4 group-hover:border-red-50
                  group-hover:scale-125"
            >
              <FaHome className='w-14 h-14 text-yellow-400 group-hover:text-slate-100 group-hover:border-2 group-hover:rounded-full group-hover:border-red-500' />
            </div>
            <p className="text-gray-300 mt-7 text-xl font-bold group-hover:text-red-400 ">{info?.capital?.[0]}</p>
            <h3 className="m text-white font-thin ">Capital</h3>
          </div>
        </div>
        {/* break down  */}
        <div className='gap-5 flex flex-col justify-around items-center md:flex-row'>
          <div className="flex flex-col items-center group">
            <div
              className="w-20 h-20 rounded-full border-2 border-red-500 flex items-center justify-center 
               text-3xl transition-all duration-300  group-hover:border-spacing-3 group-hover:border-4 group-hover:border-red-50
                  group-hover:scale-125"
            >
              <FaHome className='w-14 h-14 text-yellow-400 group-hover:text-slate-100 group-hover:border-2 group-hover:rounded-full group-hover:border-red-500' />
            </div>
            <p className="text-gray-300 mt-1 text-xl font-bold group-hover:text-red-400 ">Currency</p>
            <p className="text-gray-300 mt-1 text-xl font-bold group-hover:text-red-400 "> Exchange </p>
            <p className="text-gray-300 mt-1 text-xl font-bold group-hover:text-red-400 ">Rates</p>
          </div>
          <div className='hidden md:block md:border-gray-400 md:border-l md:h-56' ></div>
          <div className='flex flex-col items-center justify-center'>
            <input
              type="number"
              className="border px-2 py-1 mb-3"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />          <div className='flex w-full  justify-between gap-5 mt-4 items-stretch'>
              <select className='w-1/2 py-2 px-1 bg-red-500 text-white' value="USD" >
                <option value={currencyCode} >{currencyCode}</option>
              </select>
              <select
                className="w-1/2 py-2 px-1 bg-red-500 text-white"
                value={targetCurrency}
                onChange={(e) => setTargetCurrency(e.target.value)}
              >
                <optgroup label="Currencies">
                  {exchangeRates &&
                    Object.entries(exchangeRates).map(([currency]) => (
                      <option key={currency} value={currency}>
                        {currency}
                      </option>
                    ))}
                </optgroup>
              </select>
            </div>
            {converted !== null && (
              <p className="mt-4 text-lg font-bold text-slate-100">
                {amount} {currencyCode} = {converted.toFixed(2)} {targetCurrency}
              </p>
            )}

          </div>
          <div className='hidden md:block md:border-gray-400 md:border-l md:h-56' ></div>
          <div className="flex flex-col items-center group">
            <div
              className="w-20 h-20 rounded-full border-2 border-red-500 flex items-center justify-center 
               text-3xl transition-all duration-300  group-hover:border-spacing-3 group-hover:border-4 group-hover:border-red-50
                  group-hover:scale-125"
            >
              <FaPersonPraying className='w-14 h-14 text-yellow-400 group-hover:text-slate-100 group-hover:border-2 group-hover:rounded-full group-hover:border-red-500' />
            </div>
            <p className="text-gray-300 mt-1 text-xl font-bold group-hover:text-red-400 ">Pray</p>
            <p className="text-gray-300 mt-1 text-xl font-bold group-hover:text-red-400 "> Times </p>
          </div>
          <div className='hidden md:block md:border-gray-400 md:border-l md:h-56' ></div>
          <div className='flex flex-col  group'>
            <p className='text-xl  font-semibold text-gray-300'> Fajr :  <span className='ml-3 group-hover:text-red-400'>{praysTimes?.Fajr}</span> </p>
            <p className='text-xl  font-semibold text-gray-300'> Dhuhr :  <span className='ml-3 group-hover:text-red-400'>{praysTimes?.Dhuhr}</span> </p>
            <p className='text-xl  font-semibold text-gray-300'> Asr :  <span className='ml-3 group-hover:text-red-400'>{praysTimes?.Asr}</span> </p>
            <p className='text-xl  font-semibold text-gray-300'> Maghrib :  <span className='ml-3 group-hover:text-red-400'>{praysTimes?.Maghrib}</span> </p>
            <p className='text-xl  font-semibold text-gray-300'> Isha :  <span className='ml-3 group-hover:text-red-400'>{praysTimes?.Isha}</span> </p>
          </div>
        </div>

      </div>
    </>
  )
}

export default CountryInfo