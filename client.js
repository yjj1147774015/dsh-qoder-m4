window.__ModuleLoader__.load({
	id: "dsh-qoder-m4",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		let react = require("react");
		let _deepseek_ai_dsh_client_ui_primitives = require("@deepseek-ai/dsh-client-ui-primitives");
		let react_jsx_runtime = require("react/jsx-runtime");
		//#region node_modules/.pnpm/@deepseek-ai+dsh-brand@0.2.0-rc.2_@deepseek-ai+cordis@4.0.4/node_modules/@deepseek-ai/dsh-brand/lib/index.js
		/**
		* Duplicate-install-safe nominal primitive helpers.
		*
		* A brand makes structurally identical strings or numbers non-interchangeable
		* at the type level: a `SessionId` cannot be passed where a `ToolCallId` is
		* expected, and an event sequence cannot be passed as a log offset. Comparison,
		* logging, and serialization retain the underlying primitive behavior.
		*
		* This package owns no concrete domain value and keeps no runtime identity or mutable
		* state, so independently installed copies produce interchangeable values.
		*
		* @module @deepseek-ai/dsh-brand
		*/
		/**
		* Apply a compile-time string brand without changing the value.
		* @param value - string admitted by the domain that owns the target brand.
		* @returns the same string with the requested compile-time brand.
		*/
		function brandString(value) {
			return value;
		}
		//#endregion
		//#region node_modules/.pnpm/@deepseek-ai+dsh-session@0.2.0-rc.2_@deepseek-ai+cordis@4.0.4_@deepseek-ai+dsh-scope@0._c9dee8deba3bd498ce58eb9c566c157f/node_modules/@deepseek-ai/dsh-session/lib/types/types.js
		/**
		* Brand a string as a {@link SessionId}.
		* @param id - the raw session id string.
		* @returns the same string with the session-id brand.
		*/
		function SessionId(id) {
			return brandString(id);
		}
		//#endregion
		//#region src/dsh/credential-contract.ts
		/** Shared DSH host/browser contract for the one managed Qoder credential. */
		const qoderCredentialRef = "QODER_MANAGED_CREDENTIAL";
		/** DSH's local provider uses `env` and `*-env` for ambient credential layers. */
		function isEnvironmentCredentialSource(source) {
			return source === "env" || source?.endsWith("-env") === true;
		}
		//#endregion
		//#region src/qoder/catalog.ts
		/** Apply the final choices for a model. Undefined means the change is no longer valid. */
		function applyQoderCatalogChange(model, change) {
			const enabled = change.enabled ?? model.enabled !== false;
			if (change.remove) return model.missingFromCatalog && !enabled ? null : void 0;
			let updated = enabled === (model.enabled !== false) ? model : {
				...model,
				enabled
			};
			if (change.tierKey !== void 0) {
				const tokenCount = model.contextOptions?.[change.tierKey]?.tokenCount;
				if (typeof tokenCount !== "number" || !Number.isFinite(tokenCount) || tokenCount <= 0) return void 0;
				updated = {
					...updated,
					contextTier: change.tierKey,
					contextWindow: tokenCount
				};
			}
			return updated;
		}
		/**
		* Provider-advertised context tiers of one model, smallest first. A tier without
		* a usable capacity cannot be selected and is dropped.
		*/
		function contextTiersOf(model) {
			const options = model.contextOptions;
			if (options === void 0) return [];
			return Object.entries(options).flatMap(([key, value]) => {
				const tokenCount = value.tokenCount;
				return typeof tokenCount === "number" && Number.isFinite(tokenCount) && tokenCount > 0 ? [{
					key,
					tokenCount,
					isDefault: value.isDefault === true
				}] : [];
			}).sort((left, right) => left.tokenCount - right.tokenCount);
		}
		/** Resolve a usable selection consistently for the composer and adapter. */
		function resolveContextTier(model, manualTier, historicalWindow) {
			const tiers = contextTiersOf(model);
			return tiers.find((tier) => tier.key === manualTier) ?? tiers.find((tier) => tier.tokenCount === historicalWindow) ?? tiers.find((tier) => tier.key === model.contextTier) ?? tiers.find((tier) => tier.tokenCount === model.contextWindow) ?? (model.contextWindow === void 0 ? tiers.find((tier) => tier.isDefault) : void 0);
		}
		/** Compact capacity label, e.g. `200K` or `1M`. */
		function formatContextTokens(tokenCount) {
			if (tokenCount >= 1e6) {
				const millions = tokenCount / 1e6;
				return `${Number.isInteger(millions) ? millions : millions.toFixed(1)}M`;
			}
			if (tokenCount >= 1e3) {
				const thousands = tokenCount / 1e3;
				return `${Number.isInteger(thousands) ? thousands : thousands.toFixed(1)}K`;
			}
			return String(tokenCount);
		}
		/** Format a price factor number to string (e.g. 1 -> '1', 1.6 -> '1.6', 0.5 -> '0.5', 1.25 -> '1.25'). */
		function formatRateFactor(value) {
			const rounded = Number(value.toFixed(2));
			return String(rounded);
		}
		/** Clone a model catalog entry, detaching any contextOptions object. */
		function cloneCatalogModel(model) {
			return {
				...model,
				...model.contextOptions !== void 0 ? { contextOptions: { ...model.contextOptions } } : {}
			};
		}
		const defaultMaxTokens = 32768;
		const defaultModels = [
			{
				id: "cmodel",
				name: "Cantus (Qoder)",
				description: "Default Global Qoder subscription model for quick validation",
				contextWindow: 1e6,
				maxTokens: defaultMaxTokens,
				supportsImages: true
			},
			{
				id: "auto",
				name: "Qoder Auto",
				description: "Server-routed Global Qoder model pool",
				contextWindow: 18e4,
				maxTokens: defaultMaxTokens,
				supportsImages: true
			},
			{
				id: "ultimate",
				name: "Qoder Ultimate",
				description: "Highest-capability Global Qoder model pool",
				contextWindow: 1e6,
				maxTokens: defaultMaxTokens,
				supportsImages: true
			},
			{
				id: "performance",
				name: "Qoder Performance",
				description: "Performance-oriented Global Qoder model pool",
				contextWindow: 1e6,
				maxTokens: defaultMaxTokens,
				supportsImages: true
			},
			{
				id: "efficient",
				name: "Qoder Efficient",
				description: "Efficiency-oriented Global Qoder model pool",
				contextWindow: 18e4,
				maxTokens: defaultMaxTokens,
				supportsImages: true
			},
			{
				id: "lite",
				name: "Qoder Lite",
				description: "Basic Global Qoder model pool",
				contextWindow: 18e4,
				maxTokens: defaultMaxTokens
			}
		];
		//#endregion
		//#region src/client/credential-operations.ts
		function regionOf(value) {
			if (typeof value !== "object" || value === null) return "global";
			return value.region === "china" ? "china" : "global";
		}
		function modelsOf(section, region) {
			const scoped = section?.modelsByRegion?.[region];
			return Array.isArray(scoped) ? scoped : defaultModels.map((model) => ({ ...model }));
		}
		/**
		* Absolute Fetch-route prefix. Connection mounts its shared, authenticated API
		* channel at `/api`, and every exact Fetch route lives directly below it.
		*/
		const qoderRpcApiPath = `/api/qoder-subscription`;
		/** Absolute Fetch-route path of one endpoint. */
		function qoderRpcPath(endpoint) {
			return `${qoderRpcApiPath}/${endpoint}`;
		}
		/** Standard diagnostic codes carried in a settings RPC failure envelope. */
		const qoderRpcErrorCodes = [
			"NO_CREDENTIALS",
			"UNAUTHENTICATED",
			"UPSTREAM_ERROR",
			"CATALOG_REFRESHING",
			"CATALOG_EDITING",
			"CATALOG_TIER_UNAVAILABLE",
			"CATALOG_SAVE_FAILED",
			"TIMEOUT",
			"ABORTED",
			"UNKNOWN_ENDPOINT",
			"INTERNAL",
			"INVALID_REQUEST"
		];
		/** Type guard for an untrusted error code. */
		function isQoderRpcErrorCode(value) {
			return typeof value === "string" && qoderRpcErrorCodes.includes(value);
		}
		//#endregion
		//#region src/client/operation-result.ts
		const success = (value) => ({
			ok: true,
			value
		});
		const record = (value) => typeof value === "object" && value !== null ? value : {};
		/** Classify only explicit protocol fields and standard exception names, never error prose. */
		function operationCause(error) {
			const value = record(error);
			const code = value.code;
			const status = value.status ?? record(value.details).status;
			if (code === "PERMISSION_DENIED" || code === "FORBIDDEN" || code === "EACCES" || code === "EPERM" || value.name === "NotAllowedError" || value.name === "SecurityError") return "permission-denied";
			if (code === "UNAUTHENTICATED" || code === "NO_CREDENTIALS") return "unauthenticated";
			if (code === "TIMEOUT" || code === "ETIMEDOUT" || value.name === "TimeoutError") return "timeout";
			if (code === "ABORTED" || code === "ABORT_ERR" || value.name === "AbortError") return "cancelled";
			if (code === "PERSISTENCE_FAILED" || code === "STORAGE_ERROR") return "persistence";
			if ([
				"ECONNRESET",
				"ECONNREFUSED",
				"ENETUNREACH",
				"NETWORK_ERROR"
			].includes(String(code)) || value.name === "NetworkError" || record(value.details).cause === "connection") return "connection";
			if (status === 403) return "permission-denied";
			if (status === 401) return "unauthenticated";
			return "unknown";
		}
		/** A whitelist deliberately excludes exception messages, details, values and credentials. */
		function diagnoseOperation(error) {
			console.error("[Qoder settings operation]", error.diagnostic);
		}
		function failure(operation, stage, error, options = {}) {
			const cause = operationCause(error);
			const completedStages = options.completedStages ?? [];
			const raw = record(error);
			const rpcCode = isQoderRpcErrorCode(raw.code) ? raw.code : void 0;
			const outcome = options.mutation ? options.outcome ?? (completedStages.length ? "partial" : "unknown") : void 0;
			const code = [
				"PERMISSION_DENIED",
				"FORBIDDEN",
				"EACCES",
				"EPERM",
				"PERSISTENCE_FAILED",
				"STORAGE_ERROR",
				"ECONNRESET",
				"ECONNREFUSED",
				"ENETUNREACH",
				"ETIMEDOUT",
				"NETWORK_ERROR",
				"ABORT_ERR"
			].includes(String(raw.code)) ? String(raw.code) : void 0;
			const rawStatus = raw.status ?? record(raw.details).status;
			const status = typeof rawStatus === "number" && Number.isInteger(rawStatus) && rawStatus >= 100 && rawStatus <= 599 ? rawStatus : void 0;
			const context = options.context === void 0 ? void 0 : {
				...options.context.region === "global" || options.context.region === "china" ? { region: options.context.region } : {},
				...typeof options.context.sessionId === "string" ? { sessionId: options.context.sessionId } : {},
				...typeof options.context.modelId === "string" ? { modelId: options.context.modelId } : {},
				...typeof options.context.tierKey === "string" ? { tierKey: options.context.tierKey } : {}
			};
			const result = {
				cause,
				stage,
				completedStages,
				...outcome ? { outcome } : {},
				diagnostic: {
					operation,
					stage,
					cause,
					...outcome ? { outcome } : {},
					...rpcCode ? { rpcCode } : {},
					...code ? { code } : {},
					...status ? { status } : {},
					completedStages,
					...context ? { context } : {}
				}
			};
			diagnoseOperation(result);
			return {
				ok: false,
				error: result
			};
		}
		/** Concise presentation uses completion evidence; diagnostic text never reaches the UI. */
		function operationNotice(error, fallback) {
			if (error.outcome === "partial") return "patSavedSelectionFailed";
			if (error.outcome === "unknown") return "operationOutcomeUnknown";
			return fallback;
		}
		//#endregion
		//#region src/client/settings-operations.ts
		/** Client storage adapters; host/Qoder protocol access remains in the existing RPC. */
		function createSettingsOperations(credentials, form, authorization, rpc) {
			const rejectedOutcome = (error) => {
				return typeof error === "object" && error !== null && "code" in error && error.code === "INVALID_REQUEST" || [
					"permission-denied",
					"unauthenticated",
					"persistence"
				].includes(operationCause(error)) ? "not-completed" : "unknown";
			};
			const describePat = async () => {
				try {
					const response = await credentials.describe([qoderCredentialRef]);
					if (!response.ok) return failure("describePat", "read-pat", response.error);
					const value = response.value[qoderCredentialRef];
					return success(value ?? {
						configured: false,
						writable: false
					});
				} catch (error) {
					return failure("describePat", "read-pat", error);
				}
			};
			const setting = async (operation, write) => {
				try {
					if (await write() !== false) return success(void 0);
					return failure(operation, "persist-settings", void 0, { mutation: true });
				} catch (error) {
					return failure(operation, "persist-settings", error, { mutation: true });
				}
			};
			const readTier = (scope) => rpc.call("readSessionTier", scope);
			return {
				describePat,
				describe: async () => {
					try {
						const result = await authorization.read(regionOf(form.getSnapshot().value));
						if (!result.ok) return failure("describe", "read-authorization", result.error);
						const authorizationView = result.value;
						const authorizationConfigured = authorizationView.configured && !authorizationView.expired;
						if (authorizationView.method !== "pat") {
							const browserSubscriberId = authorizationView.method === "browser" ? authorizationView.profile?.id : void 0;
							return success({
								configured: authorizationConfigured,
								writable: authorizationView.writable,
								...browserSubscriberId ? { browserSubscriberId } : {}
							});
						}
						const pat = await describePat();
						if (!pat.ok) return pat;
						return success({
							configured: authorizationConfigured && pat.value.configured && !isEnvironmentCredentialSource(pat.value.source),
							...pat.value.source === void 0 ? {} : { source: pat.value.source },
							writable: pat.value.writable
						});
					} catch (error) {
						return failure("describe", "read-authorization", error);
					}
				},
				store: async (value) => {
					let region;
					let saved = false;
					let stage = "read-settings";
					try {
						region = regionOf(form.getSnapshot().value);
						stage = "persist-pat";
						const response = await credentials.set(qoderCredentialRef, value.trim());
						if (!response.ok) return failure("storePat", stage, response.error, {
							mutation: true,
							outcome: rejectedOutcome(response.error),
							context: { region }
						});
						saved = true;
						stage = "read-authorization";
						const current = await authorization.read(region);
						if (!current.ok) return failure("storePat", stage, current.error, {
							mutation: true,
							completedStages: ["persist-pat"]
						});
						if (current.value.method === "pat") return success(void 0);
						stage = "select-authorization";
						let selectionError;
						try {
							const selected = await authorization.select(region, "pat");
							if (selected.ok) return success(void 0);
							selectionError = selected.error;
						} catch (error) {
							selectionError = error;
						}
						const reconciled = await authorization.read(region).catch(() => void 0);
						if (reconciled?.ok && reconciled.value.method === "pat") return success(void 0);
						return failure("storePat", stage, selectionError, {
							mutation: true,
							completedStages: ["persist-pat"],
							context: { region }
						});
					} catch (error) {
						return failure("storePat", stage, error, {
							mutation: true,
							completedStages: saved ? ["persist-pat"] : [],
							...stage === "read-settings" ? { outcome: "not-completed" } : {},
							context: { region }
						});
					}
				},
				remove: async () => {
					let error;
					try {
						const response = await credentials.unset(qoderCredentialRef);
						if (response.ok) return success(void 0);
						error = response.error;
						if (rejectedOutcome(error) === "not-completed") return failure("removePat", "remove-pat", error, {
							mutation: true,
							outcome: "not-completed"
						});
					} catch (caught) {
						error = caught;
					}
					try {
						const response = await credentials.describe([qoderCredentialRef]);
						if (response.ok && response.value["QODER_MANAGED_CREDENTIAL"]?.configured === false) return success(void 0);
					} catch {}
					return failure("removePat", "remove-pat", error, { mutation: true });
				},
				storeModels: (region, models) => setting("storeModels", () => form.mutate([{
					op: "set",
					path: ["modelsByRegion", region],
					value: JSON.parse(JSON.stringify(models))
				}])),
				storeRegion: (region) => setting("storeRegion", () => form.set("region", region)),
				storeWebSearchMode: (mode) => setting("storeWebSearchMode", () => form.set("webSearchMode", mode)),
				storeImageSearchEnabled: (enabled) => setting("storeImageSearchEnabled", () => form.set("imageSearchEnabled", enabled)),
				storeImageGenEnabled: (enabled) => setting("storeImageGenEnabled", () => form.set("imageGenEnabled", enabled)),
				storeShowContextSelect: (enabled) => setting("storeShowContextSelect", () => form.set("showContextSelect", enabled)),
				readSessionTier: async (scope) => {
					try {
						const result = await readTier(scope);
						return result.ok ? result : failure("readSessionTier", "read-context-tier", result.error, { context: scope });
					} catch (error) {
						return failure("readSessionTier", "read-context-tier", error, { context: scope });
					}
				},
				setSessionTier: async (sessionId, modelId, tierKey, region) => {
					const scope = {
						sessionId,
						modelId,
						region
					};
					let error;
					try {
						const result = await rpc.call("sessionTier", {
							...scope,
							tierKey
						});
						if (result.ok) return result;
						error = result.error;
						if (rejectedOutcome(error) === "not-completed") return failure("setSessionTier", "persist-context-tier", error, {
							mutation: true,
							outcome: "not-completed",
							context: {
								...scope,
								tierKey
							}
						});
					} catch (caught) {
						error = caught;
					}
					try {
						const current = await readTier(scope);
						if (current.ok && current.value.tierKey === tierKey && current.value.sessionId === sessionId && current.value.modelId === modelId && current.value.region === region) return current;
					} catch {}
					return failure("setSessionTier", "persist-context-tier", error, {
						mutation: true,
						context: {
							...scope,
							tierKey
						}
					});
				}
			};
		}
		//#endregion
		//#region src/client/queue-status.ts
		/** Match DSH's running status clock: whole hours, minutes and seconds. */
		function formatQueueDuration(ms, t) {
			const total = Math.max(0, Math.floor(ms / 1e3));
			const hours = Math.floor(total / 3600);
			const minutes = Math.floor(total / 60) % 60;
			const seconds = total % 60;
			return (hours > 0 ? `${hours}${t("queueHourUnit")}` : "") + (total >= 60 ? `${minutes}${t("queueMinuteUnit")}` : "") + `${seconds}${t("queueSecondUnit")}`;
		}
		function parseQueueSnapshots(value, sessionId) {
			if (!Array.isArray(value) || value.length > 256) throw new Error("Invalid queue snapshots");
			return value.map((item) => {
				if (!item || typeof item !== "object" || item.sessionId !== sessionId || typeof item.callId !== "string" || !item.callId || typeof item.model !== "string" || item.modelName !== void 0 && (typeof item.modelName !== "string" || !item.modelName.trim()) || ![
					"waitElapsedMs",
					"maxWaitMs",
					"updatedAt"
				].every((key) => typeof item[key] === "number" && Number.isFinite(item[key]) && item[key] >= 0) || !["queueCount", "waitTimeMs"].every((key) => item[key] === void 0 || typeof item[key] === "number" && Number.isFinite(item[key]) && item[key] >= 0)) throw new Error("Invalid queue snapshot");
				return item;
			});
		}
		function watchQueueStatus(rpc, sessionId, visibility, changed, readDismissedRefusalId) {
			let disposed = false;
			let generation = 0;
			let timer;
			let active;
			let items = [];
			const poll = async () => {
				if (disposed || visibility.hidden || active) return;
				const revision = generation;
				const controller = new AbortController();
				active = controller;
				const timeout = setTimeout(() => controller.abort(), 5e3);
				try {
					const dismissedRefusalId = readDismissedRefusalId?.();
					const result = await rpc.call("conversationStatus", {
						sessionId,
						...dismissedRefusalId === void 0 ? {} : { dismissedRefusalId }
					}, controller.signal);
					if (disposed || revision !== generation) return;
					if (!result.ok) throw new Error("Queue status unavailable");
					items = parseQueueSnapshots(result.value.queue, sessionId);
					const { refusalId } = result.value;
					const refused = result.value.refused === true && (refusalId === void 0 || refusalId !== readDismissedRefusalId?.());
					changed({
						items,
						unavailable: false,
						refused,
						...refused && typeof refusalId === "string" ? { refusalId } : {}
					});
				} catch {
					if (!disposed && revision === generation) changed({
						items,
						unavailable: true,
						refused: false
					});
				} finally {
					clearTimeout(timeout);
					if (active === controller) active = void 0;
					if (!disposed && revision === generation && !visibility.hidden) timer = setTimeout(() => {
						poll();
					}, 1e3);
				}
			};
			const stop = () => {
				generation++;
				clearTimeout(timer);
				active?.abort();
				active = void 0;
			};
			const onVisibility = () => {
				stop();
				if (!visibility.hidden) poll();
			};
			visibility.addEventListener("visibilitychange", onVisibility);
			poll();
			return () => {
				disposed = true;
				stop();
				visibility.removeEventListener("visibilitychange", onVisibility);
			};
		}
		//#endregion
		//#region \0dsh-css:/home/runner/work/dsh-provider-qoder/dsh-provider-qoder/src/client/QoderQueueStatus.module.css.mjs
		const css$3 = "._8MdOdG_queues{box-sizing:border-box;width:calc(100% - 2 * var(--dsh-composer-side-clearance,16px) - 2 * var(--dsh-composer-dock-inset,8px));max-width:calc(var(--dsh-composer-card-max-width,952px) - 2 * var(--dsh-composer-dock-inset,8px));padding:0 var(--dsh-composer-dock-inset,8px);--dsw-alias-label-shimmer:var(--dsw-alias-label-deep-diving-shimmer);color:var(--dsw-alias-label-deep-diving,#4d6bfe);font-size:var(--dsh-content-font-size-secondary,13px);line-height:calc(22px + var(--dsh-content-font-delta,0px));flex:none;margin:0 auto}._8MdOdG_panel{isolation:isolate;border-radius:var(--dsw-radius-lg,16px);width:100%;padding:2px 0;position:relative;overflow:hidden}._8MdOdG_panel:before{z-index:-1;border-radius:inherit;background:var(--dsw-specific-menu,var(--dsw-alias-bg-layer-1,#242629));backdrop-filter:var(--dsw-menu-backdrop-filter,none);content:\"\";pointer-events:none;position:absolute;inset:0}._8MdOdG_panel:after{border:.5px solid var(--dsw-alias-border-l1,#42454a);border-radius:inherit;content:\"\";pointer-events:none;position:absolute;inset:0}._8MdOdG_row{min-width:0}._8MdOdG_row+._8MdOdG_row{box-shadow:inset 0 1px 0 var(--dsw-alias-border-l1,#42454a)}._8MdOdG_row[data-unavailable]{color:var(--dsw-alias-label-secondary)}._8MdOdG_summary{box-sizing:border-box;cursor:pointer;align-items:center;gap:10px;width:100%;min-width:0;min-height:36px;padding:7px 12px;list-style:none;display:flex}._8MdOdG_summary::-webkit-details-marker{display:none}._8MdOdG_summary:focus-visible{outline-offset:-2px;border-radius:var(--dsw-radius-md,8px);outline:2px solid}._8MdOdG_icon{flex:none;width:14px;height:14px}._8MdOdG_text{font-variant-numeric:tabular-nums;overflow-wrap:anywhere;flex:1;min-width:0}._8MdOdG_chevron{width:6px;height:6px;color:var(--dsw-alias-label-tertiary);border-bottom:1.5px solid;border-right:1.5px solid;flex:none;margin:0 3px 3px;transform:rotate(45deg)}._8MdOdG_row>details[open] ._8MdOdG_chevron{margin-bottom:-3px;transform:rotate(225deg)}._8MdOdG_details{color:var(--dsw-alias-label-secondary);flex-wrap:wrap;gap:2px 16px;padding:0 12px 10px 36px;display:flex}._8MdOdG_visuallyHidden{clip-path:inset(50%);white-space:nowrap;width:1px;height:1px;padding:0;position:absolute;overflow:hidden}";
		const tagId$3 = "dsh-provider-qoder/QoderQueueStatus.module.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId$3) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "dsh-provider-qoder";
			tag.dataset.pluginCss = tagId$3;
			tag.textContent = css$3;
			document.head.appendChild(tag);
		}
		var QoderQueueStatus_module_css_default = {
			"chevron": "_8MdOdG_chevron",
			"details": "_8MdOdG_details",
			"icon": "_8MdOdG_icon",
			"panel": "_8MdOdG_panel",
			"queues": "_8MdOdG_queues",
			"row": "_8MdOdG_row",
			"summary": "_8MdOdG_summary",
			"text": "_8MdOdG_text",
			"visuallyHidden": "_8MdOdG_visuallyHidden"
		};
		//#endregion
		//#region src/client/QoderQueueStatus.tsx
		function QueueRow({ item, unavailable, t }) {
			const elapsed = Math.min(item.maxWaitMs, item.waitElapsedMs + Math.max(0, Date.now() - item.updatedAt));
			const name = item.modelName ?? item.model;
			const status = unavailable ? t("queueUnavailable") : t("queueWaiting", { model: name });
			const label = unavailable ? status : t("queueRunningFor", {
				model: name,
				duration: formatQueueDuration(elapsed, t)
			});
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: QoderQueueStatus_module_css_default.row,
				"data-unavailable": unavailable || void 0,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					className: QoderQueueStatus_module_css_default.visuallyHidden,
					role: "status",
					"aria-live": "polite",
					"aria-atomic": "true",
					children: status
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("details", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("summary", {
					className: QoderQueueStatus_module_css_default.summary,
					"aria-label": status,
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.IconQueueOutlineRegular, {
							className: QoderQueueStatus_module_css_default.icon,
							"aria-hidden": "true"
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.TextShimmer, {
							active: !unavailable,
							className: QoderQueueStatus_module_css_default.text,
							"aria-hidden": "true",
							children: label
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: QoderQueueStatus_module_css_default.chevron,
							"aria-hidden": "true"
						})
					]
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: QoderQueueStatus_module_css_default.details,
					children: [
						item.queueCount !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("queueCount", { count: item.queueCount }) }),
						item.waitTimeMs !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("queueEstimate", { seconds: Math.ceil(item.waitTimeMs / 1e3) }) }),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("queueBudget", { seconds: Math.ceil(item.maxWaitMs / 1e3) }) }),
						item.serviceAvailable === false && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("queueServiceUnavailable") })
					]
				})] })]
			});
		}
		/** A provider contribution in DSH's input dock, using its shared process-row primitives. */
		function QoderQueueStatus({ sessionId, rpc, t }) {
			const [view, setView] = (0, react.useState)();
			const dismissed = (0, react.useRef)(void 0);
			const [visible, setVisible] = (0, react.useState)(false);
			(0, react.useEffect)(() => watchQueueStatus(rpc, sessionId, document, (state) => setView({
				sessionId,
				state
			}), () => dismissed.current?.sessionId === sessionId ? dismissed.current.id : void 0), [rpc, sessionId]);
			(0, react.useEffect)(() => {
				const updateVisibility = () => setVisible(!document.hidden);
				updateVisibility();
				document.addEventListener("visibilitychange", updateVisibility);
				return () => document.removeEventListener("visibilitychange", updateVisibility);
			}, []);
			const state = view?.sessionId === sessionId ? view.state : void 0;
			const refusalId = visible ? state?.refusalId : void 0;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [refusalId && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Toast, {
				text: t("modelRefusal"),
				icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.IconWarningOutlineRegular, {}),
				onDone: () => {
					if (document.hidden) return;
					dismissed.current = {
						sessionId,
						id: refusalId
					};
					setView((current) => current?.sessionId === sessionId && current.state.refusalId === refusalId ? {
						sessionId,
						state: {
							...current.state,
							refused: false,
							refusalId: void 0
						}
					} : current);
				}
			}, refusalId), state && state.items.length > 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				className: QoderQueueStatus_module_css_default.queues,
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: QoderQueueStatus_module_css_default.panel,
					"aria-label": t("queueTitle"),
					children: state.items.map((item) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(QueueRow, {
						item,
						unavailable: state.unavailable,
						t
					}, item.callId))
				})
			})] });
		}
		//#endregion
		//#region src/client/locales.ts
		const zh = {
			patSavedSelectionFailed: "PAT 已保存，但无法确认授权选择。可选择使用已保存的 PAT 重试。",
			operationOutcomeUnknown: "无法确认更改结果，请先核对当前状态再重试。",
			accountConnectionTitle: "Qoder 账号",
			signInDescription: "登录 Qoder，使用当前区域的订阅和模型。",
			manageAccount: "管理账号",
			manageCredential: "管理凭据",
			changeAccount: "更换账号",
			editPat: "编辑 PAT",
			patActive: "正在使用 PAT",
			saveAndUsePat: "保存并使用 PAT",
			useSavedPat: "使用已保存的 PAT",
			signInAgain: "重新登录",
			reopenLogin: "重新打开官网",
			loginLinkCopied: "链接已复制",
			loginTimeRemaining: "链接剩余有效时间：{seconds} 秒",
			regionChanged: "已切换服务区域；原区域如有未完成的登录，已取消。",
			regionChangeFailed: "服务区域切换失败，请重试。",
			browserRejected: "Qoder 未完成授权，请重新登录。",
			browserStorageFailed: "官网授权已完成，但凭据保存失败。请检查存储后重新登录。",
			authorizationConnectionFailed: "暂时无法连接或读取登录状态，请稍后重试。",
			patSaveFailed: "PAT 保存或启用失败，请重试。",
			browserRemoveFailed: "浏览器授权移除失败，请检查凭据存储是否可写后重试。",
			browserLoginTitle: "Qoder 官网登录",
			browserMethod: "浏览器授权",
			savedBrowserAccount: "已保存的浏览器账号",
			patMethod: "PAT 鉴权",
			signedOut: "未连接",
			sharedAuthorization: "当前区域的账号由所有连接此 DSH 实例的客户端共享。",
			signInQoder: "通过 Qoder 登录",
			signOutQoder: "移除浏览器授权",
			usePat: "使用 PAT",
			useBrowser: "使用已保存的浏览器授权",
			cancelLogin: "取消登录",
			openLogin: "打开登录页面",
			copyLogin: "复制登录链接",
			copyLoginFailed: "无法复制，请使用“打开登录页面”。",
			browserWaiting: "等待在 Qoder 官网完成验证与授权…",
			browserSaving: "正在保存授权…",
			browserComplete: "已登录。",
			browserCancelled: "登录已取消。",
			browserTimeout: "登录链接已过期，请重新发起登录。",
			browserFailed: "登录未完成，或授权保存失败。请检查账号状态后重试。",
			browserExpired: "浏览器授权已失效，请重新登录。",
			browserUnsaved: "续期凭据尚未保存，重启后可能需要重新登录；下次使用时将重试保存。",
			browserOperationFailed: "无法更新登录状态，请重试。",
			queueTitle: "Qoder 模型排队",
			modelRefusal: "Qoder 拒绝生成此内容。",
			queueWaiting: "{model} 正在排队",
			queueRunningFor: "{model} 正在排队，用时 {duration} ···",
			queueHourUnit: "小时",
			queueMinuteUnit: "分",
			queueSecondUnit: "秒",
			queueCount: "排队数量：{count}",
			queueEstimate: "预计等待 {seconds} 秒",
			queueElapsed: "已等待 {seconds} 秒",
			queueUnavailable: "Qoder 排队状态暂不可用",
			queueServiceUnavailable: "服务暂不可用，继续等待",
			queueBudget: "等待上限 {seconds} 秒",
			nav: "Qoder",
			title: "Qoder 凭据",
			configured: "已配置",
			missing: "未配置",
			loading: "正在读取凭据状态…",
			loadFailed: "无法读取凭据状态。",
			retry: "重试",
			edit: "编辑",
			cancel: "取消",
			regionLabel: "服务区域",
			regionGlobal: "国际版 (Global)",
			regionChina: "中国区 (CN)",
			regionHint: "请确保 PAT 与所选服务区域匹配。",
			tokenLabel: "Personal Access Token (PAT)",
			tokenPlaceholder: "输入新的 Personal Access Token",
			configuredHint: "已配置——输入新值可替换",
			readOnly: "当前凭据存储不可写。",
			save: "保存",
			saving: "正在保存…",
			saved: "Qoder 设置已保存。",
			saveFailed: "Qoder 设置保存失败，请重试。",
			remove: "删除",
			removing: "正在删除…",
			removeFailed: "凭据删除失败，请重试。",
			confirmRemove: "删除已保存的 Qoder 凭据？删除后，新的模型请求将无法运行。",
			customized: "自定义设置",
			modelsTitle: "模型目录",
			modelsLoading: "正在读取模型设置…",
			modelsUnavailable: "当前无法读取或保存模型设置。",
			modelsEnabled: "已启用 {count} 个模型",
			modelsFetch: "获取可用模型",
			modelsUpdating: "正在更新模型目录…",
			modelWaitingForCatalog: "等待目录更新",
			modelsFetchFailed: "无法获取可用模型。",
			modelsUpdateNotSaved: "模型目录更新未保存。",
			catalogTierNotSaved: "所选上下文档位已不可用，未保存该档位。",
			modelMissingFromCatalog: "未列入目录",
			modelDelete: "删除",
			modelRateFree: "免费",
			modelRatePromotionLabel: "，原倍率 {original}，当前倍率 {current}",
			contextTierLabel: "上下文",
			contextTierDefaultSuffix: "（默认）",
			contextSelectFailed: "上下文切换失败，请重试。",
			contextSelectTitle: "选择上下文大小",
			contextSelectMenuHeader: "上下文容量",
			accountTitle: "Qoder",
			accountLoading: "正在读取账号与额度…",
			accountFailed: "无法读取账号信息与额度。",
			accountCredentialHint: "请先在“模型”设置中登录 Qoder 或选择已配置的 PAT。",
			refresh: "刷新",
			refreshing: "正在刷新…",
			userQuotaTitle: "订阅额度",
			orgResourceTitle: "组织资源包",
			addOnQuotaTitle: "增值额度",
			dedicatedResourceTitle: "专属资源包",
			dedicatedResourceExpiresAt: "有效期至：{value}",
			quotaRemaining: "剩余 {value} {unit}",
			quotaUsed: "已用 {used} / {total} {unit}",
			quotaUsedOnly: "已用 {used} {unit}",
			quotaTotal: "总额 {total} {unit}",
			quotaStatusExhausted: "已用尽",
			quotaStatusExpired: "已过期",
			quotaStatusSuspended: "已暂停",
			quotaStatusAvailable: "可用",
			quotaStatusUnavailable: "不可用",
			quotaModelScope: "适用于指定模型",
			quotaModelFamilies: "模型系列：{value}",
			quotaModelKeys: "模型标识：{value}",
			accountRefreshFailed: "额度刷新失败。",
			accountLastUpdated: "上次更新：{value}",
			noQuota: "暂无额度信息",
			quotaExceeded: "Qoder 额度已达上限。",
			plan: "套餐计划",
			planExpiresAt: "有效期至：{value}",
			organization: "组织：{name}",
			accountSuspended: "当前账号或组织已被暂停/冻结。",
			featuresTitle: "功能设置",
			imageSearchLabel: "图片搜索",
			imageSearchHint: "允许通过 Qoder 搜索图片。",
			imageGenLabel: "图片生成",
			imageGenHint: "允许通过 Qoder 生成图片。",
			contextSelectSettingLabel: "上下文选择器",
			contextSelectSettingHint: "在对话输入框旁显示 Qoder 上下文档位选择器，用于为当前会话切换输入上下文容量。",
			featureSaveFailed: "功能设置保存失败，请重试。",
			searchModeLabel: "联网搜索模式",
			searchModeAuto: "自动",
			searchModeAlways: "始终使用 Qoder",
			searchModeDisabled: "关闭",
			searchModeHint: "自动模式下，使用 Qoder 模型时通过 Qoder 联网搜索，使用其他模型时交由当前搜索提供方处理。关闭后不提供 Qoder 联网搜索。"
		};
		const en = {
			patSavedSelectionFailed: "PAT saved. Authorization selection could not be confirmed. Use the saved PAT to retry.",
			operationOutcomeUnknown: "Could not confirm the change. Check the current state before retrying.",
			accountConnectionTitle: "Qoder account",
			signInDescription: "Sign in to use your subscription and models for this region.",
			manageAccount: "Manage account",
			manageCredential: "Manage credentials",
			changeAccount: "Change account",
			editPat: "Edit PAT",
			patActive: "Using PAT",
			saveAndUsePat: "Save and use PAT",
			useSavedPat: "Use saved PAT",
			signInAgain: "Sign in again",
			reopenLogin: "Reopen Qoder website",
			loginLinkCopied: "Link copied",
			loginTimeRemaining: "Link expires in {seconds} seconds",
			regionChanged: "Region changed; any unfinished sign-in for the previous region was cancelled.",
			regionChangeFailed: "Could not change region. Please retry.",
			browserRejected: "Qoder authorization was not completed. Sign in again.",
			browserStorageFailed: "Website authorization completed, but credentials could not be saved. Check storage and sign in again.",
			authorizationConnectionFailed: "Could not connect or read sign-in status. Please retry shortly.",
			patSaveFailed: "Could not save or activate the PAT. Please retry.",
			browserRemoveFailed: "Could not remove browser authorization. Check that credential storage is writable and retry.",
			browserLoginTitle: "Qoder website sign-in",
			browserMethod: "Browser authorization",
			savedBrowserAccount: "Saved browser account",
			patMethod: "PAT authentication",
			signedOut: "Disconnected",
			sharedAuthorization: "The account for this region is shared by all clients connected to this DSH instance.",
			signInQoder: "Sign in with Qoder",
			signOutQoder: "Remove browser authorization",
			usePat: "Use PAT",
			useBrowser: "Use saved browser authorization",
			cancelLogin: "Cancel sign-in",
			openLogin: "Open sign-in page",
			copyLogin: "Copy sign-in link",
			copyLoginFailed: "Could not copy. Use Open sign-in page.",
			browserWaiting: "Complete verification and authorization on the Qoder website…",
			browserSaving: "Saving authorization…",
			browserComplete: "Signed in.",
			browserCancelled: "Sign-in cancelled.",
			browserTimeout: "Sign-in link expired. Start a new sign-in.",
			browserFailed: "Sign-in or saving authorization failed. Check account status and retry.",
			browserExpired: "Browser authorization expired. Sign in again.",
			browserUnsaved: "Renewed credentials have not been saved. Restarting may require sign-in; saving will be retried on next use.",
			browserOperationFailed: "Could not update sign-in status. Please retry.",
			queueTitle: "Qoder model queue",
			modelRefusal: "Qoder refused to generate this content.",
			queueWaiting: "{model} is queued",
			queueRunningFor: "{model} queued for {duration} ···",
			queueHourUnit: "h",
			queueMinuteUnit: "m",
			queueSecondUnit: "s",
			queueCount: "Queue count: {count}",
			queueEstimate: "Estimated wait: {seconds}s",
			queueElapsed: "Waited {seconds}s",
			queueUnavailable: "Qoder queue status is temporarily unavailable",
			queueServiceUnavailable: "Service unavailable; waiting",
			queueBudget: "Wait limit: {seconds}s",
			nav: "Qoder",
			title: "Qoder credential",
			configured: "Configured",
			missing: "Not configured",
			loading: "Reading credential status…",
			loadFailed: "Could not read credential status.",
			retry: "Retry",
			edit: "Edit",
			cancel: "Cancel",
			regionLabel: "Service Region",
			regionGlobal: "Global",
			regionChina: "China (CN)",
			regionHint: "Ensure your PAT matches the selected service region.",
			tokenLabel: "Personal Access Token (PAT)",
			tokenPlaceholder: "Enter a new Personal Access Token",
			configuredHint: "Configured — enter a new value to replace",
			readOnly: "The current credential store is read-only.",
			save: "Save",
			saving: "Saving…",
			saved: "Qoder settings saved.",
			saveFailed: "Could not save the Qoder settings. Try again.",
			remove: "Remove",
			removing: "Removing…",
			removeFailed: "Could not remove the credential. Try again.",
			confirmRemove: "Remove the stored Qoder credential? New model requests will stop working.",
			customized: "Custom settings",
			modelsTitle: "Model catalog",
			modelsLoading: "Reading model settings…",
			modelsUnavailable: "Model settings cannot currently be read or saved.",
			modelsEnabled: "{count} models enabled",
			modelsFetch: "Fetch available models",
			modelsUpdating: "Updating model catalog…",
			modelWaitingForCatalog: "Waiting for catalog refresh",
			modelsFetchFailed: "Could not fetch available models.",
			modelsUpdateNotSaved: "The model catalog update was not saved.",
			catalogTierNotSaved: "The selected context tier is unavailable and was not saved.",
			modelMissingFromCatalog: "Not listed in the catalog",
			modelDelete: "Delete",
			modelRateFree: "Free",
			modelRatePromotionLabel: ", original rate {original}, current rate {current}",
			contextTierLabel: "Context",
			contextTierDefaultSuffix: " (default)",
			contextSelectFailed: "Could not change the context window. Please retry.",
			contextSelectTitle: "Select context window size",
			contextSelectMenuHeader: "Context Capacity",
			accountTitle: "Qoder",
			accountLoading: "Reading account and quota…",
			accountFailed: "Could not read account details or quota.",
			accountCredentialHint: "Sign in to Qoder or select a configured PAT in Models settings first.",
			refresh: "Refresh",
			refreshing: "Refreshing…",
			userQuotaTitle: "Subscription Credits",
			orgResourceTitle: "Org Resource Package",
			addOnQuotaTitle: "Add-on Credits",
			dedicatedResourceTitle: "Dedicated Resource Package",
			dedicatedResourceExpiresAt: "Expires at: {value}",
			quotaRemaining: "{value} {unit} remaining",
			quotaUsed: "Used {used} / {total} {unit}",
			quotaUsedOnly: "Used {used} {unit}",
			quotaTotal: "Total {total} {unit}",
			quotaStatusExhausted: "Exhausted",
			quotaStatusExpired: "Expired",
			quotaStatusSuspended: "Suspended",
			quotaStatusAvailable: "Available",
			quotaStatusUnavailable: "Unavailable",
			quotaModelScope: "Applies to specific models",
			quotaModelFamilies: "Model families: {value}",
			quotaModelKeys: "Model keys: {value}",
			accountRefreshFailed: "Could not refresh quota.",
			accountLastUpdated: "Last updated: {value}",
			noQuota: "No quota metrics available",
			quotaExceeded: "Qoder reports that the quota limit has been reached.",
			plan: "Plan",
			planExpiresAt: "Expires at: {value}",
			organization: "Org: {name}",
			accountSuspended: "Account or organization is currently suspended.",
			featuresTitle: "Features",
			imageSearchLabel: "Image search",
			imageSearchHint: "Allow image searches through Qoder.",
			imageGenLabel: "Image generation",
			imageGenHint: "Allow image generation through Qoder.",
			contextSelectSettingLabel: "Context selector",
			contextSelectSettingHint: "Show the Qoder context tier selector next to the chat input to switch input context capacity for the current session.",
			featureSaveFailed: "Failed to save the feature setting. Please try again.",
			searchModeLabel: "Web Search Mode",
			searchModeAuto: "Auto",
			searchModeAlways: "Always use Qoder",
			searchModeDisabled: "Disabled",
			searchModeHint: "In auto mode, searches route to Qoder when using Qoder models, and fall back to ambient providers otherwise."
		};
		/**
		* Compare one provider language tag against the requested locale.
		*
		* `prefix` additionally accepts a shared primary subtag, which is what lets the
		* built-in `zh`/`en` ids reach the provider's `zh-CN`/`en-US` keys.
		*/
		function localeMatches(tag, requested, prefix) {
			const normalized = tag.trim().toLowerCase();
			if (normalized === requested) return true;
			if (!prefix) return false;
			const primary = requested.slice(0, requested.indexOf("-") < 0 ? requested.length : requested.indexOf("-"));
			return primary.length > 0 && normalized.split("-")[0] === primary;
		}
		/**
		* Return the first provider translation whose language tag matches the request.
		*
		* `prefix` decides whether a shared primary subtag counts as a match; blank
		* translations are skipped so they cannot shadow a later usable one.
		*/
		function pickLocalizedValue(values, requested, prefix) {
			for (const [tag, value] of Object.entries(values)) {
				if (!localeMatches(tag, requested, prefix)) continue;
				const text = typeof value === "string" ? value.trim() : "";
				if (text.length > 0) return text;
			}
		}
		/**
		* Resolve provider copy for the active UI locale.
		*
		* Order: exact language tag, then a shared primary subtag, then the provider's
		* language-neutral fallback, then any translation at all. The client owns this
		* choice because only it knows the locale the user is reading.
		*/
		function resolveLocalizedText(text, locale) {
			if (!text) return void 0;
			const values = text.values ?? {};
			const requested = typeof locale === "string" ? locale.trim().toLowerCase() : "";
			if (requested.length > 0) {
				const exact = pickLocalizedValue(values, requested, false);
				if (exact !== void 0) return exact;
				const related = pickLocalizedValue(values, requested, true);
				if (related !== void 0) return related;
			}
			const fallback = typeof text.fallback === "string" ? text.fallback.trim() : "";
			if (fallback.length > 0) return fallback;
			for (const value of Object.values(values)) {
				const candidate = typeof value === "string" ? value.trim() : "";
				if (candidate.length > 0) return candidate;
			}
		}
		//#endregion
		//#region src/dsh/provider.ts
		/** DSH model provider route, matching the plugin package name. */
		const QODER_PROVIDER_ID = "dsh-provider-qoder";
		//#endregion
		//#region \0dsh-css:/home/runner/work/dsh-provider-qoder/dsh-provider-qoder/src/client/QoderModelLabel.module.css.mjs
		const css$2 = ".mCdHIq_label{vertical-align:baseline;white-space:nowrap;align-items:center;gap:4px;max-width:100%;display:inline-flex}.mCdHIq_name{text-overflow:ellipsis;min-width:0;overflow:hidden}.mCdHIq_badge{flex:none}.mCdHIq_visuallyHidden{clip-path:inset(50%);white-space:nowrap;width:1px;height:1px;padding:0;position:absolute;overflow:hidden}";
		const tagId$2 = "dsh-provider-qoder/QoderModelLabel.module.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId$2) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "dsh-provider-qoder";
			tag.dataset.pluginCss = tagId$2;
			tag.textContent = css$2;
			document.head.appendChild(tag);
		}
		var QoderModelLabel_module_css_default = {
			"badge": "mCdHIq_badge",
			"label": "mCdHIq_label",
			"name": "mCdHIq_name",
			"visuallyHidden": "mCdHIq_visuallyHidden"
		};
		//#endregion
		//#region src/client/QoderModelLabel.tsx
		function QoderModelLabel({ provider, model, placement, rates, t, resolveBadgeText }) {
			if (provider.id === "dsh-provider-qoder") return placement === "option" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(QoderModelOption, {
				model,
				rates,
				t
			}) : model.name;
			if (!model.badge) return model.name;
			const badge = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Tag, {
				className: QoderModelLabel_module_css_default.badge,
				tone: model.badge.tone,
				children: resolveBadgeText(model.badge.text)
			});
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
				className: QoderModelLabel_module_css_default.label,
				children: [
					placement === "trigger" ? badge : null,
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: QoderModelLabel_module_css_default.name,
						children: model.name
					}),
					placement === "trigger" ? null : badge
				]
			});
		}
		function QoderModelOption({ model, rates, t }) {
			return renderQoderModelRate((0, react.useSyncExternalStore)(rates.subscribe, rates.getSnapshot).get(model.id), t, model.name);
		}
		function renderQoderModelRate(rate, t, name) {
			const price = rate?.priceFactor ?? (rate?.isFree ? 0 : void 0);
			if (price === void 0) return name ?? null;
			if (price === 0) return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
				name,
				" · ",
				t("modelRateFree")
			] });
			const current = `${formatRateFactor(price)}×`;
			const original = rate?.originalPriceFactor;
			if (original === void 0 || original <= price) return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
				name,
				" · ",
				current
			] });
			const originalRate = `${formatRateFactor(original)}×`;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
				className: QoderModelLabel_module_css_default.label,
				children: [
					name === void 0 ? null : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: QoderModelLabel_module_css_default.name,
						children: name
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
						"aria-hidden": "true",
						className: QoderModelLabel_module_css_default.label,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: ["· ", /* @__PURE__ */ (0, react_jsx_runtime.jsx)("del", { children: originalRate })] }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Tag, {
							className: QoderModelLabel_module_css_default.badge,
							tone: "success",
							children: current
						})]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: QoderModelLabel_module_css_default.visuallyHidden,
						children: t("modelRatePromotionLabel", {
							original: originalRate,
							current
						})
					})
				]
			});
		}
		//#endregion
		//#region src/client/model-catalog-editor.ts
		const editDebounceMs = 2e3;
		const maxEditDelayMs = 5e3;
		const editRetryDelays = [
			150,
			300,
			600,
			1200,
			2400
		];
		function hasChanges(change) {
			return change.enabled !== void 0 || change.tierKey !== void 0 || change.remove === true;
		}
		function previewCatalogChange(model, change) {
			if (!change) return model;
			const updated = applyQoderCatalogChange(model, change);
			if (updated !== void 0) return updated;
			if (change.tierKey !== void 0 && change.enabled !== void 0) return {
				...model,
				enabled: change.enabled
			};
			return model;
		}
		function unavailableTierIds(error) {
			if (error?.code !== "CATALOG_TIER_UNAVAILABLE" || !error.details || !("modelIds" in error.details)) return /* @__PURE__ */ new Set();
			const ids = error.details.modelIds;
			return new Set(Array.isArray(ids) ? ids.filter((id) => typeof id === "string") : []);
		}
		var QoderModelCatalogEditor = class {
			region;
			operations;
			queued = /* @__PURE__ */ new Map();
			listeners = /* @__PURE__ */ new Set();
			active = true;
			mounts = 0;
			unsubscribeStatus;
			inFlight;
			debounceTimer;
			deadlineTimer;
			batchReady = false;
			draining = false;
			retry;
			editRetries = 0;
			snapshot;
			constructor(region, models, operations) {
				this.region = region;
				this.operations = operations;
				const saved = models.map(cloneCatalogModel);
				this.snapshot = {
					models: saved,
					viewModels: saved,
					savingChanges: false,
					hasPendingChanges: false,
					refreshRequested: false
				};
			}
			getSnapshot = () => this.snapshot;
			subscribe = (listener) => {
				this.listeners.add(listener);
				return () => {
					this.listeners.delete(listener);
				};
			};
			replaceModels(models) {
				if (this.active) this.publish({ models: models.map(cloneCatalogModel) });
			}
			activate() {
				this.mounts++;
				this.active = true;
				this.unsubscribeStatus ??= this.operations.subscribeCatalog?.(this.region, (status) => {
					this.publish({ status });
					this.drain();
				});
			}
			dispose() {
				if (this.mounts > 0 && --this.mounts > 0) return;
				this.active = false;
				this.flush();
				this.releaseSubscription();
			}
			releaseSubscription() {
				if (this.active || this.draining || this.queued.size || this.snapshot.pending || this.snapshot.refreshRequested) return;
				this.unsubscribeStatus?.();
				this.unsubscribeStatus = void 0;
			}
			publish(patch) {
				const models = patch.models ?? this.snapshot.models;
				const hasPendingChanges = !!this.inFlight || this.queued.size > 0;
				const viewModels = hasPendingChanges ? models.flatMap((model) => {
					const baseline = previewCatalogChange(model, this.inFlight?.get(model.id));
					if (baseline === null) return [];
					const updated = previewCatalogChange(baseline, this.queued.get(model.id));
					return updated === null ? [] : [updated];
				}) : models;
				this.snapshot = {
					...this.snapshot,
					...patch,
					viewModels,
					hasPendingChanges,
					savingChanges: !!this.inFlight
				};
				if (this.active) for (const listener of this.listeners) listener();
			}
			hostLocked() {
				return this.snapshot.status?.refreshing === true || !!this.operations.subscribeCatalog && !this.snapshot.status;
			}
			discover() {
				if (!this.active || !this.operations.refreshCatalog || this.hostLocked() || this.snapshot.pending || this.snapshot.refreshRequested) return;
				this.publish({
					refreshRequested: true,
					failure: void 0
				});
				return this.flush();
			}
			edit(edit) {
				if (!this.active || !this.operations.editCatalog || this.hostLocked() || this.snapshot.pending || this.snapshot.refreshRequested) return;
				const model = this.snapshot.models.find((candidate) => candidate.id === edit.id);
				const current = this.snapshot.viewModels.find((candidate) => candidate.id === edit.id);
				if (!model || !current) return;
				const sent = this.inFlight?.get(edit.id);
				const baseline = sent ? applyQoderCatalogChange(model, sent) ?? model : model;
				const change = {
					id: edit.id,
					...this.queued.get(edit.id)
				};
				if (edit.action === "toggle") if (sent?.enabled === void 0 && edit.enabled === (baseline.enabled !== false)) delete change.enabled;
				else change.enabled = edit.enabled;
				else if (edit.action === "selectTier") {
					if (current.enabled === false || !applyQoderCatalogChange(current, {
						id: edit.id,
						tierKey: edit.tierKey
					})) return;
					if (sent?.tierKey === void 0 && edit.tierKey === resolveContextTier(baseline)?.key) delete change.tierKey;
					else change.tierKey = edit.tierKey;
				} else {
					if (!current.missingFromCatalog || current.enabled !== false) return;
					change.remove = true;
					if (model.enabled !== false) change.enabled = false;
					delete change.tierKey;
				}
				if (!hasChanges(change)) this.queued.delete(edit.id);
				else this.queued.set(edit.id, change);
				this.publish({ failure: void 0 });
				if (!this.queued.size || this.batchReady) return this.flush();
				clearTimeout(this.debounceTimer);
				this.debounceTimer = setTimeout(() => {
					this.flush();
				}, editDebounceMs);
				this.deadlineTimer ??= setTimeout(() => {
					this.flush();
				}, maxEditDelayMs);
			}
			flush() {
				clearTimeout(this.debounceTimer);
				clearTimeout(this.deadlineTimer);
				this.debounceTimer = void 0;
				this.deadlineTimer = void 0;
				this.batchReady = this.queued.size > 0;
				return this.drain();
			}
			async drain() {
				if (this.draining || this.retry !== void 0 || this.hostLocked()) return;
				this.draining = true;
				try {
					const apply = this.operations.editCatalog;
					while (apply && !this.hostLocked() && this.batchReady) {
						const modelsAtStart = this.snapshot.models;
						const { batch, failure } = this.prepareBatch(modelsAtStart);
						this.queued.clear();
						this.batchReady = false;
						const notice = failure ? {
							refreshRequested: false,
							failure
						} : {};
						if (!batch.size) {
							this.publish(notice);
							continue;
						}
						this.inFlight = batch;
						this.publish(notice);
						const result = await apply(this.region, {
							action: "editBatch",
							changes: [...batch.values()]
						}).catch(() => void 0);
						this.inFlight = void 0;
						if (result?.ok) {
							this.editRetries = 0;
							this.confirm(result.value, modelsAtStart);
							continue;
						}
						const code = result?.error.code;
						if (this.retryWhenAvailable(code)) {
							this.restoreBatch(batch);
							this.publish({});
							this.flush();
							return;
						}
						const staleTiers = unavailableTierIds(result?.error);
						if ([...batch.values()].some((change) => change.tierKey !== void 0 && staleTiers.has(change.id))) {
							this.restoreBatch(batch, staleTiers);
							this.publish({
								refreshRequested: false,
								failure: "catalogTierNotSaved"
							});
							this.flush();
							continue;
						}
						this.publish({
							refreshRequested: false,
							failure: "saveFailed"
						});
					}
					const refresh = this.operations.refreshCatalog;
					if (refresh && this.snapshot.refreshRequested && !this.queued.size && !this.hostLocked()) {
						const modelsAtStart = this.snapshot.models;
						this.publish({
							pending: "discovering",
							refreshRequested: false
						});
						const result = await refresh(this.region).catch(() => void 0);
						if (result?.ok) {
							this.editRetries = 0;
							this.confirm(result.value, modelsAtStart, { pending: void 0 });
						} else if (this.retryWhenAvailable(result?.error.code)) this.publish({
							pending: void 0,
							refreshRequested: true
						});
						else {
							const failure = result?.error.code === "CATALOG_SAVE_FAILED" ? "modelsUpdateNotSaved" : "modelsFetchFailed";
							this.publish({
								pending: void 0,
								failure
							});
						}
					}
				} finally {
					this.draining = false;
					this.releaseSubscription();
				}
			}
			prepareBatch(models) {
				const saved = new Map(models.map((model) => [model.id, model]));
				const batch = /* @__PURE__ */ new Map();
				let invalid = false;
				let staleTier = false;
				for (const [id, change] of this.queued) {
					const model = saved.get(id);
					if (!model) {
						invalid = true;
						continue;
					}
					const next = { ...change };
					if (next.enabled === (model.enabled !== false)) delete next.enabled;
					if (next.tierKey !== void 0) {
						if (!applyQoderCatalogChange(model, {
							id,
							tierKey: next.tierKey
						})) {
							delete next.tierKey;
							staleTier = true;
						} else if (next.tierKey === resolveContextTier(model)?.key) delete next.tierKey;
					}
					if (!hasChanges(next)) continue;
					if (applyQoderCatalogChange(model, next) === void 0) invalid = true;
					else batch.set(id, next);
				}
				return {
					batch,
					failure: invalid ? "saveFailed" : staleTier ? "catalogTierNotSaved" : void 0
				};
			}
			restoreBatch(batch, staleTiers) {
				for (const [id, change] of batch) {
					const sent = { ...change };
					if (staleTiers?.has(id)) delete sent.tierKey;
					const combined = {
						...sent,
						...this.queued.get(id)
					};
					if (combined.remove) delete combined.tierKey;
					if (hasChanges(combined)) this.queued.set(id, combined);
				}
			}
			retryWhenAvailable(code) {
				if (code !== "CATALOG_EDITING") this.editRetries = 0;
				if (code !== "CATALOG_EDITING" && code !== "CATALOG_REFRESHING") return false;
				if (this.hostLocked()) return true;
				const delay = code === "CATALOG_EDITING" ? editRetryDelays[this.editRetries++] : 150;
				if (delay === void 0) {
					this.editRetries = 0;
					return false;
				}
				this.retry = setTimeout(() => {
					this.retry = void 0;
					this.drain();
				}, delay);
				return true;
			}
			confirm(saved, modelsAtStart, patch = {}) {
				const models = this.snapshot.models === modelsAtStart ? saved.map(cloneCatalogModel) : this.snapshot.models;
				this.publish({
					...patch,
					models
				});
			}
		};
		//#endregion
		//#region \0dsh-css:/home/runner/work/dsh-provider-qoder/dsh-provider-qoder/src/client/QoderCredentialCard.module.css.mjs
		const css$1 = ".SRqrhW_credential{color:var(--dsw-alias-label-primary);border-radius:10px;margin-top:12px}.SRqrhW_connectionBody{flex-direction:column;gap:10px;display:flex}.SRqrhW_connectionHead,.SRqrhW_subscriberRow{justify-content:space-between;align-items:center;gap:16px;display:flex}.SRqrhW_connectionHead{flex-wrap:wrap}.SRqrhW_subscriberRow{gap:10px;padding:4px 0}.SRqrhW_subscriberIdentity{overflow-wrap:anywhere;flex-direction:column;flex:1;gap:2px;min-width:0;display:flex}.SRqrhW_subscriberIdentity>span{color:var(--dsw-alias-label-tertiary);font-size:11px}.SRqrhW_connectionActions{flex-wrap:wrap;align-items:center;gap:10px;margin-top:12px;display:flex}.SRqrhW_loginProgress{background:var(--dsw-alias-interactive-bg-hover);border-radius:10px;flex-direction:column;gap:8px;padding:14px;display:flex}.SRqrhW_managementPanel{flex-wrap:wrap;align-items:center;gap:8px;display:flex}.SRqrhW_credential .SRqrhW_managementPanel .SRqrhW_textButton{border-radius:var(--dsw-radius-md,8px);height:32px;color:var(--dsw-alias-label-primary);font:inherit;font-size:12px;padding:0 10px!important}.SRqrhW_credential .SRqrhW_managementPanel .SRqrhW_textButton:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover)}.SRqrhW_credential .SRqrhW_managementPanel .SRqrhW_dangerText{color:var(--dsw-alias-state-error-primary);margin-left:8px}.SRqrhW_credential .SRqrhW_managementPanel .SRqrhW_dangerText:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover-danger)}.SRqrhW_credential .SRqrhW_textButton{color:var(--dsw-alias-brand-primary);background:0 0;border:0!important;padding:4px 2px!important}.SRqrhW_primaryLink{background:var(--dsw-alias-button-primary-fill);color:var(--dsw-alias-label-primary-foreground);border-radius:18px;padding:8px 14px;font-size:12px;text-decoration:none;display:inline-flex}.SRqrhW_credential p.SRqrhW_sharedNote{color:var(--dsw-alias-label-tertiary);margin:0;padding-top:4px;font-size:12px;line-height:18px}@media (width<=480px){.SRqrhW_subscriberRow{flex-wrap:wrap}.SRqrhW_subscriberIdentity{flex-basis:calc(100% - 60px)}}.SRqrhW_credential p{margin:8px 0 0}.SRqrhW_credentialEditor{box-sizing:border-box;border:.5px solid var(--dsw-alias-settings-card-stroke,var(--dsw-alias-border-l2));background:var(--dsw-alias-settings-card-fill,var(--dsw-alias-bg-layer-1));border-radius:var(--dsw-radius-xl,12px);flex-direction:column;gap:10px;padding:12px 14px;display:flex}.SRqrhW_credentialRowHead{align-items:center;gap:10px;display:flex}.SRqrhW_credentialIdentity{align-items:center;gap:6px;min-width:0;display:inline-flex}.SRqrhW_credentialName{color:var(--dsw-alias-label-primary);font-size:14px;font-weight:500;line-height:22px}.SRqrhW_credentialDot{box-sizing:border-box;border-radius:50%;flex:none;width:8px;height:8px;display:inline-block}.SRqrhW_credentialDotConfigured{background:var(--dsw-alias-state-success-primary)}.SRqrhW_credentialDotMissing{background:var(--dsw-alias-state-error-primary)}.SRqrhW_regionBadge{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-secondary);border-radius:4px;align-items:center;padding:1px 6px;font-size:11px;font-weight:500;line-height:16px;display:inline-flex}.SRqrhW_regionSelector{flex-direction:column;gap:8px;margin-bottom:14px;display:flex}.SRqrhW_regionGroup{border-radius:var(--dsw-radius-md,8px);background:var(--dsw-alias-bg-module-platform);flex-wrap:wrap;gap:4px;padding:3px;display:flex}.SRqrhW_credential button.SRqrhW_regionOption{box-sizing:border-box;border-radius:var(--dsw-radius-sm,6px);cursor:pointer;height:28px;color:var(--dsw-alias-label-secondary);user-select:none;background:0 0;border:.5px solid #0000;align-items:center;gap:6px;padding:0 10px;font-size:12px;line-height:18px;transition:all .12s;display:inline-flex}.SRqrhW_credential button.SRqrhW_regionOption:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}.SRqrhW_credential button.SRqrhW_regionOptionActive{border-color:var(--dsw-alias-border-l4);background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);font-weight:500}.SRqrhW_regionOptionDisabled{cursor:not-allowed;opacity:.5}.SRqrhW_editButton{box-sizing:border-box;font:inherit;background:0 0;margin-left:auto;font-size:12px;line-height:18px;border:1px solid var(--dsw-alias-border-l2)!important;border-radius:14px!important;height:28px!important;padding:0 10px!important}.SRqrhW_editButton:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover-solid)}.SRqrhW_editor{background:var(--dsw-alias-bg-module-platform);border-radius:12px;padding:14px 16px}.SRqrhW_customized{border:.5px solid var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-xl,12px);background:var(--dsw-alias-bg-module-platform);margin-top:12px;transition:all .12s;position:relative;overflow:hidden}.SRqrhW_customizedSummary{box-sizing:border-box;border-radius:var(--dsw-radius-xl,12px);cursor:pointer;width:100%;min-height:52px;color:var(--dsw-alias-label-primary);user-select:none;flex-wrap:wrap;align-items:center;gap:8px;margin:0;padding:12px 150px 12px 14px;font-size:13px;font-weight:600;line-height:18px;list-style:none;transition:background .12s;display:flex}.SRqrhW_customizedSummary:hover{background:var(--dsw-alias-interactive-bg-hover)}.SRqrhW_modelSummaryBadge{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-tertiary);border-radius:4px;align-items:center;padding:1px 6px;font-size:11px;font-weight:400;line-height:16px;display:inline-flex}.SRqrhW_customizedSummary::-webkit-details-marker{display:none}.SRqrhW_customizedSummary:before{content:\"\";border-bottom:1.5px solid;border-right:1.5px solid;width:5px;height:5px;transition:transform .12s;transform:rotate(-45deg)translate(-1px,-1px)}.SRqrhW_customized[open]>.SRqrhW_customizedSummary:before{transform:rotate(45deg)translate(-1px,-1px)}.SRqrhW_customized[open]>.SRqrhW_customizedSummary{border-bottom:.5px solid var(--dsw-alias-border-l2);border-bottom-right-radius:0;border-bottom-left-radius:0}.SRqrhW_customizedBody{padding:12px 14px 14px}.SRqrhW_modelCatalog{flex-direction:column;gap:12px;display:flex}.SRqrhW_modelList{box-sizing:border-box;flex-direction:column;gap:6px;padding:8px;display:flex}.SRqrhW_modelCatalogHead{justify-content:space-between;align-items:flex-start;gap:12px;display:flex}.SRqrhW_modelCatalogHeadCompact{justify-content:flex-end;align-items:center;gap:12px;display:flex;position:absolute;top:12px;right:14px}.SRqrhW_modelCatalogTitle{color:var(--dsw-alias-label-secondary);font-size:12px;font-weight:500;line-height:18px}.SRqrhW_modelCatalogMeta{color:var(--dsw-alias-label-tertiary);font-size:12px;line-height:18px;margin:2px 0 0!important}.SRqrhW_linkButton{box-sizing:border-box;font:inherit;background:0 0;font-size:12px;line-height:18px;border:none!important;border-radius:14px!important;height:28px!important;padding:0 10px!important}.SRqrhW_linkButton:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover)}.SRqrhW_modelChoice{border-radius:6px;flex-direction:column;gap:4px;padding:6px 8px;font-size:13px;display:flex}.SRqrhW_modelChoice:hover{background:var(--dsw-alias-interactive-bg-hover)}.SRqrhW_modelChoiceHead{grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:8px;min-height:28px;display:grid}.SRqrhW_modelChoiceLabel{cursor:pointer;grid-template-columns:16px minmax(0,1fr);align-items:center;gap:8px;display:grid}.SRqrhW_modelChoiceLabel input[type=checkbox]{width:16px;height:16px;margin:0}.SRqrhW_modelChoiceLabel:has(input:disabled){cursor:default}.SRqrhW_modelActions{align-items:center;gap:8px;display:flex}.SRqrhW_modelName,.SRqrhW_modelDetails,.SRqrhW_modelMetadata{flex-wrap:wrap;align-items:center;min-width:0;display:flex}.SRqrhW_modelName{gap:2px 6px}.SRqrhW_modelDetails{justify-content:space-between;gap:4px 12px;padding-inline-start:24px}.SRqrhW_modelMetadata{color:var(--dsw-alias-label-tertiary);gap:2px 8px;font-size:11px;line-height:18px}.SRqrhW_modelMetadata code{overflow-wrap:anywhere;min-width:0}.SRqrhW_modelTier{flex-wrap:wrap;align-items:center;gap:4px 8px;display:flex}.SRqrhW_credential button.SRqrhW_modelTierSelect{box-sizing:border-box;border-radius:var(--dsw-radius-md,8px);background:var(--dsw-alias-bg-layer-1);height:28px;color:inherit;font:inherit;cursor:pointer;border:0;align-items:center;gap:12px;padding:0 10px;font-size:12px;display:inline-flex}.SRqrhW_credential button.SRqrhW_modelTierSelect:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover)}.SRqrhW_credential button.SRqrhW_modelTierSelect:focus-visible{outline:var(--dsw-focus-ring-width,2px) solid var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary));outline-offset:2px}.SRqrhW_modelChoiceName{text-overflow:ellipsis;white-space:nowrap;min-width:0;overflow:hidden}.SRqrhW_modelRate,.SRqrhW_modelMissing{color:var(--dsw-alias-label-tertiary);white-space:nowrap;font-size:11px;line-height:18px}.SRqrhW_modelRate{font-variant-numeric:tabular-nums}.SRqrhW_credential button.SRqrhW_modelDelete{border-radius:var(--dsw-radius-sm,6px);height:28px;color:var(--dsw-alias-state-error-primary);font:inherit;white-space:nowrap;cursor:pointer;background:0 0;border:0;padding:0 10px;font-size:12px;line-height:18px}.SRqrhW_credential button.SRqrhW_modelDelete:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover-danger)}.SRqrhW_credential button.SRqrhW_modelDelete:disabled{opacity:.4;cursor:default}.SRqrhW_credential button.SRqrhW_modelDelete:focus-visible{outline:var(--dsw-focus-ring-width,2px) solid var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary));outline-offset:2px}@media (prefers-reduced-motion:reduce){.SRqrhW_customizedSummary:before{transition:none}}.SRqrhW_head{justify-content:space-between;align-items:center;gap:12px;margin-bottom:20px;display:flex}.SRqrhW_heading{margin:0;font-size:16px;font-weight:500;line-height:24px}.SRqrhW_status{color:var(--dsw-alias-label-secondary);font-size:12px}.SRqrhW_configured,.SRqrhW_success{color:var(--dsw-alias-state-success-primary)}.SRqrhW_label{color:var(--dsw-alias-label-secondary);font-size:12px;font-weight:500;line-height:18px;display:block}.SRqrhW_input{box-sizing:border-box;border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-1);width:100%;height:32px;color:var(--dsw-alias-label-primary);border-radius:8px;outline:none;margin-top:6px;padding:0 10px}.SRqrhW_input:focus{border-color:var(--dsw-alias-brand-primary)}.SRqrhW_input::placeholder{color:var(--dsw-alias-label-dimmed)}.SRqrhW_input:disabled{cursor:not-allowed;opacity:.4}.SRqrhW_hint{color:var(--dsw-alias-label-secondary);font-size:12px}.SRqrhW_actions{justify-content:flex-end;gap:8px;margin-top:14px;display:flex}.SRqrhW_credential button:not(:where([data-qoder-features] button)){box-sizing:border-box;cursor:pointer;height:32px;color:var(--dsw-alias-label-primary);border:1px solid #0000;border-radius:16px;justify-content:center;align-items:center;padding:0 12px;line-height:20px;display:inline-flex}.SRqrhW_credential button:not(:where([data-qoder-features] button)):disabled{cursor:not-allowed;opacity:.4}.SRqrhW_primary{background:var(--dsw-alias-button-primary-fill);color:var(--dsw-alias-label-primary-foreground)!important}.SRqrhW_primary:hover:not(:disabled){background:var(--dsw-alias-button-primary-hover)}.SRqrhW_secondary{background:0 0;border-color:var(--dsw-alias-border-l2)!important}.SRqrhW_secondary:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover)}.SRqrhW_danger{background:0 0;border-color:var(--dsw-alias-state-error-primary)!important;color:var(--dsw-alias-state-error-primary)!important}.SRqrhW_danger:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover-danger)}.SRqrhW_error{color:var(--dsw-alias-state-error-primary);font-size:12px}.SRqrhW_success{font-size:12px}.SRqrhW_featureSection{flex-direction:column;margin-top:24px;display:flex}.SRqrhW_featureSectionTitle{color:var(--dsw-alias-label-primary);font-size:14px;font-weight:600;line-height:22px}.SRqrhW_featureTitle{color:var(--dsw-alias-label-primary);font-size:14px;font-weight:400;line-height:22px}.SRqrhW_featureHint{color:var(--dsw-alias-label-tertiary);font-size:12px;line-height:18px}.SRqrhW_featureSetting{border-bottom:.5px solid var(--dsw-alias-border-l2);flex-direction:column;gap:8px;padding:16px 0;display:flex}.SRqrhW_featureSetting:last-of-type{border-bottom:none}.SRqrhW_featureToggleRow{flex-direction:row;justify-content:space-between;align-items:center;gap:16px}.SRqrhW_featureDescription{overflow-wrap:anywhere;flex-direction:column;flex:1;gap:4px;min-width:0;display:flex}.SRqrhW_featureControl{flex:none;max-width:45%}.SRqrhW_searchModeSwitcher{box-sizing:border-box;border-radius:var(--dsw-radius-md,8px);background:var(--dsw-alias-bg-module-platform);max-width:100%;height:36px;color:var(--dsw-alias-label-primary);font:inherit;white-space:nowrap;cursor:pointer;border:none;align-items:center;gap:12px;padding:0 14px;font-size:14px;line-height:22px;display:inline-flex}.SRqrhW_searchModeSwitcher:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover)}.SRqrhW_searchModeSwitcher:focus-visible{outline:var(--dsw-focus-ring-width,2px) solid var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary));outline-offset:2px}.SRqrhW_searchModeSwitcher:disabled{cursor:not-allowed;opacity:.4}.SRqrhW_searchModeSwitcherLabel{text-overflow:ellipsis;max-width:240px;overflow:hidden}.SRqrhW_searchModeChevron{flex:none}.SRqrhW_accountSection{border:.5px solid var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-xl,12px);background:var(--dsw-alias-bg-module-platform);flex-direction:column;gap:10px;margin-top:12px;padding:12px 14px;display:flex}.SRqrhW_accountHead{justify-content:space-between;align-items:center;gap:8px;display:flex}.SRqrhW_userInfo{align-items:center;gap:10px;min-width:0;display:flex}.SRqrhW_avatar{background:var(--dsw-alias-brand-primary);width:32px;height:32px;color:var(--dsw-alias-label-primary-foreground);text-transform:uppercase;border-radius:50%;flex-shrink:0;justify-content:center;align-items:center;font-size:14px;font-weight:600;display:flex}.SRqrhW_userDetails{flex-direction:column;gap:2px;min-width:0;display:flex}.SRqrhW_userName{color:var(--dsw-alias-label-primary);text-overflow:ellipsis;white-space:nowrap;font-size:13px;font-weight:600;overflow:hidden}.SRqrhW_userEmail{color:var(--dsw-alias-label-tertiary);text-overflow:ellipsis;white-space:nowrap;font-size:11px;overflow:hidden}.SRqrhW_refreshBtn{border:1px solid var(--dsw-alias-border-l2)!important;height:26px!important;color:var(--dsw-alias-label-secondary)!important;background:0 0!important;border-radius:13px!important;padding:0 8px!important;font-size:12px!important}.SRqrhW_refreshBtn:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover)!important}.SRqrhW_quotaBlock{border-top:1px solid var(--dsw-alias-border-l2);flex-direction:column;gap:6px;padding-top:8px;display:flex}.SRqrhW_quotaHeader{flex-wrap:wrap;align-items:center;gap:8px;display:flex}.SRqrhW_quotaLabel{color:var(--dsw-alias-label-secondary);margin-inline-end:auto;font-size:12px;font-weight:600}.SRqrhW_quotaTop{justify-content:space-between;align-items:baseline;gap:8px;font-size:12px;display:flex}.SRqrhW_quotaStatus{color:var(--dsw-alias-state-error-primary);font-size:12px}.SRqrhW_quotaModelScope{color:var(--dsw-alias-label-secondary);overflow-wrap:anywhere;font-size:12px}.SRqrhW_quotaModelScope summary{cursor:pointer}.SRqrhW_accountRefreshStatus{flex-wrap:wrap;gap:4px 8px;display:flex}.SRqrhW_quotaDescription{color:var(--dsw-alias-label-tertiary);font-size:11px;line-height:16px;margin:0!important}.SRqrhW_quotaProgress{background:var(--dsw-alias-border-l3);width:100%;height:6px;accent-color:var(--dsw-alias-brand-primary);-webkit-appearance:none;appearance:none;border:0;border-radius:999px;overflow:hidden}.SRqrhW_quotaProgress::-webkit-progress-bar{background:var(--dsw-alias-border-l3);border-radius:999px}.SRqrhW_quotaProgress::-webkit-progress-value{background:var(--dsw-alias-brand-primary);border-radius:999px}.SRqrhW_quotaProgress::-moz-progress-bar{background:var(--dsw-alias-brand-primary);border-radius:999px}.SRqrhW_quotaMeta{color:var(--dsw-alias-label-tertiary);justify-content:space-between;align-items:center;gap:8px;font-size:11px;display:flex}.SRqrhW_accountLoadingText,.SRqrhW_accountEmptyText{color:var(--dsw-alias-label-tertiary);margin:0;font-size:12px}.SRqrhW_userNameRow{align-items:center;gap:8px;display:flex}.SRqrhW_planBadge{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-brand-primary);border-radius:4px;align-items:center;padding:1px 6px;font-size:11px;font-weight:600;line-height:16px;display:inline-flex}.SRqrhW_orgTag{color:var(--dsw-alias-label-tertiary);font-size:11px}.SRqrhW_suspendedBanner{background:var(--dsw-alias-state-error-subtle,#ff4d4f1a);color:var(--dsw-alias-state-error-primary);border-radius:6px;align-items:center;gap:6px;margin-bottom:8px;padding:6px 10px;font-size:12px;display:flex}";
		const tagId$1 = "dsh-provider-qoder/QoderCredentialCard.module.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId$1) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "dsh-provider-qoder";
			tag.dataset.pluginCss = tagId$1;
			tag.textContent = css$1;
			document.head.appendChild(tag);
		}
		var QoderCredentialCard_module_css_default = {
			"accountEmptyText": "SRqrhW_accountEmptyText",
			"accountHead": "SRqrhW_accountHead",
			"accountLoadingText": "SRqrhW_accountLoadingText",
			"accountRefreshStatus": "SRqrhW_accountRefreshStatus",
			"accountSection": "SRqrhW_accountSection",
			"actions": "SRqrhW_actions",
			"avatar": "SRqrhW_avatar",
			"configured": "SRqrhW_configured",
			"connectionActions": "SRqrhW_connectionActions",
			"connectionBody": "SRqrhW_connectionBody",
			"connectionHead": "SRqrhW_connectionHead",
			"credential": "SRqrhW_credential",
			"credentialDot": "SRqrhW_credentialDot",
			"credentialDotConfigured": "SRqrhW_credentialDotConfigured",
			"credentialDotMissing": "SRqrhW_credentialDotMissing",
			"credentialEditor": "SRqrhW_credentialEditor",
			"credentialIdentity": "SRqrhW_credentialIdentity",
			"credentialName": "SRqrhW_credentialName",
			"credentialRowHead": "SRqrhW_credentialRowHead",
			"customized": "SRqrhW_customized",
			"customizedBody": "SRqrhW_customizedBody",
			"customizedSummary": "SRqrhW_customizedSummary",
			"danger": "SRqrhW_danger",
			"dangerText": "SRqrhW_dangerText",
			"editButton": "SRqrhW_editButton",
			"editor": "SRqrhW_editor",
			"error": "SRqrhW_error",
			"featureControl": "SRqrhW_featureControl",
			"featureDescription": "SRqrhW_featureDescription",
			"featureHint": "SRqrhW_featureHint",
			"featureSection": "SRqrhW_featureSection",
			"featureSectionTitle": "SRqrhW_featureSectionTitle",
			"featureSetting": "SRqrhW_featureSetting",
			"featureTitle": "SRqrhW_featureTitle",
			"featureToggleRow": "SRqrhW_featureToggleRow",
			"head": "SRqrhW_head",
			"heading": "SRqrhW_heading",
			"hint": "SRqrhW_hint",
			"input": "SRqrhW_input",
			"label": "SRqrhW_label",
			"linkButton": "SRqrhW_linkButton",
			"loginProgress": "SRqrhW_loginProgress",
			"managementPanel": "SRqrhW_managementPanel",
			"modelActions": "SRqrhW_modelActions",
			"modelCatalog": "SRqrhW_modelCatalog",
			"modelCatalogHead": "SRqrhW_modelCatalogHead",
			"modelCatalogHeadCompact": "SRqrhW_modelCatalogHeadCompact",
			"modelCatalogMeta": "SRqrhW_modelCatalogMeta",
			"modelCatalogTitle": "SRqrhW_modelCatalogTitle",
			"modelChoice": "SRqrhW_modelChoice",
			"modelChoiceHead": "SRqrhW_modelChoiceHead",
			"modelChoiceLabel": "SRqrhW_modelChoiceLabel",
			"modelChoiceName": "SRqrhW_modelChoiceName",
			"modelDelete": "SRqrhW_modelDelete",
			"modelDetails": "SRqrhW_modelDetails",
			"modelList": "SRqrhW_modelList",
			"modelMetadata": "SRqrhW_modelMetadata",
			"modelMissing": "SRqrhW_modelMissing",
			"modelName": "SRqrhW_modelName",
			"modelRate": "SRqrhW_modelRate",
			"modelSummaryBadge": "SRqrhW_modelSummaryBadge",
			"modelTier": "SRqrhW_modelTier",
			"modelTierSelect": "SRqrhW_modelTierSelect",
			"orgTag": "SRqrhW_orgTag",
			"planBadge": "SRqrhW_planBadge",
			"primary": "SRqrhW_primary",
			"primaryLink": "SRqrhW_primaryLink",
			"quotaBlock": "SRqrhW_quotaBlock",
			"quotaDescription": "SRqrhW_quotaDescription",
			"quotaHeader": "SRqrhW_quotaHeader",
			"quotaLabel": "SRqrhW_quotaLabel",
			"quotaMeta": "SRqrhW_quotaMeta",
			"quotaModelScope": "SRqrhW_quotaModelScope",
			"quotaProgress": "SRqrhW_quotaProgress",
			"quotaStatus": "SRqrhW_quotaStatus",
			"quotaTop": "SRqrhW_quotaTop",
			"refreshBtn": "SRqrhW_refreshBtn",
			"regionBadge": "SRqrhW_regionBadge",
			"regionGroup": "SRqrhW_regionGroup",
			"regionOption": "SRqrhW_regionOption",
			"regionOptionActive": "SRqrhW_regionOptionActive",
			"regionOptionDisabled": "SRqrhW_regionOptionDisabled",
			"regionSelector": "SRqrhW_regionSelector",
			"searchModeChevron": "SRqrhW_searchModeChevron",
			"searchModeSwitcher": "SRqrhW_searchModeSwitcher",
			"searchModeSwitcherLabel": "SRqrhW_searchModeSwitcherLabel",
			"secondary": "SRqrhW_secondary",
			"sharedNote": "SRqrhW_sharedNote",
			"status": "SRqrhW_status",
			"subscriberIdentity": "SRqrhW_subscriberIdentity",
			"subscriberRow": "SRqrhW_subscriberRow",
			"success": "SRqrhW_success",
			"suspendedBanner": "SRqrhW_suspendedBanner",
			"textButton": "SRqrhW_textButton",
			"userDetails": "SRqrhW_userDetails",
			"userEmail": "SRqrhW_userEmail",
			"userInfo": "SRqrhW_userInfo",
			"userName": "SRqrhW_userName",
			"userNameRow": "SRqrhW_userNameRow"
		};
		//#endregion
		//#region src/client/QoderModelCatalog.tsx
		/** The key resets directory state whenever the active Qoder service region changes. */
		function QoderModelCatalog(props) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(RegionModelCatalog, { ...props }, props.region);
		}
		function RegionModelCatalog({ operations, models, region, disabled, fetchDisabled, hideTitle, t }) {
			const [editor] = (0, react.useState)(() => operations.getCatalogEditor?.(region, models) ?? new QoderModelCatalogEditor(region, models, operations));
			const [openTierModelId, setOpenTierModelId] = (0, react.useState)();
			const snapshot = (0, react.useSyncExternalStore)(editor.subscribe, editor.getSnapshot, editor.getSnapshot);
			(0, react.useLayoutEffect)(() => {
				editor.activate();
				return () => editor.dispose();
			}, [editor]);
			(0, react.useLayoutEffect)(() => {
				editor.replaceModels(models);
			}, [editor, models]);
			const fetching = snapshot.pending === "discovering" || snapshot.status?.refreshing === true;
			const locked = fetching || snapshot.refreshRequested || !snapshot.status;
			const failure = snapshot.failure ?? (snapshot.status?.failure === "save" ? "modelsUpdateNotSaved" : snapshot.status?.failure === "fetch" ? "modelsFetchFailed" : void 0);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
				className: QoderCredentialCard_module_css_default.modelCatalog,
				"aria-label": t("modelsTitle"),
				"aria-busy": fetching,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: hideTitle ? QoderCredentialCard_module_css_default.modelCatalogHeadCompact : QoderCredentialCard_module_css_default.modelCatalogHead,
						children: [!hideTitle ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", {
							className: QoderCredentialCard_module_css_default.modelCatalogTitle,
							children: t("modelsTitle")
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: QoderCredentialCard_module_css_default.modelCatalogMeta,
							children: t("modelsEnabled", { count: snapshot.viewModels.filter((model) => model.enabled !== false).length })
						})] }) : null, /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: QoderCredentialCard_module_css_default.linkButton,
							disabled: disabled || locked || Boolean(fetchDisabled),
							onClick: () => {
								if (!disabled && !fetchDisabled) editor.discover();
							},
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								"aria-live": "polite",
								children: fetching ? t("modelsUpdating") : t(snapshot.status ? "modelsFetch" : "modelsLoading")
							})
						})]
					}),
					snapshot.savingChanges ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ModelSaveStatus, { t }) : snapshot.hasPendingChanges && snapshot.status?.refreshing ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: QoderCredentialCard_module_css_default.modelCatalogMeta,
						role: "status",
						children: t("modelWaitingForCatalog")
					}) : null,
					failure && !fetching ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: QoderCredentialCard_module_css_default.error,
						role: "alert",
						children: t(failure)
					}) : null,
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: QoderCredentialCard_module_css_default.modelList,
						children: snapshot.viewModels.map((model) => {
							const missing = model.missingFromCatalog === true;
							const rate = renderQoderModelRate(model, t);
							const enabled = model.enabled !== false;
							const tiers = contextTiersOf(model);
							const fallbackTier = tiers.find((tier) => tier.isDefault) ?? tiers[tiers.length - 1];
							const selectedTier = resolveContextTier(model)?.key ?? fallbackTier?.key;
							const selectedTierOption = tiers.find((tier) => tier.key === selectedTier);
							const tierDisabled = disabled || locked || !enabled;
							const tierLabel = (tier) => tier.isDefault ? `${formatContextTokens(tier.tokenCount)}${t("contextTierDefaultSuffix")}` : formatContextTokens(tier.tokenCount);
							return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: QoderCredentialCard_module_css_default.modelChoice,
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: QoderCredentialCard_module_css_default.modelChoiceHead,
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
										className: QoderCredentialCard_module_css_default.modelChoiceLabel,
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
											type: "checkbox",
											checked: enabled,
											disabled: disabled || locked,
											onChange: (event) => {
												if (!disabled && !locked) editor.edit({
													action: "toggle",
													id: model.id,
													enabled: event.currentTarget.checked
												});
											}
										}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
											className: QoderCredentialCard_module_css_default.modelName,
											children: [
												/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
													className: QoderCredentialCard_module_css_default.modelChoiceName,
													children: model.name
												}),
												rate === null ? null : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
													className: QoderCredentialCard_module_css_default.modelRate,
													children: rate
												}),
												missing ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
													className: QoderCredentialCard_module_css_default.modelMissing,
													children: t("modelMissingFromCatalog")
												}) : null
											]
										})]
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
										className: QoderCredentialCard_module_css_default.modelActions,
										children: missing && !enabled ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
											type: "button",
											className: QoderCredentialCard_module_css_default.modelDelete,
											disabled: disabled || locked,
											onClick: () => {
												editor.edit({
													action: "delete",
													id: model.id
												});
											},
											children: t("modelDelete")
										}) : null
									})]
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: QoderCredentialCard_module_css_default.modelDetails,
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
										className: QoderCredentialCard_module_css_default.modelMetadata,
										children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", { children: model.id })
									}), tiers.length > 1 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
										className: QoderCredentialCard_module_css_default.modelTier,
										children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Menu, {
											open: openTierModelId === model.id && !tierDisabled,
											onClose: () => {
												setOpenTierModelId(void 0);
											},
											items: tiers.map((tier) => ({
												id: tier.key,
												label: tierLabel(tier)
											})),
											selectedId: selectedTier,
											onSelect: (key) => {
												setOpenTierModelId(void 0);
												if (!tierDisabled && key !== selectedTier && tiers.some((tier) => tier.key === key)) editor.edit({
													action: "selectTier",
													id: model.id,
													tierKey: key
												});
											},
											align: "start",
											portal: true,
											anchor: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
												type: "button",
												className: QoderCredentialCard_module_css_default.modelTierSelect,
												"aria-label": `${model.name} ${t("contextTierLabel")}`,
												"aria-haspopup": "menu",
												"aria-expanded": openTierModelId === model.id && !tierDisabled,
												disabled: tierDisabled,
												onClick: () => {
													if (!tierDisabled) setOpenTierModelId(openTierModelId === model.id ? void 0 : model.id);
												},
												children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: selectedTierOption ? tierLabel(selectedTierOption) : "" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.IconChevronDownOutlineRegular, {
													size: 14,
													"aria-hidden": "true"
												})]
											})
										})
									}) : null]
								})]
							}, model.id);
						})
					})
				]
			});
		}
		function ModelSaveStatus({ t }) {
			const [showSaving, setShowSaving] = (0, react.useState)(false);
			(0, react.useEffect)(() => {
				const timer = setTimeout(() => setShowSaving(true), 500);
				return () => clearTimeout(timer);
			}, []);
			return showSaving ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
				className: QoderCredentialCard_module_css_default.modelCatalogMeta,
				role: "status",
				children: t("saving")
			}) : null;
		}
		//#endregion
		//#region src/client/QoderFeatureSettings.tsx
		function QoderFeatureSettings({ operations, snapshot, t }) {
			const [saving, setSaving] = (0, react.useState)(false);
			const [searchMenuOpen, setSearchMenuOpen] = (0, react.useState)(false);
			const [failed, setFailed] = (0, react.useState)();
			const pending = (0, react.useRef)(false);
			const mounted = (0, react.useRef)(true);
			(0, react.useLayoutEffect)(() => {
				mounted.current = true;
				return () => {
					mounted.current = false;
				};
			}, []);
			const writable = snapshot.status === "ready" && snapshot.writable && !saving;
			const mode = snapshot.value?.webSearchMode ?? "auto";
			const save = async (write) => {
				if (!writable || pending.current) return;
				pending.current = true;
				setSaving(true);
				setFailed(void 0);
				try {
					const accepted = await write();
					if (mounted.current) setFailed(accepted.ok ? void 0 : operationNotice(accepted.error, "featureSaveFailed"));
				} catch {
					if (mounted.current) setFailed("featureSaveFailed");
				} finally {
					pending.current = false;
					if (mounted.current) setSaving(false);
				}
			};
			const searchModes = [
				["auto", "searchModeAuto"],
				["always", "searchModeAlways"],
				["disabled", "searchModeDisabled"]
			];
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
				className: QoderCredentialCard_module_css_default.featureSection,
				"data-qoder-features": true,
				"aria-label": t("featuresTitle"),
				"aria-busy": saving,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", {
						className: QoderCredentialCard_module_css_default.featureSectionTitle,
						children: t("featuresTitle")
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: `${QoderCredentialCard_module_css_default.featureSetting} ${QoderCredentialCard_module_css_default.featureToggleRow}`,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
							className: QoderCredentialCard_module_css_default.featureDescription,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: QoderCredentialCard_module_css_default.featureTitle,
								children: t("searchModeLabel")
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: QoderCredentialCard_module_css_default.featureHint,
								children: t("searchModeHint")
							})]
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: QoderCredentialCard_module_css_default.featureControl,
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Menu, {
								open: searchMenuOpen && writable,
								onClose: () => {
									setSearchMenuOpen(false);
								},
								items: searchModes.map(([id, label]) => ({
									id,
									label: t(label)
								})),
								selectedId: mode,
								onSelect: (id) => {
									setSearchMenuOpen(false);
									const selected = searchModes.find(([value]) => value === id)?.[0];
									if (selected !== void 0 && mode !== selected) save(() => operations.storeWebSearchMode(selected));
								},
								align: "end",
								portal: true,
								anchor: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
									type: "button",
									className: QoderCredentialCard_module_css_default.searchModeSwitcher,
									"aria-haspopup": "menu",
									"aria-expanded": searchMenuOpen && writable,
									"aria-label": t("searchModeLabel"),
									disabled: !writable,
									onClick: () => {
										if (writable) setSearchMenuOpen(!searchMenuOpen);
									},
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: QoderCredentialCard_module_css_default.searchModeSwitcherLabel,
										children: t(searchModes.find(([value]) => value === mode)[1])
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.IconChevronDownOutlineRegular, {
										className: QoderCredentialCard_module_css_default.searchModeChevron,
										size: 14,
										"aria-hidden": "true"
									})]
								})
							})
						})]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: `${QoderCredentialCard_module_css_default.featureSetting} ${QoderCredentialCard_module_css_default.featureToggleRow}`,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
							className: QoderCredentialCard_module_css_default.featureDescription,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: QoderCredentialCard_module_css_default.featureTitle,
								children: t("imageSearchLabel")
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: QoderCredentialCard_module_css_default.featureHint,
								children: t("imageSearchHint")
							})]
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Switch, {
							label: t("imageSearchLabel"),
							title: t("imageSearchHint"),
							checked: snapshot.value?.imageSearchEnabled ?? true,
							disabled: !writable,
							onChange: (enabled) => {
								save(() => operations.storeImageSearchEnabled(enabled));
							}
						})]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: `${QoderCredentialCard_module_css_default.featureSetting} ${QoderCredentialCard_module_css_default.featureToggleRow}`,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
							className: QoderCredentialCard_module_css_default.featureDescription,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: QoderCredentialCard_module_css_default.featureTitle,
								children: t("imageGenLabel")
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: QoderCredentialCard_module_css_default.featureHint,
								children: t("imageGenHint")
							})]
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Switch, {
							label: t("imageGenLabel"),
							title: t("imageGenHint"),
							checked: snapshot.value?.imageGenEnabled ?? true,
							disabled: !writable,
							onChange: (enabled) => {
								save(() => operations.storeImageGenEnabled(enabled));
							}
						})]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: `${QoderCredentialCard_module_css_default.featureSetting} ${QoderCredentialCard_module_css_default.featureToggleRow}`,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
							className: QoderCredentialCard_module_css_default.featureDescription,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: QoderCredentialCard_module_css_default.featureTitle,
								children: t("contextSelectSettingLabel")
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: QoderCredentialCard_module_css_default.featureHint,
								children: t("contextSelectSettingHint")
							})]
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Switch, {
							label: t("contextSelectSettingLabel"),
							title: t("contextSelectSettingHint"),
							checked: snapshot.value?.showContextSelect ?? true,
							disabled: !writable,
							onChange: (enabled) => {
								save(() => operations.storeShowContextSelect(enabled));
							}
						})]
					}),
					failed ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: QoderCredentialCard_module_css_default.error,
						role: "alert",
						children: t(failed)
					}) : null
				]
			});
		}
		//#endregion
		//#region src/client/QoderAccountCard.tsx
		function formatAccountDate(locale, dateStr) {
			if (!dateStr) return void 0;
			const date = new Date(dateStr);
			if (Number.isNaN(date.getTime())) return void 0;
			return date.toLocaleString(locale, {
				dateStyle: "medium",
				timeStyle: "short"
			});
		}
		/**
		* Settings card for the Qoder subscription: credential state, subscriber
		* profile, and every quota block the provider reports. Region changes remount
		* the account state before any old profile can be displayed.
		*/
		function QoderAccountCard(props) {
			const modelSnapshot = (0, react.useSyncExternalStore)(props.operations.subscribeModels, props.operations.getModelSnapshot, props.operations.getModelSnapshot);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(RegionAccountCard, {
				...props,
				modelSnapshot
			}, regionOf(modelSnapshot.value));
		}
		function RegionAccountCard({ operations, t, activeLocale, modelSnapshot }) {
			const [credentialState, setCredentialState] = (0, react.useState)({ status: "loading" });
			const [accountState, setAccountState] = (0, react.useState)({ status: "idle" });
			const [refreshing, setRefreshing] = (0, react.useState)(false);
			const latestAccountRequest = (0, react.useRef)(0);
			const latestCredentialRequest = (0, react.useRef)(0);
			const browserSubscriber = (0, react.useRef)(void 0);
			(0, react.useLayoutEffect)(() => () => {
				latestAccountRequest.current++;
				latestCredentialRequest.current++;
			}, []);
			const loadAccount = (0, react.useCallback)(async (force = false) => {
				const requestId = ++latestAccountRequest.current;
				if (force) {
					setRefreshing(true);
					setAccountState((current) => current.status === "ready" ? {
						...current,
						refreshFailed: false
					} : current);
				} else setAccountState({ status: "loading" });
				try {
					const result = await operations.getAccount(force);
					if (requestId !== latestAccountRequest.current) return;
					if (result?.ok) {
						setAccountState({
							status: "ready",
							account: result.value
						});
						return;
					}
				} catch {} finally {
					if (requestId === latestAccountRequest.current) setRefreshing(false);
				}
				if (requestId !== latestAccountRequest.current) return;
				setAccountState((current) => current.status === "ready" && force ? {
					...current,
					refreshFailed: true
				} : { status: "failed" });
			}, [operations]);
			const loadCredential = (0, react.useCallback)(async () => {
				const requestId = ++latestCredentialRequest.current;
				setCredentialState({ status: "loading" });
				const result = await operations.describe();
				if (requestId !== latestCredentialRequest.current) return;
				const info = result.ok ? result.value : void 0;
				const configured = info?.configured === true && !isEnvironmentCredentialSource(info.source);
				const subscriber = configured ? info.browserSubscriberId : void 0;
				const sameSubscriber = subscriber !== void 0 && subscriber === browserSubscriber.current;
				browserSubscriber.current = subscriber;
				if (!sameSubscriber) {
					latestAccountRequest.current++;
					setRefreshing(false);
					if (configured) loadAccount();
					else setAccountState({ status: "idle" });
				}
				setCredentialState(info ? {
					status: "ready",
					info
				} : { status: "failed" });
			}, [loadAccount, operations]);
			(0, react.useEffect)(() => {
				loadCredential();
				return operations.subscribe(() => {
					loadCredential();
				});
			}, [loadCredential, operations]);
			const configured = credentialState.status === "ready" && credentialState.info.configured && !isEnvironmentCredentialSource(credentialState.info.source);
			if (credentialState.status === "loading") return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("section", {
				className: QoderCredentialCard_module_css_default.credential,
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: t("loading") })
			});
			if (credentialState.status === "failed") return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
				className: QoderCredentialCard_module_css_default.credential,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
					className: QoderCredentialCard_module_css_default.error,
					role: "alert",
					children: t("loadFailed")
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
					type: "button",
					className: QoderCredentialCard_module_css_default.secondary,
					onClick: () => {
						loadCredential();
					},
					children: t("retry")
				})]
			});
			const locale = activeLocale();
			const formatCredits = new Intl.NumberFormat(locale, { maximumFractionDigits: 2 }).format;
			const renderQuota = (key, fallbackLabel, quota) => {
				if (!quota) return null;
				const { total, used, remaining, unit, modelFamilies, modelKeys } = quota;
				const title = resolveLocalizedText(quota.title, locale);
				const description = resolveLocalizedText(quota.description, locale);
				const expiresAt = formatAccountDate(locale, quota.expiresAt);
				const hasModelScope = Boolean(modelFamilies?.length || modelKeys?.length);
				const hasBalance = total !== void 0 || used !== void 0 || remaining !== void 0;
				const showAvailable = quota.available === true && !hasBalance;
				const label = title ?? fallbackLabel;
				let status;
				switch (quota.status) {
					case "QUOTA_DETAIL_STATUS_EXHAUSTED":
						status = t("quotaStatusExhausted");
						break;
					case "QUOTA_DETAIL_STATUS_EXPIRED":
						status = t("quotaStatusExpired");
						break;
					case "QUOTA_DETAIL_STATUS_SUSPENDED":
						status = t("quotaStatusSuspended");
						break;
					default: if (quota.available === false) status = t("quotaStatusUnavailable");
				}
				if (!hasBalance && !status && !showAvailable && !title && !description && !expiresAt && !hasModelScope) return null;
				const displayUnit = unit.toLowerCase() === "credits" ? "Credits" : unit;
				const balance = remaining === void 0 ? void 0 : t("quotaRemaining", {
					value: formatCredits(remaining),
					unit: displayUnit
				});
				const usage = used === void 0 ? total === void 0 ? void 0 : t("quotaTotal", {
					total: formatCredits(total),
					unit: displayUnit
				}) : total === void 0 ? t("quotaUsedOnly", {
					used: formatCredits(used),
					unit: displayUnit
				}) : t("quotaUsed", {
					used: formatCredits(used),
					total: formatCredits(total),
					unit: displayUnit
				});
				return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: QoderCredentialCard_module_css_default.quotaBlock,
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: QoderCredentialCard_module_css_default.quotaHeader,
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: QoderCredentialCard_module_css_default.quotaLabel,
									children: label
								}),
								status ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", {
									className: QoderCredentialCard_module_css_default.quotaStatus,
									children: status
								}) : null,
								!status && showAvailable ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: QoderCredentialCard_module_css_default.quotaMeta,
									children: t("quotaStatusAvailable")
								}) : null,
								balance ? status ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: QoderCredentialCard_module_css_default.quotaMeta,
									children: balance
								}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", { children: balance }) : null
							]
						}),
						usage ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: QoderCredentialCard_module_css_default.quotaTop,
							children: usage
						}) : null,
						total !== void 0 && total > 0 && used !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("progress", {
							className: QoderCredentialCard_module_css_default.quotaProgress,
							max: total,
							value: Math.max(0, Math.min(total, used)),
							"aria-label": `${label} ${usage}`
						}) : null,
						description ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: QoderCredentialCard_module_css_default.quotaDescription,
							children: description
						}) : null,
						expiresAt ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: QoderCredentialCard_module_css_default.quotaMeta,
							children: t("dedicatedResourceExpiresAt", { value: expiresAt })
						}) : null,
						hasModelScope ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("details", {
							className: QoderCredentialCard_module_css_default.quotaModelScope,
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("summary", { children: t("quotaModelScope") }),
								modelFamilies?.length ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", { children: t("quotaModelFamilies", { value: modelFamilies.join(", ") }) }) : null,
								modelKeys?.length ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", { children: t("quotaModelKeys", { value: modelKeys.join(", ") }) }) : null
							]
						}) : null
					]
				}, key);
			};
			const renderAccount = () => {
				if (!configured) return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: QoderCredentialCard_module_css_default.accountSection,
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: QoderCredentialCard_module_css_default.accountEmptyText,
						children: t("accountCredentialHint")
					})
				});
				if (accountState.status === "loading") return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: QoderCredentialCard_module_css_default.accountSection,
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: QoderCredentialCard_module_css_default.accountLoadingText,
						children: t("accountLoading")
					})
				});
				if (accountState.status === "failed") return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: QoderCredentialCard_module_css_default.accountSection,
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: QoderCredentialCard_module_css_default.accountHead,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: QoderCredentialCard_module_css_default.error,
							children: t("accountFailed")
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: QoderCredentialCard_module_css_default.refreshBtn,
							onClick: () => {
								loadAccount(true);
							},
							children: t("retry")
						})]
					})
				});
				if (accountState.status !== "ready") return null;
				const { profile, usage, plan, updatedAt } = accountState.account;
				const avatarInitial = (profile.name || profile.email || "Q").charAt(0).toUpperCase();
				const planExpiry = formatAccountDate(locale, plan?.endDate);
				const lastUpdated = formatAccountDate(locale, updatedAt);
				const isSuspended = plan?.organization?.isSuspended === true;
				const quotaBlocks = [
					renderQuota("userQuota", t("userQuotaTitle"), usage?.userQuota),
					renderQuota("addOnQuota", t("addOnQuotaTitle"), usage?.addOnQuota),
					renderQuota("orgResource", t("orgResourceTitle"), usage?.orgResourcePackage),
					...(usage?.dedicatedResourcePackages ?? []).map((pkg, index) => renderQuota(`dedicatedResource-${pkg.id ?? index}`, t("dedicatedResourceTitle"), pkg))
				].filter(Boolean);
				return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: QoderCredentialCard_module_css_default.accountSection,
					children: [
						isSuspended ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: QoderCredentialCard_module_css_default.suspendedBanner,
							role: "alert",
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("accountSuspended") })
						}) : null,
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: QoderCredentialCard_module_css_default.accountHead,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: QoderCredentialCard_module_css_default.userInfo,
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: QoderCredentialCard_module_css_default.avatar,
									"aria-hidden": "true",
									children: avatarInitial
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: QoderCredentialCard_module_css_default.userDetails,
									children: [
										/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
											className: QoderCredentialCard_module_css_default.userNameRow,
											children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
												className: QoderCredentialCard_module_css_default.userName,
												children: profile.name || "Qoder Subscriber"
											}), plan?.planTierName ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
												className: QoderCredentialCard_module_css_default.planBadge,
												children: plan.planTierName
											}) : null]
										}),
										profile.email ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: QoderCredentialCard_module_css_default.userEmail,
											children: profile.email
										}) : null,
										planExpiry ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: QoderCredentialCard_module_css_default.quotaMeta,
											children: t("planExpiresAt", { value: planExpiry })
										}) : null,
										plan?.organization?.orgName ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: QoderCredentialCard_module_css_default.orgTag,
											children: t("organization", { name: plan.organization.orgName })
										}) : null
									]
								})]
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: QoderCredentialCard_module_css_default.refreshBtn,
								disabled: refreshing,
								onClick: () => {
									loadAccount(true);
								},
								children: refreshing ? t("refreshing") : accountState.refreshFailed ? t("retry") : t("refresh")
							})]
						}),
						accountState.refreshFailed ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: QoderCredentialCard_module_css_default.accountRefreshStatus,
							role: "status",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: QoderCredentialCard_module_css_default.error,
								children: t("accountRefreshFailed")
							}), lastUpdated ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("time", {
								className: QoderCredentialCard_module_css_default.quotaMeta,
								dateTime: updatedAt,
								children: t("accountLastUpdated", { value: lastUpdated })
							}) : null]
						}) : null,
						usage?.isQuotaExceeded ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: QoderCredentialCard_module_css_default.error,
							role: "status",
							children: t("quotaExceeded")
						}) : null,
						quotaBlocks.length ? quotaBlocks : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: QoderCredentialCard_module_css_default.accountEmptyText,
							children: t("noQuota")
						})
					]
				});
			};
			const currentRegion = regionOf(modelSnapshot.value);
			const currentModels = modelsOf(modelSnapshot.value, currentRegion);
			const canModifyModels = modelSnapshot.status === "ready" && modelSnapshot.writable;
			const renderModelCatalogSection = () => {
				return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("details", {
					className: QoderCredentialCard_module_css_default.customized,
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("summary", {
						className: QoderCredentialCard_module_css_default.customizedSummary,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("modelsTitle") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: QoderCredentialCard_module_css_default.modelSummaryBadge,
							children: t("modelsEnabled", { count: currentModels.filter((model) => model.enabled !== false).length })
						})]
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: QoderCredentialCard_module_css_default.customizedBody,
						children: modelSnapshot.status === "loading" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: QoderCredentialCard_module_css_default.hint,
							children: t("modelsLoading")
						}) : modelSnapshot.status === "unavailable" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: QoderCredentialCard_module_css_default.error,
							children: t("modelsUnavailable")
						}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(QoderModelCatalog, {
							region: currentRegion,
							operations,
							models: currentModels,
							disabled: !canModifyModels,
							fetchDisabled: !configured,
							hideTitle: true,
							t
						})
					})]
				});
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
				className: QoderCredentialCard_module_css_default.credential,
				"aria-label": t("accountTitle"),
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: QoderCredentialCard_module_css_default.head,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h2", {
							className: QoderCredentialCard_module_css_default.heading,
							children: t("accountTitle")
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: configured ? `${QoderCredentialCard_module_css_default.status} ${QoderCredentialCard_module_css_default.configured}` : QoderCredentialCard_module_css_default.status,
							children: configured ? t("configured") : t("missing")
						})]
					}),
					renderAccount(),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(QoderFeatureSettings, {
						operations,
						snapshot: modelSnapshot,
						t
					}),
					renderModelCatalogSection()
				]
			});
		}
		//#endregion
		//#region src/client/QoderBrowserLogin.tsx
		/** A single current identity, with browser and PAT management revealed only when needed. */
		function QoderBrowserLogin({ region, operations, credentials, onBusyChange, t }) {
			const [view, setView] = (0, react.useState)();
			const [pat, setPat] = (0, react.useState)();
			const [profile, setProfile] = (0, react.useState)();
			const [busy, setBusy] = (0, react.useState)(false);
			const [error, setError] = (0, react.useState)();
			const [readFailed, setReadFailed] = (0, react.useState)(false);
			const [editing, setEditing] = (0, react.useState)(false);
			const [menu, setMenu] = (0, react.useState)(false);
			const [draft, setDraft] = (0, react.useState)("");
			const [copyFailed, setCopyFailed] = (0, react.useState)(false);
			const [copied, setCopied] = (0, react.useState)(false);
			const [now, setNow] = (0, react.useState)(Date.now());
			const [accountRevision, setAccountRevision] = (0, react.useState)(0);
			const mounted = (0, react.useRef)(false);
			const revision = (0, react.useRef)(0);
			const mutating = (0, react.useRef)(false);
			const waitingRef = (0, react.useRef)(false);
			const wakeRef = (0, react.useRef)(void 0);
			const attempt = view?.attempt;
			const pending = attempt !== void 0 && [
				"waiting",
				"verifying",
				"saving"
			].includes(attempt.phase);
			const connected = view?.configured === true && !view.expired;
			const identity = view?.method === "browser" ? view.profile : profile;
			const patConfigured = pat?.configured === true && !isEnvironmentCredentialSource(pat.source);
			const remaining = Math.max(0, Math.ceil(((attempt?.expiresAt ?? now) - now) / 1e3));
			const read = async () => {
				const described = await (credentials.describePat ?? credentials.describe)();
				const info = described.ok ? described.value : void 0;
				const result = operations ? await operations.read(region) : void 0;
				if (result && !result.ok) throw new Error("Authorization status unavailable");
				if (!result && !info) throw new Error("Credential status unavailable");
				return {
					info,
					value: result?.value ?? {
						region,
						method: "pat",
						configured: info?.configured === true && !isEnvironmentCredentialSource(info.source),
						writable: false
					}
				};
			};
			(0, react.useEffect)(() => {
				mounted.current = true;
				let active = true;
				let timer;
				const poll = async (identityChanged = false) => {
					const version = revision.current;
					try {
						const result = await read();
						if (active && mounted.current && version === revision.current && !mutating.current) {
							waitingRef.current = result.value.attempt !== void 0 && [
								"waiting",
								"verifying",
								"saving"
							].includes(result.value.attempt.phase);
							setView(result.value);
							setPat(result.info);
							setReadFailed(false);
							setNow(Date.now());
							if (identityChanged) setAccountRevision((value) => value + 1);
						}
					} catch {
						if (mounted.current && version === revision.current) setReadFailed(true);
					}
					if (active && mounted.current) {
						clearTimeout(timer);
						timer = setTimeout(() => {
							poll();
						}, waitingRef.current ? 1e3 : 1e4);
					}
				};
				poll();
				wakeRef.current = () => {
					clearTimeout(timer);
					timer = setTimeout(() => {
						poll();
					}, 1e3);
				};
				const unsubscribe = credentials.subscribe?.(() => {
					if (mutating.current || !active) return;
					revision.current++;
					setProfile(void 0);
					poll(true);
				});
				return () => {
					active = false;
					mounted.current = false;
					wakeRef.current = void 0;
					clearTimeout(timer);
					unsubscribe?.();
					revision.current++;
				};
			}, [
				operations,
				credentials,
				region
			]);
			(0, react.useEffect)(() => {
				let active = true;
				setProfile(void 0);
				if (view?.method === "pat" && view.configured) {
					const version = revision.current;
					credentials.getAccount().then((result) => {
						if (active && version === revision.current && result?.ok) setProfile(result.value.profile);
					}).catch(() => {});
				}
				return () => {
					active = false;
				};
			}, [
				credentials,
				view?.method,
				view?.configured,
				accountRevision
			]);
			const mutate = async (action) => {
				if (mutating.current) return;
				const popup = action === "begin" ? window.open("about:blank", "_blank") : null;
				if (popup) popup.opener = null;
				const version = ++revision.current;
				mutating.current = true;
				onBusyChange?.(true);
				setBusy(true);
				setError(void 0);
				setMenu(false);
				try {
					let result;
					if (action === "savePat") if (draft.trim()) {
						const saved = await credentials.store(draft.trim());
						if (!saved.ok) {
							if (mounted.current && version === revision.current) {
								setError(operationNotice(saved.error, "patSaveFailed"));
								if (saved.error.completedStages.includes("persist-pat")) {
									setDraft("");
									const refreshed = await read().catch(() => void 0);
									if (refreshed && mounted.current && version === revision.current) {
										setView(refreshed.value);
										setPat(refreshed.info);
									}
								}
							}
							return;
						}
					} else if (patConfigured) {
						if (operations) {
							const current = await operations.read(region);
							if (!current.ok) {
								if (mounted.current && version === revision.current) setError("operationOutcomeUnknown");
								return;
							}
							result = current.value.method === "pat" ? current : await operations.select(region, "pat");
						}
					} else throw new Error("A PAT is required");
					else if (action === "removePat") {
						const removed = await credentials.remove();
						if (!removed.ok) {
							if (mounted.current && version === revision.current) setError(operationNotice(removed.error, "removeFailed"));
							return;
						}
					} else if (operations) result = action === "begin" ? await operations.begin(region) : action === "cancel" ? await operations.cancel(region) : await operations.select(region, action);
					if (result && !result.ok) {
						if (mounted.current && version === revision.current) {
							const code = result.error.code;
							setError(action === "none" ? "browserRemoveFailed" : code === "TIMEOUT" ? "browserTimeout" : code === "UNAUTHENTICATED" ? "browserRejected" : "authorizationConnectionFailed");
						}
						popup?.close();
						return;
					}
					const current = result?.value;
					if (!mounted.current || version !== revision.current) {
						popup?.close();
						return;
					}
					if (popup && current?.attempt?.url) popup.location.replace(current.attempt.url);
					else popup?.close();
					const refreshed = current ? {
						value: current,
						info: pat
					} : await read();
					if (!mounted.current || version !== revision.current) {
						popup?.close();
						return;
					}
					setView(refreshed.value);
					setPat(refreshed.info);
					setReadFailed(false);
					setNow(Date.now());
					waitingRef.current = refreshed.value.attempt !== void 0 && [
						"waiting",
						"verifying",
						"saving"
					].includes(refreshed.value.attempt.phase);
					if (action === "savePat" || action === "removePat") {
						setDraft("");
						setEditing(false);
						setProfile(void 0);
						setAccountRevision((value) => value + 1);
					}
				} catch {
					popup?.close();
					if (mounted.current && version === revision.current) setError(action === "savePat" ? "patSaveFailed" : action === "removePat" ? "removeFailed" : action === "none" ? "browserRemoveFailed" : "authorizationConnectionFailed");
				} finally {
					mutating.current = false;
					onBusyChange?.(false);
					if (mounted.current && version === revision.current) {
						revision.current++;
						setBusy(false);
					}
					if (mounted.current) wakeRef.current?.();
				}
			};
			const openPat = () => {
				setMenu(false);
				setDraft("");
				setError(void 0);
				setEditing(true);
			};
			const initial = (identity?.name || identity?.email || "Q").slice(0, 1).toUpperCase();
			const failure = attempt?.phase === "failed" ? attempt.failure === "storage" ? "browserStorageFailed" : attempt.failure === "connection" ? "authorizationConnectionFailed" : "browserRejected" : void 0;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: QoderCredentialCard_module_css_default.connectionBody,
				"aria-label": t("accountConnectionTitle"),
				children: [
					!view ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						role: "status",
						children: t(readFailed ? "authorizationConnectionFailed" : "loading")
					}) : null,
					readFailed ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: QoderCredentialCard_module_css_default.secondary,
						onClick: () => wakeRef.current?.(),
						children: t("retry")
					}) : null,
					view ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
						connected || view.expired ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: QoderCredentialCard_module_css_default.subscriberRow,
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: QoderCredentialCard_module_css_default.avatar,
									"aria-hidden": "true",
									children: initial
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: QoderCredentialCard_module_css_default.subscriberIdentity,
									children: [
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", {
											className: QoderCredentialCard_module_css_default.userName,
											children: identity?.name || t(view.method === "pat" ? "patActive" : "browserMethod")
										}),
										identity?.email ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: identity.email }) : null,
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: QoderCredentialCard_module_css_default.label,
											children: t(view.method === "browser" ? "browserMethod" : "patMethod")
										})
									]
								}),
								!pending && !editing ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: QoderCredentialCard_module_css_default.secondary,
									"aria-expanded": menu,
									"aria-controls": "qoder-account-management",
									disabled: busy,
									onClick: () => setMenu(!menu),
									children: t(view.method === "pat" ? "manageCredential" : "manageAccount")
								}) : null
							]
						}) : !pending && !editing ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: QoderCredentialCard_module_css_default.label,
							children: t("signInDescription")
						}) : null,
						pending ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: QoderCredentialCard_module_css_default.loginProgress,
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", {
									role: "status",
									"aria-live": "polite",
									children: t(attempt.phase === "saving" ? "browserSaving" : "browserWaiting")
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: QoderCredentialCard_module_css_default.label,
									role: "timer",
									"aria-live": "off",
									children: t("loginTimeRemaining", { seconds: remaining })
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: QoderCredentialCard_module_css_default.connectionActions,
									children: [
										attempt.url ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("a", {
											className: QoderCredentialCard_module_css_default.primaryLink,
											href: attempt.url,
											target: "_blank",
											rel: "noopener noreferrer",
											referrerPolicy: "no-referrer",
											children: t("reopenLogin")
										}) : null,
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
											type: "button",
											className: QoderCredentialCard_module_css_default.secondary,
											disabled: busy || !view.writable,
											onClick: () => {
												mutate("cancel");
											},
											children: t("cancelLogin")
										}),
										attempt.url ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
											type: "button",
											className: QoderCredentialCard_module_css_default.textButton,
											onClick: () => {
												if (!navigator.clipboard) {
													setCopyFailed(true);
													return;
												}
												navigator.clipboard.writeText(attempt.url).then(() => {
													if (mounted.current) {
														setCopied(true);
														setCopyFailed(false);
													}
												}, () => {
													if (mounted.current) setCopyFailed(true);
												});
											},
											children: t(copied ? "loginLinkCopied" : "copyLogin")
										}) : null
									]
								})
							]
						}) : null,
						view.expired ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							role: "status",
							className: QoderCredentialCard_module_css_default.error,
							children: t("browserExpired")
						}) : null,
						view.unsaved ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							role: "alert",
							className: QoderCredentialCard_module_css_default.error,
							children: t("browserUnsaved")
						}) : null,
						!pending && attempt?.phase === "timeout" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							role: "status",
							className: QoderCredentialCard_module_css_default.error,
							children: t("browserTimeout")
						}) : null,
						!pending && failure ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							role: "alert",
							className: QoderCredentialCard_module_css_default.error,
							children: t(failure)
						}) : null,
						menu && !pending && !editing ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							id: "qoder-account-management",
							className: QoderCredentialCard_module_css_default.managementPanel,
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: QoderCredentialCard_module_css_default.secondary,
									disabled: busy || !view.writable,
									onClick: () => {
										mutate("begin");
									},
									children: t("changeAccount")
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: QoderCredentialCard_module_css_default.secondary,
									disabled: busy || !pat?.writable,
									onClick: openPat,
									children: t(view.method === "pat" ? "editPat" : "usePat")
								}),
								view.method !== "browser" && view.profile ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: QoderCredentialCard_module_css_default.secondary,
									disabled: busy || !view.writable,
									onClick: () => {
										mutate("browser");
									},
									children: t("useBrowser")
								}) : null,
								view.profile ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: `${QoderCredentialCard_module_css_default.textButton} ${QoderCredentialCard_module_css_default.dangerText}`,
									disabled: busy || !view.writable,
									onClick: () => {
										mutate("none");
									},
									children: t("signOutQoder")
								}) : null
							]
						}) : null,
						!pending && !editing && (!connected || view.expired) ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: QoderCredentialCard_module_css_default.connectionActions,
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: QoderCredentialCard_module_css_default.primary,
									disabled: busy || !view.writable,
									onClick: () => {
										mutate("begin");
									},
									children: t(view.expired ? "signInAgain" : "signInQoder")
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: QoderCredentialCard_module_css_default.textButton,
									disabled: busy || !pat?.writable,
									onClick: openPat,
									children: t("usePat")
								}),
								view.profile && view.method !== "browser" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: QoderCredentialCard_module_css_default.textButton,
									disabled: busy || !view.writable,
									onClick: () => {
										mutate("browser");
									},
									children: t("useBrowser")
								}) : null
							]
						}) : null,
						editing ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: QoderCredentialCard_module_css_default.editor,
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("label", {
									className: QoderCredentialCard_module_css_default.label,
									htmlFor: "qoder-managed-credential",
									children: t("tokenLabel")
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
									id: "qoder-managed-credential",
									className: QoderCredentialCard_module_css_default.input,
									type: "password",
									autoComplete: "new-password",
									value: draft,
									disabled: busy || !pat?.writable,
									placeholder: patConfigured ? t("configuredHint") : t("tokenPlaceholder"),
									onChange: (event) => setDraft(event.currentTarget.value)
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: QoderCredentialCard_module_css_default.connectionActions,
									children: [
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
											type: "button",
											className: QoderCredentialCard_module_css_default.primary,
											disabled: busy || !pat?.writable || !draft.trim() && !patConfigured,
											onClick: () => {
												mutate("savePat");
											},
											children: t(busy ? "saving" : draft.trim() || !patConfigured ? "saveAndUsePat" : "useSavedPat")
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
											type: "button",
											className: QoderCredentialCard_module_css_default.secondary,
											disabled: busy,
											onClick: () => {
												setDraft("");
												setEditing(false);
												setError(void 0);
											},
											children: t("cancel")
										}),
										patConfigured ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
											type: "button",
											className: QoderCredentialCard_module_css_default.danger,
											disabled: busy || !pat?.writable,
											onClick: () => {
												if (window.confirm(t("confirmRemove"))) mutate("removePat");
											},
											children: t("remove")
										}) : null
									]
								})
							]
						}) : null
					] }) : null,
					view && !view.writable && !pat?.writable ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: QoderCredentialCard_module_css_default.label,
						children: t("readOnly")
					}) : null,
					copyFailed ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						role: "alert",
						className: QoderCredentialCard_module_css_default.error,
						children: t("copyLoginFailed")
					}) : null,
					error ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						role: "alert",
						className: QoderCredentialCard_module_css_default.error,
						children: t(error)
					}) : null,
					readFailed && view ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						role: "alert",
						className: QoderCredentialCard_module_css_default.error,
						children: t("authorizationConnectionFailed")
					}) : null
				]
			});
		}
		//#endregion
		//#region src/client/QoderCredentialCard.tsx
		/** Region selection stays outside the keyed account state, so old identities never flash. */
		function QoderCredentialCard({ operations, t }) {
			const snapshot = (0, react.useSyncExternalStore)(operations.subscribeModels, operations.getModelSnapshot, operations.getModelSnapshot);
			const region = regionOf(snapshot.value);
			const [changing, setChanging] = (0, react.useState)(false);
			const [accountBusy, setAccountBusy] = (0, react.useState)(false);
			const [notice, setNotice] = (0, react.useState)();
			const mutating = (0, react.useRef)(false);
			const canChange = snapshot.status === "ready" && snapshot.writable && !changing && !accountBusy;
			const changeRegion = async (next) => {
				if (!canChange || next === region || mutating.current) return;
				mutating.current = true;
				setChanging(true);
				setNotice(void 0);
				try {
					const result = await operations.storeRegion(next);
					setNotice(result.ok ? "regionChanged" : operationNotice(result.error, "regionChangeFailed"));
				} catch {
					setNotice("regionChangeFailed");
				} finally {
					mutating.current = false;
					setChanging(false);
				}
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
				className: `${QoderCredentialCard_module_css_default.credential} ${QoderCredentialCard_module_css_default.credentialEditor}`,
				"aria-label": t("accountConnectionTitle"),
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: QoderCredentialCard_module_css_default.connectionHead,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", {
							className: QoderCredentialCard_module_css_default.credentialName,
							children: t("accountConnectionTitle")
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: QoderCredentialCard_module_css_default.regionGroup,
							role: "radiogroup",
							"aria-label": t("regionLabel"),
							children: ["global", "china"].map((value) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								role: "radio",
								"aria-checked": region === value,
								disabled: !canChange,
								className: `${QoderCredentialCard_module_css_default.regionOption} ${region === value ? QoderCredentialCard_module_css_default.regionOptionActive : ""}`,
								onClick: () => {
									changeRegion(value);
								},
								children: t(value === "china" ? "regionChina" : "regionGlobal")
							}, value))
						})]
					}),
					notice ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						role: "status",
						className: notice !== "regionChanged" ? QoderCredentialCard_module_css_default.error : QoderCredentialCard_module_css_default.label,
						children: t(notice)
					}) : null,
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(QoderBrowserLogin, {
						region,
						operations: operations.authorization,
						credentials: operations,
						onBusyChange: setAccountBusy,
						t
					}, region),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: QoderCredentialCard_module_css_default.sharedNote,
						children: t("sharedAuthorization")
					})
				]
			});
		}
		//#endregion
		//#region src/client/context-selection.ts
		function isQoderProvider(provider) {
			return [
				QODER_PROVIDER_ID,
				"qoder-official",
				"qoder",
				"qoder-subscription"
			].includes(provider ?? "");
		}
		//#endregion
		//#region src/client/session-tier-state.ts
		/** A mounted view of the host's accepted selection; it owns no manual tier map. */
		var SessionTierState = class {
			snapshot = {
				loading: true,
				saving: false,
				error: false
			};
			listeners = /* @__PURE__ */ new Set();
			generation = 0;
			readGeneration = 0;
			active = false;
			lifetime = 0;
			revalidateRequested = false;
			preserveQueuedReadError = false;
			inFlightRead;
			unsubscribe;
			scope;
			operations;
			constructor(scope, operations) {
				this.scope = scope;
				this.operations = operations;
			}
			getSnapshot = () => this.snapshot;
			subscribe = (listener) => {
				this.listeners.add(listener);
				return () => {
					this.listeners.delete(listener);
				};
			};
			publish(value) {
				this.snapshot = {
					...this.snapshot,
					...value
				};
				for (const listener of this.listeners) listener();
			}
			activate() {
				this.active = true;
				this.lifetime++;
				this.publish({ saving: false });
				this.unsubscribe = this.operations.subscribeSessionTiers?.(this.scope, () => {
					this.revalidate();
				});
				this.refresh();
			}
			dispose() {
				this.active = false;
				this.generation++;
				this.readGeneration++;
				this.revalidateRequested = false;
				this.preserveQueuedReadError = false;
				this.inFlightRead = void 0;
				this.unsubscribe?.();
				this.unsubscribe = void 0;
			}
			matches(value) {
				return !!value && value.region === this.scope.region && value.sessionId === this.scope.sessionId && value.modelId === this.scope.modelId;
			}
			async read(loading, preserveError = false) {
				if (!this.active) return;
				const generation = this.generation;
				const readGeneration = ++this.readGeneration;
				const inFlightRead = { loading };
				this.inFlightRead = inFlightRead;
				if (loading) this.publish({
					loading: true,
					operationError: void 0
				});
				try {
					const result = await this.operations.readSessionTier?.(this.scope);
					const selection = result?.ok ? result.value : void 0;
					if (this.active && generation === this.generation && readGeneration === this.readGeneration && !this.snapshot.saving) {
						this.publish(this.matches(selection) ? {
							selection,
							loading: false,
							...preserveError ? {} : {
								error: false,
								operationError: void 0
							}
						} : {
							loading: false,
							error: true,
							...preserveError ? {} : { operationError: result && !result.ok ? result.error : void 0 }
						});
						this.startQueuedRevalidation();
					}
				} catch {
					if (this.active && generation === this.generation && readGeneration === this.readGeneration && !this.snapshot.saving) {
						this.publish({
							loading: false,
							error: true
						});
						this.startQueuedRevalidation();
					}
				} finally {
					if (this.inFlightRead === inFlightRead) this.inFlightRead = void 0;
				}
			}
			startQueuedRevalidation() {
				if (!this.revalidateRequested || !this.active || this.snapshot.saving) return;
				const preserveError = this.preserveQueuedReadError;
				this.revalidateRequested = false;
				this.preserveQueuedReadError = false;
				this.read(false, preserveError);
			}
			async refresh() {
				if (!this.active) return;
				if (this.snapshot.saving) {
					this.revalidateRequested = true;
					return;
				}
				this.generation++;
				await this.read(true);
			}
			/** Refresh host state after an external change without disabling a usable control. */
			async revalidate() {
				if (!this.active) return;
				if (this.snapshot.saving) {
					this.revalidateRequested = true;
					return;
				}
				await this.read(false);
			}
			async select(tierKey) {
				if (!this.active || this.snapshot.loading || this.snapshot.saving || !this.snapshot.selection) return;
				if (tierKey === this.snapshot.selection.tierKey && !this.snapshot.error) return;
				if (this.inFlightRead?.loading === false) this.revalidateRequested = true;
				const generation = ++this.generation;
				this.readGeneration++;
				const lifetime = this.lifetime;
				let writeFailed = false;
				this.preserveQueuedReadError = false;
				this.publish({
					saving: true,
					error: false,
					operationError: void 0
				});
				try {
					const { sessionId, modelId, region } = this.scope;
					const result = await this.operations.setSessionTier?.(sessionId, modelId, tierKey, region);
					const selection = result?.ok ? result.value : void 0;
					if (this.active && generation === this.generation) if (this.matches(selection)) this.publish({
						selection,
						error: false,
						operationError: void 0
					});
					else {
						writeFailed = true;
						this.publish({
							error: true,
							operationError: result && !result.ok ? result.error : void 0
						});
					}
				} catch {
					writeFailed = true;
					if (this.active && generation === this.generation) this.publish({ error: true });
				} finally {
					if (this.active && lifetime === this.lifetime) {
						if (writeFailed && this.revalidateRequested) this.preserveQueuedReadError = true;
						this.publish({ saving: false });
						this.startQueuedRevalidation();
					}
				}
			}
		};
		//#endregion
		//#region \0dsh-css:/home/runner/work/dsh-provider-qoder/dsh-provider-qoder/src/client/QoderContextSelect.module.css.mjs
		const css = ".hiDrJa_root{align-items:center;display:inline-flex;position:relative}.hiDrJa_trigger{height:28px;color:var(--dsw-alias-label-secondary);cursor:pointer;user-select:none;background:0 0;border:none;border-radius:24px;outline:none;align-items:center;gap:4px;padding:0 8px;font-size:13px;font-weight:500;line-height:20px;transition:background .12s,color .12s;display:flex}.hiDrJa_trigger:hover,.hiDrJa_triggerActive{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}.hiDrJa_trigger:focus-visible{box-shadow:0 0 0 2px var(--dsw-alias-border-l3)}.hiDrJa_icon{color:var(--dsw-alias-label-caption);justify-content:center;align-items:center;display:inline-flex}.hiDrJa_label{white-space:nowrap}.hiDrJa_chevron{color:var(--dsw-alias-label-caption);align-items:center;transition:transform .12s;display:inline-flex}.hiDrJa_chevronOpen{transform:rotate(180deg)}.hiDrJa_menu{z-index:1100;background:var(--dsw-menu-surface-fill);min-width:180px;backdrop-filter:var(--dsw-menu-backdrop-filter);border:1px solid var(--dsw-alias-border-l1);box-shadow:var(--dsw-elevation-prominent);color:var(--dsw-alias-label-primary);border-radius:14px;flex-direction:column;padding:4px;animation:.12s hiDrJa_fadeIn;display:flex;position:absolute;bottom:calc(100% + 8px);right:0}@keyframes hiDrJa_fadeIn{0%{opacity:0;transform:translateY(4px)}to{opacity:1;transform:translateY(0)}}.hiDrJa_menuHeader{text-transform:uppercase;letter-spacing:.5px;color:var(--dsw-alias-label-tertiary);border-bottom:1px solid var(--dsw-alias-border-l1);margin-bottom:4px;padding:6px 10px 4px;font-size:11px;font-weight:600}.hiDrJa_option{box-sizing:border-box;width:100%;color:inherit;cursor:pointer;text-align:left;background:0 0;border:none;border-radius:8px;justify-content:space-between;align-items:center;gap:8px;padding:6px 10px;font-size:13px;line-height:20px;transition:background .1s;display:flex}.hiDrJa_option:hover{background:var(--dsw-alias-interactive-bg-hover)}.hiDrJa_optionSelected{color:var(--dsw-alias-state-brand);font-weight:600}.hiDrJa_optionInfo{align-items:center;gap:6px;display:flex}.hiDrJa_tag{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-caption);border-radius:4px;padding:1px 5px;font-size:11px;font-weight:500}.hiDrJa_check{color:var(--dsw-alias-state-brand);align-items:center;font-size:12px;display:inline-flex}.hiDrJa_error{color:var(--dsw-alias-label-primary);max-width:240px;font-size:12px}";
		const tagId = "dsh-provider-qoder/QoderContextSelect.module.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "dsh-provider-qoder";
			tag.dataset.pluginCss = tagId;
			tag.textContent = css;
			document.head.appendChild(tag);
		}
		var QoderContextSelect_module_css_default = {
			"check": "hiDrJa_check",
			"chevron": "hiDrJa_chevron",
			"chevronOpen": "hiDrJa_chevronOpen",
			"error": "hiDrJa_error",
			"fadeIn": "hiDrJa_fadeIn",
			"icon": "hiDrJa_icon",
			"label": "hiDrJa_label",
			"menu": "hiDrJa_menu",
			"menuHeader": "hiDrJa_menuHeader",
			"option": "hiDrJa_option",
			"optionInfo": "hiDrJa_optionInfo",
			"optionSelected": "hiDrJa_optionSelected",
			"root": "hiDrJa_root",
			"tag": "hiDrJa_tag",
			"trigger": "hiDrJa_trigger",
			"triggerActive": "hiDrJa_triggerActive"
		};
		//#endregion
		//#region src/client/QoderContextSelect.tsx
		function QoderContextSelect(props) {
			const { directory, operations, sessionId, useProjection } = props;
			const directoryState = (0, react.useSyncExternalStore)((fn) => directory ? directory.subscribe(fn) : () => () => {}, () => directory ? directory.getSnapshot() : null);
			const modelSnapshot = (0, react.useSyncExternalStore)((fn) => operations ? operations.subscribeModels(fn) : () => () => {}, () => operations ? operations.getModelSnapshot() : null);
			const modelProj = useProjection ? useProjection("modelSelection") : void 0;
			const pressure = useProjection ? useProjection("contextPressure") : void 0;
			if (!operations || !directoryState) return null;
			if (modelSnapshot?.value?.showContextSelect === false) return null;
			const projectedCurrent = modelProj?.next ?? modelProj?.lastUsed;
			const current = directoryState?.current ?? (projectedCurrent?.model ? {
				provider: projectedCurrent.provider ?? "dsh-provider-qoder",
				model: projectedCurrent.model
			} : null);
			if (!current) return null;
			const region = regionOf(modelSnapshot?.value);
			const models = modelsOf(modelSnapshot?.value, region);
			const currentModelId = current.model.includes("/") ? current.model.split("/")[1] : current.model;
			const currentProviderId = current.provider ?? (current.model.includes("/") ? current.model.split("/")[0] : void 0);
			const activeModel = models.find((m) => m.id === currentModelId || m.id === current.model);
			if (!isQoderProvider(currentProviderId) || !activeModel) return null;
			if (contextTiersOf(activeModel).length <= 1) return null;
			if (!sessionId) return null;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SessionContextSelect, {
				...props,
				sessionId,
				operations,
				region,
				activeModel,
				historicalWindow: pressure?.contextWindow,
				lastUsed: modelProj?.lastUsed
			}, JSON.stringify([
				region,
				sessionId,
				activeModel.id
			]));
		}
		function SessionContextSelect({ operations, sessionId, region, activeModel, t, historicalWindow, lastUsed }) {
			const [open, setOpen] = (0, react.useState)(false);
			const [focusedIndex, setFocusedIndex] = (0, react.useState)(0);
			const rootRef = (0, react.useRef)(null);
			const triggerRef = (0, react.useRef)(null);
			const itemRefs = (0, react.useRef)([]);
			const focusedIndexRef = (0, react.useRef)(0);
			const state = (0, react.useMemo)(() => new SessionTierState({
				region,
				sessionId,
				modelId: activeModel.id
			}, operations), [
				region,
				sessionId,
				activeModel.id,
				operations
			]);
			const snapshot = (0, react.useSyncExternalStore)(state.subscribe, state.getSnapshot);
			(0, react.useLayoutEffect)(() => {
				state.activate();
				return () => state.dispose();
			}, [state]);
			(0, react.useEffect)(() => {
				state.revalidate();
			}, [
				state,
				JSON.stringify(activeModel),
				historicalWindow,
				lastUsed?.provider,
				lastUsed?.model
			]);
			(0, react.useEffect)(() => {
				if (!open) return;
				const handleClickOutside = (e) => {
					if (rootRef.current && !rootRef.current.contains(e.target)) setOpen(false);
				};
				const handleKeyDown = (e) => {
					if (e.key === "Escape") {
						setOpen(false);
						triggerRef.current?.focus();
					}
				};
				document.addEventListener("mousedown", handleClickOutside);
				document.addEventListener("keydown", handleKeyDown);
				return () => {
					document.removeEventListener("mousedown", handleClickOutside);
					document.removeEventListener("keydown", handleKeyDown);
				};
			}, [open]);
			const tiers = contextTiersOf(activeModel);
			const currentTier = snapshot.selection;
			const selectedTierKey = currentTier?.tierKey;
			const pending = snapshot.loading || snapshot.saving;
			const focusMenuItem = (index) => {
				if (!tiers.length) return;
				const next = (index + tiers.length) % tiers.length;
				focusedIndexRef.current = next;
				setFocusedIndex(next);
				itemRefs.current[next]?.focus();
			};
			(0, react.useLayoutEffect)(() => {
				if (!open || pending) return;
				const selectedIndex = tiers.findIndex((tier) => tier.key === selectedTierKey);
				focusMenuItem(selectedIndex >= 0 ? selectedIndex : 0);
			}, [open]);
			const closeMenu = (restoreTrigger) => {
				setOpen(false);
				if (restoreTrigger) triggerRef.current?.focus();
			};
			const selectTier = (tierKey) => {
				if (pending) return;
				setOpen(false);
				triggerRef.current?.focus();
				if (tierKey !== selectedTierKey || snapshot.error) state.select(tierKey);
			};
			const handleMenuKeyDown = (e) => {
				if (!tiers.length || pending) return;
				if (e.key === "Tab") return;
				if (e.key === "Escape") {
					e.preventDefault();
					closeMenu(true);
					return;
				}
				if (e.key === "ArrowDown") {
					e.preventDefault();
					focusMenuItem(focusedIndexRef.current + 1);
				} else if (e.key === "ArrowUp") {
					e.preventDefault();
					focusMenuItem(focusedIndexRef.current - 1);
				} else if (e.key === "Home") {
					e.preventDefault();
					focusMenuItem(0);
				} else if (e.key === "End") {
					e.preventDefault();
					focusMenuItem(tiers.length - 1);
				}
			};
			const handleRootBlur = (e) => {
				if (!e.currentTarget.contains(e.relatedTarget)) {
					if (open) setOpen(false);
				}
			};
			const defaultSuffix = t ? t("contextTierDefaultSuffix").replace(/[（）()]/g, "") : "默认";
			const selectTitle = t ? t("contextSelectTitle") : "选择上下文大小";
			const menuHeader = t ? t("contextSelectMenuHeader") : "上下文容量";
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: QoderContextSelect_module_css_default.root,
				ref: rootRef,
				onBlurCapture: handleRootBlur,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
						type: "button",
						className: `${QoderContextSelect_module_css_default.trigger} ${open ? QoderContextSelect_module_css_default.triggerActive : ""}`,
						ref: (element) => {
							triggerRef.current = element;
						},
						disabled: !currentTier,
						"aria-disabled": pending || !currentTier,
						"aria-haspopup": "menu",
						"aria-expanded": open,
						"aria-label": selectTitle,
						title: `${selectTitle}: ${currentTier ? formatContextTokens(currentTier.tokenCount) : "…"}`,
						onClick: () => {
							if (!pending && currentTier) setOpen((prev) => !prev);
						},
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: QoderContextSelect_module_css_default.icon,
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
									width: "14",
									height: "14",
									viewBox: "0 0 16 16",
									fill: "currentColor",
									children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M2 4.5A2.5 2.5 0 0 1 4.5 2h7A2.5 2.5 0 0 1 14 4.5v7a2.5 2.5 0 0 1-2.5 2.5h-7A2.5 2.5 0 0 1 2 11.5v-7zm2.5-1A1.5 1.5 0 0 0 3 4.5v7A1.5 1.5 0 0 0 4.5 13h7a1.5 1.5 0 0 0 1.5-1.5v-7A1.5 1.5 0 0 0 11.5 3.5h-7zM5 6h6v1H5V6zm0 3h4v1H5V9z" })
								})
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: QoderContextSelect_module_css_default.label,
								children: currentTier ? formatContextTokens(currentTier.tokenCount) : "…"
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: `${QoderContextSelect_module_css_default.chevron} ${open ? QoderContextSelect_module_css_default.chevronOpen : ""}`,
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
									width: "10",
									height: "10",
									viewBox: "0 0 12 12",
									fill: "none",
									stroke: "currentColor",
									strokeWidth: "1.5",
									strokeLinecap: "round",
									strokeLinejoin: "round",
									children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M3 4.5L6 7.5L9 4.5" })
								})
							})
						]
					}),
					snapshot.error && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: QoderContextSelect_module_css_default.error,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							role: "alert",
							children: t ? t(snapshot.operationError?.outcome === "unknown" ? "operationOutcomeUnknown" : "contextSelectFailed") : "contextSelectFailed"
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: pending,
							onClick: () => {
								state.refresh();
							},
							children: t ? t("refresh") : "refresh"
						})]
					}),
					open && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: QoderContextSelect_module_css_default.menu,
						role: "menu",
						"aria-label": selectTitle,
						onKeyDown: handleMenuKeyDown,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: QoderContextSelect_module_css_default.menuHeader,
							children: menuHeader
						}), tiers.map((tier, index) => {
							const isSelected = tier.key === selectedTierKey;
							return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
								type: "button",
								role: "menuitemradio",
								ref: (element) => {
									itemRefs.current[index] = element;
								},
								disabled: pending,
								"aria-checked": isSelected,
								tabIndex: index === focusedIndex ? 0 : -1,
								className: `${QoderContextSelect_module_css_default.option} ${isSelected ? QoderContextSelect_module_css_default.optionSelected : ""}`,
								onFocus: () => {
									focusedIndexRef.current = index;
									setFocusedIndex(index);
								},
								onClick: () => {
									selectTier(tier.key);
								},
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: QoderContextSelect_module_css_default.optionInfo,
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: formatContextTokens(tier.tokenCount) }), tier.isDefault && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: QoderContextSelect_module_css_default.tag,
										children: defaultSuffix
									})]
								}), isSelected && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: QoderContextSelect_module_css_default.check,
									children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
										width: "14",
										height: "14",
										viewBox: "0 0 16 16",
										fill: "none",
										stroke: "currentColor",
										strokeWidth: "2",
										strokeLinecap: "round",
										strokeLinejoin: "round",
										children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M3.5 8.5L6.5 11.5L12.5 4.5" })
									})
								})]
							}, tier.key);
						})]
					})
				]
			});
		}
		//#endregion
		//#region src/client/session-tier-events.ts
		const maxEventLineBytes = 64 * 1024;
		/** One authenticated host change stream shared by the mounted composer controls. */
		function createSessionTierEvents(send) {
			const events = createQoderChangeEvents("sessionTierEvents", (value) => {
				if ((value.region === "global" || value.region === "china") && typeof value.sessionId === "string" && typeof value.modelId === "string") return {
					region: value.region,
					sessionId: value.sessionId,
					modelId: value.modelId
				};
			}, send);
			return {
				subscribe(scope, listener) {
					return events.subscribe((item) => {
						if (!item || item.region === scope.region && item.sessionId === scope.sessionId && item.modelId === scope.modelId) listener();
					});
				},
				dispose: events.dispose
			};
		}
		function createQoderChangeEvents(endpoint, decode, send = (...args) => globalThis.fetch(...args)) {
			const listeners = /* @__PURE__ */ new Set();
			let active;
			let disposed = false;
			const notify = (item) => {
				for (const listener of listeners) try {
					listener(item);
				} catch {}
			};
			const start = () => {
				if (active || disposed || !listeners.size) return;
				const controller = new AbortController();
				active = controller;
				follow(controller).finally(() => {
					if (active === controller) active = void 0;
				});
			};
			async function follow(controller) {
				let delay = 1e3;
				while (!controller.signal.aborted) {
					try {
						const response = await send(qoderRpcPath(endpoint), {
							method: "POST",
							credentials: "include",
							signal: controller.signal,
							headers: { "content-type": "application/json" },
							body: "{}"
						});
						if (!response.ok || !response.body) throw new Error("Qoder settings event stream unavailable");
						const reader = response.body.getReader();
						const decoder = new TextDecoder();
						const encoder = new TextEncoder();
						let line = "";
						let lineBytes = 0;
						let droppingOversizedLine = false;
						const resetLine = () => {
							line = "";
							lineBytes = 0;
							droppingOversizedLine = false;
						};
						const consume = (text) => {
							let offset = 0;
							while (offset < text.length && !controller.signal.aborted) {
								const newline = text.indexOf("\n", offset);
								const end = newline < 0 ? text.length : newline;
								const segment = text.slice(offset, end);
								if (!droppingOversizedLine) {
									const segmentBytes = encoder.encode(segment).byteLength;
									if (lineBytes + segmentBytes > maxEventLineBytes) {
										delay = 1e3;
										notify();
										line = "";
										lineBytes = 0;
										droppingOversizedLine = true;
									} else {
										line += segment;
										lineBytes += segmentBytes;
									}
								}
								if (newline < 0) return;
								if (!droppingOversizedLine && line.length > 0) try {
									const item = JSON.parse(line);
									if (item !== null && typeof item === "object" && !Array.isArray(item)) {
										const value = item;
										delay = 1e3;
										if (value.ready === true && endpoint === "sessionTierEvents") notify();
										const decoded = decode(value);
										if (decoded !== void 0) notify(decoded);
									}
								} catch {}
								resetLine();
								offset = newline + 1;
							}
						};
						try {
							while (!controller.signal.aborted) {
								const { value, done } = await reader.read();
								if (done || controller.signal.aborted) break;
								consume(decoder.decode(value, { stream: true }));
							}
							if (!controller.signal.aborted) consume(decoder.decode());
						} finally {
							await reader.cancel().catch(() => {});
							reader.releaseLock();
						}
					} catch {}
					if (controller.signal.aborted) break;
					if (endpoint === "catalogEvents") notify();
					if (controller.signal.aborted) break;
					await new Promise((resolve) => {
						const finish = () => {
							clearTimeout(timer);
							controller.signal.removeEventListener("abort", finish);
							resolve();
						};
						const timer = setTimeout(finish, delay);
						controller.signal.addEventListener("abort", finish, { once: true });
					});
					delay = Math.min(delay * 2, 3e4);
				}
			}
			return {
				subscribe(listener) {
					listeners.add(listener);
					start();
					return () => {
						listeners.delete(listener);
						if (!listeners.size) {
							active?.abort();
							active = void 0;
						}
					};
				},
				dispose() {
					disposed = true;
					listeners.clear();
					active?.abort();
					active = void 0;
				}
			};
		}
		//#endregion
		//#region src/client/catalog-events.ts
		function decodeStatus(item) {
			const { region, refreshing, failure } = item;
			if ((region === "global" || region === "china") && typeof refreshing === "boolean") return {
				region,
				refreshing,
				failure: failure === "fetch" || failure === "save" ? failure : void 0
			};
		}
		function createCatalogEvents(rpc, send) {
			const events = createQoderChangeEvents("catalogEvents", decodeStatus, send);
			const subscriptions = /* @__PURE__ */ new Map();
			const streamed = /* @__PURE__ */ new Map();
			let unsubscribeStream;
			function publish(subscription, status) {
				if (subscription.status?.refreshing === status?.refreshing && subscription.status?.failure === status?.failure) return;
				subscription.status = status;
				for (const listener of subscription.listeners) try {
					listener(status);
				} catch {}
			}
			function stopPolling(subscription) {
				subscription.poll?.abort();
				subscription.poll = void 0;
				clearTimeout(subscription.retry);
				subscription.retry = void 0;
			}
			async function poll(region, subscription) {
				if (subscriptions.get(region) !== subscription || subscription.streaming || subscription.poll || subscription.retry !== void 0) return;
				const controller = new AbortController();
				subscription.poll = controller;
				const timeout = setTimeout(() => controller.abort(), 3e3);
				try {
					const result = await rpc.call("catalogStatus", { region }, controller.signal);
					if (!controller.signal.aborted && result.ok && result.value?.region === region && typeof result.value.refreshing === "boolean") publish(subscription, result.value);
				} catch {} finally {
					clearTimeout(timeout);
					if (subscription.poll === controller) {
						subscription.poll = void 0;
						subscription.retry = setTimeout(() => {
							subscription.retry = void 0;
							poll(region, subscription);
						}, 1e3);
					}
				}
			}
			function onEvent(status) {
				if (status) {
					streamed.set(status.region, status);
					const subscription = subscriptions.get(status.region);
					if (!subscription) return;
					subscription.streaming = true;
					stopPolling(subscription);
					publish(subscription, status);
					return;
				}
				streamed.clear();
				for (const [region, subscription] of subscriptions) {
					if (subscription.streaming) publish(subscription, void 0);
					subscription.streaming = false;
					poll(region, subscription);
				}
			}
			return {
				subscribe(region, listener) {
					let subscription = subscriptions.get(region);
					if (!subscription) {
						const status = streamed.get(region);
						subscription = {
							listeners: /* @__PURE__ */ new Set(),
							status,
							streaming: status !== void 0
						};
						subscriptions.set(region, subscription);
					}
					subscription.listeners.add(listener);
					listener(subscription.status);
					unsubscribeStream ??= events.subscribe(onEvent);
					poll(region, subscription);
					return () => {
						if (!subscription.listeners.delete(listener) || subscription.listeners.size) return;
						stopPolling(subscription);
						subscriptions.delete(region);
						if (!subscriptions.size) {
							unsubscribeStream?.();
							unsubscribeStream = void 0;
							streamed.clear();
						}
					};
				},
				dispose() {
					events.dispose();
					unsubscribeStream = void 0;
					for (const subscription of subscriptions.values()) stopPolling(subscription);
					subscriptions.clear();
					streamed.clear();
				}
			};
		}
		//#endregion
		//#region src/client/rpc-client.ts
		/**
		* Browser caller for the Qoder settings RPC.
		*
		* Requests go to Connection's shared `/api` channel, which the connection
		* plugin mounts itself and guards with its Host/Origin fence and browser
		* authentication; the caller only has to carry the session cookie.
		*/
		/**
		* Create the caller used by the account card and the model catalog.
		*
		* Failures are returned rather than thrown so the cards keep their existing
		* "result or undefined" handling: a transport status becomes a transport
		* failure message, and an endpoint failure keeps the provider's own message.
		*/
		function createQoderRpcCaller(transport = {}) {
			const send = transport.fetch ?? ((input, init) => globalThis.fetch(input, init));
			return { async call(endpoint, payload, signal) {
				const path = qoderRpcPath(endpoint);
				let phase = "serialize";
				try {
					const body = JSON.stringify(payload ?? {});
					phase = "send";
					const response = await send(path, {
						method: "POST",
						headers: { "content-type": "application/json" },
						credentials: "include",
						body,
						...signal === void 0 ? {} : { signal }
					});
					phase = "decode";
					if (!response.ok) return {
						ok: false,
						error: {
							code: signal?.aborted ? "ABORTED" : "UPSTREAM_ERROR",
							message: `transport failure for ${path}: HTTP ${response.status}`,
							details: { status: response.status }
						}
					};
					const envelope = await response.json();
					if (envelope?.ok === true) return {
						ok: true,
						value: envelope.value
					};
					const rawError = envelope?.error;
					let code = "INTERNAL";
					let message = "RPC returned error";
					let details;
					if (typeof rawError === "string") message = rawError;
					else if (typeof rawError === "object" && rawError !== null) {
						const errObj = rawError;
						if (isQoderRpcErrorCode(errObj.code)) code = errObj.code;
						if (typeof errObj.message === "string") message = errObj.message;
						if (typeof errObj.details === "object" && errObj.details !== null) details = errObj.details;
					}
					if (code === "INTERNAL" && signal?.aborted) code = "ABORTED";
					return {
						ok: false,
						error: {
							code,
							message,
							...details === void 0 ? {} : { details }
						}
					};
				} catch (error) {
					const name = typeof error === "object" && error !== null && "name" in error ? error.name : void 0;
					return {
						ok: false,
						error: {
							code: signal?.aborted || name === "AbortError" ? "ABORTED" : name === "TimeoutError" ? "TIMEOUT" : "INTERNAL",
							...phase === "send" && (name === "TypeError" || name === "NetworkError") ? { details: { cause: "connection" } } : {},
							message: error instanceof Error ? error.message : String(error)
						}
					};
				}
			} };
		}
		//#endregion
		//#region src/client/QoderSettingsNavIcon.tsx
		const mask = `url("data:image/svg+xml,${encodeURIComponent("<?xml version=\"1.0\" encoding=\"UTF-8\" ?>\n<!DOCTYPE svg PUBLIC \"-//W3C//DTD SVG 1.1//EN\" \"http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd\">\n<svg width=\"304pt\" height=\"304pt\" viewBox=\"0 0 304 304\" version=\"1.1\" xmlns=\"http://www.w3.org/2000/svg\">\n<defs>\n  <!-- Reduce each edge by 0.13px at the navigation's 16px display size. -->\n  <filter id=\"qoder-nav-weight\" x=\"0\" y=\"0\" width=\"304\" height=\"304\" filterUnits=\"userSpaceOnUse\">\n    <feMorphology in=\"SourceGraphic\" operator=\"erode\" radius=\"2.5\" />\n  </filter>\n</defs>\n<g filter=\"url(#qoder-nav-weight)\">\n<path fill=\"#0f0d0c\" opacity=\"1.00\" d=\" M 191.00 129.00 L 190.22 128.71 L 190.00 101.00 C 190.00 99.14 189.06 93.72 191.00 93.00 C 198.51 89.58 206.37 86.77 214.61 85.73 C 227.25 83.09 240.44 86.25 250.42 94.49 C 260.39 102.74 266.18 115.04 265.97 128.01 L 266.00 179.00 L 266.78 179.29 L 266.78 260.71 L 266.00 261.00 C 265.84 265.35 261.11 267.15 257.41 265.77 L 233.62 255.16 L 228.13 254.92 L 202.82 266.71 L 186.09 270.92 C 172.95 273.84 159.24 270.32 149.04 261.58 C 138.84 252.84 133.44 239.79 134.31 226.41 L 148.01 215.98 L 158.59 205.60 L 168.83 192.82 L 177.90 177.92 L 185.11 160.95 L 189.04 145.90 L 191.00 129.00 Z M 164.00 111.00 C 165.57 111.58 165.57 126.42 164.00 127.00 C 162.89 151.76 152.07 175.06 134.00 192.00 C 132.43 191.42 132.43 175.58 134.00 175.00 C 135.72 150.69 146.34 127.83 164.00 111.00 Z M 34.00 171.00 L 33.22 170.71 L 33.00 134.00 C 33.00 132.02 32.31 124.63 34.00 124.00 C 34.18 113.18 36.33 102.46 40.61 92.50 L 46.84 79.83 L 54.47 68.50 L 63.46 58.46 L 73.08 50.05 L 84.00 43.00 L 95.84 37.76 C 109.61 31.29 125.26 31.06 139.57 35.62 L 192.90 63.26 L 178.56 68.44 L 164.95 75.88 L 153.81 83.81 L 139.92 96.96 L 129.29 110.40 L 120.97 124.15 L 115.53 135.73 L 111.11 148.28 L 107.94 163.12 C 106.82 176.38 106.26 189.70 107.00 203.00 C 105.87 215.92 106.91 228.88 108.95 241.64 L 53.16 211.86 C 40.47 202.23 33.10 187.01 34.00 171.00 Z M 175.00 298.00 L 180.00 298.00 C 197.66 296.83 215.08 292.43 230.65 283.82 C 233.63 283.12 248.26 291.38 252.73 292.52 C 261.63 294.51 270.94 292.74 278.51 287.65 C 286.07 282.56 291.19 274.58 292.69 265.60 L 293.00 139.00 L 292.33 122.84 L 289.71 109.35 L 284.66 96.34 L 277.79 85.22 L 269.74 76.26 L 260.10 68.84 L 150.72 11.21 C 137.22 5.68 122.39 4.08 108.03 6.84 L 90.38 11.26 L 76.68 16.64 L 66.41 22.31 L 54.62 30.57 L 44.50 39.50 C 23.50 60.02 10.56 87.29 7.28 116.39 L 7.41 179.45 C 8.85 202.65 21.53 223.63 41.24 235.88 L 148.01 292.19 C 156.42 296.30 165.71 298.01 175.00 298.00 Z\" />\n<path fill=\"#100e0d\" opacity=\"1.00\" d=\" M 266.00 261.00 L 266.78 260.71 L 266.78 179.29 L 266.00 179.00 L 266.00 261.00 Z\" />\n<path fill=\"#100d0c\" opacity=\"1.00\" d=\" M 34.00 171.00 L 34.00 124.00 C 32.31 124.63 33.00 132.02 33.00 134.00 L 33.22 170.71 L 34.00 171.00 Z\" />\n<path fill=\"#0f0d0d\" opacity=\"1.00\" d=\" M 191.00 129.00 L 191.00 93.00 C 189.06 93.72 190.00 99.14 190.00 101.00 L 190.22 128.71 L 191.00 129.00 Z\" />\n<path fill=\"#100d0c\" opacity=\"1.00\" d=\" M 134.00 192.00 L 134.00 175.00 C 132.43 175.58 132.43 191.42 134.00 192.00 Z\" />\n<path fill=\"#100e0d\" opacity=\"1.00\" d=\" M 164.00 127.00 C 165.57 126.42 165.57 111.58 164.00 111.00 L 164.00 127.00 Z\" />\n<path fill=\"#100e0c\" opacity=\"1.00\" d=\" M 180.00 298.00 L 175.00 298.00 C 176.14 298.89 178.86 298.89 180.00 298.00 Z\" />\n</g>\n</svg>\n")}") center / contain no-repeat`;
		function QoderSettingsNavIcon({ size }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
				"aria-hidden": "true",
				style: {
					display: "inline-block",
					width: size,
					height: size,
					backgroundColor: "currentColor",
					WebkitMask: mask,
					mask
				}
			});
		}
		//#endregion
		//#region src/client/settings-bootstrap.ts
		const bootstrapAttempts = 3;
		const bootstrapRequestTimeout = 5e3;
		const bootstrapRetryDelays = [250, 500];
		function transientBootstrapFailure(result) {
			if (result.ok) return false;
			if (result.error.code === "TIMEOUT") return true;
			const details = result.error.details;
			const status = details?.status;
			if (typeof status === "number" && (status === 429 || status >= 500 && status <= 599)) return true;
			return details?.cause === "connection";
		}
		function bootstrapFailure(result, attempts) {
			if (result.ok) return /* @__PURE__ */ new Error("Qoder settings namespace bootstrap returned no failure.");
			return /* @__PURE__ */ new Error(`Qoder settings namespace bootstrap failed after ${attempts} attempt${attempts === 1 ? "" : "s"} (${result.error.code}): ${result.error.message}`);
		}
		function waitForBootstrapRetry(signal, delay) {
			if (signal.aborted) return Promise.resolve(false);
			return new Promise((resolve) => {
				let settled = false;
				let timer;
				const finish = (value) => {
					if (settled) return;
					settled = true;
					if (timer !== void 0) clearTimeout(timer);
					signal.removeEventListener("abort", onAbort);
					resolve(value);
				};
				const onAbort = () => finish(false);
				timer = setTimeout(() => finish(true), delay);
				signal.addEventListener("abort", onAbort, { once: true });
				if (signal.aborted) finish(false);
			});
		}
		async function runBootstrapAttempt(rpc, signal) {
			if (signal.aborted) return { kind: "aborted" };
			const attempt = new AbortController();
			const forwardAbort = () => attempt.abort();
			signal.addEventListener("abort", forwardAbort, { once: true });
			let timeout;
			let timedOut = false;
			const request = rpc.call("bootstrap", {}, attempt.signal).then((result) => timedOut ? { kind: "timeout" } : {
				kind: "result",
				result
			}, (error) => timedOut ? { kind: "timeout" } : signal.aborted || error instanceof Error && error.name === "AbortError" ? { kind: "aborted" } : {
				kind: "result",
				result: {
					ok: false,
					error: {
						code: "INTERNAL",
						message: error instanceof Error ? error.message : String(error),
						details: { cause: "connection" }
					}
				}
			});
			const timeoutResult = new Promise((resolve) => {
				timeout = setTimeout(() => {
					timedOut = true;
					attempt.abort();
					resolve({ kind: "timeout" });
				}, bootstrapRequestTimeout);
			});
			let onAbort;
			const abortResult = new Promise((resolve) => {
				if (signal.aborted) {
					attempt.abort();
					resolve({ kind: "aborted" });
					return;
				}
				onAbort = () => {
					attempt.abort();
					resolve({ kind: "aborted" });
				};
				signal.addEventListener("abort", onAbort, { once: true });
			});
			try {
				const outcome = await Promise.race([
					request,
					timeoutResult,
					abortResult
				]);
				if (signal.aborted) return { kind: "aborted" };
				if (timedOut) return { kind: "timeout" };
				return outcome;
			} finally {
				attempt.abort();
				if (timeout !== void 0) clearTimeout(timeout);
				signal.removeEventListener("abort", forwardAbort);
				if (onAbort !== void 0) signal.removeEventListener("abort", onAbort);
				request.catch(() => {});
			}
		}
		/** Read the host-owned settings namespace with bounded transient recovery. */
		async function readQoderSettingsNamespace(rpc, signal) {
			for (let attempt = 1; attempt <= bootstrapAttempts; attempt++) {
				const outcome = await runBootstrapAttempt(rpc, signal);
				if (outcome.kind === "aborted") return void 0;
				if (outcome.kind === "timeout") {
					if (attempt === bootstrapAttempts) throw new Error(`Qoder settings namespace bootstrap timed out after ${bootstrapAttempts} attempts.`);
				} else if (outcome.result.ok) {
					const namespace = outcome.result.value?.settingsNamespace;
					if (typeof namespace !== "string" || !namespace.trim()) throw new Error("Qoder settings namespace bootstrap returned no namespace.");
					return namespace;
				} else if (!transientBootstrapFailure(outcome.result) || attempt === bootstrapAttempts) throw bootstrapFailure(outcome.result, attempt);
				if (!await waitForBootstrapRetry(signal, bootstrapRetryDelays[attempt - 1] ?? bootstrapRetryDelays.at(-1))) return void 0;
			}
		}
		//#endregion
		//#region src/client/model-rates.ts
		/** Share one catalog read across the visible Qoder model options. */
		function createModelRates(rpc, settings) {
			const empty = /* @__PURE__ */ new Map();
			let rates = empty;
			let region;
			let request;
			const listeners = /* @__PURE__ */ new Set();
			const publish = (next) => {
				if (rates === next) return;
				rates = next;
				for (const listener of listeners) listener();
			};
			const enabledRegion = () => {
				const { value } = settings.getSnapshot();
				if (value !== void 0 && value.showModelRates !== false) return regionOf(value);
			};
			const refresh = (nextRegion) => {
				if (listeners.size === 0) return;
				request?.abort();
				request = void 0;
				if (region !== nextRegion) {
					region = nextRegion;
					publish(empty);
				}
				if (nextRegion === void 0) return;
				const pending = new AbortController();
				request = pending;
				rpc.call("modelRates", {}, pending.signal).then((result) => {
					if (request !== pending) return;
					request = void 0;
					if (!result.ok) return;
					publish(result.value.region === nextRegion ? new Map(result.value.rates.map((rate) => [rate.id, rate])) : empty);
				});
			};
			const unsubscribeSettings = settings.subscribe(() => {
				const nextRegion = enabledRegion();
				if (nextRegion !== region) refresh(nextRegion);
			});
			return {
				refresh: () => refresh(enabledRegion()),
				dispose() {
					unsubscribeSettings();
					request?.abort();
					request = void 0;
					rates = empty;
					listeners.clear();
				},
				getSnapshot: () => rates,
				subscribe(listener) {
					listeners.add(listener);
					if (listeners.size === 1) refresh(enabledRegion());
					return () => {
						listeners.delete(listener);
						if (listeners.size !== 0) return;
						request?.abort();
						request = void 0;
						rates = empty;
					};
				}
			};
		}
		//#endregion
		//#region src/client/index.ts
		const localeNamespace = "settings.qoderCredential";
		const settingsSectionId = "dsh-provider-qoder";
		const inject = [
			"slots",
			"locale",
			"remote",
			"remote.credentials",
			"configForms"
		];
		const fill = (text, values) => {
			if (!values) return text;
			return Object.entries(values).reduce((next, [key, value]) => next.replace(new RegExp(`\\{${key}\\}`, "g"), String(value)), text);
		};
		function apply(ctx) {
			ctx.configForms;
			assertCredentials(ctx);
			const controller = new AbortController();
			let disposed = false;
			ctx.effect(() => () => {
				disposed = true;
				controller.abort();
			}, "provider-qoder: settings namespace bootstrap");
			const rpc = createQoderRpcCaller();
			return readQoderSettingsNamespace(rpc, controller.signal).then((settingsNamespace) => {
				if (disposed || controller.signal.aborted) return;
				if (settingsNamespace === void 0) return;
				mount(ctx, ctx.configForms.get(settingsNamespace), rpc);
			});
		}
		function assertCredentials(ctx) {
			const credentials = ctx.remote.credentials;
			if (!credentials || typeof credentials.describe !== "function" || typeof credentials.set !== "function" || typeof credentials.unset !== "function") throw new Error("Qoder settings require the DSH credentials Remote API.");
		}
		function mount(ctx, modelScope, rpc) {
			ctx.effect(() => ctx.locale.register(localeNamespace, {
				zh,
				en
			}), "provider-qoder: credential copy");
			const credentials = ctx.remote.credentials;
			assertCredentials(ctx);
			const tierEvents = createSessionTierEvents();
			const catalogEvents = createCatalogEvents(rpc);
			const catalogEditors = /* @__PURE__ */ new Map();
			ctx.effect(() => () => catalogEvents.dispose(), "provider-qoder: model catalog events");
			ctx.effect(() => () => tierEvents.dispose(), "provider-qoder: session context tier events");
			const readModelSnapshot = () => modelScope.getSnapshot();
			const authorizationOperations = {
				read: (region) => rpc.call("authorization", { region }),
				begin: (region) => rpc.call("beginLogin", { region }),
				cancel: (region) => rpc.call("cancelLogin", { region }),
				select: (region, method) => rpc.call("selectAuthorization", {
					region,
					method
				})
			};
			const operations = {
				authorization: authorizationOperations,
				...createSettingsOperations(credentials, modelScope, authorizationOperations, rpc),
				getAccount: async (force) => await rpc.call("account", { force }),
				getModelSnapshot: readModelSnapshot,
				subscribeModels: (listener) => modelScope.subscribe(listener),
				getCatalogEditor: (region, models) => {
					let editor = catalogEditors.get(region);
					if (!editor) {
						editor = new QoderModelCatalogEditor(region, models, operations);
						catalogEditors.set(region, editor);
					}
					return editor;
				},
				refreshCatalog: (region) => rpc.call("refreshCatalog", { region }),
				editCatalog: (region, edit) => rpc.call("editCatalog", {
					region,
					edit
				}),
				subscribeCatalog: (region, listener) => catalogEvents.subscribe(region, listener),
				subscribeSessionTiers: (scope, listener) => tierEvents.subscribe(scope, listener),
				subscribe: (listener) => {
					const reference = ctx.remote.$on("credentials/reference-updated", (ref) => {
						if (ref === "QODER_MANAGED_CREDENTIAL") listener();
					});
					const record = ctx.remote.$on("credentials/record-updated", (key) => {
						if (key === `provider-qoder/${regionOf(readModelSnapshot().value)}`) listener();
					});
					return () => {
						reference();
						record();
					};
				}
			};
			const rawT = ctx.locale.bind(localeNamespace);
			const t = (key, values) => {
				const raw = rawT(key);
				return fill(raw, values);
			};
			/**
			* Read the live UI locale. Cards call this during render, so a language
			* switch re-resolves provider copy instead of reusing a setup-time snapshot.
			*/
			const activeLocale = () => ctx.locale.getLocale().active;
			ctx.slots.inject("settings.section", () => ctx.slots.register({
				name: "settings.section",
				id: settingsSectionId,
				order: 15,
				label: () => t("nav"),
				locale: localeNamespace,
				inject: () => ({
					operations,
					t,
					activeLocale
				})
			}, QoderAccountCard));
			ctx.slots.inject("settings.section.icon", () => ctx.slots.register({
				name: "settings.section.icon",
				id: settingsSectionId
			}, QoderSettingsNavIcon));
			ctx.slots.inject("settings.models.footer", () => ctx.slots.register({
				name: "settings.models.footer",
				id: "qoder-credential",
				order: 15,
				inject: () => ({
					operations,
					t,
					activeLocale
				})
			}, QoderCredentialCard));
			const modelLabelSlot = "conversation.input.model.label";
			ctx.slots.inject(modelLabelSlot, function* () {
				const occupied = new Set(ctx.slots.entries?.(modelLabelSlot).map((entry) => entry.options?.priority ?? 0));
				const rates = createModelRates(rpc, modelScope);
				let priority = 100;
				for (let attempt = 0; attempt < 3; attempt++, priority++) {
					while (occupied.has(priority)) priority++;
					let unregister;
					try {
						unregister = ctx.slots.register({
							name: modelLabelSlot,
							priority,
							locale: localeNamespace,
							inject: () => ({
								rates,
								t,
								resolveBadgeText: ctx.locale.resolveText.bind(ctx.locale)
							})
						}, QoderModelLabel);
					} catch (error) {
						if (String(error).includes(`single slot "${modelLabelSlot}" already has a registration at priority `)) continue;
						break;
					}
					yield () => rates.dispose();
					yield ctx.remote.$on("llm/adapters-updated", rates.refresh);
					yield unregister;
					return;
				}
				rates.dispose();
			});
			ctx.slots.inject("conversation.input.dock", () => ctx.slots.register({
				name: "conversation.input.dock",
				id: "qoder-model-queue",
				order: 30,
				locale: localeNamespace,
				inject: (sessionId) => ({
					sessionId,
					rpc,
					t
				})
			}, QoderQueueStatus));
			ctx.inject([
				"modelDirectories",
				"sessions",
				"remote.session"
			], (scope) => {
				scope.slots.inject("conversation.input.right", () => scope.slots.register({
					name: "conversation.input.right",
					id: "qoder-context-select",
					order: 10,
					inject: (sessionId) => {
						let directory;
						try {
							const modelDirectories = scope.get("modelDirectories");
							directory = sessionId && modelDirectories ? modelDirectories.directoryFor(SessionId(sessionId)).store : void 0;
						} catch {}
						return {
							sessionId,
							directory,
							operations,
							t,
							activeLocale
						};
					}
				}, QoderContextSelect));
			});

			ctx.inject([
				"modelDirectories",
				"sessions",
				"remote.session"
			], (scope) => {
				const m4Store = createQoderM4Store(ctx);
				scope.effect(() => () => m4Store.dispose(), "qoder-m4: hub store");
				scope.slots.inject("conversation.input.left", () => scope.slots.register({
					name: "conversation.input.left",
					id: "qoder-m4-hub",
					order: 45,
					inject: (sessionId) => {
						let directoryObj;
						let available = false;
						try {
							const modelDirectories = scope.get("modelDirectories");
							const sessions = scope.get("sessions");
							if (sessionId && modelDirectories) {
								directoryObj = modelDirectories.directoryFor(SessionId(sessionId));
								available = !sessions || sessions.subagentAddress(sessionId) === void 0;
							}
						} catch {}
						return {
							sessionId,
							directoryObj,
							available,
							operations,
							m4Store,
							rpc,
						};
					}
				}, QoderM4Hub));
			});
		}

		function createQoderM4Store(ctx) {
			let state = { loaded: false, loading: false, error: null, data: null };
			const listeners = new Set();
			const notify = () => {
				for (const fn of listeners) {
					try { fn(state); } catch {}
				}
			};
			const setState = (patch) => {
				state = { ...state, ...patch };
				notify();
			};
			async function callJson(path, body = {}) {
				const res = await fetch(path, {
					method: "POST",
					credentials: "include",
					headers: { "content-type": "application/json" },
					body: JSON.stringify(body),
				});
				if (!res.ok) throw new Error("HTTP " + res.status);
				const json = await res.json();
				if (!json || json.ok === false) {
					throw new Error(json?.error?.message || "请求失败");
				}
				return json.value;
			}
			async function load(force = false) {
				if (state.loading) return state.data;
				setState({ loading: true, error: null });
				try {
					const data = await callJson(force ? "/api/qoder-m4/refresh" : "/api/qoder-m4/status", { force });
					setState({ loaded: true, loading: false, error: null, data });
					return data;
				} catch (err) {
					setState({ loaded: true, loading: false, error: err instanceof Error ? err.message : String(err) });
					return null;
				}
			}
			async function saveToken(token, region) {
				setState({ loading: true, error: null });
				try {
					const data = await callJson("/api/qoder-m4/save-token", { token, region });
					setState({ loaded: true, loading: false, error: null, data });
					return { ok: true, data };
				} catch (err) {
					const msg = err instanceof Error ? err.message : String(err);
					setState({ loading: false, error: msg });
					return { ok: false, error: msg };
				}
			}
			async function setRegion(region) {
				setState({ loading: true, error: null });
				try {
					const data = await callJson("/api/qoder-m4/set-region", { region });
					setState({ loaded: true, loading: false, error: null, data });
					return { ok: true, data };
				} catch (err) {
					const msg = err instanceof Error ? err.message : String(err);
					setState({ loading: false, error: msg });
					return { ok: false, error: msg };
				}
			}
			async function setDefaultM4(reasoningEffort = "xhigh") {
				setState({ loading: true, error: null });
				try {
					await callJson("/api/qoder-m4/set-default", {
						provider: "dsh-provider-qoder",
						model: "mmodel_latest",
						reasoningEffort,
					});
					const data = await callJson("/api/qoder-m4/status", { force: false });
					setState({ loaded: true, loading: false, error: null, data });
					return { ok: true };
				} catch (err) {
					const msg = err instanceof Error ? err.message : String(err);
					setState({ loading: false, error: msg });
					return { ok: false, error: msg };
				}
			}
			const off1 = ctx.remote?.$on?.("credentials/reference-updated", () => void load(false));
			const off2 = ctx.remote?.$on?.("credentials/record-updated", () => void load(false));
			const off3 = ctx.remote?.$on?.("llm/adapters-updated", () => void load(false));
			void load(false);
			return {
				getState: () => state,
				subscribe(fn) {
					listeners.add(fn);
					return () => listeners.delete(fn);
				},
				load,
				saveToken,
				setRegion,
				setDefaultM4,
				dispose() {
					off1?.();
					off2?.();
					off3?.();
					listeners.clear();
				},
			};
		}

		function QoderM4Hub({ sessionId, directoryObj, available, operations, m4Store, rpc }) {
			const h = react.createElement;
			const [open, setOpen] = react.useState(false);
			const [busyMsg, setBusyMsg] = react.useState("");
			const [feedback, setFeedback] = react.useState(null);
			const [tokenInput, setTokenInput] = react.useState("");
			const [showAuthBox, setShowAuthBox] = react.useState(false);
			const [showAllModels, setShowAllModels] = react.useState(false);
			const [modelQuery, setModelQuery] = react.useState("");
			const [tierKey, setTierKey] = react.useState(null);
			const [loginAttempt, setLoginAttempt] = react.useState(null);
			const [popPos, setPopPos] = react.useState({ left: 12, bottom: 56, maxHeight: 460 });
			const rootRef = react.useRef(null);
			const popRef = react.useRef(null);

			const hubSnap = (0, react.useSyncExternalStore)(
				(fn) => m4Store ? m4Store.subscribe(fn) : () => () => {},
				() => m4Store ? m4Store.getState() : { loaded: false, loading: false, error: null, data: null }
			);
			const dirSnap = (0, react.useSyncExternalStore)(
				(fn) => directoryObj?.store ? directoryObj.store.subscribe(fn) : () => () => {},
				() => directoryObj?.store ? directoryObj.store.getSnapshot() : null
			);

			const data = hubSnap.data;
			const configured = Boolean(data?.auth?.configured);
			const region = data?.region || "global";
			const current = dirSnap?.current ?? null;
			const currentModelId = current?.model ? (current.model.includes("/") ? current.model.split("/")[1] : current.model) : "";
			const isQoder = current?.provider === "dsh-provider-qoder";
			const isM4 = isQoder && currentModelId === "mmodel_latest";
			const currentEffort = current?.reasoningEffort || data?.m4?.defaultReasoningEffort || "xhigh";

			const updatePopPos = () => {
				if (!rootRef.current || typeof rootRef.current.getBoundingClientRect !== "function" || typeof window === "undefined") return;
				const rect = rootRef.current.getBoundingClientRect();
				const vw = window.innerWidth || 1024;
				const vh = window.innerHeight || 768;
				const left = Math.max(12, Math.min(rect.left, vw - 368));
				const bottom = Math.max(12, vh - rect.top + 8);
				const maxHeight = Math.min(540, Math.max(240, rect.top - 24));
				setPopPos({ left, bottom, maxHeight });
			};

			react.useEffect(() => {
				if (!open) {
					setFeedback(null);
					return;
				}
				updatePopPos();
				const onDocDown = (e) => {
					const inRoot = rootRef.current && rootRef.current.contains(e.target);
					const inPop = popRef.current && popRef.current.contains(e.target);
					if (!inRoot && !inPop) setOpen(false);
				};
				const onKey = (e) => {
					if (e.key === "Escape") setOpen(false);
				};
				const onResize = () => updatePopPos();
				document.addEventListener("mousedown", onDocDown);
				document.addEventListener("keydown", onKey);
				window.addEventListener("resize", onResize);
				return () => {
					document.removeEventListener("mousedown", onDocDown);
					document.removeEventListener("keydown", onKey);
					window.removeEventListener("resize", onResize);
				};
			}, [open]);

			// Auto-clear success toast after 3.5s
			react.useEffect(() => {
				if (!feedback || feedback.kind !== "ok") return;
				const t = setTimeout(() => setFeedback(null), 3500);
				return () => clearTimeout(t);
			}, [feedback]);

			// Reset & live-sync context tier whenever session or region changes
			react.useEffect(() => {
				setTierKey(null);
				if (!open || !sessionId || !operations?.readSessionTier || !isM4) return;
				let cancelled = false;
				const readTier = () => {
					operations.readSessionTier({ region, sessionId, modelId: "mmodel_latest" }).then((res) => {
						if (!cancelled && res?.ok && res.value?.tierKey) setTierKey(res.value.tierKey);
					}).catch(() => {});
				};
				readTier();
				const unsub = operations.subscribeSessionTiers?.({ region, sessionId, modelId: "mmodel_latest" }, readTier);
				return () => {
					cancelled = true;
					unsub?.();
				};
			}, [open, sessionId, region, isM4]);

			react.useEffect(() => {
				if (!open || !loginAttempt || !operations?.authorization) return;
				const timer = setInterval(() => {
					operations.authorization.read(region).then((res) => {
						if (!res?.ok) return;
						if (res.value?.configured) {
							setLoginAttempt(null);
							setFeedback({ kind: "ok", text: "浏览器授权完成，已连接 Qoder。" });
							void m4Store.load(true);
						} else if (res.value?.attempt?.failure) {
							setLoginAttempt(null);
							setFeedback({ kind: "err", text: String(res.value.attempt.failure) });
						}
					}).catch(() => {});
				}, 1800);
				return () => clearInterval(timer);
			}, [open, loginAttempt, region]);

			const quota = data?.quota?.userQuota;
			const addOn = data?.quota?.addOnQuota;
			const remainingText = quota && typeof quota.remaining === "number"
				? (Number.isInteger(quota.remaining) ? String(quota.remaining) : quota.remaining.toFixed(1))
				: null;
			const quotaPct = quota && typeof quota.total === "number" && quota.total > 0 && typeof quota.used === "number"
				? Math.min(100, Math.max(0, (quota.used / quota.total) * 100))
				: null;
			const barColor = quotaPct === null ? "#22c55e" : quotaPct >= 95 ? "#ef4444" : quotaPct >= 80 ? "#f59e0b" : "#22c55e";

			let pillLabel = "M4";
			if (!configured && hubSnap.loaded) {
				pillLabel = "Qoder: 未登录";
			} else if (isM4) {
				pillLabel = "M4 · " + currentEffort + (remainingText !== null ? " · " + remainingText + "cr" : "");
			} else if (isQoder) {
				const activeMeta = (data?.models || []).find((m) => m.id === currentModelId);
				const shortName = activeMeta?.name || currentModelId || "Qoder";
				pillLabel = shortName + (remainingText !== null ? " · " + remainingText + "cr" : "");
			} else if (remainingText !== null) {
				pillLabel = "M4 · " + remainingText + "cr";
			}

			async function selectModel(modelId, effort) {
				if (!directoryObj || !available) {
					setFeedback({ kind: "err", text: "当前子代理或空会话不支持切换模型。" });
					return;
				}
				setBusyMsg("切换中…");
				setFeedback(null);
				try {
					const selection = { provider: "dsh-provider-qoder", model: modelId };
					if (effort) selection.reasoningEffort = effort;
					const res = await directoryObj.select(selection);
					if (res && res.ok === false) {
						setFeedback({ kind: "err", text: res.error?.message || "切换失败" });
					} else {
						setFeedback({ kind: "ok", text: modelId === "mmodel_latest" ? "已切换到 MiniMax-M4" + (effort ? " (" + effort + ")" : "") : "已切换模型：" + modelId });
					}
				} catch (err) {
					setFeedback({ kind: "err", text: err instanceof Error ? err.message : String(err) });
				} finally {
					setBusyMsg("");
				}
			}

			async function selectTier(nextTier) {
				if (!sessionId || !operations?.setSessionTier) return;
				setBusyMsg("切换上下文…");
				setFeedback(null);
				try {
					if (!isM4 && directoryObj && available) {
						await directoryObj.select({ provider: "dsh-provider-qoder", model: "mmodel_latest", reasoningEffort: currentEffort });
					}
					const res = await operations.setSessionTier(sessionId, "mmodel_latest", nextTier, region);
					if (res && res.ok === false) {
						setFeedback({ kind: "err", text: res.error?.message || "上下文切换失败" });
					} else {
						setTierKey(nextTier);
						setFeedback({ kind: "ok", text: "M4 上下文已设为 " + nextTier });
					}
				} catch (err) {
					setFeedback({ kind: "err", text: err instanceof Error ? err.message : String(err) });
				} finally {
					setBusyMsg("");
				}
			}

			async function handleSaveToken(e) {
				if (e && e.preventDefault) e.preventDefault();
				const val = tokenInput.trim();
				if (!val) {
					setFeedback({ kind: "err", text: "请先粘贴 PAT 或 dt- 令牌。" });
					return;
				}
				setBusyMsg("验证并保存中…");
				setFeedback(null);
				const res = await m4Store.saveToken(val, region);
				setBusyMsg("");
				if (res.ok) {
					setTokenInput("");
					setShowAuthBox(false);
					setFeedback({ kind: "ok", text: "令牌验证通过！已加载 " + (res.data?.models?.length || 0) + " 个模型。" });
				} else {
					setFeedback({ kind: "err", text: res.error || "保存失败" });
				}
			}

			async function handleSwitchRegion(nextRegion) {
				if (nextRegion === region) return;
				setBusyMsg("切换区域…");
				setFeedback(null);
				const res = await m4Store.setRegion(nextRegion);
				setBusyMsg("");
				if (res.ok) {
					setFeedback({ kind: "ok", text: "已切换至" + (nextRegion === "global" ? "国际版 (Global)" : "中国区 (China)") });
				} else {
					setFeedback({ kind: "err", text: res.error || "区域切换失败" });
				}
			}

			async function handleBrowserLogin() {
				if (!operations?.authorization?.begin) return;
				setBusyMsg("生成登录链接…");
				setFeedback(null);
				try {
					const res = await operations.authorization.begin(region);
					if (res?.ok && res.value?.attempt?.url) {
						setLoginAttempt(res.value.attempt);
						try { window.open(res.value.attempt.url, "_blank", "noopener"); } catch {}
					} else {
						setFeedback({ kind: "err", text: res?.error?.message || "无法发起网页登录" });
					}
				} catch (err) {
					setFeedback({ kind: "err", text: err instanceof Error ? err.message : String(err) });
				} finally {
					setBusyMsg("");
				}
			}

			async function handleCancelLogin() {
				setLoginAttempt(null);
				try { await operations?.authorization?.cancel?.(region); } catch {}
			}

			async function handleCopyLoginUrl() {
				if (!loginAttempt?.url) return;
				try {
					await navigator.clipboard.writeText(loginAttempt.url);
					setFeedback({ kind: "ok", text: "授权链接已复制到剪贴板。" });
				} catch {
					setFeedback({ kind: "err", text: "复制失败，请直接点击链接打开。" });
				}
			}

			const m4Efforts = (data?.m4?.reasoningEfforts?.length ? data.m4.reasoningEfforts.map((x) => x.id) : ["low", "medium", "high", "xhigh", "max"]);
			const m4Tiers = data?.m4?.contextOptions ? Object.keys(data.m4.contextOptions) : ["200K", "400K", "1M"];
			const allEnabledModels = (data?.models || []).filter((m) => m.id !== "mmodel_latest" && m.enabled !== false);
			const quickModels = allEnabledModels
				.filter((m) => ["qfmodel", "dfmodel", "jmodel", "qmodel_latest", "dmodel", "gmodel_latest"].includes(m.id))
				.slice(0, 6);
			const q = modelQuery.trim().toLowerCase();
			const filteredAllModels = q
				? allEnabledModels.filter((m) => m.name.toLowerCase().includes(q) || m.id.toLowerCase().includes(q))
				: allEnabledModels;

			const chipStyle = (active) => ({
				padding: "4px 9px",
				borderRadius: "7px",
				fontSize: "11.5px",
				fontWeight: active ? 600 : 500,
				border: active
					? "1px solid var(--dsw-alias-state-business-primary, #3454bf)"
					: "1px solid var(--dsw-alias-border-l1, rgba(128,128,128,0.28))",
				background: active
					? "var(--dsw-alias-state-business-primary-weak, rgba(52,84,191,0.16))"
					: "var(--dsw-alias-fill-secondary, rgba(128,128,128,0.08))",
				color: active
					? "var(--dsw-alias-state-business-primary, #3454bf)"
					: "var(--dsw-alias-label-primary, inherit)",
				cursor: "pointer",
				whiteSpace: "nowrap",
			});

			return h(
				"div",
				{ ref: rootRef, style: { position: "relative", display: "inline-flex", alignItems: "center" } },
				h(
					"button",
					{
						type: "button",
						"aria-expanded": open,
						"aria-label": "Qoder & MiniMax-M4 快捷控制面板",
						title: "点击打开 Qoder / MiniMax-M4 快捷面板（切换 M4、思考深度、上下文、额度与登录）",
						onClick: () => {
							const next = !open;
							if (next) updatePopPos();
							setOpen(next);
							if (next) void m4Store?.load(false);
						},
						style: {
							display: "inline-flex",
							alignItems: "center",
							gap: "6px",
							height: "28px",
							padding: "0 10px",
							borderRadius: "999px",
							border: isM4
								? "1px solid var(--dsw-alias-state-business-primary, #3454bf)"
								: "1px solid var(--dsw-alias-border-l1, rgba(128,128,128,0.28))",
							background: isM4
								? "var(--dsw-alias-state-business-primary-weak, rgba(52,84,191,0.14))"
								: "var(--dsw-alias-card-fill, transparent)",
							color: isM4
								? "var(--dsw-alias-state-business-primary, #3454bf)"
								: "var(--dsw-alias-label-secondary, inherit)",
							fontSize: "12px",
							fontWeight: 500,
							lineHeight: 1,
							cursor: "pointer",
							whiteSpace: "nowrap",
						},
					},
					h("span", {
						style: {
							width: "7px",
							height: "7px",
							borderRadius: "50%",
							background: configured ? "#22c55e" : "#f59e0b",
							flexShrink: 0,
						},
					}),
					h("span", null, pillLabel)
				),
				open && h(
					"div",
					{
						ref: popRef,
						style: {
							position: "fixed",
							bottom: popPos.bottom + "px",
							left: popPos.left + "px",
							maxHeight: popPos.maxHeight + "px",
							overflowY: "auto",
							zIndex: 9999,
							width: "356px",
							maxWidth: "calc(100vw - 24px)",
							padding: "12px",
							borderRadius: "14px",
							border: "1px solid var(--dsw-alias-border-l1, rgba(128,128,128,0.28))",
							background: "var(--dsw-menu-surface-fill, var(--dsw-alias-card-fill, #ffffff))",
							backdropFilter: "var(--dsw-menu-backdrop-filter, none)",
							color: "var(--dsw-alias-label-primary, inherit)",
							boxShadow: "var(--dsw-elevation-prominent, 0 12px 32px rgba(0,0,0,0.22))",
							display: "flex",
							flexDirection: "column",
							gap: "10px",
							fontSize: "12px",
						},
					},
					// Header: account + quota + refresh
					h(
						"div",
						{ style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px" } },
						h(
							"div",
							{ style: { minWidth: 0, flex: 1 } },
							h("div", { style: { fontWeight: 600, fontSize: "13px" } },
								configured ? (data?.auth?.profile?.name || "Qoder 已连接") : "Qoder 未连接"
							),
							h("div", { style: { fontSize: "11px", color: "var(--dsw-alias-label-tertiary, #6b7280)", marginTop: "2px" } },
								configured
									? ((data?.plan?.planTierName || "Subscription") +
										" · " + (region === "china" ? "中国区" : "国际版") +
										" · " + (data?.auth?.tokenKind === "dt" ? "CLI" : data?.auth?.tokenKind === "browser" ? "OAuth" : "PAT") +
										(quota ? " · 剩余 " + (remainingText ?? "?") + "/" + (quota.total ?? "?") + " cr" : "") +
										(addOn && addOn.remaining > 0 ? " (+" + addOn.remaining + ")" : ""))
									: "请点击下方网页登录或粘贴 dt-/PAT 令牌"
							),
							configured && quotaPct !== null && h(
								"div",
								{
									style: {
										marginTop: "5px",
										height: "4px",
										borderRadius: "999px",
										background: "var(--dsw-alias-border-l1, rgba(128,128,128,0.22))",
										overflow: "hidden",
									},
								},
								h("div", {
									style: {
										width: Math.max(2, 100 - quotaPct) + "%",
										height: "100%",
										background: barColor,
										transition: "width 200ms",
									},
								})
							)
						),
						h(
							"button",
							{
								type: "button",
								disabled: hubSnap.loading,
								onClick: () => void m4Store?.load(true),
								title: "刷新额度和模型目录",
								style: {
									padding: "4px 8px",
									borderRadius: "7px",
									border: "1px solid var(--dsw-alias-border-l1, rgba(128,128,128,0.28))",
									background: "transparent",
									color: "inherit",
									cursor: hubSnap.loading ? "wait" : "pointer",
									fontSize: "11.5px",
									flexShrink: 0,
								},
							},
							hubSnap.loading ? "刷新中…" : "↻ 刷新"
						)
					),
					// Primary M4 Hero Row
					h(
						"div",
						{ style: { display: "flex", gap: "6px", alignItems: "center" } },
						h(
							"button",
							{
								type: "button",
								onClick: () => void selectModel("mmodel_latest", currentEffort),
								style: {
									flex: 1,
									padding: "8px 10px",
									borderRadius: "8px",
									border: "1px solid var(--dsw-alias-state-business-primary, #3454bf)",
									background: isM4
										? "var(--dsw-alias-state-business-primary, #3454bf)"
										: "var(--dsw-alias-state-business-primary-weak, rgba(52,84,191,0.14))",
									color: isM4 ? "#fff" : "var(--dsw-alias-state-business-primary, #3454bf)",
									fontWeight: 600,
									fontSize: "12.5px",
									cursor: "pointer",
									textAlign: "center",
								},
							},
							isM4 ? "✓ 当前正使用 MiniMax-M4 (x0.16)" : "⚡ 一键切到 MiniMax-M4 (x0.16)"
						),
						h(
							"button",
							{
								type: "button",
								onClick: async () => {
									setBusyMsg("设置默认…");
									const r = await m4Store.setDefaultM4(currentEffort);
									setBusyMsg("");
									setFeedback(r.ok ? { kind: "ok", text: "已将 MiniMax-M4 设为新会话默认模型。" } : { kind: "err", text: r.error || "设置失败" });
								},
								style: chipStyle(Boolean(data?.defaultIsM4)),
								title: "将 MiniMax-M4 设为新建对话的默认模型",
							},
							data?.defaultIsM4 ? "默认✓" : "设为默认"
						)
					),
					// Reasoning Effort Controls
					h(
						"div",
						null,
						h("div", { style: { fontSize: "11px", color: "var(--dsw-alias-label-tertiary, #6b7280)", marginBottom: "5px" } }, "M4 思考深度 (Reasoning Effort)"),
						h(
							"div",
							{ style: { display: "flex", flexWrap: "wrap", gap: "5px" } },
							m4Efforts.map((ef) =>
								h(
									"button",
									{
										key: ef,
										type: "button",
										onClick: () => void selectModel("mmodel_latest", ef),
										style: chipStyle(isM4 && currentEffort === ef),
									},
									ef
								)
							)
						)
					),
					// Context Window Tier Controls
					h(
						"div",
						null,
						h("div", { style: { fontSize: "11px", color: "var(--dsw-alias-label-tertiary, #6b7280)", marginBottom: "5px" } }, "M4 上下文档位 (Context Tier)"),
						h(
							"div",
							{ style: { display: "flex", flexWrap: "wrap", gap: "5px" } },
							m4Tiers.map((tk) =>
								h(
									"button",
									{
										key: tk,
										type: "button",
										onClick: () => void selectTier(tk),
										style: chipStyle(isM4 && (tierKey ? tierKey === tk : tk === "200K")),
									},
									tk
								)
							)
						)
					),
					// Quick-switch other Qoder models + expandable full model directory
					allEnabledModels.length > 0 && h(
						"div",
						null,
						h(
							"div",
							{ style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "5px" } },
							h("span", { style: { fontSize: "11px", color: "var(--dsw-alias-label-tertiary, #6b7280)" } }, "其他 Qoder 模型快切"),
							h(
								"button",
								{
									type: "button",
									onClick: () => { setShowAllModels((v) => !v); setModelQuery(""); },
									style: {
										background: "transparent",
										border: "none",
										color: "var(--dsw-alias-state-business-primary, #3454bf)",
										cursor: "pointer",
										fontSize: "11px",
										padding: 0,
									},
								},
								showAllModels ? "收起" : "全部模型 (" + (allEnabledModels.length + 1) + ")"
							)
						),
						showAllModels && h("input", {
							type: "text",
							value: modelQuery,
							onChange: (e) => setModelQuery(e.target.value),
							placeholder: "搜索模型名或 ID…",
							style: {
								width: "100%",
								boxSizing: "border-box",
								marginBottom: "6px",
								padding: "5px 8px",
								borderRadius: "6px",
								border: "1px solid var(--dsw-alias-border-l1, rgba(128,128,128,0.28))",
								background: "transparent",
								color: "inherit",
								fontSize: "11.5px",
							},
						}),
						h(
							"div",
							{ style: { display: "flex", flexWrap: "wrap", gap: "5px", maxHeight: showAllModels ? "130px" : "none", overflowY: showAllModels ? "auto" : "visible" } },
							(showAllModels ? filteredAllModels : quickModels).map((m) =>
								h(
									"button",
									{
										key: m.id,
										type: "button",
										onClick: () => void selectModel(m.id),
										style: chipStyle(isQoder && currentModelId === m.id),
									},
									m.name + (m.priceFactor !== void 0 ? " · x" + m.priceFactor : "")
								)
							)
						)
					),
					// Status / feedback bar
					(busyMsg || feedback) && h(
						"div",
						{
							style: {
								padding: "6px 8px",
								borderRadius: "6px",
								fontSize: "11.5px",
								background: feedback?.kind === "err" ? "rgba(239,68,68,0.14)" : "rgba(34,197,94,0.14)",
								color: feedback?.kind === "err" ? "#ef4444" : "#16a34a",
							},
						},
						busyMsg || feedback?.text
					),
					// Auth / Region / Token box (auto-open when unconfigured)
					(showAuthBox || !configured) && h(
						"div",
						{
							style: {
								paddingTop: "8px",
								borderTop: "1px solid var(--dsw-alias-border-l1, rgba(128,128,128,0.2))",
								display: "flex",
								flexDirection: "column",
								gap: "6px",
							},
						},
						h(
							"div",
							{ style: { display: "flex", gap: "6px", alignItems: "center" } },
							h("span", { style: { fontSize: "11px", color: "var(--dsw-alias-label-tertiary, #6b7280)" } }, "服务区域:"),
							h("button", { type: "button", onClick: () => void handleSwitchRegion("global"), style: chipStyle(region === "global") }, "国际版 Global"),
							h("button", { type: "button", onClick: () => void handleSwitchRegion("china"), style: chipStyle(region === "china") }, "中国区 China")
						),
						h(
							"div",
							{ style: { display: "flex", gap: "6px" } },
							h(
								"button",
								{
									type: "button",
									onClick: () => void handleBrowserLogin(),
									style: { ...chipStyle(false), flex: 1 },
								},
								"🌐 浏览器一键登录"
							),
							loginAttempt && h(
								"button",
								{ type: "button", onClick: () => void handleCancelLogin(), style: chipStyle(false) },
								"取消"
							)
						),
						loginAttempt?.url && h(
							"div",
							{ style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: "6px", fontSize: "11px" } },
							h("a", { href: loginAttempt.url, target: "_blank", rel: "noreferrer", style: { color: "var(--dsw-alias-state-business-primary, #3454bf)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } }, "点此打开 Qoder 授权页…"),
							h("button", { type: "button", onClick: () => void handleCopyLoginUrl(), style: chipStyle(false) }, "复制链接")
						),
						h(
							"form",
							{ onSubmit: handleSaveToken, style: { display: "flex", gap: "6px" } },
							h("input", {
								type: "password",
								value: tokenInput,
								onChange: (e) => setTokenInput(e.target.value),
								placeholder: "粘贴 PAT 或 dt- 令牌…",
								style: {
									flex: 1,
									minWidth: 0,
									padding: "5px 8px",
									borderRadius: "6px",
									border: "1px solid var(--dsw-alias-border-l1, rgba(128,128,128,0.3))",
									background: "transparent",
									color: "inherit",
									fontSize: "11.5px",
								},
							}),
							h(
								"button",
								{
									type: "submit",
									style: chipStyle(true),
								},
								"验证保存"
							)
						)
					),
					// Footer bar
					h(
						"div",
						{
							style: {
								display: "flex",
								justifyContent: "space-between",
								alignItems: "center",
								fontSize: "11px",
								color: "var(--dsw-alias-label-tertiary, #6b7280)",
								paddingTop: "4px",
								borderTop: "1px solid var(--dsw-alias-border-l1, rgba(128,128,128,0.16))",
							},
						},
						h("span", null, "命令: /m4 · /qoder"),
						h(
							"button",
							{
								type: "button",
								onClick: () => setShowAuthBox((v) => !v),
								style: {
									background: "transparent",
									border: "none",
									color: "inherit",
									cursor: "pointer",
									textDecoration: "underline",
									fontSize: "11px",
									padding: 0,
								},
							},
							showAuthBox ? "收起设置" : "区域 / 令牌"
						)
					)
				)
			);
		}
		//#endregion
		exports.apply = apply;
		exports.inject = inject;
		return module.exports;
	}
});
