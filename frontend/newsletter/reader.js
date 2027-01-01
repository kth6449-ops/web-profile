const originQuery = new URLSearchParams(location.search).get("from");
if (originQuery) {
  const originFilters = new URLSearchParams(originQuery);
  const archiveUrl = new URL("../", location.href);
  for (const key of ["q", "topic", "month", "sort", "page"]) {
    const value = originFilters.get(key);
    if (value) archiveUrl.searchParams.set(key, value);
  }
  archiveUrl.hash = "archive";
  for (const link of document.querySelectorAll("[data-back]")) link.href = archiveUrl;
}
