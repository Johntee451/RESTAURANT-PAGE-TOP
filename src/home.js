import bg from "./homepageBG.jpg";

const mainContentContainer = document.querySelector("#mainContentContainer");


const homePageContentModule = (function() {
    mainContentContainer.replaceChildren();
    mainContentContainer.style.backgroundImage = `url(${bg})`;

    const homePageContentDiv = document.createElement("div");
    homePageContentDiv.setAttribute("id", "homePageContentDiv");





    const homePageContentInnerDiv1 = document.createElement("div");
    homePageContentInnerDiv1.setAttribute("id", "homePageContentInnerDiv1");
    homePageContentInnerDiv1.className = "homePageContentInnerDiv";

    const homePageContentInnerPara1 = document.createElement("p");
    homePageContentInnerPara1.className = "homePageContentInnerPara1";
    homePageContentInnerPara1.textContent = "ENJOY Your";

    const homePageContentInnerPara2 = document.createElement("p");
    homePageContentInnerPara2.className = "homePageContentInnerPara2";
    homePageContentInnerPara2.textContent = "MEAL...";






    const homePageContentInnerDiv2 = document.createElement("div");
    homePageContentInnerDiv2.setAttribute("id", "homePageContentInnerDiv2");
    homePageContentInnerDiv2.className = "homePageContentInnerDiv";

    const homePageContentInnerParra1 = document.createElement("p");
    homePageContentInnerParra1.className = "homePageContentInnerParra1";
    homePageContentInnerParra1.textContent = "OPENING HOURS:\n Monday - Friday: 8:00am - 10:00pm\nSaturday: 9:00am - 11:00pm\nSunday: 12:00pm - 6:00pm";

    const homePageContentInnerParra2 = document.createElement("p");
    homePageContentInnerParra2.className = "homePageContentInnerParra2";
    homePageContentInnerParra2.textContent = "ADDRESS: N0. 5, Olambimbola Street, Ikoga Zebbe\nBadagry, lagos State, Opposite UI First Gate, Agbowo Bustop, Ibadan, Oyo State.";



    homePageContentInnerDiv1.appendChild(homePageContentInnerPara1);
    homePageContentInnerDiv1.appendChild(homePageContentInnerPara2);

    homePageContentInnerDiv2.appendChild(homePageContentInnerParra1);
    homePageContentInnerDiv2.appendChild(homePageContentInnerParra2);

    homePageContentDiv.appendChild(homePageContentInnerDiv1);
    homePageContentDiv.appendChild(homePageContentInnerDiv2);

    mainContentContainer.appendChild(homePageContentDiv);
});

export {homePageContentModule};