var js = { exports: {} }, $l = {}, Ns = { exports: {} }, re = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Zu;
function Zd() {
  if (Zu) return re;
  Zu = 1;
  var c = Symbol.for("react.element"), u = Symbol.for("react.portal"), d = Symbol.for("react.fragment"), j = Symbol.for("react.strict_mode"), g = Symbol.for("react.profiler"), N = Symbol.for("react.provider"), P = Symbol.for("react.context"), L = Symbol.for("react.forward_ref"), b = Symbol.for("react.suspense"), I = Symbol.for("react.memo"), B = Symbol.for("react.lazy"), O = Symbol.iterator;
  function K(h) {
    return h === null || typeof h != "object" ? null : (h = O && h[O] || h["@@iterator"], typeof h == "function" ? h : null);
  }
  var ke = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, ve = Object.assign, J = {};
  function Z(h, k, q) {
    this.props = h, this.context = k, this.refs = J, this.updater = q || ke;
  }
  Z.prototype.isReactComponent = {}, Z.prototype.setState = function(h, k) {
    if (typeof h != "object" && typeof h != "function" && h != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, h, k, "setState");
  }, Z.prototype.forceUpdate = function(h) {
    this.updater.enqueueForceUpdate(this, h, "forceUpdate");
  };
  function ue() {
  }
  ue.prototype = Z.prototype;
  function ot(h, k, q) {
    this.props = h, this.context = k, this.refs = J, this.updater = q || ke;
  }
  var qe = ot.prototype = new ue();
  qe.constructor = ot, ve(qe, Z.prototype), qe.isPureReactComponent = !0;
  var Me = Array.isArray, Je = Object.prototype.hasOwnProperty, Re = { current: null }, Fe = { key: !0, ref: !0, __self: !0, __source: !0 };
  function we(h, k, q) {
    var Y, le = {}, se = null, ce = null;
    if (k != null) for (Y in k.ref !== void 0 && (ce = k.ref), k.key !== void 0 && (se = "" + k.key), k) Je.call(k, Y) && !Fe.hasOwnProperty(Y) && (le[Y] = k[Y]);
    var ge = arguments.length - 2;
    if (ge === 1) le.children = q;
    else if (1 < ge) {
      for (var de = Array(ge), st = 0; st < ge; st++) de[st] = arguments[st + 2];
      le.children = de;
    }
    if (h && h.defaultProps) for (Y in ge = h.defaultProps, ge) le[Y] === void 0 && (le[Y] = ge[Y]);
    return { $$typeof: c, type: h, key: se, ref: ce, props: le, _owner: Re.current };
  }
  function It(h, k) {
    return { $$typeof: c, type: h.type, key: k, ref: h.ref, props: h.props, _owner: h._owner };
  }
  function ct(h) {
    return typeof h == "object" && h !== null && h.$$typeof === c;
  }
  function xt(h) {
    var k = { "=": "=0", ":": "=2" };
    return "$" + h.replace(/[=:]/g, function(q) {
      return k[q];
    });
  }
  var wt = /\/+/g;
  function ee(h, k) {
    return typeof h == "object" && h !== null && h.key != null ? xt("" + h.key) : k.toString(36);
  }
  function Ve(h, k, q, Y, le) {
    var se = typeof h;
    (se === "undefined" || se === "boolean") && (h = null);
    var ce = !1;
    if (h === null) ce = !0;
    else switch (se) {
      case "string":
      case "number":
        ce = !0;
        break;
      case "object":
        switch (h.$$typeof) {
          case c:
          case u:
            ce = !0;
        }
    }
    if (ce) return ce = h, le = le(ce), h = Y === "" ? "." + ee(ce, 0) : Y, Me(le) ? (q = "", h != null && (q = h.replace(wt, "$&/") + "/"), Ve(le, k, q, "", function(st) {
      return st;
    })) : le != null && (ct(le) && (le = It(le, q + (!le.key || ce && ce.key === le.key ? "" : ("" + le.key).replace(wt, "$&/") + "/") + h)), k.push(le)), 1;
    if (ce = 0, Y = Y === "" ? "." : Y + ":", Me(h)) for (var ge = 0; ge < h.length; ge++) {
      se = h[ge];
      var de = Y + ee(se, ge);
      ce += Ve(se, k, q, de, le);
    }
    else if (de = K(h), typeof de == "function") for (h = de.call(h), ge = 0; !(se = h.next()).done; ) se = se.value, de = Y + ee(se, ge++), ce += Ve(se, k, q, de, le);
    else if (se === "object") throw k = String(h), Error("Objects are not valid as a React child (found: " + (k === "[object Object]" ? "object with keys {" + Object.keys(h).join(", ") + "}" : k) + "). If you meant to render a collection of children, use an array instead.");
    return ce;
  }
  function _t(h, k, q) {
    if (h == null) return h;
    var Y = [], le = 0;
    return Ve(h, Y, "", "", function(se) {
      return k.call(q, se, le++);
    }), Y;
  }
  function Ge(h) {
    if (h._status === -1) {
      var k = h._result;
      k = k(), k.then(function(q) {
        (h._status === 0 || h._status === -1) && (h._status = 1, h._result = q);
      }, function(q) {
        (h._status === 0 || h._status === -1) && (h._status = 2, h._result = q);
      }), h._status === -1 && (h._status = 0, h._result = k);
    }
    if (h._status === 1) return h._result.default;
    throw h._result;
  }
  var me = { current: null }, z = { transition: null }, V = { ReactCurrentDispatcher: me, ReactCurrentBatchConfig: z, ReactCurrentOwner: Re };
  function $() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return re.Children = { map: _t, forEach: function(h, k, q) {
    _t(h, function() {
      k.apply(this, arguments);
    }, q);
  }, count: function(h) {
    var k = 0;
    return _t(h, function() {
      k++;
    }), k;
  }, toArray: function(h) {
    return _t(h, function(k) {
      return k;
    }) || [];
  }, only: function(h) {
    if (!ct(h)) throw Error("React.Children.only expected to receive a single React element child.");
    return h;
  } }, re.Component = Z, re.Fragment = d, re.Profiler = g, re.PureComponent = ot, re.StrictMode = j, re.Suspense = b, re.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = V, re.act = $, re.cloneElement = function(h, k, q) {
    if (h == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + h + ".");
    var Y = ve({}, h.props), le = h.key, se = h.ref, ce = h._owner;
    if (k != null) {
      if (k.ref !== void 0 && (se = k.ref, ce = Re.current), k.key !== void 0 && (le = "" + k.key), h.type && h.type.defaultProps) var ge = h.type.defaultProps;
      for (de in k) Je.call(k, de) && !Fe.hasOwnProperty(de) && (Y[de] = k[de] === void 0 && ge !== void 0 ? ge[de] : k[de]);
    }
    var de = arguments.length - 2;
    if (de === 1) Y.children = q;
    else if (1 < de) {
      ge = Array(de);
      for (var st = 0; st < de; st++) ge[st] = arguments[st + 2];
      Y.children = ge;
    }
    return { $$typeof: c, type: h.type, key: le, ref: se, props: Y, _owner: ce };
  }, re.createContext = function(h) {
    return h = { $$typeof: P, _currentValue: h, _currentValue2: h, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, h.Provider = { $$typeof: N, _context: h }, h.Consumer = h;
  }, re.createElement = we, re.createFactory = function(h) {
    var k = we.bind(null, h);
    return k.type = h, k;
  }, re.createRef = function() {
    return { current: null };
  }, re.forwardRef = function(h) {
    return { $$typeof: L, render: h };
  }, re.isValidElement = ct, re.lazy = function(h) {
    return { $$typeof: B, _payload: { _status: -1, _result: h }, _init: Ge };
  }, re.memo = function(h, k) {
    return { $$typeof: I, type: h, compare: k === void 0 ? null : k };
  }, re.startTransition = function(h) {
    var k = z.transition;
    z.transition = {};
    try {
      h();
    } finally {
      z.transition = k;
    }
  }, re.unstable_act = $, re.useCallback = function(h, k) {
    return me.current.useCallback(h, k);
  }, re.useContext = function(h) {
    return me.current.useContext(h);
  }, re.useDebugValue = function() {
  }, re.useDeferredValue = function(h) {
    return me.current.useDeferredValue(h);
  }, re.useEffect = function(h, k) {
    return me.current.useEffect(h, k);
  }, re.useId = function() {
    return me.current.useId();
  }, re.useImperativeHandle = function(h, k, q) {
    return me.current.useImperativeHandle(h, k, q);
  }, re.useInsertionEffect = function(h, k) {
    return me.current.useInsertionEffect(h, k);
  }, re.useLayoutEffect = function(h, k) {
    return me.current.useLayoutEffect(h, k);
  }, re.useMemo = function(h, k) {
    return me.current.useMemo(h, k);
  }, re.useReducer = function(h, k, q) {
    return me.current.useReducer(h, k, q);
  }, re.useRef = function(h) {
    return me.current.useRef(h);
  }, re.useState = function(h) {
    return me.current.useState(h);
  }, re.useSyncExternalStore = function(h, k, q) {
    return me.current.useSyncExternalStore(h, k, q);
  }, re.useTransition = function() {
    return me.current.useTransition();
  }, re.version = "18.3.1", re;
}
var ec;
function Os() {
  return ec || (ec = 1, Ns.exports = Zd()), Ns.exports;
}
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var tc;
function ef() {
  if (tc) return $l;
  tc = 1;
  var c = Os(), u = Symbol.for("react.element"), d = Symbol.for("react.fragment"), j = Object.prototype.hasOwnProperty, g = c.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, N = { key: !0, ref: !0, __self: !0, __source: !0 };
  function P(L, b, I) {
    var B, O = {}, K = null, ke = null;
    I !== void 0 && (K = "" + I), b.key !== void 0 && (K = "" + b.key), b.ref !== void 0 && (ke = b.ref);
    for (B in b) j.call(b, B) && !N.hasOwnProperty(B) && (O[B] = b[B]);
    if (L && L.defaultProps) for (B in b = L.defaultProps, b) O[B] === void 0 && (O[B] = b[B]);
    return { $$typeof: u, type: L, key: K, ref: ke, props: O, _owner: g.current };
  }
  return $l.Fragment = d, $l.jsx = P, $l.jsxs = P, $l;
}
var nc;
function tf() {
  return nc || (nc = 1, js.exports = ef()), js.exports;
}
var s = tf(), Wi = {}, Es = { exports: {} }, yt = {}, Ps = { exports: {} }, Ts = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var rc;
function nf() {
  return rc || (rc = 1, (function(c) {
    function u(z, V) {
      var $ = z.length;
      z.push(V);
      e: for (; 0 < $; ) {
        var h = $ - 1 >>> 1, k = z[h];
        if (0 < g(k, V)) z[h] = V, z[$] = k, $ = h;
        else break e;
      }
    }
    function d(z) {
      return z.length === 0 ? null : z[0];
    }
    function j(z) {
      if (z.length === 0) return null;
      var V = z[0], $ = z.pop();
      if ($ !== V) {
        z[0] = $;
        e: for (var h = 0, k = z.length, q = k >>> 1; h < q; ) {
          var Y = 2 * (h + 1) - 1, le = z[Y], se = Y + 1, ce = z[se];
          if (0 > g(le, $)) se < k && 0 > g(ce, le) ? (z[h] = ce, z[se] = $, h = se) : (z[h] = le, z[Y] = $, h = Y);
          else if (se < k && 0 > g(ce, $)) z[h] = ce, z[se] = $, h = se;
          else break e;
        }
      }
      return V;
    }
    function g(z, V) {
      var $ = z.sortIndex - V.sortIndex;
      return $ !== 0 ? $ : z.id - V.id;
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
      var N = performance;
      c.unstable_now = function() {
        return N.now();
      };
    } else {
      var P = Date, L = P.now();
      c.unstable_now = function() {
        return P.now() - L;
      };
    }
    var b = [], I = [], B = 1, O = null, K = 3, ke = !1, ve = !1, J = !1, Z = typeof setTimeout == "function" ? setTimeout : null, ue = typeof clearTimeout == "function" ? clearTimeout : null, ot = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function qe(z) {
      for (var V = d(I); V !== null; ) {
        if (V.callback === null) j(I);
        else if (V.startTime <= z) j(I), V.sortIndex = V.expirationTime, u(b, V);
        else break;
        V = d(I);
      }
    }
    function Me(z) {
      if (J = !1, qe(z), !ve) if (d(b) !== null) ve = !0, Ge(Je);
      else {
        var V = d(I);
        V !== null && me(Me, V.startTime - z);
      }
    }
    function Je(z, V) {
      ve = !1, J && (J = !1, ue(we), we = -1), ke = !0;
      var $ = K;
      try {
        for (qe(V), O = d(b); O !== null && (!(O.expirationTime > V) || z && !xt()); ) {
          var h = O.callback;
          if (typeof h == "function") {
            O.callback = null, K = O.priorityLevel;
            var k = h(O.expirationTime <= V);
            V = c.unstable_now(), typeof k == "function" ? O.callback = k : O === d(b) && j(b), qe(V);
          } else j(b);
          O = d(b);
        }
        if (O !== null) var q = !0;
        else {
          var Y = d(I);
          Y !== null && me(Me, Y.startTime - V), q = !1;
        }
        return q;
      } finally {
        O = null, K = $, ke = !1;
      }
    }
    var Re = !1, Fe = null, we = -1, It = 5, ct = -1;
    function xt() {
      return !(c.unstable_now() - ct < It);
    }
    function wt() {
      if (Fe !== null) {
        var z = c.unstable_now();
        ct = z;
        var V = !0;
        try {
          V = Fe(!0, z);
        } finally {
          V ? ee() : (Re = !1, Fe = null);
        }
      } else Re = !1;
    }
    var ee;
    if (typeof ot == "function") ee = function() {
      ot(wt);
    };
    else if (typeof MessageChannel < "u") {
      var Ve = new MessageChannel(), _t = Ve.port2;
      Ve.port1.onmessage = wt, ee = function() {
        _t.postMessage(null);
      };
    } else ee = function() {
      Z(wt, 0);
    };
    function Ge(z) {
      Fe = z, Re || (Re = !0, ee());
    }
    function me(z, V) {
      we = Z(function() {
        z(c.unstable_now());
      }, V);
    }
    c.unstable_IdlePriority = 5, c.unstable_ImmediatePriority = 1, c.unstable_LowPriority = 4, c.unstable_NormalPriority = 3, c.unstable_Profiling = null, c.unstable_UserBlockingPriority = 2, c.unstable_cancelCallback = function(z) {
      z.callback = null;
    }, c.unstable_continueExecution = function() {
      ve || ke || (ve = !0, Ge(Je));
    }, c.unstable_forceFrameRate = function(z) {
      0 > z || 125 < z ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : It = 0 < z ? Math.floor(1e3 / z) : 5;
    }, c.unstable_getCurrentPriorityLevel = function() {
      return K;
    }, c.unstable_getFirstCallbackNode = function() {
      return d(b);
    }, c.unstable_next = function(z) {
      switch (K) {
        case 1:
        case 2:
        case 3:
          var V = 3;
          break;
        default:
          V = K;
      }
      var $ = K;
      K = V;
      try {
        return z();
      } finally {
        K = $;
      }
    }, c.unstable_pauseExecution = function() {
    }, c.unstable_requestPaint = function() {
    }, c.unstable_runWithPriority = function(z, V) {
      switch (z) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          z = 3;
      }
      var $ = K;
      K = z;
      try {
        return V();
      } finally {
        K = $;
      }
    }, c.unstable_scheduleCallback = function(z, V, $) {
      var h = c.unstable_now();
      switch (typeof $ == "object" && $ !== null ? ($ = $.delay, $ = typeof $ == "number" && 0 < $ ? h + $ : h) : $ = h, z) {
        case 1:
          var k = -1;
          break;
        case 2:
          k = 250;
          break;
        case 5:
          k = 1073741823;
          break;
        case 4:
          k = 1e4;
          break;
        default:
          k = 5e3;
      }
      return k = $ + k, z = { id: B++, callback: V, priorityLevel: z, startTime: $, expirationTime: k, sortIndex: -1 }, $ > h ? (z.sortIndex = $, u(I, z), d(b) === null && z === d(I) && (J ? (ue(we), we = -1) : J = !0, me(Me, $ - h))) : (z.sortIndex = k, u(b, z), ve || ke || (ve = !0, Ge(Je))), z;
    }, c.unstable_shouldYield = xt, c.unstable_wrapCallback = function(z) {
      var V = K;
      return function() {
        var $ = K;
        K = V;
        try {
          return z.apply(this, arguments);
        } finally {
          K = $;
        }
      };
    };
  })(Ts)), Ts;
}
var lc;
function rf() {
  return lc || (lc = 1, Ps.exports = nf()), Ps.exports;
}
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var ic;
function lf() {
  if (ic) return yt;
  ic = 1;
  var c = Os(), u = rf();
  function d(e) {
    for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  var j = /* @__PURE__ */ new Set(), g = {};
  function N(e, t) {
    P(e, t), P(e + "Capture", t);
  }
  function P(e, t) {
    for (g[e] = t, e = 0; e < t.length; e++) j.add(t[e]);
  }
  var L = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), b = Object.prototype.hasOwnProperty, I = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, B = {}, O = {};
  function K(e) {
    return b.call(O, e) ? !0 : b.call(B, e) ? !1 : I.test(e) ? O[e] = !0 : (B[e] = !0, !1);
  }
  function ke(e, t, n, r) {
    if (n !== null && n.type === 0) return !1;
    switch (typeof t) {
      case "function":
      case "symbol":
        return !0;
      case "boolean":
        return r ? !1 : n !== null ? !n.acceptsBooleans : (e = e.toLowerCase().slice(0, 5), e !== "data-" && e !== "aria-");
      default:
        return !1;
    }
  }
  function ve(e, t, n, r) {
    if (t === null || typeof t > "u" || ke(e, t, n, r)) return !0;
    if (r) return !1;
    if (n !== null) switch (n.type) {
      case 3:
        return !t;
      case 4:
        return t === !1;
      case 5:
        return isNaN(t);
      case 6:
        return isNaN(t) || 1 > t;
    }
    return !1;
  }
  function J(e, t, n, r, l, i, o) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = r, this.attributeNamespace = l, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = i, this.removeEmptyString = o;
  }
  var Z = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
    Z[e] = new J(e, 0, !1, e, null, !1, !1);
  }), [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
    var t = e[0];
    Z[t] = new J(t, 1, !1, e[1], null, !1, !1);
  }), ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
    Z[e] = new J(e, 2, !1, e.toLowerCase(), null, !1, !1);
  }), ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
    Z[e] = new J(e, 2, !1, e, null, !1, !1);
  }), "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
    Z[e] = new J(e, 3, !1, e.toLowerCase(), null, !1, !1);
  }), ["checked", "multiple", "muted", "selected"].forEach(function(e) {
    Z[e] = new J(e, 3, !0, e, null, !1, !1);
  }), ["capture", "download"].forEach(function(e) {
    Z[e] = new J(e, 4, !1, e, null, !1, !1);
  }), ["cols", "rows", "size", "span"].forEach(function(e) {
    Z[e] = new J(e, 6, !1, e, null, !1, !1);
  }), ["rowSpan", "start"].forEach(function(e) {
    Z[e] = new J(e, 5, !1, e.toLowerCase(), null, !1, !1);
  });
  var ue = /[\-:]([a-z])/g;
  function ot(e) {
    return e[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var t = e.replace(
      ue,
      ot
    );
    Z[t] = new J(t, 1, !1, e, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace(ue, ot);
    Z[t] = new J(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace(ue, ot);
    Z[t] = new J(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(e) {
    Z[e] = new J(e, 1, !1, e.toLowerCase(), null, !1, !1);
  }), Z.xlinkHref = new J("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(e) {
    Z[e] = new J(e, 1, !1, e.toLowerCase(), null, !0, !0);
  });
  function qe(e, t, n, r) {
    var l = Z.hasOwnProperty(t) ? Z[t] : null;
    (l !== null ? l.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (ve(t, n, l, r) && (n = null), r || l === null ? K(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : l.mustUseProperty ? e[l.propertyName] = n === null ? l.type === 3 ? !1 : "" : n : (t = l.attributeName, r = l.attributeNamespace, n === null ? e.removeAttribute(t) : (l = l.type, n = l === 3 || l === 4 && n === !0 ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
  }
  var Me = c.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, Je = Symbol.for("react.element"), Re = Symbol.for("react.portal"), Fe = Symbol.for("react.fragment"), we = Symbol.for("react.strict_mode"), It = Symbol.for("react.profiler"), ct = Symbol.for("react.provider"), xt = Symbol.for("react.context"), wt = Symbol.for("react.forward_ref"), ee = Symbol.for("react.suspense"), Ve = Symbol.for("react.suspense_list"), _t = Symbol.for("react.memo"), Ge = Symbol.for("react.lazy"), me = Symbol.for("react.offscreen"), z = Symbol.iterator;
  function V(e) {
    return e === null || typeof e != "object" ? null : (e = z && e[z] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var $ = Object.assign, h;
  function k(e) {
    if (h === void 0) try {
      throw Error();
    } catch (n) {
      var t = n.stack.trim().match(/\n( *(at )?)/);
      h = t && t[1] || "";
    }
    return `
` + h + e;
  }
  var q = !1;
  function Y(e, t) {
    if (!e || q) return "";
    q = !0;
    var n = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      if (t) if (t = function() {
        throw Error();
      }, Object.defineProperty(t.prototype, "props", { set: function() {
        throw Error();
      } }), typeof Reflect == "object" && Reflect.construct) {
        try {
          Reflect.construct(t, []);
        } catch (w) {
          var r = w;
        }
        Reflect.construct(e, [], t);
      } else {
        try {
          t.call();
        } catch (w) {
          r = w;
        }
        e.call(t.prototype);
      }
      else {
        try {
          throw Error();
        } catch (w) {
          r = w;
        }
        e();
      }
    } catch (w) {
      if (w && r && typeof w.stack == "string") {
        for (var l = w.stack.split(`
`), i = r.stack.split(`
`), o = l.length - 1, a = i.length - 1; 1 <= o && 0 <= a && l[o] !== i[a]; ) a--;
        for (; 1 <= o && 0 <= a; o--, a--) if (l[o] !== i[a]) {
          if (o !== 1 || a !== 1)
            do
              if (o--, a--, 0 > a || l[o] !== i[a]) {
                var f = `
` + l[o].replace(" at new ", " at ");
                return e.displayName && f.includes("<anonymous>") && (f = f.replace("<anonymous>", e.displayName)), f;
              }
            while (1 <= o && 0 <= a);
          break;
        }
      }
    } finally {
      q = !1, Error.prepareStackTrace = n;
    }
    return (e = e ? e.displayName || e.name : "") ? k(e) : "";
  }
  function le(e) {
    switch (e.tag) {
      case 5:
        return k(e.type);
      case 16:
        return k("Lazy");
      case 13:
        return k("Suspense");
      case 19:
        return k("SuspenseList");
      case 0:
      case 2:
      case 15:
        return e = Y(e.type, !1), e;
      case 11:
        return e = Y(e.type.render, !1), e;
      case 1:
        return e = Y(e.type, !0), e;
      default:
        return "";
    }
  }
  function se(e) {
    if (e == null) return null;
    if (typeof e == "function") return e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case Fe:
        return "Fragment";
      case Re:
        return "Portal";
      case It:
        return "Profiler";
      case we:
        return "StrictMode";
      case ee:
        return "Suspense";
      case Ve:
        return "SuspenseList";
    }
    if (typeof e == "object") switch (e.$$typeof) {
      case xt:
        return (e.displayName || "Context") + ".Consumer";
      case ct:
        return (e._context.displayName || "Context") + ".Provider";
      case wt:
        var t = e.render;
        return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
      case _t:
        return t = e.displayName || null, t !== null ? t : se(e.type) || "Memo";
      case Ge:
        t = e._payload, e = e._init;
        try {
          return se(e(t));
        } catch {
        }
    }
    return null;
  }
  function ce(e) {
    var t = e.type;
    switch (e.tag) {
      case 24:
        return "Cache";
      case 9:
        return (t.displayName || "Context") + ".Consumer";
      case 10:
        return (t._context.displayName || "Context") + ".Provider";
      case 18:
        return "DehydratedFragment";
      case 11:
        return e = t.render, e = e.displayName || e.name || "", t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef");
      case 7:
        return "Fragment";
      case 5:
        return t;
      case 4:
        return "Portal";
      case 3:
        return "Root";
      case 6:
        return "Text";
      case 16:
        return se(t);
      case 8:
        return t === we ? "StrictMode" : "Mode";
      case 22:
        return "Offscreen";
      case 12:
        return "Profiler";
      case 21:
        return "Scope";
      case 13:
        return "Suspense";
      case 19:
        return "SuspenseList";
      case 25:
        return "TracingMarker";
      case 1:
      case 0:
      case 17:
      case 2:
      case 14:
      case 15:
        if (typeof t == "function") return t.displayName || t.name || null;
        if (typeof t == "string") return t;
    }
    return null;
  }
  function ge(e) {
    switch (typeof e) {
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return e;
      case "object":
        return e;
      default:
        return "";
    }
  }
  function de(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function st(e) {
    var t = de(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), r = "" + e[t];
    if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
      var l = n.get, i = n.set;
      return Object.defineProperty(e, t, { configurable: !0, get: function() {
        return l.call(this);
      }, set: function(o) {
        r = "" + o, i.call(this, o);
      } }), Object.defineProperty(e, t, { enumerable: n.enumerable }), { getValue: function() {
        return r;
      }, setValue: function(o) {
        r = "" + o;
      }, stopTracking: function() {
        e._valueTracker = null, delete e[t];
      } };
    }
  }
  function sr(e) {
    e._valueTracker || (e._valueTracker = st(e));
  }
  function br(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(), r = "";
    return e && (r = de(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n ? (t.setValue(e), !0) : !1;
  }
  function Dn(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function ar(e, t) {
    var n = t.checked;
    return $({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n ?? e._wrapperState.initialChecked });
  }
  function Ur(e, t) {
    var n = t.defaultValue == null ? "" : t.defaultValue, r = t.checked != null ? t.checked : t.defaultChecked;
    n = ge(t.value != null ? t.value : n), e._wrapperState = { initialChecked: r, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
  }
  function Fn(e, t) {
    t = t.checked, t != null && qe(e, "checked", t, !1);
  }
  function Pt(e, t) {
    Fn(e, t);
    var n = ge(t.value), r = t.type;
    if (n != null) r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
    else if (r === "submit" || r === "reset") {
      e.removeAttribute("value");
      return;
    }
    t.hasOwnProperty("value") ? An(e, t.type, n) : t.hasOwnProperty("defaultValue") && An(e, t.type, ge(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
  }
  function Br(e, t, n) {
    if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
      var r = t.type;
      if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null)) return;
      t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t;
    }
    n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n);
  }
  function An(e, t, n) {
    (t !== "number" || Dn(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
  }
  var dn = Array.isArray;
  function te(e, t, n, r) {
    if (e = e.options, t) {
      t = {};
      for (var l = 0; l < n.length; l++) t["$" + n[l]] = !0;
      for (n = 0; n < e.length; n++) l = t.hasOwnProperty("$" + e[n].value), e[n].selected !== l && (e[n].selected = l), l && r && (e[n].defaultSelected = !0);
    } else {
      for (n = "" + ge(n), t = null, l = 0; l < e.length; l++) {
        if (e[l].value === n) {
          e[l].selected = !0, r && (e[l].defaultSelected = !0);
          return;
        }
        t !== null || e[l].disabled || (t = e[l]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Vr(e, t) {
    if (t.dangerouslySetInnerHTML != null) throw Error(d(91));
    return $({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
  }
  function xe(e, t) {
    var n = t.value;
    if (n == null) {
      if (n = t.children, t = t.defaultValue, n != null) {
        if (t != null) throw Error(d(92));
        if (dn(n)) {
          if (1 < n.length) throw Error(d(93));
          n = n[0];
        }
        t = n;
      }
      t == null && (t = ""), n = t;
    }
    e._wrapperState = { initialValue: ge(n) };
  }
  function Oe(e, t) {
    var n = ge(t.value), r = ge(t.defaultValue);
    n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), r != null && (e.defaultValue = "" + r);
  }
  function Dt(e) {
    var t = e.textContent;
    t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
  }
  function Ml(e) {
    switch (e) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function fn(e, t) {
    return e == null || e === "http://www.w3.org/1999/xhtml" ? Ml(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
  }
  var Wt, bn = (function(e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, r, l) {
      MSApp.execUnsafeLocalFunction(function() {
        return e(t, n, r, l);
      });
    } : e;
  })(function(e, t) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
    else {
      for (Wt = Wt || document.createElement("div"), Wt.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = Wt.firstChild; e.firstChild; ) e.removeChild(e.firstChild);
      for (; t.firstChild; ) e.appendChild(t.firstChild);
    }
  });
  function pn(e, t) {
    if (t) {
      var n = e.firstChild;
      if (n && n === e.lastChild && n.nodeType === 3) {
        n.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var Zt = {
    animationIterationCount: !0,
    aspectRatio: !0,
    borderImageOutset: !0,
    borderImageSlice: !0,
    borderImageWidth: !0,
    boxFlex: !0,
    boxFlexGroup: !0,
    boxOrdinalGroup: !0,
    columnCount: !0,
    columns: !0,
    flex: !0,
    flexGrow: !0,
    flexPositive: !0,
    flexShrink: !0,
    flexNegative: !0,
    flexOrder: !0,
    gridArea: !0,
    gridRow: !0,
    gridRowEnd: !0,
    gridRowSpan: !0,
    gridRowStart: !0,
    gridColumn: !0,
    gridColumnEnd: !0,
    gridColumnSpan: !0,
    gridColumnStart: !0,
    fontWeight: !0,
    lineClamp: !0,
    lineHeight: !0,
    opacity: !0,
    order: !0,
    orphans: !0,
    tabSize: !0,
    widows: !0,
    zIndex: !0,
    zoom: !0,
    fillOpacity: !0,
    floodOpacity: !0,
    stopOpacity: !0,
    strokeDasharray: !0,
    strokeDashoffset: !0,
    strokeMiterlimit: !0,
    strokeOpacity: !0,
    strokeWidth: !0
  }, Qi = ["Webkit", "ms", "Moz", "O"];
  Object.keys(Zt).forEach(function(e) {
    Qi.forEach(function(t) {
      t = t + e.charAt(0).toUpperCase() + e.substring(1), Zt[t] = Zt[e];
    });
  });
  function Un(e, t, n) {
    return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || Zt.hasOwnProperty(e) && Zt[e] ? ("" + t).trim() : t + "px";
  }
  function Hr(e, t) {
    e = e.style;
    for (var n in t) if (t.hasOwnProperty(n)) {
      var r = n.indexOf("--") === 0, l = Un(n, t[n], r);
      n === "float" && (n = "cssFloat"), r ? e.setProperty(n, l) : e[n] = l;
    }
  }
  var Il = $({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
  function ur(e, t) {
    if (t) {
      if (Il[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(d(137, e));
      if (t.dangerouslySetInnerHTML != null) {
        if (t.children != null) throw Error(d(60));
        if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(d(61));
      }
      if (t.style != null && typeof t.style != "object") throw Error(d(62));
    }
  }
  function Wr(e, t) {
    if (e.indexOf("-") === -1) return typeof t.is == "string";
    switch (e) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var Qr = null;
  function cr(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var Qt = null, dt = null, ft = null;
  function dr(e) {
    if (e = xl(e)) {
      if (typeof Qt != "function") throw Error(d(280));
      var t = e.stateNode;
      t && (t = oi(t), Qt(e.stateNode, e.type, t));
    }
  }
  function Kr(e) {
    dt ? ft ? ft.push(e) : ft = [e] : dt = e;
  }
  function Dl() {
    if (dt) {
      var e = dt, t = ft;
      if (ft = dt = null, dr(e), t) for (e = 0; e < t.length; e++) dr(t[e]);
    }
  }
  function Fl(e, t) {
    return e(t);
  }
  function Bn() {
  }
  var Vn = !1;
  function fr(e, t, n) {
    if (Vn) return e(t, n);
    Vn = !0;
    try {
      return Fl(e, t, n);
    } finally {
      Vn = !1, (dt !== null || ft !== null) && (Bn(), Dl());
    }
  }
  function Hn(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var r = oi(n);
    if (r === null) return null;
    n = r[t];
    e: switch (t) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        (r = !r.disabled) || (e = e.type, r = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !r;
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (n && typeof n != "function") throw Error(d(231, t, typeof n));
    return n;
  }
  var pr = !1;
  if (L) try {
    var mn = {};
    Object.defineProperty(mn, "passive", { get: function() {
      pr = !0;
    } }), window.addEventListener("test", mn, mn), window.removeEventListener("test", mn, mn);
  } catch {
    pr = !1;
  }
  function Gr(e, t, n, r, l, i, o, a, f) {
    var w = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(n, w);
    } catch (C) {
      this.onError(C);
    }
  }
  var Wn = !1, He = null, kt = !1, Xr = null, Ze = { onError: function(e) {
    Wn = !0, He = e;
  } };
  function et(e, t, n, r, l, i, o, a, f) {
    Wn = !1, He = null, Gr.apply(Ze, arguments);
  }
  function Al(e, t, n, r, l, i, o, a, f) {
    if (et.apply(this, arguments), Wn) {
      if (Wn) {
        var w = He;
        Wn = !1, He = null;
      } else throw Error(d(198));
      kt || (kt = !0, Xr = w);
    }
  }
  function en(e) {
    var t = e, n = e;
    if (e.alternate) for (; t.return; ) t = t.return;
    else {
      e = t;
      do
        t = e, (t.flags & 4098) !== 0 && (n = t.return), e = t.return;
      while (e);
    }
    return t.tag === 3 ? n : null;
  }
  function bl(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function Ul(e) {
    if (en(e) !== e) throw Error(d(188));
  }
  function Ki(e) {
    var t = e.alternate;
    if (!t) {
      if (t = en(e), t === null) throw Error(d(188));
      return t !== e ? null : e;
    }
    for (var n = e, r = t; ; ) {
      var l = n.return;
      if (l === null) break;
      var i = l.alternate;
      if (i === null) {
        if (r = l.return, r !== null) {
          n = r;
          continue;
        }
        break;
      }
      if (l.child === i.child) {
        for (i = l.child; i; ) {
          if (i === n) return Ul(l), e;
          if (i === r) return Ul(l), t;
          i = i.sibling;
        }
        throw Error(d(188));
      }
      if (n.return !== r.return) n = l, r = i;
      else {
        for (var o = !1, a = l.child; a; ) {
          if (a === n) {
            o = !0, n = l, r = i;
            break;
          }
          if (a === r) {
            o = !0, r = l, n = i;
            break;
          }
          a = a.sibling;
        }
        if (!o) {
          for (a = i.child; a; ) {
            if (a === n) {
              o = !0, n = i, r = l;
              break;
            }
            if (a === r) {
              o = !0, r = i, n = l;
              break;
            }
            a = a.sibling;
          }
          if (!o) throw Error(d(189));
        }
      }
      if (n.alternate !== r) throw Error(d(190));
    }
    if (n.tag !== 3) throw Error(d(188));
    return n.stateNode.current === n ? e : t;
  }
  function Pe(e) {
    return e = Ki(e), e !== null ? Bl(e) : null;
  }
  function Bl(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null; ) {
      var t = Bl(e);
      if (t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var Tt = u.unstable_scheduleCallback, Yr = u.unstable_cancelCallback, Gi = u.unstable_shouldYield, Xi = u.unstable_requestPaint, Te = u.unstable_now, qr = u.unstable_getCurrentPriorityLevel, mr = u.unstable_ImmediatePriority, Vl = u.unstable_UserBlockingPriority, Qn = u.unstable_NormalPriority, Hl = u.unstable_LowPriority, Jr = u.unstable_IdlePriority, Kn = null, St = null;
  function p(e) {
    if (St && typeof St.onCommitFiberRoot == "function") try {
      St.onCommitFiberRoot(Kn, e, void 0, (e.current.flags & 128) === 128);
    } catch {
    }
  }
  var _ = Math.clz32 ? Math.clz32 : H, x = Math.log, F = Math.LN2;
  function H(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (x(e) / F | 0) | 0;
  }
  var oe = 64, _e = 4194304;
  function ne(e) {
    switch (e & -e) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e & 4194240;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
      case 67108864:
        return e & 130023424;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 1073741824;
      default:
        return e;
    }
  }
  function X(e, t) {
    var n = e.pendingLanes;
    if (n === 0) return 0;
    var r = 0, l = e.suspendedLanes, i = e.pingedLanes, o = n & 268435455;
    if (o !== 0) {
      var a = o & ~l;
      a !== 0 ? r = ne(a) : (i &= o, i !== 0 && (r = ne(i)));
    } else o = n & ~l, o !== 0 ? r = ne(o) : i !== 0 && (r = ne(i));
    if (r === 0) return 0;
    if (t !== 0 && t !== r && (t & l) === 0 && (l = r & -r, i = t & -t, l >= i || l === 16 && (i & 4194240) !== 0)) return t;
    if ((r & 4) !== 0 && (r |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= r; 0 < t; ) n = 31 - _(t), l = 1 << n, r |= e[n], t &= ~l;
    return r;
  }
  function ie(e, t) {
    switch (e) {
      case 1:
      case 2:
      case 4:
        return t + 250;
      case 8:
      case 16:
      case 32:
      case 64:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
      case 67108864:
        return -1;
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function ye(e, t) {
    for (var n = e.suspendedLanes, r = e.pingedLanes, l = e.expirationTimes, i = e.pendingLanes; 0 < i; ) {
      var o = 31 - _(i), a = 1 << o, f = l[o];
      f === -1 ? ((a & n) === 0 || (a & r) !== 0) && (l[o] = ie(a, t)) : f <= t && (e.expiredLanes |= a), i &= ~a;
    }
  }
  function Ce(e) {
    return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
  }
  function Ie() {
    var e = oe;
    return oe <<= 1, (oe & 4194240) === 0 && (oe = 64), e;
  }
  function Kt(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function Gt(e, t, n) {
    e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - _(t), e[t] = n;
  }
  function Zr(e, t) {
    var n = e.pendingLanes & ~t;
    e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
    var r = e.eventTimes;
    for (e = e.expirationTimes; 0 < n; ) {
      var l = 31 - _(n), i = 1 << l;
      t[l] = 0, r[l] = -1, e[l] = -1, n &= ~i;
    }
  }
  function hn(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var r = 31 - _(n), l = 1 << r;
      l & t | e[r] & t && (e[r] |= t), n &= ~l;
    }
  }
  var fe = 0;
  function Gn(e) {
    return e &= -e, 1 < e ? 4 < e ? (e & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var hr, el, Ft, tl, vr, nl = !1, Wl = [], vn = null, gn = null, yn = null, rl = /* @__PURE__ */ new Map(), ll = /* @__PURE__ */ new Map(), xn = [], _c = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function Is(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        vn = null;
        break;
      case "dragenter":
      case "dragleave":
        gn = null;
        break;
      case "mouseover":
      case "mouseout":
        yn = null;
        break;
      case "pointerover":
      case "pointerout":
        rl.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        ll.delete(t.pointerId);
    }
  }
  function il(e, t, n, r, l, i) {
    return e === null || e.nativeEvent !== i ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: r, nativeEvent: i, targetContainers: [l] }, t !== null && (t = xl(t), t !== null && el(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, l !== null && t.indexOf(l) === -1 && t.push(l), e);
  }
  function kc(e, t, n, r, l) {
    switch (t) {
      case "focusin":
        return vn = il(vn, e, t, n, r, l), !0;
      case "dragenter":
        return gn = il(gn, e, t, n, r, l), !0;
      case "mouseover":
        return yn = il(yn, e, t, n, r, l), !0;
      case "pointerover":
        var i = l.pointerId;
        return rl.set(i, il(rl.get(i) || null, e, t, n, r, l)), !0;
      case "gotpointercapture":
        return i = l.pointerId, ll.set(i, il(ll.get(i) || null, e, t, n, r, l)), !0;
    }
    return !1;
  }
  function Ds(e) {
    var t = Xn(e.target);
    if (t !== null) {
      var n = en(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = bl(n), t !== null) {
            e.blockedOn = t, vr(e.priority, function() {
              Ft(n);
            });
            return;
          }
        } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function Ql(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var n = qi(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var r = new n.constructor(n.type, n);
        Qr = r, n.target.dispatchEvent(r), Qr = null;
      } else return t = xl(n), t !== null && el(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function Fs(e, t, n) {
    Ql(e) && n.delete(t);
  }
  function Sc() {
    nl = !1, vn !== null && Ql(vn) && (vn = null), gn !== null && Ql(gn) && (gn = null), yn !== null && Ql(yn) && (yn = null), rl.forEach(Fs), ll.forEach(Fs);
  }
  function ol(e, t) {
    e.blockedOn === t && (e.blockedOn = null, nl || (nl = !0, u.unstable_scheduleCallback(u.unstable_NormalPriority, Sc)));
  }
  function sl(e) {
    function t(l) {
      return ol(l, e);
    }
    if (0 < Wl.length) {
      ol(Wl[0], e);
      for (var n = 1; n < Wl.length; n++) {
        var r = Wl[n];
        r.blockedOn === e && (r.blockedOn = null);
      }
    }
    for (vn !== null && ol(vn, e), gn !== null && ol(gn, e), yn !== null && ol(yn, e), rl.forEach(t), ll.forEach(t), n = 0; n < xn.length; n++) r = xn[n], r.blockedOn === e && (r.blockedOn = null);
    for (; 0 < xn.length && (n = xn[0], n.blockedOn === null); ) Ds(n), n.blockedOn === null && xn.shift();
  }
  var gr = Me.ReactCurrentBatchConfig, Kl = !0;
  function Cc(e, t, n, r) {
    var l = fe, i = gr.transition;
    gr.transition = null;
    try {
      fe = 1, Yi(e, t, n, r);
    } finally {
      fe = l, gr.transition = i;
    }
  }
  function jc(e, t, n, r) {
    var l = fe, i = gr.transition;
    gr.transition = null;
    try {
      fe = 4, Yi(e, t, n, r);
    } finally {
      fe = l, gr.transition = i;
    }
  }
  function Yi(e, t, n, r) {
    if (Kl) {
      var l = qi(e, t, n, r);
      if (l === null) ho(e, t, r, Gl, n), Is(e, r);
      else if (kc(l, e, t, n, r)) r.stopPropagation();
      else if (Is(e, r), t & 4 && -1 < _c.indexOf(e)) {
        for (; l !== null; ) {
          var i = xl(l);
          if (i !== null && hr(i), i = qi(e, t, n, r), i === null && ho(e, t, r, Gl, n), i === l) break;
          l = i;
        }
        l !== null && r.stopPropagation();
      } else ho(e, t, r, null, n);
    }
  }
  var Gl = null;
  function qi(e, t, n, r) {
    if (Gl = null, e = cr(r), e = Xn(e), e !== null) if (t = en(e), t === null) e = null;
    else if (n = t.tag, n === 13) {
      if (e = bl(t), e !== null) return e;
      e = null;
    } else if (n === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
    return Gl = e, null;
  }
  function As(e) {
    switch (e) {
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "resize":
      case "seeked":
      case "submit":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 1;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "scroll":
      case "toggle":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 4;
      case "message":
        switch (qr()) {
          case mr:
            return 1;
          case Vl:
            return 4;
          case Qn:
          case Hl:
            return 16;
          case Jr:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var wn = null, Ji = null, Xl = null;
  function bs() {
    if (Xl) return Xl;
    var e, t = Ji, n = t.length, r, l = "value" in wn ? wn.value : wn.textContent, i = l.length;
    for (e = 0; e < n && t[e] === l[e]; e++) ;
    var o = n - e;
    for (r = 1; r <= o && t[n - r] === l[i - r]; r++) ;
    return Xl = l.slice(e, 1 < r ? 1 - r : void 0);
  }
  function Yl(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function ql() {
    return !0;
  }
  function Us() {
    return !1;
  }
  function Ct(e) {
    function t(n, r, l, i, o) {
      this._reactName = n, this._targetInst = l, this.type = r, this.nativeEvent = i, this.target = o, this.currentTarget = null;
      for (var a in e) e.hasOwnProperty(a) && (n = e[a], this[a] = n ? n(i) : i[a]);
      return this.isDefaultPrevented = (i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1) ? ql : Us, this.isPropagationStopped = Us, this;
    }
    return $(t.prototype, { preventDefault: function() {
      this.defaultPrevented = !0;
      var n = this.nativeEvent;
      n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = ql);
    }, stopPropagation: function() {
      var n = this.nativeEvent;
      n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = ql);
    }, persist: function() {
    }, isPersistent: ql }), t;
  }
  var yr = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
    return e.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, Zi = Ct(yr), al = $({}, yr, { view: 0, detail: 0 }), Nc = Ct(al), eo, to, ul, Jl = $({}, al, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: ro, button: 0, buttons: 0, relatedTarget: function(e) {
    return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
  }, movementX: function(e) {
    return "movementX" in e ? e.movementX : (e !== ul && (ul && e.type === "mousemove" ? (eo = e.screenX - ul.screenX, to = e.screenY - ul.screenY) : to = eo = 0, ul = e), eo);
  }, movementY: function(e) {
    return "movementY" in e ? e.movementY : to;
  } }), Bs = Ct(Jl), Ec = $({}, Jl, { dataTransfer: 0 }), Pc = Ct(Ec), Tc = $({}, al, { relatedTarget: 0 }), no = Ct(Tc), zc = $({}, yr, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), Lc = Ct(zc), Rc = $({}, yr, { clipboardData: function(e) {
    return "clipboardData" in e ? e.clipboardData : window.clipboardData;
  } }), Oc = Ct(Rc), $c = $({}, yr, { data: 0 }), Vs = Ct($c), Mc = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified"
  }, Ic = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta"
  }, Dc = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function Fc(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = Dc[e]) ? !!t[e] : !1;
  }
  function ro() {
    return Fc;
  }
  var Ac = $({}, al, { key: function(e) {
    if (e.key) {
      var t = Mc[e.key] || e.key;
      if (t !== "Unidentified") return t;
    }
    return e.type === "keypress" ? (e = Yl(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Ic[e.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: ro, charCode: function(e) {
    return e.type === "keypress" ? Yl(e) : 0;
  }, keyCode: function(e) {
    return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  }, which: function(e) {
    return e.type === "keypress" ? Yl(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  } }), bc = Ct(Ac), Uc = $({}, Jl, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), Hs = Ct(Uc), Bc = $({}, al, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: ro }), Vc = Ct(Bc), Hc = $({}, yr, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), Wc = Ct(Hc), Qc = $({}, Jl, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Kc = Ct(Qc), Gc = [9, 13, 27, 32], lo = L && "CompositionEvent" in window, cl = null;
  L && "documentMode" in document && (cl = document.documentMode);
  var Xc = L && "TextEvent" in window && !cl, Ws = L && (!lo || cl && 8 < cl && 11 >= cl), Qs = " ", Ks = !1;
  function Gs(e, t) {
    switch (e) {
      case "keyup":
        return Gc.indexOf(t.keyCode) !== -1;
      case "keydown":
        return t.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function Xs(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var xr = !1;
  function Yc(e, t) {
    switch (e) {
      case "compositionend":
        return Xs(t);
      case "keypress":
        return t.which !== 32 ? null : (Ks = !0, Qs);
      case "textInput":
        return e = t.data, e === Qs && Ks ? null : e;
      default:
        return null;
    }
  }
  function qc(e, t) {
    if (xr) return e === "compositionend" || !lo && Gs(e, t) ? (e = bs(), Xl = Ji = wn = null, xr = !1, e) : null;
    switch (e) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
          if (t.char && 1 < t.char.length) return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return Ws && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var Jc = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function Ys(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!Jc[e.type] : t === "textarea";
  }
  function qs(e, t, n, r) {
    Kr(r), t = ri(t, "onChange"), 0 < t.length && (n = new Zi("onChange", "change", null, n, r), e.push({ event: n, listeners: t }));
  }
  var dl = null, fl = null;
  function Zc(e) {
    ha(e, 0);
  }
  function Zl(e) {
    var t = Cr(e);
    if (br(t)) return e;
  }
  function ed(e, t) {
    if (e === "change") return t;
  }
  var Js = !1;
  if (L) {
    var io;
    if (L) {
      var oo = "oninput" in document;
      if (!oo) {
        var Zs = document.createElement("div");
        Zs.setAttribute("oninput", "return;"), oo = typeof Zs.oninput == "function";
      }
      io = oo;
    } else io = !1;
    Js = io && (!document.documentMode || 9 < document.documentMode);
  }
  function ea() {
    dl && (dl.detachEvent("onpropertychange", ta), fl = dl = null);
  }
  function ta(e) {
    if (e.propertyName === "value" && Zl(fl)) {
      var t = [];
      qs(t, fl, e, cr(e)), fr(Zc, t);
    }
  }
  function td(e, t, n) {
    e === "focusin" ? (ea(), dl = t, fl = n, dl.attachEvent("onpropertychange", ta)) : e === "focusout" && ea();
  }
  function nd(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return Zl(fl);
  }
  function rd(e, t) {
    if (e === "click") return Zl(t);
  }
  function ld(e, t) {
    if (e === "input" || e === "change") return Zl(t);
  }
  function id(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var At = typeof Object.is == "function" ? Object.is : id;
  function pl(e, t) {
    if (At(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
    var n = Object.keys(e), r = Object.keys(t);
    if (n.length !== r.length) return !1;
    for (r = 0; r < n.length; r++) {
      var l = n[r];
      if (!b.call(t, l) || !At(e[l], t[l])) return !1;
    }
    return !0;
  }
  function na(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function ra(e, t) {
    var n = na(e);
    e = 0;
    for (var r; n; ) {
      if (n.nodeType === 3) {
        if (r = e + n.textContent.length, e <= t && r >= t) return { node: n, offset: t - e };
        e = r;
      }
      e: {
        for (; n; ) {
          if (n.nextSibling) {
            n = n.nextSibling;
            break e;
          }
          n = n.parentNode;
        }
        n = void 0;
      }
      n = na(n);
    }
  }
  function la(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? la(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function ia() {
    for (var e = window, t = Dn(); t instanceof e.HTMLIFrameElement; ) {
      try {
        var n = typeof t.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) e = t.contentWindow;
      else break;
      t = Dn(e.document);
    }
    return t;
  }
  function so(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  function od(e) {
    var t = ia(), n = e.focusedElem, r = e.selectionRange;
    if (t !== n && n && n.ownerDocument && la(n.ownerDocument.documentElement, n)) {
      if (r !== null && so(n)) {
        if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
        else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
          e = e.getSelection();
          var l = n.textContent.length, i = Math.min(r.start, l);
          r = r.end === void 0 ? i : Math.min(r.end, l), !e.extend && i > r && (l = r, r = i, i = l), l = ra(n, i);
          var o = ra(
            n,
            r
          );
          l && o && (e.rangeCount !== 1 || e.anchorNode !== l.node || e.anchorOffset !== l.offset || e.focusNode !== o.node || e.focusOffset !== o.offset) && (t = t.createRange(), t.setStart(l.node, l.offset), e.removeAllRanges(), i > r ? (e.addRange(t), e.extend(o.node, o.offset)) : (t.setEnd(o.node, o.offset), e.addRange(t)));
        }
      }
      for (t = [], e = n; e = e.parentNode; ) e.nodeType === 1 && t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
      for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++) e = t[n], e.element.scrollLeft = e.left, e.element.scrollTop = e.top;
    }
  }
  var sd = L && "documentMode" in document && 11 >= document.documentMode, wr = null, ao = null, ml = null, uo = !1;
  function oa(e, t, n) {
    var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    uo || wr == null || wr !== Dn(r) || (r = wr, "selectionStart" in r && so(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = { anchorNode: r.anchorNode, anchorOffset: r.anchorOffset, focusNode: r.focusNode, focusOffset: r.focusOffset }), ml && pl(ml, r) || (ml = r, r = ri(ao, "onSelect"), 0 < r.length && (t = new Zi("onSelect", "select", null, t, n), e.push({ event: t, listeners: r }), t.target = wr)));
  }
  function ei(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var _r = { animationend: ei("Animation", "AnimationEnd"), animationiteration: ei("Animation", "AnimationIteration"), animationstart: ei("Animation", "AnimationStart"), transitionend: ei("Transition", "TransitionEnd") }, co = {}, sa = {};
  L && (sa = document.createElement("div").style, "AnimationEvent" in window || (delete _r.animationend.animation, delete _r.animationiteration.animation, delete _r.animationstart.animation), "TransitionEvent" in window || delete _r.transitionend.transition);
  function ti(e) {
    if (co[e]) return co[e];
    if (!_r[e]) return e;
    var t = _r[e], n;
    for (n in t) if (t.hasOwnProperty(n) && n in sa) return co[e] = t[n];
    return e;
  }
  var aa = ti("animationend"), ua = ti("animationiteration"), ca = ti("animationstart"), da = ti("transitionend"), fa = /* @__PURE__ */ new Map(), pa = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function _n(e, t) {
    fa.set(e, t), N(t, [e]);
  }
  for (var fo = 0; fo < pa.length; fo++) {
    var po = pa[fo], ad = po.toLowerCase(), ud = po[0].toUpperCase() + po.slice(1);
    _n(ad, "on" + ud);
  }
  _n(aa, "onAnimationEnd"), _n(ua, "onAnimationIteration"), _n(ca, "onAnimationStart"), _n("dblclick", "onDoubleClick"), _n("focusin", "onFocus"), _n("focusout", "onBlur"), _n(da, "onTransitionEnd"), P("onMouseEnter", ["mouseout", "mouseover"]), P("onMouseLeave", ["mouseout", "mouseover"]), P("onPointerEnter", ["pointerout", "pointerover"]), P("onPointerLeave", ["pointerout", "pointerover"]), N("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), N("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), N("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), N("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), N("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), N("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var hl = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), cd = new Set("cancel close invalid load scroll toggle".split(" ").concat(hl));
  function ma(e, t, n) {
    var r = e.type || "unknown-event";
    e.currentTarget = n, Al(r, t, void 0, e), e.currentTarget = null;
  }
  function ha(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var r = e[n], l = r.event;
      r = r.listeners;
      e: {
        var i = void 0;
        if (t) for (var o = r.length - 1; 0 <= o; o--) {
          var a = r[o], f = a.instance, w = a.currentTarget;
          if (a = a.listener, f !== i && l.isPropagationStopped()) break e;
          ma(l, a, w), i = f;
        }
        else for (o = 0; o < r.length; o++) {
          if (a = r[o], f = a.instance, w = a.currentTarget, a = a.listener, f !== i && l.isPropagationStopped()) break e;
          ma(l, a, w), i = f;
        }
      }
    }
    if (kt) throw e = Xr, kt = !1, Xr = null, e;
  }
  function je(e, t) {
    var n = t[_o];
    n === void 0 && (n = t[_o] = /* @__PURE__ */ new Set());
    var r = e + "__bubble";
    n.has(r) || (va(t, e, 2, !1), n.add(r));
  }
  function mo(e, t, n) {
    var r = 0;
    t && (r |= 4), va(n, e, r, t);
  }
  var ni = "_reactListening" + Math.random().toString(36).slice(2);
  function vl(e) {
    if (!e[ni]) {
      e[ni] = !0, j.forEach(function(n) {
        n !== "selectionchange" && (cd.has(n) || mo(n, !1, e), mo(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[ni] || (t[ni] = !0, mo("selectionchange", !1, t));
    }
  }
  function va(e, t, n, r) {
    switch (As(t)) {
      case 1:
        var l = Cc;
        break;
      case 4:
        l = jc;
        break;
      default:
        l = Yi;
    }
    n = l.bind(null, t, n, e), l = void 0, !pr || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (l = !0), r ? l !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: l }) : e.addEventListener(t, n, !0) : l !== void 0 ? e.addEventListener(t, n, { passive: l }) : e.addEventListener(t, n, !1);
  }
  function ho(e, t, n, r, l) {
    var i = r;
    if ((t & 1) === 0 && (t & 2) === 0 && r !== null) e: for (; ; ) {
      if (r === null) return;
      var o = r.tag;
      if (o === 3 || o === 4) {
        var a = r.stateNode.containerInfo;
        if (a === l || a.nodeType === 8 && a.parentNode === l) break;
        if (o === 4) for (o = r.return; o !== null; ) {
          var f = o.tag;
          if ((f === 3 || f === 4) && (f = o.stateNode.containerInfo, f === l || f.nodeType === 8 && f.parentNode === l)) return;
          o = o.return;
        }
        for (; a !== null; ) {
          if (o = Xn(a), o === null) return;
          if (f = o.tag, f === 5 || f === 6) {
            r = i = o;
            continue e;
          }
          a = a.parentNode;
        }
      }
      r = r.return;
    }
    fr(function() {
      var w = i, C = cr(n), E = [];
      e: {
        var S = fa.get(e);
        if (S !== void 0) {
          var R = Zi, D = e;
          switch (e) {
            case "keypress":
              if (Yl(n) === 0) break e;
            case "keydown":
            case "keyup":
              R = bc;
              break;
            case "focusin":
              D = "focus", R = no;
              break;
            case "focusout":
              D = "blur", R = no;
              break;
            case "beforeblur":
            case "afterblur":
              R = no;
              break;
            case "click":
              if (n.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              R = Bs;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              R = Pc;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              R = Vc;
              break;
            case aa:
            case ua:
            case ca:
              R = Lc;
              break;
            case da:
              R = Wc;
              break;
            case "scroll":
              R = Nc;
              break;
            case "wheel":
              R = Kc;
              break;
            case "copy":
            case "cut":
            case "paste":
              R = Oc;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              R = Hs;
          }
          var A = (t & 4) !== 0, De = !A && e === "scroll", v = A ? S !== null ? S + "Capture" : null : S;
          A = [];
          for (var m = w, y; m !== null; ) {
            y = m;
            var T = y.stateNode;
            if (y.tag === 5 && T !== null && (y = T, v !== null && (T = Hn(m, v), T != null && A.push(gl(m, T, y)))), De) break;
            m = m.return;
          }
          0 < A.length && (S = new R(S, D, null, n, C), E.push({ event: S, listeners: A }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (S = e === "mouseover" || e === "pointerover", R = e === "mouseout" || e === "pointerout", S && n !== Qr && (D = n.relatedTarget || n.fromElement) && (Xn(D) || D[tn])) break e;
          if ((R || S) && (S = C.window === C ? C : (S = C.ownerDocument) ? S.defaultView || S.parentWindow : window, R ? (D = n.relatedTarget || n.toElement, R = w, D = D ? Xn(D) : null, D !== null && (De = en(D), D !== De || D.tag !== 5 && D.tag !== 6) && (D = null)) : (R = null, D = w), R !== D)) {
            if (A = Bs, T = "onMouseLeave", v = "onMouseEnter", m = "mouse", (e === "pointerout" || e === "pointerover") && (A = Hs, T = "onPointerLeave", v = "onPointerEnter", m = "pointer"), De = R == null ? S : Cr(R), y = D == null ? S : Cr(D), S = new A(T, m + "leave", R, n, C), S.target = De, S.relatedTarget = y, T = null, Xn(C) === w && (A = new A(v, m + "enter", D, n, C), A.target = y, A.relatedTarget = De, T = A), De = T, R && D) t: {
              for (A = R, v = D, m = 0, y = A; y; y = kr(y)) m++;
              for (y = 0, T = v; T; T = kr(T)) y++;
              for (; 0 < m - y; ) A = kr(A), m--;
              for (; 0 < y - m; ) v = kr(v), y--;
              for (; m--; ) {
                if (A === v || v !== null && A === v.alternate) break t;
                A = kr(A), v = kr(v);
              }
              A = null;
            }
            else A = null;
            R !== null && ga(E, S, R, A, !1), D !== null && De !== null && ga(E, De, D, A, !0);
          }
        }
        e: {
          if (S = w ? Cr(w) : window, R = S.nodeName && S.nodeName.toLowerCase(), R === "select" || R === "input" && S.type === "file") var U = ed;
          else if (Ys(S)) if (Js) U = ld;
          else {
            U = nd;
            var W = td;
          }
          else (R = S.nodeName) && R.toLowerCase() === "input" && (S.type === "checkbox" || S.type === "radio") && (U = rd);
          if (U && (U = U(e, w))) {
            qs(E, U, n, C);
            break e;
          }
          W && W(e, S, w), e === "focusout" && (W = S._wrapperState) && W.controlled && S.type === "number" && An(S, "number", S.value);
        }
        switch (W = w ? Cr(w) : window, e) {
          case "focusin":
            (Ys(W) || W.contentEditable === "true") && (wr = W, ao = w, ml = null);
            break;
          case "focusout":
            ml = ao = wr = null;
            break;
          case "mousedown":
            uo = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            uo = !1, oa(E, n, C);
            break;
          case "selectionchange":
            if (sd) break;
          case "keydown":
          case "keyup":
            oa(E, n, C);
        }
        var Q;
        if (lo) e: {
          switch (e) {
            case "compositionstart":
              var G = "onCompositionStart";
              break e;
            case "compositionend":
              G = "onCompositionEnd";
              break e;
            case "compositionupdate":
              G = "onCompositionUpdate";
              break e;
          }
          G = void 0;
        }
        else xr ? Gs(e, n) && (G = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (G = "onCompositionStart");
        G && (Ws && n.locale !== "ko" && (xr || G !== "onCompositionStart" ? G === "onCompositionEnd" && xr && (Q = bs()) : (wn = C, Ji = "value" in wn ? wn.value : wn.textContent, xr = !0)), W = ri(w, G), 0 < W.length && (G = new Vs(G, e, null, n, C), E.push({ event: G, listeners: W }), Q ? G.data = Q : (Q = Xs(n), Q !== null && (G.data = Q)))), (Q = Xc ? Yc(e, n) : qc(e, n)) && (w = ri(w, "onBeforeInput"), 0 < w.length && (C = new Vs("onBeforeInput", "beforeinput", null, n, C), E.push({ event: C, listeners: w }), C.data = Q));
      }
      ha(E, t);
    });
  }
  function gl(e, t, n) {
    return { instance: e, listener: t, currentTarget: n };
  }
  function ri(e, t) {
    for (var n = t + "Capture", r = []; e !== null; ) {
      var l = e, i = l.stateNode;
      l.tag === 5 && i !== null && (l = i, i = Hn(e, n), i != null && r.unshift(gl(e, i, l)), i = Hn(e, t), i != null && r.push(gl(e, i, l))), e = e.return;
    }
    return r;
  }
  function kr(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5);
    return e || null;
  }
  function ga(e, t, n, r, l) {
    for (var i = t._reactName, o = []; n !== null && n !== r; ) {
      var a = n, f = a.alternate, w = a.stateNode;
      if (f !== null && f === r) break;
      a.tag === 5 && w !== null && (a = w, l ? (f = Hn(n, i), f != null && o.unshift(gl(n, f, a))) : l || (f = Hn(n, i), f != null && o.push(gl(n, f, a)))), n = n.return;
    }
    o.length !== 0 && e.push({ event: t, listeners: o });
  }
  var dd = /\r\n?/g, fd = /\u0000|\uFFFD/g;
  function ya(e) {
    return (typeof e == "string" ? e : "" + e).replace(dd, `
`).replace(fd, "");
  }
  function li(e, t, n) {
    if (t = ya(t), ya(e) !== t && n) throw Error(d(425));
  }
  function ii() {
  }
  var vo = null, go = null;
  function yo(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var xo = typeof setTimeout == "function" ? setTimeout : void 0, pd = typeof clearTimeout == "function" ? clearTimeout : void 0, xa = typeof Promise == "function" ? Promise : void 0, md = typeof queueMicrotask == "function" ? queueMicrotask : typeof xa < "u" ? function(e) {
    return xa.resolve(null).then(e).catch(hd);
  } : xo;
  function hd(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function wo(e, t) {
    var n = t, r = 0;
    do {
      var l = n.nextSibling;
      if (e.removeChild(n), l && l.nodeType === 8) if (n = l.data, n === "/$") {
        if (r === 0) {
          e.removeChild(l), sl(t);
          return;
        }
        r--;
      } else n !== "$" && n !== "$?" && n !== "$!" || r++;
      n = l;
    } while (n);
    sl(t);
  }
  function kn(e) {
    for (; e != null; e = e.nextSibling) {
      var t = e.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (t = e.data, t === "$" || t === "$!" || t === "$?") break;
        if (t === "/$") return null;
      }
    }
    return e;
  }
  function wa(e) {
    e = e.previousSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var n = e.data;
        if (n === "$" || n === "$!" || n === "$?") {
          if (t === 0) return e;
          t--;
        } else n === "/$" && t++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  var Sr = Math.random().toString(36).slice(2), Xt = "__reactFiber$" + Sr, yl = "__reactProps$" + Sr, tn = "__reactContainer$" + Sr, _o = "__reactEvents$" + Sr, vd = "__reactListeners$" + Sr, gd = "__reactHandles$" + Sr;
  function Xn(e) {
    var t = e[Xt];
    if (t) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[tn] || n[Xt]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = wa(e); e !== null; ) {
          if (n = e[Xt]) return n;
          e = wa(e);
        }
        return t;
      }
      e = n, n = e.parentNode;
    }
    return null;
  }
  function xl(e) {
    return e = e[Xt] || e[tn], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
  }
  function Cr(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(d(33));
  }
  function oi(e) {
    return e[yl] || null;
  }
  var ko = [], jr = -1;
  function Sn(e) {
    return { current: e };
  }
  function Ne(e) {
    0 > jr || (e.current = ko[jr], ko[jr] = null, jr--);
  }
  function Se(e, t) {
    jr++, ko[jr] = e.current, e.current = t;
  }
  var Cn = {}, tt = Sn(Cn), pt = Sn(!1), Yn = Cn;
  function Nr(e, t) {
    var n = e.type.contextTypes;
    if (!n) return Cn;
    var r = e.stateNode;
    if (r && r.__reactInternalMemoizedUnmaskedChildContext === t) return r.__reactInternalMemoizedMaskedChildContext;
    var l = {}, i;
    for (i in n) l[i] = t[i];
    return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = l), l;
  }
  function mt(e) {
    return e = e.childContextTypes, e != null;
  }
  function si() {
    Ne(pt), Ne(tt);
  }
  function _a(e, t, n) {
    if (tt.current !== Cn) throw Error(d(168));
    Se(tt, t), Se(pt, n);
  }
  function ka(e, t, n) {
    var r = e.stateNode;
    if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
    r = r.getChildContext();
    for (var l in r) if (!(l in t)) throw Error(d(108, ce(e) || "Unknown", l));
    return $({}, n, r);
  }
  function ai(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || Cn, Yn = tt.current, Se(tt, e), Se(pt, pt.current), !0;
  }
  function Sa(e, t, n) {
    var r = e.stateNode;
    if (!r) throw Error(d(169));
    n ? (e = ka(e, t, Yn), r.__reactInternalMemoizedMergedChildContext = e, Ne(pt), Ne(tt), Se(tt, e)) : Ne(pt), Se(pt, n);
  }
  var nn = null, ui = !1, So = !1;
  function Ca(e) {
    nn === null ? nn = [e] : nn.push(e);
  }
  function yd(e) {
    ui = !0, Ca(e);
  }
  function jn() {
    if (!So && nn !== null) {
      So = !0;
      var e = 0, t = fe;
      try {
        var n = nn;
        for (fe = 1; e < n.length; e++) {
          var r = n[e];
          do
            r = r(!0);
          while (r !== null);
        }
        nn = null, ui = !1;
      } catch (l) {
        throw nn !== null && (nn = nn.slice(e + 1)), Tt(mr, jn), l;
      } finally {
        fe = t, So = !1;
      }
    }
    return null;
  }
  var Er = [], Pr = 0, ci = null, di = 0, zt = [], Lt = 0, qn = null, rn = 1, ln = "";
  function Jn(e, t) {
    Er[Pr++] = di, Er[Pr++] = ci, ci = e, di = t;
  }
  function ja(e, t, n) {
    zt[Lt++] = rn, zt[Lt++] = ln, zt[Lt++] = qn, qn = e;
    var r = rn;
    e = ln;
    var l = 32 - _(r) - 1;
    r &= ~(1 << l), n += 1;
    var i = 32 - _(t) + l;
    if (30 < i) {
      var o = l - l % 5;
      i = (r & (1 << o) - 1).toString(32), r >>= o, l -= o, rn = 1 << 32 - _(t) + l | n << l | r, ln = i + e;
    } else rn = 1 << i | n << l | r, ln = e;
  }
  function Co(e) {
    e.return !== null && (Jn(e, 1), ja(e, 1, 0));
  }
  function jo(e) {
    for (; e === ci; ) ci = Er[--Pr], Er[Pr] = null, di = Er[--Pr], Er[Pr] = null;
    for (; e === qn; ) qn = zt[--Lt], zt[Lt] = null, ln = zt[--Lt], zt[Lt] = null, rn = zt[--Lt], zt[Lt] = null;
  }
  var jt = null, Nt = null, Ee = !1, bt = null;
  function Na(e, t) {
    var n = Mt(5, null, null, 0);
    n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
  }
  function Ea(e, t) {
    switch (e.tag) {
      case 5:
        var n = e.type;
        return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, jt = e, Nt = kn(t.firstChild), !0) : !1;
      case 6:
        return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, jt = e, Nt = null, !0) : !1;
      case 13:
        return t = t.nodeType !== 8 ? null : t, t !== null ? (n = qn !== null ? { id: rn, overflow: ln } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = Mt(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, jt = e, Nt = null, !0) : !1;
      default:
        return !1;
    }
  }
  function No(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
  }
  function Eo(e) {
    if (Ee) {
      var t = Nt;
      if (t) {
        var n = t;
        if (!Ea(e, t)) {
          if (No(e)) throw Error(d(418));
          t = kn(n.nextSibling);
          var r = jt;
          t && Ea(e, t) ? Na(r, n) : (e.flags = e.flags & -4097 | 2, Ee = !1, jt = e);
        }
      } else {
        if (No(e)) throw Error(d(418));
        e.flags = e.flags & -4097 | 2, Ee = !1, jt = e;
      }
    }
  }
  function Pa(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
    jt = e;
  }
  function fi(e) {
    if (e !== jt) return !1;
    if (!Ee) return Pa(e), Ee = !0, !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !yo(e.type, e.memoizedProps)), t && (t = Nt)) {
      if (No(e)) throw Ta(), Error(d(418));
      for (; t; ) Na(e, t), t = kn(t.nextSibling);
    }
    if (Pa(e), e.tag === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(d(317));
      e: {
        for (e = e.nextSibling, t = 0; e; ) {
          if (e.nodeType === 8) {
            var n = e.data;
            if (n === "/$") {
              if (t === 0) {
                Nt = kn(e.nextSibling);
                break e;
              }
              t--;
            } else n !== "$" && n !== "$!" && n !== "$?" || t++;
          }
          e = e.nextSibling;
        }
        Nt = null;
      }
    } else Nt = jt ? kn(e.stateNode.nextSibling) : null;
    return !0;
  }
  function Ta() {
    for (var e = Nt; e; ) e = kn(e.nextSibling);
  }
  function Tr() {
    Nt = jt = null, Ee = !1;
  }
  function Po(e) {
    bt === null ? bt = [e] : bt.push(e);
  }
  var xd = Me.ReactCurrentBatchConfig;
  function wl(e, t, n) {
    if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
      if (n._owner) {
        if (n = n._owner, n) {
          if (n.tag !== 1) throw Error(d(309));
          var r = n.stateNode;
        }
        if (!r) throw Error(d(147, e));
        var l = r, i = "" + e;
        return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === i ? t.ref : (t = function(o) {
          var a = l.refs;
          o === null ? delete a[i] : a[i] = o;
        }, t._stringRef = i, t);
      }
      if (typeof e != "string") throw Error(d(284));
      if (!n._owner) throw Error(d(290, e));
    }
    return e;
  }
  function pi(e, t) {
    throw e = Object.prototype.toString.call(t), Error(d(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
  }
  function za(e) {
    var t = e._init;
    return t(e._payload);
  }
  function La(e) {
    function t(v, m) {
      if (e) {
        var y = v.deletions;
        y === null ? (v.deletions = [m], v.flags |= 16) : y.push(m);
      }
    }
    function n(v, m) {
      if (!e) return null;
      for (; m !== null; ) t(v, m), m = m.sibling;
      return null;
    }
    function r(v, m) {
      for (v = /* @__PURE__ */ new Map(); m !== null; ) m.key !== null ? v.set(m.key, m) : v.set(m.index, m), m = m.sibling;
      return v;
    }
    function l(v, m) {
      return v = On(v, m), v.index = 0, v.sibling = null, v;
    }
    function i(v, m, y) {
      return v.index = y, e ? (y = v.alternate, y !== null ? (y = y.index, y < m ? (v.flags |= 2, m) : y) : (v.flags |= 2, m)) : (v.flags |= 1048576, m);
    }
    function o(v) {
      return e && v.alternate === null && (v.flags |= 2), v;
    }
    function a(v, m, y, T) {
      return m === null || m.tag !== 6 ? (m = xs(y, v.mode, T), m.return = v, m) : (m = l(m, y), m.return = v, m);
    }
    function f(v, m, y, T) {
      var U = y.type;
      return U === Fe ? C(v, m, y.props.children, T, y.key) : m !== null && (m.elementType === U || typeof U == "object" && U !== null && U.$$typeof === Ge && za(U) === m.type) ? (T = l(m, y.props), T.ref = wl(v, m, y), T.return = v, T) : (T = Di(y.type, y.key, y.props, null, v.mode, T), T.ref = wl(v, m, y), T.return = v, T);
    }
    function w(v, m, y, T) {
      return m === null || m.tag !== 4 || m.stateNode.containerInfo !== y.containerInfo || m.stateNode.implementation !== y.implementation ? (m = ws(y, v.mode, T), m.return = v, m) : (m = l(m, y.children || []), m.return = v, m);
    }
    function C(v, m, y, T, U) {
      return m === null || m.tag !== 7 ? (m = or(y, v.mode, T, U), m.return = v, m) : (m = l(m, y), m.return = v, m);
    }
    function E(v, m, y) {
      if (typeof m == "string" && m !== "" || typeof m == "number") return m = xs("" + m, v.mode, y), m.return = v, m;
      if (typeof m == "object" && m !== null) {
        switch (m.$$typeof) {
          case Je:
            return y = Di(m.type, m.key, m.props, null, v.mode, y), y.ref = wl(v, null, m), y.return = v, y;
          case Re:
            return m = ws(m, v.mode, y), m.return = v, m;
          case Ge:
            var T = m._init;
            return E(v, T(m._payload), y);
        }
        if (dn(m) || V(m)) return m = or(m, v.mode, y, null), m.return = v, m;
        pi(v, m);
      }
      return null;
    }
    function S(v, m, y, T) {
      var U = m !== null ? m.key : null;
      if (typeof y == "string" && y !== "" || typeof y == "number") return U !== null ? null : a(v, m, "" + y, T);
      if (typeof y == "object" && y !== null) {
        switch (y.$$typeof) {
          case Je:
            return y.key === U ? f(v, m, y, T) : null;
          case Re:
            return y.key === U ? w(v, m, y, T) : null;
          case Ge:
            return U = y._init, S(
              v,
              m,
              U(y._payload),
              T
            );
        }
        if (dn(y) || V(y)) return U !== null ? null : C(v, m, y, T, null);
        pi(v, y);
      }
      return null;
    }
    function R(v, m, y, T, U) {
      if (typeof T == "string" && T !== "" || typeof T == "number") return v = v.get(y) || null, a(m, v, "" + T, U);
      if (typeof T == "object" && T !== null) {
        switch (T.$$typeof) {
          case Je:
            return v = v.get(T.key === null ? y : T.key) || null, f(m, v, T, U);
          case Re:
            return v = v.get(T.key === null ? y : T.key) || null, w(m, v, T, U);
          case Ge:
            var W = T._init;
            return R(v, m, y, W(T._payload), U);
        }
        if (dn(T) || V(T)) return v = v.get(y) || null, C(m, v, T, U, null);
        pi(m, T);
      }
      return null;
    }
    function D(v, m, y, T) {
      for (var U = null, W = null, Q = m, G = m = 0, Ke = null; Q !== null && G < y.length; G++) {
        Q.index > G ? (Ke = Q, Q = null) : Ke = Q.sibling;
        var he = S(v, Q, y[G], T);
        if (he === null) {
          Q === null && (Q = Ke);
          break;
        }
        e && Q && he.alternate === null && t(v, Q), m = i(he, m, G), W === null ? U = he : W.sibling = he, W = he, Q = Ke;
      }
      if (G === y.length) return n(v, Q), Ee && Jn(v, G), U;
      if (Q === null) {
        for (; G < y.length; G++) Q = E(v, y[G], T), Q !== null && (m = i(Q, m, G), W === null ? U = Q : W.sibling = Q, W = Q);
        return Ee && Jn(v, G), U;
      }
      for (Q = r(v, Q); G < y.length; G++) Ke = R(Q, v, G, y[G], T), Ke !== null && (e && Ke.alternate !== null && Q.delete(Ke.key === null ? G : Ke.key), m = i(Ke, m, G), W === null ? U = Ke : W.sibling = Ke, W = Ke);
      return e && Q.forEach(function($n) {
        return t(v, $n);
      }), Ee && Jn(v, G), U;
    }
    function A(v, m, y, T) {
      var U = V(y);
      if (typeof U != "function") throw Error(d(150));
      if (y = U.call(y), y == null) throw Error(d(151));
      for (var W = U = null, Q = m, G = m = 0, Ke = null, he = y.next(); Q !== null && !he.done; G++, he = y.next()) {
        Q.index > G ? (Ke = Q, Q = null) : Ke = Q.sibling;
        var $n = S(v, Q, he.value, T);
        if ($n === null) {
          Q === null && (Q = Ke);
          break;
        }
        e && Q && $n.alternate === null && t(v, Q), m = i($n, m, G), W === null ? U = $n : W.sibling = $n, W = $n, Q = Ke;
      }
      if (he.done) return n(
        v,
        Q
      ), Ee && Jn(v, G), U;
      if (Q === null) {
        for (; !he.done; G++, he = y.next()) he = E(v, he.value, T), he !== null && (m = i(he, m, G), W === null ? U = he : W.sibling = he, W = he);
        return Ee && Jn(v, G), U;
      }
      for (Q = r(v, Q); !he.done; G++, he = y.next()) he = R(Q, v, G, he.value, T), he !== null && (e && he.alternate !== null && Q.delete(he.key === null ? G : he.key), m = i(he, m, G), W === null ? U = he : W.sibling = he, W = he);
      return e && Q.forEach(function(Jd) {
        return t(v, Jd);
      }), Ee && Jn(v, G), U;
    }
    function De(v, m, y, T) {
      if (typeof y == "object" && y !== null && y.type === Fe && y.key === null && (y = y.props.children), typeof y == "object" && y !== null) {
        switch (y.$$typeof) {
          case Je:
            e: {
              for (var U = y.key, W = m; W !== null; ) {
                if (W.key === U) {
                  if (U = y.type, U === Fe) {
                    if (W.tag === 7) {
                      n(v, W.sibling), m = l(W, y.props.children), m.return = v, v = m;
                      break e;
                    }
                  } else if (W.elementType === U || typeof U == "object" && U !== null && U.$$typeof === Ge && za(U) === W.type) {
                    n(v, W.sibling), m = l(W, y.props), m.ref = wl(v, W, y), m.return = v, v = m;
                    break e;
                  }
                  n(v, W);
                  break;
                } else t(v, W);
                W = W.sibling;
              }
              y.type === Fe ? (m = or(y.props.children, v.mode, T, y.key), m.return = v, v = m) : (T = Di(y.type, y.key, y.props, null, v.mode, T), T.ref = wl(v, m, y), T.return = v, v = T);
            }
            return o(v);
          case Re:
            e: {
              for (W = y.key; m !== null; ) {
                if (m.key === W) if (m.tag === 4 && m.stateNode.containerInfo === y.containerInfo && m.stateNode.implementation === y.implementation) {
                  n(v, m.sibling), m = l(m, y.children || []), m.return = v, v = m;
                  break e;
                } else {
                  n(v, m);
                  break;
                }
                else t(v, m);
                m = m.sibling;
              }
              m = ws(y, v.mode, T), m.return = v, v = m;
            }
            return o(v);
          case Ge:
            return W = y._init, De(v, m, W(y._payload), T);
        }
        if (dn(y)) return D(v, m, y, T);
        if (V(y)) return A(v, m, y, T);
        pi(v, y);
      }
      return typeof y == "string" && y !== "" || typeof y == "number" ? (y = "" + y, m !== null && m.tag === 6 ? (n(v, m.sibling), m = l(m, y), m.return = v, v = m) : (n(v, m), m = xs(y, v.mode, T), m.return = v, v = m), o(v)) : n(v, m);
    }
    return De;
  }
  var zr = La(!0), Ra = La(!1), mi = Sn(null), hi = null, Lr = null, To = null;
  function zo() {
    To = Lr = hi = null;
  }
  function Lo(e) {
    var t = mi.current;
    Ne(mi), e._currentValue = t;
  }
  function Ro(e, t, n) {
    for (; e !== null; ) {
      var r = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function Rr(e, t) {
    hi = e, To = Lr = null, e = e.dependencies, e !== null && e.firstContext !== null && ((e.lanes & t) !== 0 && (ht = !0), e.firstContext = null);
  }
  function Rt(e) {
    var t = e._currentValue;
    if (To !== e) if (e = { context: e, memoizedValue: t, next: null }, Lr === null) {
      if (hi === null) throw Error(d(308));
      Lr = e, hi.dependencies = { lanes: 0, firstContext: e };
    } else Lr = Lr.next = e;
    return t;
  }
  var Zn = null;
  function Oo(e) {
    Zn === null ? Zn = [e] : Zn.push(e);
  }
  function Oa(e, t, n, r) {
    var l = t.interleaved;
    return l === null ? (n.next = n, Oo(t)) : (n.next = l.next, l.next = n), t.interleaved = n, on(e, r);
  }
  function on(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
    return n.tag === 3 ? n.stateNode : null;
  }
  var Nn = !1;
  function $o(e) {
    e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function $a(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
  }
  function sn(e, t) {
    return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function En(e, t, n) {
    var r = e.updateQueue;
    if (r === null) return null;
    if (r = r.shared, (pe & 2) !== 0) {
      var l = r.pending;
      return l === null ? t.next = t : (t.next = l.next, l.next = t), r.pending = t, on(e, n);
    }
    return l = r.interleaved, l === null ? (t.next = t, Oo(r)) : (t.next = l.next, l.next = t), r.interleaved = t, on(e, n);
  }
  function vi(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
      var r = t.lanes;
      r &= e.pendingLanes, n |= r, t.lanes = n, hn(e, n);
    }
  }
  function Ma(e, t) {
    var n = e.updateQueue, r = e.alternate;
    if (r !== null && (r = r.updateQueue, n === r)) {
      var l = null, i = null;
      if (n = n.firstBaseUpdate, n !== null) {
        do {
          var o = { eventTime: n.eventTime, lane: n.lane, tag: n.tag, payload: n.payload, callback: n.callback, next: null };
          i === null ? l = i = o : i = i.next = o, n = n.next;
        } while (n !== null);
        i === null ? l = i = t : i = i.next = t;
      } else l = i = t;
      n = { baseState: r.baseState, firstBaseUpdate: l, lastBaseUpdate: i, shared: r.shared, effects: r.effects }, e.updateQueue = n;
      return;
    }
    e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
  }
  function gi(e, t, n, r) {
    var l = e.updateQueue;
    Nn = !1;
    var i = l.firstBaseUpdate, o = l.lastBaseUpdate, a = l.shared.pending;
    if (a !== null) {
      l.shared.pending = null;
      var f = a, w = f.next;
      f.next = null, o === null ? i = w : o.next = w, o = f;
      var C = e.alternate;
      C !== null && (C = C.updateQueue, a = C.lastBaseUpdate, a !== o && (a === null ? C.firstBaseUpdate = w : a.next = w, C.lastBaseUpdate = f));
    }
    if (i !== null) {
      var E = l.baseState;
      o = 0, C = w = f = null, a = i;
      do {
        var S = a.lane, R = a.eventTime;
        if ((r & S) === S) {
          C !== null && (C = C.next = {
            eventTime: R,
            lane: 0,
            tag: a.tag,
            payload: a.payload,
            callback: a.callback,
            next: null
          });
          e: {
            var D = e, A = a;
            switch (S = t, R = n, A.tag) {
              case 1:
                if (D = A.payload, typeof D == "function") {
                  E = D.call(R, E, S);
                  break e;
                }
                E = D;
                break e;
              case 3:
                D.flags = D.flags & -65537 | 128;
              case 0:
                if (D = A.payload, S = typeof D == "function" ? D.call(R, E, S) : D, S == null) break e;
                E = $({}, E, S);
                break e;
              case 2:
                Nn = !0;
            }
          }
          a.callback !== null && a.lane !== 0 && (e.flags |= 64, S = l.effects, S === null ? l.effects = [a] : S.push(a));
        } else R = { eventTime: R, lane: S, tag: a.tag, payload: a.payload, callback: a.callback, next: null }, C === null ? (w = C = R, f = E) : C = C.next = R, o |= S;
        if (a = a.next, a === null) {
          if (a = l.shared.pending, a === null) break;
          S = a, a = S.next, S.next = null, l.lastBaseUpdate = S, l.shared.pending = null;
        }
      } while (!0);
      if (C === null && (f = E), l.baseState = f, l.firstBaseUpdate = w, l.lastBaseUpdate = C, t = l.shared.interleaved, t !== null) {
        l = t;
        do
          o |= l.lane, l = l.next;
        while (l !== t);
      } else i === null && (l.shared.lanes = 0);
      nr |= o, e.lanes = o, e.memoizedState = E;
    }
  }
  function Ia(e, t, n) {
    if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
      var r = e[t], l = r.callback;
      if (l !== null) {
        if (r.callback = null, r = n, typeof l != "function") throw Error(d(191, l));
        l.call(r);
      }
    }
  }
  var _l = {}, Yt = Sn(_l), kl = Sn(_l), Sl = Sn(_l);
  function er(e) {
    if (e === _l) throw Error(d(174));
    return e;
  }
  function Mo(e, t) {
    switch (Se(Sl, t), Se(kl, e), Se(Yt, _l), e = t.nodeType, e) {
      case 9:
      case 11:
        t = (t = t.documentElement) ? t.namespaceURI : fn(null, "");
        break;
      default:
        e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = fn(t, e);
    }
    Ne(Yt), Se(Yt, t);
  }
  function Or() {
    Ne(Yt), Ne(kl), Ne(Sl);
  }
  function Da(e) {
    er(Sl.current);
    var t = er(Yt.current), n = fn(t, e.type);
    t !== n && (Se(kl, e), Se(Yt, n));
  }
  function Io(e) {
    kl.current === e && (Ne(Yt), Ne(kl));
  }
  var ze = Sn(0);
  function yi(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var n = t.memoizedState;
        if (n !== null && (n = n.dehydrated, n === null || n.data === "$?" || n.data === "$!")) return t;
      } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        t.child.return = t, t = t.child;
        continue;
      }
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return null;
        t = t.return;
      }
      t.sibling.return = t.return, t = t.sibling;
    }
    return null;
  }
  var Do = [];
  function Fo() {
    for (var e = 0; e < Do.length; e++) Do[e]._workInProgressVersionPrimary = null;
    Do.length = 0;
  }
  var xi = Me.ReactCurrentDispatcher, Ao = Me.ReactCurrentBatchConfig, tr = 0, Le = null, be = null, We = null, wi = !1, Cl = !1, jl = 0, wd = 0;
  function nt() {
    throw Error(d(321));
  }
  function bo(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++) if (!At(e[n], t[n])) return !1;
    return !0;
  }
  function Uo(e, t, n, r, l, i) {
    if (tr = i, Le = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, xi.current = e === null || e.memoizedState === null ? Cd : jd, e = n(r, l), Cl) {
      i = 0;
      do {
        if (Cl = !1, jl = 0, 25 <= i) throw Error(d(301));
        i += 1, We = be = null, t.updateQueue = null, xi.current = Nd, e = n(r, l);
      } while (Cl);
    }
    if (xi.current = Si, t = be !== null && be.next !== null, tr = 0, We = be = Le = null, wi = !1, t) throw Error(d(300));
    return e;
  }
  function Bo() {
    var e = jl !== 0;
    return jl = 0, e;
  }
  function qt() {
    var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return We === null ? Le.memoizedState = We = e : We = We.next = e, We;
  }
  function Ot() {
    if (be === null) {
      var e = Le.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = be.next;
    var t = We === null ? Le.memoizedState : We.next;
    if (t !== null) We = t, be = e;
    else {
      if (e === null) throw Error(d(310));
      be = e, e = { memoizedState: be.memoizedState, baseState: be.baseState, baseQueue: be.baseQueue, queue: be.queue, next: null }, We === null ? Le.memoizedState = We = e : We = We.next = e;
    }
    return We;
  }
  function Nl(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Vo(e) {
    var t = Ot(), n = t.queue;
    if (n === null) throw Error(d(311));
    n.lastRenderedReducer = e;
    var r = be, l = r.baseQueue, i = n.pending;
    if (i !== null) {
      if (l !== null) {
        var o = l.next;
        l.next = i.next, i.next = o;
      }
      r.baseQueue = l = i, n.pending = null;
    }
    if (l !== null) {
      i = l.next, r = r.baseState;
      var a = o = null, f = null, w = i;
      do {
        var C = w.lane;
        if ((tr & C) === C) f !== null && (f = f.next = { lane: 0, action: w.action, hasEagerState: w.hasEagerState, eagerState: w.eagerState, next: null }), r = w.hasEagerState ? w.eagerState : e(r, w.action);
        else {
          var E = {
            lane: C,
            action: w.action,
            hasEagerState: w.hasEagerState,
            eagerState: w.eagerState,
            next: null
          };
          f === null ? (a = f = E, o = r) : f = f.next = E, Le.lanes |= C, nr |= C;
        }
        w = w.next;
      } while (w !== null && w !== i);
      f === null ? o = r : f.next = a, At(r, t.memoizedState) || (ht = !0), t.memoizedState = r, t.baseState = o, t.baseQueue = f, n.lastRenderedState = r;
    }
    if (e = n.interleaved, e !== null) {
      l = e;
      do
        i = l.lane, Le.lanes |= i, nr |= i, l = l.next;
      while (l !== e);
    } else l === null && (n.lanes = 0);
    return [t.memoizedState, n.dispatch];
  }
  function Ho(e) {
    var t = Ot(), n = t.queue;
    if (n === null) throw Error(d(311));
    n.lastRenderedReducer = e;
    var r = n.dispatch, l = n.pending, i = t.memoizedState;
    if (l !== null) {
      n.pending = null;
      var o = l = l.next;
      do
        i = e(i, o.action), o = o.next;
      while (o !== l);
      At(i, t.memoizedState) || (ht = !0), t.memoizedState = i, t.baseQueue === null && (t.baseState = i), n.lastRenderedState = i;
    }
    return [i, r];
  }
  function Fa() {
  }
  function Aa(e, t) {
    var n = Le, r = Ot(), l = t(), i = !At(r.memoizedState, l);
    if (i && (r.memoizedState = l, ht = !0), r = r.queue, Wo(Ba.bind(null, n, r, e), [e]), r.getSnapshot !== t || i || We !== null && We.memoizedState.tag & 1) {
      if (n.flags |= 2048, El(9, Ua.bind(null, n, r, l, t), void 0, null), Qe === null) throw Error(d(349));
      (tr & 30) !== 0 || ba(n, t, l);
    }
    return l;
  }
  function ba(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = Le.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, Le.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function Ua(e, t, n, r) {
    t.value = n, t.getSnapshot = r, Va(t) && Ha(e);
  }
  function Ba(e, t, n) {
    return n(function() {
      Va(t) && Ha(e);
    });
  }
  function Va(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !At(e, n);
    } catch {
      return !0;
    }
  }
  function Ha(e) {
    var t = on(e, 1);
    t !== null && Ht(t, e, 1, -1);
  }
  function Wa(e) {
    var t = qt();
    return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Nl, lastRenderedState: e }, t.queue = e, e = e.dispatch = Sd.bind(null, Le, e), [t.memoizedState, e];
  }
  function El(e, t, n, r) {
    return e = { tag: e, create: t, destroy: n, deps: r, next: null }, t = Le.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, Le.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e;
  }
  function Qa() {
    return Ot().memoizedState;
  }
  function _i(e, t, n, r) {
    var l = qt();
    Le.flags |= e, l.memoizedState = El(1 | t, n, void 0, r === void 0 ? null : r);
  }
  function ki(e, t, n, r) {
    var l = Ot();
    r = r === void 0 ? null : r;
    var i = void 0;
    if (be !== null) {
      var o = be.memoizedState;
      if (i = o.destroy, r !== null && bo(r, o.deps)) {
        l.memoizedState = El(t, n, i, r);
        return;
      }
    }
    Le.flags |= e, l.memoizedState = El(1 | t, n, i, r);
  }
  function Ka(e, t) {
    return _i(8390656, 8, e, t);
  }
  function Wo(e, t) {
    return ki(2048, 8, e, t);
  }
  function Ga(e, t) {
    return ki(4, 2, e, t);
  }
  function Xa(e, t) {
    return ki(4, 4, e, t);
  }
  function Ya(e, t) {
    if (typeof t == "function") return e = e(), t(e), function() {
      t(null);
    };
    if (t != null) return e = e(), t.current = e, function() {
      t.current = null;
    };
  }
  function qa(e, t, n) {
    return n = n != null ? n.concat([e]) : null, ki(4, 4, Ya.bind(null, t, e), n);
  }
  function Qo() {
  }
  function Ja(e, t) {
    var n = Ot();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && bo(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
  }
  function Za(e, t) {
    var n = Ot();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && bo(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e);
  }
  function eu(e, t, n) {
    return (tr & 21) === 0 ? (e.baseState && (e.baseState = !1, ht = !0), e.memoizedState = n) : (At(n, t) || (n = Ie(), Le.lanes |= n, nr |= n, e.baseState = !0), t);
  }
  function _d(e, t) {
    var n = fe;
    fe = n !== 0 && 4 > n ? n : 4, e(!0);
    var r = Ao.transition;
    Ao.transition = {};
    try {
      e(!1), t();
    } finally {
      fe = n, Ao.transition = r;
    }
  }
  function tu() {
    return Ot().memoizedState;
  }
  function kd(e, t, n) {
    var r = Ln(e);
    if (n = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null }, nu(e)) ru(t, n);
    else if (n = Oa(e, t, n, r), n !== null) {
      var l = ut();
      Ht(n, e, r, l), lu(n, t, r);
    }
  }
  function Sd(e, t, n) {
    var r = Ln(e), l = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
    if (nu(e)) ru(t, l);
    else {
      var i = e.alternate;
      if (e.lanes === 0 && (i === null || i.lanes === 0) && (i = t.lastRenderedReducer, i !== null)) try {
        var o = t.lastRenderedState, a = i(o, n);
        if (l.hasEagerState = !0, l.eagerState = a, At(a, o)) {
          var f = t.interleaved;
          f === null ? (l.next = l, Oo(t)) : (l.next = f.next, f.next = l), t.interleaved = l;
          return;
        }
      } catch {
      } finally {
      }
      n = Oa(e, t, l, r), n !== null && (l = ut(), Ht(n, e, r, l), lu(n, t, r));
    }
  }
  function nu(e) {
    var t = e.alternate;
    return e === Le || t !== null && t === Le;
  }
  function ru(e, t) {
    Cl = wi = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function lu(e, t, n) {
    if ((n & 4194240) !== 0) {
      var r = t.lanes;
      r &= e.pendingLanes, n |= r, t.lanes = n, hn(e, n);
    }
  }
  var Si = { readContext: Rt, useCallback: nt, useContext: nt, useEffect: nt, useImperativeHandle: nt, useInsertionEffect: nt, useLayoutEffect: nt, useMemo: nt, useReducer: nt, useRef: nt, useState: nt, useDebugValue: nt, useDeferredValue: nt, useTransition: nt, useMutableSource: nt, useSyncExternalStore: nt, useId: nt, unstable_isNewReconciler: !1 }, Cd = { readContext: Rt, useCallback: function(e, t) {
    return qt().memoizedState = [e, t === void 0 ? null : t], e;
  }, useContext: Rt, useEffect: Ka, useImperativeHandle: function(e, t, n) {
    return n = n != null ? n.concat([e]) : null, _i(
      4194308,
      4,
      Ya.bind(null, t, e),
      n
    );
  }, useLayoutEffect: function(e, t) {
    return _i(4194308, 4, e, t);
  }, useInsertionEffect: function(e, t) {
    return _i(4, 2, e, t);
  }, useMemo: function(e, t) {
    var n = qt();
    return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
  }, useReducer: function(e, t, n) {
    var r = qt();
    return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, r.queue = e, e = e.dispatch = kd.bind(null, Le, e), [r.memoizedState, e];
  }, useRef: function(e) {
    var t = qt();
    return e = { current: e }, t.memoizedState = e;
  }, useState: Wa, useDebugValue: Qo, useDeferredValue: function(e) {
    return qt().memoizedState = e;
  }, useTransition: function() {
    var e = Wa(!1), t = e[0];
    return e = _d.bind(null, e[1]), qt().memoizedState = e, [t, e];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(e, t, n) {
    var r = Le, l = qt();
    if (Ee) {
      if (n === void 0) throw Error(d(407));
      n = n();
    } else {
      if (n = t(), Qe === null) throw Error(d(349));
      (tr & 30) !== 0 || ba(r, t, n);
    }
    l.memoizedState = n;
    var i = { value: n, getSnapshot: t };
    return l.queue = i, Ka(Ba.bind(
      null,
      r,
      i,
      e
    ), [e]), r.flags |= 2048, El(9, Ua.bind(null, r, i, n, t), void 0, null), n;
  }, useId: function() {
    var e = qt(), t = Qe.identifierPrefix;
    if (Ee) {
      var n = ln, r = rn;
      n = (r & ~(1 << 32 - _(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = jl++, 0 < n && (t += "H" + n.toString(32)), t += ":";
    } else n = wd++, t = ":" + t + "r" + n.toString(32) + ":";
    return e.memoizedState = t;
  }, unstable_isNewReconciler: !1 }, jd = {
    readContext: Rt,
    useCallback: Ja,
    useContext: Rt,
    useEffect: Wo,
    useImperativeHandle: qa,
    useInsertionEffect: Ga,
    useLayoutEffect: Xa,
    useMemo: Za,
    useReducer: Vo,
    useRef: Qa,
    useState: function() {
      return Vo(Nl);
    },
    useDebugValue: Qo,
    useDeferredValue: function(e) {
      var t = Ot();
      return eu(t, be.memoizedState, e);
    },
    useTransition: function() {
      var e = Vo(Nl)[0], t = Ot().memoizedState;
      return [e, t];
    },
    useMutableSource: Fa,
    useSyncExternalStore: Aa,
    useId: tu,
    unstable_isNewReconciler: !1
  }, Nd = { readContext: Rt, useCallback: Ja, useContext: Rt, useEffect: Wo, useImperativeHandle: qa, useInsertionEffect: Ga, useLayoutEffect: Xa, useMemo: Za, useReducer: Ho, useRef: Qa, useState: function() {
    return Ho(Nl);
  }, useDebugValue: Qo, useDeferredValue: function(e) {
    var t = Ot();
    return be === null ? t.memoizedState = e : eu(t, be.memoizedState, e);
  }, useTransition: function() {
    var e = Ho(Nl)[0], t = Ot().memoizedState;
    return [e, t];
  }, useMutableSource: Fa, useSyncExternalStore: Aa, useId: tu, unstable_isNewReconciler: !1 };
  function Ut(e, t) {
    if (e && e.defaultProps) {
      t = $({}, t), e = e.defaultProps;
      for (var n in e) t[n] === void 0 && (t[n] = e[n]);
      return t;
    }
    return t;
  }
  function Ko(e, t, n, r) {
    t = e.memoizedState, n = n(r, t), n = n == null ? t : $({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var Ci = { isMounted: function(e) {
    return (e = e._reactInternals) ? en(e) === e : !1;
  }, enqueueSetState: function(e, t, n) {
    e = e._reactInternals;
    var r = ut(), l = Ln(e), i = sn(r, l);
    i.payload = t, n != null && (i.callback = n), t = En(e, i, l), t !== null && (Ht(t, e, l, r), vi(t, e, l));
  }, enqueueReplaceState: function(e, t, n) {
    e = e._reactInternals;
    var r = ut(), l = Ln(e), i = sn(r, l);
    i.tag = 1, i.payload = t, n != null && (i.callback = n), t = En(e, i, l), t !== null && (Ht(t, e, l, r), vi(t, e, l));
  }, enqueueForceUpdate: function(e, t) {
    e = e._reactInternals;
    var n = ut(), r = Ln(e), l = sn(n, r);
    l.tag = 2, t != null && (l.callback = t), t = En(e, l, r), t !== null && (Ht(t, e, r, n), vi(t, e, r));
  } };
  function iu(e, t, n, r, l, i, o) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, i, o) : t.prototype && t.prototype.isPureReactComponent ? !pl(n, r) || !pl(l, i) : !0;
  }
  function ou(e, t, n) {
    var r = !1, l = Cn, i = t.contextType;
    return typeof i == "object" && i !== null ? i = Rt(i) : (l = mt(t) ? Yn : tt.current, r = t.contextTypes, i = (r = r != null) ? Nr(e, l) : Cn), t = new t(n, i), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = Ci, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = l, e.__reactInternalMemoizedMaskedChildContext = i), t;
  }
  function su(e, t, n, r) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && Ci.enqueueReplaceState(t, t.state, null);
  }
  function Go(e, t, n, r) {
    var l = e.stateNode;
    l.props = n, l.state = e.memoizedState, l.refs = {}, $o(e);
    var i = t.contextType;
    typeof i == "object" && i !== null ? l.context = Rt(i) : (i = mt(t) ? Yn : tt.current, l.context = Nr(e, i)), l.state = e.memoizedState, i = t.getDerivedStateFromProps, typeof i == "function" && (Ko(e, t, i, n), l.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof l.getSnapshotBeforeUpdate == "function" || typeof l.UNSAFE_componentWillMount != "function" && typeof l.componentWillMount != "function" || (t = l.state, typeof l.componentWillMount == "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount == "function" && l.UNSAFE_componentWillMount(), t !== l.state && Ci.enqueueReplaceState(l, l.state, null), gi(e, n, l, r), l.state = e.memoizedState), typeof l.componentDidMount == "function" && (e.flags |= 4194308);
  }
  function $r(e, t) {
    try {
      var n = "", r = t;
      do
        n += le(r), r = r.return;
      while (r);
      var l = n;
    } catch (i) {
      l = `
Error generating stack: ` + i.message + `
` + i.stack;
    }
    return { value: e, source: t, stack: l, digest: null };
  }
  function Xo(e, t, n) {
    return { value: e, source: null, stack: n ?? null, digest: t ?? null };
  }
  function Yo(e, t) {
    try {
      console.error(t.value);
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  var Ed = typeof WeakMap == "function" ? WeakMap : Map;
  function au(e, t, n) {
    n = sn(-1, n), n.tag = 3, n.payload = { element: null };
    var r = t.value;
    return n.callback = function() {
      Li || (Li = !0, ds = r), Yo(e, t);
    }, n;
  }
  function uu(e, t, n) {
    n = sn(-1, n), n.tag = 3;
    var r = e.type.getDerivedStateFromError;
    if (typeof r == "function") {
      var l = t.value;
      n.payload = function() {
        return r(l);
      }, n.callback = function() {
        Yo(e, t);
      };
    }
    var i = e.stateNode;
    return i !== null && typeof i.componentDidCatch == "function" && (n.callback = function() {
      Yo(e, t), typeof r != "function" && (Tn === null ? Tn = /* @__PURE__ */ new Set([this]) : Tn.add(this));
      var o = t.stack;
      this.componentDidCatch(t.value, { componentStack: o !== null ? o : "" });
    }), n;
  }
  function cu(e, t, n) {
    var r = e.pingCache;
    if (r === null) {
      r = e.pingCache = new Ed();
      var l = /* @__PURE__ */ new Set();
      r.set(t, l);
    } else l = r.get(t), l === void 0 && (l = /* @__PURE__ */ new Set(), r.set(t, l));
    l.has(n) || (l.add(n), e = Ud.bind(null, e, t, n), t.then(e, e));
  }
  function du(e) {
    do {
      var t;
      if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function fu(e, t, n, r, l) {
    return (e.mode & 1) === 0 ? (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = sn(-1, 1), t.tag = 2, En(n, t, 1))), n.lanes |= 1), e) : (e.flags |= 65536, e.lanes = l, e);
  }
  var Pd = Me.ReactCurrentOwner, ht = !1;
  function at(e, t, n, r) {
    t.child = e === null ? Ra(t, null, n, r) : zr(t, e.child, n, r);
  }
  function pu(e, t, n, r, l) {
    n = n.render;
    var i = t.ref;
    return Rr(t, l), r = Uo(e, t, n, r, i, l), n = Bo(), e !== null && !ht ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, an(e, t, l)) : (Ee && n && Co(t), t.flags |= 1, at(e, t, r, l), t.child);
  }
  function mu(e, t, n, r, l) {
    if (e === null) {
      var i = n.type;
      return typeof i == "function" && !ys(i) && i.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = i, hu(e, t, i, r, l)) : (e = Di(n.type, null, r, t, t.mode, l), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (i = e.child, (e.lanes & l) === 0) {
      var o = i.memoizedProps;
      if (n = n.compare, n = n !== null ? n : pl, n(o, r) && e.ref === t.ref) return an(e, t, l);
    }
    return t.flags |= 1, e = On(i, r), e.ref = t.ref, e.return = t, t.child = e;
  }
  function hu(e, t, n, r, l) {
    if (e !== null) {
      var i = e.memoizedProps;
      if (pl(i, r) && e.ref === t.ref) if (ht = !1, t.pendingProps = r = i, (e.lanes & l) !== 0) (e.flags & 131072) !== 0 && (ht = !0);
      else return t.lanes = e.lanes, an(e, t, l);
    }
    return qo(e, t, n, r, l);
  }
  function vu(e, t, n) {
    var r = t.pendingProps, l = r.children, i = e !== null ? e.memoizedState : null;
    if (r.mode === "hidden") if ((t.mode & 1) === 0) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, Se(Ir, Et), Et |= n;
    else {
      if ((n & 1073741824) === 0) return e = i !== null ? i.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, Se(Ir, Et), Et |= e, null;
      t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, r = i !== null ? i.baseLanes : n, Se(Ir, Et), Et |= r;
    }
    else i !== null ? (r = i.baseLanes | n, t.memoizedState = null) : r = n, Se(Ir, Et), Et |= r;
    return at(e, t, l, n), t.child;
  }
  function gu(e, t) {
    var n = t.ref;
    (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
  }
  function qo(e, t, n, r, l) {
    var i = mt(n) ? Yn : tt.current;
    return i = Nr(t, i), Rr(t, l), n = Uo(e, t, n, r, i, l), r = Bo(), e !== null && !ht ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, an(e, t, l)) : (Ee && r && Co(t), t.flags |= 1, at(e, t, n, l), t.child);
  }
  function yu(e, t, n, r, l) {
    if (mt(n)) {
      var i = !0;
      ai(t);
    } else i = !1;
    if (Rr(t, l), t.stateNode === null) Ni(e, t), ou(t, n, r), Go(t, n, r, l), r = !0;
    else if (e === null) {
      var o = t.stateNode, a = t.memoizedProps;
      o.props = a;
      var f = o.context, w = n.contextType;
      typeof w == "object" && w !== null ? w = Rt(w) : (w = mt(n) ? Yn : tt.current, w = Nr(t, w));
      var C = n.getDerivedStateFromProps, E = typeof C == "function" || typeof o.getSnapshotBeforeUpdate == "function";
      E || typeof o.UNSAFE_componentWillReceiveProps != "function" && typeof o.componentWillReceiveProps != "function" || (a !== r || f !== w) && su(t, o, r, w), Nn = !1;
      var S = t.memoizedState;
      o.state = S, gi(t, r, o, l), f = t.memoizedState, a !== r || S !== f || pt.current || Nn ? (typeof C == "function" && (Ko(t, n, C, r), f = t.memoizedState), (a = Nn || iu(t, n, a, r, S, f, w)) ? (E || typeof o.UNSAFE_componentWillMount != "function" && typeof o.componentWillMount != "function" || (typeof o.componentWillMount == "function" && o.componentWillMount(), typeof o.UNSAFE_componentWillMount == "function" && o.UNSAFE_componentWillMount()), typeof o.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof o.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = f), o.props = r, o.state = f, o.context = w, r = a) : (typeof o.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
    } else {
      o = t.stateNode, $a(e, t), a = t.memoizedProps, w = t.type === t.elementType ? a : Ut(t.type, a), o.props = w, E = t.pendingProps, S = o.context, f = n.contextType, typeof f == "object" && f !== null ? f = Rt(f) : (f = mt(n) ? Yn : tt.current, f = Nr(t, f));
      var R = n.getDerivedStateFromProps;
      (C = typeof R == "function" || typeof o.getSnapshotBeforeUpdate == "function") || typeof o.UNSAFE_componentWillReceiveProps != "function" && typeof o.componentWillReceiveProps != "function" || (a !== E || S !== f) && su(t, o, r, f), Nn = !1, S = t.memoizedState, o.state = S, gi(t, r, o, l);
      var D = t.memoizedState;
      a !== E || S !== D || pt.current || Nn ? (typeof R == "function" && (Ko(t, n, R, r), D = t.memoizedState), (w = Nn || iu(t, n, w, r, S, D, f) || !1) ? (C || typeof o.UNSAFE_componentWillUpdate != "function" && typeof o.componentWillUpdate != "function" || (typeof o.componentWillUpdate == "function" && o.componentWillUpdate(r, D, f), typeof o.UNSAFE_componentWillUpdate == "function" && o.UNSAFE_componentWillUpdate(r, D, f)), typeof o.componentDidUpdate == "function" && (t.flags |= 4), typeof o.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof o.componentDidUpdate != "function" || a === e.memoizedProps && S === e.memoizedState || (t.flags |= 4), typeof o.getSnapshotBeforeUpdate != "function" || a === e.memoizedProps && S === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = D), o.props = r, o.state = D, o.context = f, r = w) : (typeof o.componentDidUpdate != "function" || a === e.memoizedProps && S === e.memoizedState || (t.flags |= 4), typeof o.getSnapshotBeforeUpdate != "function" || a === e.memoizedProps && S === e.memoizedState || (t.flags |= 1024), r = !1);
    }
    return Jo(e, t, n, r, i, l);
  }
  function Jo(e, t, n, r, l, i) {
    gu(e, t);
    var o = (t.flags & 128) !== 0;
    if (!r && !o) return l && Sa(t, n, !1), an(e, t, i);
    r = t.stateNode, Pd.current = t;
    var a = o && typeof n.getDerivedStateFromError != "function" ? null : r.render();
    return t.flags |= 1, e !== null && o ? (t.child = zr(t, e.child, null, i), t.child = zr(t, null, a, i)) : at(e, t, a, i), t.memoizedState = r.state, l && Sa(t, n, !0), t.child;
  }
  function xu(e) {
    var t = e.stateNode;
    t.pendingContext ? _a(e, t.pendingContext, t.pendingContext !== t.context) : t.context && _a(e, t.context, !1), Mo(e, t.containerInfo);
  }
  function wu(e, t, n, r, l) {
    return Tr(), Po(l), t.flags |= 256, at(e, t, n, r), t.child;
  }
  var Zo = { dehydrated: null, treeContext: null, retryLane: 0 };
  function es(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function _u(e, t, n) {
    var r = t.pendingProps, l = ze.current, i = !1, o = (t.flags & 128) !== 0, a;
    if ((a = o) || (a = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0), a ? (i = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (l |= 1), Se(ze, l & 1), e === null)
      return Eo(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? ((t.mode & 1) === 0 ? t.lanes = 1 : e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824, null) : (o = r.children, e = r.fallback, i ? (r = t.mode, i = t.child, o = { mode: "hidden", children: o }, (r & 1) === 0 && i !== null ? (i.childLanes = 0, i.pendingProps = o) : i = Fi(o, r, 0, null), e = or(e, r, n, null), i.return = t, e.return = t, i.sibling = e, t.child = i, t.child.memoizedState = es(n), t.memoizedState = Zo, e) : ts(t, o));
    if (l = e.memoizedState, l !== null && (a = l.dehydrated, a !== null)) return Td(e, t, o, r, a, l, n);
    if (i) {
      i = r.fallback, o = t.mode, l = e.child, a = l.sibling;
      var f = { mode: "hidden", children: r.children };
      return (o & 1) === 0 && t.child !== l ? (r = t.child, r.childLanes = 0, r.pendingProps = f, t.deletions = null) : (r = On(l, f), r.subtreeFlags = l.subtreeFlags & 14680064), a !== null ? i = On(a, i) : (i = or(i, o, n, null), i.flags |= 2), i.return = t, r.return = t, r.sibling = i, t.child = r, r = i, i = t.child, o = e.child.memoizedState, o = o === null ? es(n) : { baseLanes: o.baseLanes | n, cachePool: null, transitions: o.transitions }, i.memoizedState = o, i.childLanes = e.childLanes & ~n, t.memoizedState = Zo, r;
    }
    return i = e.child, e = i.sibling, r = On(i, { mode: "visible", children: r.children }), (t.mode & 1) === 0 && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r;
  }
  function ts(e, t) {
    return t = Fi({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
  }
  function ji(e, t, n, r) {
    return r !== null && Po(r), zr(t, e.child, null, n), e = ts(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
  }
  function Td(e, t, n, r, l, i, o) {
    if (n)
      return t.flags & 256 ? (t.flags &= -257, r = Xo(Error(d(422))), ji(e, t, o, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (i = r.fallback, l = t.mode, r = Fi({ mode: "visible", children: r.children }, l, 0, null), i = or(i, l, o, null), i.flags |= 2, r.return = t, i.return = t, r.sibling = i, t.child = r, (t.mode & 1) !== 0 && zr(t, e.child, null, o), t.child.memoizedState = es(o), t.memoizedState = Zo, i);
    if ((t.mode & 1) === 0) return ji(e, t, o, null);
    if (l.data === "$!") {
      if (r = l.nextSibling && l.nextSibling.dataset, r) var a = r.dgst;
      return r = a, i = Error(d(419)), r = Xo(i, r, void 0), ji(e, t, o, r);
    }
    if (a = (o & e.childLanes) !== 0, ht || a) {
      if (r = Qe, r !== null) {
        switch (o & -o) {
          case 4:
            l = 2;
            break;
          case 16:
            l = 8;
            break;
          case 64:
          case 128:
          case 256:
          case 512:
          case 1024:
          case 2048:
          case 4096:
          case 8192:
          case 16384:
          case 32768:
          case 65536:
          case 131072:
          case 262144:
          case 524288:
          case 1048576:
          case 2097152:
          case 4194304:
          case 8388608:
          case 16777216:
          case 33554432:
          case 67108864:
            l = 32;
            break;
          case 536870912:
            l = 268435456;
            break;
          default:
            l = 0;
        }
        l = (l & (r.suspendedLanes | o)) !== 0 ? 0 : l, l !== 0 && l !== i.retryLane && (i.retryLane = l, on(e, l), Ht(r, e, l, -1));
      }
      return gs(), r = Xo(Error(d(421))), ji(e, t, o, r);
    }
    return l.data === "$?" ? (t.flags |= 128, t.child = e.child, t = Bd.bind(null, e), l._reactRetry = t, null) : (e = i.treeContext, Nt = kn(l.nextSibling), jt = t, Ee = !0, bt = null, e !== null && (zt[Lt++] = rn, zt[Lt++] = ln, zt[Lt++] = qn, rn = e.id, ln = e.overflow, qn = t), t = ts(t, r.children), t.flags |= 4096, t);
  }
  function ku(e, t, n) {
    e.lanes |= t;
    var r = e.alternate;
    r !== null && (r.lanes |= t), Ro(e.return, t, n);
  }
  function ns(e, t, n, r, l) {
    var i = e.memoizedState;
    i === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: r, tail: n, tailMode: l } : (i.isBackwards = t, i.rendering = null, i.renderingStartTime = 0, i.last = r, i.tail = n, i.tailMode = l);
  }
  function Su(e, t, n) {
    var r = t.pendingProps, l = r.revealOrder, i = r.tail;
    if (at(e, t, r.children, n), r = ze.current, (r & 2) !== 0) r = r & 1 | 2, t.flags |= 128;
    else {
      if (e !== null && (e.flags & 128) !== 0) e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && ku(e, n, t);
        else if (e.tag === 19) ku(e, n, t);
        else if (e.child !== null) {
          e.child.return = e, e = e.child;
          continue;
        }
        if (e === t) break e;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t) break e;
          e = e.return;
        }
        e.sibling.return = e.return, e = e.sibling;
      }
      r &= 1;
    }
    if (Se(ze, r), (t.mode & 1) === 0) t.memoizedState = null;
    else switch (l) {
      case "forwards":
        for (n = t.child, l = null; n !== null; ) e = n.alternate, e !== null && yi(e) === null && (l = n), n = n.sibling;
        n = l, n === null ? (l = t.child, t.child = null) : (l = n.sibling, n.sibling = null), ns(t, !1, l, n, i);
        break;
      case "backwards":
        for (n = null, l = t.child, t.child = null; l !== null; ) {
          if (e = l.alternate, e !== null && yi(e) === null) {
            t.child = l;
            break;
          }
          e = l.sibling, l.sibling = n, n = l, l = e;
        }
        ns(t, !0, n, null, i);
        break;
      case "together":
        ns(t, !1, null, null, void 0);
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function Ni(e, t) {
    (t.mode & 1) === 0 && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
  }
  function an(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies), nr |= t.lanes, (n & t.childLanes) === 0) return null;
    if (e !== null && t.child !== e.child) throw Error(d(153));
    if (t.child !== null) {
      for (e = t.child, n = On(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = On(e, e.pendingProps), n.return = t;
      n.sibling = null;
    }
    return t.child;
  }
  function zd(e, t, n) {
    switch (t.tag) {
      case 3:
        xu(t), Tr();
        break;
      case 5:
        Da(t);
        break;
      case 1:
        mt(t.type) && ai(t);
        break;
      case 4:
        Mo(t, t.stateNode.containerInfo);
        break;
      case 10:
        var r = t.type._context, l = t.memoizedProps.value;
        Se(mi, r._currentValue), r._currentValue = l;
        break;
      case 13:
        if (r = t.memoizedState, r !== null)
          return r.dehydrated !== null ? (Se(ze, ze.current & 1), t.flags |= 128, null) : (n & t.child.childLanes) !== 0 ? _u(e, t, n) : (Se(ze, ze.current & 1), e = an(e, t, n), e !== null ? e.sibling : null);
        Se(ze, ze.current & 1);
        break;
      case 19:
        if (r = (n & t.childLanes) !== 0, (e.flags & 128) !== 0) {
          if (r) return Su(e, t, n);
          t.flags |= 128;
        }
        if (l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null, l.lastEffect = null), Se(ze, ze.current), r) break;
        return null;
      case 22:
      case 23:
        return t.lanes = 0, vu(e, t, n);
    }
    return an(e, t, n);
  }
  var Cu, rs, ju, Nu;
  Cu = function(e, t) {
    for (var n = t.child; n !== null; ) {
      if (n.tag === 5 || n.tag === 6) e.appendChild(n.stateNode);
      else if (n.tag !== 4 && n.child !== null) {
        n.child.return = n, n = n.child;
        continue;
      }
      if (n === t) break;
      for (; n.sibling === null; ) {
        if (n.return === null || n.return === t) return;
        n = n.return;
      }
      n.sibling.return = n.return, n = n.sibling;
    }
  }, rs = function() {
  }, ju = function(e, t, n, r) {
    var l = e.memoizedProps;
    if (l !== r) {
      e = t.stateNode, er(Yt.current);
      var i = null;
      switch (n) {
        case "input":
          l = ar(e, l), r = ar(e, r), i = [];
          break;
        case "select":
          l = $({}, l, { value: void 0 }), r = $({}, r, { value: void 0 }), i = [];
          break;
        case "textarea":
          l = Vr(e, l), r = Vr(e, r), i = [];
          break;
        default:
          typeof l.onClick != "function" && typeof r.onClick == "function" && (e.onclick = ii);
      }
      ur(n, r);
      var o;
      n = null;
      for (w in l) if (!r.hasOwnProperty(w) && l.hasOwnProperty(w) && l[w] != null) if (w === "style") {
        var a = l[w];
        for (o in a) a.hasOwnProperty(o) && (n || (n = {}), n[o] = "");
      } else w !== "dangerouslySetInnerHTML" && w !== "children" && w !== "suppressContentEditableWarning" && w !== "suppressHydrationWarning" && w !== "autoFocus" && (g.hasOwnProperty(w) ? i || (i = []) : (i = i || []).push(w, null));
      for (w in r) {
        var f = r[w];
        if (a = l != null ? l[w] : void 0, r.hasOwnProperty(w) && f !== a && (f != null || a != null)) if (w === "style") if (a) {
          for (o in a) !a.hasOwnProperty(o) || f && f.hasOwnProperty(o) || (n || (n = {}), n[o] = "");
          for (o in f) f.hasOwnProperty(o) && a[o] !== f[o] && (n || (n = {}), n[o] = f[o]);
        } else n || (i || (i = []), i.push(
          w,
          n
        )), n = f;
        else w === "dangerouslySetInnerHTML" ? (f = f ? f.__html : void 0, a = a ? a.__html : void 0, f != null && a !== f && (i = i || []).push(w, f)) : w === "children" ? typeof f != "string" && typeof f != "number" || (i = i || []).push(w, "" + f) : w !== "suppressContentEditableWarning" && w !== "suppressHydrationWarning" && (g.hasOwnProperty(w) ? (f != null && w === "onScroll" && je("scroll", e), i || a === f || (i = [])) : (i = i || []).push(w, f));
      }
      n && (i = i || []).push("style", n);
      var w = i;
      (t.updateQueue = w) && (t.flags |= 4);
    }
  }, Nu = function(e, t, n, r) {
    n !== r && (t.flags |= 4);
  };
  function Pl(e, t) {
    if (!Ee) switch (e.tailMode) {
      case "hidden":
        t = e.tail;
        for (var n = null; t !== null; ) t.alternate !== null && (n = t), t = t.sibling;
        n === null ? e.tail = null : n.sibling = null;
        break;
      case "collapsed":
        n = e.tail;
        for (var r = null; n !== null; ) n.alternate !== null && (r = n), n = n.sibling;
        r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null;
    }
  }
  function rt(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
    if (t) for (var l = e.child; l !== null; ) n |= l.lanes | l.childLanes, r |= l.subtreeFlags & 14680064, r |= l.flags & 14680064, l.return = e, l = l.sibling;
    else for (l = e.child; l !== null; ) n |= l.lanes | l.childLanes, r |= l.subtreeFlags, r |= l.flags, l.return = e, l = l.sibling;
    return e.subtreeFlags |= r, e.childLanes = n, t;
  }
  function Ld(e, t, n) {
    var r = t.pendingProps;
    switch (jo(t), t.tag) {
      case 2:
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return rt(t), null;
      case 1:
        return mt(t.type) && si(), rt(t), null;
      case 3:
        return r = t.stateNode, Or(), Ne(pt), Ne(tt), Fo(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (fi(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, bt !== null && (ms(bt), bt = null))), rs(e, t), rt(t), null;
      case 5:
        Io(t);
        var l = er(Sl.current);
        if (n = t.type, e !== null && t.stateNode != null) ju(e, t, n, r, l), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
        else {
          if (!r) {
            if (t.stateNode === null) throw Error(d(166));
            return rt(t), null;
          }
          if (e = er(Yt.current), fi(t)) {
            r = t.stateNode, n = t.type;
            var i = t.memoizedProps;
            switch (r[Xt] = t, r[yl] = i, e = (t.mode & 1) !== 0, n) {
              case "dialog":
                je("cancel", r), je("close", r);
                break;
              case "iframe":
              case "object":
              case "embed":
                je("load", r);
                break;
              case "video":
              case "audio":
                for (l = 0; l < hl.length; l++) je(hl[l], r);
                break;
              case "source":
                je("error", r);
                break;
              case "img":
              case "image":
              case "link":
                je(
                  "error",
                  r
                ), je("load", r);
                break;
              case "details":
                je("toggle", r);
                break;
              case "input":
                Ur(r, i), je("invalid", r);
                break;
              case "select":
                r._wrapperState = { wasMultiple: !!i.multiple }, je("invalid", r);
                break;
              case "textarea":
                xe(r, i), je("invalid", r);
            }
            ur(n, i), l = null;
            for (var o in i) if (i.hasOwnProperty(o)) {
              var a = i[o];
              o === "children" ? typeof a == "string" ? r.textContent !== a && (i.suppressHydrationWarning !== !0 && li(r.textContent, a, e), l = ["children", a]) : typeof a == "number" && r.textContent !== "" + a && (i.suppressHydrationWarning !== !0 && li(
                r.textContent,
                a,
                e
              ), l = ["children", "" + a]) : g.hasOwnProperty(o) && a != null && o === "onScroll" && je("scroll", r);
            }
            switch (n) {
              case "input":
                sr(r), Br(r, i, !0);
                break;
              case "textarea":
                sr(r), Dt(r);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof i.onClick == "function" && (r.onclick = ii);
            }
            r = l, t.updateQueue = r, r !== null && (t.flags |= 4);
          } else {
            o = l.nodeType === 9 ? l : l.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = Ml(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = o.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = o.createElement(n, { is: r.is }) : (e = o.createElement(n), n === "select" && (o = e, r.multiple ? o.multiple = !0 : r.size && (o.size = r.size))) : e = o.createElementNS(e, n), e[Xt] = t, e[yl] = r, Cu(e, t, !1, !1), t.stateNode = e;
            e: {
              switch (o = Wr(n, r), n) {
                case "dialog":
                  je("cancel", e), je("close", e), l = r;
                  break;
                case "iframe":
                case "object":
                case "embed":
                  je("load", e), l = r;
                  break;
                case "video":
                case "audio":
                  for (l = 0; l < hl.length; l++) je(hl[l], e);
                  l = r;
                  break;
                case "source":
                  je("error", e), l = r;
                  break;
                case "img":
                case "image":
                case "link":
                  je(
                    "error",
                    e
                  ), je("load", e), l = r;
                  break;
                case "details":
                  je("toggle", e), l = r;
                  break;
                case "input":
                  Ur(e, r), l = ar(e, r), je("invalid", e);
                  break;
                case "option":
                  l = r;
                  break;
                case "select":
                  e._wrapperState = { wasMultiple: !!r.multiple }, l = $({}, r, { value: void 0 }), je("invalid", e);
                  break;
                case "textarea":
                  xe(e, r), l = Vr(e, r), je("invalid", e);
                  break;
                default:
                  l = r;
              }
              ur(n, l), a = l;
              for (i in a) if (a.hasOwnProperty(i)) {
                var f = a[i];
                i === "style" ? Hr(e, f) : i === "dangerouslySetInnerHTML" ? (f = f ? f.__html : void 0, f != null && bn(e, f)) : i === "children" ? typeof f == "string" ? (n !== "textarea" || f !== "") && pn(e, f) : typeof f == "number" && pn(e, "" + f) : i !== "suppressContentEditableWarning" && i !== "suppressHydrationWarning" && i !== "autoFocus" && (g.hasOwnProperty(i) ? f != null && i === "onScroll" && je("scroll", e) : f != null && qe(e, i, f, o));
              }
              switch (n) {
                case "input":
                  sr(e), Br(e, r, !1);
                  break;
                case "textarea":
                  sr(e), Dt(e);
                  break;
                case "option":
                  r.value != null && e.setAttribute("value", "" + ge(r.value));
                  break;
                case "select":
                  e.multiple = !!r.multiple, i = r.value, i != null ? te(e, !!r.multiple, i, !1) : r.defaultValue != null && te(
                    e,
                    !!r.multiple,
                    r.defaultValue,
                    !0
                  );
                  break;
                default:
                  typeof l.onClick == "function" && (e.onclick = ii);
              }
              switch (n) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  r = !!r.autoFocus;
                  break e;
                case "img":
                  r = !0;
                  break e;
                default:
                  r = !1;
              }
            }
            r && (t.flags |= 4);
          }
          t.ref !== null && (t.flags |= 512, t.flags |= 2097152);
        }
        return rt(t), null;
      case 6:
        if (e && t.stateNode != null) Nu(e, t, e.memoizedProps, r);
        else {
          if (typeof r != "string" && t.stateNode === null) throw Error(d(166));
          if (n = er(Sl.current), er(Yt.current), fi(t)) {
            if (r = t.stateNode, n = t.memoizedProps, r[Xt] = t, (i = r.nodeValue !== n) && (e = jt, e !== null)) switch (e.tag) {
              case 3:
                li(r.nodeValue, n, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 && li(r.nodeValue, n, (e.mode & 1) !== 0);
            }
            i && (t.flags |= 4);
          } else r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r), r[Xt] = t, t.stateNode = r;
        }
        return rt(t), null;
      case 13:
        if (Ne(ze), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (Ee && Nt !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0) Ta(), Tr(), t.flags |= 98560, i = !1;
          else if (i = fi(t), r !== null && r.dehydrated !== null) {
            if (e === null) {
              if (!i) throw Error(d(318));
              if (i = t.memoizedState, i = i !== null ? i.dehydrated : null, !i) throw Error(d(317));
              i[Xt] = t;
            } else Tr(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            rt(t), i = !1;
          } else bt !== null && (ms(bt), bt = null), i = !0;
          if (!i) return t.flags & 65536 ? t : null;
        }
        return (t.flags & 128) !== 0 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, (t.mode & 1) !== 0 && (e === null || (ze.current & 1) !== 0 ? Ue === 0 && (Ue = 3) : gs())), t.updateQueue !== null && (t.flags |= 4), rt(t), null);
      case 4:
        return Or(), rs(e, t), e === null && vl(t.stateNode.containerInfo), rt(t), null;
      case 10:
        return Lo(t.type._context), rt(t), null;
      case 17:
        return mt(t.type) && si(), rt(t), null;
      case 19:
        if (Ne(ze), i = t.memoizedState, i === null) return rt(t), null;
        if (r = (t.flags & 128) !== 0, o = i.rendering, o === null) if (r) Pl(i, !1);
        else {
          if (Ue !== 0 || e !== null && (e.flags & 128) !== 0) for (e = t.child; e !== null; ) {
            if (o = yi(e), o !== null) {
              for (t.flags |= 128, Pl(i, !1), r = o.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; n !== null; ) i = n, e = r, i.flags &= 14680066, o = i.alternate, o === null ? (i.childLanes = 0, i.lanes = e, i.child = null, i.subtreeFlags = 0, i.memoizedProps = null, i.memoizedState = null, i.updateQueue = null, i.dependencies = null, i.stateNode = null) : (i.childLanes = o.childLanes, i.lanes = o.lanes, i.child = o.child, i.subtreeFlags = 0, i.deletions = null, i.memoizedProps = o.memoizedProps, i.memoizedState = o.memoizedState, i.updateQueue = o.updateQueue, i.type = o.type, e = o.dependencies, i.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
              return Se(ze, ze.current & 1 | 2), t.child;
            }
            e = e.sibling;
          }
          i.tail !== null && Te() > Dr && (t.flags |= 128, r = !0, Pl(i, !1), t.lanes = 4194304);
        }
        else {
          if (!r) if (e = yi(o), e !== null) {
            if (t.flags |= 128, r = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), Pl(i, !0), i.tail === null && i.tailMode === "hidden" && !o.alternate && !Ee) return rt(t), null;
          } else 2 * Te() - i.renderingStartTime > Dr && n !== 1073741824 && (t.flags |= 128, r = !0, Pl(i, !1), t.lanes = 4194304);
          i.isBackwards ? (o.sibling = t.child, t.child = o) : (n = i.last, n !== null ? n.sibling = o : t.child = o, i.last = o);
        }
        return i.tail !== null ? (t = i.tail, i.rendering = t, i.tail = t.sibling, i.renderingStartTime = Te(), t.sibling = null, n = ze.current, Se(ze, r ? n & 1 | 2 : n & 1), t) : (rt(t), null);
      case 22:
      case 23:
        return vs(), r = t.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (t.flags |= 8192), r && (t.mode & 1) !== 0 ? (Et & 1073741824) !== 0 && (rt(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : rt(t), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(d(156, t.tag));
  }
  function Rd(e, t) {
    switch (jo(t), t.tag) {
      case 1:
        return mt(t.type) && si(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return Or(), Ne(pt), Ne(tt), Fo(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 5:
        return Io(t), null;
      case 13:
        if (Ne(ze), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null) throw Error(d(340));
          Tr();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return Ne(ze), null;
      case 4:
        return Or(), null;
      case 10:
        return Lo(t.type._context), null;
      case 22:
      case 23:
        return vs(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var Ei = !1, lt = !1, Od = typeof WeakSet == "function" ? WeakSet : Set, M = null;
  function Mr(e, t) {
    var n = e.ref;
    if (n !== null) if (typeof n == "function") try {
      n(null);
    } catch (r) {
      $e(e, t, r);
    }
    else n.current = null;
  }
  function ls(e, t, n) {
    try {
      n();
    } catch (r) {
      $e(e, t, r);
    }
  }
  var Eu = !1;
  function $d(e, t) {
    if (vo = Kl, e = ia(), so(e)) {
      if ("selectionStart" in e) var n = { start: e.selectionStart, end: e.selectionEnd };
      else e: {
        n = (n = e.ownerDocument) && n.defaultView || window;
        var r = n.getSelection && n.getSelection();
        if (r && r.rangeCount !== 0) {
          n = r.anchorNode;
          var l = r.anchorOffset, i = r.focusNode;
          r = r.focusOffset;
          try {
            n.nodeType, i.nodeType;
          } catch {
            n = null;
            break e;
          }
          var o = 0, a = -1, f = -1, w = 0, C = 0, E = e, S = null;
          t: for (; ; ) {
            for (var R; E !== n || l !== 0 && E.nodeType !== 3 || (a = o + l), E !== i || r !== 0 && E.nodeType !== 3 || (f = o + r), E.nodeType === 3 && (o += E.nodeValue.length), (R = E.firstChild) !== null; )
              S = E, E = R;
            for (; ; ) {
              if (E === e) break t;
              if (S === n && ++w === l && (a = o), S === i && ++C === r && (f = o), (R = E.nextSibling) !== null) break;
              E = S, S = E.parentNode;
            }
            E = R;
          }
          n = a === -1 || f === -1 ? null : { start: a, end: f };
        } else n = null;
      }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (go = { focusedElem: e, selectionRange: n }, Kl = !1, M = t; M !== null; ) if (t = M, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, M = e;
    else for (; M !== null; ) {
      t = M;
      try {
        var D = t.alternate;
        if ((t.flags & 1024) !== 0) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if (D !== null) {
              var A = D.memoizedProps, De = D.memoizedState, v = t.stateNode, m = v.getSnapshotBeforeUpdate(t.elementType === t.type ? A : Ut(t.type, A), De);
              v.__reactInternalSnapshotBeforeUpdate = m;
            }
            break;
          case 3:
            var y = t.stateNode.containerInfo;
            y.nodeType === 1 ? y.textContent = "" : y.nodeType === 9 && y.documentElement && y.removeChild(y.documentElement);
            break;
          case 5:
          case 6:
          case 4:
          case 17:
            break;
          default:
            throw Error(d(163));
        }
      } catch (T) {
        $e(t, t.return, T);
      }
      if (e = t.sibling, e !== null) {
        e.return = t.return, M = e;
        break;
      }
      M = t.return;
    }
    return D = Eu, Eu = !1, D;
  }
  function Tl(e, t, n) {
    var r = t.updateQueue;
    if (r = r !== null ? r.lastEffect : null, r !== null) {
      var l = r = r.next;
      do {
        if ((l.tag & e) === e) {
          var i = l.destroy;
          l.destroy = void 0, i !== void 0 && ls(t, n, i);
        }
        l = l.next;
      } while (l !== r);
    }
  }
  function Pi(e, t) {
    if (t = t.updateQueue, t = t !== null ? t.lastEffect : null, t !== null) {
      var n = t = t.next;
      do {
        if ((n.tag & e) === e) {
          var r = n.create;
          n.destroy = r();
        }
        n = n.next;
      } while (n !== t);
    }
  }
  function is(e) {
    var t = e.ref;
    if (t !== null) {
      var n = e.stateNode;
      switch (e.tag) {
        case 5:
          e = n;
          break;
        default:
          e = n;
      }
      typeof t == "function" ? t(e) : t.current = e;
    }
  }
  function Pu(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, Pu(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[Xt], delete t[yl], delete t[_o], delete t[vd], delete t[gd])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  function Tu(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function zu(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || Tu(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function os(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = ii));
    else if (r !== 4 && (e = e.child, e !== null)) for (os(e, t, n), e = e.sibling; e !== null; ) os(e, t, n), e = e.sibling;
  }
  function ss(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (r !== 4 && (e = e.child, e !== null)) for (ss(e, t, n), e = e.sibling; e !== null; ) ss(e, t, n), e = e.sibling;
  }
  var Xe = null, Bt = !1;
  function Pn(e, t, n) {
    for (n = n.child; n !== null; ) Lu(e, t, n), n = n.sibling;
  }
  function Lu(e, t, n) {
    if (St && typeof St.onCommitFiberUnmount == "function") try {
      St.onCommitFiberUnmount(Kn, n);
    } catch {
    }
    switch (n.tag) {
      case 5:
        lt || Mr(n, t);
      case 6:
        var r = Xe, l = Bt;
        Xe = null, Pn(e, t, n), Xe = r, Bt = l, Xe !== null && (Bt ? (e = Xe, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : Xe.removeChild(n.stateNode));
        break;
      case 18:
        Xe !== null && (Bt ? (e = Xe, n = n.stateNode, e.nodeType === 8 ? wo(e.parentNode, n) : e.nodeType === 1 && wo(e, n), sl(e)) : wo(Xe, n.stateNode));
        break;
      case 4:
        r = Xe, l = Bt, Xe = n.stateNode.containerInfo, Bt = !0, Pn(e, t, n), Xe = r, Bt = l;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!lt && (r = n.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
          l = r = r.next;
          do {
            var i = l, o = i.destroy;
            i = i.tag, o !== void 0 && ((i & 2) !== 0 || (i & 4) !== 0) && ls(n, t, o), l = l.next;
          } while (l !== r);
        }
        Pn(e, t, n);
        break;
      case 1:
        if (!lt && (Mr(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function")) try {
          r.props = n.memoizedProps, r.state = n.memoizedState, r.componentWillUnmount();
        } catch (a) {
          $e(n, t, a);
        }
        Pn(e, t, n);
        break;
      case 21:
        Pn(e, t, n);
        break;
      case 22:
        n.mode & 1 ? (lt = (r = lt) || n.memoizedState !== null, Pn(e, t, n), lt = r) : Pn(e, t, n);
        break;
      default:
        Pn(e, t, n);
    }
  }
  function Ru(e) {
    var t = e.updateQueue;
    if (t !== null) {
      e.updateQueue = null;
      var n = e.stateNode;
      n === null && (n = e.stateNode = new Od()), t.forEach(function(r) {
        var l = Vd.bind(null, e, r);
        n.has(r) || (n.add(r), r.then(l, l));
      });
    }
  }
  function Vt(e, t) {
    var n = t.deletions;
    if (n !== null) for (var r = 0; r < n.length; r++) {
      var l = n[r];
      try {
        var i = e, o = t, a = o;
        e: for (; a !== null; ) {
          switch (a.tag) {
            case 5:
              Xe = a.stateNode, Bt = !1;
              break e;
            case 3:
              Xe = a.stateNode.containerInfo, Bt = !0;
              break e;
            case 4:
              Xe = a.stateNode.containerInfo, Bt = !0;
              break e;
          }
          a = a.return;
        }
        if (Xe === null) throw Error(d(160));
        Lu(i, o, l), Xe = null, Bt = !1;
        var f = l.alternate;
        f !== null && (f.return = null), l.return = null;
      } catch (w) {
        $e(l, t, w);
      }
    }
    if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) Ou(t, e), t = t.sibling;
  }
  function Ou(e, t) {
    var n = e.alternate, r = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (Vt(t, e), Jt(e), r & 4) {
          try {
            Tl(3, e, e.return), Pi(3, e);
          } catch (A) {
            $e(e, e.return, A);
          }
          try {
            Tl(5, e, e.return);
          } catch (A) {
            $e(e, e.return, A);
          }
        }
        break;
      case 1:
        Vt(t, e), Jt(e), r & 512 && n !== null && Mr(n, n.return);
        break;
      case 5:
        if (Vt(t, e), Jt(e), r & 512 && n !== null && Mr(n, n.return), e.flags & 32) {
          var l = e.stateNode;
          try {
            pn(l, "");
          } catch (A) {
            $e(e, e.return, A);
          }
        }
        if (r & 4 && (l = e.stateNode, l != null)) {
          var i = e.memoizedProps, o = n !== null ? n.memoizedProps : i, a = e.type, f = e.updateQueue;
          if (e.updateQueue = null, f !== null) try {
            a === "input" && i.type === "radio" && i.name != null && Fn(l, i), Wr(a, o);
            var w = Wr(a, i);
            for (o = 0; o < f.length; o += 2) {
              var C = f[o], E = f[o + 1];
              C === "style" ? Hr(l, E) : C === "dangerouslySetInnerHTML" ? bn(l, E) : C === "children" ? pn(l, E) : qe(l, C, E, w);
            }
            switch (a) {
              case "input":
                Pt(l, i);
                break;
              case "textarea":
                Oe(l, i);
                break;
              case "select":
                var S = l._wrapperState.wasMultiple;
                l._wrapperState.wasMultiple = !!i.multiple;
                var R = i.value;
                R != null ? te(l, !!i.multiple, R, !1) : S !== !!i.multiple && (i.defaultValue != null ? te(
                  l,
                  !!i.multiple,
                  i.defaultValue,
                  !0
                ) : te(l, !!i.multiple, i.multiple ? [] : "", !1));
            }
            l[yl] = i;
          } catch (A) {
            $e(e, e.return, A);
          }
        }
        break;
      case 6:
        if (Vt(t, e), Jt(e), r & 4) {
          if (e.stateNode === null) throw Error(d(162));
          l = e.stateNode, i = e.memoizedProps;
          try {
            l.nodeValue = i;
          } catch (A) {
            $e(e, e.return, A);
          }
        }
        break;
      case 3:
        if (Vt(t, e), Jt(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
          sl(t.containerInfo);
        } catch (A) {
          $e(e, e.return, A);
        }
        break;
      case 4:
        Vt(t, e), Jt(e);
        break;
      case 13:
        Vt(t, e), Jt(e), l = e.child, l.flags & 8192 && (i = l.memoizedState !== null, l.stateNode.isHidden = i, !i || l.alternate !== null && l.alternate.memoizedState !== null || (cs = Te())), r & 4 && Ru(e);
        break;
      case 22:
        if (C = n !== null && n.memoizedState !== null, e.mode & 1 ? (lt = (w = lt) || C, Vt(t, e), lt = w) : Vt(t, e), Jt(e), r & 8192) {
          if (w = e.memoizedState !== null, (e.stateNode.isHidden = w) && !C && (e.mode & 1) !== 0) for (M = e, C = e.child; C !== null; ) {
            for (E = M = C; M !== null; ) {
              switch (S = M, R = S.child, S.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  Tl(4, S, S.return);
                  break;
                case 1:
                  Mr(S, S.return);
                  var D = S.stateNode;
                  if (typeof D.componentWillUnmount == "function") {
                    r = S, n = S.return;
                    try {
                      t = r, D.props = t.memoizedProps, D.state = t.memoizedState, D.componentWillUnmount();
                    } catch (A) {
                      $e(r, n, A);
                    }
                  }
                  break;
                case 5:
                  Mr(S, S.return);
                  break;
                case 22:
                  if (S.memoizedState !== null) {
                    Iu(E);
                    continue;
                  }
              }
              R !== null ? (R.return = S, M = R) : Iu(E);
            }
            C = C.sibling;
          }
          e: for (C = null, E = e; ; ) {
            if (E.tag === 5) {
              if (C === null) {
                C = E;
                try {
                  l = E.stateNode, w ? (i = l.style, typeof i.setProperty == "function" ? i.setProperty("display", "none", "important") : i.display = "none") : (a = E.stateNode, f = E.memoizedProps.style, o = f != null && f.hasOwnProperty("display") ? f.display : null, a.style.display = Un("display", o));
                } catch (A) {
                  $e(e, e.return, A);
                }
              }
            } else if (E.tag === 6) {
              if (C === null) try {
                E.stateNode.nodeValue = w ? "" : E.memoizedProps;
              } catch (A) {
                $e(e, e.return, A);
              }
            } else if ((E.tag !== 22 && E.tag !== 23 || E.memoizedState === null || E === e) && E.child !== null) {
              E.child.return = E, E = E.child;
              continue;
            }
            if (E === e) break e;
            for (; E.sibling === null; ) {
              if (E.return === null || E.return === e) break e;
              C === E && (C = null), E = E.return;
            }
            C === E && (C = null), E.sibling.return = E.return, E = E.sibling;
          }
        }
        break;
      case 19:
        Vt(t, e), Jt(e), r & 4 && Ru(e);
        break;
      case 21:
        break;
      default:
        Vt(
          t,
          e
        ), Jt(e);
    }
  }
  function Jt(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        e: {
          for (var n = e.return; n !== null; ) {
            if (Tu(n)) {
              var r = n;
              break e;
            }
            n = n.return;
          }
          throw Error(d(160));
        }
        switch (r.tag) {
          case 5:
            var l = r.stateNode;
            r.flags & 32 && (pn(l, ""), r.flags &= -33);
            var i = zu(e);
            ss(e, i, l);
            break;
          case 3:
          case 4:
            var o = r.stateNode.containerInfo, a = zu(e);
            os(e, a, o);
            break;
          default:
            throw Error(d(161));
        }
      } catch (f) {
        $e(e, e.return, f);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function Md(e, t, n) {
    M = e, $u(e);
  }
  function $u(e, t, n) {
    for (var r = (e.mode & 1) !== 0; M !== null; ) {
      var l = M, i = l.child;
      if (l.tag === 22 && r) {
        var o = l.memoizedState !== null || Ei;
        if (!o) {
          var a = l.alternate, f = a !== null && a.memoizedState !== null || lt;
          a = Ei;
          var w = lt;
          if (Ei = o, (lt = f) && !w) for (M = l; M !== null; ) o = M, f = o.child, o.tag === 22 && o.memoizedState !== null ? Du(l) : f !== null ? (f.return = o, M = f) : Du(l);
          for (; i !== null; ) M = i, $u(i), i = i.sibling;
          M = l, Ei = a, lt = w;
        }
        Mu(e);
      } else (l.subtreeFlags & 8772) !== 0 && i !== null ? (i.return = l, M = i) : Mu(e);
    }
  }
  function Mu(e) {
    for (; M !== null; ) {
      var t = M;
      if ((t.flags & 8772) !== 0) {
        var n = t.alternate;
        try {
          if ((t.flags & 8772) !== 0) switch (t.tag) {
            case 0:
            case 11:
            case 15:
              lt || Pi(5, t);
              break;
            case 1:
              var r = t.stateNode;
              if (t.flags & 4 && !lt) if (n === null) r.componentDidMount();
              else {
                var l = t.elementType === t.type ? n.memoizedProps : Ut(t.type, n.memoizedProps);
                r.componentDidUpdate(l, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate);
              }
              var i = t.updateQueue;
              i !== null && Ia(t, i, r);
              break;
            case 3:
              var o = t.updateQueue;
              if (o !== null) {
                if (n = null, t.child !== null) switch (t.child.tag) {
                  case 5:
                    n = t.child.stateNode;
                    break;
                  case 1:
                    n = t.child.stateNode;
                }
                Ia(t, o, n);
              }
              break;
            case 5:
              var a = t.stateNode;
              if (n === null && t.flags & 4) {
                n = a;
                var f = t.memoizedProps;
                switch (t.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    f.autoFocus && n.focus();
                    break;
                  case "img":
                    f.src && (n.src = f.src);
                }
              }
              break;
            case 6:
              break;
            case 4:
              break;
            case 12:
              break;
            case 13:
              if (t.memoizedState === null) {
                var w = t.alternate;
                if (w !== null) {
                  var C = w.memoizedState;
                  if (C !== null) {
                    var E = C.dehydrated;
                    E !== null && sl(E);
                  }
                }
              }
              break;
            case 19:
            case 17:
            case 21:
            case 22:
            case 23:
            case 25:
              break;
            default:
              throw Error(d(163));
          }
          lt || t.flags & 512 && is(t);
        } catch (S) {
          $e(t, t.return, S);
        }
      }
      if (t === e) {
        M = null;
        break;
      }
      if (n = t.sibling, n !== null) {
        n.return = t.return, M = n;
        break;
      }
      M = t.return;
    }
  }
  function Iu(e) {
    for (; M !== null; ) {
      var t = M;
      if (t === e) {
        M = null;
        break;
      }
      var n = t.sibling;
      if (n !== null) {
        n.return = t.return, M = n;
        break;
      }
      M = t.return;
    }
  }
  function Du(e) {
    for (; M !== null; ) {
      var t = M;
      try {
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            var n = t.return;
            try {
              Pi(4, t);
            } catch (f) {
              $e(t, n, f);
            }
            break;
          case 1:
            var r = t.stateNode;
            if (typeof r.componentDidMount == "function") {
              var l = t.return;
              try {
                r.componentDidMount();
              } catch (f) {
                $e(t, l, f);
              }
            }
            var i = t.return;
            try {
              is(t);
            } catch (f) {
              $e(t, i, f);
            }
            break;
          case 5:
            var o = t.return;
            try {
              is(t);
            } catch (f) {
              $e(t, o, f);
            }
        }
      } catch (f) {
        $e(t, t.return, f);
      }
      if (t === e) {
        M = null;
        break;
      }
      var a = t.sibling;
      if (a !== null) {
        a.return = t.return, M = a;
        break;
      }
      M = t.return;
    }
  }
  var Id = Math.ceil, Ti = Me.ReactCurrentDispatcher, as = Me.ReactCurrentOwner, $t = Me.ReactCurrentBatchConfig, pe = 0, Qe = null, Ae = null, Ye = 0, Et = 0, Ir = Sn(0), Ue = 0, zl = null, nr = 0, zi = 0, us = 0, Ll = null, vt = null, cs = 0, Dr = 1 / 0, un = null, Li = !1, ds = null, Tn = null, Ri = !1, zn = null, Oi = 0, Rl = 0, fs = null, $i = -1, Mi = 0;
  function ut() {
    return (pe & 6) !== 0 ? Te() : $i !== -1 ? $i : $i = Te();
  }
  function Ln(e) {
    return (e.mode & 1) === 0 ? 1 : (pe & 2) !== 0 && Ye !== 0 ? Ye & -Ye : xd.transition !== null ? (Mi === 0 && (Mi = Ie()), Mi) : (e = fe, e !== 0 || (e = window.event, e = e === void 0 ? 16 : As(e.type)), e);
  }
  function Ht(e, t, n, r) {
    if (50 < Rl) throw Rl = 0, fs = null, Error(d(185));
    Gt(e, n, r), ((pe & 2) === 0 || e !== Qe) && (e === Qe && ((pe & 2) === 0 && (zi |= n), Ue === 4 && Rn(e, Ye)), gt(e, r), n === 1 && pe === 0 && (t.mode & 1) === 0 && (Dr = Te() + 500, ui && jn()));
  }
  function gt(e, t) {
    var n = e.callbackNode;
    ye(e, t);
    var r = X(e, e === Qe ? Ye : 0);
    if (r === 0) n !== null && Yr(n), e.callbackNode = null, e.callbackPriority = 0;
    else if (t = r & -r, e.callbackPriority !== t) {
      if (n != null && Yr(n), t === 1) e.tag === 0 ? yd(Au.bind(null, e)) : Ca(Au.bind(null, e)), md(function() {
        (pe & 6) === 0 && jn();
      }), n = null;
      else {
        switch (Gn(r)) {
          case 1:
            n = mr;
            break;
          case 4:
            n = Vl;
            break;
          case 16:
            n = Qn;
            break;
          case 536870912:
            n = Jr;
            break;
          default:
            n = Qn;
        }
        n = Ku(n, Fu.bind(null, e));
      }
      e.callbackPriority = t, e.callbackNode = n;
    }
  }
  function Fu(e, t) {
    if ($i = -1, Mi = 0, (pe & 6) !== 0) throw Error(d(327));
    var n = e.callbackNode;
    if (Fr() && e.callbackNode !== n) return null;
    var r = X(e, e === Qe ? Ye : 0);
    if (r === 0) return null;
    if ((r & 30) !== 0 || (r & e.expiredLanes) !== 0 || t) t = Ii(e, r);
    else {
      t = r;
      var l = pe;
      pe |= 2;
      var i = Uu();
      (Qe !== e || Ye !== t) && (un = null, Dr = Te() + 500, lr(e, t));
      do
        try {
          Ad();
          break;
        } catch (a) {
          bu(e, a);
        }
      while (!0);
      zo(), Ti.current = i, pe = l, Ae !== null ? t = 0 : (Qe = null, Ye = 0, t = Ue);
    }
    if (t !== 0) {
      if (t === 2 && (l = Ce(e), l !== 0 && (r = l, t = ps(e, l))), t === 1) throw n = zl, lr(e, 0), Rn(e, r), gt(e, Te()), n;
      if (t === 6) Rn(e, r);
      else {
        if (l = e.current.alternate, (r & 30) === 0 && !Dd(l) && (t = Ii(e, r), t === 2 && (i = Ce(e), i !== 0 && (r = i, t = ps(e, i))), t === 1)) throw n = zl, lr(e, 0), Rn(e, r), gt(e, Te()), n;
        switch (e.finishedWork = l, e.finishedLanes = r, t) {
          case 0:
          case 1:
            throw Error(d(345));
          case 2:
            ir(e, vt, un);
            break;
          case 3:
            if (Rn(e, r), (r & 130023424) === r && (t = cs + 500 - Te(), 10 < t)) {
              if (X(e, 0) !== 0) break;
              if (l = e.suspendedLanes, (l & r) !== r) {
                ut(), e.pingedLanes |= e.suspendedLanes & l;
                break;
              }
              e.timeoutHandle = xo(ir.bind(null, e, vt, un), t);
              break;
            }
            ir(e, vt, un);
            break;
          case 4:
            if (Rn(e, r), (r & 4194240) === r) break;
            for (t = e.eventTimes, l = -1; 0 < r; ) {
              var o = 31 - _(r);
              i = 1 << o, o = t[o], o > l && (l = o), r &= ~i;
            }
            if (r = l, r = Te() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * Id(r / 1960)) - r, 10 < r) {
              e.timeoutHandle = xo(ir.bind(null, e, vt, un), r);
              break;
            }
            ir(e, vt, un);
            break;
          case 5:
            ir(e, vt, un);
            break;
          default:
            throw Error(d(329));
        }
      }
    }
    return gt(e, Te()), e.callbackNode === n ? Fu.bind(null, e) : null;
  }
  function ps(e, t) {
    var n = Ll;
    return e.current.memoizedState.isDehydrated && (lr(e, t).flags |= 256), e = Ii(e, t), e !== 2 && (t = vt, vt = n, t !== null && ms(t)), e;
  }
  function ms(e) {
    vt === null ? vt = e : vt.push.apply(vt, e);
  }
  function Dd(e) {
    for (var t = e; ; ) {
      if (t.flags & 16384) {
        var n = t.updateQueue;
        if (n !== null && (n = n.stores, n !== null)) for (var r = 0; r < n.length; r++) {
          var l = n[r], i = l.getSnapshot;
          l = l.value;
          try {
            if (!At(i(), l)) return !1;
          } catch {
            return !1;
          }
        }
      }
      if (n = t.child, t.subtreeFlags & 16384 && n !== null) n.return = t, t = n;
      else {
        if (t === e) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e) return !0;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    }
    return !0;
  }
  function Rn(e, t) {
    for (t &= ~us, t &= ~zi, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
      var n = 31 - _(t), r = 1 << n;
      e[n] = -1, t &= ~r;
    }
  }
  function Au(e) {
    if ((pe & 6) !== 0) throw Error(d(327));
    Fr();
    var t = X(e, 0);
    if ((t & 1) === 0) return gt(e, Te()), null;
    var n = Ii(e, t);
    if (e.tag !== 0 && n === 2) {
      var r = Ce(e);
      r !== 0 && (t = r, n = ps(e, r));
    }
    if (n === 1) throw n = zl, lr(e, 0), Rn(e, t), gt(e, Te()), n;
    if (n === 6) throw Error(d(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = t, ir(e, vt, un), gt(e, Te()), null;
  }
  function hs(e, t) {
    var n = pe;
    pe |= 1;
    try {
      return e(t);
    } finally {
      pe = n, pe === 0 && (Dr = Te() + 500, ui && jn());
    }
  }
  function rr(e) {
    zn !== null && zn.tag === 0 && (pe & 6) === 0 && Fr();
    var t = pe;
    pe |= 1;
    var n = $t.transition, r = fe;
    try {
      if ($t.transition = null, fe = 1, e) return e();
    } finally {
      fe = r, $t.transition = n, pe = t, (pe & 6) === 0 && jn();
    }
  }
  function vs() {
    Et = Ir.current, Ne(Ir);
  }
  function lr(e, t) {
    e.finishedWork = null, e.finishedLanes = 0;
    var n = e.timeoutHandle;
    if (n !== -1 && (e.timeoutHandle = -1, pd(n)), Ae !== null) for (n = Ae.return; n !== null; ) {
      var r = n;
      switch (jo(r), r.tag) {
        case 1:
          r = r.type.childContextTypes, r != null && si();
          break;
        case 3:
          Or(), Ne(pt), Ne(tt), Fo();
          break;
        case 5:
          Io(r);
          break;
        case 4:
          Or();
          break;
        case 13:
          Ne(ze);
          break;
        case 19:
          Ne(ze);
          break;
        case 10:
          Lo(r.type._context);
          break;
        case 22:
        case 23:
          vs();
      }
      n = n.return;
    }
    if (Qe = e, Ae = e = On(e.current, null), Ye = Et = t, Ue = 0, zl = null, us = zi = nr = 0, vt = Ll = null, Zn !== null) {
      for (t = 0; t < Zn.length; t++) if (n = Zn[t], r = n.interleaved, r !== null) {
        n.interleaved = null;
        var l = r.next, i = n.pending;
        if (i !== null) {
          var o = i.next;
          i.next = l, r.next = o;
        }
        n.pending = r;
      }
      Zn = null;
    }
    return e;
  }
  function bu(e, t) {
    do {
      var n = Ae;
      try {
        if (zo(), xi.current = Si, wi) {
          for (var r = Le.memoizedState; r !== null; ) {
            var l = r.queue;
            l !== null && (l.pending = null), r = r.next;
          }
          wi = !1;
        }
        if (tr = 0, We = be = Le = null, Cl = !1, jl = 0, as.current = null, n === null || n.return === null) {
          Ue = 1, zl = t, Ae = null;
          break;
        }
        e: {
          var i = e, o = n.return, a = n, f = t;
          if (t = Ye, a.flags |= 32768, f !== null && typeof f == "object" && typeof f.then == "function") {
            var w = f, C = a, E = C.tag;
            if ((C.mode & 1) === 0 && (E === 0 || E === 11 || E === 15)) {
              var S = C.alternate;
              S ? (C.updateQueue = S.updateQueue, C.memoizedState = S.memoizedState, C.lanes = S.lanes) : (C.updateQueue = null, C.memoizedState = null);
            }
            var R = du(o);
            if (R !== null) {
              R.flags &= -257, fu(R, o, a, i, t), R.mode & 1 && cu(i, w, t), t = R, f = w;
              var D = t.updateQueue;
              if (D === null) {
                var A = /* @__PURE__ */ new Set();
                A.add(f), t.updateQueue = A;
              } else D.add(f);
              break e;
            } else {
              if ((t & 1) === 0) {
                cu(i, w, t), gs();
                break e;
              }
              f = Error(d(426));
            }
          } else if (Ee && a.mode & 1) {
            var De = du(o);
            if (De !== null) {
              (De.flags & 65536) === 0 && (De.flags |= 256), fu(De, o, a, i, t), Po($r(f, a));
              break e;
            }
          }
          i = f = $r(f, a), Ue !== 4 && (Ue = 2), Ll === null ? Ll = [i] : Ll.push(i), i = o;
          do {
            switch (i.tag) {
              case 3:
                i.flags |= 65536, t &= -t, i.lanes |= t;
                var v = au(i, f, t);
                Ma(i, v);
                break e;
              case 1:
                a = f;
                var m = i.type, y = i.stateNode;
                if ((i.flags & 128) === 0 && (typeof m.getDerivedStateFromError == "function" || y !== null && typeof y.componentDidCatch == "function" && (Tn === null || !Tn.has(y)))) {
                  i.flags |= 65536, t &= -t, i.lanes |= t;
                  var T = uu(i, a, t);
                  Ma(i, T);
                  break e;
                }
            }
            i = i.return;
          } while (i !== null);
        }
        Vu(n);
      } catch (U) {
        t = U, Ae === n && n !== null && (Ae = n = n.return);
        continue;
      }
      break;
    } while (!0);
  }
  function Uu() {
    var e = Ti.current;
    return Ti.current = Si, e === null ? Si : e;
  }
  function gs() {
    (Ue === 0 || Ue === 3 || Ue === 2) && (Ue = 4), Qe === null || (nr & 268435455) === 0 && (zi & 268435455) === 0 || Rn(Qe, Ye);
  }
  function Ii(e, t) {
    var n = pe;
    pe |= 2;
    var r = Uu();
    (Qe !== e || Ye !== t) && (un = null, lr(e, t));
    do
      try {
        Fd();
        break;
      } catch (l) {
        bu(e, l);
      }
    while (!0);
    if (zo(), pe = n, Ti.current = r, Ae !== null) throw Error(d(261));
    return Qe = null, Ye = 0, Ue;
  }
  function Fd() {
    for (; Ae !== null; ) Bu(Ae);
  }
  function Ad() {
    for (; Ae !== null && !Gi(); ) Bu(Ae);
  }
  function Bu(e) {
    var t = Qu(e.alternate, e, Et);
    e.memoizedProps = e.pendingProps, t === null ? Vu(e) : Ae = t, as.current = null;
  }
  function Vu(e) {
    var t = e;
    do {
      var n = t.alternate;
      if (e = t.return, (t.flags & 32768) === 0) {
        if (n = Ld(n, t, Et), n !== null) {
          Ae = n;
          return;
        }
      } else {
        if (n = Rd(n, t), n !== null) {
          n.flags &= 32767, Ae = n;
          return;
        }
        if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
        else {
          Ue = 6, Ae = null;
          return;
        }
      }
      if (t = t.sibling, t !== null) {
        Ae = t;
        return;
      }
      Ae = t = e;
    } while (t !== null);
    Ue === 0 && (Ue = 5);
  }
  function ir(e, t, n) {
    var r = fe, l = $t.transition;
    try {
      $t.transition = null, fe = 1, bd(e, t, n, r);
    } finally {
      $t.transition = l, fe = r;
    }
    return null;
  }
  function bd(e, t, n, r) {
    do
      Fr();
    while (zn !== null);
    if ((pe & 6) !== 0) throw Error(d(327));
    n = e.finishedWork;
    var l = e.finishedLanes;
    if (n === null) return null;
    if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(d(177));
    e.callbackNode = null, e.callbackPriority = 0;
    var i = n.lanes | n.childLanes;
    if (Zr(e, i), e === Qe && (Ae = Qe = null, Ye = 0), (n.subtreeFlags & 2064) === 0 && (n.flags & 2064) === 0 || Ri || (Ri = !0, Ku(Qn, function() {
      return Fr(), null;
    })), i = (n.flags & 15990) !== 0, (n.subtreeFlags & 15990) !== 0 || i) {
      i = $t.transition, $t.transition = null;
      var o = fe;
      fe = 1;
      var a = pe;
      pe |= 4, as.current = null, $d(e, n), Ou(n, e), od(go), Kl = !!vo, go = vo = null, e.current = n, Md(n), Xi(), pe = a, fe = o, $t.transition = i;
    } else e.current = n;
    if (Ri && (Ri = !1, zn = e, Oi = l), i = e.pendingLanes, i === 0 && (Tn = null), p(n.stateNode), gt(e, Te()), t !== null) for (r = e.onRecoverableError, n = 0; n < t.length; n++) l = t[n], r(l.value, { componentStack: l.stack, digest: l.digest });
    if (Li) throw Li = !1, e = ds, ds = null, e;
    return (Oi & 1) !== 0 && e.tag !== 0 && Fr(), i = e.pendingLanes, (i & 1) !== 0 ? e === fs ? Rl++ : (Rl = 0, fs = e) : Rl = 0, jn(), null;
  }
  function Fr() {
    if (zn !== null) {
      var e = Gn(Oi), t = $t.transition, n = fe;
      try {
        if ($t.transition = null, fe = 16 > e ? 16 : e, zn === null) var r = !1;
        else {
          if (e = zn, zn = null, Oi = 0, (pe & 6) !== 0) throw Error(d(331));
          var l = pe;
          for (pe |= 4, M = e.current; M !== null; ) {
            var i = M, o = i.child;
            if ((M.flags & 16) !== 0) {
              var a = i.deletions;
              if (a !== null) {
                for (var f = 0; f < a.length; f++) {
                  var w = a[f];
                  for (M = w; M !== null; ) {
                    var C = M;
                    switch (C.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Tl(8, C, i);
                    }
                    var E = C.child;
                    if (E !== null) E.return = C, M = E;
                    else for (; M !== null; ) {
                      C = M;
                      var S = C.sibling, R = C.return;
                      if (Pu(C), C === w) {
                        M = null;
                        break;
                      }
                      if (S !== null) {
                        S.return = R, M = S;
                        break;
                      }
                      M = R;
                    }
                  }
                }
                var D = i.alternate;
                if (D !== null) {
                  var A = D.child;
                  if (A !== null) {
                    D.child = null;
                    do {
                      var De = A.sibling;
                      A.sibling = null, A = De;
                    } while (A !== null);
                  }
                }
                M = i;
              }
            }
            if ((i.subtreeFlags & 2064) !== 0 && o !== null) o.return = i, M = o;
            else e: for (; M !== null; ) {
              if (i = M, (i.flags & 2048) !== 0) switch (i.tag) {
                case 0:
                case 11:
                case 15:
                  Tl(9, i, i.return);
              }
              var v = i.sibling;
              if (v !== null) {
                v.return = i.return, M = v;
                break e;
              }
              M = i.return;
            }
          }
          var m = e.current;
          for (M = m; M !== null; ) {
            o = M;
            var y = o.child;
            if ((o.subtreeFlags & 2064) !== 0 && y !== null) y.return = o, M = y;
            else e: for (o = m; M !== null; ) {
              if (a = M, (a.flags & 2048) !== 0) try {
                switch (a.tag) {
                  case 0:
                  case 11:
                  case 15:
                    Pi(9, a);
                }
              } catch (U) {
                $e(a, a.return, U);
              }
              if (a === o) {
                M = null;
                break e;
              }
              var T = a.sibling;
              if (T !== null) {
                T.return = a.return, M = T;
                break e;
              }
              M = a.return;
            }
          }
          if (pe = l, jn(), St && typeof St.onPostCommitFiberRoot == "function") try {
            St.onPostCommitFiberRoot(Kn, e);
          } catch {
          }
          r = !0;
        }
        return r;
      } finally {
        fe = n, $t.transition = t;
      }
    }
    return !1;
  }
  function Hu(e, t, n) {
    t = $r(n, t), t = au(e, t, 1), e = En(e, t, 1), t = ut(), e !== null && (Gt(e, 1, t), gt(e, t));
  }
  function $e(e, t, n) {
    if (e.tag === 3) Hu(e, e, n);
    else for (; t !== null; ) {
      if (t.tag === 3) {
        Hu(t, e, n);
        break;
      } else if (t.tag === 1) {
        var r = t.stateNode;
        if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (Tn === null || !Tn.has(r))) {
          e = $r(n, e), e = uu(t, e, 1), t = En(t, e, 1), e = ut(), t !== null && (Gt(t, 1, e), gt(t, e));
          break;
        }
      }
      t = t.return;
    }
  }
  function Ud(e, t, n) {
    var r = e.pingCache;
    r !== null && r.delete(t), t = ut(), e.pingedLanes |= e.suspendedLanes & n, Qe === e && (Ye & n) === n && (Ue === 4 || Ue === 3 && (Ye & 130023424) === Ye && 500 > Te() - cs ? lr(e, 0) : us |= n), gt(e, t);
  }
  function Wu(e, t) {
    t === 0 && ((e.mode & 1) === 0 ? t = 1 : (t = _e, _e <<= 1, (_e & 130023424) === 0 && (_e = 4194304)));
    var n = ut();
    e = on(e, t), e !== null && (Gt(e, t, n), gt(e, n));
  }
  function Bd(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), Wu(e, n);
  }
  function Vd(e, t) {
    var n = 0;
    switch (e.tag) {
      case 13:
        var r = e.stateNode, l = e.memoizedState;
        l !== null && (n = l.retryLane);
        break;
      case 19:
        r = e.stateNode;
        break;
      default:
        throw Error(d(314));
    }
    r !== null && r.delete(t), Wu(e, n);
  }
  var Qu;
  Qu = function(e, t, n) {
    if (e !== null) if (e.memoizedProps !== t.pendingProps || pt.current) ht = !0;
    else {
      if ((e.lanes & n) === 0 && (t.flags & 128) === 0) return ht = !1, zd(e, t, n);
      ht = (e.flags & 131072) !== 0;
    }
    else ht = !1, Ee && (t.flags & 1048576) !== 0 && ja(t, di, t.index);
    switch (t.lanes = 0, t.tag) {
      case 2:
        var r = t.type;
        Ni(e, t), e = t.pendingProps;
        var l = Nr(t, tt.current);
        Rr(t, n), l = Uo(null, t, r, e, l, n);
        var i = Bo();
        return t.flags |= 1, typeof l == "object" && l !== null && typeof l.render == "function" && l.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, mt(r) ? (i = !0, ai(t)) : i = !1, t.memoizedState = l.state !== null && l.state !== void 0 ? l.state : null, $o(t), l.updater = Ci, t.stateNode = l, l._reactInternals = t, Go(t, r, e, n), t = Jo(null, t, r, !0, i, n)) : (t.tag = 0, Ee && i && Co(t), at(null, t, l, n), t = t.child), t;
      case 16:
        r = t.elementType;
        e: {
          switch (Ni(e, t), e = t.pendingProps, l = r._init, r = l(r._payload), t.type = r, l = t.tag = Wd(r), e = Ut(r, e), l) {
            case 0:
              t = qo(null, t, r, e, n);
              break e;
            case 1:
              t = yu(null, t, r, e, n);
              break e;
            case 11:
              t = pu(null, t, r, e, n);
              break e;
            case 14:
              t = mu(null, t, r, Ut(r.type, e), n);
              break e;
          }
          throw Error(d(
            306,
            r,
            ""
          ));
        }
        return t;
      case 0:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Ut(r, l), qo(e, t, r, l, n);
      case 1:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Ut(r, l), yu(e, t, r, l, n);
      case 3:
        e: {
          if (xu(t), e === null) throw Error(d(387));
          r = t.pendingProps, i = t.memoizedState, l = i.element, $a(e, t), gi(t, r, null, n);
          var o = t.memoizedState;
          if (r = o.element, i.isDehydrated) if (i = { element: r, isDehydrated: !1, cache: o.cache, pendingSuspenseBoundaries: o.pendingSuspenseBoundaries, transitions: o.transitions }, t.updateQueue.baseState = i, t.memoizedState = i, t.flags & 256) {
            l = $r(Error(d(423)), t), t = wu(e, t, r, n, l);
            break e;
          } else if (r !== l) {
            l = $r(Error(d(424)), t), t = wu(e, t, r, n, l);
            break e;
          } else for (Nt = kn(t.stateNode.containerInfo.firstChild), jt = t, Ee = !0, bt = null, n = Ra(t, null, r, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
          else {
            if (Tr(), r === l) {
              t = an(e, t, n);
              break e;
            }
            at(e, t, r, n);
          }
          t = t.child;
        }
        return t;
      case 5:
        return Da(t), e === null && Eo(t), r = t.type, l = t.pendingProps, i = e !== null ? e.memoizedProps : null, o = l.children, yo(r, l) ? o = null : i !== null && yo(r, i) && (t.flags |= 32), gu(e, t), at(e, t, o, n), t.child;
      case 6:
        return e === null && Eo(t), null;
      case 13:
        return _u(e, t, n);
      case 4:
        return Mo(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = zr(t, null, r, n) : at(e, t, r, n), t.child;
      case 11:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Ut(r, l), pu(e, t, r, l, n);
      case 7:
        return at(e, t, t.pendingProps, n), t.child;
      case 8:
        return at(e, t, t.pendingProps.children, n), t.child;
      case 12:
        return at(e, t, t.pendingProps.children, n), t.child;
      case 10:
        e: {
          if (r = t.type._context, l = t.pendingProps, i = t.memoizedProps, o = l.value, Se(mi, r._currentValue), r._currentValue = o, i !== null) if (At(i.value, o)) {
            if (i.children === l.children && !pt.current) {
              t = an(e, t, n);
              break e;
            }
          } else for (i = t.child, i !== null && (i.return = t); i !== null; ) {
            var a = i.dependencies;
            if (a !== null) {
              o = i.child;
              for (var f = a.firstContext; f !== null; ) {
                if (f.context === r) {
                  if (i.tag === 1) {
                    f = sn(-1, n & -n), f.tag = 2;
                    var w = i.updateQueue;
                    if (w !== null) {
                      w = w.shared;
                      var C = w.pending;
                      C === null ? f.next = f : (f.next = C.next, C.next = f), w.pending = f;
                    }
                  }
                  i.lanes |= n, f = i.alternate, f !== null && (f.lanes |= n), Ro(
                    i.return,
                    n,
                    t
                  ), a.lanes |= n;
                  break;
                }
                f = f.next;
              }
            } else if (i.tag === 10) o = i.type === t.type ? null : i.child;
            else if (i.tag === 18) {
              if (o = i.return, o === null) throw Error(d(341));
              o.lanes |= n, a = o.alternate, a !== null && (a.lanes |= n), Ro(o, n, t), o = i.sibling;
            } else o = i.child;
            if (o !== null) o.return = i;
            else for (o = i; o !== null; ) {
              if (o === t) {
                o = null;
                break;
              }
              if (i = o.sibling, i !== null) {
                i.return = o.return, o = i;
                break;
              }
              o = o.return;
            }
            i = o;
          }
          at(e, t, l.children, n), t = t.child;
        }
        return t;
      case 9:
        return l = t.type, r = t.pendingProps.children, Rr(t, n), l = Rt(l), r = r(l), t.flags |= 1, at(e, t, r, n), t.child;
      case 14:
        return r = t.type, l = Ut(r, t.pendingProps), l = Ut(r.type, l), mu(e, t, r, l, n);
      case 15:
        return hu(e, t, t.type, t.pendingProps, n);
      case 17:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Ut(r, l), Ni(e, t), t.tag = 1, mt(r) ? (e = !0, ai(t)) : e = !1, Rr(t, n), ou(t, r, l), Go(t, r, l, n), Jo(null, t, r, !0, e, n);
      case 19:
        return Su(e, t, n);
      case 22:
        return vu(e, t, n);
    }
    throw Error(d(156, t.tag));
  };
  function Ku(e, t) {
    return Tt(e, t);
  }
  function Hd(e, t, n, r) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Mt(e, t, n, r) {
    return new Hd(e, t, n, r);
  }
  function ys(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function Wd(e) {
    if (typeof e == "function") return ys(e) ? 1 : 0;
    if (e != null) {
      if (e = e.$$typeof, e === wt) return 11;
      if (e === _t) return 14;
    }
    return 2;
  }
  function On(e, t) {
    var n = e.alternate;
    return n === null ? (n = Mt(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
  }
  function Di(e, t, n, r, l, i) {
    var o = 2;
    if (r = e, typeof e == "function") ys(e) && (o = 1);
    else if (typeof e == "string") o = 5;
    else e: switch (e) {
      case Fe:
        return or(n.children, l, i, t);
      case we:
        o = 8, l |= 8;
        break;
      case It:
        return e = Mt(12, n, t, l | 2), e.elementType = It, e.lanes = i, e;
      case ee:
        return e = Mt(13, n, t, l), e.elementType = ee, e.lanes = i, e;
      case Ve:
        return e = Mt(19, n, t, l), e.elementType = Ve, e.lanes = i, e;
      case me:
        return Fi(n, l, i, t);
      default:
        if (typeof e == "object" && e !== null) switch (e.$$typeof) {
          case ct:
            o = 10;
            break e;
          case xt:
            o = 9;
            break e;
          case wt:
            o = 11;
            break e;
          case _t:
            o = 14;
            break e;
          case Ge:
            o = 16, r = null;
            break e;
        }
        throw Error(d(130, e == null ? e : typeof e, ""));
    }
    return t = Mt(o, n, t, l), t.elementType = e, t.type = r, t.lanes = i, t;
  }
  function or(e, t, n, r) {
    return e = Mt(7, e, r, t), e.lanes = n, e;
  }
  function Fi(e, t, n, r) {
    return e = Mt(22, e, r, t), e.elementType = me, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
  }
  function xs(e, t, n) {
    return e = Mt(6, e, null, t), e.lanes = n, e;
  }
  function ws(e, t, n) {
    return t = Mt(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
  }
  function Qd(e, t, n, r, l) {
    this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Kt(0), this.expirationTimes = Kt(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Kt(0), this.identifierPrefix = r, this.onRecoverableError = l, this.mutableSourceEagerHydrationData = null;
  }
  function _s(e, t, n, r, l, i, o, a, f) {
    return e = new Qd(e, t, n, a, f), t === 1 ? (t = 1, i === !0 && (t |= 8)) : t = 0, i = Mt(3, null, null, t), e.current = i, i.stateNode = e, i.memoizedState = { element: r, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, $o(i), e;
  }
  function Kd(e, t, n) {
    var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: Re, key: r == null ? null : "" + r, children: e, containerInfo: t, implementation: n };
  }
  function Gu(e) {
    if (!e) return Cn;
    e = e._reactInternals;
    e: {
      if (en(e) !== e || e.tag !== 1) throw Error(d(170));
      var t = e;
      do {
        switch (t.tag) {
          case 3:
            t = t.stateNode.context;
            break e;
          case 1:
            if (mt(t.type)) {
              t = t.stateNode.__reactInternalMemoizedMergedChildContext;
              break e;
            }
        }
        t = t.return;
      } while (t !== null);
      throw Error(d(171));
    }
    if (e.tag === 1) {
      var n = e.type;
      if (mt(n)) return ka(e, n, t);
    }
    return t;
  }
  function Xu(e, t, n, r, l, i, o, a, f) {
    return e = _s(n, r, !0, e, l, i, o, a, f), e.context = Gu(null), n = e.current, r = ut(), l = Ln(n), i = sn(r, l), i.callback = t ?? null, En(n, i, l), e.current.lanes = l, Gt(e, l, r), gt(e, r), e;
  }
  function Ai(e, t, n, r) {
    var l = t.current, i = ut(), o = Ln(l);
    return n = Gu(n), t.context === null ? t.context = n : t.pendingContext = n, t = sn(i, o), t.payload = { element: e }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = En(l, t, o), e !== null && (Ht(e, l, o, i), vi(e, l, o)), o;
  }
  function bi(e) {
    if (e = e.current, !e.child) return null;
    switch (e.child.tag) {
      case 5:
        return e.child.stateNode;
      default:
        return e.child.stateNode;
    }
  }
  function Yu(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function ks(e, t) {
    Yu(e, t), (e = e.alternate) && Yu(e, t);
  }
  function Gd() {
    return null;
  }
  var qu = typeof reportError == "function" ? reportError : function(e) {
    console.error(e);
  };
  function Ss(e) {
    this._internalRoot = e;
  }
  Ui.prototype.render = Ss.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(d(409));
    Ai(e, t, null, null);
  }, Ui.prototype.unmount = Ss.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      rr(function() {
        Ai(null, e, null, null);
      }), t[tn] = null;
    }
  };
  function Ui(e) {
    this._internalRoot = e;
  }
  Ui.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = tl();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < xn.length && t !== 0 && t < xn[n].priority; n++) ;
      xn.splice(n, 0, e), n === 0 && Ds(e);
    }
  };
  function Cs(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function Bi(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
  }
  function Ju() {
  }
  function Xd(e, t, n, r, l) {
    if (l) {
      if (typeof r == "function") {
        var i = r;
        r = function() {
          var w = bi(o);
          i.call(w);
        };
      }
      var o = Xu(t, r, e, 0, null, !1, !1, "", Ju);
      return e._reactRootContainer = o, e[tn] = o.current, vl(e.nodeType === 8 ? e.parentNode : e), rr(), o;
    }
    for (; l = e.lastChild; ) e.removeChild(l);
    if (typeof r == "function") {
      var a = r;
      r = function() {
        var w = bi(f);
        a.call(w);
      };
    }
    var f = _s(e, 0, !1, null, null, !1, !1, "", Ju);
    return e._reactRootContainer = f, e[tn] = f.current, vl(e.nodeType === 8 ? e.parentNode : e), rr(function() {
      Ai(t, f, n, r);
    }), f;
  }
  function Vi(e, t, n, r, l) {
    var i = n._reactRootContainer;
    if (i) {
      var o = i;
      if (typeof l == "function") {
        var a = l;
        l = function() {
          var f = bi(o);
          a.call(f);
        };
      }
      Ai(t, o, e, l);
    } else o = Xd(n, t, e, l, r);
    return bi(o);
  }
  hr = function(e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var n = ne(t.pendingLanes);
          n !== 0 && (hn(t, n | 1), gt(t, Te()), (pe & 6) === 0 && (Dr = Te() + 500, jn()));
        }
        break;
      case 13:
        rr(function() {
          var r = on(e, 1);
          if (r !== null) {
            var l = ut();
            Ht(r, e, 1, l);
          }
        }), ks(e, 1);
    }
  }, el = function(e) {
    if (e.tag === 13) {
      var t = on(e, 134217728);
      if (t !== null) {
        var n = ut();
        Ht(t, e, 134217728, n);
      }
      ks(e, 134217728);
    }
  }, Ft = function(e) {
    if (e.tag === 13) {
      var t = Ln(e), n = on(e, t);
      if (n !== null) {
        var r = ut();
        Ht(n, e, t, r);
      }
      ks(e, t);
    }
  }, tl = function() {
    return fe;
  }, vr = function(e, t) {
    var n = fe;
    try {
      return fe = e, t();
    } finally {
      fe = n;
    }
  }, Qt = function(e, t, n) {
    switch (t) {
      case "input":
        if (Pt(e, n), t = n.name, n.type === "radio" && t != null) {
          for (n = e; n.parentNode; ) n = n.parentNode;
          for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
            var r = n[t];
            if (r !== e && r.form === e.form) {
              var l = oi(r);
              if (!l) throw Error(d(90));
              br(r), Pt(r, l);
            }
          }
        }
        break;
      case "textarea":
        Oe(e, n);
        break;
      case "select":
        t = n.value, t != null && te(e, !!n.multiple, t, !1);
    }
  }, Fl = hs, Bn = rr;
  var Yd = { usingClientEntryPoint: !1, Events: [xl, Cr, oi, Kr, Dl, hs] }, Ol = { findFiberByHostInstance: Xn, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, qd = { bundleType: Ol.bundleType, version: Ol.version, rendererPackageName: Ol.rendererPackageName, rendererConfig: Ol.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: Me.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
    return e = Pe(e), e === null ? null : e.stateNode;
  }, findFiberByHostInstance: Ol.findFiberByHostInstance || Gd, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Hi = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Hi.isDisabled && Hi.supportsFiber) try {
      Kn = Hi.inject(qd), St = Hi;
    } catch {
    }
  }
  return yt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Yd, yt.createPortal = function(e, t) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!Cs(t)) throw Error(d(200));
    return Kd(e, t, null, n);
  }, yt.createRoot = function(e, t) {
    if (!Cs(e)) throw Error(d(299));
    var n = !1, r = "", l = qu;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (l = t.onRecoverableError)), t = _s(e, 1, !1, null, null, n, !1, r, l), e[tn] = t.current, vl(e.nodeType === 8 ? e.parentNode : e), new Ss(t);
  }, yt.findDOMNode = function(e) {
    if (e == null) return null;
    if (e.nodeType === 1) return e;
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(d(188)) : (e = Object.keys(e).join(","), Error(d(268, e)));
    return e = Pe(t), e = e === null ? null : e.stateNode, e;
  }, yt.flushSync = function(e) {
    return rr(e);
  }, yt.hydrate = function(e, t, n) {
    if (!Bi(t)) throw Error(d(200));
    return Vi(null, e, t, !0, n);
  }, yt.hydrateRoot = function(e, t, n) {
    if (!Cs(e)) throw Error(d(405));
    var r = n != null && n.hydratedSources || null, l = !1, i = "", o = qu;
    if (n != null && (n.unstable_strictMode === !0 && (l = !0), n.identifierPrefix !== void 0 && (i = n.identifierPrefix), n.onRecoverableError !== void 0 && (o = n.onRecoverableError)), t = Xu(t, null, e, 1, n ?? null, l, !1, i, o), e[tn] = t.current, vl(e), r) for (e = 0; e < r.length; e++) n = r[e], l = n._getVersion, l = l(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, l] : t.mutableSourceEagerHydrationData.push(
      n,
      l
    );
    return new Ui(t);
  }, yt.render = function(e, t, n) {
    if (!Bi(t)) throw Error(d(200));
    return Vi(null, e, t, !1, n);
  }, yt.unmountComponentAtNode = function(e) {
    if (!Bi(e)) throw Error(d(40));
    return e._reactRootContainer ? (rr(function() {
      Vi(null, null, e, !1, function() {
        e._reactRootContainer = null, e[tn] = null;
      });
    }), !0) : !1;
  }, yt.unstable_batchedUpdates = hs, yt.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
    if (!Bi(n)) throw Error(d(200));
    if (e == null || e._reactInternals === void 0) throw Error(d(38));
    return Vi(e, t, n, !1, r);
  }, yt.version = "18.3.1-next-f1338f8080-20240426", yt;
}
var oc;
function of() {
  if (oc) return Es.exports;
  oc = 1;
  function c() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(c);
      } catch (u) {
        console.error(u);
      }
  }
  return c(), Es.exports = lf(), Es.exports;
}
var sc;
function sf() {
  if (sc) return Wi;
  sc = 1;
  var c = of();
  return Wi.createRoot = c.createRoot, Wi.hydrateRoot = c.hydrateRoot, Wi;
}
var af = sf(), ae = Os();
const Rs = {
  enabled: !1,
  cron: "0 8 * * *",
  notify: !0,
  notify_on_failure_only: !1,
  skip_signed_today: !0,
  site_mode: "all",
  selected_sites: [],
  site_policies: {},
  retry_count: 1,
  delay_min_sec: 1,
  delay_max_sec: 4,
  concurrency: 2,
  timeout_sec: 20,
  clean_days: 30,
  ocr_enabled: !1,
  ocr_host: "",
  custom_rules: []
}, uf = {
  signed: { label: "签到成功", tone: "ok" },
  already: { label: "今日已签", tone: "info" },
  logged_in: { label: "保活有效", tone: "info" },
  visited: { label: "访问保活", tone: "info" },
  captcha_required: { label: "需验证码", tone: "warn" },
  cookie_expired: { label: "Cookie 失效", tone: "err" },
  cloudflare: { label: "CF 质询", tone: "warn" },
  failed: { label: "执行失败", tone: "err" },
  skipped: { label: "已跳过", tone: "neutral" }
}, cf = [
  { label: "每日 08:00", value: "0 8 * * *" },
  { label: "每日 00:15", value: "15 0 * * *" },
  { label: "早晚 8/20 点", value: "0 8,20 * * *" }
], df = [
  { value: "", label: "自动（默认）" },
  { value: "application/x-www-form-urlencoded", label: "Form 表单 (x-www-form-urlencoded)" },
  { value: "application/json", label: "JSON (application/json)" }
], ac = {
  gridTemplateColumns: "minmax(0, 1.35fr) 68px minmax(0, 1fr) 28px"
};
function zs(c) {
  return String(c || "").split(/[,，]/).map((u) => u.trim()).filter(Boolean);
}
function ff(c) {
  return !c || typeof c != "object" ? "" : Object.entries(c).filter(([u, d]) => u.trim() && String(d || "").trim()).map(([u, d]) => `${u.trim()}: ${String(d).trim()}`).join(`
`);
}
function pf(c) {
  const u = {};
  for (const d of String(c || "").split(/\r?\n/)) {
    const j = d.trim();
    if (!j) continue;
    const g = j.indexOf(":");
    if (g <= 0) continue;
    const N = j.slice(0, g).trim(), P = j.slice(g + 1).trim();
    N && P && (u[N] = P);
  }
  return Object.keys(u).length > 0 ? u : void 0;
}
function uc(c) {
  return (c || []).map((u, d) => {
    var j, g, N, P, L, b;
    return {
      uid: `rule-${d}-${u.site_id || u.domain || "new"}`,
      site_id: u.site_id && u.site_id > 0 ? u.site_id : void 0,
      domain: u.domain || "",
      method: u.method || "GET",
      path: u.path || "/attendance.php",
      step_mode: u.step_mode === "form" ? "form" : "direct",
      body: u.body || "",
      content_type: u.content_type || "",
      headers_text: ff(u.headers),
      success_text: (u.success_keywords || []).join(", "),
      already_text: (u.already_keywords || []).join(", "),
      fail_text: (u.fail_keywords || []).join(", "),
      ocr_flow_enabled: !!u.ocr_flow,
      ocr_code_path: ((j = u.ocr_flow) == null ? void 0 : j.code_path) || "",
      ocr_code_body: ((g = u.ocr_flow) == null ? void 0 : g.code_body) || "",
      ocr_code_field: ((N = u.ocr_flow) == null ? void 0 : N.code_field) || "",
      ocr_image_path: ((P = u.ocr_flow) == null ? void 0 : P.image_path) || "",
      ocr_submit_path: ((L = u.ocr_flow) == null ? void 0 : L.submit_path) || "",
      ocr_submit_body: ((b = u.ocr_flow) == null ? void 0 : b.submit_body) || ""
    };
  });
}
function pc(c) {
  return Array.isArray(c) ? c.map((u) => {
    const d = {
      method: (u.method || "GET").toUpperCase(),
      path: (u.path || "").trim(),
      step_mode: u.step_mode === "form" ? "form" : "direct"
    };
    if (u.site_id && u.site_id > 0 && (d.site_id = u.site_id), (u.domain || "").trim() && (d.domain = (u.domain || "").trim().toLowerCase()), (u.body || "").trim() && (d.body = u.body), (u.content_type || "").trim() && (d.content_type = (u.content_type || "").trim()), u.headers && typeof u.headers == "object") {
      const P = Object.keys(u.headers).map((L) => L.trim()).filter((L) => L && String(u.headers[L] || "").trim()).sort();
      if (P.length > 0) {
        const L = {};
        for (const b of P)
          L[b] = String(u.headers[b]).trim();
        d.headers = L;
      }
    }
    const j = Array.isArray(u.success_keywords) ? u.success_keywords.map((P) => P.trim()).filter(Boolean) : [];
    j.length > 0 && (d.success_keywords = j);
    const g = Array.isArray(u.already_keywords) ? u.already_keywords.map((P) => P.trim()).filter(Boolean) : [];
    g.length > 0 && (d.already_keywords = g);
    const N = Array.isArray(u.fail_keywords) ? u.fail_keywords.map((P) => P.trim()).filter(Boolean) : [];
    if (N.length > 0 && (d.fail_keywords = N), u.ocr_flow && typeof u.ocr_flow == "object") {
      const P = u.ocr_flow, L = {
        code_path: (P.code_path || "").trim(),
        image_path: (P.image_path || "").trim()
      };
      (P.code_body || "").trim() && (L.code_body = P.code_body.trim()), (P.code_field || "").trim() && (L.code_field = P.code_field.trim()), (P.submit_path || "").trim() && (L.submit_path = P.submit_path.trim()), (P.submit_body || "").trim() && (L.submit_body = P.submit_body.trim()), (L.code_path || L.image_path) && (d.ocr_flow = L);
    }
    return d;
  }) : [];
}
function mf(c) {
  return pc(
    c.map((u) => ({
      site_id: u.site_id && u.site_id > 0 ? u.site_id : void 0,
      domain: u.domain,
      method: u.method || "GET",
      path: u.path,
      step_mode: u.step_mode === "form" ? "form" : "direct",
      body: u.body,
      content_type: u.content_type,
      headers: pf(u.headers_text),
      success_keywords: zs(u.success_text),
      already_keywords: zs(u.already_text),
      fail_keywords: zs(u.fail_text),
      ocr_flow: u.ocr_flow_enabled ? {
        code_path: u.ocr_code_path.trim(),
        code_body: u.ocr_code_body.trim(),
        code_field: u.ocr_code_field.trim(),
        image_path: u.ocr_image_path.trim(),
        submit_path: u.ocr_submit_path.trim(),
        submit_body: u.ocr_submit_body.trim()
      } : void 0
    }))
  );
}
function cc(c) {
  const u = {};
  if (c != null && c.site_policies && typeof c.site_policies == "object")
    for (const [d, j] of Object.entries(c.site_policies))
      j && typeof j == "object" && (u[d] = {
        signin: !!j.signin,
        login: !!j.login
      });
  return {
    ...Rs,
    ...c || {},
    ocr_enabled: !!(c != null && c.ocr_enabled),
    ocr_host: String((c == null ? void 0 : c.ocr_host) || ""),
    selected_sites: Array.isArray(c == null ? void 0 : c.selected_sites) ? [...c.selected_sites] : [],
    site_policies: u,
    custom_rules: pc(c == null ? void 0 : c.custom_rules)
  };
}
function Mn(c, u) {
  const d = String(c);
  if (u.site_policies && Object.prototype.hasOwnProperty.call(u.site_policies, d))
    return u.site_policies[d];
  const j = u.selected_sites.includes(c);
  return u.site_mode === "include" ? { signin: j, login: !1 } : u.site_mode === "exclude" ? { signin: !j, login: !1 } : { signin: !0, login: !1 };
}
function In(c) {
  return c === "signed" || c === "already" || c === "logged_in" || c === "visited";
}
function Ar(c) {
  return c === "cookie_expired" || c === "cloudflare" || c === "captcha_required" || c === "failed";
}
function hf(c) {
  return c ? c.action === "login" || c.action === "signin" ? c.action : c.status === "logged_in" || c.status === "visited" ? "login" : "signin" : "signin";
}
function vf(c) {
  if (!c) return "—";
  const u = new Date(c);
  return Number.isNaN(u.getTime()) ? c : u.toLocaleString("zh-CN", { hour12: !1 });
}
function cn(c) {
  if (!c) return "";
  const u = new Date(c);
  return Number.isNaN(u.getTime()) ? "" : u.toLocaleTimeString("zh-CN", { hour12: !1, hour: "2-digit", minute: "2-digit" });
}
function gf(c) {
  return c === "signin" ? "仅签到" : c === "login" ? "仅模拟登录" : "按策略全部";
}
function yf(c) {
  return String(c || "").trim().replace(/^https?:\/\//i, "").replace(/^www\./i, "").replace(/\/.*$/, "");
}
function xf(c) {
  const u = String(c || "").trim();
  if (!u) return "";
  const d = u.match(/([0-9]+(?:\.[0-9]+)?)/);
  return d ? `+${d[1]}` : u.startsWith("+") ? u : `+${u}`;
}
function $s(c) {
  var d;
  const u = (d = c == null ? void 0 : c.schema) == null ? void 0 : d.toLowerCase();
  return u === "sunnypt" || u === "mtorrent";
}
function Ms(c, u) {
  return u != null && u.strategy ? u.strategy.startsWith("api:") : $s(c);
}
function mc(c, u) {
  var j;
  const d = Ms(u, c);
  return c.status === "cookie_expired" && d ? {
    label: (j = c.strategy) != null && j.endsWith(":missing_key") ? "缺少 API Key" : "API Key 失效",
    tone: "err"
  } : c.status === "cookie_expired" && c.strategy === "web:missing_cookie" ? { label: "缺少 Cookie", tone: "err" } : c.status === "logged_in" && d ? { label: "API 有效", tone: "info" } : uf[c.status] || { label: c.status, tone: "neutral" };
}
function dc(c, u, d) {
  var P;
  const j = c.site_today || u, g = c.latest_signin && c.latest_signin.signed_date === j ? c.latest_signin : void 0, N = c.latest_login && c.latest_login.signed_date === j ? c.latest_login : void 0;
  return Ar(g == null ? void 0 : g.status) || Ar(N == null ? void 0 : N.status) ? !0 : !!(((P = c.latest_signin) == null ? void 0 : P.status) === "captcha_required" && d.signin);
}
function wf(c, u, d, j) {
  const g = c.site_today || u, N = c.latest_signin, P = c.latest_login, L = !!(N && N.signed_date === g), b = !!(P && P.signed_date === g), I = [];
  N ? I.push(`签到(${N.signed_date} ${cn(N.updated_at)}): ${N.message}`) : I.push(`签到: ${d.signin ? "待今日执行" : "未启用"}`);
  const B = $s(c) ? "API 校验" : "模拟登录";
  P ? I.push(`${B}(${P.signed_date} ${cn(P.updated_at)}): ${P.message}`) : I.push(`${B}: ${d.login ? "待今日执行" : "未启用"}`);
  const O = I.join(`
`), K = !!((N == null ? void 0 : N.status) === "captcha_required" && (L || d.signin));
  if (c.enabled && K) {
    if (d.signin || !d.login)
      return {
        mode: "captcha_action",
        text: "需验证 · 切保活",
        tone: "warn",
        dot: "warn",
        tooltip: O
      };
    if (j)
      return {
        mode: "text",
        text: "已切保活 · 待保存",
        tone: "info",
        dot: "info",
        tooltip: O
      };
  }
  const ke = L && Ar(N == null ? void 0 : N.status) && N || b && Ar(P == null ? void 0 : P.status) && P || null;
  if (ke) {
    const ve = cn(ke.updated_at), J = mc(ke, c).label, Z = ke.status === "cloudflare" || ke.status === "captcha_required";
    return {
      mode: "text",
      text: ve ? `${J} · ${ve}` : J,
      tone: Z ? "warn" : "err",
      dot: c.enabled ? Z ? "warn" : "err" : "idle",
      tooltip: O
    };
  }
  if (L && In(N == null ? void 0 : N.status)) {
    const ve = cn(N == null ? void 0 : N.updated_at), J = xf(N == null ? void 0 : N.bonus_text);
    let Z;
    if (N != null && N.streak_days && N.streak_days > 0) {
      const ue = J || ve;
      Z = ue ? `连签 ${N.streak_days} 天 · ${ue}` : `连签 ${N.streak_days} 天`;
    } else J ? Z = `已签 · ${J}` : ve ? Z = `已签 · ${ve}` : Z = "今日已签";
    return {
      mode: "text",
      text: Z,
      tone: "ok",
      dot: c.enabled ? "ok" : "idle",
      tooltip: O
    };
  }
  if (b && In(P == null ? void 0 : P.status)) {
    const ve = cn(P == null ? void 0 : P.updated_at), J = Ms(c, P) ? "API 有效" : "保活有效";
    return {
      mode: "text",
      text: ve ? `${J} · ${ve}` : J,
      tone: "info",
      dot: c.enabled ? "info" : "idle",
      tooltip: O
    };
  }
  return c.enabled ? !d.signin && !d.login ? { mode: "text", text: "未启用", tone: "muted", dot: "idle", tooltip: O } : N != null && N.streak_days && N.streak_days > 0 ? { mode: "text", text: `连签 ${N.streak_days} 天 · 待签`, tone: "muted", dot: "idle", tooltip: O } : { mode: "text", text: "待今日执行", tone: "muted", dot: "idle", tooltip: O } : { mode: "text", text: "站点已禁用", tone: "muted", dot: "idle", tooltip: O };
}
function _f({
  title: c,
  description: u,
  actions: d,
  className: j = ""
}) {
  return /* @__PURE__ */ s.jsxs("div", { className: `flex flex-wrap items-center justify-between gap-3 ${j}`, children: [
    /* @__PURE__ */ s.jsxs("div", { className: "min-w-0", children: [
      /* @__PURE__ */ s.jsx("h2", { className: "text-[13.5px] font-semibold tracking-[-0.01em] text-[var(--fg-primary)] leading-5", children: c }),
      u && /* @__PURE__ */ s.jsx("p", { className: "mt-0.5 text-xs text-[var(--fg-muted)] truncate", children: u })
    ] }),
    d && /* @__PURE__ */ s.jsx("div", { className: "flex flex-wrap items-center gap-2 shrink-0", children: d })
  ] });
}
function kf({
  padding: c = "sm",
  selected: u = !1,
  className: d = "",
  style: j,
  children: g
}) {
  const N = c === "none" ? "p-0" : c === "xs" ? "p-2.5" : c === "md" ? "p-4" : "p-3", P = u ? "is-selected" : "";
  return /* @__PURE__ */ s.jsx("div", { style: j, className: `mp-well rounded-[10px] bg-[var(--surface-recessed)] ${N} ${P} ${d}`, children: g });
}
function Sf({
  status: c,
  className: u = ""
}) {
  const d = c === "ok" ? "bg-[var(--status-ok)]" : c === "warn" ? "bg-[var(--status-warn)]" : c === "err" ? "bg-[var(--status-err)]" : c === "accent" ? "bg-[var(--accent-primary)]" : "bg-[var(--fg-muted)]";
  return /* @__PURE__ */ s.jsx("span", { className: `inline-block h-1.5 w-1.5 rounded-full shrink-0 ${d} ${u}` });
}
function Cf({
  title: c,
  description: u,
  control: d,
  disabled: j = !1,
  className: g = ""
}) {
  return /* @__PURE__ */ s.jsxs(
    "div",
    {
      className: `mp-well flex items-center justify-between gap-3 rounded-[10px] bg-[var(--surface-recessed)] px-4 py-3 min-h-[44px] ${j ? "opacity-60" : ""} ${g}`,
      children: [
        /* @__PURE__ */ s.jsxs("div", { className: "min-w-0 flex-1", children: [
          /* @__PURE__ */ s.jsx("div", { className: "text-[13px] font-medium text-[var(--fg-primary)] leading-5", children: c }),
          u && /* @__PURE__ */ s.jsx("div", { className: "mt-0.5 text-xs text-[var(--fg-muted)] leading-4", children: u })
        ] }),
        /* @__PURE__ */ s.jsx("div", { className: "shrink-0 flex items-center gap-2", children: d })
      ]
    }
  );
}
function jf({
  selected: c = !1,
  size: u = "md",
  className: d = "",
  children: j,
  onClick: g,
  disabled: N
}) {
  const P = u === "sm" ? "h-7 px-2.5" : "h-8 px-3", L = c ? "bg-[var(--accent-soft)] text-[var(--accent-text)] border-[var(--accent-primary)]" : "bg-[var(--tile-bg)] text-[var(--fg-secondary)] border-transparent hover:bg-[var(--tile-hover-bg)] hover:text-[var(--fg-primary)]";
  return /* @__PURE__ */ s.jsx(
    "button",
    {
      type: "button",
      "aria-pressed": c,
      disabled: N,
      onClick: g,
      className: `inline-flex items-center justify-center gap-1.5 rounded-lg border text-xs font-medium whitespace-nowrap transition-colors cursor-pointer disabled:pointer-events-none disabled:opacity-50 ${P} ${L} ${d}`,
      children: j
    }
  );
}
function Nf({
  options: c,
  value: u,
  onValueChange: d
}) {
  return /* @__PURE__ */ s.jsx("div", { className: "mp-tab-groove inline-flex items-center gap-0.5 p-0.5 rounded-[9px] bg-[var(--surface-recessed)]", children: c.map((j) => {
    const g = j.value === u;
    return /* @__PURE__ */ s.jsxs(
      "button",
      {
        type: "button",
        onClick: () => d(j.value),
        className: `inline-flex items-center gap-1.5 h-7 px-2.5 rounded-md text-xs transition-colors cursor-pointer ${g ? "bg-[var(--bg-surface)] text-[var(--fg-primary)] font-semibold" : "text-[var(--fg-secondary)] font-medium hover:text-[var(--fg-primary)]"}`,
        children: [
          /* @__PURE__ */ s.jsx("span", { children: j.label }),
          j.badge !== void 0 && /* @__PURE__ */ s.jsx("span", { className: "mp-text-ui text-[var(--fg-muted)] tabular-nums", children: j.badge })
        ]
      },
      j.value
    );
  }) });
}
function Ef({
  visible: c,
  count: u,
  saving: d = !1,
  onSave: j,
  onDiscard: g,
  saveText: N = "保存配置",
  discardText: P = "还原"
}) {
  return c ? /* @__PURE__ */ s.jsxs("div", { className: "sticky bottom-4 z-20 mt-4 flex items-center justify-between gap-3 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-3", children: [
    /* @__PURE__ */ s.jsxs("div", { className: "flex items-center gap-2 text-[13px] font-medium text-[var(--fg-primary)]", children: [
      /* @__PURE__ */ s.jsx("span", { className: "h-1.5 w-1.5 rounded-full bg-[var(--status-warn)]" }),
      /* @__PURE__ */ s.jsx("span", { className: "tabular-nums", children: u && u > 0 ? `有 ${u} 项未保存更改` : "有未保存的策略更改" })
    ] }),
    /* @__PURE__ */ s.jsxs("div", { className: "flex items-center gap-2 shrink-0", children: [
      /* @__PURE__ */ s.jsx(
        "button",
        {
          type: "button",
          disabled: d,
          onClick: g,
          className: "h-8 px-2.5 rounded-lg text-xs font-medium text-[var(--fg-secondary)] hover:text-[var(--fg-primary)] hover:bg-[var(--tile-bg)] cursor-pointer",
          children: P
        }
      ),
      /* @__PURE__ */ s.jsx(
        "button",
        {
          type: "button",
          disabled: d,
          onClick: () => void j(),
          className: "h-8 px-2.5 rounded-lg text-xs font-medium bg-[var(--accent-primary)] text-[var(--accent-fg)] cursor-pointer",
          children: d ? "保存中..." : N
        }
      )
    ] })
  ] }) : null;
}
function fc({
  ui: c,
  label: u,
  icon: d,
  chevronIcon: j,
  variant: g = "secondary",
  size: N = "sm",
  disabled: P = !1,
  loading: L = !1,
  items: b
}) {
  const { Button: I, DropdownMenu: B, DropdownMenuTrigger: O, DropdownMenuContent: K, DropdownMenuItem: ke } = c, [ve, J] = ae.useState(!1);
  return B && O && K && ke ? /* @__PURE__ */ s.jsxs(B, { children: [
    /* @__PURE__ */ s.jsx(O, { asChild: !0, children: /* @__PURE__ */ s.jsxs(I, { variant: g, size: N, loading: L, disabled: P, children: [
      d,
      /* @__PURE__ */ s.jsx("span", { children: u }),
      j
    ] }) }),
    /* @__PURE__ */ s.jsx(K, { align: "end", children: b.map((ue) => /* @__PURE__ */ s.jsx(
      ke,
      {
        disabled: ue.disabled,
        onSelect: () => ue.onSelect(),
        className: ue.danger ? "text-[var(--status-err)]" : void 0,
        children: /* @__PURE__ */ s.jsxs("div", { className: "flex items-center gap-2 min-w-0", children: [
          ue.icon,
          /* @__PURE__ */ s.jsxs("div", { className: "min-w-0", children: [
            /* @__PURE__ */ s.jsx("div", { className: "text-xs font-medium leading-4", children: ue.label }),
            ue.hint && /* @__PURE__ */ s.jsx("div", { className: "text-[11px] text-[var(--fg-muted)] leading-4", children: ue.hint })
          ] })
        ] })
      },
      ue.key
    )) })
  ] }) : /* @__PURE__ */ s.jsxs("div", { className: "relative inline-flex", children: [
    /* @__PURE__ */ s.jsxs(
      I,
      {
        variant: g,
        size: N,
        loading: L,
        disabled: P,
        "aria-expanded": ve,
        onClick: () => J((ue) => !ue),
        children: [
          d,
          /* @__PURE__ */ s.jsx("span", { children: u }),
          j
        ]
      }
    ),
    ve && /* @__PURE__ */ s.jsx("div", { className: "absolute right-0 top-full mt-1 z-20 min-w-[180px] rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-1 space-y-0.5", children: b.map((ue) => /* @__PURE__ */ s.jsxs(
      "button",
      {
        type: "button",
        disabled: ue.disabled,
        onClick: () => {
          J(!1), ue.onSelect();
        },
        className: `w-full flex items-center gap-2 rounded-md px-2.5 py-1.5 text-left text-xs transition-colors hover:bg-[var(--tile-hover-bg)] cursor-pointer disabled:opacity-50 ${ue.danger ? "text-[var(--status-err)]" : "text-[var(--fg-primary)]"}`,
        children: [
          ue.icon,
          /* @__PURE__ */ s.jsx("span", { className: "truncate", children: ue.label })
        ]
      },
      ue.key
    )) })
  ] });
}
function Pf({
  useUnsavedGuardHook: c,
  isDirty: u,
  count: d
}) {
  const { guardDialog: j } = c(u, { count: d });
  return j || null;
}
function Tf({ pluginId: c = "AutoSignIn", sdk: u }) {
  var Hl, Jr, Kn, St;
  const { ui: d, api: j, toast: g } = u, N = (u == null ? void 0 : u.lucide) || {}, {
    Check: P,
    KeyRound: L,
    ChevronDown: b,
    ChevronRight: I,
    RefreshCw: B,
    Play: O,
    ShieldAlert: K,
    AlertTriangle: ke,
    CheckCircle2: ve,
    XCircle: J,
    Settings: Z,
    Plus: ue,
    Trash2: ot,
    Clock: qe,
    RotateCcw: Me
  } = N, {
    Surface: Je,
    Button: Re,
    Badge: Fe,
    Input: we,
    SearchInput: It,
    NumberInput: ct,
    Select: xt,
    Textarea: wt,
    Label: ee,
    Switch: Ve,
    InlineNote: _t,
    EmptyState: Ge,
    Skeleton: me,
    ConfirmDialog: z,
    DangerConfirmDialog: V
  } = d, $ = d.SegmentedControl || Nf, h = d.SectionHeader || _f, k = d.Well || kf, q = d.StatusDot || Sf, Y = d.SettingRow || Cf, le = d.ChoiceChip || jf, se = d.UnsavedChangesBar || Ef, [ce, ge] = ae.useState("board"), [de, st] = ae.useState(!0), [sr, br] = ae.useState(!1), [Dn, ar] = ae.useState(!1), [Ur, Fn] = ae.useState(!1), [Pt, Br] = ae.useState(null), [An, dn] = ae.useState(null), [te, Vr] = ae.useState(null), [xe, Oe] = ae.useState(Rs), [Dt, Ml] = ae.useState(Rs), [fn, Wt] = ae.useState([]), [bn, pn] = ae.useState(""), [Zt, Qi] = ae.useState("all"), [Un, Hr] = ae.useState("all"), [Il, ur] = ae.useState(null), [Wr, Qr] = ae.useState(null), cr = ae.useRef(null), Qt = `plugin/${c}/action`, dt = ae.useCallback(async () => {
    var p;
    try {
      const _ = await j.get(`${Qt}/overview`), x = _ == null ? void 0 : _.data;
      if (x) {
        Vr(x);
        const F = cc(x.config);
        Oe(F), Ml(F), Wt(uc(F.custom_rules));
      }
    } catch (_) {
      (p = g == null ? void 0 : g.error) == null || p.call(g, (_ == null ? void 0 : _.message) || "加载站点签到状态失败");
    } finally {
      st(!1);
    }
  }, [Qt, j, g]);
  ae.useEffect(() => {
    dt();
  }, [dt]), ae.useEffect(() => {
    if (typeof window > "u" || ce !== "board") return;
    const p = (_) => {
      var oe, _e;
      if (_.key !== "/" || _.metaKey || _.ctrlKey || _.altKey) return;
      const x = _.target, F = (oe = x == null ? void 0 : x.tagName) == null ? void 0 : oe.toLowerCase();
      if (F === "input" || F === "textarea" || F === "select" || x != null && x.isContentEditable) return;
      const H = (_e = cr.current) == null ? void 0 : _e.querySelector("input");
      H && (_.preventDefault(), H.focus());
    };
    return window.addEventListener("keydown", p), () => window.removeEventListener("keydown", p);
  }, [ce]);
  const ft = ae.useMemo(
    () => ({
      ...xe,
      custom_rules: mf(fn)
    }),
    [xe, fn]
  ), dr = ae.useMemo(() => {
    let p = 0;
    const _ = [
      "enabled",
      "cron",
      "notify",
      "notify_on_failure_only",
      "skip_signed_today",
      "site_mode",
      "retry_count",
      "delay_min_sec",
      "delay_max_sec",
      "concurrency",
      "timeout_sec",
      "clean_days",
      "ocr_enabled",
      "ocr_host"
    ];
    for (const F of _)
      ft[F] !== Dt[F] && p++;
    JSON.stringify(ft.selected_sites) !== JSON.stringify(Dt.selected_sites) && p++;
    const x = /* @__PURE__ */ new Set([
      ...Object.keys(ft.site_policies || {}),
      ...Object.keys(Dt.site_policies || {})
    ]);
    for (const F of x) {
      const H = Number(F);
      if (!Number.isFinite(H) || H <= 0) continue;
      const oe = Mn(H, ft), _e = Mn(H, Dt);
      (oe.signin !== _e.signin || oe.login !== _e.login) && p++;
    }
    return JSON.stringify(ft.custom_rules) !== JSON.stringify(Dt.custom_rules) && p++, p;
  }, [ft, Dt]), Kr = dr > 0, Dl = async () => {
    var p, _, x;
    br(!0);
    try {
      const F = await j.post(`${Qt}/config`, ft);
      if ((F == null ? void 0 : F.success) === !1) {
        (p = g == null ? void 0 : g.error) == null || p.call(g, (F == null ? void 0 : F.message) || "保存失败");
        return;
      }
      (_ = g == null ? void 0 : g.success) == null || _.call(g, (F == null ? void 0 : F.message) || "配置已保存"), await dt();
    } catch (F) {
      (x = g == null ? void 0 : g.error) == null || x.call(g, (F == null ? void 0 : F.message) || "保存配置失败");
    } finally {
      br(!1);
    }
  }, Fl = () => {
    const p = cc(Dt);
    Oe(p), Wt(uc(p.custom_rules));
  }, Bn = async (p, _) => {
    var F, H, oe, _e, ne;
    Br(_ ? "force" : p);
    try {
      const X = await j.post(`${Qt}/run`, { mode: p, force: _ });
      if ((X == null ? void 0 : X.success) === !1) {
        (F = g == null ? void 0 : g.error) == null || F.call(g, (X == null ? void 0 : X.message) || "批量任务执行失败");
        return;
      }
      const ie = X == null ? void 0 : X.data;
      if (ie) {
        const ye = (ie.signed_count || 0) + (ie.already_count || 0) + (ie.logged_in_count || 0) + (ie.visited_count || 0), Ce = (ie.failed_count || 0) + (ie.expired_count || 0) + (ie.captcha_count || 0), Ie = p === "signin" ? "批量签到" : p === "login" ? "批量模拟登录" : "批量任务";
        if ((ie.total_sites || 0) === 0)
          (H = g == null ? void 0 : g.info) == null || H.call(g, `${Ie}：当前没有符合条件的已启用站点`);
        else {
          const Kt = (ie.captcha_count || 0) > 0 ? `，需验证码 ${ie.captcha_count} 项` : "";
          (oe = g == null ? void 0 : g.success) == null || oe.call(g, `${Ie}完成：正常 ${ye} 项，跳过 ${ie.skipped_count || 0} 项${Kt}，需关注 ${Ce} 项`);
        }
      } else
        (_e = g == null ? void 0 : g.success) == null || _e.call(g, "任务已完成");
      await dt();
    } catch (X) {
      (ne = g == null ? void 0 : g.error) == null || ne.call(g, (X == null ? void 0 : X.message) || "执行批量任务失败");
    } finally {
      Br(null);
    }
  }, Vn = async (p, _, x) => {
    var oe, _e, ne, X, ie;
    const F = `${p}:${x}`;
    dn(F);
    const H = x === "login" ? "模拟登录" : "签到";
    try {
      const ye = await j.post(`${Qt}/site/sign`, { site_id: p, mode: x });
      if ((ye == null ? void 0 : ye.success) === !1) {
        (oe = g == null ? void 0 : g.error) == null || oe.call(g, (ye == null ? void 0 : ye.message) || `${_} ${H}失败`);
        return;
      }
      const Ce = ye == null ? void 0 : ye.data;
      Ce && In(Ce.status) ? (_e = g == null ? void 0 : g.success) == null || _e.call(g, `${_}（${H}）：${Ce.message}`) : Ce && Ce.status === "captcha_required" ? (ne = g == null ? void 0 : g.warning) == null || ne.call(g, `${_}：检测到图形验证码，建议改用「模拟登录」保活`) : (X = g == null ? void 0 : g.error) == null || X.call(g, `${_}（${H}）：${(Ce == null ? void 0 : Ce.message) || `${H}未成功`}`), await dt();
    } catch (ye) {
      (ie = g == null ? void 0 : g.error) == null || ie.call(g, (ye == null ? void 0 : ye.message) || `${_} ${H}请求失败`);
    } finally {
      dn(null);
    }
  }, fr = async () => {
    var p, _;
    ar(!0);
    try {
      await j.post(`${Qt}/history/clear`, {}), (p = g == null ? void 0 : g.success) == null || p.call(g, "已清空执行历史记录"), Fn(!1), ur(null), await dt();
    } catch (x) {
      (_ = g == null ? void 0 : g.error) == null || _.call(g, (x == null ? void 0 : x.message) || "清空历史失败");
    } finally {
      ar(!1);
    }
  }, Hn = (p, _) => {
    Oe((x) => ({
      ...x,
      site_policies: {
        ...x.site_policies,
        [String(p)]: _
      }
    }));
  }, pr = (p, _) => {
    Oe((x) => {
      const F = Mn(p, x);
      return {
        ...x,
        site_policies: {
          ...x.site_policies,
          [String(p)]: {
            ...F,
            [_]: !F[_]
          }
        }
      };
    });
  }, mn = (p, _) => {
    var x;
    Hn(p, { signin: !1, login: !0 }), (x = g == null ? void 0 : g.info) == null || x.call(g, `已将「${_}」切换为模拟登录草稿，点击底部「保存配置」生效`);
  }, Gr = (p, _) => {
    const x = p.filter((F) => F.enabled);
    x.length !== 0 && Oe((F) => {
      const H = { ...F.site_policies };
      for (const oe of x) {
        const _e = Mn(oe.id, F);
        H[String(oe.id)] = _(_e);
      }
      return { ...F, site_policies: H };
    });
  }, Wn = (p) => {
    Oe((_) => {
      const x = _.selected_sites.includes(p);
      return {
        ..._,
        selected_sites: x ? _.selected_sites.filter((F) => F !== p) : [..._.selected_sites, p]
      };
    });
  }, He = (te == null ? void 0 : te.sites) || [], kt = (te == null ? void 0 : te.today) || "", Xr = ae.useMemo(() => {
    const p = /* @__PURE__ */ new Map();
    for (const _ of He)
      p.set(_.id, _);
    return p;
  }, [He]), Ze = ae.useMemo(() => {
    var _e;
    let p = 0, _ = 0, x = 0, F = 0, H = 0, oe = 0;
    for (const ne of He) {
      const X = Mn(ne.id, xe);
      ne.enabled && (X.signin && p++, X.login && _++);
      const ie = ne.site_today || kt, ye = ne.latest_signin && ne.latest_signin.signed_date === ie ? ne.latest_signin : void 0, Ce = ne.latest_login && ne.latest_login.signed_date === ie ? ne.latest_login : void 0, Ie = dc(ne, kt, X), Kt = !Ie && (In(ye == null ? void 0 : ye.status) || In(Ce == null ? void 0 : Ce.status));
      ((ye == null ? void 0 : ye.status) === "captcha_required" || ((_e = ne.latest_signin) == null ? void 0 : _e.status) === "captcha_required" && X.signin) && oe++, Ie && x++, Kt && F++, (!ne.enabled || !X.signin && !X.login) && H++;
    }
    return {
      signinEnabled: p,
      loginEnabled: _,
      countAll: He.length,
      countFail: x,
      countOK: F,
      countOff: H,
      countCaptcha: oe
    };
  }, [He, xe, kt]), et = ae.useMemo(() => {
    const p = bn.trim().toLowerCase();
    return He.filter((_) => {
      if (p && !_.name.toLowerCase().includes(p) && !_.domain.toLowerCase().includes(p))
        return !1;
      const x = Mn(_.id, xe), F = _.site_today || kt, H = _.latest_signin && _.latest_signin.signed_date === F ? _.latest_signin : void 0, oe = _.latest_login && _.latest_login.signed_date === F ? _.latest_login : void 0, _e = dc(_, kt, x), ne = !_e && (In(H == null ? void 0 : H.status) || In(oe == null ? void 0 : oe.status));
      switch (Zt) {
        case "fail":
          return _e;
        case "ok":
          return ne;
        case "signin":
          return _.enabled && x.signin;
        case "login":
          return _.enabled && x.login;
        case "off":
          return !_.enabled || !x.signin && !x.login;
        default:
          return !0;
      }
    });
  }, [He, xe, Zt, bn, kt]), Al = ae.useMemo(() => {
    const p = (te == null ? void 0 : te.history) || [];
    return Un === "all" ? p : p.filter((_) => (_.failed_count || 0) + (_.expired_count || 0) + (_.captcha_count || 0) > 0);
  }, [te == null ? void 0 : te.history, Un]), en = ae.useMemo(
    () => {
      var p;
      return [
        { value: "board", label: "签到看板" },
        { value: "config", label: "策略与规则" },
        { value: "history", label: "执行历史", badge: ((p = te == null ? void 0 : te.history) == null ? void 0 : p.length) || 0 }
      ];
    },
    [(Hl = te == null ? void 0 : te.history) == null ? void 0 : Hl.length]
  ), bl = [
    { value: "all", label: "全部", count: Ze.countAll, numTone: "default" },
    {
      value: "fail",
      label: "需关注",
      count: Ze.countFail,
      numTone: Ze.countFail > 0 ? Ze.countFail > Ze.countCaptcha ? "err" : "warn" : "default",
      title: Ze.countFail > 0 && Ze.countCaptcha > 0 ? `含需验证码 ${Ze.countCaptcha} 项（点击筛选）` : "筛选失败、失效或需验证码的站点"
    },
    { value: "ok", label: "今日正常", count: Ze.countOK, numTone: "ok" },
    { value: "signin", label: "签到", count: Ze.signinEnabled, numTone: "ok" },
    { value: "login", label: "模拟登录", count: Ze.loginEnabled, numTone: "info" },
    { value: "off", label: "未启用", count: Ze.countOff, numTone: "default" }
  ], Ul = ae.useMemo(
    () => [
      { value: "", label: "按域名手动匹配" },
      ...He.map((p) => ({
        value: String(p.id),
        label: `${p.name} (${p.domain})`
      }))
    ],
    [He]
  ), Ki = () => {
    Wt((p) => [
      ...p,
      {
        uid: `rule-new-${Date.now()}-${p.length}`,
        domain: "",
        method: "GET",
        path: "/attendance.php",
        step_mode: "direct",
        body: "",
        content_type: "",
        headers_text: "",
        success_text: "",
        already_text: "",
        fail_text: "",
        ocr_flow_enabled: !1,
        ocr_code_path: "",
        ocr_code_body: "",
        ocr_code_field: "",
        ocr_image_path: "",
        ocr_submit_path: "",
        ocr_submit_body: ""
      }
    ]);
  }, Pe = (p, _) => {
    Wt((x) => x.map((F) => F.uid === p ? { ...F, ..._ } : F));
  }, Bl = (p) => {
    Wt((_) => _.filter((x) => x.uid !== p));
  }, Tt = Pt !== null, Yr = (p, _) => p ? p.status === "captcha_required" ? K ? /* @__PURE__ */ s.jsx(K, { className: "h-3.5 w-3.5 shrink-0 text-[var(--status-warn)]" }) : null : _ && p.status === "cloudflare" ? ke ? /* @__PURE__ */ s.jsx(ke, { className: "h-3.5 w-3.5 shrink-0 text-[var(--status-warn)]" }) : null : _ && Ar(p.status) ? J ? /* @__PURE__ */ s.jsx(J, { className: "h-3.5 w-3.5 shrink-0 text-[var(--status-err)]" }) : null : _ && In(p.status) ? ve ? /* @__PURE__ */ s.jsx(ve, { className: "h-3.5 w-3.5 shrink-0 text-[var(--status-ok)]" }) : null : qe ? /* @__PURE__ */ s.jsx(qe, { className: "h-3.5 w-3.5 shrink-0 text-[var(--fg-muted)]" }) : null : qe ? /* @__PURE__ */ s.jsx(qe, { className: "h-3.5 w-3.5 shrink-0 text-[var(--fg-muted)]" }) : null, Gi = (p) => p === "info" ? /* @__PURE__ */ s.jsx("span", { className: "inline-block h-1.5 w-1.5 rounded-full shrink-0 bg-[var(--status-info)]" }) : /* @__PURE__ */ s.jsx(q, { status: p }), Xi = [
    {
      key: "signin",
      label: "仅执行全部签到",
      hint: `覆盖 ${Ze.signinEnabled} 个已启用签到站点`,
      icon: P ? /* @__PURE__ */ s.jsx(P, { className: "h-3.5 w-3.5 text-[var(--status-ok)]" }) : null,
      disabled: de || Tt,
      onSelect: () => void Bn("signin", !1)
    },
    {
      key: "login",
      label: "仅执行全部模拟登录",
      hint: `覆盖 ${Ze.loginEnabled} 个已启用保活站点`,
      icon: L ? /* @__PURE__ */ s.jsx(L, { className: "h-3.5 w-3.5 text-[var(--status-info)]" }) : null,
      disabled: de || Tt,
      onSelect: () => void Bn("login", !1)
    },
    {
      key: "force",
      label: "强制重跑全部",
      hint: "忽略今日已完成状态，重新执行全部策略",
      icon: Me ? /* @__PURE__ */ s.jsx(Me, { className: "h-3.5 w-3.5 text-[var(--status-warn)]" }) : null,
      disabled: de || Tt,
      onSelect: () => void Bn("auto", !0)
    }
  ], Te = [
    {
      key: "select-signin",
      label: "当前筛选全选签到",
      hint: `对当前 ${et.filter((p) => p.enabled).length} 个启用站开启自动签到`,
      icon: P ? /* @__PURE__ */ s.jsx(P, { className: "h-3.5 w-3.5 text-[var(--status-ok)]" }) : null,
      disabled: et.length === 0,
      onSelect: () => Gr(et, (p) => ({ ...p, signin: !0 }))
    },
    {
      key: "select-login",
      label: "当前筛选全选模拟登录",
      hint: "开启模拟登录刷新活跃度，不触碰签到接口",
      icon: L ? /* @__PURE__ */ s.jsx(L, { className: "h-3.5 w-3.5 text-[var(--status-info)]" }) : null,
      disabled: et.length === 0,
      onSelect: () => Gr(et, (p) => ({ ...p, login: !0 }))
    },
    {
      key: "clear-policy",
      label: "清空当前筛选策略",
      hint: "关闭签到与模拟登录定时策略（可还原恢复）",
      icon: ot ? /* @__PURE__ */ s.jsx(ot, { className: "h-3.5 w-3.5" }) : null,
      danger: !0,
      disabled: et.length === 0,
      onSelect: () => Gr(et, () => ({ signin: !1, login: !1 }))
    }
  ], qr = (p, _) => /* @__PURE__ */ s.jsxs(
    "div",
    {
      className: "rounded-[10px] bg-[var(--bg-surface)] border border-[var(--border-subtle)] overflow-hidden min-w-0",
      children: [
        /* @__PURE__ */ s.jsxs(
          "div",
          {
            className: "grid items-center gap-1.5 px-2.5 py-1.5 bg-[var(--surface-recessed)] border-b border-[var(--border-subtle)] text-[11px] font-medium text-[var(--fg-muted)]",
            style: ac,
            children: [
              /* @__PURE__ */ s.jsx("span", { children: "站点" }),
              /* @__PURE__ */ s.jsx("span", { children: "策略" }),
              /* @__PURE__ */ s.jsx("span", { className: "text-right", children: "今日状态" }),
              /* @__PURE__ */ s.jsx("span", { className: "sr-only", children: "执行" })
            ]
          }
        ),
        /* @__PURE__ */ s.jsx("div", { children: p.map((x, F) => {
          const H = Mn(x.id, xe), oe = Mn(x.id, Dt), _e = H.signin !== oe.signin || H.login !== oe.login, ne = x.site_today || kt, X = x.latest_signin, ie = x.latest_login, ye = !!(X && X.signed_date === ne), Ce = !!(ie && ie.signed_date === ne), Ie = wf(x, kt, H, _e), Kt = yf(x.domain), Gt = An === `${x.id}:signin`, Zr = An === `${x.id}:login`, hn = Gt || Zr, fe = An !== null && !hn, Gn = H.signin ? "signin" : H.login ? "login" : "signin", hr = Gn === "login" ? ie : X, el = Gn === "login" ? Ce : ye, Ft = $s(x), tl = Gn === "login" ? Ft ? "API 校验" : "模拟登录" : "签到", vr = Wr === x.id, nl = Ie.tone === "ok" ? "text-[var(--status-ok)]" : Ie.tone === "info" ? "text-[var(--status-info)]" : Ie.tone === "warn" ? "text-[var(--status-warn)]" : Ie.tone === "err" ? "text-[var(--status-err)]" : "text-[var(--fg-muted)]";
          return /* @__PURE__ */ s.jsxs(
            "div",
            {
              className: F > 0 ? "border-t border-[var(--border-subtle)]" : void 0,
              children: [
                /* @__PURE__ */ s.jsxs(
                  "div",
                  {
                    className: `group grid items-center gap-1.5 px-2.5 min-h-[36px] py-1 transition-colors hover:bg-[var(--tile-bg)] ${x.enabled ? "" : "opacity-50"} ${_e ? "bg-[var(--accent-soft)]" : ""}`,
                    style: ac,
                    children: [
                      /* @__PURE__ */ s.jsxs("div", { className: "flex items-center gap-1.5 min-w-0", children: [
                        Gi(Ie.dot),
                        /* @__PURE__ */ s.jsxs("div", { className: "flex items-baseline gap-1.5 min-w-0 flex-1", children: [
                          /* @__PURE__ */ s.jsx(
                            "span",
                            {
                              className: "text-[13px] font-medium text-[var(--fg-primary)] truncate mp-privacy shrink-0",
                              style: { maxWidth: "62%" },
                              title: x.name,
                              children: x.name
                            }
                          ),
                          Kt && /* @__PURE__ */ s.jsx(
                            "span",
                            {
                              className: "font-mono text-[11px] text-[var(--fg-muted)] truncate mp-privacy min-w-0",
                              title: x.domain,
                              children: Kt
                            }
                          )
                        ] })
                      ] }),
                      /* @__PURE__ */ s.jsxs("div", { className: "inline-flex items-center gap-1 shrink-0", children: [
                        /* @__PURE__ */ s.jsx(
                          "button",
                          {
                            type: "button",
                            disabled: !x.enabled,
                            "aria-pressed": H.signin,
                            "aria-label": `切换 ${x.name} 自动签到策略`,
                            title: H.signin ? "每日自动签到：已开启（点击关闭）" : "每日自动签到：未开启（点击开启）",
                            onClick: () => pr(x.id, "signin"),
                            style: H.signin ? { borderColor: "color-mix(in srgb, var(--status-ok) 38%, transparent)" } : void 0,
                            className: `h-6 px-2 rounded-md border text-[11px] leading-none transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${H.signin ? "bg-[var(--status-ok-soft)] text-[var(--status-ok)] font-medium" : "bg-transparent text-[var(--fg-muted)] border-[var(--border-hairline)] hover:text-[var(--fg-primary)] hover:border-[var(--border-strong)]"}`,
                            children: "签"
                          }
                        ),
                        /* @__PURE__ */ s.jsx(
                          "button",
                          {
                            type: "button",
                            disabled: !x.enabled,
                            "aria-pressed": H.login,
                            "aria-label": Ft ? `切换 ${x.name} API 连通校验策略` : `切换 ${x.name} 模拟登录策略`,
                            title: Ft ? H.login ? `每日 API 连通校验（${(x.schema || "").trim().toLowerCase() === "mtorrent" ? "POST /member/profile" : "GET /profile"}，仅用 API Key）：已开启（点击关闭）` : `每日 API 连通校验（${(x.schema || "").trim().toLowerCase() === "mtorrent" ? "POST /member/profile" : "GET /profile"}，仅用 API Key）：未开启（点击开启）` : H.login ? "每日模拟登录：已开启（点击关闭）" : "每日模拟登录：未开启（点击开启）",
                            onClick: () => pr(x.id, "login"),
                            style: H.login ? { borderColor: "color-mix(in srgb, var(--status-info) 38%, transparent)" } : void 0,
                            className: `h-6 px-2 rounded-md border text-[11px] leading-none transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${H.login ? "bg-[var(--status-info-soft)] text-[var(--status-info)] font-medium" : "bg-transparent text-[var(--fg-muted)] border-[var(--border-hairline)] hover:text-[var(--fg-primary)] hover:border-[var(--border-strong)]"}`,
                            children: "登"
                          }
                        )
                      ] }),
                      /* @__PURE__ */ s.jsx("div", { className: "flex items-center justify-end min-w-0", children: Ie.mode === "captcha_action" ? /* @__PURE__ */ s.jsx(
                        "button",
                        {
                          type: "button",
                          disabled: !x.enabled,
                          title: `${Ie.tooltip}
点击切换为「仅模拟登录保活」草稿`,
                          "aria-label": `将 ${x.name} 从签到切换为模拟登录保活`,
                          onClick: () => mn(x.id, x.name),
                          style: { borderColor: "color-mix(in srgb, var(--status-warn) 38%, transparent)" },
                          className: "h-6 px-2 rounded-md border bg-[var(--status-warn-soft)] text-[var(--status-warn)] text-[11px] font-medium leading-none whitespace-nowrap transition-colors hover:bg-[var(--tile-hover-bg)] cursor-pointer disabled:opacity-40",
                          children: Ie.text
                        }
                      ) : /* @__PURE__ */ s.jsx(
                        "button",
                        {
                          type: "button",
                          "aria-expanded": vr,
                          title: `${Ie.tooltip}
点击展开/收起详情与分项执行`,
                          onClick: () => Qr(vr ? null : x.id),
                          className: `max-w-full text-right text-[11px] leading-4 tabular-nums truncate rounded-md px-1 py-0.5 transition-colors hover:bg-[var(--tile-hover-bg)] cursor-pointer focus-visible:outline-none ${nl}`,
                          children: Ie.text
                        }
                      ) }),
                      /* @__PURE__ */ s.jsx("div", { className: "flex items-center justify-end", children: /* @__PURE__ */ s.jsx(
                        "button",
                        {
                          type: "button",
                          disabled: !x.enabled || Tt || fe || hn,
                          "aria-label": `立即执行 ${x.name} ${tl}`,
                          title: `立即执行 ${x.name}（${tl}）；点击状态文字可展开「仅签 / 仅登」`,
                          onClick: () => void Vn(x.id, x.name, Gn),
                          className: `mp-touch-target w-6 h-6 rounded-md inline-flex items-center justify-center text-[var(--fg-muted)] hover:bg-[var(--tile-hover-bg)] hover:text-[var(--fg-primary)] transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${hn ? "opacity-100" : "opacity-40 group-hover:opacity-100 group-focus-within:opacity-100 focus-visible:opacity-100"}`,
                          children: hn ? B && /* @__PURE__ */ s.jsx(B, { className: "h-3 w-3 animate-spin" }) : el && Ar(hr == null ? void 0 : hr.status) ? Me && /* @__PURE__ */ s.jsx(Me, { className: "h-3 w-3" }) : O && /* @__PURE__ */ s.jsx(O, { className: "h-3 w-3" })
                        }
                      ) })
                    ]
                  }
                ),
                vr && /* @__PURE__ */ s.jsxs("div", { className: "bg-[var(--surface-recessed)] border-t border-[var(--border-subtle)] px-2.5 py-2 space-y-1.5", children: [
                  /* @__PURE__ */ s.jsxs("div", { className: "flex items-start gap-1.5 min-w-0 text-[11px] leading-4", children: [
                    /* @__PURE__ */ s.jsx("span", { className: "mt-0.5 shrink-0", children: Yr(X, ye) }),
                    /* @__PURE__ */ s.jsx("span", { className: "text-[var(--fg-muted)] shrink-0", children: "签到" }),
                    /* @__PURE__ */ s.jsx("span", { className: "text-[var(--fg-secondary)] break-words min-w-0 flex-1", children: X ? X.message : H.signin ? "待今日执行" : "未启用定时" }),
                    (X == null ? void 0 : X.updated_at) && /* @__PURE__ */ s.jsx("span", { className: "font-mono tabular-nums text-[var(--fg-muted)] shrink-0", children: ye ? cn(X.updated_at) : `${X.signed_date} ${cn(X.updated_at)}` })
                  ] }),
                  /* @__PURE__ */ s.jsxs("div", { className: "flex items-start gap-1.5 min-w-0 text-[11px] leading-4", children: [
                    /* @__PURE__ */ s.jsx("span", { className: "mt-0.5 shrink-0", children: Yr(ie, Ce) }),
                    /* @__PURE__ */ s.jsx("span", { className: "text-[var(--fg-muted)] shrink-0", children: Ft ? "校验" : "保活" }),
                    /* @__PURE__ */ s.jsx("span", { className: "text-[var(--fg-secondary)] break-words min-w-0 flex-1", children: ie ? ie.message : H.login ? "待今日执行" : "未启用定时" }),
                    (ie == null ? void 0 : ie.updated_at) && /* @__PURE__ */ s.jsx("span", { className: "font-mono tabular-nums text-[var(--fg-muted)] shrink-0", children: Ce ? cn(ie.updated_at) : `${ie.signed_date} ${cn(ie.updated_at)}` })
                  ] }),
                  /* @__PURE__ */ s.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-[var(--border-subtle)]", children: [
                    /* @__PURE__ */ s.jsx("span", { className: "text-[11px] font-mono text-[var(--fg-muted)] truncate mp-privacy", children: x.domain }),
                    /* @__PURE__ */ s.jsxs("div", { className: "flex items-center gap-1.5 shrink-0", children: [
                      (X == null ? void 0 : X.status) === "captcha_required" && (H.signin || !H.login) && /* @__PURE__ */ s.jsx(
                        "button",
                        {
                          type: "button",
                          disabled: !x.enabled,
                          onClick: () => mn(x.id, x.name),
                          className: "h-6 px-2 rounded-md bg-[var(--status-warn-soft)] text-[var(--status-warn)] text-[11px] font-medium hover:bg-[var(--tile-hover-bg)] transition-colors cursor-pointer disabled:opacity-40",
                          children: "切保活"
                        }
                      ),
                      /* @__PURE__ */ s.jsxs(
                        "button",
                        {
                          type: "button",
                          disabled: !x.enabled || Tt || fe || Gt,
                          "aria-label": `立即执行 ${x.name} 单站签到`,
                          onClick: () => void Vn(x.id, x.name, "signin"),
                          className: "inline-flex items-center gap-1 h-6 px-2 rounded-md bg-[var(--tile-bg)] text-[var(--fg-secondary)] text-[11px] font-medium hover:bg-[var(--tile-hover-bg)] hover:text-[var(--fg-primary)] transition-colors cursor-pointer disabled:opacity-40",
                          children: [
                            O && /* @__PURE__ */ s.jsx(O, { className: "h-3 w-3 shrink-0" }),
                            /* @__PURE__ */ s.jsx("span", { children: Gt ? "签到中..." : "仅签" })
                          ]
                        }
                      ),
                      /* @__PURE__ */ s.jsxs(
                        "button",
                        {
                          type: "button",
                          disabled: !x.enabled || Tt || fe || Zr,
                          "aria-label": Ft ? `立即执行 ${x.name} API 连通校验` : `立即执行 ${x.name} 模拟登录`,
                          title: Ft ? `立即执行只读 API 连通性校验（${(x.schema || "").trim().toLowerCase() === "mtorrent" ? "POST /member/profile" : "GET /profile"}）` : void 0,
                          onClick: () => void Vn(x.id, x.name, "login"),
                          className: "inline-flex items-center gap-1 h-6 px-2 rounded-md bg-[var(--tile-bg)] text-[var(--fg-secondary)] text-[11px] font-medium hover:bg-[var(--tile-hover-bg)] hover:text-[var(--fg-primary)] transition-colors cursor-pointer disabled:opacity-40",
                          children: [
                            L && /* @__PURE__ */ s.jsx(L, { className: "h-3 w-3 shrink-0" }),
                            /* @__PURE__ */ s.jsx("span", { children: Zr ? Ft ? "校验中..." : "保活中..." : Ft ? "校验" : "仅登" })
                          ]
                        }
                      )
                    ] })
                  ] })
                ] })
              ]
            },
            x.id
          );
        }) })
      ]
    },
    `ops-panel-${_}`
  ), mr = Math.ceil(et.length / 2), Vl = et.slice(0, mr), Qn = et.slice(mr);
  return /* @__PURE__ */ s.jsxs("div", { className: "space-y-3", children: [
    /* @__PURE__ */ s.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-2", children: [
      /* @__PURE__ */ s.jsx($, { value: ce, onValueChange: ge, options: en, size: "sm" }),
      /* @__PURE__ */ s.jsxs("div", { className: "flex items-center gap-1.5 shrink-0", children: [
        /* @__PURE__ */ s.jsxs(Re, { variant: "secondary", size: "sm", onClick: () => void dt(), disabled: de || Tt, children: [
          B && /* @__PURE__ */ s.jsx(B, { className: "h-3.5 w-3.5" }),
          "刷新"
        ] }),
        /* @__PURE__ */ s.jsxs(
          Re,
          {
            variant: "primary",
            size: "sm",
            loading: Pt === "auto",
            disabled: de || Tt && Pt !== "auto",
            onClick: () => void Bn("auto", !1),
            children: [
              O && /* @__PURE__ */ s.jsx(O, { className: "h-3.5 w-3.5" }),
              Pt === "auto" ? "执行中..." : "执行全部"
            ]
          }
        ),
        /* @__PURE__ */ s.jsx(
          fc,
          {
            ui: d,
            label: Pt && Pt !== "auto" ? "执行中..." : "分项",
            chevronIcon: b ? /* @__PURE__ */ s.jsx(b, { className: "h-3.5 w-3.5 text-[var(--fg-muted)]" }) : null,
            variant: "secondary",
            size: "sm",
            loading: Pt !== null && Pt !== "auto",
            disabled: de || Tt,
            items: Xi
          }
        )
      ] })
    ] }),
    (te == null ? void 0 : te.sites_error) && /* @__PURE__ */ s.jsxs(_t, { tone: "warn", children: [
      "读取宿主站点列表失败（请确认已授予「读取站点脱敏列表」与「代表站点发起受控请求」权限）：",
      te.sites_error
    ] }),
    ce === "board" && /* @__PURE__ */ s.jsxs("div", { className: "space-y-3", children: [
      /* @__PURE__ */ s.jsx("div", { className: "flex flex-wrap items-center justify-between gap-2", children: de ? me ? /* @__PURE__ */ s.jsx(me, { className: "h-7 w-full" }) : /* @__PURE__ */ s.jsx("div", { className: "h-7 flex items-center text-xs text-[var(--fg-muted)]", children: "加载概览中..." }) : /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
        /* @__PURE__ */ s.jsx("div", { className: "flex flex-wrap items-center gap-1 min-w-0", children: bl.map((p) => {
          const _ = Zt === p.value, x = p.numTone === "ok" ? "text-[var(--status-ok)]" : p.numTone === "info" ? "text-[var(--status-info)]" : p.numTone === "warn" ? "text-[var(--status-warn)]" : p.numTone === "err" ? "text-[var(--status-err)]" : "text-[var(--fg-primary)]";
          return /* @__PURE__ */ s.jsxs(
            "button",
            {
              type: "button",
              title: p.title,
              "aria-pressed": _,
              onClick: () => Qi(
                p.value === "all" || _ ? "all" : p.value
              ),
              className: `inline-flex items-center gap-1.5 h-7 px-2 rounded-md border text-[11px] whitespace-nowrap transition-colors cursor-pointer ${_ ? "bg-[var(--tile-hover-bg)] border-[var(--border-strong)] text-[var(--fg-primary)] font-medium" : "bg-[var(--bg-surface)] border-transparent text-[var(--fg-secondary)] hover:bg-[var(--tile-bg)] hover:text-[var(--fg-primary)]"}`,
              children: [
                /* @__PURE__ */ s.jsx("span", { children: p.label }),
                /* @__PURE__ */ s.jsx("span", { className: `font-semibold tabular-nums ${x}`, children: p.count })
              ]
            },
            p.value
          );
        }) }),
        /* @__PURE__ */ s.jsxs("div", { className: "flex items-center gap-1.5 shrink-0 w-full sm:w-auto justify-end", children: [
          /* @__PURE__ */ s.jsx("div", { ref: cr, className: "flex-1 sm:w-60", children: It ? /* @__PURE__ */ s.jsx(
            It,
            {
              size: "sm",
              value: bn,
              onValueChange: pn,
              placeholder: "搜索站名或域名 (/)"
            }
          ) : /* @__PURE__ */ s.jsx(
            we,
            {
              value: bn,
              onChange: (p) => pn(p.target.value),
              placeholder: "搜索站名或域名 (/)"
            }
          ) }),
          et.length > 0 && /* @__PURE__ */ s.jsx(
            fc,
            {
              ui: d,
              label: "批量策略",
              icon: Z ? /* @__PURE__ */ s.jsx(Z, { className: "h-3.5 w-3.5" }) : null,
              chevronIcon: b ? /* @__PURE__ */ s.jsx(b, { className: "h-3.5 w-3.5 text-[var(--fg-muted)]" }) : null,
              variant: "secondary",
              size: "sm",
              items: Te
            }
          )
        ] })
      ] }) }),
      de ? /* @__PURE__ */ s.jsx("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-3", children: [0, 1].map((p) => /* @__PURE__ */ s.jsx(
        "div",
        {
          className: "rounded-[10px] bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-2.5 space-y-2",
          children: me ? /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
            /* @__PURE__ */ s.jsx(me, { className: "h-6 w-full" }),
            /* @__PURE__ */ s.jsx(me, { className: "h-7 w-full" }),
            /* @__PURE__ */ s.jsx(me, { className: "h-7 w-full" }),
            /* @__PURE__ */ s.jsx(me, { className: "h-7 w-full" }),
            /* @__PURE__ */ s.jsx(me, { className: "h-7 w-full" }),
            /* @__PURE__ */ s.jsx(me, { className: "h-7 w-full" })
          ] }) : /* @__PURE__ */ s.jsx("div", { className: "py-6 text-center text-xs text-[var(--fg-muted)]", children: "加载站点中..." })
        },
        `skel-col-${p}`
      )) }) : et.length === 0 ? /* @__PURE__ */ s.jsx(Je, { padding: "md", children: /* @__PURE__ */ s.jsx(
        Ge,
        {
          title: He.length === 0 ? "暂无私站可管理" : "没有符合筛选条件的站点",
          description: He.length === 0 ? "请先在「站点管理」中添加并启用 PT 站点，并确保为本插件授予 site:read 与 site:fetch 权限。" : "可清空搜索词或点击上方「全部」胶囊恢复完整列表。"
        }
      ) }) : et.length === 1 ? /* @__PURE__ */ s.jsx("div", { className: "grid grid-cols-1 gap-3", children: qr(et, 0) }) : /* @__PURE__ */ s.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-3 items-start", children: [
        qr(Vl, 0),
        Qn.length > 0 && qr(Qn, 1)
      ] })
    ] }),
    ce === "config" && /* @__PURE__ */ s.jsxs("div", { className: "space-y-3", children: [
      /* @__PURE__ */ s.jsxs(Je, { padding: "none", className: "p-3 space-y-3", children: [
        /* @__PURE__ */ s.jsx(
          h,
          {
            title: "调度与执行策略",
            description: "配置每日定时、通知与请求参数；单站「签 / 登」策略可在「签到看板」直接切换",
            actions: /* @__PURE__ */ s.jsx(Fe, { tone: xe.enabled ? "ok" : "neutral", children: xe.enabled ? `定时开启 · ${xe.cron}` : "定时未启用" })
          }
        ),
        /* @__PURE__ */ s.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-2", children: [
          /* @__PURE__ */ s.jsx(
            Y,
            {
              title: "启用每日定时任务",
              description: "按下方 5 段 Cron 自动执行已勾选的签到与模拟登录",
              control: /* @__PURE__ */ s.jsx(
                Ve,
                {
                  checked: xe.enabled,
                  onCheckedChange: (p) => Oe((_) => ({ ..._, enabled: p }))
                }
              )
            }
          ),
          /* @__PURE__ */ s.jsx(
            Y,
            {
              title: "跳过今日已完成动作",
              description: "同一天内已成功签到或已模拟登录的对应动作自动跳过",
              control: /* @__PURE__ */ s.jsx(
                Ve,
                {
                  checked: xe.skip_signed_today,
                  onCheckedChange: (p) => Oe((_) => ({ ..._, skip_signed_today: p }))
                }
              )
            }
          ),
          /* @__PURE__ */ s.jsx(
            Y,
            {
              title: "推送执行汇总通知",
              description: "批量任务完成后推送签到、验证码提醒与模拟登录汇总",
              control: /* @__PURE__ */ s.jsx(
                Ve,
                {
                  checked: xe.notify,
                  onCheckedChange: (p) => Oe((_) => ({ ..._, notify: p }))
                }
              )
            }
          ),
          /* @__PURE__ */ s.jsx(
            Y,
            {
              title: "仅异常/失效时通知",
              description: "全部正常时静默，仅失败、Cookie / API Key 失效或需验证码时告警",
              control: /* @__PURE__ */ s.jsx(
                Ve,
                {
                  checked: xe.notify_on_failure_only,
                  onCheckedChange: (p) => Oe((_) => ({ ..._, notify_on_failure_only: p }))
                }
              )
            }
          )
        ] }),
        /* @__PURE__ */ s.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-3", children: [
          /* @__PURE__ */ s.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ s.jsxs("div", { children: [
              /* @__PURE__ */ s.jsx(ee, { children: "定时 Cron（5 段）" }),
              /* @__PURE__ */ s.jsx(
                we,
                {
                  value: xe.cron,
                  onChange: (p) => Oe((_) => ({ ..._, cron: p.target.value })),
                  placeholder: "0 8 * * *",
                  className: "font-mono"
                }
              )
            ] }),
            /* @__PURE__ */ s.jsx("div", { className: "flex flex-wrap gap-1", children: cf.map((p) => /* @__PURE__ */ s.jsx(
              le,
              {
                size: "sm",
                selected: xe.cron === p.value,
                onClick: () => Oe((_) => ({ ..._, cron: p.value })),
                children: p.label
              },
              p.value
            )) })
          ] }),
          /* @__PURE__ */ s.jsxs("div", { children: [
            /* @__PURE__ */ s.jsx(ee, { children: "未单独配置站点的默认策略" }),
            /* @__PURE__ */ s.jsx(
              xt,
              {
                value: xe.site_mode,
                onValueChange: (p) => Oe((_) => ({ ..._, site_mode: p })),
                options: [
                  { value: "all", label: "新站点默认启用签到" },
                  { value: "include", label: "仅下方选中站点默认签到" },
                  { value: "exclude", label: "排除下方选中站点" }
                ]
              }
            )
          ] }),
          /* @__PURE__ */ s.jsxs("div", { children: [
            /* @__PURE__ */ s.jsx(ee, { children: "并发数（1–4）" }),
            /* @__PURE__ */ s.jsx(
              ct,
              {
                value: xe.concurrency,
                min: 1,
                max: 4,
                onValueChange: (p) => Oe((_) => ({ ..._, concurrency: p }))
              }
            )
          ] }),
          /* @__PURE__ */ s.jsxs("div", { children: [
            /* @__PURE__ */ s.jsx(ee, { children: "失败重试次数（0–3）" }),
            /* @__PURE__ */ s.jsx(
              ct,
              {
                value: xe.retry_count,
                min: 0,
                max: 3,
                onValueChange: (p) => Oe((_) => ({ ..._, retry_count: p }))
              }
            )
          ] }),
          /* @__PURE__ */ s.jsxs("div", { children: [
            /* @__PURE__ */ s.jsx(ee, { children: "站间最小延迟（秒）" }),
            /* @__PURE__ */ s.jsx(
              ct,
              {
                value: xe.delay_min_sec,
                min: 0,
                max: 30,
                onValueChange: (p) => Oe((_) => ({ ..._, delay_min_sec: p }))
              }
            )
          ] }),
          /* @__PURE__ */ s.jsxs("div", { children: [
            /* @__PURE__ */ s.jsx(ee, { children: "单站超时（5–30 秒）" }),
            /* @__PURE__ */ s.jsx(
              ct,
              {
                value: xe.timeout_sec,
                min: 5,
                max: 30,
                onValueChange: (p) => Oe((_) => ({ ..._, timeout_sec: p }))
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ s.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-3 items-center", children: [
          /* @__PURE__ */ s.jsx(
            Y,
            {
              title: "启用图形验证码 OCR",
              description: "带「OCR 验证码流程」的自定义规则遇到图形验证码时，调用 OCR 服务识别后提交",
              control: /* @__PURE__ */ s.jsx(
                Ve,
                {
                  checked: xe.ocr_enabled,
                  onCheckedChange: (p) => Oe((_) => ({ ..._, ocr_enabled: p }))
                }
              )
            }
          ),
          /* @__PURE__ */ s.jsxs("div", { children: [
            /* @__PURE__ */ s.jsx(ee, { children: "OCR 服务地址（moviepilot-ocr）" }),
            /* @__PURE__ */ s.jsx(
              we,
              {
                value: xe.ocr_host,
                onChange: (p) => Oe((_) => ({ ..._, ocr_host: p.target.value })),
                placeholder: "http://127.0.0.1:39899",
                className: "font-mono"
              }
            )
          ] })
        ] }),
        xe.site_mode !== "all" && /* @__PURE__ */ s.jsxs(k, { padding: "xs", className: "space-y-1.5", children: [
          /* @__PURE__ */ s.jsxs(ee, { className: "mb-0", children: [
            xe.site_mode === "include" ? "默认参与签到的站点" : "默认排除签到的站点",
            "（已选",
            " ",
            /* @__PURE__ */ s.jsx("span", { className: "tabular-nums", children: xe.selected_sites.length }),
            " 个；看板中单独切换的策略优先）"
          ] }),
          /* @__PURE__ */ s.jsx("div", { className: "flex flex-wrap gap-1.5", children: He.map((p) => {
            const _ = xe.selected_sites.includes(p.id);
            return /* @__PURE__ */ s.jsx(le, { size: "sm", selected: _, onClick: () => Wn(p.id), children: /* @__PURE__ */ s.jsx("span", { className: "mp-privacy", children: p.name }) }, p.id);
          }) })
        ] })
      ] }),
      /* @__PURE__ */ s.jsxs(Je, { padding: "none", className: "p-3 space-y-3", children: [
        /* @__PURE__ */ s.jsx(
          h,
          {
            title: "自定义站点签到规则（可选）",
            description: "默认自动适配标准直签、两步表单、首页发现、JSON 响应与 GBK/Big5 编码；非标准端点按站补充",
            actions: /* @__PURE__ */ s.jsxs(Re, { variant: "secondary", size: "sm", onClick: Ki, children: [
              ue && /* @__PURE__ */ s.jsx(ue, { className: "h-3.5 w-3.5" }),
              "新增规则"
            ] })
          }
        ),
        fn.length === 0 ? /* @__PURE__ */ s.jsx(_t, { tone: "neutral", children: "当前未配置自定义规则；带图形验证码或无签到入口的站点可在「签到看板」关闭「签」并开启「登」保活。" }) : /* @__PURE__ */ s.jsx("div", { className: "space-y-2", children: fn.map((p, _) => /* @__PURE__ */ s.jsxs(k, { padding: "xs", className: "space-y-2", children: [
          /* @__PURE__ */ s.jsxs("div", { className: "flex items-center justify-between gap-2", children: [
            /* @__PURE__ */ s.jsxs("span", { className: "text-xs font-medium text-[var(--fg-secondary)] tabular-nums", children: [
              "规则 #",
              _ + 1
            ] }),
            /* @__PURE__ */ s.jsx(
              Re,
              {
                variant: "ghost",
                size: "icon-xs",
                className: "mp-touch-target text-[var(--fg-muted)] hover:text-[var(--status-err)]",
                "aria-label": `删除自定义规则 #${_ + 1}`,
                onClick: () => Bl(p.uid),
                children: ot && /* @__PURE__ */ s.jsx(ot, { className: "h-3.5 w-3.5" })
              }
            )
          ] }),
          /* @__PURE__ */ s.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-4 gap-2", children: [
            /* @__PURE__ */ s.jsxs("div", { children: [
              /* @__PURE__ */ s.jsx(ee, { children: "绑定站点" }),
              /* @__PURE__ */ s.jsx(
                xt,
                {
                  value: p.site_id ? String(p.site_id) : "",
                  onValueChange: (x) => {
                    if (!x) {
                      Pe(p.uid, { site_id: void 0 });
                      return;
                    }
                    const F = Number(x), H = He.find((oe) => oe.id === F);
                    Pe(p.uid, {
                      site_id: F,
                      domain: H ? H.domain : p.domain
                    });
                  },
                  options: Ul
                }
              )
            ] }),
            /* @__PURE__ */ s.jsxs("div", { children: [
              /* @__PURE__ */ s.jsx(ee, { children: "匹配域名" }),
              /* @__PURE__ */ s.jsx(
                we,
                {
                  value: p.domain,
                  onChange: (x) => Pe(p.uid, { domain: x.target.value }),
                  placeholder: "site.example.com",
                  className: "font-mono mp-privacy"
                }
              )
            ] }),
            /* @__PURE__ */ s.jsxs("div", { children: [
              /* @__PURE__ */ s.jsx(ee, { children: "请求模式" }),
              /* @__PURE__ */ s.jsx(
                xt,
                {
                  value: p.step_mode,
                  onValueChange: (x) => Pe(p.uid, { step_mode: x === "form" ? "form" : "direct" }),
                  options: [
                    { value: "direct", label: "直接请求（GET / POST）" },
                    { value: "form", label: "两步表单（先 GET 再提交）" }
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ s.jsxs("div", { children: [
              /* @__PURE__ */ s.jsx(ee, { children: "HTTP 方法" }),
              /* @__PURE__ */ s.jsx(
                xt,
                {
                  value: p.method,
                  onValueChange: (x) => Pe(p.uid, { method: x }),
                  options: [
                    { value: "GET", label: "GET" },
                    { value: "POST", label: "POST" }
                  ]
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ s.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-2", children: [
            /* @__PURE__ */ s.jsxs("div", { children: [
              /* @__PURE__ */ s.jsx(ee, { children: "相对签到路径（须以 / 开头）" }),
              /* @__PURE__ */ s.jsx(
                we,
                {
                  value: p.path,
                  onChange: (x) => Pe(p.uid, { path: x.target.value }),
                  placeholder: "/attendance.php 或 /api/signin",
                  className: "font-mono"
                }
              )
            ] }),
            /* @__PURE__ */ s.jsxs("div", { children: [
              /* @__PURE__ */ s.jsx(ee, { children: "Content-Type（可选）" }),
              /* @__PURE__ */ s.jsx(
                xt,
                {
                  value: p.content_type,
                  onValueChange: (x) => Pe(p.uid, { content_type: x }),
                  options: df
                }
              )
            ] }),
            /* @__PURE__ */ s.jsxs("div", { children: [
              /* @__PURE__ */ s.jsx(ee, { children: "POST Body（可选）" }),
              /* @__PURE__ */ s.jsx(
                we,
                {
                  value: p.body,
                  onChange: (x) => Pe(p.uid, { body: x.target.value }),
                  placeholder: 'action=sign 或 {"ok":true}',
                  className: "font-mono"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ s.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-2", children: [
            /* @__PURE__ */ s.jsxs("div", { children: [
              /* @__PURE__ */ s.jsx(ee, { children: "成功关键字（逗号分隔）" }),
              /* @__PURE__ */ s.jsx(
                we,
                {
                  value: p.success_text,
                  onChange: (x) => Pe(p.uid, { success_text: x.target.value }),
                  placeholder: "签到成功, success"
                }
              )
            ] }),
            /* @__PURE__ */ s.jsxs("div", { children: [
              /* @__PURE__ */ s.jsx(ee, { children: "已签关键字（逗号分隔）" }),
              /* @__PURE__ */ s.jsx(
                we,
                {
                  value: p.already_text,
                  onChange: (x) => Pe(p.uid, { already_text: x.target.value }),
                  placeholder: "已经签到, already"
                }
              )
            ] }),
            /* @__PURE__ */ s.jsxs("div", { children: [
              /* @__PURE__ */ s.jsx(ee, { children: "失败关键字（逗号分隔）" }),
              /* @__PURE__ */ s.jsx(
                we,
                {
                  value: p.fail_text,
                  onChange: (x) => Pe(p.uid, { fail_text: x.target.value }),
                  placeholder: "签到失败, error"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ s.jsxs("div", { children: [
            /* @__PURE__ */ s.jsx(ee, { children: "自定义非敏感请求头（可选，每行一条 Key: Value，自动过滤 Cookie/UA/Host/Authorization/X-API-Key）" }),
            wt ? /* @__PURE__ */ s.jsx(
              wt,
              {
                rows: 2,
                value: p.headers_text,
                onChange: (x) => Pe(p.uid, { headers_text: x.target.value }),
                placeholder: "X-Requested-With: XMLHttpRequest",
                className: "font-mono text-xs"
              }
            ) : /* @__PURE__ */ s.jsx(
              we,
              {
                value: p.headers_text,
                onChange: (x) => Pe(p.uid, { headers_text: x.target.value }),
                placeholder: "X-Requested-With: XMLHttpRequest",
                className: "font-mono"
              }
            )
          ] }),
          /* @__PURE__ */ s.jsxs("div", { className: "space-y-2 border-t border-[var(--border-subtle)] pt-2", children: [
            /* @__PURE__ */ s.jsx(
              Y,
              {
                title: "图形验证码 OCR 流程（可选）",
                description: "启用后按「取 imagehash → 下载验证码图 → OCR → 按模板提交」执行；需在上方开启「启用图形验证码 OCR」",
                control: /* @__PURE__ */ s.jsx(
                  Ve,
                  {
                    checked: p.ocr_flow_enabled,
                    onCheckedChange: (x) => Pe(p.uid, { ocr_flow_enabled: x })
                  }
                )
              }
            ),
            p.ocr_flow_enabled && /* @__PURE__ */ s.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-2", children: [
              /* @__PURE__ */ s.jsxs("div", { children: [
                /* @__PURE__ */ s.jsx(ee, { children: "取 imagehash 路径（须以 / 开头）" }),
                /* @__PURE__ */ s.jsx(
                  we,
                  {
                    value: p.ocr_code_path,
                    onChange: (x) => Pe(p.uid, { ocr_code_path: x.target.value }),
                    placeholder: "/image_code_ajax.php",
                    className: "font-mono"
                  }
                )
              ] }),
              /* @__PURE__ */ s.jsxs("div", { children: [
                /* @__PURE__ */ s.jsx(ee, { children: "取 imagehash Body（可选）" }),
                /* @__PURE__ */ s.jsx(
                  we,
                  {
                    value: p.ocr_code_body,
                    onChange: (x) => Pe(p.uid, { ocr_code_body: x.target.value }),
                    placeholder: "action=new",
                    className: "font-mono"
                  }
                )
              ] }),
              /* @__PURE__ */ s.jsxs("div", { children: [
                /* @__PURE__ */ s.jsx(ee, { children: "imagehash 字段名（默认 code）" }),
                /* @__PURE__ */ s.jsx(
                  we,
                  {
                    value: p.ocr_code_field,
                    onChange: (x) => Pe(p.uid, { ocr_code_field: x.target.value }),
                    placeholder: "code",
                    className: "font-mono"
                  }
                )
              ] }),
              /* @__PURE__ */ s.jsxs("div", { children: [
                /* @__PURE__ */ s.jsxs(ee, { children: [
                  "验证码图片路径（可含 ",
                  "{imagehash}",
                  "）"
                ] }),
                /* @__PURE__ */ s.jsx(
                  we,
                  {
                    value: p.ocr_image_path,
                    onChange: (x) => Pe(p.uid, { ocr_image_path: x.target.value }),
                    placeholder: "/image.php?action=regimage&imagehash={imagehash}",
                    className: "font-mono"
                  }
                )
              ] }),
              /* @__PURE__ */ s.jsxs("div", { children: [
                /* @__PURE__ */ s.jsx(ee, { children: "提交路径（留空用上方签到路径）" }),
                /* @__PURE__ */ s.jsx(
                  we,
                  {
                    value: p.ocr_submit_path,
                    onChange: (x) => Pe(p.uid, { ocr_submit_path: x.target.value }),
                    placeholder: "/showup.php",
                    className: "font-mono"
                  }
                )
              ] }),
              /* @__PURE__ */ s.jsxs("div", { children: [
                /* @__PURE__ */ s.jsxs(ee, { children: [
                  "提交 Body 模板（可含 ",
                  "{imagehash}",
                  " / ",
                  "{imagestring}",
                  "）"
                ] }),
                /* @__PURE__ */ s.jsx(
                  we,
                  {
                    value: p.ocr_submit_body,
                    onChange: (x) => Pe(p.uid, { ocr_submit_body: x.target.value }),
                    placeholder: "action=showup&imagehash={imagehash}&imagestring={imagestring}",
                    className: "font-mono"
                  }
                )
              ] })
            ] })
          ] })
        ] }, p.uid)) })
      ] })
    ] }),
    ce === "history" && /* @__PURE__ */ s.jsxs(Je, { padding: "none", className: "p-3 space-y-3", children: [
      /* @__PURE__ */ s.jsx(
        h,
        {
          title: "最近执行记录",
          description: "区分展示「签到」「模拟登录」与「需验证码」状态及单站耗时明细",
          actions: /* @__PURE__ */ s.jsxs("div", { className: "flex flex-wrap items-center gap-1.5", children: [
            /* @__PURE__ */ s.jsxs("div", { className: "flex items-center gap-1", children: [
              /* @__PURE__ */ s.jsx(
                le,
                {
                  size: "sm",
                  selected: Un === "all",
                  onClick: () => Hr("all"),
                  children: "全部记录"
                }
              ),
              /* @__PURE__ */ s.jsx(
                le,
                {
                  size: "sm",
                  selected: Un === "attention",
                  onClick: () => Hr("attention"),
                  children: "仅需关注"
                }
              )
            ] }),
            (((Jr = te == null ? void 0 : te.history) == null ? void 0 : Jr.length) || 0) > 0 && /* @__PURE__ */ s.jsx(
              Re,
              {
                variant: "ghost",
                size: "sm",
                onClick: () => {
                  V || z ? Fn(!0) : fr();
                },
                children: "清空记录"
              }
            )
          ] })
        }
      ),
      Al.length ? /* @__PURE__ */ s.jsx("div", { className: "space-y-1.5", children: Al.map((p, _) => {
        const x = Il ? Il === p.run_id : _ === 0, F = p.results || [], H = (p.logged_in_count || 0) + (p.visited_count || 0), oe = p.captcha_count || 0, _e = (p.failed_count || 0) + (p.expired_count || 0) + oe > 0;
        return /* @__PURE__ */ s.jsxs(k, { padding: "xs", className: "space-y-1.5", children: [
          /* @__PURE__ */ s.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-2", children: [
            /* @__PURE__ */ s.jsxs("div", { className: "flex flex-wrap items-center gap-1.5", children: [
              F.length > 0 && /* @__PURE__ */ s.jsx(
                Re,
                {
                  variant: "ghost",
                  size: "icon-xs",
                  className: "mp-touch-target",
                  "aria-label": x ? "收起明细" : "展开明细",
                  onClick: () => ur(x ? "__none__" : p.run_id),
                  children: x ? b && /* @__PURE__ */ s.jsx(b, { className: "h-3.5 w-3.5" }) : I && /* @__PURE__ */ s.jsx(I, { className: "h-3.5 w-3.5" })
                }
              ),
              /* @__PURE__ */ s.jsx(Fe, { tone: _e ? "warn" : "ok", children: p.trigger === "cron" ? "定时任务" : p.trigger === "single" ? "单站执行" : "手动批量" }),
              /* @__PURE__ */ s.jsx(Fe, { tone: p.mode === "login" ? "info" : p.mode === "signin" ? "accent" : "neutral", children: gf(p.mode) }),
              /* @__PURE__ */ s.jsx("span", { className: "text-xs font-mono text-[var(--fg-muted)] tabular-nums", children: vf(p.started_at) }),
              /* @__PURE__ */ s.jsxs("span", { className: "text-[11px] text-[var(--fg-muted)] tabular-nums", children: [
                "耗时 ",
                p.duration_ms,
                "ms"
              ] })
            ] }),
            /* @__PURE__ */ s.jsxs("div", { className: "text-xs text-[var(--fg-secondary)] tabular-nums", children: [
              p.total_sites,
              " 站 · 新签 ",
              p.signed_count,
              " · 已签 ",
              p.already_count,
              " · 保活 ",
              H,
              oe > 0 ? ` · 需验证码 ${oe}` : "",
              " · 跳过 ",
              p.skipped_count,
              " · 失效",
              " ",
              p.expired_count,
              " · 失败 ",
              p.failed_count
            ] })
          ] }),
          x && F.length > 0 && /* @__PURE__ */ s.jsx("div", { className: "border-t border-[var(--border-subtle)] pt-1.5 space-y-1", children: F.map((ne, X) => {
            const ie = hf(ne), ye = Xr.get(ne.site_id), Ce = mc(ne, ye), Ie = ie === "login" ? Ms(ye, ne) ? "API 校验" : "模拟登录" : "签到";
            return /* @__PURE__ */ s.jsxs(
              "div",
              {
                className: "flex flex-wrap items-center justify-between gap-2 text-xs py-0.5",
                children: [
                  /* @__PURE__ */ s.jsxs("div", { className: "flex flex-wrap items-center gap-1.5 min-w-0 flex-1", children: [
                    /* @__PURE__ */ s.jsx(Fe, { tone: ie === "login" ? "info" : "accent", children: Ie }),
                    /* @__PURE__ */ s.jsx("span", { className: "font-medium text-[var(--fg-primary)] truncate mp-privacy", children: ne.site_name }),
                    /* @__PURE__ */ s.jsx(Fe, { tone: Ce.tone, children: Ce.label }),
                    /* @__PURE__ */ s.jsx("span", { className: "text-[var(--fg-muted)] truncate", children: ne.message })
                  ] }),
                  /* @__PURE__ */ s.jsxs("span", { className: "text-[11px] font-mono text-[var(--fg-muted)] tabular-nums shrink-0", children: [
                    ne.duration_ms,
                    "ms"
                  ] })
                ]
              },
              `${p.run_id}-${ne.site_id}-${ie}-${X}`
            );
          }) })
        ] }, p.run_id);
      }) }) : /* @__PURE__ */ s.jsx(
        Ge,
        {
          title: (Kn = te == null ? void 0 : te.history) != null && Kn.length ? "没有包含异常或验证码的历史记录" : "暂无执行历史",
          description: (St = te == null ? void 0 : te.history) != null && St.length ? "可切回「全部记录」查看正常执行流水。" : "点击上方「执行全部」或等待每日定时任务执行后即可在此查看明细。"
        }
      )
    ] }),
    /* @__PURE__ */ s.jsx(
      se,
      {
        visible: Kr,
        count: dr,
        saving: sr,
        saveText: "保存配置",
        discardText: "还原",
        onSave: Dl,
        onDiscard: Fl
      }
    ),
    typeof d.useUnsavedGuard == "function" && /* @__PURE__ */ s.jsx(Pf, { useUnsavedGuardHook: d.useUnsavedGuard, isDirty: Kr, count: dr }),
    V ? /* @__PURE__ */ s.jsx(
      V,
      {
        open: Ur,
        onOpenChange: Fn,
        title: "清空全部执行历史？",
        description: "将清除插件保存的所有签到与模拟登录历史记录，不影响已配置策略与规则。",
        confirmText: "清空记录",
        loading: Dn,
        onConfirm: fr
      }
    ) : z ? /* @__PURE__ */ s.jsx(
      z,
      {
        open: Ur,
        onOpenChange: Fn,
        title: "清空全部执行历史？",
        description: "将清除插件保存的所有签到与模拟登录历史记录，不影响已配置策略与规则。",
        confirmText: "清空记录",
        tone: "danger",
        loading: Dn,
        onConfirm: fr
      }
    ) : null
  ] });
}
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const zf = (c) => c.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), hc = (...c) => c.filter((u, d, j) => !!u && u.trim() !== "" && j.indexOf(u) === d).join(" ").trim();
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var Lf = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round"
};
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Rf = ae.forwardRef(
  ({
    color: c = "currentColor",
    size: u = 24,
    strokeWidth: d = 2,
    absoluteStrokeWidth: j,
    className: g = "",
    children: N,
    iconNode: P,
    ...L
  }, b) => ae.createElement(
    "svg",
    {
      ref: b,
      ...Lf,
      width: u,
      height: u,
      stroke: c,
      strokeWidth: j ? Number(d) * 24 / Number(u) : d,
      className: hc("lucide", g),
      ...L
    },
    [
      ...P.map(([I, B]) => ae.createElement(I, B)),
      ...Array.isArray(N) ? N : [N]
    ]
  )
);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Be = (c, u) => {
  const d = ae.forwardRef(
    ({ className: j, ...g }, N) => ae.createElement(Rf, {
      ref: N,
      iconNode: u,
      className: hc(`lucide-${zf(c)}`, j),
      ...g
    })
  );
  return d.displayName = `${c}`, d;
};
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Of = [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]], $f = Be("Check", Of);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Mf = [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]], vc = Be("ChevronDown", Mf);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const If = [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]], Df = Be("ChevronRight", If);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ff = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
  ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
], Af = Be("CircleAlert", Ff);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const bf = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
], gc = Be("CircleCheck", bf);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Uf = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
  ["path", { d: "m9 9 6 6", key: "z0biqf" }]
], Bf = Be("CircleX", Uf);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Vf = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["polyline", { points: "12 6 12 12 16 14", key: "68esgv" }]
], Hf = Be("Clock", Vf);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Wf = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M12 16v-4", key: "1dtifu" }],
  ["path", { d: "M12 8h.01", key: "e9boi3" }]
], Ls = Be("Info", Wf);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Qf = [
  [
    "path",
    {
      d: "M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z",
      key: "1s6t7t"
    }
  ],
  ["circle", { cx: "16.5", cy: "7.5", r: ".5", fill: "currentColor", key: "w0ekpg" }]
], Kf = Be("KeyRound", Qf);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Gf = [["path", { d: "M5 12h14", key: "1ays0h" }]], Xf = Be("Minus", Gf);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Yf = [["polygon", { points: "6 3 20 12 6 21 6 3", key: "1oa8hb" }]], qf = Be("Play", Yf);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Jf = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
], yc = Be("Plus", Jf);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Zf = [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
], ep = Be("RefreshCw", Zf);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const tp = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
], np = Be("RotateCcw", tp);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const rp = [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["path", { d: "m21 21-4.3-4.3", key: "1qie3q" }]
], lp = Be("Search", rp);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ip = [
  [
    "path",
    {
      d: "M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z",
      key: "1qme2f"
    }
  ],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
], op = Be("Settings", ip);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const sp = [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ],
  ["path", { d: "M12 8v4", key: "1got3b" }],
  ["path", { d: "M12 16h.01", key: "1drbdi" }]
], ap = Be("ShieldAlert", sp);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const up = [
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6", key: "4alrt4" }],
  ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2", key: "v07s0e" }],
  ["line", { x1: "10", x2: "10", y1: "11", y2: "17", key: "1uufr5" }],
  ["line", { x1: "14", x2: "14", y1: "11", y2: "17", key: "xtxkd" }]
], cp = Be("Trash2", up);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const dp = [
  [
    "path",
    {
      d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
      key: "wmoenq"
    }
  ],
  ["path", { d: "M12 9v4", key: "juzpu7" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }]
], xc = Be("TriangleAlert", dp), it = (...c) => c.filter(Boolean).join(" ");
function fp({ padding: c = "md", interactive: u = !1, recessed: d = !1, className: j = "", children: g, ...N }) {
  const P = c === "none" ? "p-0" : c === "sm" ? "p-4" : c === "md" ? "p-4 sm:p-5" : "p-5 sm:p-6", L = d ? "rounded-[10px] bg-[var(--surface-recessed)] border border-transparent" : "rounded-xl bg-[var(--bg-surface)] border border-[var(--border-hairline)] [box-shadow:var(--card-shadow)]";
  return /* @__PURE__ */ s.jsx("div", { className: it(L, P, u && "mp-card-interactive", j), ...N, children: g });
}
function pp({ variant: c = "secondary", size: u = "md", loading: d, className: j = "", children: g, disabled: N, ...P }) {
  const L = {
    primary: "bg-[var(--accent-primary)] text-[var(--accent-fg)] hover:bg-[var(--accent-hover)] border border-transparent [box-shadow:var(--primary-btn-shadow)]",
    tonal: "bg-[var(--accent-soft)] text-[var(--accent-text)] hover:bg-[var(--accent-primary)]/22 border border-transparent",
    secondary: "bg-[var(--tile-bg)] text-[var(--fg-primary)] hover:bg-[var(--tile-hover-bg)] border border-transparent",
    outline: "bg-transparent text-[var(--fg-primary)] hover:bg-[var(--tile-bg)] border border-[var(--border-strong)]",
    ghost: "bg-transparent text-[var(--fg-secondary)] hover:text-[var(--fg-primary)] hover:bg-[var(--tile-bg)] border border-transparent",
    danger: "bg-[var(--status-err-soft)] text-[var(--status-err)] hover:bg-[var(--status-err-solid)] hover:text-white border border-transparent"
  }, b = { xs: "h-6.5 px-2 text-xs rounded-md", sm: "h-8 px-2.5 text-xs", md: "h-8.5 px-3 text-[13px]", lg: "h-10 px-4 text-sm", icon: "mp-touch-target h-8 w-8 p-0", "icon-sm": "mp-touch-target h-7 w-7 p-0 rounded-md", "icon-xs": "mp-touch-target h-6 w-6 p-0 rounded-md" };
  return /* @__PURE__ */ s.jsx(
    "button",
    {
      type: "button",
      disabled: N || d,
      className: it("inline-flex items-center justify-center gap-1.5 rounded-lg font-medium whitespace-nowrap transition-[background-color,border-color,color,box-shadow,transform] duration-150 active:scale-[0.98] select-none cursor-pointer disabled:pointer-events-none disabled:bg-[var(--bg-disabled)] disabled:text-[var(--fg-disabled)] disabled:border-transparent disabled:shadow-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]", L[c] || L.secondary, b[u] || b.md, j),
      ...P,
      children: g
    }
  );
}
function mp({ tone: c = "neutral", className: u = "", children: d, ...j }) {
  const g = {
    neutral: "bg-[var(--tile-bg)] text-[var(--fg-secondary)]",
    accent: "bg-[var(--accent-soft)] text-[var(--accent-text)]",
    info: "bg-[var(--status-info-soft)] text-[var(--status-info)]",
    violet: "bg-[var(--tone-violet-soft)] text-[var(--tone-violet)]",
    ok: "bg-[var(--status-ok-soft)] text-[var(--status-ok)]",
    warn: "bg-[var(--status-warn-soft)] text-[var(--status-warn)]",
    err: "bg-[var(--status-err-soft)] text-[var(--status-err)]"
  };
  return /* @__PURE__ */ s.jsx("span", { className: it("inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 mp-text-ui font-medium tabular-nums", g[c] || g.neutral, u), ...j, children: d });
}
function hp({ className: c = "", ...u }) {
  return /* @__PURE__ */ s.jsx("input", { className: it("h-8.5 w-full rounded-lg bg-[var(--field-bg)] hover:bg-[var(--field-hover-bg)] [box-shadow:var(--field-inset-shadow)] px-2.5 text-[13px] text-[var(--fg-primary)] border border-[var(--border-subtle)] hover:border-[var(--border-hairline)] focus:border-[var(--accent-primary)] focus:bg-[var(--bg-surface)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]/30 transition-[background-color,border-color,box-shadow] duration-150 disabled:opacity-50", c), ...u });
}
function vp({ value: c, onValueChange: u, placeholder: d, size: j = "md", className: g = "", ...N }) {
  return /* @__PURE__ */ s.jsxs("div", { className: it("relative flex items-center", g), children: [
    /* @__PURE__ */ s.jsx(lp, { className: "pointer-events-none absolute left-2.5 h-3.5 w-3.5 text-[var(--fg-muted)]" }),
    /* @__PURE__ */ s.jsx(
      "input",
      {
        type: "text",
        value: c,
        placeholder: d,
        onChange: (P) => u && u(P.target.value),
        className: it("w-full rounded-lg bg-[var(--field-bg)] hover:bg-[var(--field-hover-bg)] [box-shadow:var(--field-inset-shadow)] pl-8 text-[13px] text-[var(--fg-primary)] border border-[var(--border-subtle)] hover:border-[var(--border-hairline)] focus:border-[var(--accent-primary)] focus:bg-[var(--bg-surface)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]/30 transition-[background-color,border-color,box-shadow] duration-150", j === "sm" ? "h-8 text-xs" : "h-8.5", "pr-2.5"),
        ...N
      }
    )
  ] });
}
function gp({ className: c = "", ...u }) {
  return /* @__PURE__ */ s.jsx("textarea", { className: it("w-full resize-y rounded-lg bg-[var(--field-bg)] hover:bg-[var(--field-hover-bg)] [box-shadow:var(--field-inset-shadow)] px-2.5 py-2 text-[13px] text-[var(--fg-primary)] border border-[var(--border-subtle)] hover:border-[var(--border-hairline)] focus:border-[var(--accent-primary)] focus:bg-[var(--bg-surface)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]/30 transition-[background-color,border-color,box-shadow] duration-150 disabled:opacity-50", c), ...u });
}
function yp({ className: c = "", children: u, ...d }) {
  return /* @__PURE__ */ s.jsx("label", { className: it("block text-xs font-medium text-[var(--fg-secondary)] mb-1.5", c), ...d, children: u });
}
function xp({ checked: c, onCheckedChange: u, disabled: d, className: j = "" }) {
  return /* @__PURE__ */ s.jsx(
    "button",
    {
      type: "button",
      role: "switch",
      "aria-checked": !!c,
      disabled: d,
      onClick: () => u && u(!c),
      className: it("peer inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border border-transparent transition-[background-color,box-shadow,transform] duration-200 ease-[cubic-bezier(0.2,0,0,1)] active:scale-95 disabled:cursor-not-allowed disabled:opacity-50", c ? "bg-[var(--accent-primary)]" : "bg-[var(--mp-switch-off-bg)]", j),
      children: /* @__PURE__ */ s.jsx("span", { className: it("pointer-events-none block h-3.5 w-3.5 rounded-full bg-white transition-transform duration-200 ease-[cubic-bezier(0.2,0,0,1)]", c ? "translate-x-[19px]" : "translate-x-[3px]") })
    }
  );
}
function wp({ value: c, onValueChange: u, options: d = [], placeholder: j, size: g = "md", className: N = "", disabled: P, id: L, "aria-label": b }) {
  return /* @__PURE__ */ s.jsxs("div", { className: it("relative", N), children: [
    /* @__PURE__ */ s.jsxs(
      "select",
      {
        id: L,
        "aria-label": b,
        value: c ?? "",
        disabled: P,
        onChange: (I) => u && u(I.target.value),
        className: it("w-full appearance-none rounded-lg bg-[var(--field-bg)] hover:bg-[var(--field-hover-bg)] [box-shadow:var(--field-inset-shadow)] pl-2.5 pr-8 text-[var(--fg-primary)] border border-[var(--border-subtle)] hover:border-[var(--border-hairline)] focus:border-[var(--accent-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]/30 transition-[background-color,border-color,box-shadow] duration-150 disabled:opacity-50 cursor-pointer", g === "sm" ? "h-8 text-xs" : "h-8.5 text-[13px]"),
        children: [
          j != null && /* @__PURE__ */ s.jsx("option", { value: "", children: j }),
          d.map((I) => /* @__PURE__ */ s.jsx("option", { value: I.value, disabled: I.disabled, children: I.label }, String(I.value)))
        ]
      }
    ),
    /* @__PURE__ */ s.jsx(vc, { className: "pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[var(--fg-muted)]" })
  ] });
}
function _p({ value: c, onValueChange: u, min: d, max: j, step: g = 1, className: N = "" }) {
  const P = Number(c), L = Number.isFinite(P) ? P : void 0, b = (I) => {
    typeof d == "number" && I < d && (I = d), typeof j == "number" && I > j && (I = j), u && u(I);
  };
  return /* @__PURE__ */ s.jsxs("div", { className: it("mp-number-input group flex w-full min-w-[96px] items-center overflow-hidden rounded-lg bg-[var(--field-bg)] hover:bg-[var(--field-hover-bg)] [box-shadow:var(--field-inset-shadow)] border border-[var(--border-subtle)] hover:border-[var(--border-hairline)] focus-within:border-[var(--accent-primary)] focus-within:bg-[var(--bg-surface)] focus-within:ring-2 focus-within:ring-[var(--accent-primary)]/30 transition-colors duration-150 h-9 sm:h-8.5", N), children: [
    /* @__PURE__ */ s.jsx(
      "input",
      {
        value: c == null ? "" : String(c),
        inputMode: "numeric",
        onChange: (I) => {
          const B = Number(I.target.value);
          Number.isFinite(B) && b(B);
        },
        className: "h-full min-h-[36px] sm:min-h-0 min-w-0 flex-1 bg-transparent px-2.5 text-[13px] tabular-nums text-[var(--fg-primary)] outline-none"
      }
    ),
    /* @__PURE__ */ s.jsxs("div", { className: "mp-number-input-stack flex flex-row items-stretch h-full shrink-0 border-l border-[var(--mp-hairline)]", children: [
      /* @__PURE__ */ s.jsx(
        "button",
        {
          type: "button",
          tabIndex: -1,
          "aria-label": "减少",
          onClick: () => b((L ?? 0) - g),
          className: "h-full w-[25px] min-w-[24px] shrink-0 inline-flex items-center justify-center border-r border-[var(--mp-hairline)] text-[var(--fg-muted)] hover:text-[var(--fg-primary)] hover:bg-[var(--tile-hover-bg)] transition-colors cursor-pointer",
          children: /* @__PURE__ */ s.jsx(Xf, { className: "h-3 w-3" })
        }
      ),
      /* @__PURE__ */ s.jsx(
        "button",
        {
          type: "button",
          tabIndex: -1,
          "aria-label": "增加",
          onClick: () => b((L ?? 0) + g),
          className: "h-full w-[25px] min-w-[24px] shrink-0 inline-flex items-center justify-center text-[var(--fg-muted)] hover:text-[var(--fg-primary)] hover:bg-[var(--tile-hover-bg)] transition-colors cursor-pointer",
          children: /* @__PURE__ */ s.jsx(yc, { className: "h-3 w-3" })
        }
      )
    ] })
  ] });
}
function kp({ tone: c = "info", icon: u, className: d = "", children: j, ...g }) {
  const N = {
    info: "bg-[var(--status-info-soft)] text-[var(--status-info)]",
    ok: "bg-[var(--status-ok-soft)] text-[var(--status-ok)]",
    warn: "bg-[var(--status-warn-soft)] text-[var(--status-warn)]",
    err: "bg-[var(--status-err-soft)] text-[var(--status-err)]",
    neutral: "bg-[var(--surface-recessed)] text-[var(--fg-secondary)]"
  }, L = { info: Ls, ok: gc, warn: xc, err: Af, neutral: Ls }[c] || Ls;
  return /* @__PURE__ */ s.jsxs("div", { className: it("flex items-start gap-2 rounded-[9px] px-3 py-2 text-xs leading-5", N[c] || N.info, d), ...g, children: [
    u ?? /* @__PURE__ */ s.jsx(L, { className: "h-3.5 w-3.5 shrink-0 mt-0.5" }),
    /* @__PURE__ */ s.jsx("div", { className: "min-w-0 flex-1", children: j })
  ] });
}
function Sp({ icon: c, title: u, description: d, action: j, className: g = "" }) {
  return /* @__PURE__ */ s.jsxs("div", { className: it("flex flex-col items-center justify-center text-center py-10 px-4", g), children: [
    c && /* @__PURE__ */ s.jsx("div", { className: "mb-2.5 text-[var(--fg-muted)] opacity-80", children: c }),
    /* @__PURE__ */ s.jsx("p", { className: "text-[13px] font-medium text-[var(--fg-primary)]", children: u }),
    d && /* @__PURE__ */ s.jsx("p", { className: "mt-1 text-xs text-[var(--fg-muted)] max-w-md leading-5", children: d }),
    j && /* @__PURE__ */ s.jsx("div", { className: "mt-4", children: j })
  ] });
}
function Cp({ className: c = "" }) {
  return /* @__PURE__ */ s.jsx("div", { className: it("animate-pulse rounded-lg bg-[var(--tile-bg)]", c) });
}
function wc({ open: c, onOpenChange: u, title: d, description: j, confirmText: g = "确认", loading: N, onConfirm: P }) {
  if (!c) return null;
  const L = { position: "fixed", inset: 0, zIndex: 50, display: "flex", alignItems: "center", justifyContent: "center", background: "color-mix(in srgb, var(--bg-canvas) 70%, transparent)", padding: 16 };
  return /* @__PURE__ */ s.jsx("div", { style: L, children: /* @__PURE__ */ s.jsxs("div", { style: { width: 360, background: "var(--bg-elevated)", border: "1px solid var(--border-strong)", borderRadius: 12, padding: 16 }, children: [
    /* @__PURE__ */ s.jsx("div", { style: { fontWeight: 600, marginBottom: 6 }, children: d }),
    /* @__PURE__ */ s.jsx("div", { style: { fontSize: 12, color: "var(--fg-secondary)", marginBottom: 12 }, children: j }),
    /* @__PURE__ */ s.jsxs("div", { style: { display: "flex", justifyContent: "flex-end", gap: 8 }, children: [
      /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => u && u(!1), children: "取消" }),
      /* @__PURE__ */ s.jsx("button", { type: "button", disabled: N, onClick: () => P && P(), children: g })
    ] })
  ] }) });
}
const jp = wc, Np = { Surface: fp, Button: pp, Badge: mp, Input: hp, SearchInput: vp, NumberInput: _p, Select: wp, Textarea: gp, Label: yp, Switch: xp, InlineNote: kp, EmptyState: Sp, Skeleton: Cp, ConfirmDialog: wc, DangerConfirmDialog: jp }, Ep = { Check: $f, KeyRound: Kf, ChevronDown: vc, ChevronRight: Df, RefreshCw: ep, Play: qf, ShieldAlert: ap, AlertTriangle: xc, CheckCircle2: gc, XCircle: Bf, Settings: op, Plus: yc, Trash2: cp, Clock: Hf, RotateCcw: np };
function Pp(c, u) {
  const d = (I) => {
    const B = String(I || ""), O = "/action/", K = B.indexOf(O);
    return K >= 0 ? "/" + B.slice(K + O.length) : B.startsWith("/") ? B : "/" + B;
  }, j = async (I, B = "GET", O) => {
    const K = { method: B };
    O !== void 0 && (K.headers = { "Content-Type": "application/json" }, K.body = JSON.stringify(O));
    const ve = await (await u.fetch(d(I), K)).text();
    try {
      return JSON.parse(ve);
    } catch {
      return { success: !1, message: ve };
    }
  }, g = { get: (I) => j(I, "GET"), post: (I, B) => j(I, "POST", B) }, N = (I, B) => B ? I + "：" + B : I, L = { ui: Np, api: g, toast: {
    success: (I, B) => {
      var O, K;
      return (K = (O = u.toast) == null ? void 0 : O.success) == null ? void 0 : K.call(O, N(I, B));
    },
    info: (I, B) => {
      var O, K;
      return (K = (O = u.toast) == null ? void 0 : O.info) == null ? void 0 : K.call(O, N(I, B));
    },
    warning: (I, B) => {
      var O, K, ke;
      return (ke = ((O = u.toast) == null ? void 0 : O.warning) || ((K = u.toast) == null ? void 0 : K.info)) == null ? void 0 : ke(N(I, B));
    },
    error: (I, B) => {
      var O, K;
      return (K = (O = u.toast) == null ? void 0 : O.error) == null ? void 0 : K.call(O, N(I, B));
    }
  }, lucide: Ep }, b = af.createRoot(c);
  b.render(/* @__PURE__ */ s.jsx(Tf, { pluginId: (u == null ? void 0 : u.pluginId) || "AutoSignIn", sdk: L }));
  try {
    u != null && u.theme && (document.documentElement.dataset.theme = u.theme), typeof (u == null ? void 0 : u.onThemeChange) == "function" && u.onThemeChange((I) => {
      document.documentElement.dataset.theme = I;
    });
  } catch {
  }
  return () => {
    b.unmount();
  };
}
export {
  Pp as mount
};
