
import './App.css'
import Search from './Components/Search';

function App() {
  

  return (
    <>
    <main>
      <div className="pattern"></div>
      <div className="wrapper">
        <header>
          <img className='w-[12rem]' src="./hero.png" alt="" />
          <h1 className='text-[2.2rem] text-center w-[32rem]'>Stream a wide library of <span className='text-gradient'>movies</span> and <span className='text-redd'>tv-shows</span> at <span className='reflex'>your</span> disposal</h1>
        </header>
        <Search/>
      </div>
    </main>
    </>
  )
}

export default App
