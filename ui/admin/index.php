<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0">
  <title>S.E.A Admin Portal | Sathya's English Academy</title>
  <link rel="icon" type="image/png" sizes="32x32" href="../favicon-32x32.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="admin.css?v=1">
</head>
<body>

  <!-- Loading Overlay -->
  <div class="admin-loader-overlay" id="adminBootLoader">
    <div class="loader-card">
      <img src="../sea-logo.png?v=2" alt="S.E.A Logo" class="loader-logo">
      <div class="loader-spinner"></div>
      <p>Connecting to S.E.A Workspace...</p>
    </div>
  </div>

  <!-- =======================================================================
       VIEW 1: FIRST-RUN CPANEL MYSQL SETUP WIZARD (Shown only before DB setup)
       ======================================================================= -->
  <main class="auth-viewport" id="setupView" hidden>
    <div class="auth-ocean-glow"></div>
    <section class="auth-card setup-card">
      <div class="auth-brand-top">
        <img src="../sea-logo.png?v=2" alt="S.E.A" class="auth-logo">
        <span class="auth-pill">CPANEL 1-CLICK SETUP</span>
        <h1>Configure S.E.A Backend</h1>
        <p>Enter your cPanel MySQL database details and choose your Admin login. Tables are created automatically.</p>
      </div>

      <form id="setupForm" class="auth-form">
        <div class="form-grid-2">
          <div class="field-group">
            <label for="setupDbHost">MySQL Host</label>
            <input type="text" id="setupDbHost" value="localhost" required>
          </div>
          <div class="field-group">
            <label for="setupDbPort">Port</label>
            <input type="text" id="setupDbPort" value="3306" required>
          </div>
        </div>

        <div class="field-group">
          <label for="setupDbName">cPanel Database Name</label>
          <input type="text" id="setupDbName" placeholder="e.g. username_seadb" required>
        </div>

        <div class="form-grid-2">
          <div class="field-group">
            <label for="setupDbUser">MySQL Username</label>
            <input type="text" id="setupDbUser" placeholder="e.g. username_admin" required>
          </div>
          <div class="field-group">
            <label for="setupDbPass">MySQL Password</label>
            <input type="password" id="setupDbPass" placeholder="Database password">
          </div>
        </div>

        <div class="setup-divider"><span>Admin Account Credentials</span></div>

        <div class="form-grid-2">
          <div class="field-group">
            <label for="setupAdminName">Display Name</label>
            <input type="text" id="setupAdminName" value="Sathya (Founder)" required>
          </div>
          <div class="field-group">
            <label for="setupAdminUser">Admin Username</label>
            <input type="text" id="setupAdminUser" value="admin" required>
          </div>
        </div>

        <div class="field-group">
          <label for="setupAdminPass">Admin Password (min 6 chars)</label>
          <input type="password" id="setupAdminPass" placeholder="Create strong password" minlength="6" required>
        </div>

        <div class="auth-error-box" id="setupErrorBox" hidden></div>

        <button type="submit" class="btn-primary-full" id="setupSubmitBtn">
          <span>Connect Database &amp; Launch Admin</span>
        </button>
      </form>
    </section>
  </main>

  <!-- =======================================================================
       VIEW 2: ADMIN LOGIN SCREEN
       ======================================================================= -->
  <main class="auth-viewport" id="loginView" hidden>
    <div class="auth-ocean-glow"></div>
    <section class="auth-card">
      <div class="auth-brand-top">
        <img src="../sea-logo.png?v=2" alt="S.E.A" class="auth-logo">
        <span class="auth-pill">ACADEMY COMMAND CENTER</span>
        <h1>Admin Sign In</h1>
        <p>Manage enquiries, demo bookings, testimonials, and live academy settings.</p>
      </div>

      <form id="loginForm" class="auth-form">
        <div class="field-group">
          <label for="loginUsername">Username</label>
          <input type="text" id="loginUsername" autocomplete="username" placeholder="Enter admin username" required>
        </div>

        <div class="field-group">
          <label for="loginPassword">Password</label>
          <div class="password-input-wrap">
            <input type="password" id="loginPassword" autocomplete="current-password" placeholder="Enter your password" required>
            <button type="button" class="toggle-pass-btn" id="toggleLoginPass" aria-label="Show password">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                <circle cx="12" cy="12" r="3"></circle>
              </svg>
            </button>
          </div>
        </div>

        <div class="auth-error-box" id="loginErrorBox" hidden></div>

        <button type="submit" class="btn-primary-full" id="loginSubmitBtn">
          <span>Sign In to Dashboard</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4">
            <line x1="5" y1="12" x2="19" y2="12"></line>
            <polyline points="12 5 19 12 12 19"></polyline>
          </svg>
        </button>
      </form>

      <div class="auth-footer-link">
        <a href="../">← Back to Live Website</a>
      </div>
    </section>
  </main>

  <!-- =======================================================================
       VIEW 3: FULL ADMIN DASHBOARD SHELL (Desktop Sidebar + Mobile Drawer/Nav)
       ======================================================================= -->
  <div class="admin-shell" id="dashboardView" hidden>
    <div class="mobile-drawer-backdrop" id="drawerBackdrop"></div>

    <!-- Sidebar -->
    <aside class="admin-sidebar" id="adminSidebar">
      <div class="sidebar-header">
        <div class="sidebar-brand">
          <img src="../sea-logo.png?v=2" alt="S.E.A" class="sidebar-logo">
          <div>
            <strong>S.E.A Admin</strong>
            <span>Academy Console</span>
          </div>
        </div>
        <button type="button" class="sidebar-close-mobile" id="closeDrawerBtn" aria-label="Close menu">✕</button>
      </div>

      <nav class="sidebar-nav" aria-label="Admin Navigation">
        <button type="button" class="nav-tab-btn active" data-tab="overview">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="3" y="3" width="7" height="7" rx="1.5"></rect>
            <rect x="14" y="3" width="7" height="7" rx="1.5"></rect>
            <rect x="3" y="14" width="7" height="7" rx="1.5"></rect>
            <rect x="14" y="14" width="7" height="7" rx="1.5"></rect>
          </svg>
          <span>Overview</span>
        </button>

        <button type="button" class="nav-tab-btn" data-tab="enquiries">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
          </svg>
          <span>Enquiries &amp; Leads</span>
          <span class="nav-badge" id="sidebarNewBadge" hidden>0</span>
        </button>

        <button type="button" class="nav-tab-btn" data-tab="testimonials">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
          </svg>
          <span>Testimonials</span>
        </button>

        <button type="button" class="nav-tab-btn" data-tab="settings">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="3"></circle>
            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
          </svg>
          <span>Settings &amp; Security</span>
        </button>
      </nav>

      <div class="sidebar-footer">
        <a href="../" target="_blank" rel="noopener" class="sidebar-site-link">
          <span>View Live Website</span>
          <span>↗</span>
        </a>
        <div class="sidebar-user-row">
          <div class="user-avatar" id="adminAvatarInitial">S</div>
          <div class="user-meta">
            <strong id="adminDisplayName">Academy Admin</strong>
            <span id="adminUsernameLabel">@admin</span>
          </div>
          <button type="button" class="btn-logout-icon" id="logoutBtn" title="Sign Out" aria-label="Sign Out">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
              <polyline points="16 17 21 12 16 7"></polyline>
              <line x1="21" y1="12" x2="9" y2="12"></line>
            </svg>
          </button>
        </div>
      </div>
    </aside>

    <!-- Main Workspace -->
    <div class="admin-main">
      <!-- Top Bar -->
      <header class="admin-topbar">
        <div class="topbar-left">
          <button type="button" class="hamburger-btn" id="openDrawerBtn" aria-label="Open menu">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          </button>
          <div>
            <h2 class="topbar-title" id="topbarTitle">Overview</h2>
            <p class="topbar-sub" id="topbarSub">Real-time enquiries, admissions &amp; studio controls</p>
          </div>
        </div>

        <div class="topbar-actions">
          <button type="button" class="btn-outline-sm" id="refreshDataBtn" title="Refresh Data">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
              <polyline points="23 4 23 10 17 10"></polyline>
              <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"></path>
            </svg>
            <span class="hide-xs">Refresh</span>
          </button>
          <a href="../api/admin-api.php?action=export_csv" class="btn-ocean-sm">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
              <polyline points="7 10 12 15 17 10"></polyline>
              <line x1="12" y1="15" x2="12" y2="3"></line>
            </svg>
            <span>Export CSV</span>
          </a>
        </div>
      </header>

      <!-- Tab Content Area -->
      <div class="admin-content">

        <!-- TAB 1: OVERVIEW -->
        <section class="tab-panel active" id="tab-overview">
          <div class="kpi-grid">
            <article class="kpi-card">
              <div class="kpi-icon ocean">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                  <circle cx="9" cy="7" r="4"></circle>
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                  <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                </svg>
              </div>
              <div class="kpi-body">
                <span class="kpi-label">Total Enquiries</span>
                <strong class="kpi-value" id="kpiTotal">0</strong>
                <span class="kpi-hint" id="kpiTodayHint">0 today</span>
              </div>
            </article>

            <article class="kpi-card">
              <div class="kpi-icon amber">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
                  <circle cx="12" cy="12" r="10"></circle>
                  <line x1="12" y1="8" x2="12" y2="12"></line>
                  <line x1="12" y1="16" x2="12.01" y2="16"></line>
                </svg>
              </div>
              <div class="kpi-body">
                <span class="kpi-label">Pending Follow-Up</span>
                <strong class="kpi-value" id="kpiNew">0</strong>
                <span class="kpi-hint">Unread new leads</span>
              </div>
            </article>

            <article class="kpi-card">
              <div class="kpi-icon indigo">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                  <line x1="16" y1="2" x2="16" y2="6"></line>
                  <line x1="8" y1="2" x2="8" y2="6"></line>
                  <line x1="3" y1="10" x2="21" y2="10"></line>
                </svg>
              </div>
              <div class="kpi-body">
                <span class="kpi-label">Demo Bookings</span>
                <strong class="kpi-value" id="kpiDiagnostic">0</strong>
                <span class="kpi-hint" id="kpiLevelTestHint">0 level tests</span>
              </div>
            </article>

            <article class="kpi-card">
              <div class="kpi-icon emerald">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                  <polyline points="22 4 12 14.01 9 11.01"></polyline>
                </svg>
              </div>
              <div class="kpi-body">
                <span class="kpi-label">Enrolled Students</span>
                <strong class="kpi-value" id="kpiEnrolled">0</strong>
                <span class="kpi-hint" id="kpiContactedHint">0 contacted</span>
              </div>
            </article>
          </div>

          <div class="overview-split-grid">
            <div class="panel-card">
              <div class="panel-head">
                <div>
                  <h3>7-Day Enquiry Activity</h3>
                  <p>Daily incoming leads across Contact, Demo &amp; Level Test</p>
                </div>
              </div>
              <div class="trend-bars-chart" id="trendChart"></div>
            </div>

            <div class="panel-card">
              <div class="panel-head">
                <div>
                  <h3>Recent Leads</h3>
                  <p>Latest submissions</p>
                </div>
                <button type="button" class="link-btn" data-jump="enquiries">View all →</button>
              </div>
              <div class="recent-list" id="recentLeadsList"></div>
            </div>
          </div>
        </section>

        <!-- TAB 2: ENQUIRIES & LEADS CRM -->
        <section class="tab-panel" id="tab-enquiries">
          <div class="panel-card">
            <div class="crm-toolbar">
              <div class="search-box">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
                  <circle cx="11" cy="11" r="8"></circle>
                  <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                </svg>
                <input type="search" id="enquirySearchInput" placeholder="Search name, phone, email, or message...">
              </div>

              <div class="filter-controls">
                <select id="enquirySourceFilter" aria-label="Filter by source">
                  <option value="all">All Sources</option>
                  <option value="contact">Contact Form</option>
                  <option value="diagnostic">Demo Booking</option>
                  <option value="level_test">Level Test</option>
                </select>
                <div class="status-pills" id="statusFilterPills">
                  <button type="button" class="pill active" data-status="all">All</button>
                  <button type="button" class="pill" data-status="new">New</button>
                  <button type="button" class="pill" data-status="contacted">Contacted</button>
                  <button type="button" class="pill" data-status="enrolled">Enrolled</button>
                  <button type="button" class="pill" data-status="archived">Archived</button>
                </div>
              </div>
            </div>

            <!-- Desktop Table -->
            <div class="table-responsive">
              <table class="crm-table">
                <thead>
                  <tr>
                    <th>Student / Lead</th>
                    <th>Source</th>
                    <th>Details / Message</th>
                    <th>Status</th>
                    <th>Date</th>
                    <th class="text-right">Actions</th>
                  </tr>
                </thead>
                <tbody id="enquiriesTableBody"></tbody>
              </table>
            </div>

            <!-- Mobile Cards View -->
            <div class="mobile-leads-stack" id="mobileLeadsStack"></div>
          </div>
        </section>

        <!-- TAB 3: TESTIMONIALS MANAGER -->
        <section class="tab-panel" id="tab-testimonials">
          <div class="two-col-settings">
            <div class="panel-card">
              <div class="panel-head">
                <div>
                  <h3>Add New Testimonial</h3>
                  <p>Published reviews appear dynamically on the main website</p>
                </div>
              </div>
              <form id="addTestimonialForm" class="stack-form">
                <div class="field-group">
                  <label for="testAuthorName">Parent / Student Name</label>
                  <input type="text" id="testAuthorName" placeholder="e.g. Mrs. Meenakshi" required>
                </div>
                <div class="field-group">
                  <label for="testAuthorRole">Role / Batch</label>
                  <input type="text" id="testAuthorRole" placeholder="e.g. Parent of Aarav (6th Std)" required>
                </div>
                <div class="field-group">
                  <label for="testRating">Rating (1–5 Stars)</label>
                  <select id="testRating">
                    <option value="5">★★★★★ (5/5)</option>
                    <option value="4">★★★★☆ (4/5)</option>
                  </select>
                </div>
                <div class="field-group">
                  <label for="testQuote">Review Quote</label>
                  <textarea id="testQuote" rows="4" placeholder="Write the parent or student feedback..." required></textarea>
                </div>
                <button type="submit" class="btn-ocean-full">Publish Review</button>
              </form>
            </div>

            <div class="panel-card">
              <div class="panel-head">
                <div>
                  <h3>Published Reviews</h3>
                  <p>Toggle visibility or remove entries</p>
                </div>
              </div>
              <div class="testimonials-admin-list" id="testimonialsAdminList"></div>
            </div>
          </div>
        </section>

        <!-- TAB 4: ACADEMY SETTINGS & SECURITY -->
        <section class="tab-panel" id="tab-settings">
          <div class="two-col-settings">
            <div class="panel-card">
              <div class="panel-head">
                <div>
                  <h3>Academy Contact &amp; Social Links</h3>
                  <p>Updates reflect automatically on the public website</p>
                </div>
              </div>
              <form id="settingsForm" class="stack-form">
                <div class="field-group">
                  <label for="setEmail">Official Email ID</label>
                  <input type="email" id="setEmail" required>
                </div>
                <div class="form-grid-2">
                  <div class="field-group">
                    <label for="setPhone">Display Phone</label>
                    <input type="text" id="setPhone" required>
                  </div>
                  <div class="field-group">
                    <label for="setWhatsapp">WhatsApp Digits (with 91)</label>
                    <input type="text" id="setWhatsapp" placeholder="917418292525" required>
                  </div>
                </div>
                <div class="field-group">
                  <label for="setAddress">Academy Address</label>
                  <textarea id="setAddress" rows="2" required></textarea>
                </div>
                <div class="field-group">
                  <label for="setInstagram">Instagram Profile URL</label>
                  <input type="url" id="setInstagram" placeholder="https://www.instagram.com/...">
                </div>
                <div class="field-group">
                  <label for="setYoutube">YouTube Channel URL</label>
                  <input type="url" id="setYoutube" placeholder="https://www.youtube.com/...">
                </div>
                <label class="checkbox-inline">
                  <input type="checkbox" id="setEmailAlerts">
                  <span>Send email notification on every new website enquiry</span>
                </label>
                <button type="submit" class="btn-ocean-full">Save Academy Settings</button>
              </form>
            </div>

            <div class="panel-card">
              <div class="panel-head">
                <div>
                  <h3>Admin Password &amp; Security</h3>
                  <p>Protected with bcrypt encryption &amp; CSRF sessions</p>
                </div>
              </div>
              <form id="passwordForm" class="stack-form">
                <div class="field-group">
                  <label for="curPassword">Current Password</label>
                  <input type="password" id="curPassword" required>
                </div>
                <div class="field-group">
                  <label for="newPassword">New Password (min 6 characters)</label>
                  <input type="password" id="newPassword" minlength="6" required>
                </div>
                <div class="field-group">
                  <label for="confirmPassword">Confirm New Password</label>
                  <input type="password" id="confirmPassword" minlength="6" required>
                </div>
                <button type="submit" class="btn-dark-full">Update Admin Password</button>
              </form>
            </div>
          </div>
        </section>

      </div>

      <!-- Mobile Bottom Navigation Bar -->
      <nav class="mobile-bottom-nav" aria-label="Mobile Navigation">
        <button type="button" class="mob-nav-btn active" data-tab="overview">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="3" y="3" width="7" height="7" rx="1.5"></rect>
            <rect x="14" y="3" width="7" height="7" rx="1.5"></rect>
            <rect x="3" y="14" width="7" height="7" rx="1.5"></rect>
            <rect x="14" y="14" width="7" height="7" rx="1.5"></rect>
          </svg>
          <span>Overview</span>
        </button>
        <button type="button" class="mob-nav-btn" data-tab="enquiries">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
          </svg>
          <span>Leads</span>
        </button>
        <button type="button" class="mob-nav-btn" data-tab="testimonials">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
          </svg>
          <span>Reviews</span>
        </button>
        <button type="button" class="mob-nav-btn" data-tab="settings">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="3"></circle>
            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
          </svg>
          <span>Settings</span>
        </button>
      </nav>
    </div>
  </div>

  <!-- Lead Details & Follow-up Modal -->
  <dialog class="lead-modal" id="leadDetailModal">
    <div class="lead-modal-card">
      <div class="lead-modal-head">
        <div>
          <span class="source-badge" id="modalLeadSource">CONTACT</span>
          <h3 id="modalLeadName">Lead Name</h3>
        </div>
        <button type="button" class="modal-close-btn" id="closeLeadModalBtn">✕</button>
      </div>

      <div class="lead-meta-grid" id="modalLeadMeta"></div>

      <div class="lead-message-box" id="modalLeadMessageWrap" hidden>
        <label>Enquiry Message / Details</label>
        <p id="modalLeadMessage"></p>
      </div>

      <form id="updateLeadForm" class="stack-form">
        <input type="hidden" id="modalLeadId">
        <div class="field-group">
          <label for="modalLeadStatus">Follow-up Status</label>
          <select id="modalLeadStatus">
            <option value="new">New (Pending)</option>
            <option value="contacted">Contacted</option>
            <option value="enrolled">Enrolled</option>
            <option value="archived">Archived</option>
          </select>
        </div>
        <div class="field-group">
          <label for="modalLeadNotes">Internal Trainer Notes</label>
          <textarea id="modalLeadNotes" rows="3" placeholder="e.g. Called parent, scheduled Sunday 11 AM demo..."></textarea>
        </div>
        <div class="modal-btn-row">
          <a href="#" target="_blank" rel="noopener" class="btn-wa-sm" id="modalWaReplyBtn">Reply on WhatsApp</a>
          <button type="submit" class="btn-ocean-sm">Save Update</button>
        </div>
      </form>
    </div>
  </dialog>

  <!-- Toast Notification -->
  <div class="admin-toast" id="adminToast" role="status" aria-live="polite"></div>

  <script src="admin.js?v=1" defer></script>
</body>
</html>
