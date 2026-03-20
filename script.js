let skills = ["HTML", "CSS", "Javascript"];

let button = document.getElementById("addBtn");
let input = document.getElementById("skillInput");

button.addEventListener("click", addSkill);

input.addEventListener("keypress", function(e){
    if (e.key === "Enter"){
        addSkill();
    }
});

function addSkill(){
    let value = input.value.trim();

    if(value === "") return;

    if (skills.includes(value)){
        alert("Skill sudah ada");
        return;
    }

    skills.push(value);
    renderSkills();
    input.value="";
}

function renderSkills(){
    let list = document.getElementById("skillList");
    list.innerHTML = "";

    skills.forEach((skill, index) => {
        let li = document.createElement("li");
        li.innerText = skill;
        
        let deleteBtn = document.createElement("button");
        deleteBtn.innerText = " X";

        deleteBtn.addEventListener("click", function(){
            skills.splice(index, 1);
            renderSkills();
        });

        li.appendChild(deleteBtn);
        list.appendChild(li);
    });
}

renderSkills();