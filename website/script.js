"use strict";

// Small progressive enhancement; the lead form is handled by Netlify Forms.
const year = document.querySelector("#year");
if (year) year.textContent = String(new Date().getFullYear());
