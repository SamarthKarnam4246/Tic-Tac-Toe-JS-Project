let boxes= document.querySelectorAll(".box");
console.log(boxes)
let resetbtn=document.querySelector(".reset");

let turnX=true;

const winPattern=[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6],
]

boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        console.log("BUTTON WAS CLICKED");
        if(turnX){
            box.innerText="X";
            turnX=false;
        }
        else{
            box.innerText="O";
            turnX=true;
        }
        box.disabled=true;
        checkwinner();
        
        
    })
})


function checkwinner(){
    for(let pos of winPattern){
        console.log(pos[0],pos[1],pos[2])
        console.log(boxes[pos[0]].innerText,boxes[pos[1]].innerText,boxes[pos[2]].innerText)
        if(boxes[pos[0]].innerText!="" && boxes[pos[1]].innerText!="" && boxes[pos[2]].innerText!=""){
            if(boxes[pos[0]].innerText==boxes[pos[1]].innerText && boxes[pos[1]].innerText==boxes[pos[2]].innerText){
                console.log("Winner is",boxes[pos[0]].innerText)
                alert(`The Winner is ${boxes[pos[0]].innerText}`)
                disablebox()
               
            }
        
        }
        }
    }

resetbtn.addEventListener("click",()=>{
    for(box of boxes){
        box.innerText="";
        box.disabled=false;
    }

})
function disablebox(){
    for(let box of boxes){
        box.disabled=true;
    }
}
