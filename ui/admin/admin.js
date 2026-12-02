'use strict';

(() => {
  const API_URL = '../api/admin-api.php';
  let csrfToken = '';
  let currentStatus = 'all';
  let currentSource = 'all';
  let cachedLeads = [];

  const $ = (id) => document.getElementById(id);

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function showToast(msg, isError = false) {
    const t = $('adminToast');
    if (!t) return;
    t.textContent = msg;
    t.className = 'admin-toast show' + (isError ? ' err' : '');
    clearTimeout(t._timer);
    t._timer = setTimeout(() => t.classList.remove('show'), 3200);
  }

  async function apiGet(action, params = {}) {
    const qs = new URLSearchParams({ action, ...params }).toString();
    const res = await fetch(`${API_URL}?${qs}`, { credentials: 'same-origin' });
    return res.json();
  }

  async function apiPost(action, body = {}) {
    const res = await fetch(`${API_URL}?action=${encodeURIComponent(action)}`, {
      method: 'POST',
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...body, csrf: csrfToken }),
    });
    return res.json();
  }

  function showView(viewId) {
    $('adminBootLoader').hidden = true;
    ['setupView', 'loginView', 'dashboardView'].forEach((id) => {
      $(id).hidden = id !== viewId;
    });
  }

  // ── Tab Switching ──────────────────────────────────────────────────────────
  const TAB_TITLES = {
    overview:     ['Overview', 'Real-time enquiries, admissions & studio stats'],
    enquiries:    ['Enquiries & Leads', 'Track, follow up via WhatsApp, and export leads'],
    testimonials: ['Testimonials', 'Manage published parent & student stories'],
    settings:     ['Settings & Security', 'Update contact links, email alerts, and admin password'],
  };

  function switchTab(tabName) {
    document.querySelectorAll('.tab-panel').forEach((p) => p.classList.remove('active'));
    document.querySelectorAll('.nav-tab-btn, .mob-nav-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.tab === tabName);
    });
    const target = $(`tab-${tabName}`);
    if (target) target.classList.add('active');

    const [title, sub] = TAB_TITLES[tabName] || ['Admin', ''];
    $('topbarTitle').textContent = title;
    $('topbarSub').textContent = sub;
    closeMobileDrawer();

    if (tabName === 'enquiries') loadEnquiries();
    if (tabName === 'testimonials') loadTestimonials();
    if (tabName === 'settings') loadSettings();
  }

  // Mobile Drawer
  function openMobileDrawer() {
    $('adminSidebar').classList.add('open');
    $('drawerBackdrop').classList.add('open');
  }
  function closeMobileDrawer() {
    $('adminSidebar').classList.remove('open');
    $('drawerBackdrop').classList.remove('open');
  }

  // ── Boot Flow ──────────────────────────────────────────────────────────────
  async function boot() {
    try {
      const data = await apiGet('boot');
      csrfToken = data.csrf || '';
      if (!data.configured) {
        showView('setupView');
      } else if (!data.logged_in) {
        showView('loginView');
      } else {
        enterDashboard(data.admin);
      }
    } catch (e) {
      $('adminBootLoader').innerHTML = `
        <div class="loader-card" style="max-width:420px;padding:1.5rem">
          <img src="../sea-logo.png?v=2" alt="S.E.A" class="loader-logo">
          <h3 style="color:#0f2433">PHP Server Required</h3>
          <p>This /admin portal runs on cPanel PHP + MySQL hosting. Upload the website files to cPanel or run a local PHP server (<code>php -S localhost:8080</code>) to open the Admin Setup Wizard.</p>
          <a href="../" style="color:#007a99;font-weight:700;text-decoration:none">← Back to Website</a>
        </div>`;
    }
  }

  function enterDashboard(admin) {
    const name = admin?.full_name || 'Academy Admin';
    $('adminDisplayName').textContent = name;
    $('adminUsernameLabel').textContent = '@' + (admin?.username || 'admin');
    $('adminAvatarInitial').textContent = name.charAt(0).toUpperCase();
    showView('dashboardView');
    loadStats();
  }

  // ── Load Overview Stats ────────────────────────────────────────────────────
  async function loadStats() {
    const res = await apiGet('stats');
    if (!res.ok) return;
    const t = res.totals || {};
    $('kpiTotal').textContent = t.total_all ?? 0;
    $('kpiTodayHint').textContent = `${t.today_count ?? 0} received today`;
    $('kpiNew').textContent = t.total_new ?? 0;
    $('kpiDiagnostic').textContent = t.total_diagnostic ?? 0;
    $('kpiLevelTestHint').textContent = `${t.total_level_test ?? 0} level tests`;
    $('kpiEnrolled').textContent = t.total_enrolled ?? 0;
    $('kpiContactedHint').textContent = `${t.total_contacted ?? 0} contacted`;

    const badge = $('sidebarNewBadge');
    if ((t.total_new || 0) > 0) {
      badge.textContent = t.total_new;
      badge.hidden = false;
    } else {
      badge.hidden = true;
    }

    // Trend Chart
    const trend = res.trend || [];
    const maxVal = Math.max(1, ...trend.map((d) => d.count));
    $('trendChart').innerHTML = trend.map((d) => {
      const pct = Math.max(8, Math.round((d.count / maxVal) * 100));
      return `
        <div class="trend-col">
          <span class="trend-count">${d.count}</span>
          <div class="trend-bar" style="height:${pct}%"></div>
          <span class="trend-day">${esc(d.label)}</span>
        </div>`;
    }).join('');

    // Recent List
    const recent = res.recent || [];
    if (!recent.length) {
      $('recentLeadsList').innerHTML = '<p style="color:#64748b;font-size:0.86rem">No enquiries yet. Website submissions will appear here automatically.</p>';
    } else {
      $('recentLeadsList').innerHTML = recent.map((item) => `
        <div class="recent-item" data-open-lead="${item.id}">
          <div>
            <strong>${esc(item.full_name)}</strong>
            <span>${esc(item.contact_info)} • ${esc(item.source_type.replace('_', ' '))}</span>
          </div>
          <span class="status-badge status-${esc(item.status)}">${esc(item.status)}</span>
        </div>
      `).join('');
    }
  }

  // ── Enquiries CRM ──────────────────────────────────────────────────────────
  function formatWhatsAppUrl(contact, name) {
    const digits = String(contact || '').replace(/\D/g, '');
    if (digits.length < 7) return null;
    const phone = digits.length === 10 ? `91${digits}` : digits;
    const text = encodeURIComponent(`Hello ${name}, thank you for contacting Sathya's English Academy (S.E.A)! How may we assist you?`);
    return `https://wa.me/${phone}?text=${text}`;
  }

  async function loadEnquiries() {
    const q = $('enquirySearchInput').value.trim();
    const res = await apiGet('enquiries', { status: currentStatus, source: currentSource, q });
    if (!res.ok) return;
    cachedLeads = res.items || [];

    if (!cachedLeads.length) {
      $('enquiriesTableBody').innerHTML = `<tr><td colspan="6" style="text-align:center;color:#64748b;padding:2rem">No enquiries matching filters.</td></tr>`;
      $('mobileLeadsStack').innerHTML = `<p style="text-align:center;color:#64748b;padding:1.5rem">No enquiries matching filters.</p>`;
      return;
    }

    $('enquiriesTableBody').innerHTML = cachedLeads.map((row) => {
      const wa = formatWhatsAppUrl(row.contact_info, row.full_name);
      const preview = row.message || row.focus_area || row.age_grade || '—';
      const dateStr = row.created_at ? row.created_at.slice(0, 16) : '';
      return `
        <tr>
          <td class="lead-name-cell">
            <strong>${esc(row.full_name)}</strong>
            <span>${esc(row.contact_info)}</span>
          </td>
          <td><span class="source-badge source-${esc(row.source_type)}">${esc(row.source_type.replace('_', ' '))}</span></td>
          <td><div class="msg-preview">${esc(preview)}</div></td>
          <td><span class="status-badge status-${esc(row.status)}">${esc(row.status)}</span></td>
          <td style="color:#64748b;font-size:0.78rem">${esc(dateStr)}</td>
          <td class="text-right">
            <div class="row-actions">
              ${wa ? `<a href="${wa}" target="_blank" rel="noopener" class="act-btn wa">WhatsApp</a>` : ''}
              <button type="button" class="act-btn" data-open-lead="${row.id}">Manage</button>
              <button type="button" class="act-btn del" data-del-lead="${row.id}">Delete</button>
            </div>
          </td>
        </tr>`;
    }).join('');

    $('mobileLeadsStack').innerHTML = cachedLeads.map((row) => {
      const wa = formatWhatsAppUrl(row.contact_info, row.full_name);
      const preview = row.message || row.focus_area || row.age_grade || 'No extra notes';
      return `
        <article class="mob-lead-card">
          <div class="mob-lead-top">
            <div class="lead-name-cell">
              <strong>${esc(row.full_name)}</strong>
              <span>${esc(row.contact_info)}</span>
            </div>
            <span class="status-badge status-${esc(row.status)}">${esc(row.status)}</span>
          </div>
          <div style="display:flex;gap:0.5rem;align-items:center">
            <span class="source-badge source-${esc(row.source_type)}">${esc(row.source_type.replace('_', ' '))}</span>
            <span style="font-size:0.74rem;color:#64748b">${esc((row.created_at || '').slice(0, 16))}</span>
          </div>
          <p style="font-size:0.83rem;color:#334e68">${esc(preview)}</p>
          <div class="mob-lead-actions">
            ${wa ? `<a href="${wa}" target="_blank" rel="noopener" class="act-btn wa">WhatsApp</a>` : ''}
            <button type="button" class="act-btn" data-open-lead="${row.id}">Update Status</button>
            <button type="button" class="act-btn del" data-del-lead="${row.id}">Delete</button>
          </div>
        </article>`;
    }).join('');
  }

  async function openLeadModal(id) {
    let lead = cachedLeads.find((l) => Number(l.id) === Number(id));
    if (!lead) {
      await loadEnquiries();
      lead = cachedLeads.find((l) => Number(l.id) === Number(id));
    }
    if (!lead) return;

    $('modalLeadId').value = lead.id;
    $('modalLeadSource').className = `source-badge source-${lead.source_type}`;
    $('modalLeadSource').textContent = lead.source_type.replace('_', ' ');
    $('modalLeadName').textContent = lead.full_name;

    $('modalLeadMeta').innerHTML = `
      <div><strong>Contact:</strong><br>${esc(lead.contact_info)}</div>
      <div><strong>Submitted:</strong><br>${esc(lead.created_at || '')}</div>
      ${lead.age_grade ? `<div><strong>Age / Grade:</strong><br>${esc(lead.age_grade)}</div>` : ''}
      ${lead.focus_area ? `<div><strong>Focus / Tier:</strong><br>${esc(lead.focus_area)}</div>` : ''}
    `;

    if (lead.message) {
      $('modalLeadMessageWrap').hidden = false;
      $('modalLeadMessage').textContent = lead.message;
    } else {
      $('modalLeadMessageWrap').hidden = true;
    }

    $('modalLeadStatus').value = lead.status;
    $('modalLeadNotes').value = lead.admin_notes || '';

    const wa = formatWhatsAppUrl(lead.contact_info, lead.full_name);
    if (wa) {
      $('modalWaReplyBtn').href = wa;
      $('modalWaReplyBtn').hidden = false;
    } else {
      $('modalWaReplyBtn').hidden = true;
    }

    $('leadDetailModal').showModal();
  }

  // ── Testimonials Manager ───────────────────────────────────────────────────
  async function loadTestimonials() {
    const res = await apiGet('testimonials');
    if (!res.ok) return;
    const items = res.items || [];
    if (!items.length) {
      $('testimonialsAdminList').innerHTML = '<p style="color:#64748b;font-size:0.86rem">No custom reviews added yet. Use the form to add parent/student reviews.</p>';
      return;
    }
    $('testimonialsAdminList').innerHTML = items.map((t) => `
      <div class="test-admin-item">
        <div class="test-admin-top">
          <div>
            <strong>${esc(t.author_name)}</strong>
            <span style="font-size:0.76rem;color:#526f82;display:block">${esc(t.author_role)} • ${'★'.repeat(t.rating)}</span>
          </div>
          <div class="row-actions">
            <button type="button" class="act-btn" data-toggle-test="${t.id}" data-active="${t.is_active ? 0 : 1}">
              ${t.is_active ? 'Visible' : 'Hidden'}
            </button>
            <button type="button" class="act-btn del" data-del-test="${t.id}">Delete</button>
          </div>
        </div>
        <p>"${esc(t.quote_text)}"</p>
      </div>
    `).join('');
  }

  // ── Settings ───────────────────────────────────────────────────────────────
  async function loadSettings() {
    const res = await apiGet('settings');
    if (!res.ok || !res.settings) return;
    const s = res.settings;
    $('setEmail').value = s.academy_email || '';
    $('setPhone').value = s.academy_phone || '';
    $('setWhatsapp').value = s.whatsapp_num || '';
    $('setAddress').value = s.academy_addr || '';
    $('setInstagram').value = s.instagram_url || '';
    $('setYoutube').value = s.youtube_url || '';
    $('setEmailAlerts').checked = (s.email_alerts ?? '1') === '1';
  }

  // ── Event Bindings ─────────────────────────────────────────────────────────
  $('toggleLoginPass').addEventListener('click', () => {
    const inp = $('loginPassword');
    inp.type = inp.type === 'password' ? 'text' : 'password';
  });

  $('setupForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const err = $('setupErrorBox');
    err.hidden = true;
    const btn = $('setupSubmitBtn');
    btn.disabled = true;

    const res = await apiPost('setup', {
      db_host: $('setupDbHost').value.trim(),
      db_port: $('setupDbPort').value.trim(),
      db_name: $('setupDbName').value.trim(),
      db_user: $('setupDbUser').value.trim(),
      db_pass: $('setupDbPass').value,
      admin_name: $('setupAdminName').value.trim(),
      admin_user: $('setupAdminUser').value.trim(),
      admin_pass: $('setupAdminPass').value,
    });
    btn.disabled = false;

    if (!res.ok) {
      err.textContent = res.error || 'Setup failed.';
      err.hidden = false;
      return;
    }
    showToast('Database connected & Admin account created!');
    boot();
  });

  $('loginForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const err = $('loginErrorBox');
    err.hidden = true;
    const res = await apiPost('login', {
      username: $('loginUsername').value.trim(),
      password: $('loginPassword').value,
    });
    if (!res.ok) {
      err.textContent = res.error || 'Invalid credentials.';
      err.hidden = false;
      return;
    }
    enterDashboard(res.admin);
  });

  $('logoutBtn').addEventListener('click', async () => {
    await apiGet('logout');
    location.reload();
  });

  $('openDrawerBtn').addEventListener('click', openMobileDrawer);
  $('closeDrawerBtn').addEventListener('click', closeMobileDrawer);
  $('drawerBackdrop').addEventListener('click', closeMobileDrawer);

  document.querySelectorAll('.nav-tab-btn, .mob-nav-btn, [data-jump]').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab || btn.dataset.jump));
  });

  $('refreshDataBtn').addEventListener('click', () => {
    loadStats();
    const activeTab = document.querySelector('.nav-tab-btn.active')?.dataset.tab;
    if (activeTab === 'enquiries') loadEnquiries();
    if (activeTab === 'testimonials') loadTestimonials();
    showToast('Data refreshed');
  });

  $('statusFilterPills').addEventListener('click', (e) => {
    const pill = e.target.closest('.pill');
    if (!pill) return;
    document.querySelectorAll('#statusFilterPills .pill').forEach((p) => p.classList.remove('active'));
    pill.classList.add('active');
    currentStatus = pill.dataset.status;
    loadEnquiries();
  });

  $('enquirySourceFilter').addEventListener('change', (e) => {
    currentSource = e.target.value;
    loadEnquiries();
  });

  let searchDebounce = null;
  $('enquirySearchInput').addEventListener('input', () => {
    clearTimeout(searchDebounce);
    searchDebounce = setTimeout(loadEnquiries, 240);
  });

  document.addEventListener('click', async (e) => {
    const openBtn = e.target.closest('[data-open-lead]');
    if (openBtn) {
      openLeadModal(openBtn.dataset.openLead);
      return;
    }

    const delBtn = e.target.closest('[data-del-lead]');
    if (delBtn) {
      if (!confirm('Delete this enquiry permanently?')) return;
      const res = await apiPost('delete_enquiry', { id: delBtn.dataset.delLead });
      if (res.ok) {
        showToast('Enquiry deleted');
        loadEnquiries();
        loadStats();
      }
      return;
    }

    const toggleTest = e.target.closest('[data-toggle-test]');
    if (toggleTest) {
      const res = await apiPost('toggle_testimonial', {
        id: toggleTest.dataset.toggleTest,
        is_active: Number(toggleTest.dataset.active),
      });
      if (res.ok) loadTestimonials();
      return;
    }

    const delTest = e.target.closest('[data-del-test]');
    if (delTest) {
      if (!confirm('Delete this testimonial?')) return;
      const res = await apiPost('delete_testimonial', { id: delTest.dataset.delTest });
      if (res.ok) {
        showToast('Review deleted');
        loadTestimonials();
      }
    }
  });

  $('closeLeadModalBtn').addEventListener('click', () => $('leadDetailModal').close());

  $('updateLeadForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const res = await apiPost('update_enquiry', {
      id: $('modalLeadId').value,
      status: $('modalLeadStatus').value,
      admin_notes: $('modalLeadNotes').value,
    });
    if (res.ok) {
      $('leadDetailModal').close();
      showToast('Lead updated');
      loadEnquiries();
      loadStats();
    } else {
      showToast(res.error || 'Update failed', true);
    }
  });

  $('addTestimonialForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const res = await apiPost('add_testimonial', {
      author_name: $('testAuthorName').value,
      author_role: $('testAuthorRole').value,
      rating: $('testRating').value,
      quote_text: $('testQuote').value,
    });
    if (res.ok) {
      e.target.reset();
      showToast('Testimonial published!');
      loadTestimonials();
    } else {
      showToast(res.error || 'Failed to add testimonial', true);
    }
  });

  $('settingsForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const res = await apiPost('save_settings', {
      academy_email: $('setEmail').value,
      academy_phone: $('setPhone').value,
      whatsapp_num: $('setWhatsapp').value,
      academy_addr: $('setAddress').value,
      instagram_url: $('setInstagram').value,
      youtube_url: $('setYoutube').value,
      email_alerts: $('setEmailAlerts').checked ? '1' : '0',
    });
    showToast(res.ok ? 'Academy settings saved!' : (res.error || 'Save failed'), !res.ok);
  });

  $('passwordForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    if ($('newPassword').value !== $('confirmPassword').value) {
      showToast('New passwords do not match!', true);
      return;
    }
    const res = await apiPost('change_password', {
      current_password: $('curPassword').value,
      new_password: $('newPassword').value,
    });
    if (res.ok) {
      e.target.reset();
      showToast('Admin password updated!');
    } else {
      showToast(res.error || 'Failed to change password', true);
    }
  });

  boot();
})();
