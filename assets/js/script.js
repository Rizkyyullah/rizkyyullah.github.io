const ENGINEERING_STACK = [
  {
    category: 'Languages',
    code: '01',
    description: 'Core programming languages used to build services, CLIs, and automation.',
    items: [
      { name: 'Go', detail: 'Primary language for concurrent APIs and modular backend services' },
      { name: 'Python', detail: 'Backend APIs, background workers, data tooling, and scripting' },
      { name: 'JavaScript', detail: 'Frontend integration, lightweight client interactions, and JSON APIs' }
    ]
  },
  {
    category: 'Backend Engineering',
    code: '02',
    description: 'Architectural patterns and cross-cutting concerns for production-ready services.',
    items: [
      { name: 'REST API Design', detail: 'Resource modeling, status semantics, pagination, and versioning' },
      { name: 'Authentication & Authorization', detail: 'JWT flows, Argon2id hashing, and Role-Based Access Control (RBAC)' },
      { name: 'Middleware & Error Handling', detail: 'Structured logging, request validation, and centralized error contracts' },
      { name: 'Background Processing', detail: 'Async job queues, retry policies, and idempotent task execution' }
    ]
  },
  {
    category: 'Database',
    code: '03',
    description: 'Relational data modeling, query correctness, and caching coordination.',
    items: [
      { name: 'PostgreSQL', detail: 'Normalized schemas, migrations, ACID transactions, pgx + sqlc' },
      { name: 'MySQL', detail: 'Relational modeling, indexing, and transactional application storage' },
      { name: 'Redis', detail: 'Caching strategies, session coordination, and lightweight job queues' }
    ]
  },
  {
    category: 'Infrastructure & Tools',
    code: '04',
    description: 'Reproducible environments, version control, CI pipelines, and API specs.',
    items: [
      { name: 'Docker & Docker Compose', detail: 'Containerized local stacks and consistent service environments' },
      { name: 'Git & GitHub Actions', detail: 'Branch workflows, automated tests, linting, and CI verification' },
      { name: 'Linux', detail: 'Shell scripting, process management, and server environment basics' },
      { name: 'OpenAPI', detail: 'Explicit API contract documentation for frontend and client consumers' }
    ]
  }
];

const EXPERIENCE_DATA = [
  {
    period: '2025 — Present',
    type: 'Engineering Focus',
    title: 'Independent Backend Engineering & Open-Source Projects',
    organization: 'Personal R&D / Portfolio Systems',
    summary: 'Designing and implementing modular backend applications in Go and Python, emphasizing relational schema design, type-safe SQL access (pgx + sqlc), centralized error handling, Dockerized environments, and CI pipelines.',
    highlights: [
      'Architecting Inkspire CMS as a modular monolith in Go with Fiber v3, PostgreSQL, and Redis.',
      'Practicing database migration workflows, API contract specification, and automated integration tests.'
    ]
  },
  {
    period: '2024 — 2025',
    type: 'Training & Project Work',
    title: 'Backend Development Bootcamp & Practical Systems',
    organization: 'Enigma / Backend Engineering Curriculum',
    summary: 'Completed structured backend engineering projects focused on Go, RESTful API design, layered architecture, and PostgreSQL transactional workflows.',
    highlights: [
      'Built Enigma Laundry API applying strict Handler → Service → Repository separation.',
      'Implemented CRUD operations, input validation, and relational order/service modeling.'
    ]
  },
  {
    period: 'Professional Foundation',
    type: 'Team & Operations',
    title: 'Operational Coordination & Technical Problem Solving',
    organization: 'Cross-Functional Team Experience',
    summary: 'Developed accountability, structured documentation habits, and reliable delivery practices through real-world operational work prior to focusing full-time on backend software engineering.',
    highlights: [
      'Translated messy operational workflows into clear data requirements and process checklists.',
      'Collaborated reliably with stakeholders under clear deadlines and quality constraints.'
    ]
  }
];

const PROJECTS_DATA = [
  {
    title: 'Pay Simple',
    slug: 'pay-simple',
    category: 'Backend API',
    status: 'Development Project',
    statusTone: 'lime',
    role: 'Backend Developer',
    timeline: { start: '2024-06', end: '2025-08' },
    featured: true,
    summary: 'A Go backend API service built with Gin and pgx v5 over PostgreSQL for a simulation payment system covering merchants, customers, products, transactions, and balances.',
    challenge: 'Wiring modular use cases and repositories cleanly, handling database connections and prefixed IDs consistently, and keeping role-based merchant/customer flows maintainable.',
    stack: ['Go', 'Gin', 'PostgreSQL', 'pgx', 'JWT'],
    stackDetail: {
      language: ['Go'],
      framework: ['Gin'],
      database: ['PostgreSQL (pgx/v5)'],
      infrastructure: ['Railway', 'JWT', 'Gin Middleware']
    },
    architecturePattern: 'Layered / Modular Architecture',
    links: {
      github: 'https://github.com/Rizkyyullah/pay-simple',
      demo: null,
      documentation: '#project/pay-simple'
    },
    caseStudy: {
      overview: 'Pay Simple is a backend REST API in Go using Gin and pgx v5 to simulate payment workflows, including merchant and customer registration/login, profile and balance checks, product listings, purchases, balance top-ups, transfers, and transaction history.',
      problemStatement: 'A payment simulation backend needs clear separation between HTTP routing/middleware, business use cases, and database queries while coordinating users, products, transactions, and transaction details.',
      goalsAndConstraints: [
        'Expose RESTful /api/v1 routes grouped under Gin with logging and authentication middlewares.',
        'Wire repositories, use cases, and JWT service via explicit constructor injection in server.NewServer().',
        'Support PostgreSQL connection via DATABASE_URL or individual DB_* environment variables with pgx.Connect and Ping.',
        'Structure domain logic across auth, users, products, transactions, and transactions_detail packages.',
        'Constraint: Uses a single *pgx.Conn per server instance and raw SQL constants from configs rather than an ORM or sqlc codegen.'
      ],
      architectureDiagram:
`Client (Postman / Insomnia / API Consumer)
|
v
Gin Engine & Middlewares (/api/v1, ActivityLogs, AuthMiddleware)
|
v
Controllers (auth, users, products, transactions)
|
v
Use Cases (authUC, usersUC, productsUC, transactionsUC, transactionsDetailUC)
|
v
Repositories & Shared Services (usersRepo, productsRepo, transactionsRepo, transactionsDetailRepo, jwtService, UniqueID)
|
+---- PostgreSQL via pgx/v5 (*pgx.Conn & configs raw queries)`,
      technicalImplementation: {
        description: 'server.NewServer() loads configuration, connects to PostgreSQL using pgx/v5 (preferring DATABASE_URL when set), instantiates repositories and use cases in dependency order, attaches global /api/v1 logging middleware, and registers controllers. Repositories execute parameterized queries from configs and generate prefixed IDs via common.UniqueID.',
        codeTitle: 'users/repository.go — Insert with UniqueID & pgx QueryRow Scan',
        codeSnippet:
`id, err := common.UniqueID(r.conn, "USR", "users_id_seq")
if err != nil {
  log.Println("users.Repository: UniqueID Err :", err)
  return entities.User{}, err
}

if err := r.conn.QueryRow(context.Background(), configs.InsertUser,
  id,
  payload.Name,
  payload.Username,
  payload.Email,
  payload.PhoneNumber,
  payload.Password,
  payload.Role,
).Scan(
  &user.ID,
  &user.Name,
  &user.Username,
  &user.Balance,
  &user.Email,
  &user.PhoneNumber,
  &user.Role,
  &user.CreatedAt,
); err != nil {
  log.Println("users.Repository: QueryRow.Scan Err :", err)
  return entities.User{}, err
}`
      },
      databaseDesign: [
        { table: 'users', purpose: 'Stores user records (USR-xxxx), credentials, role (CUSTOMER or MERCHANT), balance, and timestamps queried via pgx.' },
        { table: 'products', purpose: 'Stores merchant-owned products (PRD-xxxx), stock, pricing, and metadata.' },
        { table: 'transactions', purpose: 'Stores transaction headers (TRX-xxxx), transaction type, cashflow direction, payment status, and timestamps.' },
        { table: 'transaction_details', purpose: 'Stores line items associated with transactions, quantities, and total prices.' }
      ],
      engineeringDecisions: [
        {
          title: '1. Gin + pgx/v5 Direct SQL Queries',
          rationale: 'Using Gin for HTTP routing/middleware and pgx/v5 QueryRow/Scan with SQL queries in configs keeps execution direct and explicit without heavy ORM abstraction.'
        },
        {
          title: '2. Explicit Constructor Wiring in server.NewServer()',
          rationale: 'Instantiating repositories, JWT service, and use cases (including cross-usecase dependencies like productsUC and transactionsDetailUC into transactionsUC) in one place makes dependency flow transparent.'
        }
      ],
      tradeOffs: [
        { decision: 'Gin + pgx/v5 with raw SQL queries in configs', benefit: 'Lightweight HTTP handling and direct control over SQL parameters and row scanning', tradeoff: 'Column order in Scan calls and SQL query strings must stay manually aligned with schema changes' },
        { decision: 'Single *pgx.Conn initialized at startup', benefit: 'Simple connection setup with DATABASE_URL fallback to discrete DB_* env vars', tradeoff: 'Less connection-pool tuning flexibility compared to pgxpool under high concurrency' }
      ],
      testingAndQuality: [
        'Pengujian integrasi endpoint /api/v1 (auth, profile, balance, products, transactions, topup, transfer) dengan koneksi PostgreSQL aktif.',
        'Verifikasi penanganan error pada repositori dan usecase (seperti pgx.ErrNoRows pada GetUserByID serta status HTTP yang dikembalikan).',
        'Pengecekan konfigurasi environment (DATABASE_URL, DB_*, PORT) dan alur startup server.NewServer().'
      ],
      resultsAndImpact: 'Struktur server Gin, wiring usecase/repository, autentikasi JWT, dan skema PostgreSQL sudah tersusun untuk alur simulasi pembayaran, dengan detail implementasi pada modul transaksi dan produk yang masih terus dikembangkan.',
      lessonsLearned: 'Menyatukan wiring dependensi di server.NewServer() dan menstandarkan pemetaan error di lapisan usecase/repository membantu menjaga konsistensi respons API saat jumlah modul bertambah.'
    }
  },
  {
    title: 'Monthly Expense Tracker',
    slug: 'monthly-expense-tracker',
    category: 'Frontend Web',
    status: 'Development Project',
    statusTone: 'lime',
    role: 'Frontend Developer',
    timeline: { start: '2025-07', end: 'Present' },
    featured: true,
    summary: 'A vanilla HTML, CSS, and JavaScript web application for tracking monthly budgets, categorizing expenses, monitoring paid/unpaid status, and persisting data locally via localStorage.',
    challenge: 'Keeping budget thresholds, warning states, expense CRUD operations, and real-time summary calculations synchronized in client-side state without a backend or frontend framework.',
    stack: ['HTML', 'CSS', 'JavaScript', 'localStorage'],
    stackDetail: {
      language: ['HTML5', 'CSS3', 'JavaScript (ES6+)'],
      framework: ['Vanilla JS (No Framework)'],
      database: ['Browser localStorage'],
      infrastructure: ['GitHub Pages', 'Prettier']
    },
    architecturePattern: 'Client-Side State & DOM Rendering',
    links: {
      github: 'https://github.com/Rizkyyullah/monthly-expense-tracker',
      demo: 'https://rizkyyullah.github.io/monthly-expense-tracker',
      documentation: '#project/monthly-expense-tracker'
    },
    caseStudy: {
      overview: 'Monthly Expense Tracker is a front-end personal finance web app built with HTML, CSS, and vanilla JavaScript. It lets users set a monthly budget, record, edit, and delete expenses across categories and payment statuses ("Lunas" or "Belum Lunas"), format IDR currency, and view live summary cards and over-budget alerts.',
      problemStatement: 'Tracking monthly expenses manually makes it easy to lose sight of total spending, unpaid items, and remaining budget. The application provides an immediate client-side dashboard with automatic budget deficit checks and local persistence.',
      goalsAndConstraints: [
        'Allow setting and editing a monthly budget persisted in localStorage.',
        'Support adding, editing, and deleting expense entries with custom validation messages and default current datetime.',
        'Compute real-time totals for total expenses, paid ("Lunas"), unpaid ("Belum Lunas"), and remaining budget.',
        'Display tiered over-budget alerts (warning up to Rp 100.000 over budget and danger above Rp 100.000).',
        'Constraint: All state and persistence run client-side in browser localStorage without a backend API or build bundler.'
      ],
      architectureDiagram:
`User / Browser
|
v
DOM & Form UI (index.html, styles/style.css)
|
v
Application Logic & State (scripts/index.js: expenses, monthlyBudget, editingId)
|
+---- Browser localStorage (monthly_expense_tracker.expense.data & monthly_expense_tracker.monthly.budget)`,
      technicalImplementation: {
        description: 'scripts/index.js manages client-side state (expenses, editingId, monthlyBudget), loads/saves records to localStorage, sets localized Indonesian validation messages on required inputs/selects, formats amounts as IDR via Intl.NumberFormat, and updates stats, budget alerts, and sorted expense cards.',
        codeTitle: 'scripts/index.js — Budget Status Threshold & Alert Evaluation',
        codeSnippet:
`function checkBudgetStatus() {
	const total = expenses.reduce((sum, expense) => sum + expense.amount, 0),
		remaining = monthlyBudget - total,
		budgetAlert = document.querySelector('#budgetAlert'),
		remainingCard = document.querySelector('#remainingCard');

	remainingCard.className = 'stat-card';
	budgetAlert.style.display = 'none';
	budgetAlert.className = 'budget-alert';

	if (monthlyBudget > 0 && remaining < 0) {
		const deficit = Math.abs(remaining);
		if (deficit <= 100000) {
			budgetAlert.className = 'budget-alert warning';
			remainingCard.className = 'stat-card over-budget-warning';
		} else {
			budgetAlert.className = 'budget-alert danger';
			remainingCard.className = 'stat-card over-budget-danger';
		}
		budgetAlert.style.display = 'block';
	}
}`
      },
      databaseDesign: [
        { table: 'monthly_expense_tracker.monthly.budget (localStorage)', purpose: 'Stores the user-configured monthly budget amount used to calculate remaining funds and deficit alerts.' },
        { table: 'monthly_expense_tracker.expense.data (localStorage)', purpose: 'Stores the serialized array of expense objects (id, amount, category, date, status, description) sorted newest-first on render.' }
      ],
      engineeringDecisions: [
        {
          title: '1. Vanilla JS with localStorage Persistence',
          rationale: 'Using plain JavaScript, DOM helpers, and localStorage keeps deployment lightweight on static hosting and works immediately in the browser without server setup.'
        },
        {
          title: '2. Tiered Over-Budget Feedback',
          rationale: 'Differentiating moderate overspending (up to Rp 100.000) from larger deficits (above Rp 100.000) gives clearer visual cues on both the alert banner and the remaining-budget summary card.'
        }
      ],
      tradeOffs: [
        { decision: 'Client-side localStorage instead of a backend database', benefit: 'Instant local reads/writes and zero backend hosting complexity', tradeoff: 'Data is tied to the current browser/device and lacks cross-device sync or cloud backup' },
        { decision: 'Direct DOM string template rendering in scripts/index.js', benefit: 'Simple, dependency-free rendering for lists and alert states', tradeoff: 'Requires manual state/UI synchronization and careful escaping as UI features grow' }
      ],
      testingAndQuality: [
        'Pengujian alur set/edit budget bulanan serta validasi input jumlah, kategori, tanggal, dan status transaksi.',
        'Pengujian tambah, edit, batal edit (cancelEdit), hapus, dan pengurutan kartu pengeluaran berdasarkan tanggal terbaru.',
        'Verifikasi perhitungan total pengeluaran, status Lunas/Belum Lunas, sisa budget, serta ambang batas peringatan budget.'
      ],
      resultsAndImpact: 'Aplikasi web sudah memiliki antarmuka (index.html, styles/style.css, images/preview.png), logika CRUD pengeluaran dan peringatan budget di scripts/index.js, dokumentasi lengkap, serta tautan live demo, sementara fitur lanjutan seperti grafik/chart, ekspor data, atau mode gelap masih tercantum sebagai pengembangan lanjutan.',
      lessonsLearned: 'Menyusun alur validasi form, pembaruan statistik, dan status edit secara terpusat membantu menjaga konsistensi tampilan saat data di localStorage berubah.'
    }
  },
  {
    title: 'Bookshelf App',
    slug: 'bookshelf-app',
    category: 'Frontend Web',
    status: 'Development Project',
    statusTone: 'lime',
    role: 'Frontend Developer',
    timeline: { start: '2025-07', end: 'Present' },
    featured: true,
    summary: 'A vanilla HTML, CSS, and JavaScript bookshelf web application for managing reading lists across unread and completed shelves with search, modals, and localStorage persistence.',
    challenge: 'Managing book CRUD actions, reading-status toggles, live search filtering, custom modal dialogs, and XSS-safe DOM rendering cleanly in client-side JavaScript.',
    stack: ['HTML', 'CSS', 'JavaScript', 'localStorage'],
    stackDetail: {
      language: ['HTML5', 'CSS3', 'JavaScript (ES6+)'],
      framework: ['Vanilla JS (No Framework)'],
      database: ['Browser localStorage'],
      infrastructure: ['Static Web', 'Dicoding Submission']
    },
    architecturePattern: 'Object-Oriented UI State & DOM Rendering',
    links: {
      github: 'https://github.com/Rizkyyullah/bookshelf-app',
      demo: 'https://rizkyyullah.github.io/bookshelf-app',
      documentation: '#project/bookshelf-app'
    },
    caseStudy: {
      overview: 'Bookshelf App is a front-end web application built as a submission for the Dicoding "Belajar Membuat Front-End Web untuk Pemula" course. It enables users to add, edit, delete, toggle reading status between "Belum selesai dibaca" and "Selesai dibaca", search by title, and persist book records in localStorage with custom edit, notification, and confirmation modals.',
      problemStatement: 'Users tracking personal reading lists need a clear way to separate unread books from finished ones, search titles quickly, and perform edits or deletions safely without relying on native browser popups or losing data on refresh.',
      goalsAndConstraints: [
        'Support adding, editing, deleting, and toggling completion status (isComplete) of books across two shelves.',
        'Filter displayed books by case-insensitive title search while keeping unread and completed lists separated.',
        'Use custom modals for editing, notifications, and delete confirmation, and escape HTML text when rendering book fields.',
        'Persist books under the localStorage key "bookshelf-books" with try/catch error handling.',
        'Constraint: Runs purely on the client side with HTML, CSS, and vanilla JavaScript without a backend server or external UI framework.'
      ],
      architectureDiagram:
`User / Browser
|
v
DOM & Modals (index.html, styles/style.css: editModal, notificationModal, confirmationModal)
|
v
BookshelfApp Class (scripts/index.js: books, currentEditId, currentSearchTerm, pendingConfirmAction)
|
+---- Browser localStorage ("bookshelf-books")`,
      technicalImplementation: {
        description: 'BookshelfApp encapsulates state loading/saving, event binding (including document-level click delegation via data-testid), form/modal handling, search filtering, HTML escaping via escapeHtml(), and dual-shelf rendering into #incompleteBookList and #completeBookList.',
        codeTitle: 'scripts/index.js — Dual-Shelf Filtering & XSS-Safe Rendering',
        codeSnippet:
`render() {
  const filteredBooks = this.filterBooks();
  this.renderBookList(filteredBooks.filter(book => !book.isComplete), '#incompleteBookList', false);
  this.renderBookList(filteredBooks.filter(book => book.isComplete), '#completeBookList', true);
}

escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}`
      },
      databaseDesign: [
        { table: 'bookshelf-books (localStorage)', purpose: 'Stores a JSON array of book objects ({ id, title, author, year, isComplete }) loaded on startup and saved on mutations.' }
      ],
      engineeringDecisions: [
        {
          title: '1. Class-Based State & Event Delegation in Vanilla JS',
          rationale: 'Encapsulating state and UI methods in BookshelfApp while delegating action button clicks via data-testid attributes keeps DOM event wiring centralized and easy to maintain.'
        },
        {
          title: '2. Custom Modals & HTML Escaping',
          rationale: 'Replacing browser alerts/confirms with dedicated edit, notification, and confirmation modals improves UX consistency, while escapeHtml() prevents injected markup from rendering inside book titles and authors.'
        }
      ],
      tradeOffs: [
        { decision: 'Client-side localStorage persistence', benefit: 'Immediate local reads/writes and zero backend setup', tradeoff: 'Storage is limited to the current browser and lacks multi-device synchronization' },
        { decision: 'Full list re-rendering on state updates', benefit: 'Predictable UI output across both shelves and search states', tradeoff: 'Re-renders container HTML on each mutation rather than diffing individual nodes' }
      ],
      testingAndQuality: [
        'Pengujian tambah buku, ubah status baca (toggleBookStatus), edit via modal, hapus dengan konfirmasi, dan reset form.',
        'Pengujian pencarian judul (searchBooks & filterBooks) serta tampilan kosong pada masing-masing rak.',
        'Penanganan error saat membaca atau menyimpan data ke localStorage serta sanitasi teks melalui escapeHtml().'
      ],
      resultsAndImpact: 'Aplikasi web manajemen rak buku dengan dua rak terpisah, pencarian judul, sistem modal, dan penyimpanan localStorage sudah tersedia untuk kebutuhan kelas submission Dicoding, sementara fitur lanjutan seperti import/export, kategori, rating, dan mode gelap masih dicatat sebagai rencana pengembangan berikutnya.',
      lessonsLearned: 'Menyatukan pengelolaan state, konfirmasi aksi destruktif, dan sanitasi teks saat render DOM membantu menjaga keandalan antarmuka bahkan pada aplikasi front-end murni.'
    }
  }
];

function escapeHTML(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  const toneClass =
    type === 'success'
      ? 'border-accent-bright/60 bg-surface dark:bg-surface-dark text-ink-primary dark:text-ink-primary-dark'
      : type === 'error'
      ? 'border-red-500/60 bg-surface dark:bg-surface-dark text-red-600 dark:text-red-400'
      : 'border-line dark:border-line-dark bg-surface dark:bg-surface-dark text-ink-primary dark:text-ink-primary-dark';

  toast.className = `pointer-events-auto flex items-center gap-2.5 px-4 py-3 rounded-lg border shadow-lg text-xs font-mono transition-opacity duration-200 ${toneClass}`;
  toast.innerHTML = `
    <span class="w-2 h-2 rounded-full ${type === 'error' ? 'bg-red-500' : 'bg-accent-bright'} shrink-0"></span>
    <span>${escapeHTML(message)}</span>
  `;
  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('opacity-0');
    setTimeout(() => toast.remove(), 220);
  }, 2800);
}

function copyTextToClipboard(text) {
  try {
    const tempInput = document.createElement('textarea');
    tempInput.value = text;
    tempInput.setAttribute('readonly', '');
    tempInput.style.position = 'fixed';
    tempInput.style.left = '-9999px';
    document.body.appendChild(tempInput);
    tempInput.select();
    const copied = document.execCommand('copy');
    document.body.removeChild(tempInput);
    if (copied) {
      showToast(`Copied: ${text}`, 'success');
    } else {
      showToast('Could not copy automatically. Please select and copy manually.', 'error');
    }
  } catch (err) {
    showToast('Copy failed. Please copy the email directly.', 'error');
  }
}

function getStatusBadgeClasses(tone) {
  if (tone === 'amber') {
    return 'border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300';
  }
  if (tone === 'lime') {
    return 'border-accent/30 dark:border-accent-bright/30 bg-accent/10 dark:bg-accent-bright/10 text-accent dark:text-accent-bright';
  }
  return 'border-line dark:border-line-dark bg-elevated dark:bg-elevated-dark text-ink-secondary dark:text-ink-secondary-dark';
}

function buildProjectCardHTML(project) {
  const stackTags = project.stack
    .map(
      (tech) =>
        `<span class="px-2.5 py-1 rounded-md border border-line dark:border-line-dark bg-elevated/70 dark:bg-elevated-dark text-xs font-mono text-ink-secondary dark:text-ink-secondary-dark">${escapeHTML(tech)}</span>`
    )
    .join('');

  const githubLinkHTML = project.links.github
    ? `<a href="${escapeHTML(project.links.github)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-line dark:border-line-dark bg-transparent hover:bg-elevated dark:hover:bg-elevated-dark text-xs font-mono text-ink-secondary dark:text-ink-secondary-dark hover:text-ink-primary dark:hover:text-ink-primary-dark transition-colors">
        <span>GitHub</span>
        <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
      </a>`
    : '';
  
  const demoLink = project.links.demo
    ? `<a href="${escapeHTML(project.links.demo)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-line dark:border-line-dark bg-transparent hover:bg-elevated dark:hover:bg-elevated-dark text-xs font-mono text-ink-secondary dark:text-ink-secondary-dark hover:text-ink-primary dark:hover:text-ink-primary-dark transition-colors">
        <span>Demo</span>
        <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
      </a>`
    : '';

  return `
    <article class="group p-6 sm:p-7 rounded-xl border border-line dark:border-line-dark bg-surface dark:bg-surface-dark hover:border-ink-secondary/50 dark:hover:border-zinc-600 transition-colors">
      <div class="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div class="flex flex-wrap items-center gap-2">
          <span class="font-mono text-xs text-accent dark:text-accent-bright">${escapeHTML(project.category)}</span>
          <span class="text-line dark:text-line-dark">&middot;</span>
          <span class="font-mono text-xs text-ink-secondary dark:text-ink-secondary-dark">${escapeHTML(project.architecturePattern)}</span>
        </div>
        <span class="px-2.5 py-0.5 rounded-full border text-[11px] font-mono ${getStatusBadgeClasses(project.statusTone)}">
          ${escapeHTML(project.status)}
        </span>
      </div>

      <h3 class="text-xl sm:text-2xl font-bold tracking-tight text-ink-primary dark:text-ink-primary-dark">
        <a href="#project/${escapeHTML(project.slug)}" data-project-slug="${escapeHTML(project.slug)}" class="hover:text-accent dark:hover:text-accent-bright transition-colors focus:outline-none focus-visible:underline">
          ${escapeHTML(project.title)}
        </a>
      </h3>

      <p class="mt-2.5 text-sm sm:text-base leading-relaxed text-ink-secondary dark:text-ink-secondary-dark">
        ${escapeHTML(project.summary)}
      </p>

      <!-- Engineering Challenge Highlight -->
      <div class="mt-4 p-3.5 rounded-lg border border-line dark:border-line-dark bg-canvas dark:bg-canvas-dark">
        <p class="text-xs font-mono uppercase tracking-wider text-ink-secondary dark:text-ink-secondary-dark mb-1">
          Engineering Focus
        </p>
        <p class="text-xs sm:text-sm text-ink-primary dark:text-ink-primary-dark leading-relaxed">
          ${escapeHTML(project.challenge)}
        </p>
      </div>

      <!-- Stack & Actions -->
      <div class="mt-5 pt-5 border-t border-line dark:border-line-dark flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div class="flex flex-wrap gap-1.5">
          ${stackTags}
        </div>
        <div class="flex items-center gap-2 shrink-0">
          <a
            href="#project/${escapeHTML(project.slug)}"
            data-project-slug="${escapeHTML(project.slug)}"
            class="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-ink-primary dark:bg-accent-bright text-white dark:text-canvas-dark text-xs font-semibold hover:opacity-90 transition-opacity"
          >
            <span>Read Case Study</span>
            <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </a>
          ${!demoLink ? githubLinkHTML : demoLink}
        </div>
      </div>
    </article>
  `;
}

function renderFeaturedProjects() {
  const container = document.getElementById('featured-projects-grid');
  if (!container) return;

  const featured = PROJECTS_DATA.filter((p) => p.featured).slice(0, 3);
  container.innerHTML = featured.map(buildProjectCardHTML).join('');
}

function renderEngineeringStack() {
  const container = document.getElementById('engineering-stack-grid');
  if (!container) return;

  container.innerHTML = ENGINEERING_STACK.map(
    (group) => `
      <div class="p-6 rounded-xl border border-line dark:border-line-dark bg-surface dark:bg-surface-dark flex flex-col">
        <div class="flex items-center justify-between gap-2 mb-2">
          <h3 class="text-base font-semibold text-ink-primary dark:text-ink-primary-dark">${escapeHTML(group.category)}</h3>
          <span class="font-mono text-xs text-accent dark:text-accent-bright">${escapeHTML(group.code)}</span>
        </div>
        <p class="text-xs text-ink-secondary dark:text-ink-secondary-dark mb-5 leading-relaxed">
          ${escapeHTML(group.description)}
        </p>
        <ul class="space-y-3 mt-auto">
          ${group.items
            .map(
              (item) => `
            <li class="pt-3 border-t border-line dark:border-line-dark first:pt-0 first:border-t-0">
              <div class="font-mono text-xs font-medium text-ink-primary dark:text-ink-primary-dark">${escapeHTML(item.name)}</div>
              <div class="mt-0.5 text-xs text-ink-secondary dark:text-ink-secondary-dark leading-relaxed">${escapeHTML(item.detail)}</div>
            </li>
          `
            )
            .join('')}
        </ul>
      </div>
    `
  ).join('');
}

function renderExperience() {
  const container = document.getElementById('experience-timeline');
  if (!container) return;

  container.innerHTML = EXPERIENCE_DATA.map(
    (exp) => `
      <div class="p-5 sm:p-6 rounded-xl border border-line dark:border-line-dark bg-surface dark:bg-surface-dark">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
          <span class="font-mono text-xs text-accent dark:text-accent-bright">${escapeHTML(exp.period)}</span>
          <span class="px-2 py-0.5 rounded border border-line dark:border-line-dark bg-elevated dark:bg-elevated-dark font-mono text-[11px] text-ink-secondary dark:text-ink-secondary-dark">
            ${escapeHTML(exp.type)}
          </span>
        </div>
        <h3 class="text-base font-semibold text-ink-primary dark:text-ink-primary-dark">${escapeHTML(exp.title)}</h3>
        <p class="text-xs font-mono text-ink-secondary dark:text-ink-secondary-dark mt-0.5">${escapeHTML(exp.organization)}</p>
        <p class="mt-3 text-sm text-ink-secondary dark:text-ink-secondary-dark leading-relaxed">
          ${escapeHTML(exp.summary)}
        </p>
        <ul class="mt-3 space-y-1.5 text-xs sm:text-sm text-ink-secondary dark:text-ink-secondary-dark">
          ${exp.highlights
            .map(
              (h) => `
            <li class="flex items-start gap-2">
              <span class="font-mono text-accent dark:text-accent-bright">&bull;</span>
              <span>${escapeHTML(h)}</span>
            </li>
          `
            )
            .join('')}
        </ul>
      </div>
    `
  ).join('');
}

function renderAllProjects() {
  const grid = document.getElementById('all-projects-grid');
  const countLabel = document.getElementById('projects-count-label');
  const resetBtn = document.getElementById('btn-reset-filters');
  if (!grid) return;

  const query = (document.getElementById('project-search')?.value || '').trim().toLowerCase();
  const category = document.getElementById('filter-category')?.value || 'all';
  const tech = document.getElementById('filter-tech')?.value || 'all';

  const hasActiveFilter = query !== '' || category !== 'all' || tech !== 'all';
  if (resetBtn) {
    resetBtn.classList.toggle('hidden', !hasActiveFilter);
  }

  const filtered = PROJECTS_DATA.filter((project) => {
    const matchesCategory = category === 'all' || project.category === category;
    const matchesTech =
      tech === 'all' ||
      project.stack.some((s) => s.toLowerCase().includes(tech.toLowerCase()));
    const searchableText = [
      project.title,
      project.summary,
      project.challenge,
      project.category,
      project.architecturePattern,
      project.stack.join(' ')
    ]
      .join(' ')
      .toLowerCase();
    const matchesQuery = query === '' || searchableText.includes(query);
    return matchesCategory && matchesTech && matchesQuery;
  });

  if (countLabel) {
    countLabel.textContent = `Showing ${filtered.length} of ${PROJECTS_DATA.length} projects`;
  }

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="p-10 rounded-xl border border-line dark:border-line-dark bg-surface dark:bg-surface-dark text-center">
        <p class="font-mono text-sm text-ink-primary dark:text-ink-primary-dark">No matching projects found.</p>
        <p class="mt-1 text-xs text-ink-secondary dark:text-ink-secondary-dark">Try clearing your search keyword or switching category/technology filters.</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered.map(buildProjectCardHTML).join('');
}

function renderCaseStudy(slug) {
  const container = document.getElementById('case-study-container');
  if (!container) return;

  const projectIndex = PROJECTS_DATA.findIndex((p) => p.slug === slug);
  const project = PROJECTS_DATA[projectIndex];

  if (!project) {
    container.innerHTML = `
      <div class="p-10 rounded-xl border border-line dark:border-line-dark bg-surface dark:bg-surface-dark text-center">
        <p class="font-mono text-sm text-red-500">404 &mdash; Case Study Not Found</p>
        <p class="mt-2 text-sm text-ink-secondary dark:text-ink-secondary-dark">The requested project slug does not exist in the portfolio registry.</p>
        <a href="#projects" data-route="projects" class="inline-flex mt-5 px-4 py-2 rounded-lg bg-ink-primary dark:bg-accent-bright text-white dark:text-canvas-dark text-xs font-semibold">
          Back to Projects Archive
        </a>
      </div>
    `;
    return;
  }

  const cs = project.caseStudy;
  const nextProject = PROJECTS_DATA[(projectIndex + 1) % PROJECTS_DATA.length];

  const stackBadges = project.stack
    .map(
      (tech) =>
        `<span class="px-2.5 py-1 rounded-md border border-line dark:border-line-dark bg-elevated dark:bg-elevated-dark text-xs font-mono text-ink-primary dark:text-ink-primary-dark">${escapeHTML(tech)}</span>`
    )
    .join('');

  container.innerHTML = `
    <!-- Breadcrumb & Back Link -->
    <div class="flex flex-wrap items-center justify-between gap-3 mb-8">
      <div class="flex items-center gap-2 text-xs font-mono text-ink-secondary dark:text-ink-secondary-dark">
        <a href="#home" data-route="home" class="hover:text-ink-primary dark:hover:text-ink-primary-dark transition-colors">Home</a>
        <span>/</span>
        <a href="#projects" data-route="projects" class="hover:text-ink-primary dark:hover:text-ink-primary-dark transition-colors">Projects</a>
        <span>/</span>
        <span class="text-ink-primary dark:text-ink-primary-dark">${escapeHTML(project.slug)}</span>
      </div>
      <a href="#projects" data-route="projects" class="inline-flex items-center gap-1.5 text-xs font-mono text-ink-secondary dark:text-ink-secondary-dark hover:text-accent dark:hover:text-accent-bright transition-colors">
        &larr; All Projects
      </a>
    </div>

    <!-- Case Study Header -->
    <header class="pb-8 border-b border-line dark:border-line-dark">
      <div class="flex flex-wrap items-center gap-2.5 mb-4">
        <span class="px-2.5 py-0.5 rounded-full border text-xs font-mono ${getStatusBadgeClasses(project.statusTone)}">
          Status: ${escapeHTML(project.status)}
        </span>
        <span class="px-2.5 py-0.5 rounded-full border border-line dark:border-line-dark bg-surface dark:bg-surface-dark text-xs font-mono text-ink-secondary dark:text-ink-secondary-dark">
          ${escapeHTML(project.category)}
        </span>
      </div>

      <h1 class="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-ink-primary dark:text-ink-primary-dark">
        ${escapeHTML(project.title)}
      </h1>
      <p class="mt-4 text-base sm:text-lg leading-relaxed text-ink-secondary dark:text-ink-secondary-dark max-w-3xl">
        ${escapeHTML(project.summary)}
      </p>

      <!-- Structured Frontmatter Metadata Grid -->
      <div class="mt-7 grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 rounded-xl border border-line dark:border-line-dark bg-surface dark:bg-surface-dark text-xs font-mono">
        <div>
          <p class="text-ink-secondary dark:text-ink-secondary-dark uppercase text-[10px]">Role</p>
          <p class="mt-1 text-ink-primary dark:text-ink-primary-dark font-medium">${escapeHTML(project.role)}</p>
        </div>
        <div>
          <p class="text-ink-secondary dark:text-ink-secondary-dark uppercase text-[10px]">Timeline</p>
          <p class="mt-1 text-ink-primary dark:text-ink-primary-dark font-medium">${escapeHTML(project.timeline.start)} &mdash; ${escapeHTML(project.timeline.end)}</p>
        </div>
        <div>
          <p class="text-ink-secondary dark:text-ink-secondary-dark uppercase text-[10px]">Architecture</p>
          <p class="mt-1 text-ink-primary dark:text-ink-primary-dark font-medium">${escapeHTML(project.architecturePattern)}</p>
        </div>
        <div>
          <p class="text-ink-secondary dark:text-ink-secondary-dark uppercase text-[10px]">Repository</p>
          <p class="mt-1">
            ${
              project.links.github
                ? `<a href="${escapeHTML(project.links.github)}" target="_blank" rel="noopener noreferrer" class="text-accent dark:text-accent-bright hover:underline">GitHub Repo &nearr;</a>`
                : `<span class="text-ink-secondary dark:text-ink-secondary-dark">Private / Local</span>`
            }
          </p>
        </div>
      </div>

      <div class="mt-5 flex flex-wrap gap-1.5">
        ${stackBadges}
      </div>
    </header>

    <!-- Body Layout: Sticky TOC on Desktop + Full Technical Documentation -->
    <div class="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10">

      <!-- Desktop Sticky Table of Contents -->
      <aside class="hidden lg:block lg:col-span-3">
        <div class="sticky top-24 space-y-2 border-l border-line dark:border-line-dark pl-4">
          <p class="font-mono text-[11px] uppercase tracking-wider text-ink-secondary dark:text-ink-secondary-dark mb-3">
            Case Study Sections
          </p>
          <a href="#cs-overview" class="block text-xs py-1 text-ink-secondary dark:text-ink-secondary-dark hover:text-accent dark:hover:text-accent-bright">01. Overview &amp; Problem</a>
          <a href="#cs-goals" class="block text-xs py-1 text-ink-secondary dark:text-ink-secondary-dark hover:text-accent dark:hover:text-accent-bright">02. Goals &amp; Constraints</a>
          <a href="#cs-architecture" class="block text-xs py-1 text-ink-secondary dark:text-ink-secondary-dark hover:text-accent dark:hover:text-accent-bright">03. Architecture</a>
          <a href="#cs-implementation" class="block text-xs py-1 text-ink-secondary dark:text-ink-secondary-dark hover:text-accent dark:hover:text-accent-bright">04. Implementation &amp; DB</a>
          <a href="#cs-decisions" class="block text-xs py-1 text-ink-secondary dark:text-ink-secondary-dark hover:text-accent dark:hover:text-accent-bright">05. Decisions &amp; Trade-offs</a>
          <a href="#cs-testing" class="block text-xs py-1 text-ink-secondary dark:text-ink-secondary-dark hover:text-accent dark:hover:text-accent-bright">06. Testing &amp; Quality</a>
          <a href="#cs-results" class="block text-xs py-1 text-ink-secondary dark:text-ink-secondary-dark hover:text-accent dark:hover:text-accent-bright">07. Results &amp; Lessons</a>
        </div>
      </aside>

      <!-- Main Documentation Content -->
      <div class="lg:col-span-9 space-y-12">

        <!-- 1. Overview & Problem Statement -->
        <section id="cs-overview" class="space-y-5 scroll-mt-24">
          <div>
            <h2 class="text-xl font-bold tracking-tight">01. Project Overview</h2>
            <p class="mt-3 text-sm sm:text-base leading-relaxed text-ink-secondary dark:text-ink-secondary-dark">
              ${escapeHTML(cs.overview)}
            </p>
          </div>
          <div class="p-5 rounded-xl border border-line dark:border-line-dark bg-surface dark:bg-surface-dark">
            <h3 class="font-mono text-xs uppercase tracking-wider text-accent dark:text-accent-bright mb-2">Problem Statement</h3>
            <p class="text-sm sm:text-base leading-relaxed text-ink-primary dark:text-ink-primary-dark">
              ${escapeHTML(cs.problemStatement)}
            </p>
          </div>
        </section>

        <!-- 2. Goals & Constraints -->
        <section id="cs-goals" class="scroll-mt-24">
          <h2 class="text-xl font-bold tracking-tight mb-4">02. Goals &amp; Constraints</h2>
          <ul class="space-y-2.5">
            ${cs.goalsAndConstraints
              .map(
                (goal) => `
              <li class="flex items-start gap-3 text-sm sm:text-base text-ink-secondary dark:text-ink-secondary-dark">
                <span class="font-mono text-accent dark:text-accent-bright mt-0.5">&rarr;</span>
                <span>${escapeHTML(goal)}</span>
              </li>
            `
              )
              .join('')}
          </ul>
        </section>

        <!-- 3. Architecture Diagram -->
        <section id="cs-architecture" class="scroll-mt-24">
          <h2 class="text-xl font-bold tracking-tight mb-2">03. System Architecture</h2>
          <p class="text-sm text-ink-secondary dark:text-ink-secondary-dark mb-4">
            Pattern: <span class="font-mono text-ink-primary dark:text-ink-primary-dark">${escapeHTML(project.architecturePattern)}</span>
          </p>
          <div class="rounded-xl border border-line dark:border-line-dark bg-surface dark:bg-surface-dark overflow-hidden">
            <div class="px-4 py-2.5 border-b border-line dark:border-line-dark bg-elevated/60 dark:bg-elevated-dark/60 flex items-center justify-between text-xs font-mono text-ink-secondary dark:text-ink-secondary-dark">
              <span>architecture-overview.txt</span>
              <span>Request Flow</span>
            </div>
            <pre class="p-5 overflow-x-auto text-xs sm:text-sm font-mono leading-relaxed text-ink-primary dark:text-accent-bright/95"><code>${escapeHTML(cs.architectureDiagram)}</code></pre>
          </div>
        </section>

        <!-- 4. Technical Implementation & Database Design -->
        <section id="cs-implementation" class="space-y-6 scroll-mt-24">
          <div>
            <h2 class="text-xl font-bold tracking-tight mb-3">04. Technical Implementation</h2>
            <p class="text-sm sm:text-base leading-relaxed text-ink-secondary dark:text-ink-secondary-dark">
              ${escapeHTML(cs.technicalImplementation.description)}
            </p>

            <div class="mt-4 rounded-xl border border-line dark:border-line-dark bg-surface dark:bg-surface-dark overflow-hidden">
              <div class="px-4 py-2.5 border-b border-line dark:border-line-dark bg-elevated/60 dark:bg-elevated-dark/60 text-xs font-mono text-ink-secondary dark:text-ink-secondary-dark">
                ${escapeHTML(cs.technicalImplementation.codeTitle)}
              </div>
              <pre class="p-4 sm:p-5 overflow-x-auto text-xs font-mono leading-relaxed text-ink-primary dark:text-ink-primary-dark"><code>${escapeHTML(cs.technicalImplementation.codeSnippet)}</code></pre>
            </div>
          </div>

          <!-- Database Design -->
          <div>
            <h3 class="text-lg font-semibold tracking-tight mb-3">Database Design</h3>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              ${cs.databaseDesign
                .map(
                  (db) => `
                <div class="p-4 rounded-xl border border-line dark:border-line-dark bg-surface dark:bg-surface-dark">
                  <p class="font-mono text-xs font-semibold text-accent dark:text-accent-bright">${escapeHTML(db.table)}</p>
                  <p class="mt-1.5 text-xs sm:text-sm text-ink-secondary dark:text-ink-secondary-dark leading-relaxed">${escapeHTML(db.purpose)}</p>
                </div>
              `
                )
                .join('')}
            </div>
          </div>
        </section>

        <!-- 5. Engineering Decisions & Trade-offs -->
        <section id="cs-decisions" class="space-y-6 scroll-mt-24">
          <div>
            <h2 class="text-xl font-bold tracking-tight mb-4">05. Engineering Decisions</h2>
            <div class="space-y-3">
              ${cs.engineeringDecisions
                .map(
                  (dec) => `
                <div class="p-4 sm:p-5 rounded-xl border border-line dark:border-line-dark bg-surface dark:bg-surface-dark">
                  <h3 class="text-sm sm:text-base font-semibold text-ink-primary dark:text-ink-primary-dark">${escapeHTML(dec.title)}</h3>
                  <p class="mt-1.5 text-sm text-ink-secondary dark:text-ink-secondary-dark leading-relaxed">${escapeHTML(dec.rationale)}</p>
                </div>
              `
                )
                .join('')}
            </div>
          </div>

          <!-- Trade-offs Table -->
          <div>
            <h3 class="text-lg font-semibold tracking-tight mb-3">Trade-offs Analysis</h3>
            <div class="overflow-x-auto rounded-xl border border-line dark:border-line-dark">
              <table class="w-full text-left border-collapse text-xs sm:text-sm">
                <thead class="bg-elevated dark:bg-elevated-dark font-mono text-xs text-ink-secondary dark:text-ink-secondary-dark">
                  <tr>
                    <th class="px-4 py-3 border-b border-line dark:border-line-dark">Decision</th>
                    <th class="px-4 py-3 border-b border-line dark:border-line-dark">Benefit</th>
                    <th class="px-4 py-3 border-b border-line dark:border-line-dark">Trade-off</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-line dark:divide-line-dark bg-surface dark:bg-surface-dark">
                  ${cs.tradeOffs
                    .map(
                      (row) => `
                    <tr>
                      <td class="px-4 py-3 font-mono font-medium text-ink-primary dark:text-ink-primary-dark align-top">${escapeHTML(row.decision)}</td>
                      <td class="px-4 py-3 text-ink-secondary dark:text-ink-secondary-dark align-top">${escapeHTML(row.benefit)}</td>
                      <td class="px-4 py-3 text-ink-secondary dark:text-ink-secondary-dark align-top">${escapeHTML(row.tradeoff)}</td>
                    </tr>
                  `
                    )
                    .join('')}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <!-- 6. Testing & Quality -->
        <section id="cs-testing" class="scroll-mt-24">
          <h2 class="text-xl font-bold tracking-tight mb-4">06. Testing &amp; Quality Strategy</h2>
          <div class="p-5 rounded-xl border border-line dark:border-line-dark bg-surface dark:bg-surface-dark">
            <ul class="space-y-2.5 text-sm text-ink-secondary dark:text-ink-secondary-dark">
              ${cs.testingAndQuality
                .map(
                  (item) => `
                <li class="flex items-start gap-2.5">
                  <span class="font-mono text-accent dark:text-accent-bright">[✓]</span>
                  <span>${escapeHTML(item)}</span>
                </li>
              `
                )
                .join('')}
            </ul>
          </div>
        </section>

        <!-- 7. Results & Lessons Learned -->
        <section id="cs-results" class="space-y-5 scroll-mt-24">
          <h2 class="text-xl font-bold tracking-tight">07. Results &amp; Lessons Learned</h2>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="p-5 rounded-xl border border-line dark:border-line-dark bg-surface dark:bg-surface-dark">
              <h3 class="font-mono text-xs uppercase tracking-wider text-accent dark:text-accent-bright mb-2">Current State &amp; Impact</h3>
              <p class="text-sm leading-relaxed text-ink-secondary dark:text-ink-secondary-dark">
                ${escapeHTML(cs.resultsAndImpact)}
              </p>
            </div>
            <div class="p-5 rounded-xl border border-line dark:border-line-dark bg-surface dark:bg-surface-dark">
              <h3 class="font-mono text-xs uppercase tracking-wider text-accent dark:text-accent-bright mb-2">Lessons Learned</h3>
              <p class="text-sm leading-relaxed text-ink-secondary dark:text-ink-secondary-dark">
                ${escapeHTML(cs.lessonsLearned)}
              </p>
            </div>
          </div>
        </section>

        <!-- Next Case Study Footer Navigation -->
        <div class="pt-8 border-t border-line dark:border-line-dark flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <a href="#projects" data-route="projects" class="inline-flex items-center gap-2 text-sm font-mono text-ink-secondary dark:text-ink-secondary-dark hover:text-ink-primary dark:hover:text-ink-primary-dark">
            &larr; Back to All Projects
          </a>
          <a
            href="#project/${escapeHTML(nextProject.slug)}"
            data-project-slug="${escapeHTML(nextProject.slug)}"
            class="inline-flex items-center justify-between sm:justify-end gap-3 px-4 py-3 rounded-xl border border-line dark:border-line-dark bg-surface dark:bg-surface-dark hover:border-accent-bright transition-colors"
          >
            <div class="text-left sm:text-right">
              <p class="font-mono text-[10px] uppercase text-ink-secondary dark:text-ink-secondary-dark">Next Case Study</p>
              <p class="text-sm font-semibold text-ink-primary dark:text-ink-primary-dark">${escapeHTML(nextProject.title)}</p>
            </div>
            <span class="font-mono text-accent dark:text-accent-bright">&rarr;</span>
          </a>
        </div>

      </div>
    </div>
  `;
}

const views = {
  home: document.getElementById('view-home'),
  projects: document.getElementById('view-projects'),
  detail: document.getElementById('view-project-detail')
};

function setActiveNavState(activeKey) {
  document.querySelectorAll('.nav-link, .mobile-nav-link').forEach((link) => {
    const isMatch = link.getAttribute('data-nav') === activeKey;
    link.classList.toggle('text-ink-primary', isMatch);
    link.classList.toggle('dark:text-accent-bright', isMatch);
    link.classList.toggle('bg-elevated/70', isMatch);
    link.classList.toggle('dark:bg-elevated-dark', isMatch);
  });
}

function showOnlyView(viewName) {
  Object.entries(views).forEach(([key, el]) => {
    if (!el) return;
    el.classList.toggle('hidden', key !== viewName);
  });
}

function handleRouteChange() {
  const hash = window.location.hash || '#home';

  if (hash.startsWith('#project/')) {
    const slug = hash.replace('#project/', '').trim();
    renderCaseStudy(slug);
    showOnlyView('detail');
    setActiveNavState('projects');
    window.scrollTo({ top: 0, behavior: 'instant' });
    return;
  }

  if (hash.startsWith('#cs-') && !views.detail.classList.contains('hidden')) {
    const targetEl = document.querySelector(hash);
    if (targetEl) targetEl.scrollIntoView({ behavior: 'smooth' });
    return;
  }

  if (hash === '#projects') {
    renderAllProjects();
    showOnlyView('projects');
    setActiveNavState('projects');
    window.scrollTo({ top: 0, behavior: 'instant' });
    return;
  }

  showOnlyView('home');
  if (hash === '#about') {
    setActiveNavState('about');
  } else if (hash === '#contact') {
    setActiveNavState('contact');
  } else {
    setActiveNavState('home');
  }

  if (hash === '#home' || hash === '') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } else {
    const section = document.querySelector(hash);
    if (section) {
      setTimeout(() => section.scrollIntoView({ behavior: 'smooth' }), 20);
    }
  }
}

function initThemeToggle() {
  const btn = document.getElementById('theme-toggle');
  if (!btn) return;

  btn.addEventListener('click', () => {
    const isDark = document.documentElement.classList.toggle('dark');
    try {
      localStorage.setItem('rizkyyullah-theme', isDark ? 'dark' : 'light');
    } catch (e) {
      console.log(`Error in line 1041 : ${e}`)
    }
    showToast(isDark ? 'Dark theme enabled' : 'Light theme enabled', 'info');
  });
}

function initMobileMenu() {
  const btn = document.getElementById('mobile-menu-btn');
  const menu = document.getElementById('mobile-menu');
  const iconOpen = document.getElementById('icon-menu-open');
  const iconClose = document.getElementById('icon-menu-close');
  if (!btn || !menu) return;

  const setOpen = (isOpen) => {
    menu.classList.toggle('hidden', !isOpen);
    iconOpen.classList.toggle('hidden', isOpen);
    iconClose.classList.toggle('hidden', !isOpen);
    btn.setAttribute('aria-expanded', String(isOpen));
  };

  btn.addEventListener('click', () => {
    const currentlyHidden = menu.classList.contains('hidden');
    setOpen(currentlyHidden);
  });

  menu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });
}

function initResumeModal() {
  const modal = document.getElementById('resume-modal');
  const openBtn = document.getElementById('btn-open-resume');
  const closeBtn = document.getElementById('btn-close-resume');
  const printBtn = document.getElementById('btn-print-resume');
  if (!modal || !openBtn) return;

  const openModal = () => {
    modal.classList.remove('hidden');
    document.body.classList.add('overflow-hidden');
  };
  const closeModal = () => {
    modal.classList.add('hidden');
    document.body.classList.remove('overflow-hidden');
  };

  openBtn.addEventListener('click', openModal);
  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (printBtn) {
    printBtn.addEventListener('click', () => {
      window.print();
    });
  }

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
      closeModal();
    }
  });
}

const CONTACT_CONFIG = {
  formspreeId: 'mqpbzded',
  recipientEmail: 'rizkyyullah.dev@gmail.com',
  timeoutMs: 10000,
  cooldownMs: 30000
};

function buildMailtoFallbackURL({ name, email, subject, message }) {
  const bodyLines = [
    `From: ${name} (${email})`,
    '',
    message
  ].join('\n');
  return `mailto:${encodeURIComponent(CONTACT_CONFIG.recipientEmail)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines)}`;
}

function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const fields = {
    name: document.getElementById('contact-name'),
    email: document.getElementById('contact-email'),
    subject: document.getElementById('contact-subject'),
    message: document.getElementById('contact-message'),
    gotcha: document.getElementById('contact-gotcha')
  };

  const errors = {
    name: document.getElementById('error-name'),
    email: document.getElementById('error-email'),
    subject: document.getElementById('error-subject'),
    message: document.getElementById('error-message')
  };

  const charCounter = document.getElementById('message-char-count');
  const statusBox = document.getElementById('form-status');
  const submitBtn = document.getElementById('btn-submit-contact');
  const submitText = document.getElementById('submit-btn-text');
  const spinner = document.getElementById('submit-spinner');

  let lastSubmittedAt = 0;

  fields.message.addEventListener('input', () => {
    charCounter.textContent = `${fields.message.value.length} / 1500`;
  });

  const showFieldError = (key, msg) => {
    if (!errors[key]) return;
    errors[key].textContent = msg;
    errors[key].classList.remove('hidden');
    fields[key].classList.add('border-red-500');
  };

  const clearFieldErrors = () => {
    Object.keys(errors).forEach((key) => {
      errors[key].textContent = '';
      errors[key].classList.add('hidden');
      fields[key].classList.remove('border-red-500');
    });
  };

  const setStatusBanner = (msg, isError, fallbackMailtoHref = '') => {
    statusBox.classList.remove(
      'hidden',
      'border-red-500/40',
      'bg-red-500/10',
      'text-red-600',
      'dark:text-red-400',
      'border-accent/40',
      'dark:border-accent-bright/40',
      'bg-accent/10',
      'dark:bg-accent-bright/10',
      'text-accent',
      'dark:text-accent-bright'
    );

    if (isError) {
      statusBox.classList.add('border-red-500/40', 'bg-red-500/10', 'text-red-600', 'dark:text-red-400');
    } else {
      statusBox.classList.add(
        'border-accent/40',
        'dark:border-accent-bright/40',
        'bg-accent/10',
        'dark:bg-accent-bright/10',
        'text-accent',
        'dark:text-accent-bright'
      );
    }

    statusBox.innerHTML = '';
    const textEl = document.createElement('p');
    textEl.textContent = msg;
    statusBox.appendChild(textEl);

    if (fallbackMailtoHref) {
      const link = document.createElement('a');
      link.href = fallbackMailtoHref;
      link.className = 'inline-flex items-center gap-1.5 mt-2.5 px-3 py-1.5 rounded-md border border-current text-xs font-mono font-medium hover:opacity-80 transition-opacity';
      link.textContent = `Open in Email Client (${CONTACT_CONFIG.recipientEmail}) →`;
      statusBox.appendChild(link);
    }
  };

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    clearFieldErrors();
    statusBox.classList.add('hidden');

    if (fields.gotcha && fields.gotcha.value.trim() !== '') {
      form.reset();
      charCounter.textContent = '0 / 1500';
      setStatusBanner('Thank you! Your message has been received.', false);
      return;
    }

    const now = Date.now();
    const remainingMs = CONTACT_CONFIG.cooldownMs - (now - lastSubmittedAt);
    if (lastSubmittedAt > 0 && remainingMs > 0) {
      const seconds = Math.ceil(remainingMs / 1000);
      setStatusBanner(`Please wait ${seconds}s before sending another message.`, true);
      return;
    }

    const nameVal = fields.name.value.trim();
    const emailVal = fields.email.value.trim();
    const subjectVal = fields.subject.value.trim();
    const messageVal = fields.message.value.trim();

    let isValid = true;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (nameVal.length < 2) {
      showFieldError('name', 'Please enter your name (at least 2 characters).');
      isValid = false;
    }
    if (!emailRegex.test(emailVal)) {
      showFieldError('email', 'Please provide a valid email address.');
      isValid = false;
    }
    if (subjectVal.length < 3) {
      showFieldError('subject', 'Please include a brief subject.');
      isValid = false;
    }
    if (messageVal.length < 10) {
      showFieldError('message', 'Please write a message of at least 10 characters.');
      isValid = false;
    }

    if (!isValid) {
      setStatusBanner('Please review the highlighted fields before sending.', true);
      return;
    }

    submitBtn.disabled = true;
    submitText.textContent = 'Sending...';
    spinner.classList.remove('hidden');

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), CONTACT_CONFIG.timeoutMs);

    try {
      const useFormspree = Boolean(CONTACT_CONFIG.formspreeId && CONTACT_CONFIG.formspreeId.trim());
      const endpoint = useFormspree
        ? `https://formspree.io/f/${encodeURIComponent(CONTACT_CONFIG.formspreeId.trim())}`
        : `https://formsubmit.co/ajax/${encodeURIComponent(CONTACT_CONFIG.recipientEmail)}`;

      const payload = useFormspree
        ? {
            name: nameVal,
            email: emailVal,
            subject: subjectVal,
            _subject: `[Portfolio] ${subjectVal}`,
            message: messageVal
          }
        : {
            name: nameVal,
            email: emailVal,
            subject: subjectVal,
            _subject: `[Portfolio] ${subjectVal}`,
            message: messageVal,
            _template: 'table',
            _captcha: 'false'
          };

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(payload),
        signal: controller.signal
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok || data.success === 'false' || data.success === false) {
        const serverMsg =
          (Array.isArray(data.errors) && data.errors.map((e) => e.message).join(', ')) ||
          data.message ||
          `Email service returned HTTP ${response.status}`;
        throw new Error(serverMsg);
      }

      lastSubmittedAt = Date.now();
      form.reset();
      charCounter.textContent = '0 / 1500';
      setStatusBanner(
        `Message sent! Thank you, ${nameVal} — I've received your inquiry and will reply to ${emailVal}.`,
        false
      );
      showToast('Email sent successfully', 'success');
    } catch (err) {
      const isTimeout = err && err.name === 'AbortError';
      const fallbackHref = buildMailtoFallbackURL({
        name: nameVal,
        email: emailVal,
        subject: subjectVal,
        message: messageVal
      });
      const errorMessage = isTimeout
        ? 'The request timed out while reaching the email service. You can send your message directly using your email client below:'
        : `Could not deliver automatically (${err.message || 'network error'}). You can send your drafted message directly via email:`;

      setStatusBanner(errorMessage, true, fallbackHref);
      showToast('Delivery failed — email fallback ready', 'error');
    } finally {
      clearTimeout(timeoutId);
      submitBtn.disabled = false;
      submitText.textContent = 'Send Message';
      spinner.classList.add('hidden');
    }
  });
}

function initApp() {
  const yearEl = document.getElementById('current-year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  renderFeaturedProjects();
  renderEngineeringStack();
  renderExperience();
  renderAllProjects();

  initThemeToggle();
  initMobileMenu();
  initResumeModal();
  initContactForm();

  const copyEmailBtn = document.getElementById('btn-copy-email');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', () => {
      copyTextToClipboard(copyEmailBtn.getAttribute('data-copy') || 'rizkyyullah.dev@gmail.com');
    });
  }

  const searchInput = document.getElementById('project-search');
  const categorySelect = document.getElementById('filter-category');
  const techSelect = document.getElementById('filter-tech');
  const resetFiltersBtn = document.getElementById('btn-reset-filters');

  if (searchInput) searchInput.addEventListener('input', renderAllProjects);
  if (categorySelect) categorySelect.addEventListener('change', renderAllProjects);
  if (techSelect) techSelect.addEventListener('change', renderAllProjects);
  if (resetFiltersBtn) {
    resetFiltersBtn.addEventListener('click', () => {
      if (searchInput) searchInput.value = '';
      if (categorySelect) categorySelect.value = 'all';
      if (techSelect) techSelect.value = 'all';
      renderAllProjects();
    });
  }

  window.addEventListener('hashchange', handleRouteChange);

  handleRouteChange();
}

document.addEventListener('DOMContentLoaded', initApp);