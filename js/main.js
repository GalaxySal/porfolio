"use strict";
const LANGUAGE_KEY = "portfolio-language";
const BIRTH = { year: 2003, monthIndex: 10, day: 29 };
const CONTACT = {
    email: "Z2FsYXh5QGFueXNvbGEuY29t",
    personalEmail: "bmF6aW1wYWxhNTE3MEBnbWFpbC5jb20=",
    phone: "KzkwIDUwNyA2NzUgMDkgMzI=",
};
function isLanguage(value) {
    return value === "tr" || value === "en";
}
function ageOn(today) {
    const age = today.getFullYear() - BIRTH.year;
    const beforeBirthday = today.getMonth() < BIRTH.monthIndex ||
        (today.getMonth() === BIRTH.monthIndex && today.getDate() < BIRTH.day);
    return beforeBirthday ? age - 1 : age;
}
function forEachElement(selector, callback) {
    document.querySelectorAll(selector).forEach((node) => {
        if (node instanceof HTMLElement)
            callback(node);
    });
}
function renderDynamicText() {
    const today = new Date();
    const age = String(ageOn(today));
    const year = String(today.getFullYear());
    forEachElement("[data-age]", (element) => {
        element.textContent = age;
    });
    forEachElement("[data-year]", (element) => {
        element.textContent = year;
    });
}
function renderContacts() {
    const email = window.atob(CONTACT.email);
    const personalEmail = window.atob(CONTACT.personalEmail);
    const phone = window.atob(CONTACT.phone);
    forEachElement("[data-email]", (element) => {
        element.textContent = email;
    });
    forEachElement("[data-personal-email]", (element) => {
        element.textContent = personalEmail;
    });
    forEachElement("[data-phone]", (element) => {
        element.textContent = phone;
    });
    forEachElement("[data-email-link]", (element) => {
        if (element instanceof HTMLAnchorElement)
            element.href = `mailto:${email}`;
    });
    forEachElement("[data-personal-email-link]", (element) => {
        if (element instanceof HTMLAnchorElement)
            element.href = `mailto:${personalEmail}`;
    });
    forEachElement("[data-phone-link]", (element) => {
        if (element instanceof HTMLAnchorElement)
            element.href = `tel:${phone.replace(/\s/g, "")}`;
    });
}
function setLanguage(language) {
    document.documentElement.lang = language;
    document.documentElement.dataset.lang = language;
    document.querySelectorAll("[data-set-lang]").forEach((node) => {
        if (node instanceof HTMLButtonElement) {
            node.setAttribute("aria-pressed", String(node.dataset.setLang === language));
        }
    });
    try {
        window.localStorage.setItem(LANGUAGE_KEY, language);
    }
    catch {
        // Storage can be blocked; the choice then applies to this visit only.
    }
}
function readStoredLanguage() {
    try {
        const stored = window.localStorage.getItem(LANGUAGE_KEY);
        if (isLanguage(stored))
            return stored;
    }
    catch {
        // Storage can be blocked; the default language applies.
    }
    return "tr";
}
function bindLanguageButtons() {
    document.querySelectorAll("[data-set-lang]").forEach((node) => {
        if (!(node instanceof HTMLButtonElement))
            return;
        node.addEventListener("click", () => {
            const next = node.dataset.setLang;
            if (isLanguage(next))
                setLanguage(next);
        });
    });
}
function centerTab(tab) {
    const strip = tab.closest("ul");
    if (!(strip instanceof HTMLElement))
        return;
    const offset = tab.getBoundingClientRect().left - strip.getBoundingClientRect().left;
    const left = strip.scrollLeft + offset - (strip.clientWidth - tab.offsetWidth) / 2;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    strip.scrollTo({ left, behavior: reduceMotion ? "auto" : "smooth" });
}
function highlightCurrentSection() {
    const tabs = [];
    document.querySelectorAll("[data-tab]").forEach((node) => {
        if (node instanceof HTMLAnchorElement)
            tabs.push(node);
    });
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting)
                return;
            tabs.forEach((tab) => {
                if (tab.getAttribute("href") === `#${entry.target.id}`) {
                    tab.setAttribute("aria-current", "true");
                    centerTab(tab);
                }
                else {
                    tab.removeAttribute("aria-current");
                }
            });
        });
    }, { rootMargin: "-45% 0px -50% 0px" });
    forEachElement("main section[id]", (section) => observer.observe(section));
}
function init() {
    renderDynamicText();
    renderContacts();
    bindLanguageButtons();
    setLanguage(readStoredLanguage());
    highlightCurrentSection();
}
init();
