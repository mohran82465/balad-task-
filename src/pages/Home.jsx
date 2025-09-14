
import Header from './../components/Header';
import ImageSlider from './../components/ImageSlider';
import ChooseCountry from './../components/ChooseCountry';
import Footer from './../components/Footer';
import Group from './../components/Group';
import { useContext } from 'react';
import { appContent } from '../context/appContext';
const Home = () => {
  const slides = [
    { url: "https://astrotalk.com/astrology-blog/wp-content/uploads/2019/11/Pyramid-e1575112938518.jpg", title1: 'Seven wonders',title2:"of the Ancient world", text: 'great pyramid of giza' },
    { url: "https://i.natgeofe.com/n/18b80fef-63f4-4423-8da0-d99ad9b614df/babylonian-oasis-artist-rendering.jpg?w=1534&h=862", title1: 'Seven wonders',title2:"of the Ancient world", text: 'hanging gardens of babylon' },
    { url: "https://i0.wp.com/drivethruhistory.com/wp-content/uploads/2018/10/3_Temple-of-Artemis-A11.jpg?fit=2000%2C1117&ssl=1", title1: 'Seven wonders',title2:"of the Ancient world", text: 'Temple of Artemis' },
  ]

  const {isVisible} = useContext(appContent); 
  return (
    <>
      <div className='flex flex-col'>

        <Header />
        <div className='w-full'>
          <ImageSlider slides={slides} />
        </div>
          <ChooseCountry />
          {isVisible && <Group />}
        <Footer />
      </div>
    </>
  )
}

export default Home