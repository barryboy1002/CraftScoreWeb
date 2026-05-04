function aboutLoad() {
    const page = document.getElementById("content");
    page.innerHTML = ""; // Clear content

    const aboutSec = document.createElement("div");
    aboutSec.classList.add("about-container");

    const textContent = document.createElement("div");
    textContent.classList.add("about-text");

    textContent.innerHTML = `
        <h1>Our Story</h1>
        <p>From maintaining high-traffic platforms like <strong>mentorhub.co.ke</strong> to architecting  systems like linkbly , our journey is defined by technical precision and a commitment to digital growth.</p>
        <p>We specialize in building the "bridges" between complex backend architecture and seamless user experiences. Whether it's optimizing search presence or developing custom inventory systems like <strong>DukaTrack</strong>, we deliver solutions that scale.</p>
    `;

    const imageBox = document.createElement("div");
    imageBox.classList.add("about-image");
    // You can import a professional shot or workspace image here
    // imageBox.style.backgroundImage = `url(${AboutImage})`;

    aboutSec.append(textContent, imageBox);
    page.append(aboutSec);
}

export { aboutLoad };