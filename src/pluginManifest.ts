/**
 * @license
 * SPDX-License-Identifier: AGPL-3.0-or-later
 *
 * PART 1 — FOR HUMANS: Metadata describing the Wool & Fiber Harvest Plugin package.
 * PART 2 — FOR AI / DEVELOPERS: Compiled entry metadata exported by `@askkim/wool`.
 */

export interface PluginPackageManifest {
  readonly packageName: string;
  readonly version: string;
  readonly moduleId: string;
  readonly kind: 'route-cluster' | 'panel';
  readonly title: string;
  readonly defaultStatus: 'hidden';
  readonly hostDependencies: readonly string[];
  readonly sourceFileCount: number;
  readonly sourceFiles: readonly string[];
}

export const PLUGIN_MANIFEST: PluginPackageManifest = Object.freeze({
  packageName: '@askkim/wool',
  version: '0.1.0-alpha.1',
  moduleId: 'wool',
  kind: 'panel',
  title: 'Wool & Fiber Harvest Plugin',
  defaultStatus: 'hidden',
  hostDependencies: Object.freeze([
  "@domain/inputSanitization",
  "@domain/models",
  "@domain/models/weightInput",
  "@utils/useAsyncSubmitLock",
  "WeightUnitSelect"
]),
  sourceFileCount: 3,
  sourceFiles: Object.freeze([
  "src/components/WoolHarvestPanel.tsx",
  "src/components/WoolHarvestPanelPluginProps.ts",
  "src/domain/woolFiber.ts"
]),
});
