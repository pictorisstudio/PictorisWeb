const casildaGallery = document.querySelector(".casilda-gallery");
const casildaViewer = document.querySelector(".casilda-viewer");

if (casildaGallery && typeof casildaViewer?.showModal === "function") {
  const fullImage = casildaViewer.querySelector("img");
  let activeLink;

  casildaGallery.addEventListener("click", (event) => {
    const link = event.target.closest("a[data-casilda-art]");
    const thumbnail = link?.querySelector("img");
    if (!thumbnail) return;

    // Image links must bypass the site's internal page transition.
    event.stopPropagation();
    if (event.defaultPrevented || event.button !== 0 || event.metaKey ||
        event.ctrlKey || event.shiftKey || event.altKey) return;

    event.preventDefault();
    activeLink = link;
    fullImage.alt = thumbnail.alt;
    fullImage.src = link.href;
    casildaViewer.showModal();
  });

  casildaViewer.addEventListener("close", () => {
    fullImage.removeAttribute("src");
    activeLink?.focus();
  });
}
