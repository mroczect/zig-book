document.addEventListener('DOMContentLoaded', function () {
    const sidebarToggle = document.querySelector('.sidebar-toggle');
    const sidebar = document.getElementById('sidebar');
    if (sidebarToggle && sidebar) {
        sidebarToggle.addEventListener('click', () => {
            sidebar.classList.toggle('open');
        });
    }

    const currentFile = window.location.pathname.split('/').pop() || 'index.html';
    const sidebarLinks = document.querySelectorAll('.sidebar-list a');
    sidebarLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href && href.endsWith(currentFile)) {
            link.classList.add('active');
        }
    });

    const backBtn = document.createElement('button');
    backBtn.id = 'backToTop';
    backBtn.innerHTML = '↑';
    backBtn.setAttribute('aria-label', 'Back to top');
    document.body.appendChild(backBtn);

    window.addEventListener('scroll', () => {
        backBtn.style.display = window.scrollY > 400 ? 'block' : 'none';
    });
    backBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    document.querySelectorAll('.page-body pre').forEach(pre => {
        const btn = document.createElement('button');
        btn.className = 'copy-code-btn';
        btn.textContent = 'Copy';
        pre.style.position = 'relative';
        pre.appendChild(btn);

        btn.addEventListener('click', async () => {
            const code = pre.querySelector('code')?.innerText || pre.innerText;
            try {
                await navigator.clipboard.writeText(code);
                btn.textContent = 'Copied!';
                setTimeout(() => { btn.textContent = 'Copy'; }, 1500);
            } catch {
                btn.textContent = 'Failed';
            }
        });
    });

    document.querySelectorAll('.page-body h1, .page-body h2, .page-body h3, .page-body h4, .page-body h5, .page-body h6')
        .forEach(heading => {
            const id = heading.textContent
                .toLowerCase()
                .replace(/[^\w\s-]/g, '')
                .trim()
                .replace(/\s+/g, '-');
            heading.id = id;

            const anchor = document.createElement('a');
            anchor.href = '#' + id;
            anchor.className = 'hdr';
            anchor.textContent = '#';
            heading.appendChild(anchor);
        });
});
