// 1. Convex Scanlines inside Amber Visor
    const linesGroup = document.getElementById('convex-lines');
    const center = 120;
    let paths = '';
    for (let y = 14; y <= 226; y += 7) {
      const norm = (y - center) / 110;
      const cy = y + norm * 22;
      paths += `<path d="M 0 ${y} Q ${center} ${cy} 240 ${y}" />`;
    }
    linesGroup.innerHTML = paths;
    const mobLinesGroup = document.getElementById('mob-convex-lines');
    if (mobLinesGroup) mobLinesGroup.innerHTML = paths;

    function getBlockPages(blockName, mobile) {
      if (mobile && blockName === 'contact') return MOB_CONTACT_PAGES;
      return BLOCK_PAGES[blockName];
    }

    const ALL_BLOCKS = ['about', 'capability', 'projects', 'contact'];
    let currentBlock = 'about';
    let pageIdx = 0;
    let activeFolder = null;

    const smallScreenEl = document.getElementById('crt-screen-small');
    const mobileScreenEl = document.getElementById('crt-screen-mobile');
    const machineStageEl = document.getElementById('machine-stage');
    const expandedUnitEl = document.getElementById('expanded-unit');
    const expandedScreenEl = document.getElementById('crt-screen-expanded');
    const isMobileView = () => window.innerWidth < 768;

    function updateTabStates() {
      ALL_BLOCKS.forEach(b => {
        ['tab-' + b, 'mob-tab-' + b].forEach(id => {
          const el = document.getElementById(id);
          if (!el) return;
          el.classList.remove('is-active-tab', 'is-dimmed-tab');
          if (b === currentBlock) {
            el.classList.add('is-active-tab');
          } else {
            el.classList.add('is-dimmed-tab');
          }
        });
      });
    }

    let folderBlinkTimer = null;
    function triggerFolderHintBlink() {
      const btn = document.getElementById('back-folder-btn');
      if (!btn) return;
      if (folderBlinkTimer) clearTimeout(folderBlinkTimer);
      btn.classList.remove('folder-hint-blink');
      void btn.offsetWidth;
      btn.classList.add('folder-hint-blink');
      folderBlinkTimer = setTimeout(() => {
        btn.classList.remove('folder-hint-blink');
      }, 950);
    }

    function triggerFolderTitleFlash() {
      const el = document.getElementById('folder-title-text');
      if (!el) return;
      el.classList.remove('title-flash-once');
      void el.offsetWidth;
      el.classList.add('title-flash-once');
    }

    function updateMobileFolderLoop() {
      const btn = document.getElementById('back-folder-btn');
      if (!btn) return;
      if (!isMobileView() || currentBlock !== 'projects' || !activeFolder || !mobileScreenEl) {
        btn.classList.remove('folder-hint-loop');
        return;
      }
      const atBottom = mobileScreenEl.scrollTop + mobileScreenEl.clientHeight >= mobileScreenEl.scrollHeight - 8;
      if (atBottom) {
        btn.classList.add('folder-hint-loop');
      } else {
        btn.classList.remove('folder-hint-loop');
      }
    }

    if (mobileScreenEl) {
      mobileScreenEl.addEventListener('scroll', updateMobileFolderLoop, { passive: true });
    }

    let blinkTimer = null;
    function triggerOtherTabsBlink() {
      if (blinkTimer) clearTimeout(blinkTimer);
      ALL_BLOCKS.forEach(b => {
        ['tab-' + b, 'mob-tab-' + b].forEach(id => {
          const el = document.getElementById(id);
          if (!el) return;
          el.classList.remove('hint-blink-once');
          if (b !== currentBlock) {
            void el.offsetWidth;
            el.classList.add('hint-blink-once');
          }
        });
      });
      blinkTimer = setTimeout(() => {
        ALL_BLOCKS.forEach(b => {
          ['tab-' + b, 'mob-tab-' + b].forEach(id => {
            const el = document.getElementById(id);
            if (el) el.classList.remove('hint-blink-once');
          });
        });
      }, 1100);
    }

    function resetScrollTop() {
      if (smallScreenEl) smallScreenEl.scrollTop = 0;
      if (expandedScreenEl) expandedScreenEl.scrollTop = 0;
      if (mobileScreenEl) mobileScreenEl.scrollTop = 0;
    }

    function renderCurrentState() {
      const mobile = isMobileView();
      if (currentBlock === 'projects') {
        if (!mobile) {
          expandedUnitEl.classList.add('is-open');
          machineStageEl.classList.add('is-expanded');
        }
        const targetEl = mobile ? mobileScreenEl : expandedScreenEl;
        expandedUnitEl.classList.add('is-open');
        machineStageEl.classList.add('is-expanded');
        if (!activeFolder) {
          updateTabStates(null);
          if (mobile) {
            targetEl.innerHTML = `
              <div class="flex flex-col h-full justify-between gap-2 text-[12.5px] leading-[1.45]">
                <div class="space-y-2">
                  <div><span class="crt-badge crt-badge-projects">PROJECTS</span></div>
                  <p class="hl-projects">[ CHỌN FOLDER ]</p>
                </div>
                <div class="grid grid-cols-1 gap-2 flex-1">
                  <button onclick="openFolder('pharma')" class="group relative rounded-xl border-2 border-[#2dd4bf]/65 bg-black/40 p-2.5 text-left hover:bg-[#2dd4bf]/15 hover:border-[#2dd4bf] transition-all flex flex-col justify-between gap-1.5">
                    <div class="flex items-start gap-2.5">
                      <div class="text-2xl leading-none shrink-0 mt-0.5">📁</div>
                      <div>
                        <p class="text-[13px] font-bold text-[#2dd4bf] leading-snug">Pharma &amp; Healthcare Digital</p>
                        <p class="text-[10.5px] text-amber-100/85 mt-0.5 leading-snug">EDA, Minigame &amp; Medical Interactive</p>
                      </div>
                    </div>
                    <span class="self-end text-[11px] font-bold text-[#2dd4bf] leading-none">Mở ▶</span>
                  </button>
                  <div class="grid grid-cols-3 gap-1.5">
                    <button onclick="openFolder('branding')" class="group flex flex-col items-start justify-between rounded-xl border-2 border-[#2dd4bf]/65 bg-black/35 p-2 text-left hover:bg-[#2dd4bf]/15 transition-all">
                      <div>
                        <div class="text-lg mb-1 leading-none">📂</div>
                        <p class="text-[11px] font-bold text-[#2dd4bf] leading-tight">Branding</p>
                        <p class="text-[9.5px] text-amber-100/80 mt-0.5 leading-tight">Logo, CIP</p>
                      </div>
                      <span class="self-end pt-1 text-[10px] font-bold text-[#2dd4bf] leading-none">▶</span>
                    </button>
                    <button onclick="openFolder('event')" class="group flex flex-col items-start justify-between rounded-xl border-2 border-[#2dd4bf]/65 bg-black/35 p-2 text-left hover:bg-[#2dd4bf]/15 transition-all">
                      <div>
                        <div class="text-lg mb-1 leading-none">📂</div>
                        <p class="text-[11px] font-bold text-[#2dd4bf] leading-tight">Events</p>
                        <p class="text-[9.5px] text-amber-100/80 mt-0.5 leading-tight">Backdrop,<br/>Key Visual,<br/>Mockup phối cảnh</p>
                      </div>
                      <span class="self-end pt-1 text-[10px] font-bold text-[#2dd4bf] leading-none">▶</span>
                    </button>
                    <button onclick="openFolder('print')" class="group flex flex-col items-start justify-between rounded-xl border-2 border-[#2dd4bf]/65 bg-black/35 p-2 text-left hover:bg-[#2dd4bf]/15 transition-all">
                      <div>
                        <div class="text-lg mb-1 leading-none">📂</div>
                        <p class="text-[11px] font-bold text-[#2dd4bf] leading-tight">Print &amp; Publication</p>
                        <p class="text-[9.5px] text-amber-100/80 mt-0.5 leading-tight">Brochure, Flyer...</p>
                      </div>
                      <span class="self-end pt-1 text-[10px] font-bold text-[#2dd4bf] leading-none">▶</span>
                    </button>
                  </div>
                </div>
              </div>
            `;
            resetScrollTop();
            return;
          }
          expandedScreenEl.innerHTML = `
            <div class="flex flex-col h-full justify-between gap-2 lg:gap-3 crt-text-lg">
              <div class="space-y-1.5 lg:space-y-2">
                <div><span class="crt-badge crt-badge-projects">PROJECTS</span></div>
                <p class="hl-projects text-[clamp(12px,1.35vw,19px)]">[ CHỌN FOLDER ]</p>
              </div>
              <div class="grid grid-cols-3 gap-2 lg:gap-3 flex-1 min-h-0">
                <!-- Featured Large Folder (Full Width Top) -->
                <button onclick="openFolder('pharma')" class="col-span-3 min-w-0 overflow-hidden group rounded-xl lg:rounded-2xl border-2 border-[#2dd4bf]/65 bg-black/40 p-2.5 md:p-3 lg:p-4 text-left hover:bg-[#2dd4bf]/15 hover:border-[#2dd4bf] transition-all flex items-center justify-between gap-2.5 lg:gap-4">
                  <div class="flex items-center gap-2.5 lg:gap-4 min-w-0">
                    <div class="text-[clamp(22px,3.2vw,44px)] leading-none shrink-0">📁</div>
                    <div class="min-w-0">
                      <p class="text-[clamp(11px,1.55vw,21px)] font-bold text-[#2dd4bf] group-hover:text-white leading-tight">Pharma &amp; Healthcare Digital</p>
                      <p class="text-[clamp(9.5px,1.15vw,15px)] text-amber-100/85 mt-0.5 lg:mt-1 leading-snug">EDA, Minigame &amp; Medical Interactive</p>
                    </div>
                  </div>
                  <span class="text-[clamp(10px,1.25vw,17px)] font-bold text-[#2dd4bf] shrink-0 group-hover:translate-x-1 transition-transform">Mở ▶</span>
                </button>

                <!-- 3 Smaller Folders Below (Top-aligned & Proportional) -->
                <button onclick="openFolder('branding')" class="min-w-0 overflow-hidden group flex flex-col items-start justify-between rounded-xl lg:rounded-2xl border-2 border-[#2dd4bf]/65 bg-black/35 p-2 md:p-2.5 lg:p-3.5 text-left hover:bg-[#2dd4bf]/15 hover:border-[#2dd4bf] transition-all">
                  <div class="w-full min-w-0">
                    <div class="text-[clamp(18px,2.4vw,34px)] mb-1 lg:mb-2 leading-none">📂</div>
                    <p class="text-[clamp(9.5px,1.25vw,17px)] font-bold text-[#2dd4bf] group-hover:text-white leading-tight break-words">Branding</p>
                    <p class="text-[clamp(8.5px,1.02vw,14px)] text-amber-100/80 mt-1 leading-snug break-words">Logo, CIP</p>
                  </div>
                  <span class="self-end pt-1 lg:pt-2 text-[clamp(9px,1.05vw,14px)] font-bold text-[#2dd4bf] leading-none">▶</span>
                </button>
                <button onclick="openFolder('event')" class="min-w-0 overflow-hidden group flex flex-col items-start justify-between rounded-xl lg:rounded-2xl border-2 border-[#2dd4bf]/65 bg-black/35 p-2 md:p-2.5 lg:p-3.5 text-left hover:bg-[#2dd4bf]/15 hover:border-[#2dd4bf] transition-all">
                  <div class="w-full min-w-0">
                    <div class="text-[clamp(18px,2.4vw,34px)] mb-1 lg:mb-2 leading-none">📂</div>
                    <p class="text-[clamp(9.5px,1.25vw,17px)] font-bold text-[#2dd4bf] group-hover:text-white leading-tight break-words">Events</p>
                    <p class="text-[clamp(8.5px,1.02vw,14px)] text-amber-100/80 mt-1 leading-snug break-words">Backdrop,<br/>Key Visual,<br/>Mockup phối cảnh</p>
                  </div>
                  <span class="self-end pt-1 lg:pt-2 text-[clamp(9px,1.05vw,14px)] font-bold text-[#2dd4bf] leading-none">▶</span>
                </button>
                <button onclick="openFolder('print')" class="min-w-0 overflow-hidden group flex flex-col items-start justify-between rounded-xl lg:rounded-2xl border-2 border-[#2dd4bf]/65 bg-black/35 p-2 md:p-2.5 lg:p-3.5 text-left hover:bg-[#2dd4bf]/15 hover:border-[#2dd4bf] transition-all">
                  <div class="w-full min-w-0">
                    <div class="text-[clamp(18px,2.4vw,34px)] mb-1 lg:mb-2 leading-none">📂</div>
                    <p class="text-[clamp(9.5px,1.25vw,17px)] font-bold text-[#2dd4bf] group-hover:text-white leading-tight break-words">Print &amp; Publication</p>
                    <p class="text-[clamp(8.5px,1.02vw,14px)] text-amber-100/80 mt-1 leading-snug break-words">Brochure, Flyer...</p>
                  </div>
                  <span class="self-end pt-1 lg:pt-2 text-[clamp(9px,1.05vw,14px)] font-bold text-[#2dd4bf] leading-none">▶</span>
                </button>
              </div>
            </div>
          `;
        } else {
          const folder = FOLDERS[activeFolder];
          updateTabStates('projects');
          targetEl.innerHTML = `
            <div class="space-y-2.5 ${mobile ? 'text-[12.5px] leading-[1.45]' : 'crt-text-lg'}">
              <div class="sticky top-0 bg-[#4b2e0c] pb-2 border-b-2 border-[#2dd4bf]/75 z-20 shadow-[0_-14px_0_#4b2e0c]">
                <div class="flex items-center justify-between gap-2">
                  <span class="crt-badge crt-badge-projects">PROJECTS</span>
                  <button id="back-folder-btn" onclick="backToFolders()" class="shrink-0 rounded bg-[#2dd4bf]/25 px-2 py-1 text-[11px] sm:text-xs font-bold text-[#2dd4bf] hover:bg-[#2dd4bf] hover:text-[#1f1204] transition-colors">
                    ← Folder
                  </button>
                </div>
                <p id="folder-title-text" class="hl-projects ${mobile ? 'text-[11.5px] mt-2 whitespace-nowrap' : 'text-sm mt-1 whitespace-nowrap'}">[ ${folder.title} ]</p>
              </div>
              <div class="grid ${mobile ? 'grid-cols-2 gap-2' : 'grid-cols-3 gap-2.5'} grid-flow-dense">
                ${folder.items.map(item => {
                  const isFeatured = activeFolder === 'pharma' && item.id === 'lactogen';
                  return `
                  <button onclick="openShowcase('${activeFolder}', '${item.id}')" class="group ${isFeatured ? 'col-span-2 row-span-2 flex flex-col justify-between p-3 border-2 border-[#2dd4bf]/65' : 'p-2 border-2 border-[#2dd4bf]/65'} rounded-xl bg-black/35 text-left hover:border-[#2dd4bf] hover:bg-black/60 transition-all">
                    <div class="${isFeatured ? 'w-full aspect-[4/3] text-base sm:text-xl flex-col gap-1' : 'w-full aspect-[4/3] text-xs sm:text-sm'} rounded-lg bg-gradient-to-br ${item.color} flex items-center justify-center font-bold text-white/95 text-center leading-tight relative overflow-hidden">
                      ${item.thumb ? `<img src="${item.thumb}" alt="${item.brand}" class="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />` : `<span class="px-2">${item.brand.split(' ')[0]}</span>`}
                      ${isFeatured ? '<span class="absolute top-2 left-2 rounded-full bg-black/65 px-2.5 py-0.5 text-[10px] sm:text-xs text-[#2dd4bf] border border-[#2dd4bf]/50 backdrop-blur-sm">★ CASE STUDY MẪU</span>' : ''}
                    </div>
                    <div class="${isFeatured ? 'mt-2.5' : 'mt-1.5'}">
                      <p class="${isFeatured ? 'text-xs sm:text-sm' : 'text-[11px] sm:text-xs'} text-[#2dd4bf] font-bold truncate">▸ ${item.label}</p>
                      <p class="${isFeatured ? 'text-[11px] sm:text-xs' : 'text-[10px] sm:text-[11px]'} text-amber-100/85 truncate">[${item.brand}]</p>
                      ${isFeatured ? '<p class="text-[10px] sm:text-[11px] text-amber-100/70 line-clamp-2 mt-1">Xem đầy đủ mô tả, ảnh nổi bật &amp; tương tác EDA.</p>' : ''}
                    </div>
                  </button>
                `}).join('')}
              </div>
            </div>
          `;
        }
        resetScrollTop();
        requestAnimationFrame(updateMobileFolderLoop);
        return;
      }

      // Standard Multi-Page Block
      const pages = getBlockPages(currentBlock, mobile);
      if (pageIdx >= pages.length) pageIdx = pages.length - 1;
      const pageObj = pages[pageIdx];
      const isLastPage = pageIdx === pages.length - 1;
      updateTabStates(isLastPage ? currentBlock : null);

      const blockLineMap = {
        about: 'border-[#fb923c]/75 text-[#fb923c]',
        capability: 'border-[#4ade80]/75 text-[#4ade80]',
        contact: 'border-[#fb7185]/75 text-[#fb7185]',
        projects: 'border-[#2dd4bf]/75 text-[#2dd4bf]'
      };
      const footerHint = (mobile && currentBlock === 'contact') ? '' : `
        <div class="flex justify-between items-center text-[11px] sm:text-xs border-[#ffd000]/80 text-[#ffd000] pt-2 border-t-2 mt-2 font-medium">
          <span>${isLastPage ? 'Đã hết mục này • Chọn khối khác!' : 'Bấm nút > để đọc tiếp'}</span>
          <span class="font-bold">${pageIdx + 1} / ${pages.length}</span>
        </div>
      `;

      if (mobile) {
        const mobHtml = pageObj.html
          .replace(/crt-text-lg/g, 'text-[12.5px] leading-[1.45]')
          .replace(/crt-text-sm/g, 'text-[12.5px] leading-[1.45]')
          .replace(/space-y-(?:1\.5|1|3)/g, 'space-y-2');
        mobileScreenEl.innerHTML = `<div class="${footerHint ? '' : 'h-full flex-1'}">${mobHtml}</div>${footerHint}`;
      } else if (pageObj.expanded) {
        expandedUnitEl.classList.add('is-open');
        machineStageEl.classList.add('is-expanded');
        expandedScreenEl.innerHTML = `<div>${pageObj.html}</div>${footerHint}`;
      } else {
        expandedUnitEl.classList.remove('is-open');
        machineStageEl.classList.remove('is-expanded');
        smallScreenEl.innerHTML = `<div>${pageObj.html}</div>${footerHint}`;
      }
      resetScrollTop();
    }

    let folderBottomPressCount = 0;

    function selectBlock(blockName) {
      folderBottomPressCount = 0;
      currentBlock = blockName;
      pageIdx = 0;
      activeFolder = null;
      folderBottomPressCount = 0;
      renderCurrentState();
    }

    function openFolder(folderKey) {
      folderBottomPressCount = 0;
      playFolderChirp();
      activeFolder = folderKey;
      folderBottomPressCount = 0;
      renderCurrentState();
    }

    function backToFolders() {
      folderBottomPressCount = 0;
      playFolderChirp();
      activeFolder = null;
      folderBottomPressCount = 0;
      renderCurrentState();
    }

    // 4. Pop-up Modal for Project Detail + Canva Interactive Simulation
    let activeGalleryItems = [];
    let activeGalleryIdx = 0;

    function selectGalleryImage(idx) {
      if (!activeGalleryItems.length) return;
      activeGalleryIdx = (idx + activeGalleryItems.length) % activeGalleryItems.length;
      const g = activeGalleryItems[activeGalleryIdx];
      const mainImg = document.getElementById('gallery-main-img');
      const mainCap = document.getElementById('gallery-main-caption');
      const counter = document.getElementById('gallery-counter');
      if (mainImg) {
        mainImg.src = g.img;
        mainImg.alt = g.caption;
      }
      if (mainCap) mainCap.textContent = g.caption;
      if (counter) counter.textContent = `${activeGalleryIdx + 1} / ${activeGalleryItems.length}`;
      document.querySelectorAll('.gallery-thumb-btn').forEach((btn, i) => {
        if (i === activeGalleryIdx) {
          btn.classList.remove('border-[#2dd4bf]/30', 'opacity-75');
          btn.classList.add('border-[#ffd000]', 'ring-2', 'ring-[#ffd000]/40', 'scale-[1.03]');
        } else {
          btn.classList.remove('border-[#ffd000]', 'ring-2', 'ring-[#ffd000]/40', 'scale-[1.03]');
          btn.classList.add('border-[#2dd4bf]/30', 'opacity-75');
        }
      });
      playBeep(880, 0.04);
    }

    function stepGallery(delta) {
      selectGalleryImage(activeGalleryIdx + delta);
    }

    window.selectGalleryImage = selectGalleryImage;
    window.stepGallery = stepGallery;
    let activePageFlip = null;
    let activeFlipFallbackIdx = 0;
    let activeWidgetBlobUrl = null;

    function openShowcase(folderKey, itemId) {
      playBeep(840, 0.05);
      const folder = FOLDERS[folderKey];
      const idx = folder.items.findIndex(x => x.id === itemId);
      if (idx === -1) return;
      if (activePageFlip) {
        try { activePageFlip.destroy(); } catch (_) {}
        activePageFlip = null;
      }
      if (activeWidgetBlobUrl) {
        try { URL.revokeObjectURL(activeWidgetBlobUrl); } catch (_) {}
        activeWidgetBlobUrl = null;
      }
      const item = folder.items[idx];
      activeGalleryItems = item.highlights || [];
      activeGalleryIdx = 0;
      const prevItem = folder.items[(idx - 1 + folder.items.length) % folder.items.length];
      const nextItem = folder.items[(idx + 1) % folder.items.length];

      const modal = document.getElementById('project-modal');
      const card = document.getElementById('modal-card');

      card.innerHTML = `
        <div id="modal-scroll" class="modal-inner-scroll">
          <div class="flex items-start justify-between gap-3 border-b border-[#2dd4bf]/25 pb-4">
            <div class="space-y-1.5">
              <div><span class="crt-badge crt-badge-projects">PROJECTS</span></div>
              <p class="hl-projects text-[15px] sm:text-[17px]">[ ${folder.title} • ${item.label} ]</p>
              <h2 class="text-2xl sm:text-3xl font-bold text-white">${item.brand}</h2>
              <p class="text-[14px] sm:text-[15px] text-amber-200/85">${item.deliverables}</p>
            </div>

          </div>

          <p class="mt-4 text-[16px] sm:text-[18px] text-amber-100/95 leading-relaxed">${item.desc}</p>

          ${item.highlights && item.highlights.length ? (item.layout === 'opt3_hero4' && item.highlights.length >= 4 ? `
            <div class="mt-6 space-y-4">
              <div class="grid gap-3.5 grid-cols-1 sm:grid-cols-3">
                ${item.highlights.slice(0, 3).map((h, i) => `
                  <div class="rounded-2xl bg-black/45 overflow-hidden flex flex-col border border-[#2dd4bf]/35 shadow-lg">
                    <div class="relative aspect-[4/3] w-full overflow-hidden bg-slate-900">
                      <img src="${h.img}" alt="${h.caption}" class="w-full h-full object-cover" />
                      <span class="absolute top-2 left-2 rounded bg-black/75 border border-[#2dd4bf]/40 px-2 py-0.5 text-[12px] font-bold text-[#2dd4bf]">Opt ${i + 1}</span>
                    </div>
                    <p class="p-3 text-[13px] sm:text-[14px] font-semibold text-white leading-snug">${h.caption}</p>
                  </div>
                `).join('')}
              </div>
              <div class="rounded-2xl bg-black/55 overflow-hidden border-2 border-[#ffd000]/55 shadow-2xl">
                <div class="relative w-full h-[320px] sm:h-[480px] bg-black/65 flex items-center justify-center p-2">
                  <img src="${item.highlights[3].img}" alt="${item.highlights[3].caption}" class="max-w-full max-h-full object-contain rounded-lg" />
                  <span class="absolute top-3 left-3 rounded-full bg-black/80 border border-[#ffd000]/60 px-3 py-1 text-[12px] font-bold text-[#ffd000]">Opt 4</span>
                </div>
                <p class="px-4 py-3 text-[15px] sm:text-[16px] font-semibold text-white border-t border-[#ffd000]/25">${item.highlights[3].caption}</p>
              </div>
            </div>
          ` : (folderKey === 'pharma' ? `
            <div class="mt-6">
              <h3 class="text-[14px] sm:text-[15px] font-bold uppercase tracking-wider text-[#2dd4bf] mb-3">Các hình ảnh nổi bật trong dự án</h3>
              <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-3.5">
                ${item.highlights.map((h, i) => `
                  <div class="rounded-2xl bg-black/40 overflow-hidden flex flex-col border border-[#2dd4bf]/35 shadow-lg">
                    <div class="relative aspect-[4/3] w-full overflow-hidden bg-slate-900">
                      <img src="${h.img}" alt="${h.caption}" class="w-full h-full object-cover" />
                      <span class="absolute top-2 left-2 rounded bg-black/65 px-2 py-0.5 text-[12px] font-bold text-[#2dd4bf]">Ảnh #${i + 1}</span>
                    </div>
                    <p class="p-3 text-[14px] sm:text-[15px] font-semibold text-white leading-snug">${h.caption}</p>
                  </div>
                `).join('')}
              </div>
            </div>
          ` : (item.highlights.length === 1 ? `
            <div class="mt-6">
              <div class="rounded-2xl bg-black/50 overflow-hidden border border-[#2dd4bf]/40 shadow-xl">
                <div class="relative w-full h-[220px] sm:h-[440px] bg-black/60 flex items-center justify-center p-2">
                  <img src="${item.highlights[0].img}" alt="${item.highlights[0].caption}" class="max-w-full max-h-full object-contain rounded-lg" />
                </div>
                <p class="px-4 py-3 text-[15px] sm:text-[16px] font-semibold text-white border-t border-[#2dd4bf]/20">${item.highlights[0].caption}</p>
              </div>
            </div>
          ` : `
            <div class="mt-6 space-y-3.5">
              <div class="rounded-2xl bg-black/55 overflow-hidden border border-[#2dd4bf]/45 shadow-xl">
                <div class="relative w-full h-[220px] sm:h-[440px] bg-black/65 flex items-center justify-center p-2">
                  <img id="gallery-main-img" src="${item.highlights[0].img}" alt="${item.highlights[0].caption}" class="max-w-full max-h-full object-contain rounded-lg transition-opacity duration-200" />
                  <span id="gallery-counter" class="absolute top-3 right-3 rounded-full bg-black/75 border border-[#2dd4bf]/40 px-3 py-1 text-[12px] font-bold text-[#2dd4bf]">1 / ${item.highlights.length}</span>
                  <button type="button" onclick="stepGallery(-1)" class="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/65 border border-[#2dd4bf]/40 text-[#2dd4bf] hover:bg-[#2dd4bf] hover:text-slate-950 font-bold text-lg flex items-center justify-center transition-all" title="Ảnh trước">‹</button>
                  <button type="button" onclick="stepGallery(1)" class="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/65 border border-[#2dd4bf]/40 text-[#2dd4bf] hover:bg-[#2dd4bf] hover:text-slate-950 font-bold text-lg flex items-center justify-center transition-all" title="Ảnh tiếp">›</button>
                </div>
                <p id="gallery-main-caption" class="px-4 py-3 text-[15px] sm:text-[16px] font-semibold text-white border-t border-[#2dd4bf]/20">${item.highlights[0].caption}</p>
              </div>
              <div id="gallery-thumbs" class="flex flex-wrap gap-2.5">
                ${item.highlights.map((h, i) => `
                  <button type="button" onclick="selectGalleryImage(${i})" class="gallery-thumb-btn relative w-20 h-14 sm:w-24 sm:h-16 rounded-xl overflow-hidden border-2 transition-all ${i === 0 ? 'border-[#ffd000] ring-2 ring-[#ffd000]/40 scale-[1.03]' : 'border-[#2dd4bf]/30 opacity-75 hover:opacity-100 hover:border-[#2dd4bf]'}" title="${h.caption}">
                    <img src="${h.img}" alt="${h.caption}" class="w-full h-full object-cover" />
                    <span class="absolute bottom-1 right-1 rounded bg-black/75 px-1.5 py-0.2 text-[10px] font-bold text-amber-200">${i + 1}</span>
                  </button>
                `).join('')}
              </div>
            </div>
          `))) : ''}

          ${item.flipbookId && FLIPBOOK_PAGES[item.flipbookId] ? `
            <div class="mt-6 rounded-2xl border border-[#2dd4bf]/40 bg-black/50 p-3 sm:p-4">
              <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                <div>
                  <p class="text-[14px] sm:text-[15px] font-bold uppercase tracking-wider text-[#2dd4bf]">Ấn phẩm tương tác (Flipbook)</p>
                  <p class="text-[13px] sm:text-[14px] text-slate-300">Kéo góc trang hoặc bấm trực tiếp vào trang để lật.</p>
                </div>
                <span id="flipbook-counter" class="rounded-full bg-black/75 border border-[#2dd4bf]/45 px-3 py-1 text-[12px] font-bold text-[#2dd4bf]">Trang 1 / ${FLIPBOOK_PAGES[item.flipbookId].length}</span>
              </div>
              <div class="flipbook-stage rounded-xl bg-black/45 border border-[#2dd4bf]/20">
                <div id="modal-flipbook-wrap" class="flipbook-wrap">
                  <div id="modal-flipbook"></div>
                </div>
              </div>
            </div>
          ` : ''}

          ${item.hasCanva && item.canvaUrl ? `
            <div class="mt-6 rounded-2xl border border-[#2dd4bf]/35 bg-black/45 p-4 sm:p-5">
              <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                <div>
                  <p class="text-[14px] sm:text-[15px] font-bold uppercase tracking-wider text-[#2dd4bf]">${folderKey === 'pharma' ? 'Mô phỏng tương tác EDA (Canva Widget)' : 'Trình chiếu tương tác (Canva Widget)'}</p>
                  <p class="text-[14px] sm:text-[15px] text-slate-300 mt-0.5">${item.canvaNote}</p>
                </div>
                <a href="${item.canvaUrl}" target="_blank" rel="noopener noreferrer" class="rounded-lg border border-[#2dd4bf]/40 bg-[#2dd4bf]/15 px-3.5 py-1.5 text-[13px] font-bold text-[#2dd4bf] hover:bg-[#2dd4bf] hover:text-slate-950 transition-all">
                  Mở toàn màn hình ↗
                </a>
              </div>
              <div style="position: relative; width: 100%; height: 0; padding-top: ${item.canvaRatio || '75%'}; overflow: hidden; border-radius: 10px; box-shadow: 0 4px 16px rgba(0,0,0,0.45); background: #111;">
                <iframe loading="lazy" style="position: absolute; width: 100%; height: 100%; top: 0; left: 0; border: none; padding: 0; margin: 0;" src="${item.canvaUrl}" allowfullscreen="allowfullscreen" allow="fullscreen"></iframe>
              </div>
            </div>
          ` : ''}
          ${item.widgetId ? `
            <div class="mt-6 rounded-2xl border border-[#2dd4bf]/35 bg-black/45 p-4 sm:p-5">
              <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                <div>
                  <p class="text-[14px] sm:text-[15px] font-bold uppercase tracking-wider text-[#2dd4bf]">${item.widgetTitle || 'Trình chiếu tương tác 3D'}</p>
                  <p class="text-[14px] sm:text-[15px] text-slate-300 mt-0.5">${item.widgetNote || ''}</p>
                </div>
                <a id="modal-widget-fullscreen" href="#" target="_blank" rel="noopener noreferrer" class="rounded-lg border border-[#2dd4bf]/40 bg-[#2dd4bf]/15 px-3.5 py-1.5 text-[13px] font-bold text-[#2dd4bf] hover:bg-[#2dd4bf] hover:text-slate-950 transition-all">
                  Mở toàn màn hình ↗
                </a>
              </div>
              <div style="position: relative; width: 100%; height: clamp(460px, 68vh, 660px); overflow: hidden; border-radius: 12px; box-shadow: 0 4px 16px rgba(0,0,0,0.45); background: radial-gradient(circle at 50% 25%, #f8fafc 0%, #e2e8f0 65%, #cbd5e1 100%);">
                <iframe id="modal-widget-iframe" style="width: 100%; height: 100%; border: none; display: block;" allowfullscreen="allowfullscreen" allow="fullscreen"></iframe>
              </div>
            </div>
          ` : ''}

          <div class="mt-5 sm:mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-[#2dd4bf]/20 pt-3.5 sm:pt-4 text-[12px] sm:text-[15px]">
            <button onclick="openShowcase('${folderKey}', '${prevItem.id}')" type="button" class="max-w-[48%] truncate rounded-xl border border-[#2dd4bf]/30 bg-[#2dd4bf]/10 px-2.5 py-1.5 sm:px-3.5 sm:py-2 font-semibold text-[#2dd4bf] hover:bg-[#2dd4bf] hover:text-slate-950 transition-all">
              ← ${prevItem.brand}
            </button>
            <button onclick="openShowcase('${folderKey}', '${nextItem.id}')" type="button" class="max-w-[48%] truncate rounded-xl border border-[#2dd4bf]/30 bg-[#2dd4bf]/10 px-2.5 py-1.5 sm:px-3.5 sm:py-2 font-semibold text-[#2dd4bf] hover:bg-[#2dd4bf] hover:text-slate-950 transition-all">
              ${nextItem.brand} →
            </button>
          </div>
        </div>
      `;

      modal.classList.remove('hidden');
      modal.classList.add('flex');
      const ms = document.getElementById('modal-scroll');
      if (ms) ms.scrollTop = 0;
      if (item.flipbookId && FLIPBOOK_PAGES[item.flipbookId]) {
        initModalFlipbook(FLIPBOOK_PAGES[item.flipbookId]);
      }
      if (item.widgetId) {
        const iframeEl = document.getElementById('modal-widget-iframe');
        const fsLink = document.getElementById('modal-widget-fullscreen');
        if (iframeEl) {
          const widgetUrl = `./widgets/${item.widgetId}.html`;
          iframeEl.src = `${widgetUrl}?embed=1`;
          if (fsLink) {
            fsLink.href = widgetUrl;
          }
        }
      }
    }

    function playFlipSound() {
      if (!sfxOn) return;
      ensureAudio();
      if (!audioCtx) return;
      try {
        const duration = 0.24;
        const sampleRate = audioCtx.sampleRate;
        const buffer = audioCtx.createBuffer(1, sampleRate * duration, sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < data.length; i++) {
          const env = Math.sin((i / data.length) * Math.PI);
          data[i] = (Math.random() * 2 - 1) * env * 0.22;
        }
        const src = audioCtx.createBufferSource();
        src.buffer = buffer;

        const filter = audioCtx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(1450, audioCtx.currentTime);
        filter.frequency.exponentialRampToValueAtTime(620, audioCtx.currentTime + duration);
        filter.Q.value = 1.2;

        const gain = audioCtx.createGain();
        gain.gain.setValueAtTime(0.35, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + duration);

        src.connect(filter);
        filter.connect(gain);
        gain.connect(audioCtx.destination);
        src.start();
      } catch (_) {}
    }

    function initModalFlipbook(pages) {
      const wrapEl = document.getElementById('modal-flipbook-wrap');
      const container = document.getElementById('modal-flipbook');
      const counterEl = document.getElementById('flipbook-counter');
      if (!container || !pages || !pages.length) return;

      const probe = new Image();
      probe.onload = () => {
        if (!document.body.contains(container)) return;
        const ratio = (probe.naturalHeight && probe.naturalWidth) ? (probe.naturalHeight / probe.naturalWidth) : 1.41;
        const pageW = ratio < 1 ? 520 : 420;
        const pageH = Math.round(pageW * ratio);
        let flipMode = 'landscape';
        let flipPageIdx = 0;

        const syncCoverCenter = () => {
          if (!wrapEl) return;
          wrapEl.classList.remove('cover-front', 'cover-back');
          if (flipMode === 'landscape') {
            if (flipPageIdx <= 0) {
              wrapEl.classList.add('cover-front');
            } else if (pages.length % 2 === 0 && flipPageIdx >= pages.length - 1) {
              wrapEl.classList.add('cover-back');
            }
          }
          if (counterEl) counterEl.textContent = `Trang ${flipPageIdx + 1} / ${pages.length}`;
        };

        if (typeof St !== 'undefined' && St.PageFlip) {
          container.innerHTML = pages.map((src, i) =>
            `<div class="flipbook-page" data-density="${(i === 0 || i === pages.length - 1) ? 'hard' : 'soft'}"><img src="${src}" alt="Trang ${i + 1}" /></div>`
          ).join('');
          activePageFlip = new St.PageFlip(container, {
            width: pageW,
            height: pageH,
            size: 'stretch',
            minWidth: isMobileView() ? 85 : 110,
            maxWidth: 560,
            minHeight: Math.round((isMobileView() ? 85 : 110) * ratio),
            maxHeight: Math.round(560 * ratio),
            drawShadow: true,
            maxShadowOpacity: 0.45,
            showCover: true,
            mobileScrollSupport: false,
            usePortrait: false,
            flippingTime: 750,
            swipeDistance: 25,
            useMouseEvents: true,
            autoSize: true
          });
          let flipReady = false;
          activePageFlip.on('init', (e) => {
            flipPageIdx = (e.data && e.data.page) || 0;
            flipMode = (e.data && e.data.mode) || 'landscape';
            syncCoverCenter();
            setTimeout(() => { flipReady = true; }, 120);
          });
          activePageFlip.on('flip', (e) => {
            flipPageIdx = e.data || 0;
            syncCoverCenter();
            if (flipReady) playFlipSound();
          });
          activePageFlip.on('changeOrientation', (e) => {
            flipMode = e.data || 'landscape';
            syncCoverCenter();
          });
          activePageFlip.loadFromHTML(container.querySelectorAll('.flipbook-page'));
        } else {
          activeFlipFallbackIdx = 0;
          const renderFallback = () => {
            container.innerHTML = `<img src="${pages[activeFlipFallbackIdx]}" alt="Trang ${activeFlipFallbackIdx + 1}" class="max-h-[480px] w-auto mx-auto rounded-lg shadow-xl cursor-pointer" title="Bấm để sang trang tiếp" />`;
            if (counterEl) counterEl.textContent = `Trang ${activeFlipFallbackIdx + 1} / ${pages.length}`;
            container.onclick = () => {
              activeFlipFallbackIdx = (activeFlipFallbackIdx + 1) % pages.length;
              renderFallback();
            };
          };
          renderFallback();
        }
      };
      probe.src = pages[0];
    }

    function closeShowcase() {
      if (activePageFlip) {
        try { activePageFlip.destroy(); } catch (_) {}
        activePageFlip = null;
      }
      if (activeWidgetBlobUrl) {
        try { URL.revokeObjectURL(activeWidgetBlobUrl); } catch (_) {}
        activeWidgetBlobUrl = null;
      }
      playBeep(620, 0.045);
      const modal = document.getElementById('project-modal');
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }

    let modalWheelLock = false;
    document.getElementById('modal-card').addEventListener('wheel', (e) => {
      const ms = document.getElementById('modal-scroll');
      if (!ms) return;
      const maxScroll = ms.scrollHeight - ms.clientHeight;
      if (maxScroll <= 2) return;
      e.preventDefault();
      if (modalWheelLock) return;
      modalWheelLock = true;
      if (e.deltaY > 0) {
        ms.scrollTo({ top: maxScroll, behavior: 'smooth' });
      } else if (e.deltaY < 0) {
        ms.scrollTo({ top: 0, behavior: 'smooth' });
      }
      setTimeout(() => { modalWheelLock = false; }, 380);
    }, { passive: false });



    function copyContact(text) {
      const toast = document.getElementById('toast');
      const show = () => {
        toast.textContent = 'Đã sao chép: ' + text;
        toast.classList.remove('hidden');
        setTimeout(() => toast.classList.add('hidden'), 2200);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(show).catch(show);
      } else {
        show();
      }
    }

    const FOLDER_ORDER = ['pharma', 'branding', 'event', 'print'];

    function getActiveScrollScreen(mobile) {
      if (mobile) return mobileScreenEl;
      if (expandedUnitEl && expandedUnitEl.classList.contains('is-open')) return expandedScreenEl;
      return smallScreenEl;
    }

    function goPrev() {
      const mobile = isMobileView();
      const screenEl = getActiveScrollScreen(mobile);
      if (screenEl && screenEl.scrollTop > 4) {
        folderBottomPressCount = 0;
        const scrollStep = Math.max(96, Math.round(screenEl.clientHeight * 0.72));
        screenEl.scrollBy({ top: -scrollStep, behavior: 'smooth' });
        return;
      }
      if (currentBlock === 'projects') {
        if (activeFolder) {
          const idx = FOLDER_ORDER.indexOf(activeFolder);
          folderBottomPressCount = 0;
          activeFolder = FOLDER_ORDER[(idx - 1 + FOLDER_ORDER.length) % FOLDER_ORDER.length];
          renderCurrentState();
          triggerFolderTitleFlash();
        }
        return;
      }
      pageIdx = Math.max(0, pageIdx - 1);
      renderCurrentState();
    }

    function goNext() {
      const mobile = isMobileView();
      const screenEl = getActiveScrollScreen(mobile);
      if (screenEl) {
        const canScrollDown = screenEl.scrollTop + screenEl.clientHeight < screenEl.scrollHeight - 4;
        if (canScrollDown) {
          folderBottomPressCount = 0;
          const scrollStep = Math.max(96, Math.round(screenEl.clientHeight * 0.72));
          screenEl.scrollBy({ top: scrollStep, behavior: 'smooth' });
          return;
        }
      }
      if (currentBlock === 'projects') {
        if (activeFolder) {
          const idx = FOLDER_ORDER.indexOf(activeFolder);
          if (idx === FOLDER_ORDER.length - 1) {
            folderBottomPressCount++;
            const cycle = (folderBottomPressCount - 1) % 4;
            if (cycle === 0 || cycle === 1) {
              triggerFolderHintBlink();
            } else {
              triggerOtherTabsBlink();
            }
          } else {
            folderBottomPressCount = 0;
            activeFolder = FOLDER_ORDER[idx + 1];
            renderCurrentState();
            triggerFolderTitleFlash();
          }
        } else {
          triggerOtherTabsBlink();
        }
        return;
      }
      const pages = getBlockPages(currentBlock, mobile);
      if (pageIdx < pages.length - 1) {
        pageIdx++;
        renderCurrentState();
      } else {
        triggerOtherTabsBlink();
      }
    }

    // Floating Tooltip Bindings (always rendered on top of expanded screen)
    const floatingTooltipEl = document.getElementById('tab-tooltip-floating');
    function showFloatingTooltip(btn) {
      if (!floatingTooltipEl || !machineStageEl) return;
      const text = btn.getAttribute('data-tooltip');
      if (!text) return;
      const stageRect = machineStageEl.getBoundingClientRect();
      const btnRect = btn.getBoundingClientRect();
      const align = btn.getAttribute('data-tooltip-align');
      const factor = align === 'left' ? 0.34 : (align === 'right' ? 0.66 : 0.5);
      floatingTooltipEl.textContent = text;
      floatingTooltipEl.style.left = (btnRect.left - stageRect.left + btnRect.width * factor) + 'px';
      floatingTooltipEl.style.top = (btnRect.bottom - stageRect.top + 6) + 'px';
      floatingTooltipEl.classList.add('is-visible');
    }
    function hideFloatingTooltip() {
      if (floatingTooltipEl) floatingTooltipEl.classList.remove('is-visible');
    }
    document.querySelectorAll('[data-tooltip]').forEach(btn => {
      btn.addEventListener('mouseenter', () => showFloatingTooltip(btn));
      btn.addEventListener('mouseleave', hideFloatingTooltip);
      btn.addEventListener('focus', () => showFloatingTooltip(btn));
      btn.addEventListener('blur', hideFloatingTooltip);
    });

    // Bindings
    document.querySelectorAll('[data-block]').forEach(btn => {
      btn.addEventListener('click', () => selectBlock(btn.dataset.block));
    });
    document.getElementById('btn-prev').addEventListener('click', goPrev);
    document.getElementById('btn-next').addEventListener('click', goNext);
    document.getElementById('btn-exp-prev').addEventListener('click', goPrev);
    document.getElementById('btn-exp-next').addEventListener('click', goNext);
    document.getElementById('mob-btn-prev').addEventListener('click', goPrev);
    document.getElementById('mob-btn-next').addEventListener('click', goNext);
    let lastMobileState = isMobileView();
    window.addEventListener('resize', () => {
      const nowMob = isMobileView();
      if (nowMob !== lastMobileState) {
        lastMobileState = nowMob;
        renderCurrentState();
      }
    });

    // Expose globals
    window.selectBlock = selectBlock;
    window.openFolder = openFolder;
    window.backToFolders = backToFolders;
    window.openShowcase = openShowcase;
    window.closeShowcase = closeShowcase;
    window.copyContact = copyContact;


    // 5. Amber Random Safe-Zone Drift & Periodic Coffee Sipping
    const botDriftEl = document.getElementById('bot-drift');
    const mobBotDriftEl = document.getElementById('mob-bot-drift');
    const robotSlotEl = document.getElementById('robot-slot');
    const mobRobotSlotEl = document.getElementById('mob-robot-slot');
    let isDrinking = false;

    function randomBotDrift() {
      if (isDrinking) return;
      const dx = (Math.random() * 16 - 8).toFixed(1);
      const dy = (Math.random() * 12 - 6).toFixed(1);
      const rot = (Math.random() * 7 - 3.5).toFixed(1);
      const tf = `translate(${dx}px, ${dy}px) rotate(${rot}deg)`;
      if (botDriftEl) botDriftEl.style.transform = tf;
      if (mobBotDriftEl) mobBotDriftEl.style.transform = tf;
    }

    function triggerCoffeeSip() {
      if (isDrinking) return;
      isDrinking = true;
      if (botDriftEl) botDriftEl.style.transform = 'translate(0px, 0px) rotate(0deg)';
      if (mobBotDriftEl) mobBotDriftEl.style.transform = 'translate(0px, 0px) rotate(0deg)';
      if (robotSlotEl) robotSlotEl.classList.add('is-drinking');
      if (mobRobotSlotEl) mobRobotSlotEl.classList.add('is-drinking');
      setTimeout(() => {
        if (robotSlotEl) robotSlotEl.classList.remove('is-drinking');
        if (mobRobotSlotEl) mobRobotSlotEl.classList.remove('is-drinking');
        isDrinking = false;
      }, 3600);
    }

    setInterval(randomBotDrift, 2600);
    setInterval(triggerCoffeeSip, 14000);
    if (robotSlotEl) robotSlotEl.addEventListener('click', triggerCoffeeSip);
    if (mobRobotSlotEl) mobRobotSlotEl.addEventListener('click', triggerCoffeeSip);


    // 6. Retro Chiptune Music + Robot "Éo Éo" & Button Beep (Web Audio API)
    let audioCtx = null;
    let bgmOn = false;
    let sfxOn = true;
    const bgmAudio = document.getElementById('bgm-audio');
    if (bgmAudio) bgmAudio.volume = 0.10;

    function ensureAudio() {
      if (!audioCtx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC) audioCtx = new AC();
      }
      if (audioCtx && audioCtx.state === 'suspended') {
        audioCtx.resume().catch(() => {});
      }
    }

    let activeSfxOsc = null;
    let activeSfxGain = null;
    function stopActiveSfx() {
      if (activeSfxGain) {
        try { activeSfxGain.disconnect(); } catch (_) {}
        activeSfxGain = null;
      }
      if (activeSfxOsc) {
        try { activeSfxOsc.stop(); } catch (_) {}
        try { activeSfxOsc.disconnect(); } catch (_) {}
        activeSfxOsc = null;
      }
    }

    function playBeep(freq = 780, dur = 0.055) {
      if (!sfxOn) return;
      ensureAudio();
      if (!audioCtx) return;
      try {
        stopActiveSfx();
        const now = audioCtx.currentTime;
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'square';
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(0.055, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        activeSfxOsc = osc;
        activeSfxGain = gain;
        osc.start(now);
        osc.stop(now + dur + 0.01);
      } catch (e) {}
    }

    function playFolderChirp() {
      if (!sfxOn) return;
      ensureAudio();
      if (!audioCtx) return;
      try {
        stopActiveSfx();
        const now = audioCtx.currentTime;
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(1700, now);
        osc.frequency.exponentialRampToValueAtTime(300, now + 0.19);
        gain.gain.setValueAtTime(0.075, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.20);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        activeSfxOsc = osc;
        activeSfxGain = gain;
        osc.start(now);
        osc.stop(now + 0.21);
      } catch (e) {}
    }

    function playRobotChirp() {
      if (!sfxOn) return;
      ensureAudio();
      if (!audioCtx) return;
      try {
        stopActiveSfx();
        const now = audioCtx.currentTime;
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(420, now);
        osc.frequency.exponentialRampToValueAtTime(860, now + 0.09);
        osc.frequency.exponentialRampToValueAtTime(520, now + 0.18);
        osc.frequency.exponentialRampToValueAtTime(980, now + 0.27);
        gain.gain.setValueAtTime(0.07, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.30);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        activeSfxOsc = osc;
        activeSfxGain = gain;
        osc.start(now);
        osc.stop(now + 0.31);
      } catch (e) {}
    }

    const bgmBtn = document.getElementById('toggle-bgm');
    const sfxBtn = document.getElementById('toggle-sfx');
    const mobBgmBtn = document.getElementById('mob-toggle-bgm');
    const mobSfxBtn = document.getElementById('mob-toggle-sfx');

    function syncMusicVisuals(active) {
      document.body.classList.toggle('is-music-playing', !!active);
      [bgmBtn, mobBgmBtn].forEach(b => b && b.classList.toggle('is-muted', !active));
    }
    function syncSfxVisuals(active) {
      [sfxBtn, mobSfxBtn].forEach(b => b && b.classList.toggle('is-muted', !active));
    }

    if (bgmAudio) {
      bgmAudio.addEventListener('ended', () => {
        bgmOn = false;
        syncMusicVisuals(false);
      });
    }

    function handleBgmToggle() {
      bgmOn = !bgmOn;
      if (bgmOn && bgmAudio) {
        syncMusicVisuals(true);
        bgmAudio.currentTime = 0;
        bgmAudio.play().catch(() => {
          bgmOn = false;
          syncMusicVisuals(false);
        });
      } else if (bgmAudio) {
        syncMusicVisuals(false);
        bgmAudio.pause();
      }
    }
    function handleSfxToggle() {
      ensureAudio();
      sfxOn = !sfxOn;
      syncSfxVisuals(sfxOn);
      if (sfxOn) playRobotChirp();
    }

    if (bgmBtn) bgmBtn.addEventListener('click', handleBgmToggle);
    if (mobBgmBtn) mobBgmBtn.addEventListener('click', handleBgmToggle);
    if (sfxBtn) sfxBtn.addEventListener('click', handleSfxToggle);
    if (mobSfxBtn) mobSfxBtn.addEventListener('click', handleSfxToggle);

    // Attach crisp beep to all machine hardware buttons & robot chirp on coffee/tab switch
    document.querySelectorAll('.hw-btn').forEach(btn => {
      btn.addEventListener('click', () => playBeep(840, 0.05));
    });
    if (robotSlotEl) robotSlotEl.addEventListener('click', playRobotChirp);
    if (mobRobotSlotEl) mobRobotSlotEl.addEventListener('click', playRobotChirp);


    // BGM starts muted by default; user can toggle it on manually via NHẠC NỀN.

    // Initialize at ABOUT page 1
    selectBlock('about');