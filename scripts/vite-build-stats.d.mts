import type { Plugin } from 'vite';

export interface BuildStatsPluginOptions {
  routes?: string[];
}

export declare function buildStatsPlugin(
  options?: BuildStatsPluginOptions,
): Plugin;
