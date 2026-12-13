const button = document.getElementById("openletter");
const letter = 
  document.getElementById("secretletter");
  button.addEventListener("click",function(){
    letter.classList.toggle("show");
    if(letter.classiclist.contains("show")){
      button.textContent ="closeletter";
    }else{
      button.textContent="openletter";
    }
      });