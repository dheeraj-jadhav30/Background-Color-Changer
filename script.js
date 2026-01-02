let changer_button = document.getElementById("changer-button")
let body = document.querySelector("body")
let color_code = document.getElementById("color-code")



const color_change = () => {
    return Math.floor(Math.random() * (255 + 1))
   
}

changer_button.addEventListener("dblclick",() => {
    location.reload();
})
 
changer_button.addEventListener("click",() =>{
    let r = color_change();
    let g = color_change();
    let b = color_change();

    background_color = `rgb(${r},${g},${b})` ;
    body.style.backgroundColor = background_color;

    color_code.innerText= background_color ;

})

color_code.addEventListener("click",() => {
    navigator.clipboard.writeText(background_color)
    .then(() => {
        console.log("color copied")
    }).catch((e) => {
        console.log("copy failed",e)
    })
})

