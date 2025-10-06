document.addEventListener('DOMContentLoaded', function () {
    console.log('Form in assets');
    const selectElement = document.getElementById('enquiry-type');

    // Cache the NodeList of .enquiry-form-inputs elements
    const enquiryFormInputsElements = document.querySelectorAll('.enquiry-form-inputs');

    // Convert it to an array for easier manipulation and initially hide and disable each element
    const enquiryFormInputsArray = Array.from(enquiryFormInputsElements, element => {
        element.style.display = 'none'; // Hide element
        for (const input of element.querySelectorAll('input, textarea, select')) {
            input.disabled = true; // Disable input
        }
        return element;
    });

    // Store the current displayed element to minimize the DOM manipulation
    let currentDisplayedElement = null;

    function handleSelectChange(event) {
        const selectedValue = event.target.value;

        // Find the element that should be displayed
        const elementToShow = enquiryFormInputsArray.find(element =>
            element.getAttribute('data-form-type') === selectedValue);

        // Hide and disable the current displayed element if it's different from the new one
        if (currentDisplayedElement && currentDisplayedElement !== elementToShow) {
            currentDisplayedElement.style.display = 'none';
            for (const input of currentDisplayedElement.querySelectorAll('input, textarea, select')) {
                input.disabled = true; // Disable input
            }
        }

        // Show and enable the new element
        if (elementToShow) {
            elementToShow.style.display = 'flex';
            for (const input of elementToShow.querySelectorAll('input, textarea, select')) {
                input.disabled = false; // Enable input
            }
            currentDisplayedElement = elementToShow;
        }
    }

    if (selectElement) {
        selectElement.addEventListener('change', handleSelectChange);

        // Trigger the change handler to set the initial state
        handleSelectChange({ target: selectElement });
    }
});

// Cache necessary elements
const form = document.querySelector('form.main-contact-form');
const mainContactFormText = document.getElementById('main-contact-form-text');
const submitSuccess = mainContactFormText.getAttribute('data-submit-success');
const submitFailure = mainContactFormText.getAttribute('data-submit-failure');
const successMessage = document.createElement('p');
const errorMessage = document.createElement('p');

// Prepare error message style
errorMessage.style.color = 'red';

if (form) {
    form.addEventListener('submit', async function (event) {
        event.preventDefault(); // Prevent default form submission

        // Use FormData API to capture form data
        const formData = new FormData(form);
        const encodedData = new URLSearchParams(formData);

// console.log(Array.from(encodedData.entries()));

//      debugger;

        try {
            const response = await fetch('https://srklr.greenworkstools.com/eu-mail/eu_mail.php', {
                method: 'POST',
                body: formData, // Automatically sets 'Content-Type': 'multipart/form-data'
            });
          

            const statusCode = response.status;
            console.log('API response status code:', statusCode);

            if (statusCode === 200) {
                // Update and display success message
                successMessage.textContent = submitSuccess;
                form.parentNode.appendChild(successMessage);
                form.parentNode.removeChild(form);
            } else {
                // Update and display error message
                errorMessage.textContent = submitFailure;
                form.parentNode.appendChild(errorMessage);
            }
        } catch (error) {
            console.error('Error:', error);
        }
    });
}