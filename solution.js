document.getElementById("task1").innerText = "Changed using 'innerText'.";

document.getElementById("task2").innerHTML = "<button>Submit</button>";

document.body.style.backgroundColor = "#232323";

/*  querySelcetorAll(".item")
        Returns NodeList - static - does not auto update if the DOM changes
        Has forEach()  
    getElementsByClassName("item")
        Returns HTML Collection - dynamic updates
        Dynamic updates
*/
 
const items = document.querySelectorAll(".item");
items.forEach(el => {
    el.style.border = "3px solid purple";
});

document.getElementById("task5").href = 'https://www.springboard.com/';

document.getElementById("task6").value = "DOM Master";

document.getElementById("task7").classList.add("new-class");

//SAME ??
//document.getElementById("task8").innerHTML = "<button>New</button>";

let btn = document.createElement("button")
btn.innerText= "New";
document.getElementById("task8").append(btn);

document.getElementById("task9").remove();
 