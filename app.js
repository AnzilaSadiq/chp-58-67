// Question 01

// let mainContent = document.getElementById("main-content");

// for (let i = 0; i < mainContent.children.length; i++) {
//     document.write(mainContent.children[i].innerHTML + "<br>");
// }

// let renderElements = document.getElementsByClassName("render");

// for (let i = 0; i < renderElements.length; i++) {
//     document.write(renderElements[i].innerHTML + "<br>");
// }

// document.getElementById("first-name").value = "Alex";
// document.getElementById("last-name").value = "Bank";
// document.getElementById("email").value = "alexbank@example.com";

// Question 02

let output = document.getElementById("output");

let formContent = document.getElementById("form-content");
output.innerHTML +=
    "<b>i.</b> Node Type of form-content: " + formContent.nodeType + "<br><br>";

let lastName = document.getElementById("lastName");

output.innerHTML +=
    "<b>ii.</b> Node Type of lastName: " + lastName.nodeType + "<br>";

output.innerHTML +=
    "Child Node Type of lastName: " + lastName.firstChild.nodeType + "<br><br>";

lastName.firstChild.nodeValue = "Last Name: Ahmed";

output.innerHTML +=
    "<b>iii.</b> Updated Text: " + lastName.innerHTML + "<br><br>";

let mainContent = document.getElementById("main-content");

output.innerHTML +=
    "<b>iv.</b> First Child: " + mainContent.firstElementChild.innerHTML + "<br>";

output.innerHTML +=
    "Last Child: " + mainContent.lastElementChild.innerHTML + "<br><br>";

output.innerHTML +=
    "<b>v.</b> Previous Sibling: " +
    lastName.previousElementSibling.innerHTML +
    "<br>";

output.innerHTML +=
    "Next Sibling: " + lastName.nextElementSibling.innerHTML + "<br><br>";

let email = document.getElementById("email");

output.innerHTML +=
    "<b>vi.</b> Parent Node: " + email.parentNode.nodeName + "<br>";

output.innerHTML += "Parent Node Type: " + email.parentNode.nodeType;
