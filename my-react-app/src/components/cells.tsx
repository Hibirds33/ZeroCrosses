type cellValue = 'X' | 'O' | null
type BoardState = cellValue[]

interface CellsProps {
    board: BoardState,
    changeCell: (id: number) => void
}

function Cells({board,
        changeCell} : CellsProps){
    return (
        <div className="cells">
          {board.map((item, index) => (
            <div className="cell" key={index} onClick={() => changeCell(index)}>{item}</div>
            ))}
        </div>

    )
}

export default Cells