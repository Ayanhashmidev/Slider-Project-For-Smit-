let Cards = document.querySelectorAll('.Card')
let count = 0;

Cards.forEach(function(slide, index){
    slide.style.left=`${index * 100}%`
})

function myFn(){
    Cards.forEach(function(curval){
        curval.style.transform = `translateX(-${count * 100}%)`
    })
}

setInterval (function(){
    count++;
    if(count == Cards.length){
        count = 0;
    }
    myFn()
}, 2000)