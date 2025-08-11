input.onGesture(Gesture.ScreenDown, function () {
    music.play(music.stringPlayable("C D C F C B C C5 ", 120), music.PlaybackMode.UntilDone)
    music.play(music.stringPlayable("C D C D C E C D ", 120), music.PlaybackMode.UntilDone)
})
basic.showLeds(`
    . . # . .
    . # # # .
    # . # . #
    . # . # .
    . # . # .
    `)
basic.pause(1000)
basic.showArrow(ArrowNames.SouthEast)
record.playAudio(record.BlockingState.Blocking)
