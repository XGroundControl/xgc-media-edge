import { jsx, jsxs, Fragment } from 'react/jsx-runtime';
import { createContext, forwardRef, useRef, useImperativeHandle, useId, useState, useCallback, useEffect, useLayoutEffect, useContext, isValidElement, cloneElement, memo, useMemo, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';

function G(...e) {
  return e.filter(Boolean).join(" ");
}
const Y = [], Te = createContext(void 0), ve = /* @__PURE__ */ new WeakSet();
let Re = 0;
function Fe(e) {
  if (e.defaultPrevented || e.isComposing || e.key !== "Escape") return;
  const n = ue();
  n && queueMicrotask(() => {
    e.defaultPrevented || ue()?.id !== n.id || (e.preventDefault(), n.dismissible && n.close());
  });
}
function $e(e) {
  ve.has(e) || (ve.add(e), e.addEventListener("keydown", Fe, true));
}
function ue() {
  return Y.at(-1);
}
function Ce(e) {
  const n = "nativeEvent" in e ? e.nativeEvent.isComposing : e.isComposing;
  if (e.defaultPrevented || n || e.key !== "Escape") return false;
  const t = ue();
  return t ? (e.preventDefault(), t.dismissible && t.close(), true) : false;
}
function he$1({
  close: e,
  dismissible: n = true,
  open: t,
  ownerId: s,
  rootRef: f
}) {
  const g = useRef(void 0);
  g.current || (g.current = `xgc-overlay-${Re += 1}`);
  const d = g.current, b = useRef(e);
  b.current = e;
  const h = useContext(Te), l = s ?? h, E = useCallback(Ce, []);
  return useLayoutEffect(() => {
    if (!t) return;
    $e(document);
    const x = {
      close: () => b.current(),
      dismissible: n,
      id: d,
      ownerId: l,
      rootRef: f
    }, v = Y.findIndex((w) => Me(w, d));
    return v >= 0 ? Y.splice(v, 0, x) : Y.push(x), () => {
      const w = Y.findIndex((c) => c.id === d);
      w >= 0 && Y.splice(w, 1);
    };
  }, [n, d, t, l, f]), { closeTopOverlay: E, overlayId: d };
}
function Me(e, n) {
  let t = e.ownerId;
  const s = /* @__PURE__ */ new Set();
  for (; t && !s.has(t); ) {
    if (t === n) return true;
    s.add(t), t = Y.find((f) => f.id === t)?.ownerId;
  }
  return false;
}
const we = forwardRef(function({
  appearance: n = "default",
  children: t,
  className: s,
  iconOnly: f = false,
  tone: g = "default",
  type: d = "button",
  uiSize: b = "default",
  ...h
}, l) {
  return /* @__PURE__ */ jsx(
    "button",
    {
      ref: l,
      ...h,
      type: d,
      className: G("xgc-button", s),
      "data-appearance": n,
      "data-icon-only": f || void 0,
      "data-size": b,
      "data-tone": g,
      children: typeof t == "string" ? /* @__PURE__ */ jsx("span", { className: "xgc-button-label", children: t }) : t
    }
  );
}); forwardRef(function({
  appearance: n = "default",
  children: t,
  className: s,
  iconOnly: f = false,
  tone: g = "default",
  uiSize: d = "default",
  ...b
}, h) {
  return /* @__PURE__ */ jsx(
    "a",
    {
      ref: h,
      ...b,
      className: G("xgc-button", s),
      "data-appearance": n,
      "data-icon-only": f || void 0,
      "data-size": d,
      "data-tone": g,
      children: typeof t == "string" ? /* @__PURE__ */ jsx("span", { className: "xgc-button-label", children: t }) : t
    }
  );
});
let fe = false, ye = false;
function qe() {
  if (ye || typeof window > "u") return;
  ye = true, window.addEventListener("keydown", (n) => {
    (n.key === "Tab" || n.key.startsWith("Arrow")) && (fe = true);
  }, true);
  const e = () => {
    fe = false;
  };
  window.addEventListener("pointerdown", e, true), window.addEventListener("mousedown", e, true);
}
function _e({
  children: e,
  className: n,
  content: t,
  dataXgcId: s,
  delayMs: f = 200,
  enabled: g = true,
  hideDelayMs: d = 100,
  portalTarget: b
}) {
  qe();
  const h = useId(), l = useRef(null), E = useRef(null), x = useRef(void 0), v = useRef(void 0), [w, c] = useState(false), [O, y] = useState({ position: "fixed", visibility: "hidden" }), m = g && t !== void 0 && t !== null && t !== false && (typeof t != "string" || !!t.trim()), N = useCallback(() => {
    x.current !== void 0 && clearTimeout(x.current), v.current !== void 0 && clearTimeout(v.current), x.current = void 0, v.current = void 0;
  }, []), D = useCallback(() => {
    N(), c(false);
  }, [N]), S = he$1({ close: D, open: w, rootRef: E }), C = useCallback(() => {
    m && (N(), x.current = setTimeout(() => c(true), Math.max(0, f)));
  }, [m, N, f]), B = useCallback(() => {
    N(), v.current = setTimeout(() => c(false), Math.max(0, d));
  }, [N, d]);
  if (useEffect(() => N, [N]), useEffect(() => {
    m || D();
  }, [m, D]), useLayoutEffect(() => {
    if (!w || !m) return;
    const u = () => {
      const M = l.current?.firstElementChild?.getBoundingClientRect(), A = E.current;
      if (!M || !A) return;
      const k = Math.max(A.offsetWidth, A.getBoundingClientRect().width, 160), F = Math.max(A.offsetHeight, A.getBoundingClientRect().height, 24), _ = 8, W = 6, ee = M.top >= F + W + _ ? M.top - F - W : M.bottom + W, U = M.left + Math.max(M.width, 1) / 2 - k / 2;
      y({
        left: Math.min(Math.max(_, U), Math.max(_, window.innerWidth - k - _)),
        position: "fixed",
        top: Math.max(_, ee),
        visibility: "visible"
      });
    };
    u();
    const a = window.requestAnimationFrame(u);
    return window.addEventListener("resize", u), window.addEventListener("scroll", D, true), () => {
      window.cancelAnimationFrame(a), window.removeEventListener("resize", u), window.removeEventListener("scroll", D, true);
    };
  }, [m, D, w]), !m) return /* @__PURE__ */ jsx(Fragment, { children: e });
  const K = (u) => {
    fe && l.current?.contains(u.target) && C();
  }, p = (u) => {
    (!u.relatedTarget || !l.current?.contains(u.relatedTarget)) && B();
  };
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(
      "span",
      {
        className: G("xgc-tooltip-trigger", n),
        "data-xgc-id": s,
        "data-xgc-role": "tooltip-trigger",
        "data-xgc-tooltip-trigger": "true",
        onBlurCapture: p,
        onFocusCapture: K,
        onKeyDown: (u) => {
          w && S.closeTopOverlay(u);
        },
        onMouseEnter: C,
        onMouseLeave: B,
        onPointerEnter: C,
        onPointerLeave: B,
        ref: l,
        children: e
      }
    ),
    w && typeof document < "u" ? createPortal(
      /* @__PURE__ */ jsx(
        "div",
        {
          className: "xgc-tooltip",
          "data-xgc-portaled": "true",
          "data-xgc-role": "tooltip",
          id: h,
          ref: E,
          role: "tooltip",
          style: O,
          children: t
        }
      ),
      b ?? document.body
    ) : null
  ] });
}
forwardRef(function({
  className: n,
  containerProps: t,
  disabled: s,
  icon: f,
  onChange: g,
  onValueChange: d,
  readOnly: b,
  uiSize: h = "default",
  unit: l,
  ...E
}, x) {
  const v = s || b, w = useRef(null), c = E.type === "number";
  useImperativeHandle(x, () => w.current);
  function O(y) {
    const m = w.current;
    if (!(!m || v)) {
      if (m.step === "any") {
        const N = Number.isFinite(m.valueAsNumber) ? m.valueAsNumber : 0, D = m.min === "" ? Number.NEGATIVE_INFINITY : Number(m.min), S = m.max === "" ? Number.POSITIVE_INFINITY : Number(m.max);
        m.valueAsNumber = Math.min(S, Math.max(D, N + y));
      } else y > 0 ? m.stepUp() : m.stepDown();
      m.dispatchEvent(new m.ownerDocument.defaultView.Event("input", { bubbles: true }));
    }
  }
  return /* @__PURE__ */ jsxs(
    "span",
    {
      ...t,
      className: G("xgc-input", n),
      "data-disabled": s || void 0,
      "data-invalid": E["aria-invalid"] === true || E["aria-invalid"] === "true" || void 0,
      "data-readonly": b || void 0,
      "data-size": h,
      "data-unit": l ? true : void 0,
      "data-number": c || void 0,
      children: [
        f ? /* @__PURE__ */ jsx("span", { className: "xgc-input-icon", children: f }) : null,
        /* @__PURE__ */ jsx(
          "input",
          {
            ref: w,
            ...E,
            disabled: s,
            readOnly: b,
            onChange: (y) => {
              g?.(y), v || d?.(y.target.value);
            }
          }
        ),
        l ? /* @__PURE__ */ jsx("span", { className: "xgc-input-unit", "aria-hidden": "true", children: l }) : null,
        c ? /* @__PURE__ */ jsxs("span", { className: "xgc-input-stepper", children: [
          /* @__PURE__ */ jsx(
            "button",
            {
              type: "button",
              className: "xgc-input-stepper-button",
              tabIndex: -1,
              disabled: v,
              "aria-label": "Increase value",
              onMouseDown: (y) => {
                y.preventDefault(), w.current?.focus();
              },
              onClick: () => O(1),
              children: /* @__PURE__ */ jsx("svg", { viewBox: "0 0 8 5", children: /* @__PURE__ */ jsx("path", { d: "M1 4 4 1l3 3" }) })
            }
          ),
          /* @__PURE__ */ jsx(
            "button",
            {
              type: "button",
              className: "xgc-input-stepper-button",
              tabIndex: -1,
              disabled: v,
              "aria-label": "Decrease value",
              onMouseDown: (y) => {
                y.preventDefault(), w.current?.focus();
              },
              onClick: () => O(-1),
              children: /* @__PURE__ */ jsx("svg", { viewBox: "0 0 8 5", children: /* @__PURE__ */ jsx("path", { d: "m1 1 3 3 3-3" }) })
            }
          )
        ] }) : null
      ]
    }
  );
});

function ft({
  children: e,
  className: n,
  contentClassName: t,
  contentPadding: r = "default",
  height: c = "viewport",
  mobileBreakpoint: l = "mobile",
  mobileLayout: i = "fixed",
  overlays: d,
  sidebar: o,
  topbar: s,
  workspaceClassName: u,
  ...g
}) {
  return /* @__PURE__ */ jsxs(
    "div",
    {
      ...g,
      className: G("xgc-app-shell", n),
      "data-height": c,
      "data-mobile-breakpoint": l,
      "data-mobile-layout": i,
      "data-sidebar": o ? "present" : "absent",
      children: [
        o,
        /* @__PURE__ */ jsxs("div", { className: G("xgc-app-workspace", u), children: [
          s,
          /* @__PURE__ */ jsx(
            "main",
            {
              className: G("xgc-app-content", t),
              "data-padding": r,
              children: e
            }
          )
        ] }),
        d ? /* @__PURE__ */ jsx("div", { className: "xgc-app-overlays", children: d }) : null
      ]
    }
  );
}
function Nt({ actions: e, brand: n, className: t, navigation: r, title: c, ...l }) {
  return /* @__PURE__ */ jsxs("header", { ...l, className: G("xgc-topbar", t), children: [
    n || c || r ? /* @__PURE__ */ jsxs("div", { className: "xgc-topbar-leading", children: [
      r ? /* @__PURE__ */ jsx("div", { className: "xgc-topbar-navigation", children: r }) : null,
      n ?? /* @__PURE__ */ jsx("h1", { className: "xgc-topbar-title", children: c })
    ] }) : null,
    e ? /* @__PURE__ */ jsx("div", { className: "xgc-topbar-actions", children: e }) : null
  ] });
}
function he(e) {
  if (e !== "dark" && e !== "light")
    throw new TypeError(`Unsupported XGC skin: ${String(e)}`);
  return e;
}
function je(e) {
  typeof document < "u" && (document.documentElement.dataset.skin = e);
}
function kt({ store: e }) {
  const n = he(e.getSnapshot());
  return je(n), n;
}
function St({ store: e }) {
  const n = useCallback((l) => e.subscribe(l), [e]), t = useCallback(() => he(e.getSnapshot()), [e]), r = useSyncExternalStore(n, t, t), c = useCallback(async (l) => {
    const i = he(typeof l == "function" ? l(t()) : l);
    await e.setSkin(i);
  }, [e, t]);
  return useEffect(() => {
    je(t());
  }, [r, t]), [r, c];
}
forwardRef(function({
  children: n,
  className: t,
  disabled: r,
  onChange: c,
  onValueChange: l,
  uiSize: i = "default",
  ...d
}, o) {
  return /* @__PURE__ */ jsxs(
    "span",
    {
      className: G("xgc-select", t),
      "data-disabled": r || void 0,
      "data-invalid": d["aria-invalid"] === true || d["aria-invalid"] === "true" || void 0,
      "data-size": i,
      children: [
        /* @__PURE__ */ jsx(
          "select",
          {
            ref: o,
            ...d,
            disabled: r,
            onChange: (s) => {
              c?.(s), r || l?.(s.target.value);
            },
            children: n
          }
        ),
        /* @__PURE__ */ jsx("span", { className: "xgc-select-indicator", "aria-hidden": "true", children: "⌄" })
      ]
    }
  );
}); forwardRef(function({
  children: n,
  className: t,
  description: r,
  error: c,
  htmlFor: l,
  label: i,
  required: d = false,
  tooltip: o,
  tooltipEnabled: s = true,
  ...u
}, g) {
  const p = useId(), m = n.props.id ?? l ?? `${p}-control`, b = r, f = b ? `${p}-description` : void 0, y = c ? `${p}-error` : void 0, v = isValidElement(n) ? cloneElement(n, {
    id: m,
    "aria-describedby": Ue(n.props["aria-describedby"], f, y),
    "aria-invalid": c ? true : n.props["aria-invalid"]
  }) : n, N = o ? /* @__PURE__ */ jsx(_e, { content: o, enabled: s, dataXgcId: u["data-xgc-id"], children: /* @__PURE__ */ jsxs("label", { className: "xgc-form-field-label", htmlFor: m, children: [
    i,
    d ? /* @__PURE__ */ jsx("span", { className: "xgc-form-field-required", "aria-hidden": "true", children: "*" }) : null
  ] }) }) : /* @__PURE__ */ jsxs("label", { className: "xgc-form-field-label", htmlFor: m, children: [
    i,
    d ? /* @__PURE__ */ jsx("span", { className: "xgc-form-field-required", "aria-hidden": "true", children: "*" }) : null
  ] });
  return /* @__PURE__ */ jsxs(
    "div",
    {
      ref: g,
      ...u,
      className: G("xgc-form-field", t),
      "data-invalid": !!c || void 0,
      "data-required": d || void 0,
      children: [
        N,
        v,
        b ? /* @__PURE__ */ jsx("span", { className: "xgc-form-field-hint", id: f, children: b }) : null,
        c ? /* @__PURE__ */ jsx("span", { className: "xgc-form-field-error", id: y, role: "alert", children: c }) : null
      ]
    }
  );
}); forwardRef(function({
  children: n,
  className: t,
  description: r,
  error: c,
  label: l,
  required: i = false,
  ...d
}, o) {
  const s = useId(), u = r, g = u ? `${s}-description` : void 0, p = c ? `${s}-error` : void 0;
  return /* @__PURE__ */ jsxs(
    "fieldset",
    {
      ref: o,
      ...d,
      "aria-describedby": Ue(d["aria-describedby"], g, p),
      className: G("xgc-form-field", "xgc-form-group", t),
      "data-invalid": !!c || void 0,
      "data-required": i || void 0,
      children: [
        /* @__PURE__ */ jsxs("legend", { className: "xgc-form-field-label", children: [
          l,
          i ? /* @__PURE__ */ jsx("span", { className: "xgc-form-field-required", "aria-hidden": "true", children: "*" }) : null
        ] }),
        n,
        u ? /* @__PURE__ */ jsx("span", { className: "xgc-form-field-hint", id: g, children: u }) : null,
        c ? /* @__PURE__ */ jsx("span", { className: "xgc-form-field-error", id: p, role: "alert", children: c }) : null
      ]
    }
  );
});
function Ae({
  ariaLabel: e,
  asTabs: n = false,
  className: t,
  dataXgcId: r,
  dataXgcRole: c,
  onValueChange: l,
  optionClassName: i,
  optionDataXgcRole: d,
  options: o,
  size: s = "default",
  value: u,
  variant: g = "contained",
  ...p
}) {
  const m = (b) => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(b.key)) return;
    const f = o.filter((w) => !w.disabled);
    if (!f.length) return;
    const y = Math.max(0, f.findIndex((w) => w.value === u)), v = b.key === "Home" ? 0 : b.key === "End" ? f.length - 1 : (y + (b.key === "ArrowRight" ? 1 : -1) + f.length) % f.length, N = f[v];
    N && (b.preventDefault(), l(N.value), Array.from(b.currentTarget.querySelectorAll("button:not(:disabled)")).find((w) => w.dataset.value === N.value)?.focus());
  };
  return /* @__PURE__ */ jsx(
    "div",
    {
      ...p,
      "aria-label": e,
      className: G("xgc-tabs", "xgc-segmented-control", t),
      "data-size": s,
      "data-variant": g,
      "data-xgc-id": r,
      "data-xgc-role": c,
      onKeyDown: m,
      role: n ? "tablist" : "group",
      children: o.map((b) => {
        const f = b.value === u;
        return /* @__PURE__ */ jsxs(
          "button",
          {
            "aria-pressed": n ? void 0 : f,
            "aria-selected": n ? f : void 0,
            "aria-controls": n ? b.ariaControls : void 0,
            className: G("xgc-tab", i),
            "data-value": b.value,
            "data-xgc-active": f || void 0,
            "data-xgc-id": b.dataXgcId ?? b.value,
            "data-xgc-role": d,
            disabled: b.disabled,
            id: b.id,
            onClick: () => l(b.value),
            role: n ? "tab" : void 0,
            tabIndex: n ? f ? 0 : -1 : void 0,
            type: "button",
            children: [
              b.icon ? /* @__PURE__ */ jsx("span", { className: "xgc-tab-icon", "aria-hidden": "true", children: b.icon }) : null,
              /* @__PURE__ */ jsx("span", { className: "xgc-tab-label", children: b.label })
            ]
          },
          b.value
        );
      })
    }
  );
}
const ma = forwardRef(function({
  className: n,
  disabled: t,
  onChange: r,
  onValueChange: c,
  readOnly: l,
  ...i
}, d) {
  return /* @__PURE__ */ jsx(
    "textarea",
    {
      ref: d,
      ...i,
      className: G("xgc-textarea", n),
      disabled: t,
      readOnly: l,
      onChange: (o) => {
        r?.(o), !t && !l && c?.(o.target.value);
      }
    }
  );
});
function Ue(...e) {
  return e.filter(Boolean).join(" ") || void 0;
}
const Le = createContext(0);
function Pe({
  actions: e,
  bodyLayout: n = "block",
  bodyScroll: t = false,
  children: r,
  chrome: c = "framed",
  className: l,
  description: i,
  fill: d = false,
  headerProps: o,
  padding: s = "default",
  title: u,
  ...g
}) {
  const p = useId(), m = useContext(Le), b = c === "flat" || m >= 2 ? "flat" : "framed";
  return /* @__PURE__ */ jsx(
    "section",
    {
      ...g,
      className: G("xgc-panel", l),
      "aria-labelledby": u ? p : g["aria-labelledby"],
      "data-chrome": b === "flat" ? "flat" : void 0,
      "data-depth": m,
      "data-fill": d || void 0,
      "data-padding": s,
      children: /* @__PURE__ */ jsxs(Le.Provider, { value: m + 1, children: [
        u || e ? /* @__PURE__ */ jsxs("header", { className: "xgc-panel-header", ...o, children: [
          /* @__PURE__ */ jsx("div", { className: "xgc-panel-heading", children: u ? /* @__PURE__ */ jsx("h2", { id: p, children: u }) : null }),
          e ? /* @__PURE__ */ jsx("div", { className: "xgc-panel-actions", children: e }) : null
        ] }) : null,
        /* @__PURE__ */ jsxs(
          "div",
          {
            className: "xgc-panel-body",
            "data-layout": n,
            "data-scroll": t || void 0,
            children: [
              i ? /* @__PURE__ */ jsx("p", { className: "xgc-panel-description", children: i }) : null,
              r
            ]
          }
        )
      ] })
    }
  );
}
const ba = {
  accepted: "neutral",
  active: "neutral",
  approved: "neutral",
  available: "neutral",
  blocked: "warning",
  canceled: "neutral",
  cancelled: "neutral",
  checking: "info",
  cleared: "neutral",
  clearing: "info",
  complete: "neutral",
  completed: "neutral",
  compensated: "neutral",
  compensating: "info",
  configured: "neutral",
  connected: "neutral",
  created: "neutral",
  dead: "danger",
  dead_letter: "danger",
  degraded: "warning",
  disconnected: "danger",
  disabled: "warning",
  enabled: "neutral",
  error: "danger",
  exited: "danger",
  failed: "danger",
  failing: "danger",
  failure: "danger",
  healthy: "neutral",
  idle: "neutral",
  info: "info",
  interrupted: "danger",
  live: "neutral",
  loading: "info",
  lost: "danger",
  mounted: "neutral",
  missing: "danger",
  offline: "danger",
  online: "neutral",
  passing: "neutral",
  paused: "warning",
  pending: "info",
  queued: "info",
  ready: "neutral",
  rejected: "danger",
  restarting: "info",
  running: "info",
  saving: "info",
  starting: "info",
  stale: "warning",
  stopped: "neutral",
  stopping: "info",
  succeeded: "neutral",
  success: "neutral",
  testing: "info",
  unavailable: "warning",
  unhealthy: "danger",
  unconfigured: "warning",
  unmounted: "warning",
  unknown: "neutral",
  waiting: "info",
  warning: "warning"
};
function va({ children: e, className: n, status: t, tone: r, ...c }) {
  const l = t.trim().toLowerCase();
  return /* @__PURE__ */ jsx(
    "span",
    {
      ...c,
      className: G("xgc-status-text", n),
      "data-status": l,
      "data-tone": r ?? ba[l] ?? "neutral",
      children: e ?? t
    }
  );
}
forwardRef(function({
  busy: n = false,
  children: t,
  className: r,
  density: c = "default",
  label: l,
  ...i
}, d) {
  return /* @__PURE__ */ jsx(
    "div",
    {
      ref: d,
      ...i,
      "aria-busy": n || void 0,
      "aria-label": l,
      "aria-live": "polite",
      "aria-relevant": "additions text",
      className: G("xgc-conversation-region", r),
      "data-density": c,
      role: "log",
      children: t
    }
  );
});
forwardRef(function({
  actions: n,
  busy: t = false,
  className: r,
  density: c = "default",
  disabled: l = false,
  error: i,
  label: d,
  onSubmitMessage: o,
  onValueChange: s,
  placeholder: u,
  submitButtonProps: g,
  submitDisabled: p = false,
  submitIcon: m,
  submitLabel: b,
  supportingText: f,
  textareaProps: y,
  value: v,
  ...N
}, w) {
  const I = useId(), R = useId(), E = v.trim(), k = l || t, L = k || p || !E, S = [y?.["aria-describedby"], f ? I : void 0].filter(Boolean).join(" ") || void 0, A = y?.["aria-label"] === void 0 && y?.["aria-labelledby"] === void 0 ? d : y?.["aria-label"];
  function M(P) {
    P?.preventDefault(), !L && o(E);
  }
  function $(P) {
    y?.onKeyDown?.(P), !(P.defaultPrevented || P.key !== "Enter" || P.shiftKey || P.nativeEvent.isComposing) && (P.preventDefault(), L || o(E));
  }
  return /* @__PURE__ */ jsxs(
    "form",
    {
      ref: w,
      ...N,
      "aria-busy": t || void 0,
      "aria-label": d,
      className: G("xgc-conversation-composer", r),
      "data-density": c,
      onSubmit: M,
      children: [
        /* @__PURE__ */ jsx(
          ma,
          {
            ...y,
            "aria-describedby": S,
            "aria-errormessage": i ? R : y?.["aria-errormessage"],
            "aria-invalid": i ? true : y?.["aria-invalid"],
            "aria-label": A,
            className: G("xgc-conversation-composer-input", y?.className),
            disabled: k,
            onKeyDown: $,
            onValueChange: s,
            placeholder: u,
            rows: y?.rows ?? (c === "compact" ? 1 : 2),
            value: v
          }
        ),
        /* @__PURE__ */ jsxs("div", { className: "xgc-conversation-composer-toolbar", children: [
          n ? /* @__PURE__ */ jsx("div", { className: "xgc-conversation-composer-actions", children: n }) : /* @__PURE__ */ jsx("span", {}),
          /* @__PURE__ */ jsx(
            we,
            {
              ...g,
              "aria-label": m ? b : g?.["aria-label"],
              className: G("xgc-conversation-composer-submit", g?.className),
              disabled: L,
              iconOnly: !!m,
              tone: "primary",
              type: "submit",
              uiSize: "compact",
              children: m ?? b
            }
          )
        ] }),
        f ? /* @__PURE__ */ jsx("div", { className: "xgc-conversation-composer-supporting", id: I, children: f }) : null,
        i ? /* @__PURE__ */ jsx("div", { className: "xgc-conversation-composer-error", id: R, role: "alert", children: i }) : null
      ]
    }
  );
});
const Ra = /(#[^\n]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\$\{[^}\n]+\}|\$[A-Za-z_][A-Za-z0-9_]*|--?[A-Za-z0-9][\w-]*|\b(?:apt-get|apt|bun|cd|curl|docker|echo|export|git|install|npm|pnpm|purge|remove|rm|sudo|systemctl|update|upgrade)\b|\b\d+(?:\.\d+)?\b)/g, Aa = /("(?:\\.|[^"\\])*"(?=\s*:)|"(?:\\.|[^"\\])*"|\b(?:false|null|true)\b|-?\b\d+(?:\.\d+)?(?:e[+-]?\d+)?\b)/gi;
function La(e, n) {
  return n === "json" ? e.startsWith('"') ? "string" : /^(?:false|null|true)$/i.test(e) ? "keyword" : "number" : e.startsWith("#") ? "comment" : e.startsWith('"') || e.startsWith("'") ? "string" : e.startsWith("$") ? "variable" : /^-?\d/.test(e) ? "number" : "keyword";
}
function Pa(e, n) {
  const t = n === "json" ? Aa : Ra;
  t.lastIndex = 0;
  const r = [];
  let c = 0;
  for (const l of e.matchAll(t)) {
    const i = l.index ?? c;
    i > c && r.push(e.slice(c, i)), r.push(
      /* @__PURE__ */ jsx("span", { className: `xgc-syntax-${La(l[0], n)}`, children: l[0] }, `${i}-${l[0]}`)
    ), c = i + l[0].length;
  }
  return c < e.length && r.push(e.slice(c)), r;
}
memo(function({
  className: n,
  content: t,
  copyLabel: r = "Copy",
  copySuccessLabel: c = "Copied",
  copyable: l = true,
  label: i,
  language: d = "text",
  terminal: o = false,
  viewport: s = "default",
  ...u
}) {
  const [g, p] = useState(false), m = useMemo(
    () => d === "text" ? t : Pa(t, d),
    [t, d]
  ), b = async () => {
    !t || !navigator.clipboard || (await navigator.clipboard.writeText(t), p(true), window.setTimeout(() => p(false), 1200));
  };
  return /* @__PURE__ */ jsxs(
    "section",
    {
      ...u,
      className: G("xgc-code-block", n),
      "data-terminal": o || void 0,
      "data-viewport": s,
      children: [
        i || l ? /* @__PURE__ */ jsxs("header", { className: "xgc-code-block-header", children: [
          i ? /* @__PURE__ */ jsx("strong", { children: i }) : /* @__PURE__ */ jsx("span", {}),
          l ? /* @__PURE__ */ jsx(we, { appearance: "ghost", uiSize: "compact", disabled: !t, onClick: () => {
            b();
          }, children: g ? c : r }) : null
        ] }) : null,
        /* @__PURE__ */ jsx("pre", { children: /* @__PURE__ */ jsx("code", { "data-language": d, children: m }) })
      ]
    }
  );
});
function pn({
  className: e,
  mark: n,
  organization: t = "XGC2",
  product: r,
  ...c
}) {
  return /* @__PURE__ */ jsxs("div", { ...c, className: G("xgc-product-brand", e), children: [
    n ? /* @__PURE__ */ jsx("span", { className: "xgc-product-brand-mark", "aria-hidden": "true", children: n }) : null,
    /* @__PURE__ */ jsx("strong", { className: "xgc-product-brand-organization", children: t }),
    /* @__PURE__ */ jsx("span", { className: "xgc-product-brand-name", children: r })
  ] });
}

export { ft as AppShell, we as Button, Pe as Panel, pn as ProductBrand, Ae as SegmentedControl, va as StatusText, Nt as Topbar, kt as initializeSkin, St as useSkin };
