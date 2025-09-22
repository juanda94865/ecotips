document.addEventListener("DOMContentLoaded", () => {
  const tips = [
    {text: 'Cierra el grifo mientras te cepillas los dientes: puedes ahorrar hasta 8 litros por minuto.', source: 'Agua'},
    {text: 'Usa bolsas reutilizables para tus compras y evita las bolsas plásticas de un solo uso.', source: 'Plástico'},
    {text: 'Si puedes, recicla los residuos orgánicos: compónalos en un pequeño contenedor.', source: 'Compost'},
    {text: 'Apaga las luces en habitaciones vacías y cambia a bombillas LED.', source: 'Energía'},
    {text: 'Dale una segunda vida a objetos: repara antes de reemplazar.', source: 'Reparar'},
    {text: 'Consume menos carne una vez por semana: prueba un "lunes sin carne".', source: 'Alimentación'},
    {text: 'Compra productos locales y de temporada para reducir la huella de transporte.', source: 'Compras'},
    {text: 'Lava la ropa con agua fría para reducir el consumo energético.', source: 'Lavado'},
    {text: 'Utiliza el transporte público, bicicleta o camina para trayectos cortos.', source: 'Movilidad'},
    {text: 'Evita productos con exceso de embalaje: elige envases reutilizables.', source: 'Embalaje'}
  ];

  const splash = document.getElementById('splash');
  const app = document.getElementById('app');
  const tipText = document.getElementById('tipText');
  const tipTitle = document.getElementById('tipTitle');
  const tipSource = document.getElementById('tipSource');
  const streakEl = document.getElementById('streak');
  const nextBtn = document.getElementById('nextBtn');
  const doneBtn = document.getElementById('doneBtn');
  const shareBtn = document.getElementById('shareBtn');

  const KEY_STREAK = 'ecotips_streak';
  const KEY_LAST_DONE = 'ecotips_last_done';
  const KEY_LAST_INDEX = 'ecotips_last_index';

  function showSplashThenApp(){
    setTimeout(()=>{
      splash.classList.add('hidden');
      app.classList.remove('hidden');
    }, 900);
  }

  function pickTipByDay(){
    const today = new Date();
    const dayNumber = Math.floor(today.getTime() / (1000*60*60*24));
    return dayNumber % tips.length;
  }

  function renderTip(index){
    const tip = tips[index];
    tipText.textContent = tip.text;
    tipTitle.textContent = 'Consejo #' + (index+1);
    tipSource.textContent = tip.source ? 'Categoría: '+tip.source : '';
    localStorage.setItem(KEY_LAST_INDEX, index);
  }

  function updateStreakDisplay(){
    const s = parseInt(localStorage.getItem(KEY_STREAK) || '0', 10);
    streakEl.textContent = s;
  }

  function markDone(){
    const lastDone = localStorage.getItem(KEY_LAST_DONE);
    const todayKey = new Date().toDateString();
    if(lastDone === todayKey){
      alert('¡Ya marcaste el consejo de hoy como hecho!');
      return;
    }
    const prevDate = lastDone ? new Date(lastDone) : null;
    const today = new Date();

    let streak = parseInt(localStorage.getItem(KEY_STREAK) || '0', 10);
    if(prevDate){
      const diffDays = Math.floor((today - prevDate)/(1000*60*60*24));
      if(diffDays === 1){
        streak += 1;
      } else if(diffDays > 1){
        streak = 1;
      }
    } else {
      streak = 1;
    }

    localStorage.setItem(KEY_STREAK, String(streak));
    localStorage.setItem(KEY_LAST_DONE, todayKey);
    updateStreakDisplay();
    alert('¡Bien hecho! Se actualizó tu racha. 🌿');
  }

  function nextRandom(){
    const lastIndex = parseInt(localStorage.getItem(KEY_LAST_INDEX) || '-1', 10);
    let idx = Math.floor(Math.random()*tips.length);
    if(tips.length>1 && idx === lastIndex){
      idx = (idx+1) % tips.length;
    }
    renderTip(idx);
  }

  function copyTip(){
    const txt = tipText.textContent + ' — Consejos EcoTips';
    if(navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(txt).then(()=>{
        alert('Consejo copiado al portapapeles');
      }).catch(()=>{
        fallbackCopy(txt);
      });
    } else {
      fallbackCopy(txt);
    }
  }

  function fallbackCopy(text){
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    try{
      document.execCommand('copy');
      alert('Consejo copiado');
    }catch(e){
      alert('No fue posible copiar');
    }
    ta.remove();
  }

  // Eventos
  nextBtn.addEventListener('click', nextRandom);
  doneBtn.addEventListener('click', markDone);
  shareBtn.addEventListener('click', copyTip);

  // Init
  showSplashThenApp();
  renderTip(pickTipByDay());
  updateStreakDisplay();
});
