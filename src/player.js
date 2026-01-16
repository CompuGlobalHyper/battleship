import { Gameboard } from './gameboard.js'

class Player {
    constructor(name = "Computer", size = 10, turn = false) {
        this.name = name;
        this.board = new Gameboard(size)
        this.gameOver = false
        this.turn = turn
        this.lastHitRow = null
        this.lastHitCol = null
    }
}

export const com = new Player(false)
export const human = new Player("Human", 10, true)

com.board.init()
human.board.init()