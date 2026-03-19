class CustomHeader extends HTMLElement {
    connectedCallback() {
        // Determine the relative path to root based on the current page's depth
        const depth = this.getAttribute('depth') || '.';
        
        this.innerHTML = `
            <header id="main-header" class="fixed w-full z-50 transition-all duration-300 py-4 bg-transparent top-0 left-0">
                <div class="container mx-auto px-6 md:px-12 flex justify-between items-center">
                    <a href="${depth}/index.html" class="text-xl font-bold tracking-tighter text-white flex items-center gap-2">
                        <i data-lucide="terminal" class="w-6 h-6 text-sky-400"></i>
                        <span>Alex<span class="text-sky-400">.</span>Dev</span>
                    </a>
                    <nav class="hidden md:flex items-center gap-8">
                        <a href="${depth}/index.html#experience" class="text-sm font-medium text-slate-300 hover:text-white transition-colors">Expérience</a>
                        <a href="${depth}/projects/index.html" class="text-sm font-medium text-slate-300 hover:text-white transition-colors">Projets</a>
                        <a href="${depth}/assets/cv.pdf" target="_blank" class="px-5 py-2 text-sm font-medium text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-full transition-all flex items-center gap-2">
                            <span>Mon CV</span>
                            <i data-lucide="download" class="w-4 h-4"></i>
                        </a>
                    </nav>
                    <button class="md:hidden text-slate-300 hover:text-white relative z-50">
                        <i data-lucide="menu" class="w-6 h-6"></i>
                    </button>
                </div>
            </header>
        `;
    }
}
customElements.define('custom-header', CustomHeader);

class CustomFooter extends HTMLElement {
    connectedCallback() {
        const depth = this.getAttribute('depth') || '.';

        this.innerHTML = `
            <footer class="bg-slate-900 border-t border-slate-800 py-12 mt-20">
                <div class="container mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-6">
                    <div class="flex items-center gap-2">
                        <i data-lucide="terminal" class="w-5 h-5 text-sky-400"></i>
                        <span class="text-slate-300 font-medium">Alex.Dev &copy; ${new Date().getFullYear()}</span>
                    </div>
                    <div class="flex items-center gap-6">
                        <a href="#" class="text-slate-400 hover:text-sky-400 transition-colors">
                            <i data-lucide="github" class="w-5 h-5"></i>
                        </a>
                        <a href="#" class="text-slate-400 hover:text-sky-400 transition-colors">
                            <i data-lucide="linkedin" class="w-5 h-5"></i>
                        </a>
                        <a href="#" class="text-slate-400 hover:text-sky-400 transition-colors">
                            <i data-lucide="twitter" class="w-5 h-5"></i>
                        </a>
                    </div>
                </div>
            </footer>
        `;
    }
}
customElements.define('custom-footer', CustomFooter);
