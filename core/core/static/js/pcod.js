let chart=null


function analyzePCOD(){

const problem=document.getElementById("pcodProblem").value

if(problem===""){
alert("Please select issue")
return
}

showAdvice(problem)

calculateHormoneScore(problem)

showDiet()

showExercise()

drawRiskChart(problem)

}



function showAdvice(problem){

const advice={

irregular:"Irregular periods with PCOD. Track cycles and reduce stress with yoga.",

weight:"Weight gain in PCOD can be managed with regular exercise and low sugar diet.",

hair:"Excess hair growth may be due to androgen imbalance.",

acne:"PCOD acne occurs due to hormonal imbalance. Maintain skincare.",

fertility:"Weight management and hormonal balance improve fertility.",

mood:"Mood swings may occur due to hormonal fluctuation."

}

document.getElementById("pcodResult").innerHTML=

"<b>Concern:</b> "+problem+"<br><br>"+advice[problem]

}



function calculateHormoneScore(problem){

let score=40

if(problem==="irregular")score+=25

if(problem==="weight")score+=15

if(problem==="hair")score+=20

if(problem==="acne")score+=10

if(problem==="fertility")score+=30

if(problem==="mood")score+=10

if(score>100)score=100

document.getElementById("hormoneScore").innerHTML=

"Hormone imbalance probability: "+score+"%"

}



function showDiet(){

const foods=[

"Leafy vegetables",

"Whole grains",

"Nuts and seeds",

"Low GI fruits",

"Protein rich foods",

"Reduce sugar intake"

]

let list=document.getElementById("dietList")

list.innerHTML=""

foods.forEach(food=>{

let li=document.createElement("li")

li.innerText=food

list.appendChild(li)

})

}



function showExercise(){

const exercises=[

"30 minutes walking",

"Yoga",

"Strength training",

"Stretching",

"Breathing exercises"

]

let list=document.getElementById("exerciseList")

list.innerHTML=""

exercises.forEach(ex=>{

let li=document.createElement("li")

li.innerText=ex

list.appendChild(li)

})

}



function trackCycle(){

const last=document.getElementById("lastPeriod").value

if(last===""){
alert("Select last period date")
return
}

let lastDate=new Date(last)

let nextDate=new Date(lastDate)

nextDate.setDate(lastDate.getDate()+28)

document.getElementById("cycleResult").innerHTML=

"Estimated next period: "+nextDate.toDateString()

}



function drawRiskChart(problem){

const risk={

irregular:70,

weight:60,

hair:50,

acne:40,

fertility:80,

mood:45

}

let value=risk[problem]

const ctx=document.getElementById("riskChart")

if(chart)chart.destroy()

chart=new Chart(ctx,{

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

maintainAspectRatio:false,

cutout:"65%",

plugins:{

legend:{position:"bottom"}

}

}

})

}