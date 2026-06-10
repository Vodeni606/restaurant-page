//Sada urediti svaku stranicu sa css i javascript ostao si na menu

import './style.css';
import {loadHome} from './home.js';
import { loadContact } from './contact.js';
import { loadMenu} from './menu.js';

document.addEventListener('DOMContentLoaded', () => {
  loadHome(); // load home by default

  document.getElementById('home-btn').addEventListener('click', () => {
    loadHome();
  });

  document.getElementById('menu-btn').addEventListener('click', () => {
    loadMenu();
  });

  document.getElementById('contact-btn').addEventListener('click', () => {
    loadContact();
  });
});