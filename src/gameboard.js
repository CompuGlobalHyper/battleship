const Ship = require('./ship.js')

export class Gameboard {
    constructor(size) {
        this.active = false
        this.size = size
        this.grid = Array.from({ length: size }, () => Array.from({ length: size }, () => ({ hasShip: false, beenHit: false })))
        this.shipOptions = []
        this.shipLengthArray = [4, 3, 3, 2, 2, 2, 1, 1, 1, 1]
        this.shipPerimeter = [[-1, 0], [-1, 1], [0, 1], [1, 1], [1, 0], [1, -1], [0, -1], [-1, -1]]

    }
    sortShips() {
        this.shipOptions.sort((a, b) => b.shipLength - a.shipLength)
    }
    init() {
        for (let shipLength of this.shipLengthArray) {
            this.createShip(shipLength, false)
        }
        this.sortShips()
        //this.randomPlacement()
    }
    findShip(uuid) {
        for (let ship of this.shipOptions) {
            if (ship.uuid === uuid) return ship
        }
        return false
    }
    createShip(shipLength, isVertical) {
        const ship = new Ship(shipLength, isVertical)
        this.shipOptions.push(ship)
    }
    randomPlacement() {
        for (let ship of this.shipOptions) {
            let shipLength = ship.shipLength;
            let isVertical = Math.random() < 0.5 ? true : false;
            let row = Math.floor(Math.random() * 10);
            let col = Math.floor(Math.random() * 10);
            let result = false
            while (!result) {
                result = this.placeShip(ship, shipLength, isVertical, row, col)
                row = Math.floor(Math.random() * 10);
                col = Math.floor(Math.random() * 10);
            }
        }
        return true
    }
    checkValidCoord (row, col) {
        if (row < 0 || col < 0 || row > this.size - 1 || col > this.size - 1) return false
        return true
    }
    checkPerimeter(row, col) {
        for (let [xrow, ycol] of this.shipPerimeter) {
            let newRow = xrow + row
            let newCol = ycol + col
            if (!this.checkValidCoord(newRow, newCol)) continue
            else if (this.grid[newRow][newCol].hasShip) return false
        }
        return true
    }
    placeShip(ship, shipLength, isVertical, row, col) {
        if (this.grid[row][col].hasShip) return false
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
        ship.row = row
        ship.col = col
        for (let i = 0; i < shipLength; i++) {
            if (isVertical) {
                this.grid[row + i][col].hasShip = ship
            } else {
                this.grid[row][col + i].hasShip = ship
            } 
        }
    return true
    }
    removeShip(ship) {
        let row = ship.row
        let col = ship.col
        for (let i = 0; i < ship.shipLength; i++) {
            if (ship.isVertical) {
                this.grid[row + i][col].hasShip = false
            } else {
                this.grid[row][col + i].hasShip = false
            } 
        }
    }
    rotateShip(ship) {
        this.removeShip(ship)
        ship.isVertical = !ship.isVertical
        if (this.placeShip(ship, ship.shipLength, ship.isVertical, ship.row, ship.col)){
            return true
        } else {
            ship.isVertical = !ship.isVertical
            this.placeShip(ship, ship.shipLength, ship.isVertical, ship.row, ship.col)
            return false
        }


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
    compAttack() {
        let row, col
        if (this.lastHitRow) {
            row = this.lastHitRow
            col = this.lastHitCol
        } else {
            row = Math.floor(Math.random() * 10);
            col = Math.floor(Math.random() * 10);
        }
        let result = false
        while (!result) {
            result = !this.grid[row][col].beenHit
            if (!result) {
                row = Math.floor(Math.random() * 10);
                col = Math.floor(Math.random() * 10);
            }
        }
        let hit = this.recieveAttack(row, col)
        return { row, col, hit }
    }
    emptyGrid(board) {
        for (let i in board.grid) {
            for (let j in board.grid[i]) {
                board.grid[i][j].hasShip = false
            }
        }
    }
    countShips() {
        let counter = 0
        for (let i in this.grid) {
            for (let j in this.grid[i]) {
                if (this.grid[i][j].hasShip) counter++
            }
        }
        return (counter === 20)

    }
    gameOver(board) {
        for (let ship of board.shipOptions) {
            console.log(ship.shipLength)
            console.log(ship.damage)
            console.log(ship.isSunk())
            if (!ship.isSunk()) {
                return false
            }
        }
        this.active = false
        return true
    }
}