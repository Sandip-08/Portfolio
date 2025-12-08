// API Key for Gemini Integration
const apiKey = ""; // <--- API Key injected by environment

// Data Objects
const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
    { name: 'Resume', href: '#resume' },
];

const skills = [
    { name: 'ArcGIS / QGIS', icon: 'map' },
    { name: 'GEE', icon: 'code' },
    { name: 'HTML & CSS', icon: 'file-code' },
    { name: 'Web Mapping', icon: 'globe' },
];

const projects = [
    {
        id: 'land-resource',
        title: 'Land Resource Monitoring & Academic Works',
        description: 'Comprehensive collection of GIS projects including Land Use analysis, Groundwater potential, and various academic studies.',
        details: ['Supervised Classification (MLC)', 'Change Detection Analysis', 'Multi-Criteria Decision Analysis'],
        fullDetails: 'This portfolio section highlights a broad range of academic and practical GIS projects. While the primary focus demonstrates land cover change analysis using Landsat and Sentinel imagery, it also encompasses extensive work in hydrological modeling, urban planning indices, and environmental hazard assessment.',
        methodology: 'The workflow began with the acquisition of multi-temporal satellite imagery (Landsat/Sentinel). Pre-processing steps included atmospheric and radiometric corrections to ensure data consistency. I then employed a Maximum Likelihood Classifier (MLC) algorithm for supervised classification to delineate land use categories. Finally, a rigorous accuracy assessment was conducted using ground truth data and confusion matrices to validate the reliability of the thematic maps.',
        specialAnalysis: {
            title: 'Ground Water Potential Zone Analysis',
            image: 'GROUNDWATER.jpg', 
            text: 'A detailed interpretation of the Ground Water Potentiality map for Bankura district reveals distinct hydro-geological zones. The analysis indicates that High Potential zones (Dark Blue) are concentrated in the central and northern regions, suggesting favorable aquifer conditions. Moderate zones serve as transitional buffers, while Low Potential zones (Light Blue) are predominantly observed in the southern periphery, likely attributed to hard rock terrain and steep slopes reducing infiltration rates.'
        },
        academicProjects: [
            "Tourist spot and road network analysis on Web GIS", "Urban-related indices calculation", "Forest cover density analysis",
            "Flood Potential zone mapping", "Landslide Potential zone assessment", "Potential sites for groundwater recharge",
            "Thermal expansion analysis", "Accommodation Preferences for Tourism", "Run off potential zone modeling",
            "Sub/micro watersheds based on soil loss potentiality", "Soil loss potential zone analysis", "Water Quality Distribution mapping", "Potential sites for dam construction"
        ],
        tags: ['ArcGIS', 'Remote Sensing', 'ERDAS'],
        image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=800',
        color: 'bg-green-600'
    },
    {
        id: 'env-monitoring',
        title: 'Environmental Monitoring',
        description: 'Spatiotemporal analysis of vegetation health (NDVI) and water quality indices using time-series satellite data.',
        details: ['NDVI & NDWI Calculation', 'Time-Series Trend Analysis', 'Ecological Health Reporting'],
        tags: ['GEE', 'Sentinel-2', 'Spatial Analysis'],
        image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800',
        color: 'bg-emerald-500'
    },
    {
        id: 'urban-planning',
        title: 'Urban Planning & Suitability',
        description: 'Site suitability modeling for urban facility location using AHP and Multi-Criteria Decision Making (MCDM) techniques.',
        details: ['AHP Model Implementation', 'Multi-Criteria Analysis (MCDM)', 'Facility Location Optimization'],
        tags: ['QGIS', 'MCDM', 'Urban Planning'],
        image: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?auto=format&fit=crop&q=80&w=800',
        color: 'bg-amber-500'
    },
    {
        id: 'gee-analysis',
        title: 'Google Earth Engine Analysis',
        description: 'Developed automated scripts for flood inundation mapping using Sentinel-1 SAR data for rapid disaster response.',
        details: ['Sentinel-1 SAR Processing', 'Flood Inundation Algorithms', 'Automated Risk Mapping'],
        tags: ['GEE', 'JavaScript', 'Radar'],
        image: 'https://images.unsplash.com/photo-1527685609591-44b0aef2400b?auto=format&fit=crop&q=80&w=800',
        color: 'bg-blue-600'
    },
    {
        id: 'web-gis',
        title: 'Web GIS Portal',
        description: 'Interactive web mapping application built with Leaflet and GeoServer to visualize real-time geospatial data.',
        details: ['GeoServer Configuration', 'Interactive Leaflet Interface', 'Real-time Data Visualization'],
        tags: ['HTML/CSS', 'JavaScript'],
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800',
        color: 'bg-indigo-500'
    },
    {
        id: 'gis-python',
        title: 'GIS Programming & Automation',
        description: 'Custom Python automation tools created with ArcPy and GeoPandas to streamline batch processing of heavy raster datasets.',
        details: ['ArcPy Scripting Automation', 'Batch Geoprocessing Tools', 'Vector/Raster Data Management'],
        tags: ['Python', 'ArcPy', 'Automation'],
        image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800',
        color: 'bg-slate-600'
    }
];

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    renderNav();
    renderSkills();
    renderProjects();
    createParticles();
    lucide.createIcons();
    
    // Preloader
    setTimeout(() => {
        const preloader = document.getElementById('preloader');
        preloader.classList.add('animate-fade-out');
        setTimeout(() => {
            preloader.style.display = 'none';
            initObserver(); // Start observing after load
        }, 2000);
    }, 100);

    // Add CSS class for pills dynamically (since they are hardcoded in HTML for resume section)
    document.querySelectorAll('.skill-pill').forEach(el => {
        el.className = "px-3 py-1 bg-slate-800 text-slate-300 text-sm rounded-full border border-transparent hover:border-emerald-500/30 hover:bg-emerald-500/10 hover:text-emerald-300 transition-all duration-300 cursor-default hover:shadow-[0_0_10px_rgba(16,185,129,0.2)]";
    });
});

// --- Gemini Integration Logic ---

// Generic Function to Call Gemini API
async function callGemini(promptText) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`;
    const payload = {
        contents: [{
            parts: [{ text: promptText }]
        }]
    };

    try {
        const response = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
        
        if (!response.ok) throw new Error('Gemini API Error');
        
        const data = await response.json();
        return data.candidates[0].content.parts[0].text;
    } catch (error) {
        console.error('Gemini Error:', error);
        return null;
    }
}

// 2. Project Analysis Feature
async function analyzeProjectWithGemini(projectTitle, projectDesc) {
    const container = document.getElementById('project-analysis-container');
    const btn = document.getElementById('project-analysis-btn');
    
    // UI Loading
    btn.innerHTML = `<i data-lucide="loader-2" class="animate-spin w-4 h-4"></i> Analyzing...`;
    btn.disabled = true;
    lucide.createIcons();

    const prompt = `Act as a Senior GIS Analyst. Provide a brief, impressive "Technical Impact Assessment" for a portfolio project titled "${projectTitle}". \n\nProject Description: ${projectDesc}\n\nFormat the output in HTML with <b>bold</b> for key terms. Focus on why this technology matters and its real-world application. Keep it under 80 words.`;

    const analysis = await callGemini(prompt);

    if (analysis) {
        container.innerHTML = `
            <div class="mt-4 p-4 bg-emerald-900/20 border border-emerald-500/30 rounded-lg animate-fade-in-up">
                <h4 class="text-emerald-400 text-sm font-bold mb-2 flex items-center gap-2">
                    <i data-lucide="sparkles" class="w-4 h-4"></i> Gemini Impact Assessment
                </h4>
                <div class="text-slate-300 text-sm prose leading-relaxed">
                    ${analysis}
                </div>
            </div>
        `;
        btn.style.display = 'none'; // Hide button after success
    } else {
        btn.innerHTML = `Try Again`;
        btn.disabled = false;
    }
    lucide.createIcons();
}

// --- Rendering ---
function renderNav() {
    const desktopContainer = document.getElementById('desktop-menu');
    const mobileContainer = document.getElementById('mobile-menu-links');
    
    navLinks.forEach((link, idx) => {
        // Desktop
        const dLink = document.createElement('a');
        dLink.href = link.href;
        dLink.className = "nav-link relative px-3 py-2 text-sm font-medium transition-all duration-300 hover:text-white group hover:-translate-y-0.5 text-slate-300";
        dLink.style.transitionDelay = `${idx * 50}ms`;
        dLink.innerHTML = `${link.name}<span class="absolute bottom-0 left-0 w-full h-0.5 bg-emerald-400 transform origin-left transition-transform duration-300 scale-x-0 group-hover:scale-x-100"></span>`;
        desktopContainer.appendChild(dLink);

        // Mobile
        const mLink = document.createElement('a');
        mLink.href = link.href;
        mLink.className = "block px-3 py-2 rounded-md text-base font-medium text-slate-300 hover:text-white hover:bg-slate-800 hover:pl-6 transition-all duration-300";
        mLink.textContent = link.name;
        mLink.onclick = toggleMobileMenu;
        mobileContainer.appendChild(mLink);
    });
}

function renderSkills() {
    const container = document.getElementById('skills-grid');
    skills.forEach((skill, idx) => {
        const div = document.createElement('div');
        div.className = "flex items-center gap-3 text-slate-300 group cursor-default hover:-translate-x-1 transition-transform duration-300 animate-float";
        div.style.animationDelay = `${idx * 0.5}s`;
        div.innerHTML = `
            <span class="text-emerald-500 transform transition-transform duration-500 group-hover:rotate-[360deg] group-hover:scale-110"><i data-lucide="${skill.icon}" class="w-5 h-5"></i></span>
            <span class="group-hover:text-emerald-300 transition-colors">${skill.name}</span>
        `;
        container.appendChild(div);
    });
}

function renderProjects() {
    const container = document.getElementById('projects-grid');
    projects.forEach((project, index) => {
        const div = document.createElement('div');
        div.className = "spotlight-card reveal group relative bg-slate-900 rounded-xl overflow-hidden border border-slate-800 hover:border-emerald-500/50 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_10px_40px_-10px_rgba(16,185,129,0.2)] flex flex-col cursor-pointer transform perspective-1000 hover:rotate-x-2";
        div.style.transitionDelay = `${index * 100}ms`;
        div.onclick = () => openProjectView(project);
        
        div.innerHTML = `
            <div class="h-48 w-full overflow-hidden relative flex-shrink-0">
                <div class="absolute inset-0 ${project.color} opacity-20 z-10 group-hover:opacity-0 transition-opacity duration-300 mix-blend-overlay"></div>
                <img src="${project.image}" alt="${project.title}" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 group-hover:brightness-110" loading="lazy" />
                <div class="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/40 z-20 backdrop-blur-[2px]">
                    <span class="px-4 py-2 bg-emerald-600/90 text-white rounded-full text-sm font-medium shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">Click to View</span>
                </div>
            </div>
            <div class="p-6 relative z-10 bg-slate-900 border-t border-slate-800 flex flex-col flex-grow group-hover:bg-slate-800/50 transition-colors">
                <div class="flex justify-between items-start mb-4">
                    <div class="text-emerald-400 text-sm font-mono px-2 py-1 bg-emerald-500/10 rounded group-hover:bg-emerald-500/20 transition-colors">Featured Map</div>
                    <div class="text-slate-400 hover:text-emerald-400 transition-colors transform group-hover:scale-110 group-hover:rotate-12 duration-300">
                        <i data-lucide="external-link" class="w-5 h-5"></i>
                    </div>
                </div>
                <h3 class="text-xl font-bold text-slate-100 mb-3 group-hover:text-emerald-400 transition-colors duration-300">${project.title}</h3>
                <p class="text-slate-400 mb-4 text-sm leading-relaxed">${project.description}</p>
                <ul class="mb-6 space-y-2">
                    ${project.details.map(d => `<li class="text-xs text-slate-500 flex items-center gap-2"><span class="w-1.5 h-1.5 rounded-full bg-emerald-500/50 group-hover:bg-emerald-400 group-hover:scale-150 transition-all duration-300"></span>${d}</li>`).join('')}
                </ul>
                <div class="flex flex-wrap gap-2 mt-auto">
                    ${project.tags.map(tag => `<span class="px-3 py-1 text-xs font-medium text-emerald-300 bg-emerald-500/10 rounded-full border border-transparent group-hover:border-emerald-500/20 transition-all duration-300">${tag}</span>`).join('')}
                </div>
            </div>
        `;
        container.appendChild(div);
    });
}

function createParticles() {
    const container = document.getElementById('particles');
    for(let i=0; i<20; i++) {
        const p = document.createElement('div');
        p.className = "absolute bg-white rounded-full opacity-20 animate-pulse";
        p.style.top = Math.random() * 100 + '%';
        p.style.left = Math.random() * 100 + '%';
        const size = Math.random() * 3 + 1;
        p.style.width = size + 'px';
        p.style.height = size + 'px';
        p.style.animationDuration = (Math.random() * 3 + 2) + 's';
        p.style.animationDelay = (Math.random() * 2) + 's';
        container.appendChild(p);
    }
}

// --- Logic & Events ---

// Scroll Logic
window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const navbar = document.getElementById('navbar');
    
    // Navbar Style
    if (scrollY > 50) {
        navbar.classList.add('bg-slate-950/80', 'backdrop-blur-md', 'shadow-[0_4px_30px_rgba(0,0,0,0.1)]', 'border-b', 'border-white/10', 'py-0');
        navbar.classList.remove('py-4', 'bg-transparent');
    } else {
        navbar.classList.remove('bg-slate-950/80', 'backdrop-blur-md', 'shadow-[0_4px_30px_rgba(0,0,0,0.1)]', 'border-b', 'border-white/10', 'py-0');
        navbar.classList.add('py-4', 'bg-transparent');
    }

    // Scroll Progress
    const totalScroll = document.documentElement.scrollTop;
    const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrollPercent = totalScroll / windowHeight;
    document.getElementById('scroll-progress').style.width = (scrollPercent * 100) + '%';

    // Active Section
    const sections = ['home', 'about', 'projects', 'contact', 'resume'];
    let current = '';
    sections.forEach(section => {
        const el = document.getElementById(section);
        if (el) {
            const rect = el.getBoundingClientRect();
            if (rect.top >= 0 && rect.top <= 300) {
                current = section;
            }
        }
    });

    if (current) {
        document.querySelectorAll('.nav-link').forEach(link => {
            const span = link.querySelector('span');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.remove('text-slate-300');
                link.classList.add('text-emerald-400');
                span.classList.remove('scale-x-0');
                span.classList.add('scale-x-100');
            } else {
                link.classList.add('text-slate-300');
                link.classList.remove('text-emerald-400');
                span.classList.add('scale-x-0');
                span.classList.remove('scale-x-100');
            }
        });
    }
});

// Intersection Observer for Reveal
function initObserver() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) entry.target.classList.add('active');
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
}

// --- AI Agent Logic ---
const agent = document.getElementById('ai-agent');
const messageContainer = document.getElementById('ai-message');
const messageText = document.getElementById('ai-text');

let lastScroll = 0;
let aiTimeout;
let messageTimeout;
const aiMessages = [
    "Analyzing elevation models...",
    "Fetching satellite imagery...",
    "Rendering vector layers...",
    "Optimizing spatial index...",
    "Calibrating coordinates...",
    "Detecting user movement...",
    "Buffering geometry...",
    "System status: NOMINAL"
];

window.addEventListener('scroll', () => {
    const currentScroll = window.scrollY;
    
    // 1. Orbital Physics (Speed up orbit/compression on scroll)
    agent.classList.remove('ai-float'); // Pause hover
    
    // Add a dynamic class or style for scroll reaction
    if (currentScroll > lastScroll) {
        // Scrolling Down -> Compress slightly
        agent.style.transform = 'translateY(0) scale(0.95)';
    } else {
        // Scrolling Up -> Expand slightly
        agent.style.transform = 'translateY(0) scale(1.05)';
    }
    
    // 2. Random System Logs
    if (Math.random() > 0.99 && messageContainer.style.opacity !== '1') {
        const text = aiMessages[Math.floor(Math.random() * aiMessages.length)];
        messageText.innerText = text;
        
        messageContainer.style.opacity = '1';
        messageContainer.style.transform = 'translateY(0)';
        
        clearTimeout(messageTimeout);
        messageTimeout = setTimeout(() => {
            messageContainer.style.opacity = '0';
            messageContainer.style.transform = 'translateY(10px)';
        }, 2500);
    }

    lastScroll = currentScroll;
    
    // 3. Return to Idle Float
    clearTimeout(aiTimeout);
    aiTimeout = setTimeout(() => {
        agent.style.transform = ''; // Clear inline transform
        agent.classList.add('ai-float'); // Re-enable CSS hover animation
    }, 150);
});

// Spotlight Effect
document.getElementById('projects').addEventListener('mousemove', (e) => {
    const rect = document.getElementById('projects').getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    document.querySelectorAll('.spotlight-card').forEach(card => {
        const cardRect = card.getBoundingClientRect();
        card.style.setProperty('--mouse-x', `${e.clientX - cardRect.left}px`);
        card.style.setProperty('--mouse-y', `${e.clientY - cardRect.top}px`);
    });
});

// Mobile Menu
function toggleMobileMenu() {
    const menu = document.getElementById('mobile-menu');
    const icon = document.getElementById('menu-icon');
    if (menu.classList.contains('hidden')) {
        menu.classList.remove('hidden');
        icon.setAttribute('data-lucide', 'x');
    } else {
        menu.classList.add('hidden');
        icon.setAttribute('data-lucide', 'menu');
    }
    lucide.createIcons();
}

// Project View Toggle
function openProjectView(project) {
    const main = document.getElementById('main-content');
    const view = document.getElementById('project-view');
    const container = document.getElementById('project-content-container');
    
    // Populate Data
    let html = `
        <div class="space-y-8">
            <div class="w-full h-48 sm:h-64 md:h-96 rounded-2xl overflow-hidden relative shadow-2xl group border border-slate-800 hover:border-emerald-500/50 transition-colors duration-500">
               <div class="absolute inset-0 ${project.color} opacity-20 mix-blend-overlay"></div>
               <img src="${project.image}" alt="${project.title}" class="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
               <div class="absolute bottom-0 left-0 w-full bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent p-6 md:p-8 pt-24">
                  <h1 class="text-2xl md:text-5xl font-bold text-white mb-2 animate-fade-in-up delay-100">${project.title}</h1>
                  <div class="flex flex-wrap gap-2 animate-fade-in-up delay-200">
                     ${project.tags.map(tag => `<span class="px-3 py-1 bg-emerald-500/20 text-emerald-300 rounded-full text-sm backdrop-blur-sm border border-emerald-500/30">${tag}</span>`).join('')}
                  </div>
               </div>
            </div>
            <div class="bg-slate-900/50 p-6 md:p-8 rounded-2xl border border-slate-800 animate-fade-in-up delay-300">
                <div class="flex justify-between items-start">
                     <h2 class="text-xl md:text-2xl font-bold text-slate-100 mb-4 flex items-center gap-2">
                        <i data-lucide="layers" class="text-emerald-500"></i> Project Overview
                     </h2>
                     <button onclick="analyzeProjectWithGemini('${project.title.replace(/'/g, "\\'")}', '${project.description.replace(/'/g, "\\'")}')" id="project-analysis-btn" class="bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 text-xs px-3 py-1.5 rounded-full border border-emerald-500/20 transition-all flex items-center gap-1.5">
                        <i data-lucide="sparkles" class="w-3.5 h-3.5"></i> Ask Gemini Analysis ✨
                     </button>
                </div>
                
                <p class="text-slate-300 text-lg leading-relaxed mb-6">
                    ${project.fullDetails || project.description}
                </p>
                
                <div id="project-analysis-container"></div>
    `;

    if (project.methodology) {
        html += `
            <div class="mb-8 mt-6">
                <h3 class="text-xl md:text-2xl font-bold text-slate-100 mb-3 flex items-center gap-2">
                   <i data-lucide="settings" class="text-emerald-500 w-5 h-5"></i> Methodology
                </h3>
                <p class="text-slate-400 leading-relaxed border-l-2 border-emerald-500/50 pl-4">
                   ${project.methodology}
                </p>
            </div>
        `;
    }

    if (project.specialAnalysis) {
        html += `
            <div class="mt-8 mb-8 bg-slate-800/30 p-6 rounded-xl border border-slate-700 hover:border-emerald-500/30 transition-colors duration-300">
                <h3 class="text-lg md:text-xl font-bold text-emerald-400 mb-4 flex items-center gap-2">
                   <i data-lucide="map" class="w-5 h-5"></i> ${project.specialAnalysis.title}
                </h3>
                <div class="flex flex-col md:flex-row gap-6 items-start">
                   <div class="w-full md:w-1/2 rounded-lg overflow-hidden border border-slate-600 shadow-lg group">
                      <img src="${project.specialAnalysis.image}" alt="Analysis Map" class="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105" onerror="this.src='https://via.placeholder.com/600x800?text=Ground+Water+Map+Image'" />
                   </div>
                   <div class="w-full md:w-1/2">
                      <p class="text-slate-300 leading-relaxed text-sm md:text-base border-l-2 border-emerald-500 pl-4">
                          ${project.specialAnalysis.text}
                      </p>
                   </div>
                </div>
            </div>
        `;
    }

    if (project.academicProjects) {
        html += `
            <div class="mt-8 mb-8">
                <h3 class="text-xl md:text-2xl font-bold text-slate-100 mb-4 flex items-center gap-2">
                   <i data-lucide="list" class="text-emerald-500 w-5 h-5"></i> Other Academic Projects
                </h3>
                <div class="grid md:grid-cols-2 gap-3">
                   ${project.academicProjects.map(proj => `
                       <div class="flex items-start gap-3 p-3 bg-slate-800/30 rounded-lg hover:bg-slate-800/50 transition-colors group cursor-default">
                          <div class="mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald-500 flex-shrink-0 group-hover:scale-150 transition-transform"></div>
                          <span class="text-slate-300 text-sm group-hover:text-white transition-colors">${proj}</span>
                       </div>
                   `).join('')}
                </div>
            </div>
        `;
    }

    html += `
                <div class="grid md:grid-cols-3 gap-4 mt-6">
                    ${project.details.map(d => `
                        <div class="bg-slate-800/50 p-4 rounded-lg border border-slate-700/50 flex items-center gap-3 hover:border-emerald-500/50 transition-colors">
                           <div class="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                           <span class="text-slate-300 text-sm">${d}</span>
                        </div>
                    `).join('')}
                </div>
            </div>
        </div>
    `;

    container.innerHTML = html;
    lucide.createIcons();
    
    // Switch Views
    main.classList.remove('show-section');
    main.classList.add('hidden-section');
    view.classList.remove('hidden-section');
    view.classList.add('show-section');
    
    // Scroll to top
    window.scrollTo(0,0);
}

function closeProjectView() {
    const main = document.getElementById('main-content');
    const view = document.getElementById('project-view');
    
    view.classList.remove('show-section');
    view.classList.add('hidden-section');
    main.classList.remove('hidden-section');
    main.classList.add('show-section');
}

// Contact Form
function handleFormSubmit(e) {
    e.preventDefault();
    const form = e.target;
    const btn = form.querySelector('button[type="submit"]');
    const originalContent = btn.innerHTML;
    const originalClasses = btn.className;

    // 1. Sending State (Spinner)
    btn.disabled = true;
    btn.innerHTML = `<i data-lucide="loader-2" class="animate-spin w-5 h-5"></i> Sending...`;
    btn.classList.remove('hover:scale-[1.02]', 'active:scale-95', 'hover:shadow-[0_0_20px_rgba(16,185,129,0.4)]'); // Remove interactive effects
    btn.classList.add('opacity-80', 'cursor-not-allowed');
    lucide.createIcons();

    const formData = new FormData(e.target);
    const name = formData.get('name');
    const email = formData.get('email');
    const message = formData.get('message');
    
    const subject = `Portfolio Contact from ${name}`;
    const body = `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;
    
    // 2. Simulate processing delay
    setTimeout(() => {
        // 3. Success State
        btn.innerHTML = `<i data-lucide="check-circle" class="w-5 h-5 animate-bounce"></i> Message Prepared!`;
        btn.classList.remove('bg-emerald-600', 'hover:bg-emerald-500');
        btn.classList.add('bg-green-500', 'text-white', 'shadow-[0_0_20px_rgba(34,197,94,0.6)]');
        lucide.createIcons();

        // 4. Open Mail Client
        setTimeout(() => {
            window.location.href = `mailto:sandipdasgupta80@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
            
            // 5. Reset Button
            setTimeout(() => {
                form.reset();
                btn.disabled = false;
                btn.innerHTML = originalContent;
                btn.className = originalClasses;
                lucide.createIcons();
            }, 3000);
        }, 1000);
    }, 1500);
}