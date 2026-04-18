import { defineConfig } from 'vitest/config';
import react from '@astrojs/react';

export default defineConfig({
                plugins: [react()],
                test: {
                                globals: true,
                                environment: 'happy-dom',
                                setupFiles: ['./src/test-utils/setup.ts'],
                                coverage: {
                                                provider: 'c8',
                                                reporter: ['text', 'json', 'html'],
                                                exclude: [
                                                                'node_modules/',
                                                                'src/test-utils/',
                                                                '**/*.d.ts',
                                                                '**/*.config.*',
                                                                '**/mockData',
                                                                'dist/'
                                                ]
                                }
                }
});
