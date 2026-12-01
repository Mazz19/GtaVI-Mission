let title_in = document.querySelector("#title");
let description_in = document.querySelector("#description")
let list = document.querySelector("#list")
let form_error = document.querySelector("#error")

let insert = document.querySelector("#insert");

let icons = document.querySelectorAll(".trash")

let missions = [];

function showMission(missionList){
    list.innerHTML = "";
    missionList.forEach((mission)=>{
        let div = document.createElement("div")
        div.innerHTML = `
                        <div class="card justify-content-center mb-2">
                            <div class="card-body d-flex flex-column justify-content-center"">
                                <div>Title: ${mission.title}</div>
                                <div>Description: ${mission.description}</div>
                                <i class="bi bi-trash trash"></i>
                            </div>
                        </div>
                        `
        list.appendChild(div)
    })

    icons = document.querySelectorAll(".trash")
    icons.forEach((icon, i)=>{
        icon.addEventListener("click", ()=>{
            missionList.splice(i, 1);
            showMission(missions);
        })
    })
}

insert.addEventListener("click", (event)=>{
    event.preventDefault();
    if(title_in.value && description_in.value){
        form_error.classList.add("d-none")
        missions.push({title: title_in.value, description: description_in.value,})
        title_in.value = "";
        description_in.value = "";
        showMission(missions);
    }else{
        form_error.classList.remove("d-none")
    }
})