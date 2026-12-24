import Footter from "./Components/fotteer"
import Maintext from "./Components/Maintext"
import Propositos from "./Components/Propositos"

function App() {
  return(
    <div className='bg-[#16171d] min-h-screen  flex flex-col'>
      <div className="h-34">

      </div>
      <div>
          <Maintext/>
      </div>
      <div className="flex justify-center">
              <Propositos/>
      </div>
      <div>
          <Footter/>
      </div>
    </div>
  )
}

export default App
