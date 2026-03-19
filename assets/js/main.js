document.addEventListener('DOMContentLoaded', () => {

    function generateCardHTML(proj, isLarge, linkPrefix, imgPrefix) {
        const colClass = isLarge ? 'col-span-1 md:col-span-2 lg:col-span-2' : '';
        const flexClass = isLarge ? 'flex flex-col md:flex-row' : 'flex flex-col';
        const imgClass = isLarge ? 'md:w-1/2 relative h-64 md:h-auto overflow-hidden bg-slate-900' : 'h-48 overflow-hidden bg-slate-900 relative';
        const textClass = isLarge ? 'p-8 md:w-1/2 flex flex-col justify-between z-10' : 'p-8 flex-1 flex flex-col justify-between';
        
        let tagsHtml = proj.tags.map(tag => `<span class="px-3 py-1 text-xs font-mono text-slate-300 bg-slate-900 rounded-full border border-slate-700/50">${tag}</span>`).join('');
        const projLink = `${linkPrefix}${proj.id}.html`;
        
        const imgSrc = (proj.image && proj.image.startsWith('http')) ? proj.image : `${imgPrefix}${proj.image || ''}`;
        
        const imageBlock = `
            <div class="${imgClass}">
                <div class="absolute inset-0 bento-img transition-all duration-500 ease-out">
                    ${proj.image ? `<img src="${imgSrc}" alt="${proj.title}" class="w-full h-full object-cover">` : `<div class="w-full h-full bg-slate-900"></div>`}
                    <div class="absolute inset-0 bg-slate-900/40 group-hover:bg-slate-900/20 transition-colors duration-500"></div>
                    <div class="absolute inset-0 bg-gradient-to-br ${proj.bgGradient} opacity-60 mix-blend-overlay"></div>
                </div>
            </div>`;

        return `
            <div class="bento-card group ${colClass} bg-slate-800/80 rounded-3xl border border-slate-700/60 overflow-hidden relative ${flexClass} min-h-[400px]">
                ${!isLarge ? imageBlock : ''}
                
                <div class="${textClass}">
                    <div>
                        <div class="flex flex-wrap gap-2 mb-6">
                            ${tagsHtml}
                        </div>
                        <h3 class="text-2xl font-bold text-white mb-3">${proj.title}</h3>
                        <p class="text-slate-400 mb-6 text-sm md:text-base">${proj.shortDesc}</p>
                    </div>
                    <a href="${projLink}" class="inline-flex items-center gap-2 text-white font-medium ${proj.hoverTextColor} transition-colors w-max text-sm">
                        Voir le projet <i data-lucide="arrow-right" class="w-4 h-4"></i>
                    </a>
                </div>

                ${isLarge ? imageBlock : ''}
            </div>
        `;
    }

    function renderProjectsGrid() {
        const container = document.getElementById('projects-grid-container');
        if (!container || typeof projectsData === 'undefined') return;

        // Sort by date DESC, slice first 3
        const projects = Object.values(projectsData)
            .sort((a, b) => new Date(b.date) - new Date(a.date))
            .slice(0, 3);
            
        const isRoot = container.getAttribute('data-is-root') === 'true';
        const linkPrefix = isRoot ? './projects/' : './';
        const imgPrefix = isRoot ? './' : '../';

        let html = '';
        projects.forEach((proj, index) => {
            const isLarge = index === 0;
            html += generateCardHTML(proj, isLarge, linkPrefix, imgPrefix);
        });

        container.innerHTML = html;
    }

    function renderAllProjectsGrid(activeFilter = 'tout') {
        const container = document.getElementById('all-projects-container');
        if (!container || typeof projectsData === 'undefined') return;

        let projects = Object.values(projectsData).sort((a, b) => new Date(b.date) - new Date(a.date));

        if (activeFilter !== 'tout') {
            projects = projects.filter(p => p.category === activeFilter);
        }

        const isRoot = container.getAttribute('data-is-root') === 'true';
        const linkPrefix = isRoot ? './projects/' : './';
        const imgPrefix = isRoot ? './' : '../';

        let html = '';
        projects.forEach((proj) => {
            // Force cards to be small in gallery
            html += generateCardHTML(proj, false, linkPrefix, imgPrefix);
        });

        container.innerHTML = html;
        
        if (typeof lucide !== 'undefined') {
            lucide.createIcons();
        }
    }

    // Filter Listeners
    const filterBtns = document.querySelectorAll('.filter-btn');
    if (filterBtns.length > 0) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                filterBtns.forEach(b => {
                    b.classList.remove('bg-sky-500', 'text-white');
                    b.classList.add('bg-slate-800', 'text-slate-300');
                });
                const target = e.currentTarget;
                target.classList.remove('bg-slate-800', 'text-slate-300');
                target.classList.add('bg-sky-500', 'text-white');

                const filter = target.getAttribute('data-filter');
                renderAllProjectsGrid(filter);
            });
        });
    }

    function renderProjectBanner() {
        const container = document.getElementById('project-banner-container');
        if (!container || typeof projectsData === 'undefined') return;

        const projectId = container.getAttribute('data-id');
        const proj = projectsData[projectId];
        if (!proj) return;

        document.title = `${proj.title} | Alexis Michelin`;

        let tagsHtml = proj.tags.map(tag => `<span class="px-3 py-1 bg-slate-800 border border-slate-700 rounded-full text-sm font-mono text-slate-300">${tag}</span>`).join('');
        const imgSrc = (proj.image && proj.image.startsWith('http')) ? proj.image : `../${proj.image || ''}`;

        container.innerHTML = `
            <div class="mb-6 flex gap-2">
                <a href="./index.html"
                    class="${proj.textColor} ${proj.hoverTextColor} flex items-center gap-2 text-sm font-medium transition-colors">
                    <i data-lucide="arrow-left" class="w-4 h-4"></i> Retour aux projets
                </a>
            </div>
            <h1 class="text-4xl md:text-6xl font-bold mb-6 text-white">${proj.title}</h1>
            <div class="flex flex-wrap gap-4 mb-12">
                ${tagsHtml}
            </div>
            <div
                class="w-full h-64 md:h-96 bg-slate-800 rounded-3xl border border-slate-700 overflow-hidden relative group">
                ${proj.image ? `<img src="${imgSrc}" alt="${proj.title}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700">` : ''}
                <div class="absolute inset-0 bg-slate-900/50 mix-blend-multiply"></div>
                <div class="absolute inset-0 bg-gradient-to-br ${proj.bgGradient} opacity-40 mix-blend-overlay"></div>
            </div>
        `;
    }

    // Call renders BEFORE initializing AOS & Lucide so DOM is ready
    renderProjectsGrid();
    renderAllProjectsGrid();
    renderProjectBanner();

    // 1. Initialize AOS (Animate On Scroll)
    if (typeof AOS !== 'undefined') {
        AOS.init({
            once: true,
            offset: 50,
            duration: 800,
            easing: 'ease-out-cubic',
        });
    }

    // 2. Initialize Lucide Icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // 3. Glassmorphism effect on Navbar scroll
    const header = document.getElementById('main-header');
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 20) {
                header.classList.add('glass-nav');
                header.classList.remove('bg-transparent', 'py-4');
                header.classList.add('py-3');
            } else {
                header.classList.remove('glass-nav', 'py-3');
                header.classList.add('bg-transparent', 'py-4');
            }
        });
    }
});
