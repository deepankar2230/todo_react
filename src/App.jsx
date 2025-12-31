import { createElement } from 'react' 
import ToDo from './todo'

function App() {

  // return createElement("div", {id:"rootDiv"},"hello div")

  // function callFun(){
  //   alert("Upside Down")
  // }

  // return (
  //   <div>
  //     <h1>Deepankar Todos</h1>
  //     <img src="https://i.guim.co.uk/img/media/344f3917f3e40dbb745e498dd31ab84e4b098981/0_901_3000_2400/master/3000.jpg?width=1200&quality=85&auto=format&fit=max&s=ac0d4a27f8be74812ac9801331e6213c" alt="not available" className='photo'  />

  //     <ul>
  //       <li>Invent new trafic lights</li>
  //       <li>Rehearse a movie scene</li>
  //       <li>Improve the spectrum technology </li>
  //     </ul>

  //     <button onClick={callFun}>click Me</button>
  //   </div>
  // )
  return(
    <div>
      <ToDo />
    </div>
  )
}

export default App
