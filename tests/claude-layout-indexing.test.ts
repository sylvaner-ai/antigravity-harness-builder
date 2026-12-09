import { describe, expect, it } from 'vitest';
import { DEFAULT_CATALOG_SOURCES } from '../src/modules/catalog/catalog-sources';
import { parseAndQualifyRepositoryEntries } from '../src/modules/catalog/indexer';
import { analyzeSourceEntries } from '../src/modules/catalog/source-registry';
import { isRelevantCatalogPath } from '../src/modules/catalog/tar-extractor';

const MIT =
  'MIT License\n\nCopyright (c) 2026 Test Author\n\nPermission is hereby granted, free of charge, to any person obtaining a copy';

describe('Indexation des dépôts au format .claude/ et règles à plat', () => {
  it('filtre correctement les chemins .claude/ tout en excluant les dossiers non pertinents', () => {
    expect(isRelevantCatalogPath('.claude/skills/design-system/SKILL.md')).toBe(true);
    expect(isRelevantCatalogPath('.claude/skills/brand/references/voice.md')).toBe(true);
    expect(isRelevantCatalogPath('.claude/rules/accessibility.md')).toBe(true);
    expect(isRelevantCatalogPath('.claude/rules/react/hooks.md')).toBe(true);
    expect(isRelevantCatalogPath('.claude/agents/design-critic.md')).toBe(true);
    expect(isRelevantCatalogPath('.claude/commands/design-review.md')).toBe(true);
    expect(isRelevantCatalogPath('LICENSE.md')).toBe(true);
    expect(isRelevantCatalogPath('LICENSE.txt')).toBe(true);

    // Toujours exclus
    expect(isRelevantCatalogPath('.agents/skills/foo/SKILL.md')).toBe(false);
    expect(isRelevantCatalogPath('.claude/hooks/pre-commit.json')).toBe(false);
    expect(isRelevantCatalogPath('.claude/scripts/sync.md')).toBe(false);
    expect(isRelevantCatalogPath('.claude-plugin/plugin.json')).toBe(false);
    expect(isRelevantCatalogPath('tests/fixtures/bad/.claude/skills/leaky/SKILL.md')).toBe(false);
    expect(isRelevantCatalogPath('templates/app/.claude/rules/taste.md')).toBe(false);
  });

  it('indexe les skills, ressources, règles à plat, sous-agents et commandes sous .claude/', () => {
    const entries = [
      {
        relativePath: '.claude/skills/design-system/SKILL.md',
        content: `---\nname: design-system\ndescription: Build and audit accessible design systems and tokens.\n---\n# Design System\nFollow token discipline.\n`,
        sizeBytes: 150,
      },
      {
        relativePath: '.claude/skills/design-system/references/tokens.md',
        content: '# Tokens\nUse semantic color tokens.',
        sizeBytes: 40,
      },
      {
        relativePath: '.claude/rules/accessibility.md',
        content: '# Rule: Accessibility standards\nEnsure keyboard navigation and 4.5:1 contrast on every component.',
        sizeBytes: 100,
      },
      {
        relativePath: '.claude/rules/components.md',
        content: `---\npaths:\n  - "**/*.tsx"\n  - "**/*.jsx"\n---\n# Component Rules\nKeep components composable.`,
        sizeBytes: 110,
      },
      {
        relativePath: '.claude/agents/design-critic.md',
        content: `---\nname: design-critic\ndescription: Independent UI/UX design critic evaluating visual hierarchy and accessibility.\ntools: Read, Grep\n---\nCritique the interface thoroughly.`,
        sizeBytes: 170,
      },
      {
        relativePath: '.claude/commands/design-review.md',
        content: `---\ndescription: Run a structured visual and accessibility review.\n---\n# Design Review\nCheck all 5 UI states.`,
        sizeBytes: 120,
      },
    ];

    const result = parseAndQualifyRepositoryEntries(
      entries,
      'a'.repeat(40),
      'https://github.com/plugin87/ux-ui-agent-skills'
    );

    const byId = new Map(result.components.map((c) => [c.externalId, c]));
    expect(byId.size).toBe(5);

    const skill = byId.get('skill:design-system');
    expect(skill?.compatibilityStatus).toBe('AUTO_VALIDATED');
    expect(skill?.parsedMeta.hasResources).toBe(true);
    expect(skill?.parsedMeta.resourcesList.map((r) => r.relativeSubPath)).toEqual(['references/tokens.md']);

    const flatRule = byId.get('rule:accessibility');
    expect(flatRule?.compatibilityStatus).toBe('AUTO_VALIDATED');
    expect(flatRule?.parsedMeta.recommendedRuleTrigger).toBe('model_decision');
    expect(flatRule?.adaptedContent).toContain('trigger: model_decision');

    const globRule = byId.get('rule:components');
    expect(globRule?.compatibilityStatus).toBe('AUTO_VALIDATED');
    expect(globRule?.parsedMeta.recommendedRuleTrigger).toBe('glob');
    expect(globRule?.parsedMeta.recommendedRuleGlobs).toBe('**/*.tsx, **/*.jsx');

    const agent = byId.get('subagent:design-critic');
    expect(agent?.compatibilityStatus).toBe('AUTO_VALIDATED');

    const cmd = byId.get('command-skill:design-review');
    expect(cmd?.compatibilityStatus).toBe('AUTO_VALIDATED');
  });

  it('privilégie les chemins racine sur .claude/ en cas de doublon dans le même dépôt', () => {
    const entries = [
      {
        relativePath: '.claude/skills/brand/SKILL.md',
        content: `---\nname: brand\ndescription: Brand guidelines from dot-claude folder.\n---\n# Brand (.claude)`,
        sizeBytes: 90,
      },
      {
        relativePath: 'skills/brand/SKILL.md',
        content: `---\nname: brand\ndescription: Brand guidelines from root skills folder.\n---\n# Brand (root)`,
        sizeBytes: 90,
      },
    ];

    const result = parseAndQualifyRepositoryEntries(
      entries,
      'b'.repeat(40),
      'https://github.com/example/repo'
    );
    expect(result.components).toHaveLength(1);
    expect(result.components[0]?.sourceRelativePath).toBe('skills/brand/SKILL.md');
  });

  it('donne un verdict READY à une source MIT utilisant uniquement .claude/', () => {
    const source = { ...DEFAULT_CATALOG_SOURCES[1]!, id: 'test-dot-claude', priority: 70 };
    const analysis = analyzeSourceEntries(
      source,
      'c'.repeat(40),
      [
        { relativePath: 'LICENSE', content: MIT, sizeBytes: MIT.length },
        {
          relativePath: '.claude/skills/ui-ux-pro-max/SKILL.md',
          content: `---\nname: ui-ux-pro-max\ndescription: Advanced UI/UX design guidance for modern web apps.\n---\n# UI/UX Pro Max\nDesign with clarity.`,
          sizeBytes: 140,
        },
      ],
      new Set()
    );

    expect(analysis.verdict).toBe('READY');
    expect(analysis.counts.SKILL).toBe(1);
    expect(analysis.usable).toBe(1);
  });
});
