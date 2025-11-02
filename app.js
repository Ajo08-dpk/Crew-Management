import { initSpline } from "./splineLoader.js";

const crewListDiv = document.getElementById("crew-list");
const addCrewBtn = document.getElementById("addCrewBtn");
const crewProfile = document.getElementById("crew-profile");
const backBtn = document.getElementById("backBtn");
const crewNameTitle = document.getElementById("crew-name");

let crewData = [];
let selectedCrewIndex = null;

fetch('../src/data/crew.json')
  .then(res => res.json())
  .then(data => { crewData = data; renderCrewList(); });

function renderCrewList() {
  crewListDiv.innerHTML = '';
  crewData.forEach((c, i) => {
    const div = document.createElement('div');
    div.className = 'crew-card';
    div.innerHTML = `<strong>${c.name}</strong> - ${c.role}`;
    div.addEventListener('click', () => viewCrew(i));
    crewListDiv.appendChild(div);
  });
}

function viewCrew(index) {
  selectedCrewIndex = index;
  const c = crewData[index];
  crewNameTitle.innerText = `${c.name} (${c.role})`;
  crewProfile.classList.remove('hidden');
  initSpline(c.name);
}

backBtn.addEventListener('click', () => {
  crewProfile.classList.add('hidden');
});

addCrewBtn.addEventListener('click', () => {
  const name = prompt("Enter crew name:");
  const role = prompt("Enter role:");
  if(name && role){
    crewData.push({name, role});
    renderCrewList();
  }
});

document.getElementById("editCrewBtn").addEventListener('click', () => {
  if(selectedCrewIndex !== null){
    const c = crewData[selectedCrewIndex];
    const name = prompt("Edit name:", c.name);
    const role = prompt("Edit role:", c.role);
    if(name && role){
      crewData[selectedCrewIndex] = {name, role};
      renderCrewList();
      viewCrew(selectedCrewIndex);
    }
  }
});

document.getElementById("deleteCrewBtn").addEventListener('click', () => {
  if(selectedCrewIndex !== null){
    if(confirm("Delete this crew?")){
      crewData.splice(selectedCrewIndex,1);
      crewProfile.classList.add('hidden');
      renderCrewList();
    }
  }
});
