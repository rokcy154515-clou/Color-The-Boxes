const btn=document.querySelectorAll(".box")
function randomColorGenerator(){
    let val1=Math.floor(Math.random()*256)
    let val2=Math.floor(Math.random()*256)
    let val3=Math.floor(Math.random()*256)
    return `rgb(${val1},${val2},${val3})`
}
for(let i=0;i<btn.length;i++){
    btn[i].style.backgroundColor=randomColorGenerator()
    btn[i].style.color=randomColorGenerator()
}