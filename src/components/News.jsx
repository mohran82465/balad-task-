import React, { useContext } from 'react'
import { BiMinus } from "react-icons/bi";
import { assets } from '../assets/assets';
import NewsCard from './NewsCard';
import { appContent } from '../context/appContext';


const News = () => {
    const { news } = useContext(appContent);
    return (
        <div className='bg-slate-200 pt-11'>

            <h2 className='ml-16 text-2xl font-bold text-slate-900'>Be Updated with City News</h2>
            <div className='flex items-center ml-16'>
                <BiMinus className='text-red-400 ' />

                <p className='text-gray-500 font-thin'>  Read the News Updates and Articles about Government</p>
            </div>
            <div className="container mx-auto p-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                {news&& news.map((data)=>(<NewsCard data={data} key={data.id} />))}

            </div>
        </div>
    )
}

export default News