function changeBackground(){
    backgroundB = document.body
    setInterval(()=>{
        randomNo = Math.ceil(10*Math.random() + 1);
        backgroundB.style.background = `url("images/${randomNo}.jpg")`
        backgroundB.style.backgroundSize ="cover";
        backgroundB.style.position="center";
    },3000)
}
changeBackground()

let buttonAnimation = ()=> {
    clsButton = document.getElementsByClassName("clsbutton")[0]

    clsButton.style.boxShadow="0px 0px 2px 1px #3a3a3a  ";
    clsButton.style.fontSize="1.8em";
    clsButton.style.transform="scale(0.95)"
    
    setTimeout(()=>{
        clsButton.style.boxShadow="0px 0px 4px 1px #ffffff";
        clsButton.style.fontSize="1.9em";
        clsButton.style.transform="scale(1)"
        
    },200);
}
