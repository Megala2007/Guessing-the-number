function game1(){
    window.location.href="./game2.html";
}
function win(){
    window.location.href="./game3.html";
}
function game3(){
    window.location.href="./game2.html";
}

var input=document.getElementById("numm");
var btn=document.getElementById("btn");
var mes=document.getElementById("message");
var Live=document.getElementById("Li");
var totallives=10;
var M=Math.round(Math.random()*100);
console.log(M);
btn.addEventListener("click",function valdidate(){
    let vall=input.value;
    //let z=document.getElementById("result");
    // if(z){
    //     z.remove();
    // }
    // let ptag=document.createElement('p');
    // ptag.id="result";
    if(vall==M){
        window.location.href="./game4.html";
    }else if(totallives==0){
        window.location.href="./game3.html";
    }
    else if(vall>M){
        mes.innerHTML="Your value is high";
        

    }
    else if(vall<M){
        mes.innerHTML="Your value is smaller";
        
    }

    totallives--
    Live.textContent="Lives:"+totallives;
    
    
});


