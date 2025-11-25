let inputs = document.getElementsByTagName("ul");
let output = document.getElementsByClassName("output")[0];
let clear = document.getElementsByClassName("clear")[0];


inputs[0].addEventListener('click',(e)=>{
  if(e.target.classList.contains("inputs")){
    if(output.value == "Error"){
      output.value = ""
    }
    output.value += e.target.innerText
  }
})


clear.addEventListener('click',()=>{
  output.value = ""
})


function calculate(){
  return new Promise(function(res,rej){
    if(output.value != "" && output.value != "Error"){
      res(eval(output.value))
    }else {
      rej(new Error("You must write a true value"))
    }
  }).then((result)=>{
    output.value = result
  }).catch((error)=>{
    output.value = "Error"
  })
}





