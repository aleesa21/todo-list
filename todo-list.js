todo_list=[];
function addTodo(value){
    todo_list.push(value);
    console.log(value +" task has been added to todo list");
 }
function removeTodo(indx,num){
    let removed=todo_list.splice(indx,num);
    console.log(removed+" task has been removed from todo list");
}
function displayTodo(){
    console.log("The Todo List are as follows:");
    for(let i=0;i<todo_list.length;i++){
        console.log(i+1+" "+todo_list[i]);
    }
}
addTodo("make a figma design");
addTodo("practie js");
addTodo("book a meeting");
addTodo("practice responsive");
addTodo("learn callback");
displayTodo();
removeTodo(0,1);
displayTodo();
