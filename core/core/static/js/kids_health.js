// ================= GLOBAL =================

let selectedProblem = null
let chart = null


// ================= DATA =================

const ADVICE = {

cold:"Give warm fluids, rest and light food.",
cough:"Avoid cold drinks. Honey can soothe throat.",
fever:"Check temperature regularly and give fluids.",
dengue:"High fever and weakness may indicate dengue. Consult doctor.",
typhoid:"Long fever may indicate typhoid. Medical test required.",
malnutrition:"Child needs balanced nutrition and healthy meals.",
anemia:"Give iron rich foods like spinach and beetroot.",
asthma:"Avoid dust and pollution exposure.",
skin:"Keep skin clean and dry.",
stomach:"Give light food like khichdi and ORS."

}


const MEAL =
"Recommended Meal: Fruits, milk, vegetables, khichdi, coconut water."


// ================= ANALYZE =================

function analyzeKidsHealth(){

const problem = document.getElementById("problem").value

if(problem===""){
alert("Please select a problem")
return
}

selectedProblem = problem

showAdvice()

drawChart(problem)

}


// ================= SHOW ADVICE =================

function showAdvice(){

let result = document.getElementById("resultBox")
let meal = document.getElementById("mealPlan")

result.innerHTML =
"<b>Problem:</b> "+selectedProblem+
"<br><br>"+ADVICE[selectedProblem]

meal.innerHTML =
"🍎 "+MEAL

}





// ================= CHART =================
function drawChart(problem){

const severity = {
cold:30,
cough:35,
fever:50,
dengue:85,
typhoid:75,
malnutrition:65,
anemia:55,
asthma:60,
skin:40,
stomach:45
}

let value = severity[problem]

const ctx = document.getElementById("healthChart")

if(chart){
chart.destroy()
}

chart = new Chart(ctx,{

type:"doughnut",

data:{
labels:["Health Risk","Healthy"],

datasets:[{
data:[value,100-value],
backgroundColor:["#ef4444","#22c55e"]
}]
},

options:{
responsive:true,
maintainAspectRatio:false,   // important
cutout:"65%",

plugins:{
legend:{
position:"bottom"
}
}

}

})

}



// ================= HISTORY =================

function saveKidsHistory(){

if(!selectedProblem){
alert("Analyze first")
return
}

let list = document.getElementById("kidsHistory")

let li = document.createElement("li")

li.className="list-group-item"

li.innerText = selectedProblem+" - "+ADVICE[selectedProblem]

list.appendChild(li)

}



function clearKidsHistory(){

document.getElementById("kidsHistory").innerHTML=""

}