let rootEl = document.getElementById("root");
let userInEl = document.getElementById("userIn");

let todoList = [
    {
        id :1,
        title : "HTML"
    },
    {
        id :2,
        title : "CSS"
    },
    {
        id :3,
        title : "Boostrap"
    }
    
];

function createAndAppendTodoList( todo ){

        let checkboxId = "checkBox" + todo.id;

        let listEl = document.createElement("i");
        listEl.classList.add("p-3", "list-cont");
        rootEl.appendChild(listEl);

        let checkBoxEl = document.createElement("input");
        checkBoxEl.type = "checkbox";
        checkBoxEl.id = checkboxId;
        listEl.appendChild(checkBoxEl);

        let labelEl = document.createElement("label");
        labelEl.classList.add("label-cont");
        labelEl.htmlFor = checkboxId;
        listEl.appendChild(labelEl);

        let titleEl = document.createElement("h4");
        titleEl.textContent = todo.title;
        labelEl.appendChild(titleEl);

        let delBtn = document.createElement("button");
        delBtn.classList.add("del-btn");
        labelEl.append(delBtn);

        let iconEl = document.createElement("li");
        iconEl.classList.add("fa-solid","fa-trash");
        delBtn.append(iconEl);

}



for(let each of todoList){

    createAndAppendTodoList( each );
}

function onAddTodo(){

    let userVal = userInEl.value;

    let uniqueId = todoList.length + 1;

    let newTodo ={
        id: uniqueId,
        title: userVal
    }
    createAndAppendTodoList( newTodo );
}