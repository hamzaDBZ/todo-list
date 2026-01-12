import { addNewProject, allProjects, updateAllProjects } from "./logic.js";
import { isThisWeek, format, isThisYear, isTomorrow } from "date-fns";


function createProjectDialog() {
    // Create a modal
    const dialog = document.createElement('dialog');
    dialog.classList.add("project-dialog");

    // Create a form
    const form = document.createElement('form');
    form.method = "dialog";

    // Create a label and an input for adding the project name
    const label = document.createElement('label');
    label.setAttribute("for", "project-name");
    label.textContent = "Add Project Name:";
    const input = document.createElement('input');
    input.id = "project-name";
    input.type = "text";
    input.required = true;
    const div = document.createElement('div');
    
    // Create buttons
    const btns = document.createElement('div');
    btns.classList.add("btns");

    // Create an add project button
    const addProject = document.createElement('input');
    addProject.classList.add("btn");
    addProject.type = "submit";
    addProject.value = "Add Project";

    // Create a cancel button
    const cancel = document.createElement('input');
    cancel.classList.add("btn");
    cancel.type = "button";
    cancel.value = "Cancel";
    cancel.addEventListener('click', removeDialog);

    // Append all elements to the modal
    div.appendChild(label);
    div.appendChild(input);
    btns.appendChild(addProject);
    btns.appendChild(cancel);
    form.appendChild(div);
    form.appendChild(btns);
    dialog.appendChild(form);

    // Append the modal to the body
    document.body.appendChild(dialog);

    // Show the completed modal in the webpage
    dialog.showModal();
}

function removeDialog() {
    const dialog = document.querySelector('dialog');
    dialog.close();
    dialog.remove();
}

function createTaskDialog() {
    // Create a modal
    const dialog = document.createElement('dialog');
    dialog.classList.add("task-dialog");

    // Create a form
    const form = document.createElement('form');
    form.method = "dialog";

    // Create a label and input for the task title
    const titleLabel = document.createElement('label');
    titleLabel.setAttribute("for", "title");
    titleLabel.textContent = "Title:";
    const titleInput = document.createElement('input');
    titleInput.id = "title";
    titleInput.type = "text";
    titleInput.required = true;
    // Append task title elements to the container
    const TitleDiv = document.createElement('div');
    TitleDiv.appendChild(titleLabel);
    TitleDiv.appendChild(titleInput);
    
    // Create a label and textarea for the task description
    const descriptionLabel = document.createElement('label');
    descriptionLabel.setAttribute("for", "description");
    descriptionLabel.textContent = "Description:";
    const descriptionInput = document.createElement('textarea');
    descriptionInput.id = "description";
    // Append task description elements to the container
    const descriptionDiv = document.createElement('div');
    descriptionDiv.appendChild(descriptionLabel);
    descriptionDiv.appendChild(descriptionInput);

    // Create a priority and due date parent container
    const priorityDueDateDiv = document.createElement('div');
    priorityDueDateDiv.classList.add("priority-due-date");

    // Create a label and a list as buttons for priority
    const priorityLabel = document.createElement('label');
    priorityLabel.setAttribute("for", "priority");
    priorityLabel.textContent = "Priority:";
    const priorityList = document.createElement('ul');
    priorityList.id = "priority";
    priorityList.classList.add("priority");
    const low = document.createElement('li');
    low.classList.add("low");
    low.textContent = "Low";
    const medium = document.createElement('li');
    medium.classList.add("medium");
    medium.textContent = "Medium";
    const high = document.createElement('li');
    high.classList.add("high");
    high.textContent = "High";
    // Append priority list items to priority list
    priorityList.appendChild(low);
    priorityList.appendChild(medium);
    priorityList.appendChild(high);
    // Append priority elements to the container
    const priorityDiv = document.createElement('div');
    priorityDiv.appendChild(priorityLabel);
    priorityDiv.appendChild(priorityList);

    // Create a label and date input for due date
    const dueDateLabel = document.createElement('label');
    dueDateLabel.setAttribute("for", "due-date");
    dueDateLabel.textContent = "Due Date:";
    const span = document.createElement('span');
    span.classList.add("date-picker");
    const dueDateInput = document.createElement('input');
    dueDateInput.id = "due-date";
    dueDateInput.type = "date";
    dueDateInput.required = true;
    // Append date elements to the container
    const dueDateDiv = document.createElement('div');
    span.appendChild(dueDateInput);
    dueDateDiv.appendChild(dueDateLabel);
    dueDateDiv.appendChild(span);

    // Append priority and due date elements to the parent container
    priorityDueDateDiv.appendChild(priorityDiv);
    priorityDueDateDiv.appendChild(dueDateDiv);

    // Create a label and textarea for note
    const noteLabel = document.createElement('label');
    noteLabel.setAttribute("for", "note");
    noteLabel.textContent = "Note:";
    const noteInput = document.createElement('textarea');
    noteInput.id = "note";
    noteInput.classList.add("note");
    // Append note elements to the container
    const noteDiv = document.createElement('div');
    noteDiv.appendChild(noteLabel);
    noteDiv.appendChild(noteInput);

    // Create buttons
    const btns = document.createElement('div');
    btns.classList.add("btns");
    // Create add task button
    const addTask = document.createElement('input');
    addTask.classList.add("btn");
    addTask.type = "submit";
    addTask.value = "Add Task";
    addTask.addEventListener('click', submitTaskBtnEvent);
    // Create cancel button
    const cancel = document.createElement('input');
    cancel.classList.add("btn");
    cancel.type = "button";
    cancel.value = "Cancel";
    cancel.addEventListener('click', removeDialog);
    // Append buttons to the container
    btns.appendChild(addTask);
    btns.appendChild(cancel);
    
    // Appenp all elements to the form
    form.appendChild(TitleDiv);
    form.appendChild(descriptionDiv);    
    form.appendChild(priorityDueDateDiv);
    form.appendChild(noteDiv);
    form.appendChild(btns);

    // Appenp the form to dialog
    dialog.appendChild(form);
    // Appenp dialog to the body
    document.body.appendChild(dialog);
    // Show the modal
    dialog.showModal();
}

function createAddButton() {
    const add = document.createElement('div');
    add.classList.add('add');
    add.textContent = "+";
    add.addEventListener('click', addTaskBtnEvent);

    const projectName = document.querySelector('.my-lists .title');
    projectName.appendChild(add);
}

function removeAddButton() {
    const add = document.querySelector('.my-lists .title .add');
    if (add) add.remove();
}

function changeDisplayedProjectName(name) {
    removeAddButton();
    const projectNameElement = document.querySelector(".my-lists .title span");
    projectNameElement.textContent = `${name}`;
    createAddButton();
}

function deleteTaskElement() {
    const li = this.parentElement.parentElement.parentElement;
    const taskNumber = +li.querySelector('.task-header input').id.at(-1);
    const project = allProjects[li.dataset.projectName];
    project.getTasks().forEach(task => {
        if (task.taskNumber === taskNumber)
            task.markThisTaskForDelete();
        });
    project.removeTask();
    li.remove();
}

function writeEditedTaskToTaskListItem(task, li) {
    const titleDOM = li.querySelector('label');
    titleDOM.textContent = task.title;
    
    const priorityDOM = li.querySelector('.priority');
    const priority = task.priority;
    priorityDOM.textContent = `${priority[0].toUpperCase()}${priority.slice(1)}`;
    const classList = priorityDOM.classList;
    while (classList.length) classList.remove(classList[0]);
    
    classList.add("priority", `${priority}`);
    
    const dueDateDOM = li.querySelector('.due-date');
    dueDateDOM.textContent = dueDateFormtting(task.dueDate);
}

function saveChangesEvent(event, task, li) {
    const userInput = readUserTaskInputs();
    if (userInput.taskName === '' || userInput.dueDate === '' || userInput.priority === '') {
        event.preventDefault();
        return;
    }
    removeDialog();
    task.editTask(userInput.taskName, userInput.taskDescription, userInput.dueDate, userInput.priority, userInput.note);
    writeEditedTaskToTaskListItem(task, li);
    const expand = li.querySelector('.expand');
    if (expand) expand.remove();
}

function editTaskElement(task, li) {
    createTaskDialog();
    const title = document.querySelector('dialog #title');
    title.value = task.title;
    
    const description = document.querySelector('dialog #description');
    description.value = task.description;
    
    const priority = document.querySelector('dialog #priority');
    priority.querySelector(`.${task.priority}`).classList.add('active');
    togglePriority();

    const dueDate = document.querySelector('dialog #due-date');
    dueDate.value = task.dueDate;

    const note = document.querySelector('dialog #note');
    note.value = task.note;

    const saveChanges = document.querySelector('dialog input[type="submit"]');
    saveChanges.value = "Save Changes";
    saveChanges.removeEventListener('click', submitTaskBtnEvent);
    saveChanges.addEventListener('click', (event) => saveChangesEvent(event, task, li));
}

function createTaskElement(task) {
    const checkboxList = document.querySelectorAll('.my-lists ul input[type="checkbox"]');
    task.taskNumber = checkboxList.length + 1;
    const li = document.createElement('li');
    li.addEventListener('click', (event) => showDetails(event, task, li));
    li.setAttribute("data-project-name", `${task.projectName}`);
    

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.id = `task-${task.taskNumber}`;
    checkbox.checked = task.isChecked;
    checkbox.addEventListener('change', () => task.toggleChecking(checkbox.checked));
    const title = document.createElement('label');
    title.setAttribute("for", `${checkbox.id}`);
    title.textContent = `${task.title}`;
    const checkboxSpan = document.createElement('span');
    checkboxSpan.appendChild(checkbox);
    checkboxSpan.appendChild(title);

    const priority = document.createElement('span');
    priority.classList.add("priority", `${task.priority}`);
    priority.textContent = `${task.priority[0].toUpperCase()}${task.priority.slice(1)}`;
    const dueDate = document.createElement('span');
    dueDate.classList.add("due-date");
    dueDate.textContent = `${dueDateFormtting(task.dueDate)}`;
    const edit = document.createElement('i');
    edit.classList.add("far", "fa-edit");
    edit.addEventListener('click', () => editTaskElement(task, li));
    const trash = document.createElement('i');
    trash.classList.add("fa-solid", "fa-trash");
    trash.addEventListener('click', deleteTaskElement);
    const spanContainer = document.createElement('span');
    spanContainer.appendChild(priority);
    spanContainer.appendChild(dueDate);
    spanContainer.appendChild(edit);
    spanContainer.appendChild(trash);

    const div = document.createElement('div');
    div.classList.add("task-header");
    div.appendChild(checkboxSpan);
    div.appendChild(spanContainer);
    li.appendChild(div);

    document.querySelector('.my-lists ul').appendChild(li);
}

function displayTasklist(tasksArray) {
    const oldContent = document.querySelector('.my-lists .content');
    oldContent.remove();

    const myList = document.querySelector('.my-lists');
    const newContent = document.createElement('div');
    newContent.classList.add("content");
    const ul = document.createElement('ul');

    newContent.appendChild(ul);
    myList.appendChild(newContent);

    tasksArray.forEach(task => createTaskElement(task));
}

function displayProject() {
    const projectName = this.querySelector('span').textContent;
    const project = allProjects[projectName];
    if (!project) return;
    changeDisplayedProjectName(projectName);
    const tasks = project.getTasks();
    displayTasklist(tasks);
}

function bindEventWithAddProjectBtn() {
    const addProjectBtn = document.querySelector('.projects .add');
    addProjectBtn.addEventListener('click', () => {
        createProjectDialog();
        const addBtn = document.querySelector('dialog .btn[type="submit"]');
        addBtn.addEventListener('click', () => {
            const input = document.querySelector('dialog #project-name');
            if (input.value === "") return;
            const projectName = input.value;
            addNewProject(projectName);
            const newProject = createProjectListItem(allProjects[projectName]);
            bindEventWithProjectListItem(newProject);
            bindEventWithdeleteProjectBtn(newProject);
            const projectList = document.querySelector('.projects-list ul');
            projectList.appendChild(newProject);
            removeDialog();
        })
    })
}

function bindEventWithProjectListItem(li) {
    li.addEventListener('click', displayProject);
}

function togglePriority() {
    const priority = document.querySelectorAll('dialog #priority li');
    priority.forEach(li => {
        li.addEventListener('click', () => {
            priority.forEach(li => li.classList.contains('active') ? li.classList.remove('active') : false);
            li.classList.add('active');
        })
    })
}

function readPriorityInputFromUser() {
    const priority = document.querySelectorAll('dialog #priority li');
    let myClassList;
    priority.forEach(li => {
        if (li.classList.contains('active')) {
            myClassList = Array.from(li.classList);
        }
    });
    myClassList = myClassList === undefined ? "" : myClassList.filter(item => item !== 'active')[0];
    return myClassList;
}

function readUserTaskInputs() {
    const taskName = document.querySelector('dialog #title').value;
    const taskDescription = document.querySelector('dialog #description').value;
    const priority = readPriorityInputFromUser();
    const dueDate = document.querySelector('dialog #due-date').value;
    const note = document.querySelector('dialog #note').value;
    return {taskName, taskDescription, priority, dueDate, note};
}

function addTaskBtnEvent() {
    createTaskDialog();
    togglePriority();
}

function submitTaskBtnEvent(event) {
    const userInput = readUserTaskInputs();
    if (userInput.taskName === '' || userInput.dueDate === '' || userInput.priority === '') {
        event.preventDefault();
        return;
    }
    removeDialog();
    const projectName = document.querySelector('.my-lists .title span').textContent;
    const project = allProjects[projectName];
    project.addNewTask(userInput.taskName, userInput.taskDescription, userInput.dueDate, userInput.priority, userInput.note);
    const taskList = project.getTasks();
    const newTask = taskList[taskList.length - 1];
    createTaskElement(newTask);
}

function createProjectListItem(project) {
    const li = document.createElement('li');

    const span = document.createElement('span');
    span.textContent = `${project.name}`;
    const deleteSign = document.createElement('i');
    deleteSign.classList.add("fas", "fa-xmark");

    li.appendChild(span);
    li.appendChild(deleteSign);
    return li;
}

function displayProjectList() {
    const projectsList = document.querySelector('.projects-list ul');
    for (const project in allProjects) {
        const li = createProjectListItem(allProjects[project]);
        projectsList.appendChild(li);
        bindEventWithProjectListItem(li);
        bindEventWithdeleteProjectBtn(li);
    }
}

function deleteProjectListItem() {
    const projectName = this.previousElementSibling.textContent;
    allProjects[projectName].removeProject();
    this.parentElement.remove();
}

function bindEventWithdeleteProjectBtn(ProjectListItem) {
    const deleteBtn = ProjectListItem.querySelector('i');
    deleteBtn.addEventListener('click', deleteProjectListItem);
}

function createDescription(task, expand) {
    const description = document.createElement('div');
    description.classList.add("box");

    const h4 = document.createElement('h4');
    h4.textContent = "Description:";

    const p = document.createElement('p');
    p.textContent = `${task.description}`;
    
    description.appendChild(h4);
    description.appendChild(p);
    expand.appendChild(description);
}

function createNote(task, expand) {
    const note = document.createElement('div');
    note.classList.add("box");

    const h4 = document.createElement('h4');
    h4.textContent = "Note:";

    const p = document.createElement('p');
    p.textContent = `${task.note}`;
    
    note.appendChild(h4);
    note.appendChild(p);
    expand.appendChild(note);
}

function showDetails(event, task, li) {
    const target = event.target;
    if (target.type === "checkbox" || target.tagName.toLowerCase() === "label" || target.tagName.toLowerCase() === "i") return;
    if(li.querySelector('.expand') !== null) {
        li.querySelector('.expand').remove();
        return;
    }
    
    const expand = document.createElement('div');
    expand.classList.add("expand");

    if (task.description === "" && task.note !== "") createNote(task, expand);
    else if (task.description !== "" && task.note === "") createDescription(task, expand);
    else if (task.description === "" && task.note === "") return;
    else {
        createDescription(task, expand);
        createNote(task, expand);
    }

    li.appendChild(expand);
}

function bindEventWithNavListItems() {
    const navListItems = document.querySelectorAll('nav > ul > li:not(.projects-list)');
    navListItems.forEach(item => item.addEventListener('click', () => displayAllTasks(item.textContent)))
}

function displayAllTasks(itemName) {
    const title = document.querySelector('.my-lists .title span');
    title.textContent = itemName.trim();
    removeAddButton();

    const oldContent = document.querySelector('.my-lists .content');
    oldContent.remove();
    const newContent = document.createElement('div');
    newContent.classList.add("content");
    const ul = document.createElement('ul');
    newContent.appendChild(ul);
    document.querySelector('.my-lists').appendChild(newContent);

    switch (itemName.trim()) {
        case "Inbox":
            makeInbox();
            break;
        case "Today":
            makeToday();
            break;
        case "Tomorrow":
            makeTomorrow();
            break;
        case "This Week":
            makeThisWeek();
            break;
        default:
            break;
    }
}

function makeInbox() {
    for (const project in allProjects) {
        allProjects[project].getTasks().forEach(task => createTaskElement(task));
    }
}

function makeToday() {
    const today = new Date().getDate();
    for (const project in allProjects) {
        allProjects[project].getTasks().forEach(task => {
            const day = new Date(task.dueDate).getDate();
            if (day === today) createTaskElement(task);
        });
    }
}

function makeTomorrow() {
    for (const project in allProjects) {
        allProjects[project].getTasks().forEach(task => {
            if (isTomorrow(new Date(task.dueDate))) createTaskElement(task);
        });
    }
}

function makeThisWeek() {
    for (const project in allProjects) {
        allProjects[project].getTasks().forEach(task => {
            if (isThisWeek(new Date(task.dueDate))) createTaskElement(task);
        });
    }
}

function dueDateFormtting(dueDate) {
    const myDate = new Date(dueDate);
    return isThisYear(myDate) ? format(myDate, "d MMM") : format(myDate, "d MMM yyyy");
}

function toggleNav() {
    const nav = document.querySelector('nav');

    if (nav.classList.contains("hide-nav")) {
        nav.classList.remove("hide-nav");
    } else {
        nav.classList.add("hide-nav");
    }
}

function bindBarsWithtoggleNavEvent() {
    const bars = document.querySelector('header span i');
    bars.addEventListener('click', toggleNav);
}

export function render() {
    updateAllProjects();
    bindEventWithAddProjectBtn();
    displayProjectList();
    bindEventWithNavListItems();
    bindBarsWithtoggleNavEvent();
    displayAllTasks("Inbox");
}