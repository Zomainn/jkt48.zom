const memberText = `

/Team Love
Alya Amanda
Anindya Ramadhani
Aurellia
Aurhel Alana
Cathleen Nixie 
Celline Thefani 
Cynthia Yaputera 
Fritzy Rosmerian 
Fiony Alveria
Grace Octaviani
Hillary Abigail 
Indah Cahya 
Jazzlyn Trisha
Michelle Alexandra
Nayla Suji



/Team Dream
Adeline Wijaya 
Chelsea Davina 
Febriola Sinambela 
Freya Jayawardana 
Gabriela Abigail 
Gendis Mayrannisa 
Gita Sekar Andarini 
Greesella Adhalia
Helisma Putri
Jesslyn Elly
Marsha Lenathea 
Nina Tutachia
Oline Manuel 
Shabilqis Naila


/Team Passion
Abigail Rachel 
Angelina Christy 
Catherina Vallencia 
Cornelia Vanisa 
Dena Natalia 
Desy Natalia
Feni Fitriyanti 
Jessica Chandra 
Kathrina Irene
Lulu Salsabila 
Michelle Levia 
Mutiara Azzahra 
Ribka Budiman
Raisha Syifa 
Victoria Kimberly 

/Gen13
Astrella Virgiananda 
Aulia Riza 
Bong Aprilli
Hagia Sopia
Humaira Ramadhani 
Jacqueline Immanuela
Jemima Evodie
Mikaela Kusjanto
Nur Intan

/Gen14
Afera Thalia 
Carissa Dini
Christabella Bonita 
Fahira Putri 
Fatimah Azzahra 
Heidi Suyangga 
Maxine Faye
Putry Jazyta 
Ralyne Van Irwan 
Sona Kalyana

/Virtual
Isha Kirana
Maura Nilambari
Pia Meraleo
Sami Maono
Tana Nona


`;

const members = [];

let currentTeam = "";
let currentFolder = "";

// ================= PARSE DATA =================

memberText.split("\n").forEach(line => {

  line = line.trim();

  if (!line) return;

  if (line.startsWith("/")) {

    const section = line.replace("/", "");

    switch(section){

      case "Team Love":
        currentTeam = "love";
        currentFolder = "Love";
        break;

      case "Team Dream":
        currentTeam = "dream";
        currentFolder = "Dream";
        break;

      case "Team Passion":
        currentTeam = "passion";
        currentFolder = "Passion";
        break;

      case "Virtual":
        currentTeam = "virtual";
        currentFolder = "Virtual";
        break;

      case "Gen13":
        currentTeam = "trainee";
        currentFolder = "Trainee Gen 13";
        break;

      case "Gen14":
        currentTeam = "trainee";
        currentFolder = "Trainee Gen 14";
        break;

    }

    return;
  }

  members.push({
    name: line,
    team: currentTeam,
    folder: currentFolder
  });

});

// ================= CONTAINER =================

const container =
  document.getElementById("memberContainer");

// ================= FORMAT NAMA FILE =================

function getImageName(name){

  return name
    .trim()
    .replace(/\s+/g, "_");

}

// ================= RENDER =================

function setMemberImage(img, member){

  const folders = [
    member.folder,
    "26",
    "24"
  ];

  let index = 0;

  function tryNext(){

    if(index >= folders.length){
      img.src = "/Asset/no-image.jpg";
      return;
    }

    img.onerror = () => {
      index++;
      tryNext();
    };

    img.src =
      `/${folders[index]}/${getImageName(member.name)}.jpg`;

  }

  tryNext();

}

function renderMembers(data){

  container.innerHTML = "";

  const teamOrder = {
  love: 1,
  dream: 2,
  passion: 3,
  trainee: 4,
  virtual: 5
};

const sorted = [...data].sort((a, b) => {

  const teamCompare =
    teamOrder[a.team] - teamOrder[b.team];

  if (teamCompare !== 0) {
    return teamCompare;
  }

  return a.name.localeCompare(b.name, "id");

});

  for(let i = 0; i < sorted.length; i += 3){

    const row = document.createElement("div");
    row.className = "row";

    sorted.slice(i, i + 3).forEach(member => {

const card = document.createElement("div");
card.className = "card show";
card.style.cursor = "pointer";

card.style.animationDelay =
  `${(i + row.children.length) * 0.06}s`;

      card.innerHTML = `
        <div class="card-outline"></div>

        <div class="img-wrapper">
          <img
            class="member"
            alt="${member.name}"
            loading="lazy"
          >
        </div>

        <div class="name">
          ${member.name}
        </div>
      `;

      const img = card.querySelector(".member");

      setMemberImage(img, member);
card.addEventListener("click", () => {

  const name =
    encodeURIComponent(member.name);

  window.location.href =
    `JKT48 PROFIL.html?name=${name}`;

});
      row.appendChild(card);

    });

    container.appendChild(row);

  }

}
function filterMembers(team){

  if(team === "virtual"){
    container.classList.add("virtual-mode");
  }else{
    container.classList.remove("virtual-mode");
  }

  if(team === "all"){
    renderMembers(members);
    return;
  }

  const filtered = members.filter(member =>
    member.team === team
  );

  renderMembers(filtered);

}

renderMembers(members);