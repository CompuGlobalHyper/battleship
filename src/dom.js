import { com, human } from "./player.js"
 
//const boardPieces = document.querySelector('.pieces')
const playerGrid = document.querySelector('.player-grid-container')
const compGrid = document.querySelector('.comp-grid-container')
//const spyGrid = document.querySelector('.spy')
const piecesBoard = document.querySelector('.pieces')



const renderPieces = (gameboard) => {
    const four = document.querySelector('.four-container')
    const three = document.querySelector('.three-container')
    const two = document.querySelector('.two-container')
    const one = document.querySelector('.one-container')
    for (let ship of gameboard.shipOptions) {
        let shipRender = document.createElement('div')
        shipRender.id = ship.uuid
        let lengthString
        switch (ship.shipLength) {
            case 4:
                lengthString = "four"
                shipRender.className = `${lengthString} piece`
                four.appendChild(shipRender)
                break;
            case 3:
                lengthString = "three"
                shipRender.className = `${lengthString} piece`
                three.appendChild(shipRender)
                break;
            case 2:
                lengthString = "two"
                shipRender.className = `${lengthString} piece`
                two.appendChild(shipRender)
                break;
            case 1:
                lengthString = "one"
                shipRender.className = `${lengthString} piece`
                one.appendChild(shipRender)
                break;
        }
    }
}
const renderGrid = (gameboard, grid, player) => {
    const alphabet  = [' ', 'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J']
    const alphaRow = document.createElement('div')
    alphaRow.className = 'grid-row'
    for (let i = 0; i < 11; i++) {
        let alphaCol = document.createElement('div')
        alphaCol.className = 'cell no-border'
        alphaCol.textContent = `${alphabet[i]}`
        grid.appendChild(alphaCol)
    }
    let xCoord = 0
    for (let row of gameboard) {
        let yCoord = 0
        let numCol = document.createElement('div')
        numCol.className = 'cell no-border'
        numCol.textContent = `${xCoord + 1}`
        grid.appendChild(numCol)
        for (let col of row) {
            let cell = document.createElement('div')
            cell.className = `cell ${player}`
            cell.dataset.row = xCoord
            cell.dataset.col = yCoord
            grid.appendChild(cell)
            yCoord++
        }
    xCoord++
    }
}
export const renderShips = (board, player, hide = false) => {
    for (let i in board.grid) {
        for (let j in board.grid[i]) {
            let cell = getCell(i, j, player)
            console.log(board.grid[i][j].hasShip)
            if (board.grid[i][j].hasShip) {
                if (hide) cell.classList.add("hide")
                cell.classList.add("ship")
            } else {
                cell.classList.remove("ship")
            }
        }
    }
}
export const getCell = (row, col, player) => {
    return document.querySelector(
    `.${player}[data-row="${row}"][data-col="${col}"]`
  );
}

const renderPiecesBoard = () => {
    const fourContainer = document.createElement('div')
    fourContainer.className = "four-container piece-container"
    const threeContainer = document.createElement('div')
    threeContainer.className = "three-container piece-container"
    const twoContainer = document.createElement('div')
    twoContainer.className = "two-container piece-container"
    const oneContainer = document.createElement('div')
    oneContainer.className = "one-container piece-container"

    piecesBoard.append(fourContainer, threeContainer, twoContainer, oneContainer)
}

export const reset = () => {
    playerGrid.innerHTML = ""
    compGrid.innerHTML = ""
    //spyGrid.innerHTML = ""
    piecesBoard.innerHTML = ""

}
export const init = () => {
    renderPiecesBoard()
    renderPieces(human.board)
    renderGrid(human.board.grid, playerGrid, "human")
    renderGrid(com.board.grid, compGrid, "comp")
    //renderGrid(com.board.grid, spyGrid, "spy")
}

