import React, { useContext, useEffect, useState } from "react";
import { assets } from "../assets/assets";
import axios from "axios";
import { appContent } from "../context/appContext";

const ChooseCountry = () => {
    const [countries, setCountries] = useState([]);
    const { setIsVisible, setCountry } = useContext(appContent);
    const getCountries = async () => {
        try {
            const { data } = await axios.get('https://restcountries.com/v3.1/all?fields=name,flags');
            // console.log(data);

            setCountries(data)
        } catch (error) {
            console.log(error);
        }
    }
    useEffect(() => {
        getCountries();
    }, [])

    const handleChooseCountry = (e) => {
        setCountry(e.target.value);
        setIsVisible(true);
    }

    return (
        <section className="py-10 bg-[#31316F]">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row items-start gap-8 " >
                    {/* Left Column */}
                    <div className="w-full md:w-1/3 lg:-translate-y-32 translate-y-0">
                        <div className="relative rounded-lg overflow-hidden shadow-lg">
                            <strong className="absolute top-5 z-20 left-0 mb-2 text-lg font-semibold text-white py-2 px-7 bg-[#40407E]">
                                World wide
                            </strong>
                            <a
                                href="https://www.youtube.com/watch?v=V1508wboZXk"
                                target="_blank"
                                rel="noreferrer"
                                className="absolute inset-0 flex items-end justify-end mr-7 mb-7 transition"
                            >
                                <img
                                    src={assets.playicon}
                                    alt="Play"
                                    className="  h-3/5 hover:opacity-60"
                                />
                            </a>
                            <img
                                src="https://www.custom-wallpaper-printing.co.uk/custom/catalog/map/world-map-miller-physical-1789.jpg"
                                alt="World map"
                                className="w-full h-auto"
                            />
                        </div>
                    </div>

                    {/* Right Column */}
                    <div className="w-full md:w-2/3">
                        <div>
                            <h5 className="text-2xl font-bold text-white mb-4">
                                Welcome to World Countries
                            </h5>
                            <p className="text-white mb-6">
                                Here we go, We can go all around the world. We'll visit every
                                corner of this earth, you and I, we'll visit everywhere.
                            </p>

                            <div>
                                <select onChange={handleChooseCountry}
                                    id="showCountriesSelect"
                                    className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    defaultValue=""
                                >
                                    <option disabled value="">
                                        Select a country
                                    </option>
                                    <optgroup label="Countries">
                                        {countries.map((country) => (
                                            <option key={country.name.common} value={country.name.common}>
                                                {country.name.common}
                                            </option>
                                        ))}
                                        {/* You can keep adding all other countries here */}
                                    </optgroup>
                                </select>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ChooseCountry;
