let AddstudentBtn = document.getElementById("AddStudentBtn")
let modal = document.getElementById("modal")
let modalContent = document.getElementById("modalContent")
let formmodal = document.getElementById("formModal")
let savedstudents = JSON.parse(localStorage.getItem("students")) || [];
let students = Array.isArray(savedstudents) ? savedstudents : savedstudents ? [savedstudents] : [];
let tbody = document.getElementById("tbody")
let selectID = null;
let modalBtn = document.getElementById("modalBtn");
let sage = document.getElementById("sage")
let sname = document.getElementById("sname")
let subjectsfilter = document.getElementById("subjectsfilter")
let Ssubjects = document.getElementById("Ssubjects")
let works = document.getElementById("works")
let search = document.getElementById("search")

function renderStudemts(content, data){
content.innerHTML = "";
data.forEach((el) =>{
    content.innerHTML += `
      <tr class="odd:bg-[#93C5FD] border-b border-default">
                <th scope="row" class="px-6 py-4 font-medium text-heading whitespace-nowrap">
                    ${el.name}
                </th>
                <td class="px-6 py-4">
                    ${el.age}
                </td>
                <td class="px-6 py-4">
                    ${el.subject}
                </td>
                <td class="px-6 py-4">
                    ${el.iswork ? "works" : "study"}
                </td>
                <td class="px-6 py-4">
                    <button onclick="deletestudent(${el.id})" class="">Delete</button>
                    <button onclick="editStudent(${el.id})">Edit</button>
                </td>
            </tr>
    `
})
}

renderStudemts(tbody, students)
AddstudentBtn.addEventListener("click", function(){
modal.classList.remove("hidden")
modalBtn.textContent = "Add student"
})
modal.addEventListener("click", function(){
    modal.classList.add("hidden")
})
modalContent.addEventListener("click", function(e){
    e.stopPropagation()
})
formmodal.addEventListener("submit", function(e){
    e.preventDefault();
    let infos = {};
    if(selectID){
        students = students.map((el) =>{
            if(el.id === selectID){
                el.name = e.target[0].value;
            el.age = e.target[1].value;
            el.subject = e.target[2].value;
            el.iswork = e.target[3].checked
            }
            return el
        })
    }else {
       infos.id = students.length +1
    infos.name = e.target[0].value;
    infos.age = e.target[1].value;
    infos.subject = e.target[2].value;
    infos.iswork = e.target[3].checked;
    students.push(infos) 
    };
    
    localStorage.setItem("students", JSON.stringify(students));
    e.target.reset();
    renderStudemts(tbody, students);
    modal.classList.add("hidden");
    selectID = null;
})
function deletestudent(id){
students = students.filter((el) => el.id !== id);
localStorage.setItem("students", JSON.stringify(students))


renderStudemts(tbody, students)
}
function editStudent(id){
    modal.classList.remove("hidden");
    selectID = id;
    modalBtn.textContent = "Edit student";
    let personObject = students.find((el) => el.id === id)
    sname.value = personObject.name
    sage.value = personObject.age
    Ssubjects.value = personObject.subject
    works.checked = personObject.iswork
}
subjectsfilter.addEventListener("change", function(e){
    let filteredStu = students.filter((el) => {
         if(e.target.value !== "All"){
         return el.subject === e.target.value
        } else if(e.target.value === "All"){
            return el
        }
    })
    renderStudemts(tbody, filteredStu)
})
search.addEventListener("input", function(e){
    let searchValue = e.target.value;
    let searchedStudents = students.filter(el =>
    el.name.toLowerCase().includes(searchValue.toLowerCase())
)
    
    renderStudemts(tbody, searchedStudents)
})