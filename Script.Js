let scoreHome = 0
let scoreGuest = 0
let spanHome = document.getElementById("home-span")
let spanGuest = document.getElementById("guest-span")

function addonehome (){
    scoreHome++
    spanHome.textContent = scoreHome
}

function addtwohome(){
    scoreHome++
    scoreHome++
    spanHome.textContent = scoreHome
}

function addthreehome(){
    scoreHome++
    scoreHome++
    scoreHome++
    spanHome.textContent = scoreHome
}

function addoneguest(){
    scoreGuest++
    spanGuest.textContent = scoreGuest
}

function addtwoguest(){
    scoreGuest++
    scoreGuest++
    spanGuest.textContent = scoreGuest
}

function addthreeguest(){
     scoreGuest++
     scoreGuest++
     scoreGuest++
    spanGuest.textContent = scoreGuest
}
