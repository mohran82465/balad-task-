import React, { useContext } from 'react'
import { appContent } from '../context/appContext'

const Location = () => {
    const {info} = useContext(appContent); 
return (<>
        <div className='flex flex-col md:flex-row my-20  md:px-11'>
            <div className='basis-1/3 pl-7'>
                <h3 className='text-3xl font-bold text-slate-700'>Location On Map</h3>
                <p className='py-7 text-gl font-thin text-gray-600'>Discover the world with Google Maps. Experience Street View, 3D Mapping, turn-by-turn directions, indoor maps and more across your devices.</p>
                <button className='bg-red-500 hover:bg-red-600 transition-all duration-200 rounded-md text-slate-100 mt-10 py-3 px-4'>See On Google Maps</button>
            </div>
            <div className='basis-2/3 mt-7'>
                <iframe
                    title="map"
           
                    loading="lazy"
                    allowFullScreen
                    src={`https://www.google.com/maps/embed/v1/place?key=AIzaSyDCCfoXSZoK3UBns2vOgqjxikkomxkSp6k&q=${info?.name?.common}`}
                    className="rounded-lg shadow-lg h-[300px] w-full px-7"
                />

            </div>
        </div>
    </>)
}

export default Location