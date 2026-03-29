import bg from "./menupageBG.jpg"; 

const mainContentContainerr = document.querySelector("#mainContentContainer");

const menuPageContentModule = (function() {
    mainContentContainerr.replaceChildren();
    mainContentContainerr.style.backgroundImage = `url(${bg})`;



    const menuPageContentDiv = document.createElement("div");
    menuPageContentDiv.setAttribute("id", "menuPageContentDiv");



    const menuPageContentInnerDiv1 = document.createElement("div");
    menuPageContentInnerDiv1.setAttribute("id", "menuPageContentInnerDiv1");
    menuPageContentInnerDiv1.className = "menuPageContentInnerDiv";

    const menuPageContentInnerPara1 = document.createElement("p");
    menuPageContentInnerPara1.className = "menuPageContentInnerPara1";
    menuPageContentInnerPara1.textContent = "JOLLOF-RICE (N2500)";

    const menuPageContentInnerPara2 = document.createElement("p");
    menuPageContentInnerPara2.className = "menuPageContentInnerPara2";
    menuPageContentInnerPara2.textContent = "N0. 5, Olambimbola Street, Ikoga Zebbe\nBadagry, lagos State, Opposite UI First Gate, Agbowo Bustop, Ibadan, Oyo State.";






    const menuPageContentInnerDiv2 = document.createElement("div");
    menuPageContentInnerDiv2.setAttribute("id", "menuPageContentInnerDiv2");
    menuPageContentInnerDiv2.className = "menuPageContentInnerDiv";


    const menuPageContentInnerParra1 = document.createElement("p");
    menuPageContentInnerParra1.className = "menuPageContentInnerParra1";
    menuPageContentInnerParra1.textContent = "FRIED-RICE (N3700)";

    const menuPageContentInnerParra2 = document.createElement("p");
    menuPageContentInnerParra2.className = "menuPageContentInnerParra2";
    menuPageContentInnerParra2.textContent = "N0. 5, Olambimbola Street, Ikoga Zebbe\nBadagry, lagos State, Opposite UI First Gate, Agbowo Bustop, Ibadan, Oyo State.";




    const menuPageContentInnerDiv3 = document.createElement("div");
    menuPageContentInnerDiv3.setAttribute("id", "menuPageContentInnerDiv3");
    menuPageContentInnerDiv3.className = "menuPageContentInnerDiv";

    const menuPageContentInnerParrra1 = document.createElement("p");
    menuPageContentInnerParrra1.className = "menuPageContentInnerParrra1";
    menuPageContentInnerParrra1.textContent = "AMALA & EWEDU (N1500)";

    const menuPageContentInnerParrra2 = document.createElement("p");
    menuPageContentInnerParrra2.className = "menuPageContentInnerParrra2";
    menuPageContentInnerParrra2.textContent = "N0. 5, Olambimbola Street, Ikoga Zebbe\nBadagry, lagos State, Opposite UI First Gate, Agbowo Bustop, Ibadan, Oyo State.";






    const menuPageContentInnerDiv4 = document.createElement("div");
    menuPageContentInnerDiv4.setAttribute("id", "menuPageContentInnerDiv4");
    menuPageContentInnerDiv4.className = "menuPageContentInnerDiv";

    const menuPageContentInnerParrrra1 = document.createElement("p");
    menuPageContentInnerParrrra1.className = "menuPageContentInnerParrrra1";
    menuPageContentInnerParrrra1.textContent = "EGUSI-SOUP (N2100)";

    const menuPageContentInnerParrrra2 = document.createElement("p");
    menuPageContentInnerParrrra2.className = "menuPageContentInnerParrrra2";
    menuPageContentInnerParrrra2.textContent = "N0. 5, Olambimbola Street, Ikoga Zebbe\nBadagry, lagos State, Opposite UI First Gate, Agbowo Bustop, Ibadan, Oyo State.";







    menuPageContentInnerDiv1.appendChild(menuPageContentInnerPara1);
    menuPageContentInnerDiv1.appendChild(menuPageContentInnerPara2);

    menuPageContentInnerDiv2.appendChild(menuPageContentInnerParra1);
    menuPageContentInnerDiv2.appendChild(menuPageContentInnerParra2);

    menuPageContentInnerDiv3.appendChild(menuPageContentInnerParrra1);
    menuPageContentInnerDiv3.appendChild(menuPageContentInnerParrra2);

    menuPageContentInnerDiv4.appendChild(menuPageContentInnerParrrra1);
    menuPageContentInnerDiv4.appendChild(menuPageContentInnerParrrra2);

    menuPageContentDiv.appendChild(menuPageContentInnerDiv1);
    menuPageContentDiv.appendChild(menuPageContentInnerDiv2);
    menuPageContentDiv.appendChild(menuPageContentInnerDiv3);
    menuPageContentDiv.appendChild(menuPageContentInnerDiv4);

    mainContentContainerr.appendChild(menuPageContentDiv);
});

export {menuPageContentModule};