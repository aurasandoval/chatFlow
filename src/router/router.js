import { renderAbout } from "../views/about.js";
import { renderChat } from "../views/chat.js";
import { renderHome } from "../views/home.js";
import { renderNotFound } from "../views/notFound.js";

const routes = {
  '/': renderHome,
  '/chat': renderChat,
  '/about': renderAbout,
};

export function router() {
  const path = window.location.pathname;
  const renderView = routes[path];
  
  console.log('Routing to:', path);

  if (renderView) {
    renderView();
  } else {
    renderNotFound();
  }
   //* Refactoring
  // const renderView = routes[path] || renderNotFound;
  // renderView();
}

export function navigateTo(path) {
  history.pushState({}, '', path);// primer argumento también puede ir null
  router(); // CRÍTICO — sin esto, la URL cambia pero la vista no
}