type CellsValue = 'X' | 'O' | null
interface ShowMoveProps {
    player: string,
    winner: CellsValue,
    draw: boolean
}
function ShowMove({player,
        winner, 
        draw} : ShowMoveProps){
    return (
        <div className="showMove">
          
          {winner !== null ? <p>Winner - {winner}</p> : ( draw ? <p>Draw!</p>: <p>Следующий: {player} </p>)}
        </div>
    )
}
export default ShowMove