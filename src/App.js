import './App.css';
import {FaRegHandPaper, FaRegHandRock, FaRegHandScissors} from "react-icons/fa";


function ActionIcon({action, ...props}) {
  const icons = {
    rock: FaRegHandRock,
    scissors: FaRegHandScissors,
    paper: FaRegHandPaper
  }
  const Icon = icons[action];
  return (<Icon {...props}/>);
}

function Player({name = "Player", score = 0, action = "paper"}) {
  return (
      <div className="player">
        <div className="score">
          {`${name}: ${score}`}
        </div>
        <div className="action">
          <ActionIcon action={action} size={60} />
        </div>
      </div>
      )
}

function ActionButton({action = "rock"}) {
  return (
      <button className="round-btn">
        <ActionIcon action={action} size={30}/>
      </button>
  )
}

function App() {
  return (
    <div className="center">
      <h1> Emdawg's Rock Paper Scissors App 🪨📄✂️</h1>
      <div>
        <div className="container">
          <Player name="Player" score={0} action="rock"/>
          <Player name="Computer" score={1} action="paper"/>
        </div>
        <div>
          <ActionButton action="rock"/>
          <ActionButton action="paper"/>
          <ActionButton action="scissors"/>
        </div>
        <h2>Player X won</h2>
      </div>
    </div>
  );
}

export default App;
