import "./styles.css";

import {homePageContentModule} from "./home.js";
import {menuPageContentModule} from "./menu.js";
import {contactPageContentModule} from "./contact.js";

homePageContentModule();

homeButton.addEventListener("click", function () {
    homePageContentModule();
    
})

menuButton.addEventListener("click", function () {
    menuPageContentModule();
})

contactButton.addEventListener("click", function () {
    contactPageContentModule();
})