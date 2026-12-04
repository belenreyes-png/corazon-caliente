radio.onReceivedNumber(function (receivedNumber) {
    codi = receivedNumber % 10
    remitent = (receivedNumber - codi) / 10
    basic.showNumber(remitent)
    basic.pause(1000)
    if (codi == 1) {
        basic.showIcon(IconNames.Heart)
    }
    if (codi == 2) {
        basic.showIcon(IconNames.Happy)
    }
    if (codi == 3) {
        basic.showIcon(IconNames.Sad)
    }
    if (codi == 4) {
        basic.showIcon(IconNames.Yes)
    }
    basic.pause(2000)
    basic.clearScreen()
})
input.onButtonPressed(Button.A, function () {
    missatge += 2
    if (missatge > 4) {
        missatge = 1
    }
    basic.showNumber(missatge)
})
input.onButtonPressed(Button.B, function () {
    radio.sendNumber(membre * (10 + missatge))
    basic.showIcon(IconNames.Yes)
    basic.pause(500)
    basic.clearScreen()
})
let remitent = 0
let codi = 0
let missatge = 0
let membre = 0
radio.setGroup(44)
membre = 2
missatge = 2
basic.showNumber(membre)
basic.pause(1000)
basic.clearScreen()
