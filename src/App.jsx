
import { AppContextProvider } from './context/appContext';
import Home from './pages/Home';

function App() {

  return (
    <>
      <AppContextProvider>
        <Home />
      </AppContextProvider>
    </>
  )
}

export default App
