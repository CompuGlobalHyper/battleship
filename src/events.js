import { com, human } from "./player.js"
import { getCell, init, reset, renderShips} from "./dom.js"

const status = document.querySelector(".status")

export const eventsInIt = () => {
    document.addEventListener("click", (event) => {
    const target = event.target
        if (target.classList.contains('comp') 
            && !target.classList.contains('hit')
            && !target.classList.contains('hit-miss')
            && human.turn) {
            let row = [target.dataset.row]
            let col = [target.dataset.col]
            if (com.board.recieveAttack(row, col)) {
                    console.log("You hit a ship")
                    target.classList.add("hit")
                    target.classList.remove("hide")
            } else {
                human.turn = false
                console.log("You missed")
                target.classList.add("hit-miss")
                status.textContent = "Computer's turn"
                setTimeout(() => {
                    computerTurn()
                }, 2000)        
            }
            if (human.board.gameOver(com.board)) {
                human.gameOver = true
                status.textContent = "Game over, the computer wins. Reset to play again."
                console.log("Game over, the computer wins.")
                human.turn = true
                return
            } else if (human.board.gameOver(human.board)) {
                human.gameOver = true
                human.turn = true
                status.textContent = "Game over, you win! Reset to play again."
                console.log("Game over, you win!")
                return
            }
        }
        if (target.classList.contains("reset")) {
            human.board.emptyGrid(human.board)
            com.board.emptyGrid(com.board)
            human.gameOver = false
            reset()
            init()
        }
        if (target.classList.contains("start")) {
            if (!human.board.countShips()) {
                console.log("Place all ships please")
                status.textContent = "Place all ships please"
                return
            }
            human.board.active = true
            com.board.randomPlacement()
            renderShips(com.board, "comp", true)
            //renderShips(com.board, "spy")
            return
        }
        if (!human.board.active && !human.gameOver) {
            if (target.classList.contains("piece") && !target.classList.contains(".chose")) {
                const pieces = document.querySelectorAll(".piece")
                pieces.forEach(piece => {
                    piece.classList.remove("active")
                })
                target.classList.add("active")
            }
            if (!target.classList.contains("ship") && target.classList.contains("human")) {
                const selectedPiece = document.querySelector('.active')
                if (!selectedPiece) return
                const id = selectedPiece.id
                let row = Number([target.dataset.row])
                let col = Number([target.dataset.col])
                let ship = human.board.findShip(id)
                if(!human.board.placeShip(ship, ship.shipLength, ship.isVertical, row, col)) return
                renderShips(human.board, "human")
                selectedPiece.classList.remove("active")
                selectedPiece.classList.add("chose")
            }
            else if (target.classList.contains("ship") && target.classList.contains("human")) {
                
                let row = Number([target.dataset.row])
                let col = Number([target.dataset.col])
                const ship = human.board.grid[row][col].hasShip
                console.log(ship)
                human.board.rotateShip(ship)
                renderShips(human.board, "human")
            }
            if (target.classList.contains("random")) {
                human.board.emptyGrid(human.board)
                com.board.emptyGrid(com.board)
                human.board.active = false
                reset()
                init()
                human.board.randomPlacement()
                renderShips(human.board, "human")
            }
        }
    }) 
}

function computerTurn() {
    let { row, col, hit } = human.board.compAttack()
    let cell = getCell(row, col, "human")
    if (hit) {
        console.log("The computer hit your ship")
        cell.classList.add("hit")
        setTimeout(() => {
            computerTurn()
        }, 2000)
    } else {
        console.log("Computer missed")
        cell.classList.add("hit-miss")
        human.turn = true
        status.textContent = "Your turn"
    }
    

} 