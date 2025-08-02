import React , {useState,useEffect} from 'react'
import Square from './Square'
function Board() {
    const [state,setState] = useState(Array(9).fill(null))
    const [isXTurn,setIsXTurn] = useState(true);
    const [isGameDraw,setgameDraw] = useState(false);
    const [winner,setWinner] = useState(false)
    const checkWinner = () => {
        const winnerLogic = [
            [0,1,2],
            [3,4,5],
            [6,7,8],
            [0,3,6],
            [1,4,7],
            [2,5,8],
            [0,4,8],
            [2,4,6],
        ];
        for (const logic of winnerLogic) {
            const [a,b,c] = logic
            if(state[a] !== null && state[a] === state[b] && state[a] === state[c]){
                return state[a];
            }
        }
        if(!state.includes(null)) {
         return 'no-one'
        }        
        return false;
    }
    useEffect(()=>{
        const isWinner = checkWinner();
        if(isWinner === 'X' || isWinner === 'O'){
            setWinner(isWinner)
        }
        else if(isWinner === 'no-one'){
            setWinner(isWinner)
            setgameDraw(true);
        }
        else setgameDraw(false);
    },[state])

    console.log(isGameDraw)
    const handleClick = (index) => {
        if(state[index] !== null) return;
        const copyState = [...state]
        copyState[index] = (isXTurn) ? "X" : "O"
        setState(copyState);
        setIsXTurn(!isXTurn)
    }
    const newGame = () =>{
        setWinner(false)
        setState(Array(9).fill(null))
        setIsXTurn(true)
        setgameDraw(false)
    }
  return (
    <div className='board-container'>
        {winner ? (
        <> { isGameDraw ? 'Game is draw' : `${winner} won the game`  }
        <button onClick={() => newGame()}>Play Again</button>
        </>) 
        : (
      <>
      <h1 className='head'>Player {isXTurn ? 'X' : 'O'} please move </h1>
      <div className='board-row'>
        <Square onClick = {() => handleClick(0)} value = {state[0]}/>
        <Square onClick = {() => handleClick(1)} value = {state[1]}/>
        <Square onClick = {() => handleClick(2)} value = {state[2]}/>
      </div>
      <div className='board-row'>
        <Square onClick = {() => handleClick(3)} value = {state[3]}/>
        <Square onClick = {() => handleClick(4)} value = {state[4]}/>
        <Square onClick = {() => handleClick(5)} value = {state[5]}/>
      </div>
      <div className='board-row'>
        <Square onClick = {() => handleClick(6)} value = {state[6]}/>
        <Square onClick = {() => handleClick(7)} value = {state[7]}/>
        <Square onClick = {() => handleClick(8)} value = {state[8]}/>
      </div>
     </>
        )}
    </div>
  )
}
export default Board