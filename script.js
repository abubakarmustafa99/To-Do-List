let input = prompt("what would you like to do?")

let todos = ['Collect Chiken Eggs','Clean Little Box']
while (input !=='quit' && input !=="q") {
    if(input=== 'list'){
        console.log('*************')
        for (let i = 0; i < todos.length; i++) {
             console.log(`${i}: ${todos[i]}`) 
        }
        console.log('*************')
    }else if(input === 'new'){
        const newTodo = prompt('Ok, what is new Todo?')
        todos.push(newTodo);
        console.log(`${newTodo} added to the list`)
    }else if (input === 'delete'){
        const index = parent(prompt('Ok, Provide the Index to delete Item'))
        console.log(index)
        const deleted =  todos.splice(index,1)
        console.log(`Ok, deleted ${deleted[0]}`)
    }
    input = prompt("what would you like to do?")
}
console.log("Ok Quit the app")