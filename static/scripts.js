document.addEventListener("DOMContentLoaded", () => {
  const sidebarDataEl = document.getElementById("sidebar-data");
  const sidebarContainer = document.getElementById("sidebar-menu");
  if (sidebarDataEl && sidebarContainer) {
    try {
      const sidebarData = JSON.parse(sidebarDataEl.textContent);
      buildSidebar(sidebarData, sidebarContainer);
    } catch (err) {
      console.error("Gagal memparsing data sidebar:", err);
    }
  }

  function buildSidebar(items, container) {
    const ul = document.createElement("ul");
    ul.className = "sidebar-list";

    items.forEach((item) => {
      const li = document.createElement("li");
      const a = document.createElement("a");
      a.href = (window.basePath || "") + item.url;
      a.textContent = item.label;
      if (isCurrentPage(item.url)) {
        a.classList.add("active");
      }
      li.appendChild(a);

      if (item.children && item.children.length > 0) {
        const subUl = document.createElement("ul");
        subUl.className = "sidebar-sublist";
        buildSidebar(item.children, subUl);
        li.appendChild(subUl);
      }

      ul.appendChild(li);
    });

    container.appendChild(ul);
  }

  function isCurrentPage(url) {
    const current = window.location.pathname.split("/").pop() || "index.html";
    return url.endsWith(current);
  }

  const sidebarToggle = document.querySelector(".sidebar-toggle");
  const sidebar = document.getElementById("sidebar");
  if (sidebarToggle && sidebar) {
    sidebarToggle.addEventListener("click", () => {
      sidebar.classList.toggle("open");
    });
  }

  const versionSelect = document.getElementById("version-select");
  if (versionSelect) {
    versionSelect.addEventListener("change", (e) => {
      const url = e.target.value;
      if (url) window.location.href = url;
    });
  }

  const tocContainer = document.getElementById("toc-container");
  if (tocContainer) {
    const headings = document.querySelectorAll(".page-body h2, .page-body h3");
    if (headings.length > 0) {
      const title = document.createElement("p");
      title.className = "sidebar-title";
      title.textContent = "On this page";
      tocContainer.appendChild(title);

      const list = document.createElement("ul");
      list.className = "toc-list";

      headings.forEach((heading, index) => {
        if (!heading.id) heading.id = `section-${index}`;
        const link = document.createElement("a");
        link.href = `#${heading.id}`;
        link.textContent = heading.textContent.replace(/#$/, "").trim();
        if (heading.tagName === "H3") link.classList.add("toc-h3");
        const li = document.createElement("li");
        li.appendChild(link);
        list.appendChild(li);
      });

      tocContainer.appendChild(list);
    }
  }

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
      const anchor = document.createElement("a");
      anchor.href = `#${heading.id}`;
      anchor.className = "hdr";
      anchor.textContent = "#";
      heading.appendChild(anchor);
    });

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

  backBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  document.body.addEventListener("click", async (e) => {
    const btn = e.target.closest(".copy-code-btn");
    if (!btn) return;
    const pre = btn.closest("pre");
    if (!pre) return;
    const code = pre.querySelector("code")?.innerText || pre.innerText;
    try {
      await navigator.clipboard.writeText(code);
      btn.textContent = "Copied!";
      setTimeout(() => {
        btn.textContent = "Copy";
      }, 1500);
    } catch {
      btn.textContent = "Failed";
    }
  });

  document.querySelectorAll(".page-body pre").forEach((pre) => {
    pre.style.position = "relative";
    const btn = document.createElement("button");
    btn.className = "copy-code-btn";
    btn.textContent = "Copy";
    pre.appendChild(btn);
  });
});
