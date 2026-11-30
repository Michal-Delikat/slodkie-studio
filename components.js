const siteHeaderMarkup = `
    <header class="header">
        <div class="inner-header">
            <a href="/" class="header-logo">
                <img src="/logo/logo_header.png" alt="Słodkie Studio" class="header-logo-img" width="512" height="142">
            </a>
            <nav class="nav" aria-label="Nawigacja główna">
                <ul class="nav-list" id="primary-nav">
                    <li><a href="/slodki-stol">Słodki stół</a></li>
                    <li><a href="/torty-weselne">Torty weselne</a></li>
                    <li><a href="/torty-okolicznosciowe">Torty okolicznościowe</a></li>
                    <li><a href="/dla-firm">Dla firm</a></li>
                    <li><a href="/#o-nas">O nas</a></li>
                    <li class="nav-cta">
                        <a href="#contact" class="btn btn-outline nav-cta-link">Zapytaj o termin</a>
                    </li>
                </ul>
            </nav>
            <div class="header-actions">
                <a href="#contact" class="btn btn-outline header-cta">Zapytaj o termin</a>
                <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="primary-nav" aria-label="Otwórz menu">
                    <svg class="menu-icon menu-icon-open" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                        <path d="M3 6h18M3 12h18M3 18h18"/>
                    </svg>
                    <svg class="menu-icon menu-icon-close" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                        <path d="M5 5l14 14M19 5L5 19"/>
                    </svg>
                </button>
            </div>
        </div>
    </header>
`;

const siteFooterMarkup = `
    <footer class="footer">
        <div class="footer-inner">
            <div class="footer-grid">
                <div class="footer-brand">
                    <a href="/" class="footer-logo">
                        <img src="/logo/logo_header.png" alt="Słodkie Studio" width="512" height="142">
                    </a>
                    <p class="footer-desc">Słodkie stoły i torty weselne. Rymanów, Krosno i okolice.</p>
                </div>
                <div class="footer-nav-col">
                    <p class="footer-heading">Menu</p>
                    <ul class="footer-nav">
                        <li><a href="/slodki-stol">Słodki stół</a></li>
                        <li><a href="/torty-weselne">Torty weselne</a></li>
                        <li><a href="/torty-okolicznosciowe">Torty okolicznościowe</a></li>
                        <li><a href="/dla-firm">Dla firm</a></li>
                        <li><a href="/#o-nas">O nas</a></li>
                    </ul>
                </div>
                <div class="footer-social-col">
                    <p class="footer-heading">Social media</p>
                    <ul class="footer-socials">
                        <li>
                            <a class="footer-social" href="https://www.instagram.com/slodkiestudio/" aria-label="Instagram – Słodkie Studio" target="_blank" rel="noopener noreferrer">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
                                    <rect x="3" y="3" width="18" height="18" rx="5"/>
                                    <circle cx="12" cy="12" r="4"/>
                                    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
                                </svg>
                                <span>Instagram</span>
                            </a>
                        </li>
                        <li>
                            <a class="footer-social" href="https://www.facebook.com/SlodkieStudioGosiPodmostko/" aria-label="Facebook – Słodkie Studio" target="_blank" rel="noopener noreferrer">
                                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                                    <path d="M13.5 21v-7.5h2.5l.4-2.9h-2.9V8.8c0-.84.23-1.41 1.44-1.41h1.54V4.8c-.27-.04-1.19-.12-2.26-.12-2.24 0-3.77 1.37-3.77 3.88v2.16H8v2.9h2.44V21h3.06z"/>
                                </svg>
                                <span>Facebook</span>
                            </a>
                        </li>
                    </ul>
                </div>
                <div class="footer-contact">
                    <p class="footer-heading">Kontakt</p>
                    <ul>
                        <li><a href="tel:+48722792459">+48 722 792 459</a></li>
                        <li><a href="mailto:slodkiestudio@gmail.com">slodkiestudio@gmail.com</a></li>
                    </ul>
                </div>
            </div>
            <div class="footer-bottom">
                <p>&copy; Słodkie Studio Gosi Podmostko 2026</p>
            </div>
        </div>
    </footer>
`;

const contactFormMarkup = ({ nameLabel, namePlaceholder, nameAutocomplete, dateLabel, emailPlaceholder, datePlaceholder, messagePlaceholder, note }) => `
    <form class="contact-form" name="kontakt" method="POST" data-netlify="true">
        <input type="hidden" name="form-name" value="kontakt">
        <div class="form-row">
            <div class="form-field">
                <label class="form-label" for="contact-name">${nameLabel}</label>
                <input class="form-input" id="contact-name" name="imie" type="text" autocomplete="${nameAutocomplete}" placeholder="${namePlaceholder}" required>
            </div>
            <div class="form-field">
                <label class="form-label" for="contact-email">adres email</label>
                <input class="form-input" id="contact-email" name="email" type="email" autocomplete="email" placeholder="${emailPlaceholder}" required>
            </div>
        </div>
        <div class="form-field">
            <label class="form-label" for="contact-date">${dateLabel}</label>
            <input class="form-input" id="contact-date" name="termin" type="text" placeholder="${datePlaceholder}">
        </div>
        <div class="form-field">
            <label class="form-label" for="contact-message">treść wiadomości</label>
            <textarea class="form-input form-textarea" id="contact-message" name="wiadomosc" rows="5" placeholder="${messagePlaceholder}" required></textarea>
        </div>
        <button class="btn btn-solid" type="submit">Wyślij wiadomość</button>
    </form>
    <p class="contact-form-note">${note} <a href="/polityka-prywatnosci">polityce prywatności</a>.</p>
`;

class SiteContactForm extends HTMLElement {
    connectedCallback() {
        if (this.hasChildNodes()) return;
        const config = {
            nameLabel: this.getAttribute('name-label') || 'imię',
            namePlaceholder: this.getAttribute('name-placeholder') || 'Np. Anna',
            nameAutocomplete: this.getAttribute('name-autocomplete') || 'given-name',
            dateLabel: this.getAttribute('date-label') || 'termin uroczystości (opcjonalnie)',
            emailPlaceholder: this.getAttribute('email-placeholder') || 'wasz@email.pl',
            datePlaceholder: this.getAttribute('date-placeholder') || 'Jeśli już znacie, np. 3 lipca 2027',
            messagePlaceholder: this.getAttribute('message-placeholder') || 'Napiszcie kilka słów o swojej uroczystości. Np. miejsce i liczba gości.',
            note: this.getAttribute('note') || 'Wysyłając formularz, przekazujecie dane kontaktowe, abym mogła odpowiedzieć na Wasze zapytanie. Szczegóły w',
        };
        this.innerHTML = contactFormMarkup(config);
    }
}

class SiteHeader extends HTMLElement {
    connectedCallback() {
        if (this.hasChildNodes()) return;
        this.innerHTML = siteHeaderMarkup;
    }
}

class SiteFooter extends HTMLElement {
    connectedCallback() {
        if (this.hasChildNodes()) return;
        this.innerHTML = siteFooterMarkup;
    }
}

if (!customElements.get('site-header')) {
    customElements.define('site-header', SiteHeader);
}

if (!customElements.get('site-footer')) {
    customElements.define('site-footer', SiteFooter);
}

if (!customElements.get('site-contact-form')) {
    customElements.define('site-contact-form', SiteContactForm);
}
