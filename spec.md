# Quick Fire Industry

## Current State
- Full marketing website with Hero, About, Products, Capabilities, WhyUs, Testimonials, Contact, Header, Footer sections
- Backend has: submitContactForm, getAllContactSubmissions (password-protected), updateCompanyInfo, getCompanyInfo, recordPageVisit, getPageVisitCount
- Admin password hardcoded as "QFSPassword123!" in backend
- No dedicated admin panel UI exists
- Testimonials and product descriptions are hardcoded in frontend only

## Requested Changes (Diff)

### Add
- Admin login page at `/admin` route (username + password fields)
- Admin dashboard with 4 tabs: Contact Submissions, Product Descriptions, Company Info, Testimonials
- Backend: adminLogin function that validates credentials and returns a session token
- Backend: getAdminSession / validateAdminSession for session management
- Backend: updateProductDescription(adminToken, productId, name, description, tag) for editing product descriptions
- Backend: getProductDescriptions to return all product descriptions (initially seeded with defaults)
- Backend: addTestimonial, updateTestimonial, deleteTestimonial (admin-only with token)
- Backend: getTestimonials (public) to return all testimonials
- Backend: updateCompanyInfo updated to use admin token instead of password
- Backend: getAllContactSubmissions updated to use admin token
- Backend: markSubmissionRead(adminToken, index) to mark a contact submission as read
- ContactSubmission type extended with `isRead: Bool` field
- Product type stored in backend with id, name, description, tag fields (seeded with 6 defaults)
- Testimonial type stored in backend with id, name, title, company, quote, rating, initial fields (seeded with 3 defaults)
- Admin credentials stored in backend: username "admin", password "QuickFire2024!" (hashed via simple approach)
- Session token stored in stable var with expiry
- Frontend: React Router with `/` (main site) and `/admin` (admin panel) routes
- Frontend: AdminLogin page component
- Frontend: AdminDashboard with tabs for Submissions, Products, Company Info, Testimonials
- Frontend: Products and Testimonials sections in main site refactored to fetch from backend instead of hardcoded data
- Frontend: Admin context/state for storing session token (localStorage)

### Modify
- Products section: fetch product list from backend instead of hardcoded array
- Testimonials section: fetch testimonials from backend instead of hardcoded array
- Contact section: contact submissions now have isRead field
- useQueries.ts: add new query/mutation hooks for all new backend methods

### Remove
- Hardcoded password check in getAllContactSubmissions (replaced with token-based auth)
- Hardcoded password check in updateCompanyInfo (replaced with token-based auth)

## Implementation Plan
1. Regenerate Motoko backend with:
   - Admin authentication (adminLogin returns token, validateAdminToken helper)
   - Stable storage for products (6 seeded), testimonials (3 seeded), contact submissions (with isRead)
   - Admin-protected CRUD for products (update only - fixed catalog), testimonials (add/update/delete), company info
   - Public queries: getProductDescriptions, getTestimonials, getCompanyInfo, getPageVisitCount
   - Mark submission as read: markSubmissionRead(token, index)
2. Build frontend:
   - Add React Router; `/` renders existing site, `/admin` renders admin panel
   - AdminLogin page: username/password form, calls adminLogin, stores token in localStorage
   - AdminDashboard: protected route, 4-tab layout
     - Submissions tab: table of all submissions, read/unread badge, timestamp
     - Products tab: editable cards for each product (name, description, tag)
     - Company Info tab: form to edit address, phone, email
     - Testimonials tab: list with add/edit/delete modals
   - Products and Testimonials public components refactored to useQuery from backend
   - New hooks in useQueries.ts for all new backend functions
