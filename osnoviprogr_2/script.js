let timer = null;

/* 1. Генерація даних */
function generateSensorData() {
  return {
    v330: rand(315,345),
    v110: rand(105,115),
    current: rand(100,800),
    freq: rand(49.8,50.2,2),
    sf6: rand(5.5,6.5,2),
    tap: Math.floor(rand(1,10)),
    disconnector: Math.random() > 0.5 ? "Увімкнено" : "Вимкнено"
  };
}

function rand(min,max,dec=1){
  return +(Math.random()*(max-min)+min).toFixed(dec);
}

/* 2. Оновлення DOM */
function updateDisplay(d){
  setVal("v330","s330",d.v330,{min:325,max:335});
  setVal("v110","s110",d.v110,{min:108,max:112});
  setVal("current","scurrent",d.current,{min:200,max:600});
  setVal("freq","sfreq",d.freq,{min:49.9,max:50.1});
  setVal("sf6","ssf6",d.sf6,{min:5.8,max:6.2});

  document.getElementById("tap").textContent=d.tap;
  document.getElementById("disconnector").textContent=d.disconnector;
  document.getElementById("time").textContent=formatTimestamp();
}

/* 3. Перевірка статусу */
function checkStatus(value,limits){
  if(value>=limits.min && value<=limits.max) return "normal";
  if(value>=limits.min*0.95 && value<=limits.max*1.05) return "warning";
  return "critical";
}

function setVal(id,sid,val,lim){
  document.getElementById(id).textContent=val;
  const st=checkStatus(val,lim);
  const el=document.getElementById(sid);
  el.className="status "+st;
  el.textContent = st==="normal"?"🟢":st==="warning"?"🟡":"🔴";
}

/* 4. Час */
function formatTimestamp(){
  return new Date().toLocaleTimeString("uk-UA");
}

/* 5. Ручне */
function manualUpdate(){
  const data=generateSensorData();
  updateDisplay(data);
  saveData(data);
}

/* 6. Авто */
function toggleAutoUpdate(){
  const btn=document.getElementById("autoBtn");
  if(timer){
    clearInterval(timer);
    timer=null;
    btn.textContent="▶ Авто";
  }else{
    timer=setInterval(manualUpdate,3000);
    btn.textContent="⛔ Стоп";
  }
}

/* 7. localStorage */
function saveData(d){
  const arr=JSON.parse(localStorage.getItem("history")||"[]");
  arr.push({...d,time:Date.now()});
  localStorage.setItem("history",JSON.stringify(arr));
}

/* Events */
document.getElementById("manualBtn").onclick=manualUpdate;
document.getElementById("autoBtn").onclick=toggleAutoUpdate;

manualUpdate();