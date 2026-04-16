function alerts(){
    //alert("hello, world!"); it works
    document.getElementById("something").style.fontSize = "24pt";
}


function clicker(){
    //alert("hello, world!"); it works
    if (document.getElementById("fancy").checked){
        document.getElementById("something").style.fontWeight = "bold";
        document.getElementById("something").style.color = "blue";
        document.getElementById("something").style.textDecoration = "underline";
    }

    if (document.getElementById("normals").checked){
        document.getElementById("something").style.fontWeight = "normal";
        document.getElementById("something").style.textDecoration = "none";
        document.getElementById("something").style.color = "black";
    }

}


function changer(){
    document.getElementById("something").value = document.getElementById("something").value.toUpperCase();
    var parts = document.getElementById("something").value.split(" ");
    document.getElementById("something").value = parts.join("_") + "-Moo";
}