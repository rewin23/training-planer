let planData = null;
let activeDay = new Date().getDay();

async function initApp() {
    const opciones = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    document.getElementById('current-date').innerText = new Date().toLocaleDateString('es-CL', opciones);
    
    try {
        const response = await fetch('data/plan.json');
        if (!response.ok) throw new Error('Error al cargar datos.');
        planData = await response.json();
        setDay(activeDay);
    } catch (error) {
        console.error("UI Error:", error);
        document.getElementById('day-title').innerText = "Error al inicializar";
    }
}

function setDay(dayNum) {
    if (!planData) return;
    activeDay = dayNum;
    
    for (let i = 0; i <= 6; i++) {
        const btn = document.getElementById(`btn-${i}`);
        if (btn) btn.className = "snap-center flex-1 min-w-[65px] py-2 text-center rounded-lg text-sm font-semibold border transition-all bg-slate-950 border-slate-800 text-slate-400";
    }
    
    const activeBtn = document.getElementById(`btn-${dayNum}`);
    if (activeBtn) activeBtn.className = "snap-center flex-1 min-w-[65px] py-2 text-center rounded-lg text-sm font-semibold border transition-all bg-emerald-500 border-emerald-400 text-slate-950 shadow-lg shadow-emerald-500/20";

    const data = planData[dayNum];
    document.getElementById('day-title').innerHTML = `<i data-lucide="calendar"></i> ${data.name}`;
    document.getElementById('day-focus').innerText = `🎯 Foco: ${data.focus}`;

    renderBlock('content-am', data.am);
    renderBlock('content-pm', data.pm);
    lucide.createIcons();
}

function renderBlock(targetId, items) {
    const container = document.getElementById(targetId);
    container.innerHTML = '';
    
    items.forEach((item, index) => {
        const itemEl = document.createElement('div');
        itemEl.className = "flex items-start gap-3 p-3 rounded-lg bg-slate-900 border border-slate-800/60 hover:border-slate-700 transition-colors";
        itemEl.innerHTML = `
            <input type="checkbox" id="${targetId}-${index}" class="mt-1 w-4 h-4 rounded text-emerald-500 bg-slate-950 border-slate-800 focus:ring-emerald-500 focus:ring-offset-slate-900">
            <label for="${targetId}-${index}" class="flex-1 cursor-pointer">
                <div class="flex justify-between items-baseline gap-2">
                    <span class="font-medium text-slate-200 text-sm">${item.name}</span>
                    <span class="text-xs font-mono font-bold text-emerald-400 bg-emerald-950/30 px-1.5 py-0.5 rounded border border-emerald-500/10 shrink-0">${item.meta}</span>
                </div>
                <p class="text-xs text-slate-400 mt-1">${item.note}</p>
            </label>
        `;
        container.appendChild(itemEl);
    });
}

function setSemaforo(estado) {
    document.getElementById('semaforo-status').innerText = `Reporte de hoy: ${estado}`;
    localStorage.setItem(`status_aductor_${new Date().toISOString().slice(0,10)}`, estado);
}

window.onload = initApp;
