## PlaceBook: My Journey Log
Live Site: https://khamismembo81.github.io/Visited-Places/

## Description
PlaceBook is a minimalist digital journal for travelers to document and organize their visited destinations. It uses an object-oriented approach to store rich details about every trip, including landmarks, seasonal timing, and personal notes.

## Key Features
Detailed Logging: Store location names, landmarks, and best travel times.

Interactive UI: Click on a destination name to reveal full details in a split-screen view.

Persistent Storage: Uses browser LocalStorage to keep data saved between sessions.

Monochromatic Design: A focused, high-contrast interface using a black and grey palette.

## Business Logic and TDD
This project was developed using Test-Driven Development (TDD). Below are the technical tests used to build the core engine.

## Tests for Destination Object
Test: It should create a destination object with properties for location, landmarks, time of year, and notes.

Expect: new Destination("Paris", ["Eiffel Tower"], "Summer", "Crowded but iconic") to return the specific object.

## Tests for PlaceBook Collection
Test: It should create a new PlaceBook with an empty object for destinations and a starting ID of 0.

Expect: new PlaceBook() to equal { destinations: {}, currentId: 0 }.

Test: It should assign a unique ID to each destination when it is added to the book.

Expect: book.addDestination(place) to result in place.id being 1.

Test: It should find a destination by its ID.

Expect: book.findDestination(1) to return the object associated with ID 1.

## Setup and Installation
Clone this repository to your local machine.

Ensure index.html, style.css, and script.js are in the same directory.

Open index.html in any modern web browser.

## Technologies Used
HTML

CSS

JavaScript
