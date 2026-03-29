import bg from "./contactpageBG.jpg"; 

const mainContentContainerrr = document.querySelector("#mainContentContainer");

const contactPageContentModule = (function() {
    mainContentContainerrr.replaceChildren();
    mainContentContainerrr.style.backgroundImage = `url(${bg})`;

    const contactPageContentDiv = document.createElement("div");
    contactPageContentDiv.setAttribute("id", "contactPageContentDiv");
    


    const contactPageContentPhoneDiv = document.createElement("div");
    contactPageContentPhoneDiv.className = "contactPageContentClassDiv";
    
    const contactPageContentPhonePara1 = document.createElement("p");
    contactPageContentPhonePara1.className = "contactPageContentPhonePara1";
    contactPageContentPhonePara1.textContent = "BY PHONE:";

    const contactPageContentPhonePara2 = document.createElement("p");
    contactPageContentPhonePara2.className = "contactPageContentPhonePara2";
    contactPageContentPhonePara2.textContent = "NIGERIA ---> +234 80 2591 5423\nRWANDA ---> +234 80 2591 5423\nSENEGAL ---> +234 80 2591 5423\nGHANA ---> +234 80 2591 5423\nPORT NOVO---> +234 80 2591 5423";

    const contactPageContentPhonePara3 = document.createElement("p");
    contactPageContentPhonePara3.className = "contactPageContentPhonePara3";
    contactPageContentPhonePara3.textContent = "Lorem ipsum dolor sit, amet consectetur\nadipisicing elit. Nostrum fuga quidem \neligendi inventore porro perferendis ea.\nEius sed natus assumenda veritatis \ncupiditate quisquam quam eum\nfugit ipsa, porro quae numquam?";






    const contactPageContentSocialDiv = document.createElement("div");
    contactPageContentSocialDiv.className = "contactPageContentClassDiv";

    const contactPageContentSocialPara1 = document.createElement("p");
    contactPageContentSocialPara1.className = "contactPageContentSocialPara1";
    contactPageContentSocialPara1.textContent = "BY SOCIAL:";

    const contactPageContentSocialPara2 = document.createElement("p");
    contactPageContentSocialPara2.className = "contactPageContentSocialPara2";
    contactPageContentSocialPara2.textContent = "NIGERIA ---> +234 80 2591 5423\nRWANDA ---> +234 80 2591 5423\nSENEGAL ---> +234 80 2591 5423\nGHANA ---> +234 80 2591 5423\nPORT NOVO---> +234 80 2591 5423";

    const contactPageContentSocialPara3 = document.createElement("p");
    contactPageContentSocialPara3.className = "contactPageContentSocialPara3";
    contactPageContentSocialPara3.textContent = "Lorem ipsum dolor sit, amet consectetur\nadipisicing elit. Nostrum fuga quidem \neligendi inventore porro perferendis ea.\nEius sed natus assumenda veritatis \ncupiditate quisquam quam eum\nfugit ipsa, porro quae numquam?";





    const contactPageContentEmailDiv = document.createElement("div");
    contactPageContentEmailDiv.className = "contactPageContentClassDiv";

    const contactPageContentEmailPara1 = document.createElement("p");
    contactPageContentEmailPara1.className = "contactPageContentEmailPara1";
    contactPageContentEmailPara1.textContent = "BY EMAIL:";

    const contactPageContentEmailPara2 = document.createElement("p");
    contactPageContentEmailPara2.className = "contactPageContentEmailPara2";
    contactPageContentEmailPara2.textContent = "NIGERIA ---> +234 80 2591 5423\nRWANDA ---> +234 80 2591 5423\nSENEGAL ---> +234 80 2591 5423\nGHANA ---> +234 80 2591 5423\nPORT NOVO---> +234 80 2591 5423";

    const contactPageContentEmailPara3 = document.createElement("p");
    contactPageContentEmailPara3.className = "contactPageContentEmailPara3";
    contactPageContentEmailPara3.textContent = "Lorem ipsum dolor sit, amet consectetur\nadipisicing elit. Nostrum fuga quidem \neligendi inventore porro perferendis ea.\nEius sed natus assumenda veritatis \ncupiditate quisquam quam eum\nfugit ipsa, porro quae numquam?";




    contactPageContentPhoneDiv.appendChild(contactPageContentPhonePara1);
    contactPageContentPhoneDiv.appendChild(contactPageContentPhonePara2);
    contactPageContentPhoneDiv.appendChild(contactPageContentPhonePara3);

    contactPageContentSocialDiv.appendChild(contactPageContentSocialPara1);
    contactPageContentSocialDiv.appendChild(contactPageContentSocialPara2);
    contactPageContentSocialDiv.appendChild(contactPageContentSocialPara3);

    /* contactPageContentEmailDiv.appendChild(contactPageContentEmailPara1);
    contactPageContentEmailDiv.appendChild(contactPageContentEmailPara2);
    contactPageContentEmailDiv.appendChild(contactPageContentEmailPara3); */

    contactPageContentDiv.appendChild(contactPageContentPhoneDiv);
    contactPageContentDiv.appendChild(contactPageContentSocialDiv);
    contactPageContentDiv.appendChild(contactPageContentEmailDiv);

    mainContentContainerrr.appendChild(contactPageContentDiv);
});

export {contactPageContentModule, mainContentContainerrr};