let items = document.querySelectorAll(".faq__item");

items.forEach(item => {
  let title = item.querySelector(".faq__title");

  title.addEventListener("click", () => {
    item.classList.toggle("faq__item--active");
  });
});