    // JavaScript code for form validation

// Retrieve the input field value
let inputField = document.getElementById('inputField');
let form = document.getElementById('myForm');

// Add an event listener to the form for the submit event
form.addEventListener('submit', function (event) {
    // prevent default form submission
    event.preventDefault();
    
    // retrieve the input field value
    let inputValue = inputField.value;

    // Regular expression pattern for alphanumeric input
    let regex = /^[a-zA-Z0-9]+$/;

    // Check if the input value matches the pattern
    if (regex.test(inputValue)) {
        // Valid input: display confirmation and submit the form
        alert('Your input has been submitted!');
    }
    else {
        // Invalid input: display error message
        alert('Invalid input. Please only enter alphanumeric characters.');
    }
});
