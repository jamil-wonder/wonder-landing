# Route Inventory (English, en-locale)

Discovered from sitemap.xml (376 total URLs, 284 English after stripping /fr).

| ID | Route | Template | Discovered | Impl |
|---|---|---|---|---|
| P-001 | `/` | homepage | sitemap+nav | ✅ full rebuild |
| P-002 | `/pricing` | pricing | sitemap+nav | ✅ template |
| P-003 | `/about` | about | sitemap+footer | ✅ template |
| P-004 | `/success-stories` | story-list | sitemap+nav | ✅ template |
| P-005 | `/success-stories/$slug` | story-detail | sitemap | ✅ template + 3 samples |
| P-006 | `/integrations` | integrations-list | sitemap+footer | ✅ template |
| P-007 | `/integrations/$slug` | integration-detail | sitemap | ✅ template + 5 samples |
| P-008 | `/solutions/$slug` | solution | sitemap+nav | ✅ template + 4 samples |
| P-009 | `/blog` | blog-list | sitemap+footer | ✅ template |
| P-010 | `/blog/$slug` | blog-article | sitemap (~163) | ✅ template |
| P-011 | `/tools` | tools-list | sitemap+footer | ✅ template + 6 samples |
| P-012 | `/seo-for` | seo-for-index | sitemap | ✅ template |
| P-013 | `/seo-for/$slug` | seo-for-landing | sitemap (~100) | ✅ template |

Excluded: `/fr/*` (French locale — mirror of English tree, not built in this pass), authenticated dashboard (private), external checkout.
