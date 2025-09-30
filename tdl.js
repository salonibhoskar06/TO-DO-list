document.addEventListener('DOMContentLoaded', () => {
    const taskInput = document.getElementById('taskInput');
    const addTaskBtn = document.getElementById('addTaskBtn');
    const taskList = document.getElementById('taskList');
//     //function to add new task
    function addTask() {
        const taskText= taskInput.value.trim();
        if (taskText==="") {
            alert('Please Enter a task');
            return;
        }

        const li = document.createElement('li');
        li.innerHTML=`<span>${taskText}</span>
        <button class="delete-btn"> Delete </button>`;

//         //toggle "completed" class on click

        li.querySelector('span').addEventListener('click',() => {
            li.classList.toggle('completed');
        });

//         //remove delete button 

        li.querySelector('.delete-btn').addEventListener('click',() => {
            taskList.removeChild(li);
        });

        taskList.appendChild(li);
        taskInput.value= "";
    }
//     //add task on button click

    addTaskBtn.addEventListener('click',addTask);

//     //add task on "enter " key press

    taskInput.addEventListener('keypress',(Event) => {
        if (Event.key === 'enter'){
            addTask();
        }
    });
});

//     // Function to add a new task
//     function addTask() {
//         const taskText = taskInput.value.trim();
//         if (taskText === '') {
//             alert('Please enter a task!');
//             return;
//         }

//         const li = document.createElement('li');
//         li.innerHTML = `
//             <span>${taskText}</span>
//             <button class="delete-btn">Delete</button>
//         `;

//         // Toggle 'completed' class on click
//         li.querySelector('span').addEventListener('click', () => {
//             li.classList.toggle('completed');
//         });

//         // Remove task on delete button click
//         li.querySelector('.delete-btn').addEventListener('click', () => {
//             taskList.removeChild(li);
//         });

//         taskList.appendChild(li);
//         taskInput.value = '';
//     }

//     // Add task on button click
//     addTaskBtn.addEventListener('click', addTask);

//     // Add task on "Enter" key press
//     taskInput.addEventListener('keypress', (event) => {
//         if (event.key === 'Enter') {
//             addTask();
//         }
//     });
// });

