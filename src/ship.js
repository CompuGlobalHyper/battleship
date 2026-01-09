class Ship {
    constructor(shipLength = 1, isVertical = true) {
        this.shipLength = shipLength,
        this.damage = 0,
        this.sunk = false
        //Facing north is true i.e. true is equivalent to a vertical facing ship
        this.isVertical = isVertical
    }
    hit() {
        this.damage += 1
        this.isSunk()
    }
    isSunk() {
        if (this.shipLength <= this.damage) this.sunk = true
    }
}

module.exports = Ship