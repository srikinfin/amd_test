const express = require('express')
const app = express()

app.use(express.json());
const port = 3000

const tasks_service = require('./task_service')

//
// 1. API Endpoints
// ○ GET /tasks
// Return a JSON list of all tasks.

// ○ GET /tasks/:id
// Return a JSON object for a single task by its id.

// ○ POST /tasks
// Create a new task.
// Request Body (JSON):
// {&quot;title&quot;: &quot;Task title&quot;,&quot;description&quot;: &quot;Task description&quot; }

// The new task should default to a &quot;pending&quot; status.
// ○ PUT /tasks/:id
// Update an existing task’s title, description, or status.
//     Request Body (JSON): (one or more fields may be provided)
// {&quot;title&quot;: &quot;Updated title&quot;,&quot;description&quot;: &quot;Updated description&quot;,&quot;status&quot;: &quot;completed&quot;}

//
// ○ DELETE /tasks/:id
// Delete the task with the specified id.


app.get('/', (req, res) => {
    res.send('Hello World!')
})

app.get('/allTasks', (req, res) => {
    return res.json(tasks_service.getAllTasks());

})

app.get('/tasks/:id', (req, res) => {

    const task = tasks_service.getTask(req.params.id);

    if(task === null){
        return res.status(404).send('Task Not Found')
    } else return res.json(task);
})

app.post('/tasks', (req, res) => {

    const title = req.body.title;
    const description = req.body.description;

    if(title === null && description === null){
        return res.status(400).send('Payload empty')
    }

    return res.json(tasks_service.postTask(req.body.title, req.body.description));
})

app.put('/tasks/:id', (req, res) => {
    let task = {}

    task.title = req.body.title? req.body.title : null;
    task.description = req.body.description? req.body.description : null;
    task.status = tasks_service.TASKS_STATUS.includes(req.body.status)? task.status : null;

    return res.json(tasks_service.putTask(req.params.id, task.title, task.description, task.status));
})

app.delete('/tasks/:id', (req, res) => {

    return res.json(tasks_service.deleteTask(req.params.id));
})

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})
