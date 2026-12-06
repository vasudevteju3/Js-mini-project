
let taskForm = document.querySelector("#task-form")
let taskInput = document.querySelector("#task-input")
let tasklist = document.querySelector("#task-list")
let formButton = document.querySelector("#form-button")
let editFlag = null;
let taskCount = document.querySelector("#task-added");
let completed = document.querySelector("#completed");
let cancelBtn = document.querySelector("#cancel-btn");
let empty = document.querySelector("#empty-state")

taskForm.addEventListener('submit', (e) => {
    e.preventDefault()
    // console.log("hello");
    // console.log(taskInput.value);
    // tasklist.innerHTML = ""
    const taskValue = taskInput.value.trim()


    // let taskValue1 = {
    //     id: Date.now(),
    //     text: taskValue,
    //     isCompleted: false
    // }
    // store.push(taskValue1)
    // console.log(store);
    // renderTask()
    // addTask(taskValue1)
    // console.log(Date.now());
    console.log({editFlag,taskValue});

    if(!taskValue){
        return 
    }

    // console.log(editFlag);
    if(editFlag){
        // console.log("hello");
        // console.log(taskValue);
        store = store.map((task)=>{
            if(task.id === Number(editFlag)){
                // console.log("hiii");
                return{
                    ...task,
                    text : taskValue
                }
            }
            return task
            
        })

         localStorage.setItem("task",JSON.stringify(store))


    }else{
          let taskValue1 = {
        id: Date.now(),
        text: taskValue,
        isCompleted: false
    }
    store.push(taskValue1)
  localStorage.setItem("task",JSON.stringify(store))
    //  addTask(taskValue1)
    }
    taskInput.value = ""
   renderTask()
})

// array storing

// let store = ["learn dev", "learn dsa", "practice"]
// let store = [
//     {
//         id: Date.now() + 1, // cannot use random here..
//         text: "go to gym",
//         isCompleted: false
//     },
//     {
//         id: Date.now() + 2,
//         text: "learn dsa",
//         isCompleted: false
//     },
//     {
//         id: Date.now() + 3,
//         text: "practice",
//         isCompleted: false
//     }
// ]
let store = JSON.parse(localStorage.getItem("task")) || []

function renderTask() {
    tasklist.innerHTML = ""

    store.forEach((task) => {
        console.log("hello");
        // console.log(value);
        //  let list = document.createElement("li")
        //  list.textContent = value
        //  tasklist.append(list)
        // addTask(value)
    let list = document.createElement("li")
    list.setAttribute("id","hello")
    list.dataset.id = task.id
    //  list.textContent = task.text
    list.className = `flex gap-2 p-4 border border-[#514966] bg-[#302B40] rounded-xl  items-centre hello`
    list.innerHTML = `

    <input type="checkbox" data-id =${task.id} ${task.isCompleted ? "checked" : ""} data-action = "toggle">
   <p class="flex-1 text-[#F5F0E8] ${task.isCompleted ? "line-through text-[#34D399] opacity-60" : ""} min-w-0 [overflow-wrap:anywhere]">${task.text}</p>
   
    <div class="flex gap-2 shrink-0 items-center self-center" id = "eandd">
         <button data-action="edit" class="px-2.5 py-1 text-xs font-medium text-[#34D399] bg-[#183D36] hover:bg-[#245448] rounded transition-colors cursor-pointer" >Edit</button>
                        <button data-action="delete" class="px-2.5 py-1 text-xs font-medium text-[#FB7185] bg-[#492A39] hover:bg-[#633347] rounded transition-colors cursor-pointer" >Delete</button>
    </div>
 `


    tasklist.append(list)
// console.log(store);


    })
    taskCount.textContent = `Tasks (${store.length})`
completed.textContent = `COMPLETED : ${store.filter((task) => task.isCompleted).length}`
empty.classList.toggle("hidden",store.length>0)
}

renderTask()

// function addTask(task) {
//     let list = document.createElement("li")
//     list.dataset.id = task.id
//     //  list.textContent = task.text
//     list.className = `flex gap-2 p-4 border border-slate-300 rounded-xl `
//     list.innerHTML = `
//     <input type="checkbox" data-id =${task.id} ${task.isCompleted ? "checked" : ""} data-action = "toggle">
//     <p class="flex-1 ${task.isCompleted ? "line-through  text-red-200": ""}" >${task.text}</p>
//     <div class="flex gap-2">
//         <button data-action = "edit" data-id =${task.id}>Edit</button>
//         <button data-action = "delete" data-id =${task.id}>Delete</button>
//     </div>
//  `


//     tasklist.append(list)
// console.log(store);
// taskCount.textContent = `Tasks (${store.length})`
// completed.textContent = `COMPLETED : ${store.filter((task) => task.isCompleted).length}`
// }


// store.forEach((value)=>{
//     // console.log(value);
//  let list = document.createElement("li")
//  list.textContent = value
//  tasklist.append(list)


// })

// console.log(store);

tasklist.addEventListener('click', (e) => {
    // console.log(e.target.closest('button'));
    let btn = e.target.closest('button')
    let li = e.target.closest('li')
    let id3 = li.dataset.id
    // console.log(li);
    // console.log(btn);
    // console.log(btn?.dataAction);
    // console.log(btn.dataAction);
    //  console.log(btn?.dataset.action);
    //  console.log(btn.dataset.action);
    let action = btn?.dataset?.action;
    let id = btn?.dataset?.id;
    let id2 = li?.dataset?.id;
    let checkbox = e.target.closest('input[type = "checkbox"]')
    let id1 = checkbox?.dataset?.id;
    let action1 = checkbox?.dataset?.action;

    // console.log(checkbox);

    if (action === "edit") {
        console.log("editting");
        // console.log(id3);
        // let currentTodo = store.find((task)=>{
        // if (task.id === Number(id3)) {
        //         return task
        //     }

        // })
        //  taskInput.value = currentTodo.text
        //  formButton.textContent = "Update"
        editBtn(id3)
    }

    if (action === "delete") {
        console.log("deleting");

        // let deleteBtn = store.filter((task) =>{
        //     // return task;
        //     // console.log(id);
        //     if(task.id !== Number(id)){
        //         return task
        //     }

        // })
        // e.target.closest('li')
        // console.log(store);
        // store = store.filter((task) => {
        //     // return task;
        //     // console.log(id);
        //     if (task.id !== Number(id)) {
        //         return task
        //     }

        // })
        // console.log(deleteBtn);

        deleteBtn(e, id3)
    }
    // console.log(store);

    // renderTask()

    if (action1 === "toggle") {
        console.log("toggling...");
        store = store.map((task) => {
            // return task;
            // console.log(id);
            if (task.id === Number(id3)) {
                return {
                    ...task, isCompleted: !task.isCompleted
                }
            }
            return task
        })
         localStorage.setItem("task",JSON.stringify(store))

        console.log(store);
    }
renderTask()
})

function deleteBtn(e, id) {
    console.log(store);
    e.target.closest('li').remove()
    console.log(store);
    store = store.filter((task) => {
        // return task;
        // console.log(id);
        if (task.id !== Number(id)) {
            return task
        }

    })
     localStorage.setItem("task",JSON.stringify(store))
    console.log(store);
    renderTask()
}
function editBtn(id) {
    editFlag = id;
    let currentTodo = store.find((task) => {
        if (task.id === Number(id)) {
            return task
        }

    })
    taskInput.value = currentTodo.text
    formButton.textContent = "Update"
   formButton.className =
    "px-5 py-2 bg-[#A78BFA] hover:bg-[#9274E8] text-[#171421] font-semibold rounded-lg transition-colors cursor-pointer";

    cancelBtn.classList.remove("hidden");
}

function cancelEdit() {
    editFlag = null;

    taskInput.value = "";

    formButton.textContent = "Add";

formButton.className =
    "px-5 py-2 bg-[#A78BFA] hover:bg-[#9274E8] text-[#171421] font-semibold rounded-lg transition-colors cursor-pointer";

    cancelBtn.classList.add("hidden");
}


cancelBtn.addEventListener("click", () => {
    cancelEdit();
});