$(document).ready(function(){
    $("#btn").click(function(){
        $("#demo").hide(2000)
    })



    // toggle ke liye

    $("#btn1").click(function(){
        $('#demo1').toggle(3000)
    })

// for show
    $("#btn2").click(function(){
        $("#demo2").show(3000)
    })

    // for fadein

    $("#btn3").click(function(){
        $("#demo3").fadeIn(2000)
    })
// for fadeout
    $("#btn4").click(function(){
        $("#demo4").fadeOut(2000)
    })

    // for fadetoggle
$("#btn5").click(function(){
    $("#demo5").fadeToggle(3000)

})

// slidedown

$("#btn6").click(function(){
    $("#demo6").slideDown(4000)
})


// slideup
$("#btn7").click(function(){
    $("#demo7").slideUp(4000)
})

// slidetoggle

$("#btn8").click(function(){
    $("#demo8").slideToggle(5000)
    
})
})