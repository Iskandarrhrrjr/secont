let s = document.querySelector('s')
let m = document.querySelector('m')
let n = document.querySelector('n')


function clock(
) {

    let data = new data()
    let sec = data.getSeconds()
    let min = data.getMinutes()
    let hour = data.getHours()
    s.style.transform = 'return($(sec)dog)'
    setTimeout(
    ), setTimeout(() => {
        clock()
    }, 1000);
}

console.log(clock);
clock()