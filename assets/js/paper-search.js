window.initPaperSearch = function () {
  const search = document.querySelector(".paper-search");
  if (!search) return;

  const field = search.querySelector("input");
  const status = search.querySelector('[role="status"]');
  const results = search.nextElementSibling;
  const topics = document.querySelector(".topic-cards");
  const normalise = text => text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f'’]/g, "").replace(/-/g, " ");
  const papers = Array.from(results.querySelectorAll(".pdf-card"), card => ({
    card,
    text: normalise([card.dataset.topic, card.querySelector("h2").textContent, card.querySelector(".pdf-card__excerpt")?.textContent].join(" "))
  }));

  function filter() {
    const terms = normalise(field.value).split(/\s+/).filter(Boolean);
    if (topics) {
      topics.hidden = terms.length > 0;
      results.hidden = !topics.hidden;
    }
    let count = 0;
    for (const { card, text } of papers) {
      card.hidden = !terms.every(term => text.includes(term));
      if (!card.hidden) count++;
    }
    status.textContent = !terms.length ? "" : count ? count + (count === 1 ? " result" : " results") : "No matches. Try another keyword.";
  }

  search.hidden = false;
  field.value = history.state?.paperQuery ?? field.value;
  field.addEventListener("input", function () {
    filter();
    history.replaceState({ ...history.state, paperQuery: field.value }, "");
  });
  filter();
};

window.initPaperSearch();
