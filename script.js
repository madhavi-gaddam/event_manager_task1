let events = [];

function addEvent() {
  let input = document.getElementById("eventInput");
  let name = input.value.trim();
  if (!name) return;
  events.push(name);
  input.value = "";
  showEvents();
}

function showEvents() {
  let list = document.getElementById("eventList");
  list.innerHTML = "";
  events.forEach((event, i) => {
    list.innerHTML += `<li>${event} <button onclick="editEvent(${i})">Edit</button> <button onclick="deleteEvent(${i})">Delete</button></li>`;
  });
}

function editEvent(i) {
  let name = prompt("Edit event", events[i]);
  if (name && name.trim()) events[i] = name.trim();
  showEvents();
}

function deleteEvent(i) {
  events.splice(i, 1);
  showEvents();
}
