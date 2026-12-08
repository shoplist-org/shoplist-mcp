#!/usr/bin/env node
// Generates every client manifest from scripts/manifest.json, so the name,
// version, description and server URL are written once. It also writes the
// plugin folder's README and LICENSE from the ones at the repository root.
//
//   node scripts/build.mjs          write the manifests
//   node scripts/build.mjs --check  fail if a committed manifest is out of date,
//                                   or if a skill breaks the Agent Skills rules
import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync, copyFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const m = JSON.parse(readFileSync(join(root, 'scripts/manifest.json'), 'utf8'));
const check = process.argv.includes('--check');

// The plugin lives in its own folder so that it holds nothing but plugin files:
// the Claude plugin directory accepts no scripts or build files beside them.
const plugin = m.pluginPath;

const identity = {
    name: m.name,
    version: m.version,
    description: m.description,
    author: m.author,
    homepage: m.homepage,
    repository: m.repository,
    license: m.license,
    keywords: m.keywords,
};

// The Claude plugin directory reads the listing icon from .claude-plugin/.
const claudeIcon = './.claude-plugin/icon.png';

const files = {
    // Agent Plugins 1.0 (https://agent-plugins.org): ChatGPT and Codex, Cursor,
    // VS Code, GitHub Copilot, Kiro, Antigravity, Devin and other clients.
    [`${plugin}/plugin.json`]: {
        $schema: 'https://agent-plugins.org/schemas/1.0.0/plugin.schema.json',
        ...identity,
    },
    [`${plugin}/mcp.json`]: {
        $schema: 'https://agent-plugins.org/schemas/1.0.0/mcp.schema.json',
        mcpServers: { [m.mcp.serverName]: { type: 'streamable-http', url: m.mcp.url } },
    },

    // Claude Code, and the Claude plugin directory.
    [`${plugin}/.claude-plugin/plugin.json`]: {
        name: m.name,
        displayName: m.displayName,
        version: m.version,
        description: m.description,
        author: m.author,
        homepage: m.homepage,
        repository: m.repository,
        license: m.license,
        keywords: m.keywords,
        icon: claudeIcon,
        documentationUrl: m.urls.documentation,
        supportUrl: m.urls.support,
        privacyPolicyUrl: m.urls.privacy,
        termsOfServiceUrl: m.urls.terms,
    },
    '.claude-plugin/marketplace.json': {
        name: m.marketplace.name,
        owner: m.author,
        description: m.marketplace.description,
        plugins: [
            {
                name: m.name,
                source: `./${plugin}`,
                description: m.description,
                category: 'research',
                tags: m.keywords,
            },
        ],
    },
    [`${plugin}/.mcp.json`]: {
        mcpServers: {
            [m.mcp.serverName]: {
                type: 'http',
                url: m.mcp.url,
                oauth: { scopes: m.mcp.scopes.join(' ') },
            },
        },
    },

    // Codex and ChatGPT. The server entry is the Agent Plugins mcp.json above:
    // Codex reads that file whenever the root plugin.json is present.
    [`${plugin}/.codex-plugin/plugin.json`]: {
        ...identity,
        skills: './skills/',
        mcpServers: './mcp.json',
        interface: {
            displayName: m.displayName,
            shortDescription: m.shortDescription,
            longDescription: m.longDescription,
            developerName: m.author.name,
            category: m.category,
            capabilities: m.capabilities,
            websiteURL: m.homepage,
            supportURL: m.urls.support,
            privacyPolicyURL: m.urls.privacy,
            termsOfServiceURL: m.urls.terms,
            defaultPrompt: m.defaultPrompts,
            composerIcon: m.icon,
            logo: m.icon,
            brandColor: m.brandColor,
        },
    },
    '.agents/plugins/marketplace.json': {
        name: m.marketplace.name,
        interface: { displayName: m.displayName },
        plugins: [
            {
                name: m.name,
                source: { source: 'local', path: `./${plugin}` },
                policy: { installation: 'AVAILABLE', authentication: 'ON_INSTALL' },
                category: m.category,
            },
        ],
    },
};

// The plugin's own README is cut from the repository README, so the two cannot
// drift: an introduction, then the sections that describe the plugin itself.
const readme = readFileSync(join(root, 'README.md'), 'utf8');
const section = (title) => {
    const match = new RegExp(`^## ${title}\\n[\\s\\S]*?(?=^## |(?![\\s\\S]))`, 'm').exec(readme);
    if (!match) throw new Error(`README.md has no "## ${title}" section`);
    return match[0].trim();
};
const pluginReadme = [
    `# ${m.displayName}`,
    m.description,
    `This plugin connects your agent to Shoplist's hosted MCP server and adds ${
        readdirSync(join(root, plugin, 'skills')).length
    } skills that teach it how to use Shoplist well. You need a Shoplist account. The free plan works, with no card, and you sign in to Shoplist in the browser, so there is no API key to copy.`,
    `[Website](${m.homepage}) · [Docs](${m.urls.documentation}) · [Pricing](${m.homepage}/pricing) · [Install guides for every client](${m.repository}#install)`,
    ...['What you can ask', 'Skills', 'Tools', 'Plans and limits', 'Privacy and control', 'Support'].map(section),
    `## License\n\nReleased under the [MIT License](LICENSE). Use of the Shoplist service is covered by the [Shoplist terms](${m.urls.terms}).`,
]
    .join('\n\n')
    .replaceAll(`](${plugin}/`, '](')
    .concat('\n');

const texts = {
    [`${plugin}/README.md`]: pluginReadme,
    [`${plugin}/LICENSE`]: readFileSync(join(root, 'LICENSE'), 'utf8'),
};
for (const [path, value] of Object.entries(files)) texts[path] = JSON.stringify(value, null, 4) + '\n';

const problems = [];

for (const [path, text] of Object.entries(texts)) {
    const target = join(root, path);
    if (check) {
        const current = existsSync(target) ? readFileSync(target, 'utf8') : null;
        if (current !== text) problems.push(`${path} is out of date. Run: node scripts/build.mjs`);
    } else {
        mkdirSync(dirname(target), { recursive: true });
        writeFileSync(target, text);
    }
}

// One icon, kept at the path each client expects.
{
    const source = join(root, plugin, m.icon);
    const target = join(root, plugin, claudeIcon);
    const same = existsSync(target) && readFileSync(source).equals(readFileSync(target));
    if (!same) {
        if (check) problems.push(`${claudeIcon} differs from ${m.icon}. Run: node scripts/build.mjs`);
        else copyFileSync(source, target);
    }
}

// Skills: every folder under skills/ holds a SKILL.md whose name matches the folder.
const skillsDir = join(root, plugin, 'skills');
const skills = readdirSync(skillsDir, { withFileTypes: true }).filter((entry) => entry.isDirectory());
for (const { name } of skills) {
    const file = join(skillsDir, name, 'SKILL.md');
    if (!existsSync(file)) {
        problems.push(`${plugin}/skills/${name} has no SKILL.md`);
        continue;
    }
    const text = readFileSync(file, 'utf8');
    const front = /^---\n([\s\S]*?)\n---\n/.exec(text);
    if (!front) {
        problems.push(`${plugin}/skills/${name}/SKILL.md has no front matter`);
        continue;
    }
    const field = (key) => new RegExp(`^${key}:\\s*(.+)$`, 'm').exec(front[1])?.[1].trim();
    const skillName = field('name');
    const description = field('description');
    if (skillName !== name) problems.push(`${plugin}/skills/${name}/SKILL.md: name "${skillName}" must match its folder`);
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name) || name.length > 64)
        problems.push(`${plugin}/skills/${name}: use lowercase letters, digits and single hyphens, at most 64 characters`);
    if (!description) problems.push(`${plugin}/skills/${name}/SKILL.md has no description`);
    else if (description.length > 1024) problems.push(`${plugin}/skills/${name}/SKILL.md: description is over 1024 characters`);
    if (!existsSync(join(skillsDir, name, 'agents/openai.yaml')))
        problems.push(`${plugin}/skills/${name} has no agents/openai.yaml`);
}

if (problems.length > 0) {
    console.error(problems.join('\n'));
    process.exit(1);
}
console.log(
    check
        ? `OK: ${Object.keys(texts).length} generated files match scripts/manifest.json, ${skills.length} skills valid.`
        : `Wrote ${Object.keys(texts).length} files for ${m.name} ${m.version}.`,
);
