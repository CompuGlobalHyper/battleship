const { Gameboard, Ship } = require('./gameboard.js')

test('Made a gameboard', () => {
    const gameboard = new Gameboard()
    expect(gameboard.active).toBe(true)
})

test('Gameboard is the right size (2)', () => {
    const gameboard = new Gameboard(2)
    expect(gameboard.size).toBe(2)
})

test('Gameboard has a grid', () => {
    const gameboard = new Gameboard(2)
    const array = [[{ hasShip: false, beenHit: false }, { hasShip: false, beenHit: false }],
             [{ hasShip: false, beenHit: false }, { hasShip: false, beenHit: false }]]
    expect(gameboard.grid).toStrictEqual(array)
    expect(gameboard.grid[0][0].hasShip).toBeFalsy()
})

test('A vertical 2 length ship was placed on gameboard location: (0, 1)', () => {
    const gameboard = new Gameboard(2)
    gameboard.createShip(2)
    const firstShip = gameboard.shipOptions[0]
    gameboard.placeShip(firstShip, firstShip.shipLength, firstShip.isVertical, 0, 0)

    expect(gameboard.grid[0][0].hasShip).toBeTruthy()
    expect(gameboard.grid[1][0].hasShip).toBeTruthy()
})

test('A ship has taken damage at: (0, 1)', () => {
    const gameboard = new Gameboard(2)
    gameboard.createShip(2)
    const currentShip = gameboard.shipOptions[0]
    gameboard.placeShip(currentShip, currentShip.shipLength, currentShip.isVertical, 0, 1)
    gameboard.recieveAttack(0, 1)
    expect(gameboard.grid[0][1].beenHit).toBe(true)
    expect(currentShip.damage).toBe(1)
    expect(gameboard.recieveAttack(0, 1)).toBe(true)
})

test('A hit was missed', () => {
    const gameboard = new Gameboard(2)
    gameboard.recieveAttack(0, 1)
    expect(gameboard.recieveAttack(0, 1)).toBe(false)
})

test('A ship has been sunk', () => {
    const gameboard = new Gameboard(2)
    gameboard.createShip(2)
    const currentShip = gameboard.shipOptions[0]
    gameboard.placeShip(currentShip, currentShip.shipLength, currentShip.isVertical, 0, 1)
    gameboard.recieveAttack(0, 1)
    gameboard.recieveAttack(1, 1)
    expect(currentShip.sunk).toBe(true)
})
test('Check valid coordinate', () => {
    const gameboard = new Gameboard(2)
    expect(gameboard.checkValidCoord(0, -1, 2)).toBe(false)
})
test('Check perimeter', () => {
    const gameboard = new Gameboard(2)
    gameboard.grid[0][0].hasShip = true
    expect(gameboard.checkPerimeter(0, 1, 1)).toBe(false)
})

test('Tried to make two ships and place them', () => {
    const gameboard = new Gameboard(4)
    gameboard.createShip(2)
    gameboard.createShip(2)
    const firstShip = gameboard.shipOptions[0]
    const secondShip = gameboard.shipOptions[1]
    gameboard.placeShip(firstShip, firstShip.shipLength, firstShip.isVertical, 0, 0)
    gameboard.placeShip(secondShip, secondShip.shipLength, secondShip.isVertical, 1, 2)

    expect(gameboard.grid[0][0].hasShip).toBeTruthy()
    expect(gameboard.grid[1][0].hasShip).toBeTruthy()
    expect(gameboard.grid[1][2].hasShip).toBeTruthy()
    expect(gameboard.grid[2][2].hasShip).toBeTruthy()
})
test('Tried to place a ship near and on top of another', () => {
    const gameboard = new Gameboard(2)
    gameboard.createShip(2)
    gameboard.createShip(2)
    const firstShip = gameboard.shipOptions[0]
    const secondShip = gameboard.shipOptions[1]
    gameboard.placeShip(firstShip, firstShip.shipLength, firstShip.isVertical, 0, 0)

    expect(gameboard.placeShip(secondShip, secondShip.shipLength, secondShip.isVertical, 0, 0)).toBe(false)
    expect(gameboard.placeShip(secondShip, secondShip.shipLength, secondShip.isVertical, 0, 1)).toBe(false)
})

test('All ships on gameboard are sunk', () => {
    const gameboard = new Gameboard(4)
    gameboard.createShip(1)
    gameboard.createShip(1)
    const firstShip = gameboard.shipOptions[0]
    const secondShip = gameboard.shipOptions[1]
    gameboard.placeShip(firstShip, firstShip.shipLength, firstShip.isVertical, 0, 0)
    gameboard.placeShip(secondShip, secondShip.shipLength, secondShip.isVertical, 1, 2)
    gameboard.recieveAttack(0, 1)
    gameboard.recieveAttack(1, 1)
    expect(gameboard.gameOver()).toBe(true)
})

test('A standard 10x10 gameboard is initialized with unique ships ordered and ready to place', () => {
    const gameboard = new Gameboard(10)
    gameboard.init()
    const uuid = gameboard.shipOptions[0].uuid

    expect(gameboard.shipOptions[gameboard.shipOptions.length - 1].shipLength).toBe(1)
    expect(gameboard.shipOptions.length).toBe(10)
    expect(gameboard.findShip(uuid)).toBe(true)
})

test('Place a 10 ships randomly on a 10x10 grid', () => {
    const gameboard = new Gameboard(10)
    gameboard.init()
    expect(gameboard.randomPlacement()).toBe(true)
})