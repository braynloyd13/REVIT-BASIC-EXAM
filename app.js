
const mcqs = [
["What is the primary purpose of the Project Browser?",["Manage views, sheets, schedules, and families","Create rendered images","Control project units only","Edit imported CAD"],0],
["Which element controls floor-to-floor height?",["Grid","Level","Scope Box","Reference Plane"],1],
["Which parameter affects one selected object only?",["Type Parameter","Instance Parameter","Shared Parameter","Project Parameter"],1],
["Which family type is built into Revit projects?",["System Family","Loadable Family","Nested Family","Shared Family"],0],
["Which tool creates an opening through several levels?",["Shaft Opening","Dormer Opening","Wall Opening","Vertical Opening"],0],
["Which feature standardizes view graphics?",["View Template","Workset","Design Option","Assembly"],0],
["Which item updates when model data changes?",["Schedule","Text Note","Imported Image","Detail Line"],0],
["What is the main purpose of Worksharing?",["Multiple-user collaboration","Rendering","Sheet creation","DWG export"],0],
["Which method is preferred for external CAD references?",["Link CAD","Import CAD","Explode CAD","Paste CAD"],0],
["Which view creates a vertical cut through the model?",["Section","Legend","Schedule","Drafting View"],0],
["What does a Scope Box control?",["View and datum extents","Material appearance","Family parameters","Sheet size"],0],
["Which feature manages alternative schemes?",["Design Options","Phasing","Filters","Worksets"],0],
["What is a Shared Parameter used for?",["Reusable data across projects and families","Rendering","Sheet numbering only","Wall joins"],0],
["What does View Range control?",["Visible vertical range in plan views","Sheet placement","Family categories","Export settings"],0],
["Which element defines an enclosed architectural space?",["Room","Grid","Callout","Level Head"],0],
["Which command creates repeated elements?",["Array","Trim","Align","Offset"],0],
["Which feature manages Existing and New Construction?",["Phasing","Groups","Worksets","Keynotes"],0],
["Which annotation reads model element information?",["Tag","Text Note","Filled Region","Detail Line"],0],
["What is the purpose of a title block?",["Display sheet and project information","Create walls","Control view depth","Manage links"],0],
["What is the native Revit project extension?",[".rfa",".rvt",".rte",".dwg"],1],
["Which tool aligns two or more elements?",["Align","Array","Split","Mirror"],0],
["Which file contains a Revit family?",[".rfa",".rvt",".rte",".nwc"],0],
["What is a View Filter used for?",["Control graphics based on rules","Create levels","Create sheets","Edit materials only"],0],
["Which view type is 2D and not model-based?",["Drafting View","Section","Elevation","3D View"],0],
["What does Pin do?",["Prevents accidental movement","Deletes an element","Locks a view template","Creates constraints only"],0],
["Which tool copies selected elements to another level?",["Copy to Clipboard and Paste Aligned","Array","Offset","Split"],0],
["Which schedule lists model quantities?",["Material Takeoff","Legend","Revision Schedule only","Browser Organization"],0],
["Which tool controls the displayed portion of a plan view?",["Crop Region","Project Base Point","Survey Point","Guide Grid"],0],
["What is the role of a Reference Plane in a family?",["Provides constraints and alignment references","Creates materials","Exports geometry","Controls print settings"],0],
["Which feature can organize views in the Project Browser?",["Browser Organization","View Range","Reveal Hidden Elements","Thin Lines"],0]
];

const tfs = [
["Levels control vertical placement of model elements.",true],
["Schedules update automatically when model data changes.",true],
["Imported CAD is always preferred over linked CAD.",false],
["A sheet can contain multiple views.",true],
["Rooms can calculate area and volume.",true],
["View Templates improve documentation consistency.",true],
["Worksets are used only for rendering.",false],
["Families can contain parametric constraints.",true],
["Grids are commonly used as planning references.",true],
["Revit is an object-based BIM platform.",true],
["A drafting view displays live model geometry.",false],
["A shared parameter may be used in tags and schedules.",true],
["A section box is used only in floor plans.",false],
["Pinned elements cannot be moved until unpinned.",true],
["A view template may control visibility and graphics settings.",true],
["A room can be placed in an unenclosed area and still calculate correctly.",false],
["Linking CAD generally supports better file management than importing.",true],
["Design Options are intended for construction phasing.",false],
["A Revit schedule can be placed on a sheet.",true],
["System families are saved as separate .RFA files.",false]
];

const idItems = [
["Scope Box",["extent","view","datum"]],
["Section Box",["3d","crop","section"]],
["View Range",["plan","vertical","visibility"]],
["Detail Component",["2d","detail","annotation"]],
["Design Option",["alternative","design","option"]],
["Workset",["collaboration","ownership","worksharing"]],
["Phase Filter",["phase","existing","new"]],
["Reference Plane",["reference","constraint","align"]],
["Shared Parameter",["parameter","shared","schedule"]],
["Key Schedule",["schedule","predefined","values"]],
["Project Base Point",["project","coordinate","origin"]],
["Survey Point",["survey","coordinate","site"]],
["View Template",["view","standard","graphics"]],
["View Filter",["rule","graphics","visibility"]],
["Room Separation Line",["room","boundary","separation"]],
["Callout",["detail","view","enlarged"]],
["Revision Cloud",["revision","change","cloud"]],
["Worksharing Monitor",["worksharing","user","central"]],
["Family Type",["type","parameter","family"]],
["Material Takeoff",["material","quantity","schedule"]]
];

const practicalTasks = [
["Project setup: levels, grids, units, and project information",3],
["Architectural modeling: walls, floors, roofs, and ceilings",7],
["Doors, windows, furniture, and fixtures",3],
["Stairs and railings",3],
["Rooms, tags, and room schedule",3],
["Plans, elevations, sections, and 3D views",3],
["Dimensions, tags, text, spot elevations, and keynotes",3],
["Sheets, title blocks, and view placement",3],
["Schedules and quantity extraction",1],
["PDF and DWG export",1]
];

let questions=[], current=0, answers={}, seconds=10800, timer=null, currentResultIndex=null;

function buildQuestions(){
 questions=[];
 mcqs.forEach((q,i)=>questions.push({part:"Multiple Choice",type:"mcq",index:i,text:q[0],options:q[1],answer:q[2]}));
 tfs.forEach((q,i)=>questions.push({part:"True or False",type:"tf",index:i,text:q[0],options:["True","False"],answer:q[1]?0:1}));
 idItems.forEach((q,i)=>questions.push({part:"Identification",type:"id",index:i,text:`Explain the purpose of ${q[0]}.`,keywords:q[1]}));
}

function renderNavigator(){
 navigator.innerHTML=questions.map((q,i)=>`<button class="nav-q ${answers[i]!==undefined&&answers[i]!==""?"answered":""} ${i===current?"current":""}" onclick="goTo(${i})">${i+1}</button>`).join("");
}

function renderQuestion(){
 const q=questions[current];
 partDisplay.textContent=q.part;
 questionCounter.textContent=`Question ${current+1} of ${questions.length}`;
 let body=`<div class="question-card"><h3>${current+1}. ${q.text}</h3>`;
 if(q.type==="id"){
   body+=`<textarea id="answerInput" placeholder="Enter your answer">${answers[current]||""}</textarea>`;
 }else{
   body+=`<div class="options">${q.options.map((o,i)=>`<label class="option"><input type="radio" name="answer" value="${i}" ${Number(answers[current])===i?"checked":""}>${o}</label>`).join("")}</div>`;
 }
 body+="</div>"; questionArea.innerHTML=body;
 prevBtn.disabled=current===0;
 nextBtn.classList.toggle("hidden",current===questions.length-1);
 submitExamBtn.classList.toggle("hidden",current!==questions.length-1);
 progressBar.style.width=`${Object.keys(answers).filter(k=>answers[k]!==""&&answers[k]!==undefined).length/questions.length*100}%`;
 renderNavigator();
}

function capture(){
 const q=questions[current];
 if(q.type==="id") answers[current]=document.getElementById("answerInput").value.trim();
 else { const v=document.querySelector('input[name="answer"]:checked'); if(v) answers[current]=Number(v.value); }
}

window.goTo=function(i){capture();current=i;renderQuestion();}

function tick(){
 seconds--;
 const h=String(Math.floor(seconds/3600)).padStart(2,"0"),m=String(Math.floor(seconds%3600/60)).padStart(2,"0"),s=String(seconds%60).padStart(2,"0");
 timerDisplay.textContent=`${h}:${m}:${s}`;
 if(seconds<=0){clearInterval(timer);submitExam(true);}
}

startExamBtn.onclick=()=>{
 if(!candidateName.value.trim()||!candidateId.value.trim()){alert("Candidate name and ID are required.");return;}
 buildQuestions(); current=0; answers={};
 candidateDisplay.textContent=`${candidateName.value} (${candidateId.value})`;
 loginView.classList.add("hidden");examView.classList.remove("hidden");
 renderQuestion(); timer=setInterval(tick,1000);
};

prevBtn.onclick=()=>{capture();if(current>0){current--;renderQuestion();}};
nextBtn.onclick=()=>{capture();if(current<questions.length-1){current++;renderQuestion();}};
saveBtn.onclick=()=>{capture();localStorage.setItem("revitExamProgress",JSON.stringify({candidate:{name:candidateName.value,id:candidateId.value,position:position.value,email:email.value},answers,current,seconds}));alert("Progress saved in this browser.");};
submitExamBtn.onclick=()=>submitExam(false);

function scoreIdentification(text,keywords){
 const s=text.toLowerCase(); return keywords.some(k=>s.includes(k))?1:0;
}

function submitExam(auto){
 capture();
 if(!auto && !confirm("Submit the examination now?")) return;
 clearInterval(timer);
 let mcqScore=0,tfScore=0,idScore=0;
 questions.forEach((q,i)=>{
   if(q.type==="mcq" && Number(answers[i])===q.answer) mcqScore++;
   if(q.type==="tf" && Number(answers[i])===q.answer) tfScore++;
   if(q.type==="id") idScore+=scoreIdentification(answers[i]||"",q.keywords);
 });
 const theory=mcqScore+tfScore+idScore;
 let level=theory>=63?"Expert":theory>=56?"Advanced":theory>=49?"Intermediate":theory>=42?"Basic":"Needs Training";
 const result={name:candidateName.value,id:candidateId.value,position:position.value,email:email.value,date:new Date().toLocaleString(),mcq:mcqScore,tf:tfScore,idScore,theory,practical:0,total:theory,level,remarks:""};
 const results=JSON.parse(localStorage.getItem("revitExamResults")||"[]");results.push(result);localStorage.setItem("revitExamResults",JSON.stringify(results));
 examView.classList.add("hidden");resultView.classList.remove("hidden");
 rName.textContent=result.name;rMCQ.textContent=`${mcqScore}/30`;rTF.textContent=`${tfScore}/20`;rID.textContent=`${idScore}/20`;rTheory.textContent=`${theory}/70`;rLevel.textContent=level;
}

printResultBtn.onclick=()=>window.print();
newExamBtn.onclick=()=>location.reload();

adminBtn.onclick=()=>{loginView.classList.add("hidden");examView.classList.add("hidden");resultView.classList.add("hidden");adminView.classList.remove("hidden");renderAdmin();};
closeAdminBtn.onclick=()=>location.reload();

function overallLevel(total){
 return total>=90?"Expert":total>=80?"Advanced":total>=70?"Intermediate":total>=60?"Basic":"Needs Training";
}
function renderAdmin(){
 const results=JSON.parse(localStorage.getItem("revitExamResults")||"[]");
 const avg=results.length?Math.round(results.reduce((a,b)=>a+b.total,0)/results.length):0;
 stats.innerHTML=`<div><span>Candidates</span><strong>${results.length}</strong></div><div><span>Average Score</span><strong>${avg}</strong></div><div><span>Passed (≥60)</span><strong>${results.filter(r=>r.total>=60).length}</strong></div><div><span>Needs Training</span><strong>${results.filter(r=>r.total<60).length}</strong></div>`;
 resultsTable.innerHTML=results.map((r,i)=>`<tr><td>${r.name}</td><td>${r.id}</td><td>${r.theory}/70</td><td>${r.practical||0}/30</td><td>${r.total}/100</td><td>${r.level}</td><td><button onclick="openPractical(${i})">Assess</button></td></tr>`).join("");
}
window.openPractical=function(i){
 const results=JSON.parse(localStorage.getItem("revitExamResults")||"[]");currentResultIndex=i;
 practicalCandidate.textContent=`Candidate: ${results[i].name} (${results[i].id})`;
 practicalForm.innerHTML=practicalTasks.map((t,j)=>`<div class="prac-row"><span>${t[0]} (${t[1]} pts)</span><input id="prac${j}" type="number" min="0" max="${t[1]}" value="0"></div>`).join("");
 assessorRemarks.value=results[i].remarks||"";practicalModal.classList.remove("hidden");
}
cancelPracticalBtn.onclick=()=>practicalModal.classList.add("hidden");
savePracticalBtn.onclick=()=>{
 const results=JSON.parse(localStorage.getItem("revitExamResults")||"[]");let p=0;
 practicalTasks.forEach((t,j)=>p+=Math.max(0,Math.min(t[1],Number(document.getElementById(`prac${j}`).value)||0)));
 results[currentResultIndex].practical=p;results[currentResultIndex].total=results[currentResultIndex].theory+p;results[currentResultIndex].level=overallLevel(results[currentResultIndex].total);results[currentResultIndex].remarks=assessorRemarks.value;
 localStorage.setItem("revitExamResults",JSON.stringify(results));practicalModal.classList.add("hidden");renderAdmin();
}
exportCsvBtn.onclick=()=>{
 const r=JSON.parse(localStorage.getItem("revitExamResults")||"[]");
 const rows=[["Candidate","ID","Position","Email","Date","MCQ","TrueFalse","Identification","Theory","Practical","Total","Level","Remarks"],...r.map(x=>[x.name,x.id,x.position,x.email,x.date,x.mcq,x.tf,x.idScore,x.theory,x.practical,x.total,x.level,x.remarks])];
 const csv=rows.map(row=>row.map(v=>`"${String(v??"").replace(/"/g,'""')}"`).join(",")).join("\n");
 const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([csv],{type:"text/csv"}));a.download="Revit_Diagnostic_Results.csv";a.click();
};
clearResultsBtn.onclick=()=>{if(confirm("Delete all saved results?")){localStorage.removeItem("revitExamResults");renderAdmin();}};
