// --- BUSINESS LOGIC ---

function PlaceBook() {
  this.destinations = {};
  this.currentId = 0;
}

PlaceBook.prototype.assignId = function() {
  this.currentId += 1;
  return this.currentId;
};

PlaceBook.prototype.addDestination = function(destination) {
  destination.id = this.assignId();
  this.destinations[destination.id] = destination;
};

PlaceBook.prototype.findDestination = function(id) {
  if (this.destinations[id] !== undefined) {
    return this.destinations[id];
  }
  return false;
};

function Destination(location, landmarks, timeOfYear, notes) {
  this.location = location;
  this.landmarks = landmarks;
  this.timeOfYear = timeOfYear;
  this.notes = notes;
}

// --- USER INTERFACE LOGIC ---

let myPlaceBook = new PlaceBook();

function listDestinations(bookToDisplay) {
  let listArea = document.querySelector("#place-names");
  let htmlForLinks = "";
  
  // Loop through the object keys
  Object.keys(bookToDisplay.destinations).forEach(function(key) {
    const destination = bookToDisplay.destinations[key];
    htmlForLinks += `<li id="${destination.id}">${destination.location}</li>`;
  });
  listArea.innerHTML = htmlForLinks;
}

function showDetail(id) {
  const destination = myPlaceBook.findDestination(id);
  const details = document.querySelector("#details-area");
  
  details.innerHTML = `
    <div class="card">
      <h3>${destination.location}</h3>
      <hr>
      <p><strong>Landmarks:</strong> ${destination.landmarks}</p>
      <p><strong>Best Time:</strong> ${destination.timeOfYear}</p>
      <p><strong>Notes:</strong> ${destination.notes}</p>
    </div>
  `;
}

// This function runs once the "Add" button is clicked
function handleFormSubmission(event) {
  event.preventDefault(); // Prevents the page from refreshing
  
  const location = document.querySelector("#new-location").value;
  const landmarks = document.querySelector("#new-landmarks").value;
  const time = document.querySelector("#new-time").value;
  const notes = document.querySelector("#new-notes").value;

  const newDestination = new Destination(location, landmarks, time, notes);
  myPlaceBook.addDestination(newDestination);
  
  listDestinations(myPlaceBook);
  
  // Clear the inputs
  document.querySelector("#new-location").value = "";
  document.querySelector("#new-landmarks").value = "";
  document.querySelector("#new-time").value = "";
  document.querySelector("#new-notes").value = "";
}

// --- ATTACH EVENT LISTENERS ---

window.onload = function() {
  // Listen for the form button
  document.querySelector("#submit-place").addEventListener("click", handleFormSubmission);

  // Listen for clicks on the list (Event Delegation)
  document.querySelector("#place-names").addEventListener("click", function(event) {
    showDetail(event.target.id);
  });
};