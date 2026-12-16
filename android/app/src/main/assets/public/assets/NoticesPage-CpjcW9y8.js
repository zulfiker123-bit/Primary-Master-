import { r as __toESM } from "./rolldown-runtime-SbdDWaPq.js";
import { r as require_react, t as require_jsx_runtime } from "./vendor-react-CVQ4gMeL.js";
import { D as Plus, E as Printer, St as Bell, W as FileText, d as Trash2, ht as Calendar, k as Pencil, m as Star, t as X, w as RotateCcw } from "./vendor-ui-CEYkt3AX.js";
import { a as INITIAL_NOTICES, d as OfficialWatermark, h as getFormattedBanglaDate, u as OfficialA4Letterhead, v as toBanglaDigit } from "./index-N3Wr2xxv.js";
import { a as usePrintPreferences, n as smartExportWord, t as PageShell } from "./PageShell-IXrDXyRz.js";
import { n as exportElementToA4Pdf, t as triggerSmartPrint } from "./printHelper-CJLfO7hw.js";
// src/pages/NoticesPage.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var CATEGORIES = [
	"অফিসিয়াল নোটিশ",
	"প্রশিক্ষণ বিজ্ঞপ্তি",
	"অ্যাপ আপডেট"
];
function emptyNoticeForm() {
	return {
		title: "",
		category: "অফিসিয়াল নোটিশ",
		date: getFormattedBanglaDate(),
		summary: "",
		body: "",
		isImportant: false,
		showInTicker: true
	};
}
function NoticesPage({ profile, notices, onUpdateNotices, onNavigate, onMarkAllRead, printReady, onTogglePrintReady }) {
	const [filterCat, setFilterCat] = (0, import_react.useState)("সকল");
	const [selectedNoticeId, setSelectedNoticeId] = (0, import_react.useState)(notices[0]?.id || "");
	const [modalOpen, setModalOpen] = (0, import_react.useState)(false);
	const [editingId, setEditingId] = (0, import_react.useState)(null);
	const [form, setForm] = (0, import_react.useState)(emptyNoticeForm);
	const [confirmDeleteId, setConfirmDeleteId] = (0, import_react.useState)(null);
	const [exportingPdf, setExportingPdf] = (0, import_react.useState)(false);
	const [exportingWord, setExportingWord] = (0, import_react.useState)(false);
	const a4Ref = (0, import_react.useRef)(null);
	const [printPrefs] = usePrintPreferences();
	(0, import_react.useEffect)(() => {
		onMarkAllRead();
	}, [onMarkAllRead, notices.length]);
	const activeNotices = notices.filter((n) => n && n.isActive !== false);
	const filtered = activeNotices.filter((n) => filterCat === "সকল" || n.category === filterCat);
	const selectedNotice = activeNotices.find((n) => n.id === selectedNoticeId) || filtered[0] || activeNotices[0] || null;
	const schoolName = profile?.school || "সরকারি প্রাথমিক বিদ্যালয়";
	const addressParts = [
		profile?.villagePost,
		profile?.upazila,
		profile?.district
	].filter(Boolean);
	const addressLine = [addressParts.join(", "), profile?.emisCode ? `EMIS: ${profile.emisCode}` : ""].filter(Boolean).join(" · ");
	const openCreateModal = () => {
		setEditingId(null);
		setForm(emptyNoticeForm());
		setModalOpen(true);
	};
	const openEditModal = (notice) => {
		setEditingId(notice.id);
		setForm({
			title: notice.title,
			category: notice.category,
			date: notice.date,
			summary: notice.summary,
			body: notice.body,
			isImportant: Boolean(notice.isImportant),
			showInTicker: notice.showInTicker !== false
		});
		setModalOpen(true);
	};
	const handleSaveNotice = (e) => {
		e.preventDefault();
		const cleanTitle = form.title.trim();
		const cleanBody = form.body.trim();
		if (!cleanTitle || !cleanBody) return;
		const summaryText = form.summary.trim() || (cleanBody.length > 110 ? `${cleanBody.slice(0, 110)}...` : cleanBody);
		if (editingId) {
			onUpdateNotices(notices.map((item) => item.id === editingId ? {
				...item,
				title: cleanTitle,
				category: form.category,
				date: form.date.trim() || getFormattedBanglaDate(),
				summary: summaryText,
				body: cleanBody,
				isImportant: form.isImportant,
				showInTicker: form.showInTicker,
				isActive: true
			} : item));
			setSelectedNoticeId(editingId);
		} else {
			const newId = `notice-${Date.now().toString(36)}`;
			onUpdateNotices([{
				id: newId,
				title: cleanTitle,
				category: form.category,
				date: form.date.trim() || getFormattedBanglaDate(),
				summary: summaryText,
				body: cleanBody,
				isImportant: form.isImportant,
				isActive: true,
				showInTicker: form.showInTicker
			}, ...notices]);
			setSelectedNoticeId(newId);
		}
		setModalOpen(false);
		setEditingId(null);
	};
	const handleToggleImportant = (id) => {
		onUpdateNotices(notices.map((n) => n.id === id ? {
			...n,
			isImportant: !n.isImportant
		} : n));
	};
	const handleDeleteNotice = (id) => {
		const next = notices.filter((n) => n.id !== id);
		onUpdateNotices(next);
		setConfirmDeleteId(null);
		if (selectedNoticeId === id) setSelectedNoticeId(next[0]?.id || "");
	};
	const handleRestoreDefaults = () => {
		const existingIds = new Set(notices.map((n) => n.id));
		const missingDefaults = INITIAL_NOTICES.filter((n) => !existingIds.has(n.id));
		if (missingDefaults.length > 0) onUpdateNotices([...notices, ...missingDefaults]);
		else if (notices.length === 0) onUpdateNotices(INITIAL_NOTICES);
	};
	const handlePrintSelected = (notice) => {
		if (notice) setSelectedNoticeId(notice.id);
		window.setTimeout(() => {
			triggerSmartPrint({
				element: a4Ref.current,
				filename: `notice-${notice?.id || selectedNotice?.id || "school"}`,
				orientation: "portrait"
			});
		}, 60);
	};
	const handleExportPdf = async () => {
		if (!a4Ref.current || !selectedNotice) return;
		setExportingPdf(true);
		try {
			await exportElementToA4Pdf(a4Ref.current, `school-notice-${selectedNotice.id}`, { orientation: "portrait" });
		} finally {
			setExportingPdf(false);
		}
	};
	const handleExportWord = async () => {
		if (!a4Ref.current || !selectedNotice) return;
		setExportingWord(true);
		try {
			await smartExportWord({
				element: a4Ref.current,
				filename: `school-notice-${selectedNotice.id}`,
				orientation: "portrait"
			});
		} finally {
			setExportingWord(false);
		}
	};
	const customNoticeBody = selectedNotice?.body ? selectedNotice.body.split("\n").filter((p) => p.trim().length > 0) : [];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PageShell, {
		title: "অফিসিয়াল নোটিশ বোর্ড",
		subtitle: "বিদ্যালয়ের বিজ্ঞপ্তি তৈরি, সংরক্ষণ ও A4 অফিসিয়াল প্যাডে প্রিন্ট করুন",
		onNavigate,
		printReady,
		onTogglePrintReady: selectedNotice ? onTogglePrintReady : void 0,
		onPrint: selectedNotice ? () => handlePrintSelected(selectedNotice) : void 0,
		onExportPdf: selectedNotice ? () => void handleExportPdf() : void 0,
		exportingPdf,
		onExportWord: selectedNotice ? () => void handleExportWord() : void 0,
		exportingWord,
		actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			onClick: openCreateModal,
			className: "inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#102A23] px-4 text-xs sm:text-sm font-semibold text-white hover:bg-emerald-900 transition-colors whitespace-nowrap shrink-0",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {
				className: "h-4 w-4",
				"aria-hidden": "true"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "নতুন নোটিশ লিখুন" })]
		}),
		children: [
			!printReady && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "no-print space-y-4 mb-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-wrap gap-2",
						children: ["সকল", ...CATEGORIES].map((cat) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setFilterCat(cat),
							className: `rounded-xl px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${filterCat === cat ? "bg-[#102A23] text-white" : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-50"}`,
							children: cat
						}, cat))
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 text-xs text-slate-500",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							"মোট ",
							toBanglaDigit(filtered.length),
							"টি নোটিশ"
						] }), activeNotices.length < INITIAL_NOTICES.length && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: handleRestoreDefaults,
							className: "inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, {
								className: "h-3.5 w-3.5",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "ডিফল্ট নোটিশ ফেরান" })]
						})]
					})]
				}), filtered.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl bg-white border border-slate-200 p-8 text-center space-y-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-slate-500",
						children: "এই বিভাগে বর্তমানে কোনো প্রকাশিত নোটিশ নেই।"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: openCreateModal,
						className: "inline-flex items-center gap-1.5 rounded-xl bg-[#102A23] px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-900",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {
							className: "h-4 w-4",
							"aria-hidden": "true"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "নতুন নোটিশ যোগ করুন" })]
					})]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-3.5",
					children: filtered.map((notice) => {
						const isSelected = selectedNotice?.id === notice.id;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: `rounded-2xl bg-white border p-5 sm:p-6 shadow-xs transition-colors space-y-3 ${isSelected ? "border-emerald-700 ring-1 ring-emerald-700/20" : "border-slate-200 hover:border-slate-300"}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2 flex-wrap",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, {
												className: "h-4 w-4 text-emerald-700 shrink-0",
												"aria-hidden": "true"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-semibold text-emerald-800",
												children: notice.category
											}),
											notice.isImportant && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												"aria-hidden": "true",
												children: "·"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-semibold text-rose-600",
												children: "গুরুত্বপূর্ণ"
											})] })
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "inline-flex items-center gap-1 tabular-nums",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, {
											className: "h-3.5 w-3.5",
											"aria-hidden": "true"
										}), notice.date]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-base sm:text-lg font-bold text-slate-900",
									children: notice.title
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-slate-600 leading-relaxed mt-1 whitespace-pre-line",
									children: notice.body
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => {
												setSelectedNoticeId(notice.id);
												onTogglePrintReady();
											},
											className: "inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50/70 px-3 py-1.5 text-xs font-semibold text-emerald-900 hover:bg-emerald-100 transition-colors",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, {
												className: "h-3.5 w-3.5",
												"aria-hidden": "true"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "A4 প্রিন্ট প্রিভিউ" })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => handlePrintSelected(notice),
											className: "inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, {
												className: "h-3.5 w-3.5",
												"aria-hidden": "true"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "সরাসরি প্রিন্ট" })]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1.5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => handleToggleImportant(notice.id),
												title: "গুরুত্বপূর্ণ চিহ্নিত করুন",
												className: `inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors ${notice.isImportant ? "border-amber-300 bg-amber-50 text-amber-800" : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"}`,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, {
													className: `h-3.5 w-3.5 ${notice.isImportant ? "fill-amber-500 text-amber-500" : ""}`,
													"aria-hidden": "true"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "জরুরি" })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => openEditModal(notice),
												className: "inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, {
													className: "h-3.5 w-3.5",
													"aria-hidden": "true"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "সম্পাদনা" })]
											}),
											confirmDeleteId === notice.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "inline-flex items-center gap-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => handleDeleteNotice(notice.id),
													className: "rounded-lg bg-rose-600 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-rose-700",
													children: "নিশ্চিত মুছুন"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => setConfirmDeleteId(null),
													className: "rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-xs text-slate-600",
													children: "না"
												})]
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => setConfirmDeleteId(notice.id),
												"aria-label": "নোটিশ মুছুন",
												className: "inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-white px-2.5 py-1.5 text-xs font-medium text-rose-600 hover:bg-rose-50",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, {
													className: "h-3.5 w-3.5",
													"aria-hidden": "true"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "মুছুন" })]
											})
										]
									})]
								})
							]
						}, notice.id);
					})
				})]
			}),
			selectedNotice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: printReady ? "mx-auto max-w-[210mm]" : "hidden print:block",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					ref: a4Ref,
					style: {
						padding: `${printPrefs.marginMm}mm`,
						fontSize: printPrefs.fontSizeMode === "custom" ? `${printPrefs.fontSizePx}px` : void 0
					},
					className: "a4-paper-sheet relative bg-white text-slate-900 border border-slate-300 shadow-sm print:shadow-none print:border-0 min-h-[270mm] flex flex-col justify-between",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OfficialWatermark, { opacityClass: "opacity-[0.04]" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative z-10 p-6 sm:p-10 space-y-6",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OfficialA4Letterhead, {
									schoolName,
									addressLine,
									documentTitle: "অফিসিয়াল নোটিশ / বিজ্ঞপ্তি",
									subtitle: selectedNotice.category
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-slate-700 border-b border-slate-200 pb-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
										"স্মারক নং: প্রাঃবিঃ/",
										(/* @__PURE__ */ new Date()).getFullYear(),
										"/নোটিশ/",
										toBanglaDigit(activeNotices.findIndex((n) => n.id === selectedNotice.id) + 1)
									] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-semibold",
										children: ["তারিখ: ", selectedNotice.date]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-4 py-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
										className: "text-lg sm:text-xl font-bold text-slate-950 text-center underline underline-offset-4",
										children: ["বিষয়: ", selectedNotice.title]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "space-y-3 text-sm sm:text-base leading-relaxed text-slate-800 text-justify pt-2",
										children: customNoticeBody.map((para, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: para }, idx))
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative z-10 px-6 sm:px-10 pb-8 pt-12 flex items-end justify-between gap-6",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-xs text-slate-600 space-y-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-semibold text-slate-800",
										children: "অবগতি ও প্রয়োজনীয় ব্যবস্থা গ্রহণের জন্য:"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "১. সকল সহকারী শিক্ষকবৃন্দ" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "২. বিদ্যালয় নোটিশ বোর্ড ও অভিভাবক অবহিতকরণ" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "৩. অফিস নথি সংরক্ষণ" })
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-center min-w-[180px] space-y-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-10" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "border-t border-slate-800 pt-1.5 text-xs sm:text-sm font-bold text-slate-900",
										children: "প্রধান শিক্ষক"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-slate-700",
										children: schoolName
									}),
									addressParts.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-slate-600",
										children: addressParts.join(", ")
									})
								]
							})]
						})
					]
				})
			}),
			modalOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "no-print fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4",
				role: "dialog",
				"aria-modal": "true",
				"aria-labelledby": "notice-modal-title",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-lg rounded-2xl bg-white p-5 sm:p-6 shadow-xl border border-slate-200 max-h-[90vh] overflow-y-auto space-y-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between border-b border-slate-100 pb-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							id: "notice-modal-title",
							className: "text-base sm:text-lg font-bold text-slate-900",
							children: editingId ? "নোটিশ সম্পাদনা করুন" : "নতুন অফিসিয়াল নোটিশ যোগ করুন"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setModalOpen(false),
							"aria-label": "বন্ধ করুন",
							className: "flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-5 w-5" })
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: handleSaveNotice,
						className: "space-y-3.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block text-xs font-semibold text-slate-700 mb-1",
								children: ["নোটিশের শিরোনাম ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-rose-600",
									children: "*"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								required: true,
								value: form.title,
								onChange: (e) => setForm((f) => ({
									...f,
									title: e.target.value
								})),
								placeholder: "যেমন: ২০২৬ বার্ষিক পরীক্ষার সময়সূচি সংক্রান্ত বিজ্ঞপ্তি",
								className: "w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-emerald-700 focus:outline-none"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-xs font-semibold text-slate-700 mb-1",
									children: "বিভাগ"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									value: form.category,
									onChange: (e) => setForm((f) => ({
										...f,
										category: e.target.value
									})),
									className: "w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm focus:border-emerald-700 focus:outline-none",
									children: CATEGORIES.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: c,
										children: c
									}, c))
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-xs font-semibold text-slate-700 mb-1",
									children: "তারিখ"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: form.date,
									onChange: (e) => setForm((f) => ({
										...f,
										date: e.target.value
									})),
									className: "w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-emerald-700 focus:outline-none"
								})] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs font-semibold text-slate-700 mb-1",
								children: "সংক্ষিপ্ত সারসংক্ষেপ (ঐচ্ছিক)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: form.summary,
								onChange: (e) => setForm((f) => ({
									...f,
									summary: e.target.value
								})),
								placeholder: "হোমপেজ ও প্রিভিউ কার্ডে দেখানোর এক লাইনের সারসংক্ষেপ",
								className: "w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-emerald-700 focus:outline-none"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block text-xs font-semibold text-slate-700 mb-1",
								children: ["বিস্তারিত নোটিশ ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-rose-600",
									children: "*"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								required: true,
								rows: 5,
								value: form.body,
								onChange: (e) => setForm((f) => ({
									...f,
									body: e.target.value
								})),
								placeholder: "এতদ্বারা বিদ্যালয়ের সকল শিক্ষক, শিক্ষার্থী ও অভিভাবকবৃন্দের অবগতির জন্য জানানো যাচ্ছে যে...",
								className: "w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm leading-relaxed focus:border-emerald-700 focus:outline-none"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-wrap items-center gap-4 pt-1",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "inline-flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "checkbox",
										checked: form.isImportant,
										onChange: (e) => setForm((f) => ({
											...f,
											isImportant: e.target.checked
										})),
										className: "h-4 w-4 rounded border-slate-300 text-emerald-700 focus:ring-emerald-700"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "গুরুত্বপূর্ণ (জরুরি) নোটিশ হিসেবে চিহ্নিত করুন" })]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-end gap-2 pt-3 border-t border-slate-100",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setModalOpen(false),
									className: "rounded-xl border border-slate-200 px-4 py-2 text-sm text-slate-600 hover:bg-slate-50",
									children: "বাতিল"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "submit",
									className: "rounded-xl bg-[#102A23] px-5 py-2 text-sm font-semibold text-white hover:bg-emerald-900",
									children: editingId ? "আপডেট সংরক্ষণ" : "নোটিশ সংরক্ষণ করুন"
								})]
							})
						]
					})]
				})
			})
		]
	});
}
export { NoticesPage as default };
