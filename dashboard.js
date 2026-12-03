const nameInput=
document.getElementById("nameInput");
const saveName= document.getElementById("saveName");
const username = document.getElementById("username");

saveName.addEventListener("click",function(){

    const name = nameInput.value.trim();

    if (name !=="") {
        username.textContent =name;
        localStorage.setItem("username",name);

        nameForm.style.display="none";
    }
})
