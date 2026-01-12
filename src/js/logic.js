class Project {
    constructor(name) {
        this.name = name
        this.tasks = [];
    }

    addNewTask(title, description, dueDate, priority, note) {
        const newTask = new Task(title, description, dueDate, priority, note, this.name);
        this.tasks.push(newTask);
        saveToLocalStorage();
    }

    removeTask() {
        const tempTasks = this.tasks.filter((task) => !task.markedForDelete);
        this.tasks = tempTasks;
        saveToLocalStorage();
    }

    removeProject() {
        const tempAllProjects = {};
        for (const project in allProjects) {
            if (allProjects[project] === this) continue;
            Object.assign(tempAllProjects, {[project] : allProjects[project]})
        }
        allProjects = tempAllProjects;
        saveToLocalStorage();
    }

    getTasks() {
        return this.tasks;
    }
};

class Task {
    constructor(title, description, dueDate, priority, note, projectName) {
        this.title = title;
        this.description = description;
        this.dueDate = dueDate;
        this.priority = priority;
        this.note = note;
        this.markedForDelete = false;
        this.taskNumber;
        this.isChecked = false;
        this.projectName = projectName;
    }

    markThisTaskForDelete() {
        this.markedForDelete = true;
    }

    editTask(title, description, dueDate, priority, note) {
        this.title = title;
        this.description = description;
        this.dueDate = dueDate;
        this.priority = priority;
        this.note = note;
        saveToLocalStorage();
    }

    toggleChecking(isChecked) {
        this.isChecked = isChecked;
        saveToLocalStorage();
    }
}

function saveToLocalStorage() {
    const allProjectstxt = JSON.stringify(allProjects);
    localStorage.setItem("allProjects", allProjectstxt);
}

function updateAllProjects() {
    if (!localStorage.length) {
        allProjects = {};
        return;
    }
    const allProjectstxt = localStorage.getItem("allProjects");
    allProjects = JSON.parse(allProjectstxt);
    setProjectAsPrototypeForItsInstances();
    setTaskAsPrototypeForItsInstances()
}

function setProjectAsPrototypeForItsInstances() {
    for (const project in allProjects) {
        Object.setPrototypeOf(allProjects[project], Project.prototype);
    }
}

function setTaskAsPrototypeForItsInstances() {
    for (const project in allProjects) {
        for (const task of allProjects[project].tasks) {
            Object.setPrototypeOf(task, Task.prototype);
        }
    }
}

function addNewProject(projectName) {
    allProjects[projectName] = new Project(projectName);
    saveToLocalStorage();
}

let allProjects = {};

export { updateAllProjects, addNewProject, allProjects };