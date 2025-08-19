//
// ● id: Integer (auto-incremented or generated)
// ● title: String
// ● description: String
// ● status: String (either &quot;pending&quot; or &quot;completed&quot;)

const uuidv4 = require('uuid');


const TASKS_STATUS = ['pending', 'completed'];



tasks = [
    {id: "idd", title: "t", description: "t", status: TASKS_STATUS[0]},
]


let task_service = {

    getAllTasks: () => {
        return tasks;
    },
    getTask : (id) => {
        return tasks.filter(task => {task.id = id});
    },
    postTask : (title, description) => {
        const task = {id: uuidv4.v4(), title, description, status: TASKS_STATUS[0]}
        tasks.push(task);
        return task;
    },

    putTask: (id, title, description, status) => {
        let task  = tasks.filter(task => {task.id === id});

        title? task.title = title : null;
        description? task.description = description : null;
        status? task.status = status : null;

        return task;
    },

    deleteTask : (id) => {
        const initialLength = tasks.length;
        const index = tasks.findIndex(task => task.id === id);
        tasks.splice(index, 1);
        const updatedLength = tasks.length;

        return updatedLength < initialLength;
    },
    TASKS_STATUS

}


module.exports = task_service;