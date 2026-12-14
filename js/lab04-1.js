$(function(){ //READY Event Functions

 // Button Event Handler
$("#Button").click(function(){
    
//1.1
document.body.children[0].children[0].innerText = "My Lab04 jQuery DOM Example";
//1.2
document.body.children[1].children[0].children[0].style.color = "red";
document.body.children[1].children[0].children[1].style.color = "green";
document.body.children[1].children[0].children[2].style.color = "blue";
document.body.children[1].children[0].children[3].style.color = "yellow";
document.body.children[1].children[0].children[4].style.color = "grey";
document.body.children[1].children[0].children[5].style.color = "black";

//1.3
document.getElementById("dog").innerHTML = "<img src='image/shiba.png' style='max-width:150px'>";
//jQuery example
$("#cat").html("<img src='image/cat.png' style='max-width:100px'>");
//hide
//$("#cat").hide();
//$("#cat").show();

//1.4
//var ol = document.body.children[1].children[1];
//var li = document.createElement('li');

//ol.appendChild(li);
//document.body.children[1].children[1].children[2].innerHTML = "<img src='image/rat.png' style='max-width:150px'>";


// jQuery
$("#animallist").append("<li><img src='image/rat.png' style='max-width:150px'></li>");

});

});