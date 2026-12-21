(function () {
  "use strict";

  const state = {
    query: "",
    filter: "all",
    sort: "date-desc",
    view: "grid"
  };

  const els = {
    heroStats: document.getElementById("heroStats"),
    filterPills: document.getElementById("filterPills"),
    searchInput: document.getElementById("searchInput"),
    sortSelect: document.getElementById("sortSelect"),
    viewGrid: document.getElementById("viewGrid"),
    viewTable: document.getElementById("viewTable"),
    resultsMeta: document.getElementById("resultsMeta"),
    grid: document.getElementById("maquettesGrid"),
    tableWrap: document.getElementById("maquettesTableWrap"),
    tableBody: document.getElementById("maquettesTableBody"),
    emptyState: document.getElementById("emptyState"),
    resetFilters: document.getElementById("resetFilters"),
    modal: document.getElementById("maquetteModal"),
    modalBadges: document.getElementById("modalBadges"),
    modalTitle: document.getElementById("modalTitle"),
    modalSub: document.getElementById("modalSub"),
    modalBody: document.getElementById("modalBody"),
    modalClose: document.getElementById("modalClose"),
    lightbox: document.getElementById("lightbox"),
    lightboxImg: document.getElementById("lightboxImg"),
    lightboxCaption: document.getElementById("lightboxCaption"),
    lightboxClose: document.getElementById("lightboxClose"),
    themeToggle: document.getElementById("themeToggle"),
    menuToggle: document.getElementById("menuToggle"),
    mainNav: document.getElementById("mainNav")
  };

  const FILTERS = [
    { key: "all", label: "Toutes", match: () => true },
    { key: "doc", label: "Documentées", match: m => m.status === "doc" },
    { key: "L3", label: "Switch L3", match: m => m.tags.includes("L3") },
    { key: "RIPv2", label: "RIPv2", match: m => m.tags.includes("RIPv2") },
    { key: "OSPF", label: "OSPF", match: m => m.tags.includes("OSPF") },
    { key: "HSRP", label: "HSRP", match: m => m.tags.includes("HSRP") },
    { key: "DHCP", label: "DHCP / Relay", match: m => m.tags.includes("DHCP") },
    { key: "E5", label: "Épreuve E5", match: m => m.tags.includes("E5") },
    { key: "PKA", label: "Activités .pka", match: m => m.ext === "pka" },
    { key: "raw", label: "À documenter", match: m => m.status === "raw" }
  ];

  function esc(str) {
    return String(str ?? "").replace(/[&<>"']/g, ch => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[ch]));
  }

  function formatSize(bytes) {
    if (bytes >= 1024 * 1024) return (bytes / (1024 * 1024)).toFixed(2).replace(".", ",") + " Mo";
    return Math.max(1, Math.round(bytes / 1024)) + " Ko";
  }

  function fileUrl(file) {
    return "./maquettes/" + encodeURIComponent(file);
  }

  function badgeClass(tag) {
    if (tag === "L3" || tag === "OSPF") return "badge badge-cyan";
    if (tag === "E5" || tag === "DHCP") return "badge badge-emerald";
    if (tag === "HSRP" || tag === "PKA" || tag === "Wi-Fi") return "badge badge-violet";
    if (tag === "À documenter") return "badge badge-amber";
    return "badge";
  }

  function statusInfo(m) {
    if (m.status === "doc") return { cls: "status-doc", label: "Schéma + config" };
    if (m.status === "pka") return { cls: "status-pka", label: "Activité NetAcad" };
    return { cls: "status-raw", label: "Chiffré PT 9.0.1" };
  }

  /* Rendu SVG propre et léger des topologies réseau documentées */
  function renderTopologySVG(topology, compact) {
    if (!topology || !topology.nodes || !topology.nodes.length) {
      return `
        <div class="m-preview-placeholder">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
            <rect x="3" y="11" width="18" height="10" rx="2"/>
            <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
          </svg>
          <span>Ouvrir dans Packet Tracer 9.0.1</span>
        </div>`;
    }

    const byId = Object.fromEntries(topology.nodes.map(n => [n.id, n]));
    const linksSvg = topology.links.map(l => {
      const a = byId[l.a];
      const b = byId[l.b];
      if (!a || !b) return "";
      const mx = (a.x + b.x) / 2;
      const my = (a.y + b.y) / 2;
      const stroke = l.kind === "routed" ? "#22d3ee" : (l.kind === "trunk" ? "#f59e0b" : "#64748b");
      const dash = l.kind === "trunk" ? `stroke-dasharray="5 3"` : "";
      const labelHtml = l.label && !compact
        ? `<rect x="${mx - Math.min(48, l.label.length * 3.6 + 8)}" y="${my - 14}" width="${Math.min(96, l.label.length * 7.2 + 16)}" height="14" rx="4" fill="#0b1120" stroke="${stroke}" stroke-opacity="0.5" stroke-width="0.8"/>
           <text x="${mx}" y="${my - 4}" text-anchor="middle" font-size="8.2" font-family="monospace" fill="#cbd5e1">${esc(l.label)}</text>`
        : "";
      // Points de lien verts façon Packet Tracer
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const len = Math.hypot(dx, dy) || 1;
      const ux = dx / len;
      const uy = dy / len;
      const d1x = a.x + ux * 22;
      const d1y = a.y + uy * 22;
      const d2x = b.x - ux * 22;
      const d2y = b.y - uy * 22;

      return `
        <line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="${stroke}" stroke-width="${compact ? 1.8 : 2.1}" ${dash} />
        <circle cx="${d1x}" cy="${d1y}" r="${compact ? 2.4 : 2.8}" fill="#10b981" />
        <circle cx="${d2x}" cy="${d2y}" r="${compact ? 2.4 : 2.8}" fill="#10b981" />
        ${labelHtml}
      `;
    }).join("");

    const nodesSvg = topology.nodes.map(n => {
      let shape = "";
      if (n.type === "router") {
        shape = `
          <circle cx="${n.x}" cy="${n.y}" r="18" fill="#0f2942" stroke="#22d3ee" stroke-width="1.8"/>
          <path d="M${n.x - 8} ${n.y - 5} L${n.x + 8} ${n.y + 5} M${n.x + 8} ${n.y - 5} L${n.x - 8} ${n.y + 5}" stroke="#67e8f9" stroke-width="1.6" stroke-linecap="round"/>`;
      } else if (n.type === "l3") {
        shape = `
          <rect x="${n.x - 19}" y="${n.y - 14}" width="38" height="28" rx="5" fill="#102a43" stroke="#38bdf8" stroke-width="1.9"/>
          <circle cx="${n.x}" cy="${n.y}" r="7" fill="none" stroke="#38bdf8" stroke-width="1.2"/>
          <path d="M${n.x - 11} ${n.y} h22 M${n.x} ${n.y - 10} v20" stroke="#7dd3fc" stroke-width="1"/>`;
      } else if (n.type === "switch") {
        shape = `
          <rect x="${n.x - 18}" y="${n.y - 11}" width="36" height="22" rx="4" fill="#132a3e" stroke="#60a5fa" stroke-width="1.6"/>
          <path d="M${n.x - 10} ${n.y - 3} h18 m-4 -3 l4 3 l-4 3 M${n.x + 10} ${n.y + 3} h-18 m4 -3 l-4 3 l4 3" fill="none" stroke="#93c5fd" stroke-width="1.2" stroke-linecap="round"/>`;
      } else if (n.type === "server") {
        shape = `
          <rect x="${n.x - 13}" y="${n.y - 17}" width="26" height="34" rx="4" fill="#0d2e29" stroke="#10b981" stroke-width="1.7"/>
          <line x1="${n.x - 7}" y1="${n.y - 9}" x2="${n.x + 7}" y2="${n.y - 9}" stroke="#6ee7b7" stroke-width="1.5"/>
          <line x1="${n.x - 7}" y1="${n.y - 3}" x2="${n.x + 7}" y2="${n.y - 3}" stroke="#6ee7b7" stroke-width="1.5"/>
          <circle cx="${n.x + 5}" cy="${n.y + 9}" r="2.2" fill="#34d399"/>`;
      } else {
        shape = `
          <rect x="${n.x - 14}" y="${n.y - 11}" width="28" height="17" rx="3" fill="#1e293b" stroke="#94a3b8" stroke-width="1.5"/>
          <path d="M${n.x - 17} ${n.y + 11} h34" stroke="#cbd5e1" stroke-width="2" stroke-linecap="round"/>`;
      }

      const sub = n.sub && !compact
        ? `<text x="${n.x}" y="${n.y + 40}" text-anchor="middle" font-size="8.2" font-family="monospace" fill="#94a3b8">${esc(n.sub)}</text>`
        : "";
      return `
        <g>
          ${shape}
          <text x="${n.x}" y="${n.y + 29}" text-anchor="middle" font-size="${compact ? 10 : 9.6}" font-weight="600" font-family="Inter, Segoe UI, sans-serif" fill="#e2e8f0">${esc(n.label)}</text>
          ${sub}
        </g>`;
    }).join("");

    return `
      <svg viewBox="0 0 640 185" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Schéma réseau">
        ${linksSvg}
        ${nodesSvg}
      </svg>`;
  }

  function renderHeroStats() {
    const pktCount = MAQUETTES.filter(m => m.ext === "pkt").length;
    const pkaCount = MAQUETTES.filter(m => m.ext === "pka").length;
    const docCount = MAQUETTES.filter(m => m.status === "doc").length;

    const stats = [
      { val: MAQUETTES.length, label: "Maquettes uniques", sub: `${pktCount} .pkt + ${pkaCount} .pka (${DUPLICATES_COUNT} doublons écartés)` },
      { val: docCount, label: "Topologies documentées", sub: "Schémas SVG, plans IP & CLI IOS" },
      { val: "6", label: "Protocoles pratiqués", sub: "VLAN, 802.1Q, RIPv2, DHCP, HSRP, découverte d’OSPF" },
      { val: "2", label: "Certifications Cisco", sub: "Cybersécurité & Networking Basics" }
    ];

    els.heroStats.innerHTML = stats.map(s => `
      <div class="stat-card">
        <span class="stat-val">${esc(s.val)}</span>
        <span class="stat-label">${esc(s.label)}</span>
        <span class="stat-sub">${esc(s.sub)}</span>
      </div>
    `).join("");
  }

  function renderFilterPills() {
    els.filterPills.innerHTML = FILTERS.map(f => {
      const count = MAQUETTES.filter(f.match).length;
      const active = state.filter === f.key ? "active" : "";
      return `<button type="button" class="pill ${active}" data-filter="${f.key}" role="tab" aria-selected="${state.filter === f.key}">${esc(f.label)}<span class="count">${count}</span></button>`;
    }).join("");
  }

  function getFiltered() {
    const activeFilter = FILTERS.find(f => f.key === state.filter) || FILTERS[0];
    const q = state.query.trim().toLowerCase();

    const list = MAQUETTES.filter(m => {
      if (!activeFilter.match(m)) return false;
      if (!q) return true;
      const haystack = [
        m.title,
        m.proName || m.file,
        m.origin,
        m.summary,
        m.tags.join(" "),
        (m.vlans || []).map(v => "vlan " + v).join(" "),
        (m.addressing || []).map(a => `${a.device} ${a.ip} ${a.note}`).join(" ")
      ].join(" ").toLowerCase();
      return haystack.includes(q);
    });

    list.sort((a, b) => {
      if (state.sort === "date-desc") return b.date.localeCompare(a.date) || b.displayDate.localeCompare(a.displayDate);
      if (state.sort === "date-asc") return a.date.localeCompare(b.date) || a.displayDate.localeCompare(b.displayDate);
      if (state.sort === "name-asc") return a.title.localeCompare(b.title, "fr");
      if (state.sort === "size-desc") return b.sizeBytes - a.sizeBytes;
      return 0;
    });
    return list;
  }

  function renderList() {
    const items = getFiltered();
    els.resultsMeta.textContent = `${items.length} maquette${items.length > 1 ? "s" : ""} affichée${items.length > 1 ? "s" : ""} sur ${MAQUETTES.length} uniques (${TOTAL_FOUND_FILES} fichiers détectés)`;

    if (items.length === 0) {
      els.grid.classList.add("hidden");
      els.tableWrap.classList.add("hidden");
      els.emptyState.classList.remove("hidden");
      return;
    }

    els.emptyState.classList.add("hidden");
    els.grid.classList.toggle("hidden", state.view !== "grid");
    els.tableWrap.classList.toggle("hidden", state.view !== "table");

    // Vue grille
    els.grid.innerHTML = items.map(m => {
      const st = statusInfo(m);
      const extCls = m.ext === "pka" ? "ext-badge is-pka" : (m.tags.includes("E5") ? "ext-badge is-e5" : "ext-badge");
      return `
        <article class="m-card" data-id="${esc(m.id)}">
          <div class="m-preview" data-open="${esc(m.id)}" title="Voir les détails">
            <span class="${extCls}">.${esc(m.ext.toUpperCase())}</span>
            <span class="status-pill ${st.cls}">${esc(st.label)}</span>
            ${renderTopologySVG(m.topology, true)}
          </div>
          <div class="m-body">
            <div class="m-date">
              <span>${esc(m.displayDate)}</span>
              <span>${esc(formatSize(m.sizeBytes))}</span>
            </div>
            <h3 class="m-title" data-open="${esc(m.id)}">${esc(m.title)}</h3>
            <p class="m-desc">${esc(m.summary)}</p>
            <div class="badge-row">
              ${m.tags.map(t => `<span class="${badgeClass(t)}">${esc(t)}</span>`).join("")}
            </div>
          </div>
          <div class="m-footer">
            <button type="button" class="btn btn-secondary btn-sm" data-open="${esc(m.id)}">Détails &amp; schéma</button>
            <a class="btn btn-primary btn-sm" href="${fileUrl(m.file)}" download="${esc(m.proName || m.file)}">Télécharger</a>
          </div>
        </article>`;
    }).join("");

    // Vue tableau
    els.tableBody.innerHTML = items.map(m => `
      <tr>
        <td>
          <span class="table-name" data-open="${esc(m.id)}">${esc(m.title)}</span>
          <span class="table-file">${esc(m.proName || m.file)}</span>
        </td>
        <td><code>${esc(m.displayDate.split(" ")[0])}</code></td>
        <td>
          <span class="badge">${esc("." + m.ext)}</span>
          <span class="table-file">${esc(m.origin)}</span>
        </td>
        <td>
          <div class="badge-row">
            ${m.tags.map(t => `<span class="${badgeClass(t)}">${esc(t)}</span>`).join("")}
          </div>
        </td>
        <td><code>${esc(formatSize(m.sizeBytes))}</code></td>
        <td class="col-actions">
          <button type="button" class="btn btn-secondary btn-sm" data-open="${esc(m.id)}">Voir</button>
          <a class="btn btn-primary btn-sm" href="${fileUrl(m.file)}" download="${esc(m.proName || m.file)}">↓</a>
        </td>
      </tr>
    `).join("");
  }

  function openModal(id) {
    const m = MAQUETTES.find(item => item.id === id);
    if (!m) return;

    els.modalBadges.innerHTML = [
      `<span class="badge badge-cyan">.${esc(m.ext.toUpperCase())}</span>`,
      ...m.tags.map(t => `<span class="${badgeClass(t)}">${esc(t)}</span>`)
    ].join("");
    els.modalTitle.textContent = m.title;
    els.modalSub.textContent = `${m.proName || m.file} · ${m.displayDate} · ${formatSize(m.sizeBytes)} · Origine : ${m.origin}`;

    const parts = [];

    if (m.topology) {
      parts.push(`
        <div class="modal-section">
          <h4>Schéma logique de la maquette</h4>
          <div class="modal-diagram">${renderTopologySVG(m.topology, false)}</div>
        </div>`);
    } else {
      parts.push(`
        <div class="modal-note">
          <strong>Fichier ${m.ext === "pka" ? "d'activité NetAcad (.pka)" : "binaire chiffré Packet Tracer 9.0.1 (.pkt)"} :</strong>
          ${m.ext === "pka"
            ? "Cette activité guidée s'ouvre directement dans Cisco Packet Tracer pour consulter l'énoncé et les consignes de validation."
            : "Aucune fiche de configuration texte (.txt) n'était associée à cette sauvegarde. Vous pouvez télécharger le fichier ci-dessous pour l'ouvrir dans Cisco Packet Tracer et compléter son schéma."}
        </div>`);
    }

    parts.push(`<div class="modal-section"><h4>Présentation</h4><p style="margin:0;color:var(--muted);font-size:0.93rem;">${esc(m.summary)}</p></div>`);

    if (m.addressing && m.addressing.length) {
      parts.push(`
        <div class="modal-section">
          <h4>Plan d'adressage IP</h4>
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>Équipement</th><th>Interface / VLAN</th><th>Adresse / Masque</th><th>Rôle</th></tr></thead>
              <tbody>
                ${m.addressing.map(a => `
                  <tr>
                    <td><strong>${esc(a.device)}</strong></td>
                    <td><code>${esc(a.iface)}</code></td>
                    <td><code>${esc(a.ip)}</code></td>
                    <td>${esc(a.note)}</td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>`);
    }

    if (m.cli) {
      parts.push(`
        <div class="modal-section">
          <h4>Configuration Cisco IOS</h4>
          <div class="cli-box">
            <div class="cli-toolbar">
              <span>Cisco IOS CLI</span>
              <button type="button" class="copy-btn" id="copyCliBtn">Copier</button>
            </div>
            <pre id="cliCode">${esc(m.cli)}</pre>
          </div>
        </div>`);
    }

    parts.push(`
      <div class="doc-links">
        <a class="btn btn-primary" href="${fileUrl(m.file)}" download="${esc(m.proName || m.file)}">Télécharger ${esc(m.proName || m.file)}</a>
        <button type="button" class="btn btn-secondary" id="modalCloseBtn">Fermer</button>
      </div>`);

    els.modalBody.innerHTML = parts.join("");
    els.modal.classList.remove("hidden");
    document.body.style.overflow = "hidden";

    const copyBtn = document.getElementById("copyCliBtn");
    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        navigator.clipboard?.writeText(m.cli).then(() => {
          copyBtn.textContent = "Copié ✓";
          setTimeout(() => (copyBtn.textContent = "Copier"), 1600);
        });
      });
    }
    document.getElementById("modalCloseBtn")?.addEventListener("click", closeModal);
  }

  function closeModal() {
    els.modal.classList.add("hidden");
    document.body.style.overflow = "";
  }

  function openLightbox(src, caption) {
    els.lightboxImg.src = src;
    els.lightboxImg.alt = caption;
    els.lightboxCaption.textContent = caption;
    els.lightbox.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    els.lightbox.classList.add("hidden");
    els.lightboxImg.src = "";
    document.body.style.overflow = "";
  }

  /* Thème clair / sombre */
  const savedTheme = localStorage.getItem("portfolio-theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    document.documentElement.setAttribute("data-theme", savedTheme);
  }
  els.themeToggle.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("portfolio-theme", next);
  });

  /* Menu mobile */
  els.menuToggle.addEventListener("click", () => {
    const open = els.mainNav.classList.toggle("open");
    els.menuToggle.setAttribute("aria-expanded", String(open));
  });
  els.mainNav.addEventListener("click", e => {
    if (e.target.tagName === "A") {
      els.mainNav.classList.remove("open");
      els.menuToggle.setAttribute("aria-expanded", "false");
    }
  });

  if (els.grid) {
  /* Filtres, recherche, tri, vue */
  els.filterPills.addEventListener("click", e => {
    const btn = e.target.closest("[data-filter]");
    if (!btn) return;
    state.filter = btn.dataset.filter;
    renderFilterPills();
    renderList();
  });

  els.searchInput.addEventListener("input", e => {
    state.query = e.target.value;
    renderList();
  });

  els.sortSelect.addEventListener("change", e => {
    state.sort = e.target.value;
    renderList();
  });

  els.viewGrid.addEventListener("click", () => {
    state.view = "grid";
    els.viewGrid.classList.add("active");
    els.viewTable.classList.remove("active");
    renderList();
  });

  els.viewTable.addEventListener("click", () => {
    state.view = "table";
    els.viewTable.classList.add("active");
    els.viewGrid.classList.remove("active");
    renderList();
  });

  els.resetFilters.addEventListener("click", () => {
    state.query = "";
    state.filter = "all";
    els.searchInput.value = "";
    renderFilterPills();
    renderList();
  });

  }

  /* Onglets section E5 & boutons Copier */
  document.addEventListener("click", e => {
    const tab = e.target.closest("[data-e5-tab]");
    if (tab) {
      const target = tab.dataset.e5Tab;
      const scope = tab.closest(".e5-card") || document;
      scope.querySelectorAll("[data-e5-tab]").forEach(b => {
        const active = b.dataset.e5Tab === target;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      scope.querySelectorAll("[data-e5-panel]").forEach(p => {
        p.classList.toggle("hidden", p.dataset.e5Panel !== target);
      });
      return;
    }

    const copyTarget = e.target.closest("[data-copy-target]");
    if (copyTarget) {
      const pre = document.getElementById(copyTarget.dataset.copyTarget);
      if (pre) {
        navigator.clipboard?.writeText(pre.textContent).then(() => {
          const prev = copyTarget.textContent;
          copyTarget.textContent = "Copié ✓";
          setTimeout(() => (copyTarget.textContent = prev), 1500);
        });
      }
      return;
    }

    const opener = e.target.closest("[data-open]");
    if (opener) {
      openModal(opener.dataset.open);
      return;
    }
    const shot = e.target.closest("[data-lightbox]");
    if (shot) {
      openLightbox(shot.dataset.lightbox, shot.dataset.caption || "");
    }
  });

  els.modalClose.addEventListener("click", closeModal);
  els.modal.addEventListener("click", e => {
    if (e.target === els.modal) closeModal();
  });

  els.lightboxClose.addEventListener("click", closeLightbox);
  els.lightbox.addEventListener("click", e => {
    if (e.target === els.lightbox) closeLightbox();
  });

  document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
      if (!els.lightbox.classList.contains("hidden")) closeLightbox();
      else if (!els.modal.classList.contains("hidden")) closeModal();
    }
  });

  /* Initialisation */
  if (els.heroStats) renderHeroStats();
  if (els.grid) {
    renderFilterPills();
    renderList();
  }
})();
