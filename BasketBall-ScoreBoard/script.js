const home = document.getElementById("home")
const guest = document.getElementById("guest")

let hScore = 0
let gScrore = 0

function hplusOne() {
    hScore++
    home.textContent = hScore
}
function hplusTwo() {
    hScore += 2
    home.textContent = hScore
}
function hplusThree() {
    hScore += 3
    home.textContent = hScore
}

function gplusOne() {
    gScrore++
    guest.textContent = gScrore
}
function gplusTwo() {
    gScrore += 2
    guest.textContent = gScrore
}
function gplusThree() {
    gScrore += 3
    guest.textContent = gScrore
}