let ball = document.querySelector('.ball');
let container = document.querySelector('.s7');


container.addEventListener('mouseenter',()=>{
    
    gsap.to(ball,{
        opacity: 1,
        scale: 1
    })
})
container.addEventListener('mouseleave',()=>{
    
    gsap.to(ball,{
        opacity: 0,
        scale: 0
    })
})

container.addEventListener('mousemove',(dets)=>{
    gsap.to(ball,{
       left:dets.x,
       top:dets.y 

    }) 
})



let x = document.querySelector('.x');
let y = document.querySelector('.y');
let z = document.querySelector('.z');

gsap.from(x,{
    x: 400,
    duration: 2,
    delay: 1
})







