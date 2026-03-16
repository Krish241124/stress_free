document.addEventListener('DOMContentLoaded', function() {
    const button = document.getElementById('myButton');
    if (button) {
        button.addEventListener('click', function() {
            if (!button.clickCount) button.clickCount = 0;
            button.clickCount++;
            alert('Button clicked! Count: ' + button.clickCount);
        });
        console.log('Button event listener attached successfully');
    } else {
        console.error('Button with id "myButton" not found in HTML');
    }
});