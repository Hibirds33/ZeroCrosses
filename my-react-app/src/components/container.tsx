import Cells from "./cells"
import Footer from "./footer"
import ShowMove from "./showMove"
import { useState, useEffect } from "react"

function Container(){
    type CellValue = 'X' | 'O' | null
    type Player = 'X' | 'O'
    type BoardState = CellValue[]
    const [board, setBoard] = useState<BoardState>( () => {
        const savedBoard = localStorage.getItem("board")
        if (savedBoard){
            return JSON.parse(savedBoard) as BoardState
        }
        return Array(9).fill(null)
    }) 
    const [player, setPlayer] = useState<Player>(() => {
    const saved = localStorage.getItem('player');
    return saved === 'X' || saved === 'O' ? saved : 'X';
});
    const [scoreX, setScoreX] = useState(() => Number(localStorage.getItem('scoreX')) || 0)
    const [scoreY, setScoreY] = useState(() => Number(localStorage.getItem('scoreY')) || 0)
    const line = [[0, 1, 2], [3,4,5], [6,7,8], [0,3,6], [1,4,7], [2,5,8], [0,4,8], [2,4,6]]
    
    const winner = calculateWinner(board)
    const draw = isDraw(board)

    function changeCell(id: number){
        if (winner !== null || board[id] !== null || draw) return
         const nextBoard = board.map((item, index) => {
            if(index === id){
                return player
            }
            return item
        })

        
        setBoard(nextBoard)

       

          const nextWinner = calculateWinner(nextBoard)
        if (nextWinner !== null) {
            if (nextWinner === "X") {
                setScoreX(prev => prev + 1) 
            } else {
                setScoreY(prev => prev + 1)
            }
        }
        player === "X" ? setPlayer("O") : setPlayer("X")
        
        
    }


    
    function calculateWinner(arr: BoardState){
        for(const [a, b, c] of line){
    
            if(arr[a] !== null && arr[a] === arr[b] && arr[a] === arr[c]){
                return arr[a]
            }

        }
        return null
    }

    function newGame(){
        setBoard(board.map((item) => null))
        setPlayer("X")
    }

    function isDraw(arr: BoardState){
        const newArr = arr.filter((item) => item !== null)
        if(newArr.length === 9){
            return true
        }
        return false

    }

    useEffect(() => {
  localStorage.setItem('scoreX', scoreX.toString())
  localStorage.setItem('scoreY', scoreY.toString())
  localStorage.setItem("board", JSON.stringify(board))
  localStorage.setItem('player', player)
}, [scoreX, scoreY, board, player])


    
    return (
        <div className="container">
        <ShowMove player={player} winner={winner} draw={draw} />
        <Cells board={board}
        changeCell={changeCell}
         />
        <Footer newGame={newGame} scoreX={scoreX} scoreY={scoreY}  />
      </div>
    )
}

export default Container