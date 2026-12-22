const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/EvaluationPage-CxnTm9Vx.js","assets/rolldown-runtime-nwr4M8im.js","assets/vendor-react-CKX9jmRI.js","assets/vendor-ui-DqsLE8sb.js","assets/evaluationSchema2026-cmpkKK7Z.js","assets/index-BzaShOrQ.js","assets/index-CUxScWwA.css","assets/studentExcel-DlWkJt79.js","assets/PageShell-Co4Jloln.js","assets/printHelper-DB04DorP.js","assets/CertificatesPage-CI9dC2rY.js","assets/StudentsPage-CpLzrij3.js"])))=>i.map(i=>d[i]);
import { r as __toESM } from "./rolldown-runtime-nwr4M8im.js";
import { r as require_react, t as require_jsx_runtime } from "./vendor-react-CKX9jmRI.js";
import { A as LogOut, B as HardDrive, C as RotateCcw, H as FolderSync, I as KeyRound, Q as ExternalLink, X as Eye, Z as EyeOff, _ as SlidersHorizontal, c as Upload, et as Download, ft as CircleAlert, gt as Building2, it as CloudOff, j as LogIn, n as Wifi, o as UserPlus, rt as Cloud, t as X, ut as CircleCheck, v as ShieldCheck, w as RefreshCw } from "./vendor-ui-DqsLE8sb.js";
import { D as __vitePreload, E as toBanglaDigit, O as firebaseProjectId, _ as restoreFullDatabaseBundle, b as syncLinkedPhoneFolderNow, d as useAuth, f as downloadFullDatabaseBackup, g as requestPersistentPhoneStorage, h as inspectBackupFile, l as DEFAULT_FEATURE_SETTINGS, m as getPhoneStorageStatus, n as checkForAppUpdateNow, p as formatStorageBytes, t as APP_VERSION, u as MANAGED_MODULES, v as saveToPhoneDefaultFolder, y as syncAllKeysToIndexedDB } from "./index-BzaShOrQ.js";
import { t as PageShell } from "./PageShell-Co4Jloln.js";
// src/components/DashboardAuthPanel.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var DashboardAuthPanel = ({ onOpenAuthModal }) => {
	const { user, accountMeta, authReady, isAdmin, adminEmail, isNativeAndroid, syncState, lastSyncedAt, pendingSyncCount, loginWithIdPassword, loginWithGoogle, logout, emailPasswordDisabledInConsole } = useAuth();
	const [loginId, setLoginId] = import_react.useState("");
	const [password, setPassword] = import_react.useState("");
	const [showPassword, setShowPassword] = import_react.useState(false);
	const [submitting, setSubmitting] = import_react.useState(false);
	const [checkingUpdate, setCheckingUpdate] = import_react.useState(false);
	const [errorMsg, setErrorMsg] = import_react.useState("");
	const handleQuickLogin = async (e) => {
		e.preventDefault();
		setErrorMsg("");
		setSubmitting(true);
		try {
			await loginWithIdPassword(loginId, password);
			setLoginId("");
			setPassword("");
		} catch (err) {
			setErrorMsg(err instanceof Error ? err.message : "লগিন ব্যর্থ হয়েছে।");
		} finally {
			setSubmitting(false);
		}
	};
	const handleCheckUpdate = async () => {
		setCheckingUpdate(true);
		try {
			await checkForAppUpdateNow(true);
		} finally {
			setCheckingUpdate(false);
		}
	};
	const syncLabel = syncState === "syncing" ? "ক্লাউডে আপডেট হচ্ছে..." : syncState === "synced" ? "সকল ডিভাইসে সিঙ্কড" : syncState === "offline" ? pendingSyncCount > 0 ? `অফলাইন (${toBanglaDigit(pendingSyncCount)}টি পরিবর্তন নেট পেলে আপডেট হবে)` : "অফলাইন (অনলাইনে সিঙ্ক হবে)" : syncState === "error" ? "সিঙ্ক সতর্কতা" : "ক্লাউড সিঙ্ক সক্রিয়";
	if (!authReady) return /* @__PURE__ */ import_jsx_runtime.jsx("div", { className: "rounded-2xl border border-stone-200 bg-white p-4 animate-pulse h-20" });
	if (user) return /* @__PURE__ */ import_jsx_runtime.jsxs("section", {
		"aria-label": "অ্যাকাউন্ট ও ক্লাউড সিঙ্ক",
		className: "rounded-2xl border border-emerald-200/80 bg-white p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-xs",
		children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "flex items-start sm:items-center gap-3 min-w-0",
			children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0F2922] text-emerald-300",
				children: syncState === "offline" ? /* @__PURE__ */ import_jsx_runtime.jsx(CloudOff, {
					className: "h-5 w-5 text-amber-300",
					"aria-hidden": "true"
				}) : /* @__PURE__ */ import_jsx_runtime.jsx(Cloud, {
					className: "h-5 w-5",
					"aria-hidden": "true"
				})
			}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "min-w-0 space-y-0.5",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex flex-wrap items-center gap-2",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-sm font-bold text-slate-900 truncate",
							children: accountMeta?.displayName || user.displayName || "শিক্ষক অ্যাকাউন্ট"
						}),
						isAdmin && /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
							className: "inline-flex items-center gap-1 rounded-md bg-amber-50 border border-amber-200 px-2 py-0.5 text-[11px] font-bold text-amber-900",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(ShieldCheck, {
								className: "h-3 w-3 text-amber-700",
								"aria-hidden": "true"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "অ্যাডমিন ভেরিফায়েড" })]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
							className: "inline-flex items-center gap-1 rounded-md bg-emerald-50 border border-emerald-200 px-2 py-0.5 text-[11px] font-semibold text-emerald-800",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(CircleCheck, {
								className: "h-3 w-3",
								"aria-hidden": "true"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: syncLabel })]
						})
					]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
					className: "text-xs text-slate-600 truncate",
					children: [
						"লগিন আইডি:",
						" ",
						/* @__PURE__ */ import_jsx_runtime.jsx("span", {
							className: "font-mono font-semibold text-slate-800",
							children: accountMeta?.loginId || user.email || user.uid.slice(0, 10)
						}),
						!isAdmin && !isNativeAndroid && /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
							className: "text-slate-500 ml-2",
							children: ["· গ্লোবাল অ্যাডমিন: Google-এ ", adminEmail]
						}),
						lastSyncedAt && /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
							className: "text-slate-400 ml-2",
							children: [
								"· সর্বশেষ সিঙ্ক:",
								" ",
								new Date(lastSyncedAt).toLocaleTimeString("bn-BD", {
									hour: "2-digit",
									minute: "2-digit"
								})
							]
						})
					]
				})]
			})]
		}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "flex flex-wrap items-center gap-2 shrink-0",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
					type: "button",
					onClick: () => void handleCheckUpdate(),
					disabled: checkingUpdate,
					className: "inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-stone-100 transition-colors",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(RefreshCw, {
						className: `h-3.5 w-3.5 text-emerald-700 ${checkingUpdate ? "animate-spin" : ""}`,
						"aria-hidden": "true"
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: [
						"অ্যাপ v",
						toBanglaDigit(APP_VERSION),
						" আপডেট"
					] })]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
					type: "button",
					onClick: () => onOpenAuthModal("login"),
					className: "inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-900 hover:bg-emerald-100 transition-colors",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(KeyRound, {
						className: "h-3.5 w-3.5",
						"aria-hidden": "true"
					}), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "অন্য আইডিতে যান" })]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
					type: "button",
					onClick: () => void logout(),
					className: "inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-100 transition-colors",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(LogOut, {
						className: "h-3.5 w-3.5",
						"aria-hidden": "true"
					}), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "লগআউট" })]
				})
			]
		})]
	});
	return /* @__PURE__ */ import_jsx_runtime.jsxs("section", {
		"aria-label": "ড্যাশবোর্ড লগিন প্যানেল",
		className: "rounded-2xl border border-stone-200 bg-white p-4 sm:p-5 shadow-xs space-y-4",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "flex flex-col lg:flex-row lg:items-center justify-between gap-4",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex items-start gap-3",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0F2922] text-emerald-300",
						children: /* @__PURE__ */ import_jsx_runtime.jsx(KeyRound, {
							className: "h-5 w-5",
							"aria-hidden": "true"
						})
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
						className: "text-sm sm:text-base font-bold text-slate-900",
						children: "আইডি ও পাসওয়ার্ড দিয়ে ড্যাশবোর্ডে লগিন করুন"
					}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "text-xs text-slate-600 mt-0.5 leading-relaxed",
						children: "প্রত্যেক শিক্ষকের নিজস্ব আইডি ও পাসওয়ার্ড অনুযায়ী শিক্ষার্থী, পরীক্ষার মার্ক এন্ট্রি, ফলাফল, মার্কশিট ও সনদপত্র আলাদাভাবে সেভ থাকবে এবং যেকোনো ডিভাইস থেকে চালানো যাবে।"
					})] })]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex flex-wrap items-center gap-2 shrink-0",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						type: "button",
						onClick: () => void handleCheckUpdate(),
						disabled: checkingUpdate,
						className: "inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-stone-100 transition-colors",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(RefreshCw, {
							className: `h-3.5 w-3.5 text-emerald-700 ${checkingUpdate ? "animate-spin" : ""}`,
							"aria-hidden": "true"
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: ["অটো-আপডেট v", toBanglaDigit(APP_VERSION)] })]
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						type: "button",
						onClick: () => onOpenAuthModal("register"),
						className: "inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-emerald-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-800 transition-colors",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(UserPlus, {
							className: "h-3.5 w-3.5",
							"aria-hidden": "true"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "নতুন আইডি খুলুন" })]
					})]
				})]
			}),
			errorMsg && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs text-rose-900 flex items-start gap-2",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx(CircleAlert, {
					className: "h-4 w-4 text-rose-600 shrink-0 mt-0.5",
					"aria-hidden": "true"
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "space-y-1",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "font-medium",
						children: errorMsg
					}), emailPasswordDisabledInConsole && /* @__PURE__ */ import_jsx_runtime.jsxs("a", {
						href: `https://console.firebase.google.com/project/${firebaseProjectId}/authentication/providers`,
						target: "_blank",
						rel: "noopener noreferrer",
						className: "inline-flex items-center gap-1 font-semibold text-emerald-800 hover:underline",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Firebase Console-এ Email/Password Enable করুন" }), /* @__PURE__ */ import_jsx_runtime.jsx(ExternalLink, { className: "h-3 w-3" })]
					})]
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("form", {
				onSubmit: handleQuickLogin,
				className: "grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-center",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "sm:col-span-4",
						children: /* @__PURE__ */ import_jsx_runtime.jsx("input", {
							type: "text",
							required: true,
							minLength: 2,
							maxLength: 120,
							autoComplete: "username",
							value: loginId,
							onChange: (e) => setLoginId(e.target.value),
							placeholder: "ইউজার আইডি / মোবাইল / ইমেইল",
							"aria-label": "ইউজার আইডি বা ইমেইল",
							className: "w-full h-11 rounded-xl border border-stone-200 bg-stone-50/60 px-3.5 text-sm text-slate-900 focus:border-emerald-700 focus:bg-white focus:outline-none"
						})
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "sm:col-span-4 relative",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("input", {
							type: showPassword ? "text" : "password",
							required: true,
							minLength: 6,
							autoComplete: "current-password",
							value: password,
							onChange: (e) => setPassword(e.target.value),
							placeholder: "পাসওয়ার্ড",
							"aria-label": "পাসওয়ার্ড",
							className: "w-full h-11 rounded-xl border border-stone-200 bg-stone-50/60 pl-3.5 pr-10 text-sm text-slate-900 focus:border-emerald-700 focus:bg-white focus:outline-none"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
							type: "button",
							onClick: () => setShowPassword((v) => !v),
							"aria-label": showPassword ? "পাসওয়ার্ড লুকান" : "পাসওয়ার্ড দেখুন",
							className: "absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700",
							children: showPassword ? /* @__PURE__ */ import_jsx_runtime.jsx(EyeOff, { className: "h-4 w-4" }) : /* @__PURE__ */ import_jsx_runtime.jsx(Eye, { className: "h-4 w-4" })
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "sm:col-span-4 flex items-center gap-2",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "submit",
							disabled: submitting,
							className: "flex-1 min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#0F2922] px-4 text-xs sm:text-sm font-semibold text-white hover:bg-emerald-900 disabled:opacity-60 transition-colors whitespace-nowrap",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(LogIn, {
								className: "h-4 w-4",
								"aria-hidden": "true"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: submitting ? "যাচাই হচ্ছে..." : "লগিন" })]
						}), !isNativeAndroid && /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							disabled: submitting,
							onClick: () => void loginWithGoogle().catch((e) => setErrorMsg(e instanceof Error ? e.message : "Google লগিন ব্যর্থ হয়েছে।")),
							title: "Google দিয়ে লগিন",
							className: "min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-xl border border-stone-200 bg-white px-3 text-xs font-semibold text-slate-700 hover:bg-stone-50 transition-colors whitespace-nowrap shrink-0",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(ShieldCheck, {
								className: "h-4 w-4 text-emerald-700",
								"aria-hidden": "true"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Google" })]
						})]
					})
				]
			})
		]
	});
};
// src/pages/AdminDashboardPage.tsx
function readLocalArrayCount(key) {
	try {
		const raw = window.localStorage.getItem(key);
		if (!raw) return 0;
		const parsed = JSON.parse(raw);
		return Array.isArray(parsed) ? parsed.length : 0;
	} catch {
		return 0;
	}
}
function AdminDashboardPage({ profile, onSaveProfile, featureSettings, onUpdateFeatureSettings, onNavigate, onOpenAuth }) {
	const [activeTab, setActiveTab] = import_react.useState("features");
	const [statusBanner, setStatusBanner] = import_react.useState(null);
	const [profileForm, setProfileForm] = import_react.useState(profile);
	const backupInputRef = import_react.useRef(null);
	const [storageStatus, setStorageStatus] = import_react.useState(null);
	const [cachingOffline, setCachingOffline] = import_react.useState(false);
	import_react.useEffect(() => {
		setProfileForm(profile);
	}, [profile]);
	const refreshStorageStatus = async () => {
		const status = await getPhoneStorageStatus();
		setStorageStatus(status);
	};
	import_react.useEffect(() => {
		if (activeTab === "school_backup") refreshStorageStatus();
	}, [activeTab]);
	const stats = import_react.useMemo(() => {
		const enabledModuleCount = MANAGED_MODULES.filter((m) => featureSettings.enabledModules[m.key] !== false).length;
		const studentCount = readLocalArrayCount("students_list_v1");
		const evaluationCount = readLocalArrayCount("evaluation_records_v1");
		return {
			enabledModuleCount,
			totalModules: MANAGED_MODULES.length,
			studentCount,
			recordsCount: evaluationCount
		};
	}, [featureSettings]);
	const toggleModule = (key) => {
		onUpdateFeatureSettings((prev) => ({
			...prev,
			enabledModules: {
				...prev.enabledModules,
				[key]: prev.enabledModules[key] === false
			}
		}));
	};
	const enableAllModules = () => {
		onUpdateFeatureSettings((prev) => ({
			...prev,
			enabledModules: { ...DEFAULT_FEATURE_SETTINGS.enabledModules }
		}));
		setStatusBanner({
			type: "success",
			message: "সকল পরীক্ষা ও সনদ মডিউল পুনরায় সক্রিয় করা হয়েছে।"
		});
	};
	const handleSaveSchoolProfile = (e) => {
		e.preventDefault();
		onSaveProfile(profileForm);
		setStatusBanner({
			type: "success",
			message: "বিদ্যালয় ও শিক্ষকের তথ্য সংরক্ষিত হয়েছে।"
		});
	};
	const handleExportFullBackup = async () => {
		const filename = await downloadFullDatabaseBackup();
		await refreshStorageStatus();
		setStatusBanner({
			type: "success",
			message: `সম্পূর্ণ ডাটাবেজ ব্যাকআপ (${filename}) ডাউনলোড হয়েছে।`
		});
	};
	const handleRestoreFullBackup = (e) => {
		const file = e.target.files?.[0];
		e.target.value = "";
		if (!file) return;
		const reader = new FileReader();
		reader.onload = async () => {
			try {
				const preview = inspectBackupFile(String(reader.result));
				await restoreFullDatabaseBundle(preview.bundle);
				if (preview.bundle.profile && typeof preview.bundle.profile === "object") setProfileForm(preview.bundle.profile);
				await refreshStorageStatus();
				setStatusBanner({
					type: "success",
					message: "ব্যাকআপ ফাইল থেকে সকল শিক্ষার্থী, পরীক্ষার রেকর্ড ও সেটিংস ফোনের স্টোরেজে রিস্টোর হয়েছে।"
				});
			} catch {
				setStatusBanner({
					type: "error",
					message: "ব্যাকআপ ফাইলটি সঠিক নয়। অনুগ্রহ করে এই অ্যাপ থেকে ডাউনলোডকৃত .json ফাইল দিন।"
				});
			}
		};
		reader.readAsText(file);
	};
	return /* @__PURE__ */ import_jsx_runtime.jsxs(PageShell, {
		title: "অ্যাকাউন্ট, বিদ্যালয় ও পরীক্ষা সেটিংস",
		subtitle: "পরীক্ষা মডিউল নিয়ন্ত্রণ, বিদ্যালয় প্রোফাইল, ক্লাউড সিঙ্ক ও অফলাইন ব্যাকআপ",
		onNavigate,
		children: [
			statusBanner && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				role: "status",
				className: `mb-5 flex items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-xs sm:text-sm ${statusBanner.type === "success" ? "border-emerald-200 bg-emerald-50 text-emerald-900" : "border-rose-200 bg-rose-50 text-rose-900"}`,
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex items-center gap-2 min-w-0",
					children: [statusBanner.type === "success" ? /* @__PURE__ */ import_jsx_runtime.jsx(CircleCheck, {
						className: "h-4 w-4 text-emerald-600 shrink-0",
						"aria-hidden": "true"
					}) : /* @__PURE__ */ import_jsx_runtime.jsx(CircleAlert, {
						className: "h-4 w-4 text-rose-600 shrink-0",
						"aria-hidden": "true"
					}), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: statusBanner.message })]
				}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
					type: "button",
					onClick: () => setStatusBanner(null),
					"aria-label": "বার্তা বন্ধ করুন",
					className: "p-1 opacity-70 hover:opacity-100 shrink-0",
					children: /* @__PURE__ */ import_jsx_runtime.jsx(X, { className: "h-4 w-4" })
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "mb-5",
				children: /* @__PURE__ */ import_jsx_runtime.jsx(DashboardAuthPanel, { onOpenAuthModal: (mode) => onOpenAuth?.(mode) })
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
				"aria-label": "সিস্টেম সারসংক্ষেপ",
				className: "mb-5 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-slate-100 rounded-2xl border border-slate-200 bg-white",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "p-4 sm:p-5",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-xs font-medium text-slate-500",
								children: "চালু মডিউল"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
								className: "mt-1 text-2xl font-bold text-emerald-700 tabular-nums",
								children: [toBanglaDigit(stats.enabledModuleCount), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
									className: "ml-1 text-xs font-normal text-slate-500",
									children: [
										"/ ",
										toBanglaDigit(stats.totalModules),
										" টি"
									]
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "mt-1 text-xs text-slate-500",
								children: "পরীক্ষা ও সনদ সেবা"
							})
						]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "p-4 sm:p-5",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-xs font-medium text-slate-500",
								children: "নিবন্ধিত শিক্ষার্থী"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
								className: "mt-1 text-2xl font-bold text-slate-900 tabular-nums",
								children: [toBanglaDigit(stats.studentCount), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "ml-1 text-xs font-normal text-slate-500",
									children: "জন"
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "mt-1 text-xs text-slate-500",
								children: "এডমিট কার্ড ও সিট প্লানের জন্য"
							})
						]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "p-4 sm:p-5",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-xs font-medium text-slate-500",
								children: "পরীক্ষার নম্বর রেকর্ড"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
								className: "mt-1 text-2xl font-bold text-slate-900 tabular-nums",
								children: [toBanglaDigit(stats.recordsCount), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "ml-1 text-xs font-normal text-slate-500",
									children: "টি এন্ট্রি"
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "mt-1 text-xs text-slate-500 truncate",
								children: profile.school
							})
						]
					})
				]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				role: "tablist",
				"aria-label": "ড্যাশবোর্ড বিভাগসমূহ",
				className: "mb-5 inline-flex flex-wrap items-center gap-1.5 rounded-2xl bg-slate-200/70 p-1.5",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
					type: "button",
					role: "tab",
					"aria-selected": activeTab === "features",
					onClick: () => setActiveTab("features"),
					className: `inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${activeTab === "features" ? "bg-white text-slate-900 shadow-xs" : "text-slate-600 hover:text-slate-900"}`,
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(SlidersHorizontal, {
						className: "h-4 w-4 text-emerald-600",
						"aria-hidden": "true"
					}), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "পরীক্ষা মডিউল ও APK" })]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
					type: "button",
					role: "tab",
					"aria-selected": activeTab === "school_backup",
					onClick: () => setActiveTab("school_backup"),
					className: `inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${activeTab === "school_backup" ? "bg-white text-slate-900 shadow-xs" : "text-slate-600 hover:text-slate-900"}`,
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(Building2, {
						className: "h-4 w-4 text-indigo-600",
						"aria-hidden": "true"
					}), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "বিদ্যালয় তথ্য ও ব্যাকআপ" })]
				})]
			}),
			activeTab === "features" && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "space-y-5",
				children: /* @__PURE__ */ import_jsx_runtime.jsxs("section", {
					className: "rounded-2xl border border-slate-200 bg-white p-5 space-y-4",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("h3", {
								className: "text-base font-bold text-slate-900",
								children: [
									"পরীক্ষা ও সনদ মডিউল নিয়ন্ত্রণ (",
									toBanglaDigit(stats.enabledModuleCount),
									" /",
									" ",
									toBanglaDigit(stats.totalModules),
									" সক্রিয়)"
								]
							}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-xs text-slate-500 mt-0.5",
								children: "প্রয়োজন অনুযায়ী পরীক্ষা ও সনদ মডিউল চালু বা বন্ধ রাখুন।"
							})] }), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								onClick: enableAllModules,
								className: "inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 whitespace-nowrap",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(RotateCcw, {
									className: "h-3.5 w-3.5",
									"aria-hidden": "true"
								}), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "সকল মডিউল চালু করুন" })]
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "grid grid-cols-1 sm:grid-cols-3 gap-3.5",
							children: MANAGED_MODULES.map((mod) => {
								const enabled = featureSettings.enabledModules[mod.key] !== false;
								return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: `flex flex-col justify-between gap-3 rounded-xl border p-4 transition-colors ${enabled ? "border-slate-200 bg-white" : "border-slate-200/70 bg-slate-50/70 opacity-75"}`,
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "flex items-start justify-between gap-3",
										children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "min-w-0",
											children: [/* @__PURE__ */ import_jsx_runtime.jsx("h4", {
												className: "text-sm font-bold text-slate-900",
												children: mod.title
											}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
												className: "text-xs text-slate-500 mt-0.5 leading-relaxed",
												children: mod.subtitle
											})]
										}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
											type: "button",
											role: "switch",
											"aria-checked": enabled,
											"aria-label": `${mod.title} সক্রিয় করুন`,
											onClick: () => toggleModule(mod.key),
											className: `relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors ${enabled ? "bg-emerald-600" : "bg-slate-300"}`,
											children: /* @__PURE__ */ import_jsx_runtime.jsx("span", { className: `inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${enabled ? "translate-x-6" : "translate-x-1"}` })
										})]
									}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "flex items-center justify-between border-t border-slate-100 pt-2.5 text-xs",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
											className: `font-semibold ${enabled ? "text-emerald-700" : "text-slate-500"}`,
											children: enabled ? "সক্রিয়" : "বন্ধ"
										}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
											type: "button",
											onClick: () => onNavigate(mod.key),
											className: "inline-flex items-center gap-1 font-semibold text-blue-700 hover:underline whitespace-nowrap",
											children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "খুলুন" }), /* @__PURE__ */ import_jsx_runtime.jsx(ExternalLink, {
												className: "h-3 w-3",
												"aria-hidden": "true"
											})]
										})]
									})]
								}, mod.key);
							})
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-2",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx("label", {
									htmlFor: "apk-download-url-input",
									className: "block text-sm font-semibold text-slate-900",
									children: "সরাসরি Android .APK ডাউনলোড লিংক (ঐচ্ছিক)"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
									className: "text-xs text-slate-500",
									children: [
										"GitHub Actions বা Android Studio থেকে তৈরি করা ",
										/* @__PURE__ */ import_jsx_runtime.jsx("code", {
											className: "font-mono",
											children: ".apk"
										}),
										" ফাইলের সরাসরি লিংক দিলে হেডারের ইন্সটল বাটন থেকে ১-ক্লিক ডাউনলোড চালু হবে।"
									]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("input", {
									id: "apk-download-url-input",
									type: "url",
									value: featureSettings.apkDownloadUrl || "",
									onChange: (e) => onUpdateFeatureSettings((prev) => ({
										...prev,
										apkDownloadUrl: e.target.value
									})),
									placeholder: "https://github.com/.../releases/download/.../app-debug.apk",
									className: "w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs sm:text-sm font-mono focus:border-blue-600 focus:outline-none"
								})
							]
						})
					]
				})
			}),
			activeTab === "school_backup" && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "grid grid-cols-1 lg:grid-cols-12 gap-5 items-start",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("form", {
					onSubmit: handleSaveSchoolProfile,
					className: "lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-5 space-y-3.5",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "border-b border-slate-100 pb-3",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
								className: "text-base font-bold text-slate-900",
								children: "বিদ্যালয় ও শিক্ষক প্রোফাইল"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-xs text-slate-500 mt-0.5",
								children: "এখানে আপডেট করা তথ্য সকল মার্কশিট, এডমিট কার্ড, সিট প্লান ও সনদপত্রে স্বয়ংক্রিয়ভাবে যুক্ত হবে।"
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
								className: "block text-xs font-semibold text-slate-700 mb-1",
								children: "শিক্ষকের নাম"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
								type: "text",
								required: true,
								value: profileForm.name,
								onChange: (e) => setProfileForm({
									...profileForm,
									name: e.target.value
								}),
								className: "w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm focus:border-blue-600 focus:bg-white focus:outline-none"
							})] }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
								className: "block text-xs font-semibold text-slate-700 mb-1",
								children: "পদবি"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
								type: "text",
								required: true,
								value: profileForm.designation,
								onChange: (e) => setProfileForm({
									...profileForm,
									designation: e.target.value
								}),
								className: "w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm focus:border-blue-600 focus:bg-white focus:outline-none"
							})] })]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
							className: "block text-xs font-semibold text-slate-700 mb-1",
							children: "বিদ্যালয়ের নাম"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
							type: "text",
							required: true,
							value: profileForm.school,
							onChange: (e) => setProfileForm({
								...profileForm,
								school: e.target.value
							}),
							className: "w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm focus:border-blue-600 focus:bg-white focus:outline-none"
						})] }),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
							className: "block text-xs font-semibold text-slate-700 mb-1",
							children: "গ্রাম ও ডাকঘর"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
							type: "text",
							value: profileForm.villagePost || "",
							onChange: (e) => setProfileForm({
								...profileForm,
								villagePost: e.target.value
							}),
							placeholder: "কোলা, মাড়িয়ালা",
							className: "w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm focus:border-blue-600 focus:bg-white focus:outline-none"
						})] }),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "grid grid-cols-1 sm:grid-cols-3 gap-3",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
									className: "block text-xs font-semibold text-slate-700 mb-1",
									children: "উপজেলা"
								}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
									type: "text",
									value: profileForm.upazila,
									onChange: (e) => setProfileForm({
										...profileForm,
										upazila: e.target.value
									}),
									className: "w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:border-blue-600 focus:bg-white focus:outline-none"
								})] }),
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
									className: "block text-xs font-semibold text-slate-700 mb-1",
									children: "জেলা"
								}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
									type: "text",
									value: profileForm.district,
									onChange: (e) => setProfileForm({
										...profileForm,
										district: e.target.value
									}),
									className: "w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:border-blue-600 focus:bg-white focus:outline-none"
								})] }),
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
									className: "block text-xs font-semibold text-slate-700 mb-1",
									children: "EMIS কোড"
								}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
									type: "text",
									value: profileForm.emisCode || "",
									onChange: (e) => setProfileForm({
										...profileForm,
										emisCode: e.target.value
									}),
									placeholder: "9120...",
									className: "w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-mono tabular-nums focus:border-blue-600 focus:bg-white focus:outline-none"
								})] })
							]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
							className: "block text-xs font-semibold text-slate-700 mb-1",
							children: "মোবাইল নম্বর"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
							type: "tel",
							value: profileForm.phone,
							onChange: (e) => setProfileForm({
								...profileForm,
								phone: e.target.value
							}),
							className: "w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm font-mono tabular-nums focus:border-blue-600 focus:bg-white focus:outline-none"
						})] }),
						/* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "flex justify-end pt-2",
							children: /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "submit",
								className: "inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-blue-700 transition-colors",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(CircleCheck, {
									className: "h-4 w-4",
									"aria-hidden": "true"
								}), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "প্রোফাইল সংরক্ষণ করুন" })]
							})
						})
					]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "lg:col-span-5 space-y-5",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "rounded-2xl border border-slate-200 bg-white p-5 space-y-4",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "border-b border-slate-100 pb-3",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("h3", {
									className: "text-base font-bold text-slate-900 flex items-center gap-2",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx(HardDrive, {
										className: "h-4 w-4 text-blue-600",
										"aria-hidden": "true"
									}), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "ফোন ডিফল্ট স্টোরেজ ও অফলাইন" })]
								}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-xs text-slate-500 mt-0.5",
									children: "সকল তথ্য স্বয়ংক্রিয়ভাবে ফোনের স্থায়ী স্টোরেজে (IndexedDB) সেভ থাকে এবং ইন্টারনেট ছাড়াই কাজ করে।"
								})]
							}),
							storageStatus && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "rounded-xl border border-slate-200 bg-slate-50/80 p-3.5 space-y-2 text-xs",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
											className: "text-slate-600",
											children: "স্টোরেজ সুরক্ষা:"
										}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
											className: `font-bold ${storageStatus.persisted ? "text-emerald-700" : "text-amber-700"}`,
											children: storageStatus.persisted ? "পার্মানেন্ট (সুরক্ষিত)" : "সাধারণ ব্রাউজার স্টোরেজ"
										})]
									}),
									/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
											className: "text-slate-600",
											children: "ব্যবহৃত ফোন স্টোরেজ:"
										}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
											className: "font-semibold text-slate-900 tabular-nums",
											children: [formatStorageBytes(storageStatus.usageBytes), storageStatus.quotaBytes > 0 ? ` / ${formatStorageBytes(storageStatus.quotaBytes)}` : ""]
										})]
									}),
									storageStatus.linkedFolderName && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
											className: "text-slate-600",
											children: "যুক্ত ফোন ফোল্ডার:"
										}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
											className: "font-semibold text-blue-700 truncate max-w-[160px]",
											children: storageStatus.linkedFolderName
										})]
									})
								]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "space-y-2",
								children: [
									!storageStatus?.persisted && /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
										type: "button",
										onClick: async () => {
											const ok = await requestPersistentPhoneStorage();
											await refreshStorageStatus();
											setStatusBanner({
												type: ok ? "success" : "error",
												message: ok ? "ফোনের স্থায়ী স্টোরেজ অনুমতি সক্রিয় হয়েছে — ডাটা স্বয়ংক্রিয়ভাবে মুছবে না।" : "ব্রাউজার অস্থায়ীভাবে অনুমতি দেয়নি; অ্যাপটি হোম স্ক্রিনে ইনস্টল করলে স্থায়ী স্টোরেজ স্বয়ংক্রিয়ভাবে সক্রিয় হবে।"
											});
										},
										className: "w-full inline-flex items-center justify-center gap-2 rounded-xl border border-blue-200 bg-blue-50 px-4 py-2 text-xs font-semibold text-blue-800 hover:bg-blue-100 transition-colors",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx(ShieldCheck, {
											className: "h-4 w-4",
											"aria-hidden": "true"
										}), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "ফোনে স্থায়ী (Persistent) স্টোরেজ চালু করুন" })]
									}),
									/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
										type: "button",
										onClick: async () => {
											try {
												const res = await saveToPhoneDefaultFolder();
												await refreshStorageStatus();
												setStatusBanner({
													type: "success",
													message: res.mode === "folder" ? `ফোনের "${res.folderName}" ফোল্ডারে অফলাইন ডাটা ফাইল সেভ হয়েছে।` : "ফোনের ডিফল্ট Downloads ফোল্ডারে সম্পূর্ণ অফলাইন ডাটা সেভ হয়েছে।"
												});
											} catch {}
										},
										className: "w-full inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-blue-700 transition-colors",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx(FolderSync, {
											className: "h-4 w-4",
											"aria-hidden": "true"
										}), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "ফোনের ডিফল্ট স্টোরেজ / ফোল্ডারে সেভ করুন" })]
									}),
									storageStatus?.linkedFolderName && /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
										type: "button",
										onClick: async () => {
											const ok = await syncLinkedPhoneFolderNow();
											setStatusBanner({
												type: ok ? "success" : "error",
												message: ok ? `ফোনের "${storageStatus.linkedFolderName}" ফোল্ডারে সর্বশেষ তথ্য আপডেট হয়েছে।` : "ফোল্ডারে লেখার অনুমতি পুনরায় দিন।"
											});
										},
										className: "w-full inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2 text-xs font-semibold text-emerald-800 hover:bg-emerald-100 transition-colors",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx(FolderSync, {
											className: "h-3.5 w-3.5",
											"aria-hidden": "true"
										}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: [
											"যুক্ত ফোল্ডারে সিঙ্ক করুন (",
											storageStatus.linkedFolderName,
											")"
										] })]
									}),
									/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
										type: "button",
										disabled: cachingOffline,
										onClick: async () => {
											setCachingOffline(true);
											try {
												await Promise.all([
													__vitePreload(() => import("./EvaluationPage-CxnTm9Vx.js"), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9])),
													__vitePreload(() => import("./CertificatesPage-CI9dC2rY.js"), __vite__mapDeps([10,1,2,3,5,6,8,4,9])),
													__vitePreload(() => import("./StudentsPage-CpLzrij3.js"), __vite__mapDeps([11,1,2,3,8,5,6,7,9]))
												]);
												await syncAllKeysToIndexedDB();
												await refreshStorageStatus();
												setStatusBanner({
													type: "success",
													message: "সকল মডিউল ও ডাটা ফোনে অফলাইনে ব্যবহারের জন্য ক্যাশ সম্পন্ন হয়েছে।"
												});
											} finally {
												setCachingOffline(false);
											}
										},
										className: "w-full inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-100 transition-colors disabled:opacity-60",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx(Wifi, {
											className: "h-3.5 w-3.5 text-emerald-600",
											"aria-hidden": "true"
										}), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: cachingOffline ? "অফলাইন ক্যাশ হচ্ছে..." : "সকল মডিউল অফলাইনের জন্য প্রস্তুত করুন" })]
									})
								]
							})
						]
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "rounded-2xl border border-slate-200 bg-white p-5 space-y-4",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "border-b border-slate-100 pb-3",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
									className: "text-base font-bold text-slate-900",
									children: "সম্পূর্ণ ডাটা ব্যাকআপ ও রিস্টোর"
								}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-xs text-slate-500 mt-0.5",
									children: "বিদ্যালয় প্রোফাইল, শিক্ষার্থী তালিকা ও পরীক্ষার মূল্যায়ন রেকর্ড এক ফাইলে সংরক্ষণ করুন।"
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "space-y-2.5",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
										type: "button",
										onClick: handleExportFullBackup,
										className: "w-full inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-emerald-700 transition-colors",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx(Download, {
											className: "h-4 w-4",
											"aria-hidden": "true"
										}), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "সম্পূর্ণ ব্যাকআপ ডাউনলোড (.json)" })]
									}),
									/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
										type: "button",
										onClick: () => backupInputRef.current?.click(),
										className: "w-full inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-800 hover:bg-slate-100 transition-colors",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx(Upload, {
											className: "h-4 w-4 text-blue-600",
											"aria-hidden": "true"
										}), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "ব্যাকআপ ফাইল রিস্টোর করুন (.json)" })]
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("input", {
										ref: backupInputRef,
										type: "file",
										accept: "application/json,.json",
										onChange: handleRestoreFullBackup,
										className: "hidden"
									})
								]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "border-t border-slate-100 pt-4",
								children: /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
									type: "button",
									onClick: () => {
										onUpdateFeatureSettings(DEFAULT_FEATURE_SETTINGS);
										setStatusBanner({
											type: "success",
											message: "মডিউল সেটিংস ডিফল্ট অবস্থায় ফিরিয়ে আনা হয়েছে।"
										});
									},
									className: "w-full inline-flex items-center justify-center gap-1.5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-2 text-xs font-semibold text-amber-800 hover:bg-amber-100 transition-colors",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx(RotateCcw, {
										className: "h-3.5 w-3.5",
										"aria-hidden": "true"
									}), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "মডিউল সেটিংস রিসেট করুন" })]
								})
							})
						]
					})]
				})]
			})
		]
	});
}
export { AdminDashboardPage as default };
