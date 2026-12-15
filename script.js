// TRACKPATH: filter the observation table by browser resource category.
const filterButtons = document.querySelectorAll(".filter");
const requestRows = document.querySelectorAll("#requestRows tr");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedType = button.dataset.filter;

    filterButtons.forEach((item) => {
      const isActive = item === button;
      item.classList.toggle("active", isActive);
      item.setAttribute("aria-pressed", String(isActive));
    });

    requestRows.forEach((row) => {
      const matches = selectedType === "all" || row.dataset.type === selectedType;
      row.classList.toggle("hidden", !matches);
    });
  });
});
