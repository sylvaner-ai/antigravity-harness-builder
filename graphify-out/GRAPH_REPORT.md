# Graph Report - antigravity-harness-builder  (2026-12-09)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 1120 nodes · 2813 edges · 74 communities (60 shown, 14 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 37 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `519efe77`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- getDb
- audit-extractor.ts
- catalog-fixture.ts
- antigravity-adapter/schema.ts
- app
- exporter.ts
- test
- 0000_talented_squirrel_girl.sql
- component-classifier.ts
- gemini-adapter.ts
- source-registry.ts
- compilerOptions
- builder.ts
- auth-hardening.test.ts
- catalog-service.ts
- upgrade-plan.ts
- dependencies
- project-profile/schema.ts
- catalog-builder.ts
- runner.ts
- postgres
- steps
- templates.ts
- context-governance.test.ts
- engine.ts
- ProjectProfile
- devDependencies
- bench-antigravity.mts
- selection-engine/schema.ts
- selftest-pack.test.ts
- orchestration-generator.ts
- scenarios.ts
- vitest
- package.json
- scripts
- golden-dataset.test.ts
- catalog-sources.ts
- SelectionEngine
- multi-source-slots.test.ts
- tar-extractor.ts
- ref_node_path
- content-safety.ts
- upload-limits.ts
- next-env.d.ts
- BenchScenario
- drizzle-kit
- proxy.ts
- 0005_dry_mandarin.sql
- postcss@^8.5.3
- tailwindcss@^3.4.17
- @types/react-dom@^19.0.4
- "catalog_components"
- "catalog_syncs"
- 0002_wooden_midnight.sql
- 0003_flippant_tana_nile.sql
- 0006_catalogue_noms_neutres.sql
- postcss.config.js
- tailwind.config.js
- .selectComponents
- StepExportPage
- CatalogCandidateInput
- 0005_dry_mandarin.sql
- autoprefixer@^10.4.20
- esbuild@^0.28.2
- postcss@^8.5.3
- @types/pg@^8.11.11

## God Nodes (most connected - your core abstractions)
1. `getDb()` - 51 edges
2. `AuthService` - 44 edges
3. `next` - 37 edges
4. `vitest` - 36 edges
5. `ProjectProfile` - 32 edges
6. `drizzle-orm` - 29 edges
7. `buildDeterministicHarnessPackage()` - 28 edges
8. `requireAuthUser()` - 27 edges
9. `compilerOptions` - 24 edges
10. `extractHeuristicProjectProfile()` - 19 edges

## Surprising Connections (you probably didn't know these)
- `snapshots` --calls--> `extractTarGzTextFilesInMemory()`  [EXTRACTED]
  scripts/build-selection-fixtures.mts → src/modules/catalog/tar-extractor.ts
- `adapterWithClient()` --calls--> `GeminiLLMAdapter`  [EXTRACTED]
  tests/llm-limits.test.ts → src/modules/llm-gateway/gemini-adapter.ts
- `main()` --calls--> `AuthService`  [EXTRACTED]
  scripts/create-user.ts → src/modules/auth/auth-service.ts
- `runSelection()` --calls--> `SelectionEngine`  [EXTRACTED]
  tests/support/catalog-fixture.ts → src/modules/selection-engine/engine.ts
- `profileFor()` --calls--> `extractHeuristicProjectProfile()`  [EXTRACTED]
  tests/support/catalog-fixture.ts → src/modules/project-profile/heuristic-extractor.ts

## Import Cycles
- None detected.

## Communities (74 total, 14 thin omitted)

### Community 0 - "getDb"
Cohesion: 0.10
Nodes (31): resolveFileValidationTier(), validatePackagePathSafety(), GENERATOR_REPOSITORY_URL, buildDeterministicHarnessPackage(), DETERMINISTIC_ZIP_MTIME, verifyGeneratedZipIntegrity(), DeterministicPackageInputSchema, HarnessManifestSchema (+23 more)

### Community 1 - "audit-extractor.ts"
Cohesion: 0.08
Nodes (35): ALLOWED_TOOLS_SET, ModelTranslationResult, ToolTranslationResult, translateModelToAntigravity(), ANTIGRAVITY_ALLOWED_SUBAGENT_TOOLS, AntigravityRuleFrontmatterSchema, AntigravitySkillFrontmatter, AntigravitySkillFrontmatterSchema (+27 more)

### Community 2 - "catalog-fixture.ts"
Cohesion: 0.06
Nodes (34): name, name, build, container_name, depends_on, environment, healthcheck, ports (+26 more)

### Community 3 - "antigravity-adapter/schema.ts"
Cohesion: 0.06
Nodes (31): DATABASE_URL, GITHUB_TOKEN, POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, RUN_LIVE_GITHUB_TESTS, jobs, test (+23 more)

### Community 4 - "app"
Cohesion: 0.10
Nodes (22): "ecc_components", ecc_components_sync_external_idx, ecc_components_sync_kind_idx, "ecc_syncs", ecc_syncs_active_idx, "generated_artifacts", generated_artifacts_generation_id_idx, "harness_generations" (+14 more)

### Community 5 - "exporter.ts"
Cohesion: 0.14
Nodes (16): zod@^4.6.7, zod, GeminiLLMAdapter, normalizeProfileJson(), ensureTraceable(), mapTraceableList(), estimateTokens(), LlmLimits (+8 more)

### Community 6 - "test"
Cohesion: 0.16
Nodes (22): vitest, adaptAgentMarkdown(), sanitizeClaudeSpecificReferences(), serializeAntigravitySkill(), serializeAntigravitySubagent(), splitMarkdownFrontmatter(), translateToolsToAntigravity(), validateRulesAndContextBudget() (+14 more)

### Community 7 - "0000_talented_squirrel_girl.sql"
Cohesion: 0.08
Nodes (28): CURATED_SOURCE_PRIORITY, UNKNOWN_SOURCE_PRIORITY, BACKEND_TECH, classifyComponent(), classifyEccLike(), CLOUDFLARE_SKILLS, COMMON_RULE_TIERS, CURATED (+20 more)

### Community 8 - "component-classifier.ts"
Cohesion: 0.13
Nodes (14): nextConfig, next, dynamic, GET(), POST(), POST(), POST(), UserSession (+6 more)

### Community 9 - "gemini-adapter.ts"
Cohesion: 0.15
Nodes (24): adaptSourceContent(), buildModuleIndex(), buildMultiSourceCatalog(), findModule(), issue(), SourceBuildReport, SourceSnapshot, authorFromCopyright() (+16 more)

### Community 10 - "source-registry.ts"
Cohesion: 0.07
Nodes (26): compilerOptions, allowJs, esModuleInterop, forceConsistentCasingInFileNames, incremental, isolatedModules, jsx, lib (+18 more)

### Community 11 - "compilerOptions"
Cohesion: 0.14
Nodes (20): catalog, LANGUAGE_PREFIXES, selectionFor(), active, CATALOG_FIXTURE_PATH, fixtureExists(), FIXTURES_DIR, GOLDEN_DIR (+12 more)

### Community 12 - "builder.ts"
Cohesion: 0.20
Nodes (10): drizzle-orm, GET(), closeDbPool(), getDatabaseUrl(), getDbPool(), runMigrations(), projects, users (+2 more)

### Community 13 - "auth-hardening.test.ts"
Cohesion: 0.12
Nodes (22): cleanInline(), collectSectionBullets(), COMPLIANCE, DATABASES, detect(), detectApiStyle(), Detector, detectWcag() (+14 more)

### Community 14 - "catalog-service.ts"
Cohesion: 0.17
Nodes (14): ActionSchema, DELETE(), PATCH(), NewSourceSchema, POST(), POST(), adminAction(), sanitizeErrorMessage() (+6 more)

### Community 15 - "upgrade-plan.ts"
Cohesion: 0.27
Nodes (16): GET(), POST(), POST(), POST(), GET(), POST(), DELETE(), GET() (+8 more)

### Community 16 - "dependencies"
Cohesion: 0.20
Nodes (16): GET(), GET(), generatedArtifacts, harnessGenerations, installLinks, compactManifest(), compactSourcesDoc(), filesForProjectInstall() (+8 more)

### Community 17 - "project-profile/schema.ts"
Cohesion: 0.12
Nodes (20): AntigravityRuleFrontmatter, ComponentOriginStatusSchema, ValidationIssueSchema, HarnessBuilderOptions, CatalogReference, CatalogReferenceSchema, CatalogSourceReferenceSchema, DeterministicPackageInput (+12 more)

### Community 18 - "catalog-builder.ts"
Cohesion: 0.17
Nodes (17): provenanceOf(), ALWAYS_ON_BUDGET_BYTES, AlwaysOnBudgetResult, clip(), convertGlobRulesToModelDecision(), enforceAlwaysOnBudget(), GLOB_DESCRIPTION_MAX, isProtected() (+9 more)

### Community 19 - "runner.ts"
Cohesion: 0.17
Nodes (18): GET(), catalogComponents, catalogSources, catalogSyncs, sessions, CatalogSourceCategory, CatalogSourceRole, activeCatalogKeys() (+10 more)

### Community 20 - "postgres"
Cohesion: 0.10
Nodes (20): dependencies, drizzle-orm@^0.45.4, fflate@^0.8.2, @google/genai@^2.32.0, isomorphic-dompurify@^2.21.0, js-yaml@^4.1.0, lucide-react@^1.64.0, mammoth@^1.9.0 (+12 more)

### Community 21 - "steps"
Cohesion: 0.12
Nodes (18): inferRecommendedModelEffortPair(), serializeAntigravityRule(), AntigravitySurfaceSchema, ReasoningEffortTierSchema, RecommendedModelTierSchema, renderModelEffortGovernanceRuleBody(), synthesizeProjectCustomComponents(), ComponentKindSchema (+10 more)

### Community 22 - "templates.ts"
Cohesion: 0.16
Nodes (17): ComponentClassification, Methodology, SlotTier, CANONICAL_LANG_MAP, CLASSIFIED_CAPS, containsWord(), escapeRegExp(), KNOWN_EXCLUSIVE_TECH (+9 more)

### Community 23 - "context-governance.test.ts"
Cohesion: 0.11
Nodes (18): POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, interval, retries, test, timeout, container_name (+10 more)

### Community 24 - "engine.ts"
Cohesion: 0.11
Nodes (18): GRAPHIFY_FORCE, jobs, update-graph, name, on, push, permissions, contents (+10 more)

### Community 25 - "ProjectProfile"
Cohesion: 0.18
Nodes (7): POST(), extractDocumentText(), ExtractedDocumentResult, sanitizeTextForPromptSafety(), validateAndDetectMimeType(), LocalDiskStorage, StoragePort

### Community 26 - "devDependencies"
Cohesion: 0.24
Nodes (9): ANTIGRAVITY_LIMITS, ANTIGRAVITY_MUTATION_TOOLS, AuditBundleIngestion, BuiltHarnessPackage, ProjectProfile, SelectionResult, EvaluationAxisResult, GoldenDatasetEvaluationReport (+1 more)

### Community 27 - "bench-antigravity.mts"
Cohesion: 0.16
Nodes (12): DocumentItem, StepImportPage(), handleAuditFileUpload(), handleFileUpload(), handleIngestAuditText(), loadProjectData(), NewProjectPage(), handleAuditTextChange() (+4 more)

### Community 28 - "selection-engine/schema.ts"
Cohesion: 0.14
Nodes (7): FileItem, StepPreviewPage(), StepProfilePage(), StepNavigation(), StepNavigationProps, STEPS, AUDIT_MISSING_FEATURES_ID

### Community 29 - "selftest-pack.test.ts"
Cohesion: 0.12
Nodes (15): ConfidenceLevel, ConfidenceLevelSchema, DesignSystemProfile, DesignSystemProfileSchema, EpistemicStatus, EpistemicStatusSchema, FeatureSpecification, FeatureSpecificationSchema (+7 more)

### Community 30 - "orchestration-generator.ts"
Cohesion: 0.12
Nodes (16): devDependencies, drizzle-kit@^0.31.11, tailwindcss@^3.4.17, tsx@^4.19.3, @types/js-yaml@^4.0.9, @types/node@^22.13.0, @types/react@^19.0.10, typescript@^5.8.2 (+8 more)

### Community 31 - "scenarios.ts"
Cohesion: 0.17
Nodes (13): randomNonce(), renderSelfTestGuide(), renderSelfTestScript(), SELFTEST_ALLOWED_PATH, SELFTEST_NONCE_PATTERN, SelfTestFile, SelfTestPack, SelfTestProbe (+5 more)

### Community 32 - "vitest"
Cohesion: 0.19
Nodes (5): CatalogFetcher, CatalogService, downloadRepositoryTarball(), skill(), buildSyntheticTarGz()

### Community 33 - "package.json"
Cohesion: 0.22
Nodes (15): AnalysisSummary(), callApi(), CatalogAdminPage(), addSource(), load(), run(), sourceAction(), synchronize() (+7 more)

### Community 34 - "scripts"
Cohesion: 0.17
Nodes (13): AgyResult, BenchOptions, copyProject(), flattenNumbers(), fmt(), IGNORED_TOP_DIRS, mean(), parseConfig() (+5 more)

### Community 35 - "golden-dataset.test.ts"
Cohesion: 0.15
Nodes (13): AntigravityAuditReport, AntigravityAuditReportSchema, AUDIT_MISSING_FEATURES_UNCERTAINTY_ID, AUDIT_SECTION_LABELS, describeAuditPath(), ExistingHarnessFile, ExistingHarnessFileSchema, FunctionalDocument (+5 more)

### Community 36 - "catalog-sources.ts"
Cohesion: 0.20
Nodes (12): appendToAgents(), BENCH_PLANTED_FILE, BenchRunContext, buildBenchScenarios(), installPack(), containsToken(), findWait(), onDemandSection() (+4 more)

### Community 37 - "SelectionEngine"
Cohesion: 0.24
Nodes (8): lucide-react, react, LoginPage(), ProjectItem, ConfirmModal(), ConfirmModalProps, ToastNotification(), ToastProps

### Community 38 - "multi-source-slots.test.ts"
Cohesion: 0.14
Nodes (11): agy, jsonl, outDir, printTimeout, probeDir, project, runs, scenarios (+3 more)

### Community 39 - "tar-extractor.ts"
Cohesion: 0.26
Nodes (6): POST(), sourceDocuments, ensureDocumentDigests(), SourceDocumentRow, HarnessBuilderService, summarizeSelectionBySource()

### Community 40 - "ref_node_path"
Cohesion: 0.24
Nodes (7): AppDatabase, projectProfiles, AntigravitySurface, LLMGatewayPort, AuditExtractionOptions, ProfileExtractionInput, ProjectProfileService

### Community 41 - "content-safety.ts"
Cohesion: 0.21
Nodes (3): askHidden(), main(), readPassword()

### Community 42 - "upload-limits.ts"
Cohesion: 0.17
Nodes (10): catalog, components, file, full, golden, keep, reloaded, snapshots (+2 more)

### Community 43 - "next-env.d.ts"
Cohesion: 0.26
Nodes (7): generateOrchestrationPlan(), OrchestrationPlanOptions, formatModelEffortCouple(), NATIVE_SLASH_COMMANDS, renderSlashCommandTable(), SLASH_COMMAND_SUGGESTION_POLICY, SlashCommandGuide

### Community 44 - "BenchScenario"
Cohesion: 0.18
Nodes (10): description, @types/pdf-parse@^1.1.5, @types/react-dom@^19.0.4, engines, node, name, private, version (+2 more)

### Community 45 - "drizzle-kit"
Cohesion: 0.18
Nodes (11): scripts, admin:user, build, db:generate, db:migrate, dev, fixtures:selection, start (+3 more)

### Community 46 - "proxy.ts"
Cohesion: 0.24
Nodes (6): getComponentDescription(), StepSelectionPage(), CURATED_SOURCE_ID, RejectedComponent, REJECTION_REASON_LABELS, SourceSelectionSummary

### Community 47 - "0005_dry_mandarin.sql"
Cohesion: 0.20
Nodes (8): ValidationIssue, ValidationTier, MultiSourceCatalog, CatalogComponentRecord, CatalogSyncRecord, SearchCatalogOptions, getBuiltinCuratedExcellenceComponents(), IndexedCatalogComponent

### Community 48 - "postcss@^8.5.3"
Cohesion: 0.29
Nodes (8): changedFiles(), durationToMs(), executeBench(), parseEnvelope(), runAgy(), snapshotFiles(), walk(), bench()

### Community 49 - "tailwindcss@^3.4.17"
Cohesion: 0.36
Nodes (6): SelectionEngine, CRUD_SIMPLE_PROFILE, HIGH_SECURITY_INJECTION_PROFILE, INCOMPLETE_CONTRADICTORY_PROFILE, RICH_DESIGN_SYSTEM_PROFILE, SAAS_MULTI_TENANT_PROFILE

### Community 50 - "@types/react-dom@^19.0.4"
Cohesion: 0.22
Nodes (9): assessPlatformFit(), CLAUDE_SPECIFIC_PATTERNS, CLAUDE_SPECIFIC_THRESHOLD, ContentSafetyVerdict, countClaudeSpecificReferences(), META_TOOLING_SLUGS, PlatformFitVerdict, SECRET_EXFILTRATION (+1 more)

### Community 51 - ""catalog_components""
Cohesion: 0.27
Nodes (9): computeUpgradePlan(), isInventoriedByAudit(), LABELS, ORDER, overlapsModelEffortGovernance(), sha256(), UpgradeAction, UpgradePlanEntry (+1 more)

### Community 52 - ""catalog_syncs""
Cohesion: 0.33
Nodes (7): fflate, DEFAULT_CATALOG_SOURCES, analyzeSourceEntries(), extractTarGzTextFilesInMemory(), isRelevantCatalogPath(), parsePaxPathRecord(), readNullTerminatedAscii()

### Community 53 - "0002_wooden_midnight.sql"
Cohesion: 0.38
Nodes (3): metadata, RootLayout(), UserNav()

### Community 54 - "0003_flippant_tana_nile.sql"
Cohesion: 0.48
Nodes (6): Home(), ProjectsDashboardPage(), fetchProjects(), handleArchive(), handleDelete(), handleDuplicate()

### Community 56 - "postcss.config.js"
Cohesion: 0.33
Nodes (4): compiledPath, fs, path, { spawnSync }

### Community 57 - "tailwind.config.js"
Cohesion: 0.53
Nodes (4): checkUploadLimits(), positiveInt(), readUploadLimits(), UploadLimits

### Community 58 - ".selectComponents"
Cohesion: 0.33
Nodes (3): buildProjectContext(), normalizeTech(), unmetRequirement()

### Community 59 - "StepExportPage"
Cohesion: 0.70
Nodes (5): copyToClipboardSafe(), StepExportPage(), fetchPrompt(), handleCopy(), handlePreview()

### Community 61 - "CatalogCandidateInput"
Cohesion: 0.67
Nodes (4): CatalogComponentMeta, ClassifiableComponent, CatalogCandidateInput, ComponentKind

## Knowledge Gaps
- **14 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `test` to `getDb`, `exporter.ts`, `component-classifier.ts`, `gemini-adapter.ts`, `compilerOptions`, `builder.ts`, `auth-hardening.test.ts`, `dependencies`, `catalog-builder.ts`, `selftest-pack.test.ts`, `orchestration-generator.ts`, `scenarios.ts`, `vitest`, `golden-dataset.test.ts`, `tar-extractor.ts`, `next-env.d.ts`, `BenchScenario`, `postcss@^8.5.3`, `tailwindcss@^3.4.17`, `"catalog_syncs"`, `tailwind.config.js`?**
  _High betweenness centrality (0.101) - this node is a cross-community bridge._
- **Should `getDb` be split into smaller, more focused modules?**
  _Cohesion score 0.10465116279069768 - nodes in this community are weakly interconnected._
- **Why does `next` connect `component-classifier.ts` to `SelectionEngine`, `tar-extractor.ts`, `BenchScenario`, `builder.ts`, `catalog-service.ts`, `upgrade-plan.ts`, `dependencies`, `proxy.ts`, `runner.ts`, `postgres`, `0002_wooden_midnight.sql`, `ProjectProfile`, `bench-antigravity.mts`, `selection-engine/schema.ts`?**
  _High betweenness centrality (0.072) - this node is a cross-community bridge._
- **Should `audit-extractor.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08367071524966262 - nodes in this community are weakly interconnected._
- **Why does `zod` connect `exporter.ts` to `audit-extractor.ts`, `golden-dataset.test.ts`, `tar-extractor.ts`, `BenchScenario`, `catalog-service.ts`, `project-profile/schema.ts`, `steps`, `selftest-pack.test.ts`?**
  _High betweenness centrality (0.026) - this node is a cross-community bridge._
- **Should `catalog-fixture.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06386554621848739 - nodes in this community are weakly interconnected._
- **Should `antigravity-adapter/schema.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.0625 - nodes in this community are weakly interconnected._