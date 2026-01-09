const Ship = require('./ship.js')

class Gameboard {
    constructor(size) {
        this.active = true
        this.size = size
        this.grid = Array.from({ length: size }, () => Array.from({ length: size }, () => ({ hasShip: false, beenHit: false })))
        this.shipOptions = []
        this.shipChoiceArray = [4, 3, 3, 2, 2, 2, 1, 1, 1, 1]
        this.shipPerimeter = [[-1, 0], [-1, 1], [0, 1], [1, 1], [1, 0], [1, -1], [0, -1], [-1, -1]]

    }
    init() {
    }
    createShip(shipLength, isVertical) {
        const ship = new Ship(shipLength, isVertical)
        this.shipOptions.push(ship)
    }
    checkValidCoord (row, col) {
        if (row < 0 || col < 0 || row > this.size - 1 || col > this.size - 1) return false
        return true
    }
    checkPerimeter(row, col) {
        for (let [xrow, ycol] of this.shipPerimeter) {
            let newRow = xrow + row
            let newCol = ycol + col
            if (!this.checkValidCoord(newRow, newCol, this.size)) continue
            else if (this.grid[newRow][newCol].hasShip) return false
        }
        return true
    }
    placeShip(ship, shipLength, isVertical, row, col) {
        if (!this.checkValidCoord(row, col)) return false
        if (isVertical) {
            if (!this.checkValidCoord(row + shipLength - 1, col)) return false
        } else {
            if (!this.checkValidCoord(row, col + shipLength - 1)) return false
        }
        
        for (let i = 0; i < shipLength; i++) {
            const r = isVertical ? row + i : row
            const c = isVertical ? col : col + i
            if (!this.checkPerimeter(r, c)) return false
        }
        for (let i = 0; i < shipLength; i++) {
            if (isVertical) {
                this.grid[row + i][col].hasShip = ship
            } else {
                this.grid[row][col + i].hasShip = ship
            } 
        }
    return true
    }
    recieveAttack(row, col) {
        const coord = this.grid[row][col]
        if (coord.hasShip) {
            const ship = coord.hasShip
            ship.hit()
            coord.beenHit = true
            return true
        } else {
            coord.beenHit = true
            return false
        }
    }
    gameOver() {
        for (let ship of this.shipOptions) {
            if (!ship.isSunk) {
                return false
            }
        } return true
    }
}

module.exports = { Gameboard, Ship }