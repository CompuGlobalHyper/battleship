const Ship = require('./ship.js')

test('Make 3 length ship', () => {
    const ship = new Ship(3)
    expect(ship.shipLength).toBe(3)
})

test('Ship takes one damage', () => {
    const ship = new Ship(2)
    ship.hit()
    expect(ship.damage).toBe(1)
})

test('Ship is not sunk', () => {
    const ship = new Ship(2)
    ship.hit()
    expect(ship.sunk).toBe(false)
})

test('Ship is sunk', () => {
    const ship = new Ship()
    ship.hit()
    expect(ship.sunk).toBe(true)
})