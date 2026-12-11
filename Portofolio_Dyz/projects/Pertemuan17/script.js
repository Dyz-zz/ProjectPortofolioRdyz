let tombol = document.getElementById("Tomboltema");

tombol.addEventListener("click",function() {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")){
        tombol.innerHTML= "</i>light mode";
    }else{  
        tombol.innerHTML= "</i>dark mode";

    }
})