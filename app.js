import { changePage } from "../model/model.js";

function init() {
  function route() {
    let hashTag = window.location.hash.replace("#", "");
    if (hashTag === "") {
      hashTag = "home";
    }
    changePage(hashTag);
  }

  window.addEventListener("hashchange", route);
  route();
}

init();
