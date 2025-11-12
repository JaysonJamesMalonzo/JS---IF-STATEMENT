"use strict";

const okButton = document.getElementById('btn');
const resultParagraph = document.getElementById('result');

okButton.addEventListener('click',function() {
    let isUserReady = confirm("Are you ready to proceed?");
    console.log (isUserReady);
    resultParagraph.textContent = 'User conformation status: ${isUserReady}';

    if (isUserReady) {
        alert("User is ready!");
    } else {
        alert("User is not ready.");
    }
});