let btn = document.querySelector("#btn")
let inp = document.querySelector("input")
btn.addEventListener("click",function(){
    inp.click()
})

inp.addEventListener("change",function(detl){
    console.log(detl.target.value)
    btn.textContent=detl.target.value;
})