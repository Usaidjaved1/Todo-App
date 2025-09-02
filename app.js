let input = document.getElementById("inp")
let text = document.getElementById("text")

editEle = null

function Add(){
if(input.value == ""){
alert("pls type Something")
return
}

if(editEle) {
editEle.innerText = input.value
editEle = null
input.value = ""
}

else{
    let newEle = document.createElement("ul")
    newEle.innerHTML=` <span> ${input.value} </span> <i class="fa-solid fa-trash  dlt"></i>  <i class="fa-solid fa-pencil edit"></i>`; 
    text.appendChild(newEle) 
    input.value = ""
     newEle.querySelector("i").addEventListener( "click", remove)
    function remove(){
        newEle.remove()
    }
newEle.querySelector(".edit").addEventListener("click" , edit)
function edit(){
    editEle = newEle.querySelector("span")
    input.value = editEle.innerText;

}

    }
}


function DeleteAll(){
text.innerHTML = ""
}