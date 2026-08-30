document.addEventListener("DOMContentLoaded", () => {
  const sidebarToggle = document.querySelector(".sidebar-toggle");
  const sidebar = document.getElementById("sidebar");
  if (sidebarToggle && sidebar) {
    sidebarToggle.addEventListener("click", () =>
      sidebar.classList.toggle("open"),
    );
  }

  const currentFile = window.location.pathname.split("/").pop() || "index.html";
  document
    .querySelectorAll(".sidebar-list a, .sidebar-sublist a")
    .forEach((link) => {
      if (link.getAttribute("href")?.endsWith(currentFile))
        link.classList.add("active");
    });

  const tocContainer = document.getElementById("toc-container");
  if (tocContainer) {
    const headings = document.querySelectorAll(".page-body h2, .page-body h3");
    if (headings.length > 0) {
      const tocTitle = document.createElement("p");
      tocTitle.className = "sidebar-title";
      tocTitle.textContent = "On this page";
      tocContainer.appendChild(tocTitle);

      const tocList = document.createElement("ul");
      tocList.className = "toc-list";
      const fragment = document.createDocumentFragment();

      headings.forEach((heading, index) => {
        if (!heading.id) heading.id = `section-${index}`;
        const li = document.createElement("li");
        const link = document.createElement("a");
        link.href = `#${heading.id}`;
        link.textContent = heading.textContent.replace(/#$/, "").trim();
        if (heading.tagName === "H3") link.classList.add("toc-h3");
        li.appendChild(link);
        fragment.appendChild(li);
      });

      tocList.appendChild(fragment);
      tocContainer.appendChild(tocList);
    }
  }

  const backBtn = document.createElement("button");
  backBtn.id = "backToTop";
  backBtn.textContent = "↑";
  backBtn.setAttribute("aria-label", "Back to top");
  document.body.appendChild(backBtn);

  window.addEventListener(
    "scroll",
    () => {
      backBtn.style.display = window.scrollY > 400 ? "block" : "none";
    },
    { passive: true },
  );

  backBtn.addEventListener("click", () =>
    window.scrollTo({ top: 0, behavior: "smooth" }),
  );

  document.addEventListener("click", async (e) => {
    const btn = e.target.closest(".copy-code-btn");
    if (!btn) return;
    const pre = btn.closest("pre");
    if (!pre) return;
    const code = pre.querySelector("code")?.innerText || pre.innerText;
    try {
      await navigator.clipboard.writeText(code);
      btn.textContent = "Copied!";
      setTimeout(() => (btn.textContent = "Copy"), 1500);
    } catch {
      btn.textContent = "Failed";
    }
  });

  document.querySelectorAll(".page-body pre").forEach((pre) => {
    pre.style.position = "relative";
    if (!pre.querySelector(".copy-code-btn")) {
      const btn = document.createElement("button");
      btn.className = "copy-code-btn";
      btn.textContent = "Copy";
      pre.appendChild(btn);
    }
  });

  document
    .querySelectorAll(
      ".page-body h1, .page-body h2, .page-body h3, .page-body h4, .page-body h5, .page-body h6",
    )
    .forEach((heading) => {
      if (!heading.id) {
        heading.id = heading.textContent
          .toLowerCase()
          .replace(/[^\w\s-]/g, "")
          .trim()
          .replace(/\s+/g, "-");
      }
      if (!heading.querySelector("a.hdr")) {
        const anchor = document.createElement("a");
        anchor.href = `#${heading.id}`;
        anchor.className = "hdr";
        anchor.textContent = "#";
        heading.appendChild(anchor);
      }
    });
});
