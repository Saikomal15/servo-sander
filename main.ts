radio.setGroup(55)

basic.forever(function () {
    let x = input.acceleration(Dimension.X)
    let y = input.acceleration(Dimension.Y)


    if (x < -300) {
        radio.sendValue("s1", 180)
    } else if (x > 300) {
        radio.sendValue("s1", 0)
    }


    if (y < -300) {
        radio.sendValue("s2", 90)
    } else if (y > 300) {
        radio.sendValue("s2", 0)
    }

    basic.pause(100)
})

