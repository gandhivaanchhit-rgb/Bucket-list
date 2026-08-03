// script.js

// 1. Grab the elements we need to interact with
const goalInput = document.getElementById('goalInput');
const addBtn = document.getElementById('addBtn');
const bucketList = document.getElementById('bucketList');

// 2. Function to create and add a new item
function addGoal() {
    const goalText = goalInput.value.trim();

    // Prevent adding empty goals
    if (goalText === '') return;

    // Create the new list item (li)
    const li = document.createElement('li');

    // Create the span for the text
    const span = document.createElement('span');
    span.className = 'text';
    span.textContent = goalText;

    // Create the delete button
    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.textContent = 'X';

    // Assemble the li and add it to the ul
    li.appendChild(span);
    li.appendChild(deleteBtn);
    bucketList.appendChild(li);

    // Clear the input field
    goalInput.value = '';
}

// 3. Listen for clicks on the "Add" button
addBtn.addEventListener('click', addGoal);

// Listen for the "Enter" key in the input field
goalInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        addGoal();
    }
});

// 4. Handle clicks on the list (Crossing off items or deleting them)
bucketList.addEventListener('click', function(e) {
    // If they clicked the delete button
    if (e.target.className === 'delete-btn') {
        const liToRemove = e.target.parentElement;
        bucketList.removeChild(liToRemove);
    } 
    // If they clicked the list item itself (to cross it off)
    else if (e.target.tagName === 'LI') {
        e.target.classList.toggle('completed');
    } 
    // If they clicked the text inside the list item
    else if (e.target.className === 'text') {
        e.target.parentElement.classList.toggle('completed');
    }
});