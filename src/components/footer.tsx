interface FooterProps {
    newGame: () => void,
    scoreX: number,
    scoreY: number
}

function Footer({newGame,
        scoreX,
        scoreY} : FooterProps){
    return (
        <div className="footer">
          <button onClick={newGame}>Новая игра</button>
          <div className="result">Счет: X - {scoreX} , O - {scoreY} </div>
        </div>
    )
}

export default Footer