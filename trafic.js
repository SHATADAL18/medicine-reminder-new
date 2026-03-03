let roadNames = ["North", "South", "East", "West"];
let traffic = [0,0,0,0];
let aiMode = true;

function generateTraffic(){
    for(let i=0;i<4;i++){
        traffic[i] = Math.floor(Math.random()*100);
    }
}

function clearActive(){
    document.querySelectorAll(".road").forEach(r=>{
        r.classList.remove("active");
        r.classList.remove("flash");
    });
}

function activateRoad(index){
    clearActive();
    document.getElementById("road"+index).classList.add("active");
    document.getElementById("activeRoad").innerText = roadNames[index];
}

function startSystem(){
    generateTraffic();
    let maxIndex = traffic.indexOf(Math.max(...traffic));
    activateRoad(maxIndex);
    setTimeout(startSystem,3000);
}

function activateEmergency(){
    clearActive();
    document.getElementById("road0").classList.add("flash");
    document.getElementById("activeRoad").innerText = "North (Emergency 🚨)";
}

function toggleAI(){
    aiMode = !aiMode;
    alert("AI Mode: " + (aiMode ? "ON 🧠" : "OFF ❌"));
}