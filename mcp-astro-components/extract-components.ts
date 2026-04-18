import * as fs from 'fs';
import * as path from 'path';
import { glob } from 'glob';

interface ComponentProp {
                type: string;
                required: boolean;
                description?: string;
                default?: string;
}

interface ComponentUsage {
                name: string;
                code: string;
                description?: string;
}

interface ComponentDoc {
                name: string;
                file: string;
                type: 'astro' | 'react';
                description?: string;
                props: Record<string, ComponentProp>;
                usage: ComponentUsage[];
                imports?: string[];
                tags?: string[];
}

/**
 * Extract props from TypeScript interface or type definition
 */
function extractPropsFromInterface(content: string): Record<string, ComponentProp> {
                const props: Record<string, ComponentProp> = {};

                // Match interface Props { ... }
                const interfaceMatch = content.match(/interface\s+\w*Props\s*{([^}]+)}/s);
                if (!interfaceMatch) return props;

                const propsContent = interfaceMatch[1];

                // Match each prop: name: type; or name?: type;
                const propRegex = /(\w+)(\?)?:\s*([^;]+);/g;
                let match;

                while ((match = propRegex.exec(propsContent)) !== null) {
                                const [, name, optional, type] = match;
                                props[name] = {
                                                type: type.trim(),
                                                required: !optional,
                                                description: ''
                                };
                }

                return props;
}

/**
 * Extract component documentation from Astro file
 */
function extractAstroComponent(filePath: string): ComponentDoc | null {
                const content = fs.readFileSync(filePath, 'utf-8');
                const name = path.basename(filePath, '.astro');

                // Extract props from frontmatter
                const frontmatterMatch = content.match(/---\n([\s\S]*?)\n---/);
                let props: Record<string, ComponentProp> = {};

                if (frontmatterMatch) {
                                const frontmatter = frontmatterMatch[1];
                                props = extractPropsFromInterface(frontmatter);
                }

                // Extract imports
                const imports: string[] = [];
                const importRegex = /import\s+.*?from\s+['"](.+?)['"]/g;
                let importMatch;

                while ((importMatch = importRegex.exec(content)) !== null) {
                                imports.push(importMatch[1]);
                }

                return {
                                name,
                                file: filePath,
                                type: 'astro',
                                props,
                                usage: [],
                                imports,
                                tags: ['astro', 'component']
                };
}

/**
 * Extract component documentation from React/TSX file
 */
function extractReactComponent(filePath: string): ComponentDoc | null {
                const content = fs.readFileSync(filePath, 'utf-8');
                const name = path.basename(filePath, '.tsx');

                // Extract props from interface
                const props = extractPropsFromInterface(content);

                // Extract imports
                const imports: string[] = [];
                const importRegex = /import\s+.*?from\s+['"](.+?)['"]/g;
                let importMatch;

                while ((importMatch = importRegex.exec(content)) !== null) {
                                imports.push(importMatch[1]);
                }

                return {
                                name,
                                file: filePath,
                                type: 'react',
                                props,
                                usage: [],
                                imports,
                                tags: ['react', 'component']
                };
}

/**
 * Generate usage examples for a component
 */
function generateUsageExamples(doc: ComponentDoc): ComponentUsage[] {
                const examples: ComponentUsage[] = [];

                // Basic usage
                const requiredProps = Object.entries(doc.props)
                                .filter(([, prop]) => prop.required)
                                .map(([name]) => `${name}={${name}}`)
                                .join(' ');

                examples.push({
                                name: 'Basic',
                                code: `<${doc.name} ${requiredProps} />`,
                                description: 'Basic usage with required props'
                });

                // Full usage
                const allProps = Object.keys(doc.props)
                                .map(name => `${name}={${name}}`)
                                .join(' ');

                if (allProps !== requiredProps) {
                                examples.push({
                                                name: 'Full',
                                                code: `<${doc.name} ${allProps} />`,
                                                description: 'Usage with all props'
                                });
                }

                return examples;
}

/**
 * Main extraction function
 */
async function extractComponents() {
                console.log('🔍 Extracting component documentation...\n');

                const srcPath = path.join(process.cwd(), 'src');
                const outputPath = path.join(process.cwd(), 'mcp-astro-components', 'components');

                // Create output directory
                if (!fs.existsSync(outputPath)) {
                                fs.mkdirSync(outputPath, { recursive: true });
                }

                // Find all Astro components
                const astroFiles = await glob('src/components/**/*.astro', { cwd: process.cwd() });
                console.log(`Found ${astroFiles.length} Astro components`);

                // Find all React components
                const reactFiles = await glob('src/components/**/*.tsx', { cwd: process.cwd() });
                console.log(`Found ${reactFiles.length} React components\n`);

                let processed = 0;

                // Process Astro components
                for (const file of astroFiles) {
                                const doc = extractAstroComponent(file);
                                if (doc) {
                                                doc.usage = generateUsageExamples(doc);
                                                const outputFile = path.join(outputPath, `${doc.name}.json`);
                                                fs.writeFileSync(outputFile, JSON.stringify(doc, null, 2));
                                                console.log(`✅ ${doc.name}.astro`);
                                                processed++;
                                }
                }

                // Process React components
                for (const file of reactFiles) {
                                const doc = extractReactComponent(file);
                                if (doc) {
                                                doc.usage = generateUsageExamples(doc);
                                                const outputFile = path.join(outputPath, `${doc.name}.json`);
                                                fs.writeFileSync(outputFile, JSON.stringify(doc, null, 2));
                                                console.log(`✅ ${doc.name}.tsx`);
                                                processed++;
                                }
                }

                console.log(`\n🎉 Processed ${processed} components`);
                console.log(`📁 Output: ${outputPath}`);
}

// Run extraction
extractComponents().catch(console.error);
