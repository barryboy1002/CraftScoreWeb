function contactPageLoad() {
    const page = document.getElementById("content");
    page.innerHTML = "";

    const contactWrap = document.createElement("div");
    contactWrap.classList.add("contact-page-layout");

    contactWrap.innerHTML = `
        <div class="contact-header">
            <h1>Get in Touch</h1>
            <p>Ready to build your next project?</p>
        </div>
        <div class="contact-details-grid">
            <div class="detail-item">
                <span>Email</span>
                <a href="mailto:info@craftscore.co.ke">info@craftscore.co.ke</a>
            </div>
            <div class="detail-item">
                <span>Phone</span>
                <a href="tel:0702779210">0702779210</a>
            </div>
            <div class="detail-item">
                <span>Location</span>
                <address>Adventure Building, Nairobi Jogoo Road</address>
            </div>
        </div>
    `;

    page.append(contactWrap);
}

export { contactPageLoad };