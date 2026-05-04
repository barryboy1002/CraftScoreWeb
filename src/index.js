import { pageLoad } from "./home.js";
import { servicesLoad } from "./service.js";
import { aboutLoad } from "./about.js";
import { contactPageLoad } from "./contact.js";
import "./style.css"

const content = document.getElementById("content");
pageLoad()

function setListeners() {
    document.getElementById("home").onclick = () => {
        content.innerHTML = "";
        pageLoad();
    };

    document.getElementById("service").onclick = () => {
        content.innerHTML = "";
        servicesLoad();
    };

    document.getElementById("about").onclick = () => {
        content.innerHTML = "";
        aboutLoad();
    };

    document.getElementById("contact").onclick = () => {
        content.innerHTML = "";
        contactPageLoad();
    };
}

setListeners();