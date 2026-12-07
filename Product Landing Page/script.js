const accordionItems = document.querySelectorAll(".accordion-item");
accordionItems.forEach((item) => {
  const header = item.querySelector(".accordion-header");
  header.addEventListener("click", () => {
    //Zaten açıksa kapat
    if (item.classList.contains("active")) {
      item.classList.remove("active");
    } else {
      //Diğerlerini kapat, tıklananı aç
      accordionItems.forEach((i) => i.classList.remove("active"));
      item.classList.add("active");
    }
  });
});
