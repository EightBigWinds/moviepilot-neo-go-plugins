var Ns = { exports: {} }, $l = {}, Es = { exports: {} }, ee = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var ba;
function Jd() {
  if (ba) return ee;
  ba = 1;
  var a = Symbol.for("react.element"), c = Symbol.for("react.portal"), d = Symbol.for("react.fragment"), E = Symbol.for("react.strict_mode"), x = Symbol.for("react.profiler"), N = Symbol.for("react.provider"), T = Symbol.for("react.context"), D = Symbol.for("react.forward_ref"), H = Symbol.for("react.suspense"), ve = Symbol.for("react.memo"), ye = Symbol.for("react.lazy"), G = Symbol.iterator;
  function de(h) {
    return h === null || typeof h != "object" ? null : (h = G && h[G] || h["@@iterator"], typeof h == "function" ? h : null);
  }
  var Ne = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, we = Object.assign, Y = {};
  function q(h, k, X) {
    this.props = h, this.context = k, this.refs = Y, this.updater = X || Ne;
  }
  q.prototype.isReactComponent = {}, q.prototype.setState = function(h, k) {
    if (typeof h != "object" && typeof h != "function" && h != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, h, k, "setState");
  }, q.prototype.forceUpdate = function(h) {
    this.updater.enqueueForceUpdate(this, h, "forceUpdate");
  };
  function oe() {
  }
  oe.prototype = q.prototype;
  function lt(h, k, X) {
    this.props = h, this.context = k, this.refs = Y, this.updater = X || Ne;
  }
  var qe = lt.prototype = new oe();
  qe.constructor = lt, we(qe, q.prototype), qe.isPureReactComponent = !0;
  var Me = Array.isArray, Je = Object.prototype.hasOwnProperty, Re = { current: null }, Fe = { key: !0, ref: !0, __self: !0, __source: !0 };
  function xe(h, k, X) {
    var K, te = {}, le = null, se = null;
    if (k != null) for (K in k.ref !== void 0 && (se = k.ref), k.key !== void 0 && (le = "" + k.key), k) Je.call(k, K) && !Fe.hasOwnProperty(K) && (te[K] = k[K]);
    var me = arguments.length - 2;
    if (me === 1) te.children = X;
    else if (1 < me) {
      for (var ue = Array(me), it = 0; it < me; it++) ue[it] = arguments[it + 2];
      te.children = ue;
    }
    if (h && h.defaultProps) for (K in me = h.defaultProps, me) te[K] === void 0 && (te[K] = me[K]);
    return { $$typeof: a, type: h, key: le, ref: se, props: te, _owner: Re.current };
  }
  function It(h, k) {
    return { $$typeof: a, type: h.type, key: k, ref: h.ref, props: h.props, _owner: h._owner };
  }
  function at(h) {
    return typeof h == "object" && h !== null && h.$$typeof === a;
  }
  function yt(h) {
    var k = { "=": "=0", ":": "=2" };
    return "$" + h.replace(/[=:]/g, function(X) {
      return k[X];
    });
  }
  var xt = /\/+/g;
  function J(h, k) {
    return typeof h == "object" && h !== null && h.key != null ? yt("" + h.key) : k.toString(36);
  }
  function Ve(h, k, X, K, te) {
    var le = typeof h;
    (le === "undefined" || le === "boolean") && (h = null);
    var se = !1;
    if (h === null) se = !0;
    else switch (le) {
      case "string":
      case "number":
        se = !0;
        break;
      case "object":
        switch (h.$$typeof) {
          case a:
          case c:
            se = !0;
        }
    }
    if (se) return se = h, te = te(se), h = K === "" ? "." + J(se, 0) : K, Me(te) ? (X = "", h != null && (X = h.replace(xt, "$&/") + "/"), Ve(te, k, X, "", function(it) {
      return it;
    })) : te != null && (at(te) && (te = It(te, X + (!te.key || se && se.key === te.key ? "" : ("" + te.key).replace(xt, "$&/") + "/") + h)), k.push(te)), 1;
    if (se = 0, K = K === "" ? "." : K + ":", Me(h)) for (var me = 0; me < h.length; me++) {
      le = h[me];
      var ue = K + J(le, me);
      se += Ve(le, k, X, ue, te);
    }
    else if (ue = de(h), typeof ue == "function") for (h = ue.call(h), me = 0; !(le = h.next()).done; ) le = le.value, ue = K + J(le, me++), se += Ve(le, k, X, ue, te);
    else if (le === "object") throw k = String(h), Error("Objects are not valid as a React child (found: " + (k === "[object Object]" ? "object with keys {" + Object.keys(h).join(", ") + "}" : k) + "). If you meant to render a collection of children, use an array instead.");
    return se;
  }
  function _t(h, k, X) {
    if (h == null) return h;
    var K = [], te = 0;
    return Ve(h, K, "", "", function(le) {
      return k.call(X, le, te++);
    }), K;
  }
  function Ge(h) {
    if (h._status === -1) {
      var k = h._result;
      k = k(), k.then(function(X) {
        (h._status === 0 || h._status === -1) && (h._status = 1, h._result = X);
      }, function(X) {
        (h._status === 0 || h._status === -1) && (h._status = 2, h._result = X);
      }), h._status === -1 && (h._status = 0, h._result = k);
    }
    if (h._status === 1) return h._result.default;
    throw h._result;
  }
  var fe = { current: null }, z = { transition: null }, A = { ReactCurrentDispatcher: fe, ReactCurrentBatchConfig: z, ReactCurrentOwner: Re };
  function R() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return ee.Children = { map: _t, forEach: function(h, k, X) {
    _t(h, function() {
      k.apply(this, arguments);
    }, X);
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
    if (!at(h)) throw Error("React.Children.only expected to receive a single React element child.");
    return h;
  } }, ee.Component = q, ee.Fragment = d, ee.Profiler = x, ee.PureComponent = lt, ee.StrictMode = E, ee.Suspense = H, ee.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = A, ee.act = R, ee.cloneElement = function(h, k, X) {
    if (h == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + h + ".");
    var K = we({}, h.props), te = h.key, le = h.ref, se = h._owner;
    if (k != null) {
      if (k.ref !== void 0 && (le = k.ref, se = Re.current), k.key !== void 0 && (te = "" + k.key), h.type && h.type.defaultProps) var me = h.type.defaultProps;
      for (ue in k) Je.call(k, ue) && !Fe.hasOwnProperty(ue) && (K[ue] = k[ue] === void 0 && me !== void 0 ? me[ue] : k[ue]);
    }
    var ue = arguments.length - 2;
    if (ue === 1) K.children = X;
    else if (1 < ue) {
      me = Array(ue);
      for (var it = 0; it < ue; it++) me[it] = arguments[it + 2];
      K.children = me;
    }
    return { $$typeof: a, type: h.type, key: te, ref: le, props: K, _owner: se };
  }, ee.createContext = function(h) {
    return h = { $$typeof: T, _currentValue: h, _currentValue2: h, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, h.Provider = { $$typeof: N, _context: h }, h.Consumer = h;
  }, ee.createElement = xe, ee.createFactory = function(h) {
    var k = xe.bind(null, h);
    return k.type = h, k;
  }, ee.createRef = function() {
    return { current: null };
  }, ee.forwardRef = function(h) {
    return { $$typeof: D, render: h };
  }, ee.isValidElement = at, ee.lazy = function(h) {
    return { $$typeof: ye, _payload: { _status: -1, _result: h }, _init: Ge };
  }, ee.memo = function(h, k) {
    return { $$typeof: ve, type: h, compare: k === void 0 ? null : k };
  }, ee.startTransition = function(h) {
    var k = z.transition;
    z.transition = {};
    try {
      h();
    } finally {
      z.transition = k;
    }
  }, ee.unstable_act = R, ee.useCallback = function(h, k) {
    return fe.current.useCallback(h, k);
  }, ee.useContext = function(h) {
    return fe.current.useContext(h);
  }, ee.useDebugValue = function() {
  }, ee.useDeferredValue = function(h) {
    return fe.current.useDeferredValue(h);
  }, ee.useEffect = function(h, k) {
    return fe.current.useEffect(h, k);
  }, ee.useId = function() {
    return fe.current.useId();
  }, ee.useImperativeHandle = function(h, k, X) {
    return fe.current.useImperativeHandle(h, k, X);
  }, ee.useInsertionEffect = function(h, k) {
    return fe.current.useInsertionEffect(h, k);
  }, ee.useLayoutEffect = function(h, k) {
    return fe.current.useLayoutEffect(h, k);
  }, ee.useMemo = function(h, k) {
    return fe.current.useMemo(h, k);
  }, ee.useReducer = function(h, k, X) {
    return fe.current.useReducer(h, k, X);
  }, ee.useRef = function(h) {
    return fe.current.useRef(h);
  }, ee.useState = function(h) {
    return fe.current.useState(h);
  }, ee.useSyncExternalStore = function(h, k, X) {
    return fe.current.useSyncExternalStore(h, k, X);
  }, ee.useTransition = function() {
    return fe.current.useTransition();
  }, ee.version = "18.3.1", ee;
}
var ec;
function Os() {
  return ec || (ec = 1, Es.exports = Jd()), Es.exports;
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
function Zd() {
  if (tc) return $l;
  tc = 1;
  var a = Os(), c = Symbol.for("react.element"), d = Symbol.for("react.fragment"), E = Object.prototype.hasOwnProperty, x = a.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, N = { key: !0, ref: !0, __self: !0, __source: !0 };
  function T(D, H, ve) {
    var ye, G = {}, de = null, Ne = null;
    ve !== void 0 && (de = "" + ve), H.key !== void 0 && (de = "" + H.key), H.ref !== void 0 && (Ne = H.ref);
    for (ye in H) E.call(H, ye) && !N.hasOwnProperty(ye) && (G[ye] = H[ye]);
    if (D && D.defaultProps) for (ye in H = D.defaultProps, H) G[ye] === void 0 && (G[ye] = H[ye]);
    return { $$typeof: c, type: D, key: de, ref: Ne, props: G, _owner: x.current };
  }
  return $l.Fragment = d, $l.jsx = T, $l.jsxs = T, $l;
}
var nc;
function bd() {
  return nc || (nc = 1, Ns.exports = Zd()), Ns.exports;
}
var s = bd(), Ki = {}, Ps = { exports: {} }, vt = {}, Ts = { exports: {} }, zs = {};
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
function ef() {
  return rc || (rc = 1, (function(a) {
    function c(z, A) {
      var R = z.length;
      z.push(A);
      e: for (; 0 < R; ) {
        var h = R - 1 >>> 1, k = z[h];
        if (0 < x(k, A)) z[h] = A, z[R] = k, R = h;
        else break e;
      }
    }
    function d(z) {
      return z.length === 0 ? null : z[0];
    }
    function E(z) {
      if (z.length === 0) return null;
      var A = z[0], R = z.pop();
      if (R !== A) {
        z[0] = R;
        e: for (var h = 0, k = z.length, X = k >>> 1; h < X; ) {
          var K = 2 * (h + 1) - 1, te = z[K], le = K + 1, se = z[le];
          if (0 > x(te, R)) le < k && 0 > x(se, te) ? (z[h] = se, z[le] = R, h = le) : (z[h] = te, z[K] = R, h = K);
          else if (le < k && 0 > x(se, R)) z[h] = se, z[le] = R, h = le;
          else break e;
        }
      }
      return A;
    }
    function x(z, A) {
      var R = z.sortIndex - A.sortIndex;
      return R !== 0 ? R : z.id - A.id;
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
      var N = performance;
      a.unstable_now = function() {
        return N.now();
      };
    } else {
      var T = Date, D = T.now();
      a.unstable_now = function() {
        return T.now() - D;
      };
    }
    var H = [], ve = [], ye = 1, G = null, de = 3, Ne = !1, we = !1, Y = !1, q = typeof setTimeout == "function" ? setTimeout : null, oe = typeof clearTimeout == "function" ? clearTimeout : null, lt = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function qe(z) {
      for (var A = d(ve); A !== null; ) {
        if (A.callback === null) E(ve);
        else if (A.startTime <= z) E(ve), A.sortIndex = A.expirationTime, c(H, A);
        else break;
        A = d(ve);
      }
    }
    function Me(z) {
      if (Y = !1, qe(z), !we) if (d(H) !== null) we = !0, Ge(Je);
      else {
        var A = d(ve);
        A !== null && fe(Me, A.startTime - z);
      }
    }
    function Je(z, A) {
      we = !1, Y && (Y = !1, oe(xe), xe = -1), Ne = !0;
      var R = de;
      try {
        for (qe(A), G = d(H); G !== null && (!(G.expirationTime > A) || z && !yt()); ) {
          var h = G.callback;
          if (typeof h == "function") {
            G.callback = null, de = G.priorityLevel;
            var k = h(G.expirationTime <= A);
            A = a.unstable_now(), typeof k == "function" ? G.callback = k : G === d(H) && E(H), qe(A);
          } else E(H);
          G = d(H);
        }
        if (G !== null) var X = !0;
        else {
          var K = d(ve);
          K !== null && fe(Me, K.startTime - A), X = !1;
        }
        return X;
      } finally {
        G = null, de = R, Ne = !1;
      }
    }
    var Re = !1, Fe = null, xe = -1, It = 5, at = -1;
    function yt() {
      return !(a.unstable_now() - at < It);
    }
    function xt() {
      if (Fe !== null) {
        var z = a.unstable_now();
        at = z;
        var A = !0;
        try {
          A = Fe(!0, z);
        } finally {
          A ? J() : (Re = !1, Fe = null);
        }
      } else Re = !1;
    }
    var J;
    if (typeof lt == "function") J = function() {
      lt(xt);
    };
    else if (typeof MessageChannel < "u") {
      var Ve = new MessageChannel(), _t = Ve.port2;
      Ve.port1.onmessage = xt, J = function() {
        _t.postMessage(null);
      };
    } else J = function() {
      q(xt, 0);
    };
    function Ge(z) {
      Fe = z, Re || (Re = !0, J());
    }
    function fe(z, A) {
      xe = q(function() {
        z(a.unstable_now());
      }, A);
    }
    a.unstable_IdlePriority = 5, a.unstable_ImmediatePriority = 1, a.unstable_LowPriority = 4, a.unstable_NormalPriority = 3, a.unstable_Profiling = null, a.unstable_UserBlockingPriority = 2, a.unstable_cancelCallback = function(z) {
      z.callback = null;
    }, a.unstable_continueExecution = function() {
      we || Ne || (we = !0, Ge(Je));
    }, a.unstable_forceFrameRate = function(z) {
      0 > z || 125 < z ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : It = 0 < z ? Math.floor(1e3 / z) : 5;
    }, a.unstable_getCurrentPriorityLevel = function() {
      return de;
    }, a.unstable_getFirstCallbackNode = function() {
      return d(H);
    }, a.unstable_next = function(z) {
      switch (de) {
        case 1:
        case 2:
        case 3:
          var A = 3;
          break;
        default:
          A = de;
      }
      var R = de;
      de = A;
      try {
        return z();
      } finally {
        de = R;
      }
    }, a.unstable_pauseExecution = function() {
    }, a.unstable_requestPaint = function() {
    }, a.unstable_runWithPriority = function(z, A) {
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
      var R = de;
      de = z;
      try {
        return A();
      } finally {
        de = R;
      }
    }, a.unstable_scheduleCallback = function(z, A, R) {
      var h = a.unstable_now();
      switch (typeof R == "object" && R !== null ? (R = R.delay, R = typeof R == "number" && 0 < R ? h + R : h) : R = h, z) {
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
      return k = R + k, z = { id: ye++, callback: A, priorityLevel: z, startTime: R, expirationTime: k, sortIndex: -1 }, R > h ? (z.sortIndex = R, c(ve, z), d(H) === null && z === d(ve) && (Y ? (oe(xe), xe = -1) : Y = !0, fe(Me, R - h))) : (z.sortIndex = k, c(H, z), we || Ne || (we = !0, Ge(Je))), z;
    }, a.unstable_shouldYield = yt, a.unstable_wrapCallback = function(z) {
      var A = de;
      return function() {
        var R = de;
        de = A;
        try {
          return z.apply(this, arguments);
        } finally {
          de = R;
        }
      };
    };
  })(zs)), zs;
}
var lc;
function tf() {
  return lc || (lc = 1, Ts.exports = ef()), Ts.exports;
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
function nf() {
  if (ic) return vt;
  ic = 1;
  var a = Os(), c = tf();
  function d(e) {
    for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  var E = /* @__PURE__ */ new Set(), x = {};
  function N(e, t) {
    T(e, t), T(e + "Capture", t);
  }
  function T(e, t) {
    for (x[e] = t, e = 0; e < t.length; e++) E.add(t[e]);
  }
  var D = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), H = Object.prototype.hasOwnProperty, ve = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, ye = {}, G = {};
  function de(e) {
    return H.call(G, e) ? !0 : H.call(ye, e) ? !1 : ve.test(e) ? G[e] = !0 : (ye[e] = !0, !1);
  }
  function Ne(e, t, n, r) {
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
  function we(e, t, n, r) {
    if (t === null || typeof t > "u" || Ne(e, t, n, r)) return !0;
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
  function Y(e, t, n, r, l, i, o) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = r, this.attributeNamespace = l, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = i, this.removeEmptyString = o;
  }
  var q = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
    q[e] = new Y(e, 0, !1, e, null, !1, !1);
  }), [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
    var t = e[0];
    q[t] = new Y(t, 1, !1, e[1], null, !1, !1);
  }), ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
    q[e] = new Y(e, 2, !1, e.toLowerCase(), null, !1, !1);
  }), ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
    q[e] = new Y(e, 2, !1, e, null, !1, !1);
  }), "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
    q[e] = new Y(e, 3, !1, e.toLowerCase(), null, !1, !1);
  }), ["checked", "multiple", "muted", "selected"].forEach(function(e) {
    q[e] = new Y(e, 3, !0, e, null, !1, !1);
  }), ["capture", "download"].forEach(function(e) {
    q[e] = new Y(e, 4, !1, e, null, !1, !1);
  }), ["cols", "rows", "size", "span"].forEach(function(e) {
    q[e] = new Y(e, 6, !1, e, null, !1, !1);
  }), ["rowSpan", "start"].forEach(function(e) {
    q[e] = new Y(e, 5, !1, e.toLowerCase(), null, !1, !1);
  });
  var oe = /[\-:]([a-z])/g;
  function lt(e) {
    return e[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var t = e.replace(
      oe,
      lt
    );
    q[t] = new Y(t, 1, !1, e, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace(oe, lt);
    q[t] = new Y(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace(oe, lt);
    q[t] = new Y(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(e) {
    q[e] = new Y(e, 1, !1, e.toLowerCase(), null, !1, !1);
  }), q.xlinkHref = new Y("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(e) {
    q[e] = new Y(e, 1, !1, e.toLowerCase(), null, !0, !0);
  });
  function qe(e, t, n, r) {
    var l = q.hasOwnProperty(t) ? q[t] : null;
    (l !== null ? l.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (we(t, n, l, r) && (n = null), r || l === null ? de(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : l.mustUseProperty ? e[l.propertyName] = n === null ? l.type === 3 ? !1 : "" : n : (t = l.attributeName, r = l.attributeNamespace, n === null ? e.removeAttribute(t) : (l = l.type, n = l === 3 || l === 4 && n === !0 ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
  }
  var Me = a.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, Je = Symbol.for("react.element"), Re = Symbol.for("react.portal"), Fe = Symbol.for("react.fragment"), xe = Symbol.for("react.strict_mode"), It = Symbol.for("react.profiler"), at = Symbol.for("react.provider"), yt = Symbol.for("react.context"), xt = Symbol.for("react.forward_ref"), J = Symbol.for("react.suspense"), Ve = Symbol.for("react.suspense_list"), _t = Symbol.for("react.memo"), Ge = Symbol.for("react.lazy"), fe = Symbol.for("react.offscreen"), z = Symbol.iterator;
  function A(e) {
    return e === null || typeof e != "object" ? null : (e = z && e[z] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var R = Object.assign, h;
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
  var X = !1;
  function K(e, t) {
    if (!e || X) return "";
    X = !0;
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
        } catch (_) {
          var r = _;
        }
        Reflect.construct(e, [], t);
      } else {
        try {
          t.call();
        } catch (_) {
          r = _;
        }
        e.call(t.prototype);
      }
      else {
        try {
          throw Error();
        } catch (_) {
          r = _;
        }
        e();
      }
    } catch (_) {
      if (_ && r && typeof _.stack == "string") {
        for (var l = _.stack.split(`
`), i = r.stack.split(`
`), o = l.length - 1, u = i.length - 1; 1 <= o && 0 <= u && l[o] !== i[u]; ) u--;
        for (; 1 <= o && 0 <= u; o--, u--) if (l[o] !== i[u]) {
          if (o !== 1 || u !== 1)
            do
              if (o--, u--, 0 > u || l[o] !== i[u]) {
                var f = `
` + l[o].replace(" at new ", " at ");
                return e.displayName && f.includes("<anonymous>") && (f = f.replace("<anonymous>", e.displayName)), f;
              }
            while (1 <= o && 0 <= u);
          break;
        }
      }
    } finally {
      X = !1, Error.prepareStackTrace = n;
    }
    return (e = e ? e.displayName || e.name : "") ? k(e) : "";
  }
  function te(e) {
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
        return e = K(e.type, !1), e;
      case 11:
        return e = K(e.type.render, !1), e;
      case 1:
        return e = K(e.type, !0), e;
      default:
        return "";
    }
  }
  function le(e) {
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
      case xe:
        return "StrictMode";
      case J:
        return "Suspense";
      case Ve:
        return "SuspenseList";
    }
    if (typeof e == "object") switch (e.$$typeof) {
      case yt:
        return (e.displayName || "Context") + ".Consumer";
      case at:
        return (e._context.displayName || "Context") + ".Provider";
      case xt:
        var t = e.render;
        return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
      case _t:
        return t = e.displayName || null, t !== null ? t : le(e.type) || "Memo";
      case Ge:
        t = e._payload, e = e._init;
        try {
          return le(e(t));
        } catch {
        }
    }
    return null;
  }
  function se(e) {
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
        return le(t);
      case 8:
        return t === xe ? "StrictMode" : "Mode";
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
  function me(e) {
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
  function ue(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function it(e) {
    var t = ue(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), r = "" + e[t];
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
    e._valueTracker || (e._valueTracker = it(e));
  }
  function Ur(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(), r = "";
    return e && (r = ue(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n ? (t.setValue(e), !0) : !1;
  }
  function Dn(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function ur(e, t) {
    var n = t.checked;
    return R({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n ?? e._wrapperState.initialChecked });
  }
  function Br(e, t) {
    var n = t.defaultValue == null ? "" : t.defaultValue, r = t.checked != null ? t.checked : t.defaultChecked;
    n = me(t.value != null ? t.value : n), e._wrapperState = { initialChecked: r, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
  }
  function Fn(e, t) {
    t = t.checked, t != null && qe(e, "checked", t, !1);
  }
  function Et(e, t) {
    Fn(e, t);
    var n = me(t.value), r = t.type;
    if (n != null) r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
    else if (r === "submit" || r === "reset") {
      e.removeAttribute("value");
      return;
    }
    t.hasOwnProperty("value") ? An(e, t.type, n) : t.hasOwnProperty("defaultValue") && An(e, t.type, me(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
  }
  function Vr(e, t, n) {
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
  function Z(e, t, n, r) {
    if (e = e.options, t) {
      t = {};
      for (var l = 0; l < n.length; l++) t["$" + n[l]] = !0;
      for (n = 0; n < e.length; n++) l = t.hasOwnProperty("$" + e[n].value), e[n].selected !== l && (e[n].selected = l), l && r && (e[n].defaultSelected = !0);
    } else {
      for (n = "" + me(n), t = null, l = 0; l < e.length; l++) {
        if (e[l].value === n) {
          e[l].selected = !0, r && (e[l].defaultSelected = !0);
          return;
        }
        t !== null || e[l].disabled || (t = e[l]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Hr(e, t) {
    if (t.dangerouslySetInnerHTML != null) throw Error(d(91));
    return R({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
  }
  function ge(e, t) {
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
    e._wrapperState = { initialValue: me(n) };
  }
  function Oe(e, t) {
    var n = me(t.value), r = me(t.defaultValue);
    n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), r != null && (e.defaultValue = "" + r);
  }
  function Dt(e) {
    var t = e.textContent;
    t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
  }
  function Il(e) {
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
    return e == null || e === "http://www.w3.org/1999/xhtml" ? Il(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
  }
  var Qt, Un = (function(e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, r, l) {
      MSApp.execUnsafeLocalFunction(function() {
        return e(t, n, r, l);
      });
    } : e;
  })(function(e, t) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
    else {
      for (Qt = Qt || document.createElement("div"), Qt.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = Qt.firstChild; e.firstChild; ) e.removeChild(e.firstChild);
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
  var bt = {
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
  }, Gi = ["Webkit", "ms", "Moz", "O"];
  Object.keys(bt).forEach(function(e) {
    Gi.forEach(function(t) {
      t = t + e.charAt(0).toUpperCase() + e.substring(1), bt[t] = bt[e];
    });
  });
  function Bn(e, t, n) {
    return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || bt.hasOwnProperty(e) && bt[e] ? ("" + t).trim() : t + "px";
  }
  function Wr(e, t) {
    e = e.style;
    for (var n in t) if (t.hasOwnProperty(n)) {
      var r = n.indexOf("--") === 0, l = Bn(n, t[n], r);
      n === "float" && (n = "cssFloat"), r ? e.setProperty(n, l) : e[n] = l;
    }
  }
  var Dl = R({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
  function ar(e, t) {
    if (t) {
      if (Dl[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(d(137, e));
      if (t.dangerouslySetInnerHTML != null) {
        if (t.children != null) throw Error(d(60));
        if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(d(61));
      }
      if (t.style != null && typeof t.style != "object") throw Error(d(62));
    }
  }
  function Qr(e, t) {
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
  var Kr = null;
  function cr(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var Kt = null, ct = null, dt = null;
  function dr(e) {
    if (e = xl(e)) {
      if (typeof Kt != "function") throw Error(d(280));
      var t = e.stateNode;
      t && (t = si(t), Kt(e.stateNode, e.type, t));
    }
  }
  function Gr(e) {
    ct ? dt ? dt.push(e) : dt = [e] : ct = e;
  }
  function Fl() {
    if (ct) {
      var e = ct, t = dt;
      if (dt = ct = null, dr(e), t) for (e = 0; e < t.length; e++) dr(t[e]);
    }
  }
  function Al(e, t) {
    return e(t);
  }
  function Vn() {
  }
  var Hn = !1;
  function fr(e, t, n) {
    if (Hn) return e(t, n);
    Hn = !0;
    try {
      return Al(e, t, n);
    } finally {
      Hn = !1, (ct !== null || dt !== null) && (Vn(), Fl());
    }
  }
  function Wn(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var r = si(n);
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
  if (D) try {
    var mn = {};
    Object.defineProperty(mn, "passive", { get: function() {
      pr = !0;
    } }), window.addEventListener("test", mn, mn), window.removeEventListener("test", mn, mn);
  } catch {
    pr = !1;
  }
  function Xr(e, t, n, r, l, i, o, u, f) {
    var _ = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(n, _);
    } catch (C) {
      this.onError(C);
    }
  }
  var Qn = !1, He = null, wt = !1, Yr = null, Ze = { onError: function(e) {
    Qn = !0, He = e;
  } };
  function be(e, t, n, r, l, i, o, u, f) {
    Qn = !1, He = null, Xr.apply(Ze, arguments);
  }
  function Ul(e, t, n, r, l, i, o, u, f) {
    if (be.apply(this, arguments), Qn) {
      if (Qn) {
        var _ = He;
        Qn = !1, He = null;
      } else throw Error(d(198));
      wt || (wt = !0, Yr = _);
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
  function Bl(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function Vl(e) {
    if (en(e) !== e) throw Error(d(188));
  }
  function Xi(e) {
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
          if (i === n) return Vl(l), e;
          if (i === r) return Vl(l), t;
          i = i.sibling;
        }
        throw Error(d(188));
      }
      if (n.return !== r.return) n = l, r = i;
      else {
        for (var o = !1, u = l.child; u; ) {
          if (u === n) {
            o = !0, n = l, r = i;
            break;
          }
          if (u === r) {
            o = !0, r = l, n = i;
            break;
          }
          u = u.sibling;
        }
        if (!o) {
          for (u = i.child; u; ) {
            if (u === n) {
              o = !0, n = i, r = l;
              break;
            }
            if (u === r) {
              o = !0, r = i, n = l;
              break;
            }
            u = u.sibling;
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
    return e = Xi(e), e !== null ? Hl(e) : null;
  }
  function Hl(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null; ) {
      var t = Hl(e);
      if (t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var Pt = c.unstable_scheduleCallback, qr = c.unstable_cancelCallback, Yi = c.unstable_shouldYield, qi = c.unstable_requestPaint, Te = c.unstable_now, Jr = c.unstable_getCurrentPriorityLevel, mr = c.unstable_ImmediatePriority, Wl = c.unstable_UserBlockingPriority, Kn = c.unstable_NormalPriority, Ql = c.unstable_LowPriority, Zr = c.unstable_IdlePriority, Gn = null, kt = null;
  function p(e) {
    if (kt && typeof kt.onCommitFiberRoot == "function") try {
      kt.onCommitFiberRoot(Gn, e, void 0, (e.current.flags & 128) === 128);
    } catch {
    }
  }
  var w = Math.clz32 ? Math.clz32 : U, y = Math.log, M = Math.LN2;
  function U(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (y(e) / M | 0) | 0;
  }
  var re = 64, _e = 4194304;
  function b(e) {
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
  function Q(e, t) {
    var n = e.pendingLanes;
    if (n === 0) return 0;
    var r = 0, l = e.suspendedLanes, i = e.pingedLanes, o = n & 268435455;
    if (o !== 0) {
      var u = o & ~l;
      u !== 0 ? r = b(u) : (i &= o, i !== 0 && (r = b(i)));
    } else o = n & ~l, o !== 0 ? r = b(o) : i !== 0 && (r = b(i));
    if (r === 0) return 0;
    if (t !== 0 && t !== r && (t & l) === 0 && (l = r & -r, i = t & -t, l >= i || l === 16 && (i & 4194240) !== 0)) return t;
    if ((r & 4) !== 0 && (r |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= r; 0 < t; ) n = 31 - w(t), l = 1 << n, r |= e[n], t &= ~l;
    return r;
  }
  function ne(e, t) {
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
  function he(e, t) {
    for (var n = e.suspendedLanes, r = e.pingedLanes, l = e.expirationTimes, i = e.pendingLanes; 0 < i; ) {
      var o = 31 - w(i), u = 1 << o, f = l[o];
      f === -1 ? ((u & n) === 0 || (u & r) !== 0) && (l[o] = ne(u, t)) : f <= t && (e.expiredLanes |= u), i &= ~u;
    }
  }
  function Se(e) {
    return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
  }
  function Ie() {
    var e = re;
    return re <<= 1, (re & 4194240) === 0 && (re = 64), e;
  }
  function Gt(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function Xt(e, t, n) {
    e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - w(t), e[t] = n;
  }
  function br(e, t) {
    var n = e.pendingLanes & ~t;
    e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
    var r = e.eventTimes;
    for (e = e.expirationTimes; 0 < n; ) {
      var l = 31 - w(n), i = 1 << l;
      t[l] = 0, r[l] = -1, e[l] = -1, n &= ~i;
    }
  }
  function hn(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var r = 31 - w(n), l = 1 << r;
      l & t | e[r] & t && (e[r] |= t), n &= ~l;
    }
  }
  var ae = 0;
  function Xn(e) {
    return e &= -e, 1 < e ? 4 < e ? (e & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var hr, el, Ft, tl, gr, nl = !1, Kl = [], gn = null, vn = null, yn = null, rl = /* @__PURE__ */ new Map(), ll = /* @__PURE__ */ new Map(), xn = [], xc = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function Is(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        gn = null;
        break;
      case "dragenter":
      case "dragleave":
        vn = null;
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
  function _c(e, t, n, r, l) {
    switch (t) {
      case "focusin":
        return gn = il(gn, e, t, n, r, l), !0;
      case "dragenter":
        return vn = il(vn, e, t, n, r, l), !0;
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
    var t = Yn(e.target);
    if (t !== null) {
      var n = en(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = Bl(n), t !== null) {
            e.blockedOn = t, gr(e.priority, function() {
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
  function Gl(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var n = Zi(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var r = new n.constructor(n.type, n);
        Kr = r, n.target.dispatchEvent(r), Kr = null;
      } else return t = xl(n), t !== null && el(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function Fs(e, t, n) {
    Gl(e) && n.delete(t);
  }
  function wc() {
    nl = !1, gn !== null && Gl(gn) && (gn = null), vn !== null && Gl(vn) && (vn = null), yn !== null && Gl(yn) && (yn = null), rl.forEach(Fs), ll.forEach(Fs);
  }
  function ol(e, t) {
    e.blockedOn === t && (e.blockedOn = null, nl || (nl = !0, c.unstable_scheduleCallback(c.unstable_NormalPriority, wc)));
  }
  function sl(e) {
    function t(l) {
      return ol(l, e);
    }
    if (0 < Kl.length) {
      ol(Kl[0], e);
      for (var n = 1; n < Kl.length; n++) {
        var r = Kl[n];
        r.blockedOn === e && (r.blockedOn = null);
      }
    }
    for (gn !== null && ol(gn, e), vn !== null && ol(vn, e), yn !== null && ol(yn, e), rl.forEach(t), ll.forEach(t), n = 0; n < xn.length; n++) r = xn[n], r.blockedOn === e && (r.blockedOn = null);
    for (; 0 < xn.length && (n = xn[0], n.blockedOn === null); ) Ds(n), n.blockedOn === null && xn.shift();
  }
  var vr = Me.ReactCurrentBatchConfig, Xl = !0;
  function kc(e, t, n, r) {
    var l = ae, i = vr.transition;
    vr.transition = null;
    try {
      ae = 1, Ji(e, t, n, r);
    } finally {
      ae = l, vr.transition = i;
    }
  }
  function Sc(e, t, n, r) {
    var l = ae, i = vr.transition;
    vr.transition = null;
    try {
      ae = 4, Ji(e, t, n, r);
    } finally {
      ae = l, vr.transition = i;
    }
  }
  function Ji(e, t, n, r) {
    if (Xl) {
      var l = Zi(e, t, n, r);
      if (l === null) go(e, t, r, Yl, n), Is(e, r);
      else if (_c(l, e, t, n, r)) r.stopPropagation();
      else if (Is(e, r), t & 4 && -1 < xc.indexOf(e)) {
        for (; l !== null; ) {
          var i = xl(l);
          if (i !== null && hr(i), i = Zi(e, t, n, r), i === null && go(e, t, r, Yl, n), i === l) break;
          l = i;
        }
        l !== null && r.stopPropagation();
      } else go(e, t, r, null, n);
    }
  }
  var Yl = null;
  function Zi(e, t, n, r) {
    if (Yl = null, e = cr(r), e = Yn(e), e !== null) if (t = en(e), t === null) e = null;
    else if (n = t.tag, n === 13) {
      if (e = Bl(t), e !== null) return e;
      e = null;
    } else if (n === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
    return Yl = e, null;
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
        switch (Jr()) {
          case mr:
            return 1;
          case Wl:
            return 4;
          case Kn:
          case Ql:
            return 16;
          case Zr:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var _n = null, bi = null, ql = null;
  function Us() {
    if (ql) return ql;
    var e, t = bi, n = t.length, r, l = "value" in _n ? _n.value : _n.textContent, i = l.length;
    for (e = 0; e < n && t[e] === l[e]; e++) ;
    var o = n - e;
    for (r = 1; r <= o && t[n - r] === l[i - r]; r++) ;
    return ql = l.slice(e, 1 < r ? 1 - r : void 0);
  }
  function Jl(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Zl() {
    return !0;
  }
  function Bs() {
    return !1;
  }
  function St(e) {
    function t(n, r, l, i, o) {
      this._reactName = n, this._targetInst = l, this.type = r, this.nativeEvent = i, this.target = o, this.currentTarget = null;
      for (var u in e) e.hasOwnProperty(u) && (n = e[u], this[u] = n ? n(i) : i[u]);
      return this.isDefaultPrevented = (i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1) ? Zl : Bs, this.isPropagationStopped = Bs, this;
    }
    return R(t.prototype, { preventDefault: function() {
      this.defaultPrevented = !0;
      var n = this.nativeEvent;
      n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = Zl);
    }, stopPropagation: function() {
      var n = this.nativeEvent;
      n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = Zl);
    }, persist: function() {
    }, isPersistent: Zl }), t;
  }
  var yr = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
    return e.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, eo = St(yr), ul = R({}, yr, { view: 0, detail: 0 }), Cc = St(ul), to, no, al, bl = R({}, ul, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: lo, button: 0, buttons: 0, relatedTarget: function(e) {
    return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
  }, movementX: function(e) {
    return "movementX" in e ? e.movementX : (e !== al && (al && e.type === "mousemove" ? (to = e.screenX - al.screenX, no = e.screenY - al.screenY) : no = to = 0, al = e), to);
  }, movementY: function(e) {
    return "movementY" in e ? e.movementY : no;
  } }), Vs = St(bl), jc = R({}, bl, { dataTransfer: 0 }), Nc = St(jc), Ec = R({}, ul, { relatedTarget: 0 }), ro = St(Ec), Pc = R({}, yr, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), Tc = St(Pc), zc = R({}, yr, { clipboardData: function(e) {
    return "clipboardData" in e ? e.clipboardData : window.clipboardData;
  } }), Lc = St(zc), Rc = R({}, yr, { data: 0 }), Hs = St(Rc), Oc = {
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
  }, $c = {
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
  }, Mc = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function Ic(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = Mc[e]) ? !!t[e] : !1;
  }
  function lo() {
    return Ic;
  }
  var Dc = R({}, ul, { key: function(e) {
    if (e.key) {
      var t = Oc[e.key] || e.key;
      if (t !== "Unidentified") return t;
    }
    return e.type === "keypress" ? (e = Jl(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? $c[e.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: lo, charCode: function(e) {
    return e.type === "keypress" ? Jl(e) : 0;
  }, keyCode: function(e) {
    return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  }, which: function(e) {
    return e.type === "keypress" ? Jl(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  } }), Fc = St(Dc), Ac = R({}, bl, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), Ws = St(Ac), Uc = R({}, ul, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: lo }), Bc = St(Uc), Vc = R({}, yr, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), Hc = St(Vc), Wc = R({}, bl, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Qc = St(Wc), Kc = [9, 13, 27, 32], io = D && "CompositionEvent" in window, cl = null;
  D && "documentMode" in document && (cl = document.documentMode);
  var Gc = D && "TextEvent" in window && !cl, Qs = D && (!io || cl && 8 < cl && 11 >= cl), Ks = " ", Gs = !1;
  function Xs(e, t) {
    switch (e) {
      case "keyup":
        return Kc.indexOf(t.keyCode) !== -1;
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
  function Ys(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var xr = !1;
  function Xc(e, t) {
    switch (e) {
      case "compositionend":
        return Ys(t);
      case "keypress":
        return t.which !== 32 ? null : (Gs = !0, Ks);
      case "textInput":
        return e = t.data, e === Ks && Gs ? null : e;
      default:
        return null;
    }
  }
  function Yc(e, t) {
    if (xr) return e === "compositionend" || !io && Xs(e, t) ? (e = Us(), ql = bi = _n = null, xr = !1, e) : null;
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
        return Qs && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var qc = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function qs(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!qc[e.type] : t === "textarea";
  }
  function Js(e, t, n, r) {
    Gr(r), t = li(t, "onChange"), 0 < t.length && (n = new eo("onChange", "change", null, n, r), e.push({ event: n, listeners: t }));
  }
  var dl = null, fl = null;
  function Jc(e) {
    hu(e, 0);
  }
  function ei(e) {
    var t = Cr(e);
    if (Ur(t)) return e;
  }
  function Zc(e, t) {
    if (e === "change") return t;
  }
  var Zs = !1;
  if (D) {
    var oo;
    if (D) {
      var so = "oninput" in document;
      if (!so) {
        var bs = document.createElement("div");
        bs.setAttribute("oninput", "return;"), so = typeof bs.oninput == "function";
      }
      oo = so;
    } else oo = !1;
    Zs = oo && (!document.documentMode || 9 < document.documentMode);
  }
  function eu() {
    dl && (dl.detachEvent("onpropertychange", tu), fl = dl = null);
  }
  function tu(e) {
    if (e.propertyName === "value" && ei(fl)) {
      var t = [];
      Js(t, fl, e, cr(e)), fr(Jc, t);
    }
  }
  function bc(e, t, n) {
    e === "focusin" ? (eu(), dl = t, fl = n, dl.attachEvent("onpropertychange", tu)) : e === "focusout" && eu();
  }
  function ed(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return ei(fl);
  }
  function td(e, t) {
    if (e === "click") return ei(t);
  }
  function nd(e, t) {
    if (e === "input" || e === "change") return ei(t);
  }
  function rd(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var At = typeof Object.is == "function" ? Object.is : rd;
  function pl(e, t) {
    if (At(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
    var n = Object.keys(e), r = Object.keys(t);
    if (n.length !== r.length) return !1;
    for (r = 0; r < n.length; r++) {
      var l = n[r];
      if (!H.call(t, l) || !At(e[l], t[l])) return !1;
    }
    return !0;
  }
  function nu(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function ru(e, t) {
    var n = nu(e);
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
      n = nu(n);
    }
  }
  function lu(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? lu(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function iu() {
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
  function uo(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  function ld(e) {
    var t = iu(), n = e.focusedElem, r = e.selectionRange;
    if (t !== n && n && n.ownerDocument && lu(n.ownerDocument.documentElement, n)) {
      if (r !== null && uo(n)) {
        if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
        else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
          e = e.getSelection();
          var l = n.textContent.length, i = Math.min(r.start, l);
          r = r.end === void 0 ? i : Math.min(r.end, l), !e.extend && i > r && (l = r, r = i, i = l), l = ru(n, i);
          var o = ru(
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
  var id = D && "documentMode" in document && 11 >= document.documentMode, _r = null, ao = null, ml = null, co = !1;
  function ou(e, t, n) {
    var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    co || _r == null || _r !== Dn(r) || (r = _r, "selectionStart" in r && uo(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = { anchorNode: r.anchorNode, anchorOffset: r.anchorOffset, focusNode: r.focusNode, focusOffset: r.focusOffset }), ml && pl(ml, r) || (ml = r, r = li(ao, "onSelect"), 0 < r.length && (t = new eo("onSelect", "select", null, t, n), e.push({ event: t, listeners: r }), t.target = _r)));
  }
  function ti(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var wr = { animationend: ti("Animation", "AnimationEnd"), animationiteration: ti("Animation", "AnimationIteration"), animationstart: ti("Animation", "AnimationStart"), transitionend: ti("Transition", "TransitionEnd") }, fo = {}, su = {};
  D && (su = document.createElement("div").style, "AnimationEvent" in window || (delete wr.animationend.animation, delete wr.animationiteration.animation, delete wr.animationstart.animation), "TransitionEvent" in window || delete wr.transitionend.transition);
  function ni(e) {
    if (fo[e]) return fo[e];
    if (!wr[e]) return e;
    var t = wr[e], n;
    for (n in t) if (t.hasOwnProperty(n) && n in su) return fo[e] = t[n];
    return e;
  }
  var uu = ni("animationend"), au = ni("animationiteration"), cu = ni("animationstart"), du = ni("transitionend"), fu = /* @__PURE__ */ new Map(), pu = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function wn(e, t) {
    fu.set(e, t), N(t, [e]);
  }
  for (var po = 0; po < pu.length; po++) {
    var mo = pu[po], od = mo.toLowerCase(), sd = mo[0].toUpperCase() + mo.slice(1);
    wn(od, "on" + sd);
  }
  wn(uu, "onAnimationEnd"), wn(au, "onAnimationIteration"), wn(cu, "onAnimationStart"), wn("dblclick", "onDoubleClick"), wn("focusin", "onFocus"), wn("focusout", "onBlur"), wn(du, "onTransitionEnd"), T("onMouseEnter", ["mouseout", "mouseover"]), T("onMouseLeave", ["mouseout", "mouseover"]), T("onPointerEnter", ["pointerout", "pointerover"]), T("onPointerLeave", ["pointerout", "pointerover"]), N("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), N("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), N("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), N("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), N("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), N("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var hl = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), ud = new Set("cancel close invalid load scroll toggle".split(" ").concat(hl));
  function mu(e, t, n) {
    var r = e.type || "unknown-event";
    e.currentTarget = n, Ul(r, t, void 0, e), e.currentTarget = null;
  }
  function hu(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var r = e[n], l = r.event;
      r = r.listeners;
      e: {
        var i = void 0;
        if (t) for (var o = r.length - 1; 0 <= o; o--) {
          var u = r[o], f = u.instance, _ = u.currentTarget;
          if (u = u.listener, f !== i && l.isPropagationStopped()) break e;
          mu(l, u, _), i = f;
        }
        else for (o = 0; o < r.length; o++) {
          if (u = r[o], f = u.instance, _ = u.currentTarget, u = u.listener, f !== i && l.isPropagationStopped()) break e;
          mu(l, u, _), i = f;
        }
      }
    }
    if (wt) throw e = Yr, wt = !1, Yr = null, e;
  }
  function Ce(e, t) {
    var n = t[ko];
    n === void 0 && (n = t[ko] = /* @__PURE__ */ new Set());
    var r = e + "__bubble";
    n.has(r) || (gu(t, e, 2, !1), n.add(r));
  }
  function ho(e, t, n) {
    var r = 0;
    t && (r |= 4), gu(n, e, r, t);
  }
  var ri = "_reactListening" + Math.random().toString(36).slice(2);
  function gl(e) {
    if (!e[ri]) {
      e[ri] = !0, E.forEach(function(n) {
        n !== "selectionchange" && (ud.has(n) || ho(n, !1, e), ho(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[ri] || (t[ri] = !0, ho("selectionchange", !1, t));
    }
  }
  function gu(e, t, n, r) {
    switch (As(t)) {
      case 1:
        var l = kc;
        break;
      case 4:
        l = Sc;
        break;
      default:
        l = Ji;
    }
    n = l.bind(null, t, n, e), l = void 0, !pr || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (l = !0), r ? l !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: l }) : e.addEventListener(t, n, !0) : l !== void 0 ? e.addEventListener(t, n, { passive: l }) : e.addEventListener(t, n, !1);
  }
  function go(e, t, n, r, l) {
    var i = r;
    if ((t & 1) === 0 && (t & 2) === 0 && r !== null) e: for (; ; ) {
      if (r === null) return;
      var o = r.tag;
      if (o === 3 || o === 4) {
        var u = r.stateNode.containerInfo;
        if (u === l || u.nodeType === 8 && u.parentNode === l) break;
        if (o === 4) for (o = r.return; o !== null; ) {
          var f = o.tag;
          if ((f === 3 || f === 4) && (f = o.stateNode.containerInfo, f === l || f.nodeType === 8 && f.parentNode === l)) return;
          o = o.return;
        }
        for (; u !== null; ) {
          if (o = Yn(u), o === null) return;
          if (f = o.tag, f === 5 || f === 6) {
            r = i = o;
            continue e;
          }
          u = u.parentNode;
        }
      }
      r = r.return;
    }
    fr(function() {
      var _ = i, C = cr(n), j = [];
      e: {
        var S = fu.get(e);
        if (S !== void 0) {
          var L = eo, $ = e;
          switch (e) {
            case "keypress":
              if (Jl(n) === 0) break e;
            case "keydown":
            case "keyup":
              L = Fc;
              break;
            case "focusin":
              $ = "focus", L = ro;
              break;
            case "focusout":
              $ = "blur", L = ro;
              break;
            case "beforeblur":
            case "afterblur":
              L = ro;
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
              L = Vs;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              L = Nc;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              L = Bc;
              break;
            case uu:
            case au:
            case cu:
              L = Tc;
              break;
            case du:
              L = Hc;
              break;
            case "scroll":
              L = Cc;
              break;
            case "wheel":
              L = Qc;
              break;
            case "copy":
            case "cut":
            case "paste":
              L = Lc;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              L = Ws;
          }
          var I = (t & 4) !== 0, De = !I && e === "scroll", g = I ? S !== null ? S + "Capture" : null : S;
          I = [];
          for (var m = _, v; m !== null; ) {
            v = m;
            var P = v.stateNode;
            if (v.tag === 5 && P !== null && (v = P, g !== null && (P = Wn(m, g), P != null && I.push(vl(m, P, v)))), De) break;
            m = m.return;
          }
          0 < I.length && (S = new L(S, $, null, n, C), j.push({ event: S, listeners: I }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (S = e === "mouseover" || e === "pointerover", L = e === "mouseout" || e === "pointerout", S && n !== Kr && ($ = n.relatedTarget || n.fromElement) && (Yn($) || $[tn])) break e;
          if ((L || S) && (S = C.window === C ? C : (S = C.ownerDocument) ? S.defaultView || S.parentWindow : window, L ? ($ = n.relatedTarget || n.toElement, L = _, $ = $ ? Yn($) : null, $ !== null && (De = en($), $ !== De || $.tag !== 5 && $.tag !== 6) && ($ = null)) : (L = null, $ = _), L !== $)) {
            if (I = Vs, P = "onMouseLeave", g = "onMouseEnter", m = "mouse", (e === "pointerout" || e === "pointerover") && (I = Ws, P = "onPointerLeave", g = "onPointerEnter", m = "pointer"), De = L == null ? S : Cr(L), v = $ == null ? S : Cr($), S = new I(P, m + "leave", L, n, C), S.target = De, S.relatedTarget = v, P = null, Yn(C) === _ && (I = new I(g, m + "enter", $, n, C), I.target = v, I.relatedTarget = De, P = I), De = P, L && $) t: {
              for (I = L, g = $, m = 0, v = I; v; v = kr(v)) m++;
              for (v = 0, P = g; P; P = kr(P)) v++;
              for (; 0 < m - v; ) I = kr(I), m--;
              for (; 0 < v - m; ) g = kr(g), v--;
              for (; m--; ) {
                if (I === g || g !== null && I === g.alternate) break t;
                I = kr(I), g = kr(g);
              }
              I = null;
            }
            else I = null;
            L !== null && vu(j, S, L, I, !1), $ !== null && De !== null && vu(j, De, $, I, !0);
          }
        }
        e: {
          if (S = _ ? Cr(_) : window, L = S.nodeName && S.nodeName.toLowerCase(), L === "select" || L === "input" && S.type === "file") var F = Zc;
          else if (qs(S)) if (Zs) F = nd;
          else {
            F = ed;
            var B = bc;
          }
          else (L = S.nodeName) && L.toLowerCase() === "input" && (S.type === "checkbox" || S.type === "radio") && (F = td);
          if (F && (F = F(e, _))) {
            Js(j, F, n, C);
            break e;
          }
          B && B(e, S, _), e === "focusout" && (B = S._wrapperState) && B.controlled && S.type === "number" && An(S, "number", S.value);
        }
        switch (B = _ ? Cr(_) : window, e) {
          case "focusin":
            (qs(B) || B.contentEditable === "true") && (_r = B, ao = _, ml = null);
            break;
          case "focusout":
            ml = ao = _r = null;
            break;
          case "mousedown":
            co = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            co = !1, ou(j, n, C);
            break;
          case "selectionchange":
            if (id) break;
          case "keydown":
          case "keyup":
            ou(j, n, C);
        }
        var V;
        if (io) e: {
          switch (e) {
            case "compositionstart":
              var W = "onCompositionStart";
              break e;
            case "compositionend":
              W = "onCompositionEnd";
              break e;
            case "compositionupdate":
              W = "onCompositionUpdate";
              break e;
          }
          W = void 0;
        }
        else xr ? Xs(e, n) && (W = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (W = "onCompositionStart");
        W && (Qs && n.locale !== "ko" && (xr || W !== "onCompositionStart" ? W === "onCompositionEnd" && xr && (V = Us()) : (_n = C, bi = "value" in _n ? _n.value : _n.textContent, xr = !0)), B = li(_, W), 0 < B.length && (W = new Hs(W, e, null, n, C), j.push({ event: W, listeners: B }), V ? W.data = V : (V = Ys(n), V !== null && (W.data = V)))), (V = Gc ? Xc(e, n) : Yc(e, n)) && (_ = li(_, "onBeforeInput"), 0 < _.length && (C = new Hs("onBeforeInput", "beforeinput", null, n, C), j.push({ event: C, listeners: _ }), C.data = V));
      }
      hu(j, t);
    });
  }
  function vl(e, t, n) {
    return { instance: e, listener: t, currentTarget: n };
  }
  function li(e, t) {
    for (var n = t + "Capture", r = []; e !== null; ) {
      var l = e, i = l.stateNode;
      l.tag === 5 && i !== null && (l = i, i = Wn(e, n), i != null && r.unshift(vl(e, i, l)), i = Wn(e, t), i != null && r.push(vl(e, i, l))), e = e.return;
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
  function vu(e, t, n, r, l) {
    for (var i = t._reactName, o = []; n !== null && n !== r; ) {
      var u = n, f = u.alternate, _ = u.stateNode;
      if (f !== null && f === r) break;
      u.tag === 5 && _ !== null && (u = _, l ? (f = Wn(n, i), f != null && o.unshift(vl(n, f, u))) : l || (f = Wn(n, i), f != null && o.push(vl(n, f, u)))), n = n.return;
    }
    o.length !== 0 && e.push({ event: t, listeners: o });
  }
  var ad = /\r\n?/g, cd = /\u0000|\uFFFD/g;
  function yu(e) {
    return (typeof e == "string" ? e : "" + e).replace(ad, `
`).replace(cd, "");
  }
  function ii(e, t, n) {
    if (t = yu(t), yu(e) !== t && n) throw Error(d(425));
  }
  function oi() {
  }
  var vo = null, yo = null;
  function xo(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var _o = typeof setTimeout == "function" ? setTimeout : void 0, dd = typeof clearTimeout == "function" ? clearTimeout : void 0, xu = typeof Promise == "function" ? Promise : void 0, fd = typeof queueMicrotask == "function" ? queueMicrotask : typeof xu < "u" ? function(e) {
    return xu.resolve(null).then(e).catch(pd);
  } : _o;
  function pd(e) {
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
  function _u(e) {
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
  var Sr = Math.random().toString(36).slice(2), Yt = "__reactFiber$" + Sr, yl = "__reactProps$" + Sr, tn = "__reactContainer$" + Sr, ko = "__reactEvents$" + Sr, md = "__reactListeners$" + Sr, hd = "__reactHandles$" + Sr;
  function Yn(e) {
    var t = e[Yt];
    if (t) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[tn] || n[Yt]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = _u(e); e !== null; ) {
          if (n = e[Yt]) return n;
          e = _u(e);
        }
        return t;
      }
      e = n, n = e.parentNode;
    }
    return null;
  }
  function xl(e) {
    return e = e[Yt] || e[tn], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
  }
  function Cr(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(d(33));
  }
  function si(e) {
    return e[yl] || null;
  }
  var So = [], jr = -1;
  function Sn(e) {
    return { current: e };
  }
  function je(e) {
    0 > jr || (e.current = So[jr], So[jr] = null, jr--);
  }
  function ke(e, t) {
    jr++, So[jr] = e.current, e.current = t;
  }
  var Cn = {}, et = Sn(Cn), ft = Sn(!1), qn = Cn;
  function Nr(e, t) {
    var n = e.type.contextTypes;
    if (!n) return Cn;
    var r = e.stateNode;
    if (r && r.__reactInternalMemoizedUnmaskedChildContext === t) return r.__reactInternalMemoizedMaskedChildContext;
    var l = {}, i;
    for (i in n) l[i] = t[i];
    return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = l), l;
  }
  function pt(e) {
    return e = e.childContextTypes, e != null;
  }
  function ui() {
    je(ft), je(et);
  }
  function wu(e, t, n) {
    if (et.current !== Cn) throw Error(d(168));
    ke(et, t), ke(ft, n);
  }
  function ku(e, t, n) {
    var r = e.stateNode;
    if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
    r = r.getChildContext();
    for (var l in r) if (!(l in t)) throw Error(d(108, se(e) || "Unknown", l));
    return R({}, n, r);
  }
  function ai(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || Cn, qn = et.current, ke(et, e), ke(ft, ft.current), !0;
  }
  function Su(e, t, n) {
    var r = e.stateNode;
    if (!r) throw Error(d(169));
    n ? (e = ku(e, t, qn), r.__reactInternalMemoizedMergedChildContext = e, je(ft), je(et), ke(et, e)) : je(ft), ke(ft, n);
  }
  var nn = null, ci = !1, Co = !1;
  function Cu(e) {
    nn === null ? nn = [e] : nn.push(e);
  }
  function gd(e) {
    ci = !0, Cu(e);
  }
  function jn() {
    if (!Co && nn !== null) {
      Co = !0;
      var e = 0, t = ae;
      try {
        var n = nn;
        for (ae = 1; e < n.length; e++) {
          var r = n[e];
          do
            r = r(!0);
          while (r !== null);
        }
        nn = null, ci = !1;
      } catch (l) {
        throw nn !== null && (nn = nn.slice(e + 1)), Pt(mr, jn), l;
      } finally {
        ae = t, Co = !1;
      }
    }
    return null;
  }
  var Er = [], Pr = 0, di = null, fi = 0, Tt = [], zt = 0, Jn = null, rn = 1, ln = "";
  function Zn(e, t) {
    Er[Pr++] = fi, Er[Pr++] = di, di = e, fi = t;
  }
  function ju(e, t, n) {
    Tt[zt++] = rn, Tt[zt++] = ln, Tt[zt++] = Jn, Jn = e;
    var r = rn;
    e = ln;
    var l = 32 - w(r) - 1;
    r &= ~(1 << l), n += 1;
    var i = 32 - w(t) + l;
    if (30 < i) {
      var o = l - l % 5;
      i = (r & (1 << o) - 1).toString(32), r >>= o, l -= o, rn = 1 << 32 - w(t) + l | n << l | r, ln = i + e;
    } else rn = 1 << i | n << l | r, ln = e;
  }
  function jo(e) {
    e.return !== null && (Zn(e, 1), ju(e, 1, 0));
  }
  function No(e) {
    for (; e === di; ) di = Er[--Pr], Er[Pr] = null, fi = Er[--Pr], Er[Pr] = null;
    for (; e === Jn; ) Jn = Tt[--zt], Tt[zt] = null, ln = Tt[--zt], Tt[zt] = null, rn = Tt[--zt], Tt[zt] = null;
  }
  var Ct = null, jt = null, Ee = !1, Ut = null;
  function Nu(e, t) {
    var n = $t(5, null, null, 0);
    n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
  }
  function Eu(e, t) {
    switch (e.tag) {
      case 5:
        var n = e.type;
        return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, Ct = e, jt = kn(t.firstChild), !0) : !1;
      case 6:
        return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, Ct = e, jt = null, !0) : !1;
      case 13:
        return t = t.nodeType !== 8 ? null : t, t !== null ? (n = Jn !== null ? { id: rn, overflow: ln } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = $t(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, Ct = e, jt = null, !0) : !1;
      default:
        return !1;
    }
  }
  function Eo(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
  }
  function Po(e) {
    if (Ee) {
      var t = jt;
      if (t) {
        var n = t;
        if (!Eu(e, t)) {
          if (Eo(e)) throw Error(d(418));
          t = kn(n.nextSibling);
          var r = Ct;
          t && Eu(e, t) ? Nu(r, n) : (e.flags = e.flags & -4097 | 2, Ee = !1, Ct = e);
        }
      } else {
        if (Eo(e)) throw Error(d(418));
        e.flags = e.flags & -4097 | 2, Ee = !1, Ct = e;
      }
    }
  }
  function Pu(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
    Ct = e;
  }
  function pi(e) {
    if (e !== Ct) return !1;
    if (!Ee) return Pu(e), Ee = !0, !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !xo(e.type, e.memoizedProps)), t && (t = jt)) {
      if (Eo(e)) throw Tu(), Error(d(418));
      for (; t; ) Nu(e, t), t = kn(t.nextSibling);
    }
    if (Pu(e), e.tag === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(d(317));
      e: {
        for (e = e.nextSibling, t = 0; e; ) {
          if (e.nodeType === 8) {
            var n = e.data;
            if (n === "/$") {
              if (t === 0) {
                jt = kn(e.nextSibling);
                break e;
              }
              t--;
            } else n !== "$" && n !== "$!" && n !== "$?" || t++;
          }
          e = e.nextSibling;
        }
        jt = null;
      }
    } else jt = Ct ? kn(e.stateNode.nextSibling) : null;
    return !0;
  }
  function Tu() {
    for (var e = jt; e; ) e = kn(e.nextSibling);
  }
  function Tr() {
    jt = Ct = null, Ee = !1;
  }
  function To(e) {
    Ut === null ? Ut = [e] : Ut.push(e);
  }
  var vd = Me.ReactCurrentBatchConfig;
  function _l(e, t, n) {
    if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
      if (n._owner) {
        if (n = n._owner, n) {
          if (n.tag !== 1) throw Error(d(309));
          var r = n.stateNode;
        }
        if (!r) throw Error(d(147, e));
        var l = r, i = "" + e;
        return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === i ? t.ref : (t = function(o) {
          var u = l.refs;
          o === null ? delete u[i] : u[i] = o;
        }, t._stringRef = i, t);
      }
      if (typeof e != "string") throw Error(d(284));
      if (!n._owner) throw Error(d(290, e));
    }
    return e;
  }
  function mi(e, t) {
    throw e = Object.prototype.toString.call(t), Error(d(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
  }
  function zu(e) {
    var t = e._init;
    return t(e._payload);
  }
  function Lu(e) {
    function t(g, m) {
      if (e) {
        var v = g.deletions;
        v === null ? (g.deletions = [m], g.flags |= 16) : v.push(m);
      }
    }
    function n(g, m) {
      if (!e) return null;
      for (; m !== null; ) t(g, m), m = m.sibling;
      return null;
    }
    function r(g, m) {
      for (g = /* @__PURE__ */ new Map(); m !== null; ) m.key !== null ? g.set(m.key, m) : g.set(m.index, m), m = m.sibling;
      return g;
    }
    function l(g, m) {
      return g = On(g, m), g.index = 0, g.sibling = null, g;
    }
    function i(g, m, v) {
      return g.index = v, e ? (v = g.alternate, v !== null ? (v = v.index, v < m ? (g.flags |= 2, m) : v) : (g.flags |= 2, m)) : (g.flags |= 1048576, m);
    }
    function o(g) {
      return e && g.alternate === null && (g.flags |= 2), g;
    }
    function u(g, m, v, P) {
      return m === null || m.tag !== 6 ? (m = _s(v, g.mode, P), m.return = g, m) : (m = l(m, v), m.return = g, m);
    }
    function f(g, m, v, P) {
      var F = v.type;
      return F === Fe ? C(g, m, v.props.children, P, v.key) : m !== null && (m.elementType === F || typeof F == "object" && F !== null && F.$$typeof === Ge && zu(F) === m.type) ? (P = l(m, v.props), P.ref = _l(g, m, v), P.return = g, P) : (P = Fi(v.type, v.key, v.props, null, g.mode, P), P.ref = _l(g, m, v), P.return = g, P);
    }
    function _(g, m, v, P) {
      return m === null || m.tag !== 4 || m.stateNode.containerInfo !== v.containerInfo || m.stateNode.implementation !== v.implementation ? (m = ws(v, g.mode, P), m.return = g, m) : (m = l(m, v.children || []), m.return = g, m);
    }
    function C(g, m, v, P, F) {
      return m === null || m.tag !== 7 ? (m = or(v, g.mode, P, F), m.return = g, m) : (m = l(m, v), m.return = g, m);
    }
    function j(g, m, v) {
      if (typeof m == "string" && m !== "" || typeof m == "number") return m = _s("" + m, g.mode, v), m.return = g, m;
      if (typeof m == "object" && m !== null) {
        switch (m.$$typeof) {
          case Je:
            return v = Fi(m.type, m.key, m.props, null, g.mode, v), v.ref = _l(g, null, m), v.return = g, v;
          case Re:
            return m = ws(m, g.mode, v), m.return = g, m;
          case Ge:
            var P = m._init;
            return j(g, P(m._payload), v);
        }
        if (dn(m) || A(m)) return m = or(m, g.mode, v, null), m.return = g, m;
        mi(g, m);
      }
      return null;
    }
    function S(g, m, v, P) {
      var F = m !== null ? m.key : null;
      if (typeof v == "string" && v !== "" || typeof v == "number") return F !== null ? null : u(g, m, "" + v, P);
      if (typeof v == "object" && v !== null) {
        switch (v.$$typeof) {
          case Je:
            return v.key === F ? f(g, m, v, P) : null;
          case Re:
            return v.key === F ? _(g, m, v, P) : null;
          case Ge:
            return F = v._init, S(
              g,
              m,
              F(v._payload),
              P
            );
        }
        if (dn(v) || A(v)) return F !== null ? null : C(g, m, v, P, null);
        mi(g, v);
      }
      return null;
    }
    function L(g, m, v, P, F) {
      if (typeof P == "string" && P !== "" || typeof P == "number") return g = g.get(v) || null, u(m, g, "" + P, F);
      if (typeof P == "object" && P !== null) {
        switch (P.$$typeof) {
          case Je:
            return g = g.get(P.key === null ? v : P.key) || null, f(m, g, P, F);
          case Re:
            return g = g.get(P.key === null ? v : P.key) || null, _(m, g, P, F);
          case Ge:
            var B = P._init;
            return L(g, m, v, B(P._payload), F);
        }
        if (dn(P) || A(P)) return g = g.get(v) || null, C(m, g, P, F, null);
        mi(m, P);
      }
      return null;
    }
    function $(g, m, v, P) {
      for (var F = null, B = null, V = m, W = m = 0, Ke = null; V !== null && W < v.length; W++) {
        V.index > W ? (Ke = V, V = null) : Ke = V.sibling;
        var pe = S(g, V, v[W], P);
        if (pe === null) {
          V === null && (V = Ke);
          break;
        }
        e && V && pe.alternate === null && t(g, V), m = i(pe, m, W), B === null ? F = pe : B.sibling = pe, B = pe, V = Ke;
      }
      if (W === v.length) return n(g, V), Ee && Zn(g, W), F;
      if (V === null) {
        for (; W < v.length; W++) V = j(g, v[W], P), V !== null && (m = i(V, m, W), B === null ? F = V : B.sibling = V, B = V);
        return Ee && Zn(g, W), F;
      }
      for (V = r(g, V); W < v.length; W++) Ke = L(V, g, W, v[W], P), Ke !== null && (e && Ke.alternate !== null && V.delete(Ke.key === null ? W : Ke.key), m = i(Ke, m, W), B === null ? F = Ke : B.sibling = Ke, B = Ke);
      return e && V.forEach(function($n) {
        return t(g, $n);
      }), Ee && Zn(g, W), F;
    }
    function I(g, m, v, P) {
      var F = A(v);
      if (typeof F != "function") throw Error(d(150));
      if (v = F.call(v), v == null) throw Error(d(151));
      for (var B = F = null, V = m, W = m = 0, Ke = null, pe = v.next(); V !== null && !pe.done; W++, pe = v.next()) {
        V.index > W ? (Ke = V, V = null) : Ke = V.sibling;
        var $n = S(g, V, pe.value, P);
        if ($n === null) {
          V === null && (V = Ke);
          break;
        }
        e && V && $n.alternate === null && t(g, V), m = i($n, m, W), B === null ? F = $n : B.sibling = $n, B = $n, V = Ke;
      }
      if (pe.done) return n(
        g,
        V
      ), Ee && Zn(g, W), F;
      if (V === null) {
        for (; !pe.done; W++, pe = v.next()) pe = j(g, pe.value, P), pe !== null && (m = i(pe, m, W), B === null ? F = pe : B.sibling = pe, B = pe);
        return Ee && Zn(g, W), F;
      }
      for (V = r(g, V); !pe.done; W++, pe = v.next()) pe = L(V, g, W, pe.value, P), pe !== null && (e && pe.alternate !== null && V.delete(pe.key === null ? W : pe.key), m = i(pe, m, W), B === null ? F = pe : B.sibling = pe, B = pe);
      return e && V.forEach(function(qd) {
        return t(g, qd);
      }), Ee && Zn(g, W), F;
    }
    function De(g, m, v, P) {
      if (typeof v == "object" && v !== null && v.type === Fe && v.key === null && (v = v.props.children), typeof v == "object" && v !== null) {
        switch (v.$$typeof) {
          case Je:
            e: {
              for (var F = v.key, B = m; B !== null; ) {
                if (B.key === F) {
                  if (F = v.type, F === Fe) {
                    if (B.tag === 7) {
                      n(g, B.sibling), m = l(B, v.props.children), m.return = g, g = m;
                      break e;
                    }
                  } else if (B.elementType === F || typeof F == "object" && F !== null && F.$$typeof === Ge && zu(F) === B.type) {
                    n(g, B.sibling), m = l(B, v.props), m.ref = _l(g, B, v), m.return = g, g = m;
                    break e;
                  }
                  n(g, B);
                  break;
                } else t(g, B);
                B = B.sibling;
              }
              v.type === Fe ? (m = or(v.props.children, g.mode, P, v.key), m.return = g, g = m) : (P = Fi(v.type, v.key, v.props, null, g.mode, P), P.ref = _l(g, m, v), P.return = g, g = P);
            }
            return o(g);
          case Re:
            e: {
              for (B = v.key; m !== null; ) {
                if (m.key === B) if (m.tag === 4 && m.stateNode.containerInfo === v.containerInfo && m.stateNode.implementation === v.implementation) {
                  n(g, m.sibling), m = l(m, v.children || []), m.return = g, g = m;
                  break e;
                } else {
                  n(g, m);
                  break;
                }
                else t(g, m);
                m = m.sibling;
              }
              m = ws(v, g.mode, P), m.return = g, g = m;
            }
            return o(g);
          case Ge:
            return B = v._init, De(g, m, B(v._payload), P);
        }
        if (dn(v)) return $(g, m, v, P);
        if (A(v)) return I(g, m, v, P);
        mi(g, v);
      }
      return typeof v == "string" && v !== "" || typeof v == "number" ? (v = "" + v, m !== null && m.tag === 6 ? (n(g, m.sibling), m = l(m, v), m.return = g, g = m) : (n(g, m), m = _s(v, g.mode, P), m.return = g, g = m), o(g)) : n(g, m);
    }
    return De;
  }
  var zr = Lu(!0), Ru = Lu(!1), hi = Sn(null), gi = null, Lr = null, zo = null;
  function Lo() {
    zo = Lr = gi = null;
  }
  function Ro(e) {
    var t = hi.current;
    je(hi), e._currentValue = t;
  }
  function Oo(e, t, n) {
    for (; e !== null; ) {
      var r = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function Rr(e, t) {
    gi = e, zo = Lr = null, e = e.dependencies, e !== null && e.firstContext !== null && ((e.lanes & t) !== 0 && (mt = !0), e.firstContext = null);
  }
  function Lt(e) {
    var t = e._currentValue;
    if (zo !== e) if (e = { context: e, memoizedValue: t, next: null }, Lr === null) {
      if (gi === null) throw Error(d(308));
      Lr = e, gi.dependencies = { lanes: 0, firstContext: e };
    } else Lr = Lr.next = e;
    return t;
  }
  var bn = null;
  function $o(e) {
    bn === null ? bn = [e] : bn.push(e);
  }
  function Ou(e, t, n, r) {
    var l = t.interleaved;
    return l === null ? (n.next = n, $o(t)) : (n.next = l.next, l.next = n), t.interleaved = n, on(e, r);
  }
  function on(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
    return n.tag === 3 ? n.stateNode : null;
  }
  var Nn = !1;
  function Mo(e) {
    e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function $u(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
  }
  function sn(e, t) {
    return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function En(e, t, n) {
    var r = e.updateQueue;
    if (r === null) return null;
    if (r = r.shared, (ce & 2) !== 0) {
      var l = r.pending;
      return l === null ? t.next = t : (t.next = l.next, l.next = t), r.pending = t, on(e, n);
    }
    return l = r.interleaved, l === null ? (t.next = t, $o(r)) : (t.next = l.next, l.next = t), r.interleaved = t, on(e, n);
  }
  function vi(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
      var r = t.lanes;
      r &= e.pendingLanes, n |= r, t.lanes = n, hn(e, n);
    }
  }
  function Mu(e, t) {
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
  function yi(e, t, n, r) {
    var l = e.updateQueue;
    Nn = !1;
    var i = l.firstBaseUpdate, o = l.lastBaseUpdate, u = l.shared.pending;
    if (u !== null) {
      l.shared.pending = null;
      var f = u, _ = f.next;
      f.next = null, o === null ? i = _ : o.next = _, o = f;
      var C = e.alternate;
      C !== null && (C = C.updateQueue, u = C.lastBaseUpdate, u !== o && (u === null ? C.firstBaseUpdate = _ : u.next = _, C.lastBaseUpdate = f));
    }
    if (i !== null) {
      var j = l.baseState;
      o = 0, C = _ = f = null, u = i;
      do {
        var S = u.lane, L = u.eventTime;
        if ((r & S) === S) {
          C !== null && (C = C.next = {
            eventTime: L,
            lane: 0,
            tag: u.tag,
            payload: u.payload,
            callback: u.callback,
            next: null
          });
          e: {
            var $ = e, I = u;
            switch (S = t, L = n, I.tag) {
              case 1:
                if ($ = I.payload, typeof $ == "function") {
                  j = $.call(L, j, S);
                  break e;
                }
                j = $;
                break e;
              case 3:
                $.flags = $.flags & -65537 | 128;
              case 0:
                if ($ = I.payload, S = typeof $ == "function" ? $.call(L, j, S) : $, S == null) break e;
                j = R({}, j, S);
                break e;
              case 2:
                Nn = !0;
            }
          }
          u.callback !== null && u.lane !== 0 && (e.flags |= 64, S = l.effects, S === null ? l.effects = [u] : S.push(u));
        } else L = { eventTime: L, lane: S, tag: u.tag, payload: u.payload, callback: u.callback, next: null }, C === null ? (_ = C = L, f = j) : C = C.next = L, o |= S;
        if (u = u.next, u === null) {
          if (u = l.shared.pending, u === null) break;
          S = u, u = S.next, S.next = null, l.lastBaseUpdate = S, l.shared.pending = null;
        }
      } while (!0);
      if (C === null && (f = j), l.baseState = f, l.firstBaseUpdate = _, l.lastBaseUpdate = C, t = l.shared.interleaved, t !== null) {
        l = t;
        do
          o |= l.lane, l = l.next;
        while (l !== t);
      } else i === null && (l.shared.lanes = 0);
      nr |= o, e.lanes = o, e.memoizedState = j;
    }
  }
  function Iu(e, t, n) {
    if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
      var r = e[t], l = r.callback;
      if (l !== null) {
        if (r.callback = null, r = n, typeof l != "function") throw Error(d(191, l));
        l.call(r);
      }
    }
  }
  var wl = {}, qt = Sn(wl), kl = Sn(wl), Sl = Sn(wl);
  function er(e) {
    if (e === wl) throw Error(d(174));
    return e;
  }
  function Io(e, t) {
    switch (ke(Sl, t), ke(kl, e), ke(qt, wl), e = t.nodeType, e) {
      case 9:
      case 11:
        t = (t = t.documentElement) ? t.namespaceURI : fn(null, "");
        break;
      default:
        e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = fn(t, e);
    }
    je(qt), ke(qt, t);
  }
  function Or() {
    je(qt), je(kl), je(Sl);
  }
  function Du(e) {
    er(Sl.current);
    var t = er(qt.current), n = fn(t, e.type);
    t !== n && (ke(kl, e), ke(qt, n));
  }
  function Do(e) {
    kl.current === e && (je(qt), je(kl));
  }
  var ze = Sn(0);
  function xi(e) {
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
  var Fo = [];
  function Ao() {
    for (var e = 0; e < Fo.length; e++) Fo[e]._workInProgressVersionPrimary = null;
    Fo.length = 0;
  }
  var _i = Me.ReactCurrentDispatcher, Uo = Me.ReactCurrentBatchConfig, tr = 0, Le = null, Ue = null, We = null, wi = !1, Cl = !1, jl = 0, yd = 0;
  function tt() {
    throw Error(d(321));
  }
  function Bo(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++) if (!At(e[n], t[n])) return !1;
    return !0;
  }
  function Vo(e, t, n, r, l, i) {
    if (tr = i, Le = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, _i.current = e === null || e.memoizedState === null ? kd : Sd, e = n(r, l), Cl) {
      i = 0;
      do {
        if (Cl = !1, jl = 0, 25 <= i) throw Error(d(301));
        i += 1, We = Ue = null, t.updateQueue = null, _i.current = Cd, e = n(r, l);
      } while (Cl);
    }
    if (_i.current = Ci, t = Ue !== null && Ue.next !== null, tr = 0, We = Ue = Le = null, wi = !1, t) throw Error(d(300));
    return e;
  }
  function Ho() {
    var e = jl !== 0;
    return jl = 0, e;
  }
  function Jt() {
    var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return We === null ? Le.memoizedState = We = e : We = We.next = e, We;
  }
  function Rt() {
    if (Ue === null) {
      var e = Le.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Ue.next;
    var t = We === null ? Le.memoizedState : We.next;
    if (t !== null) We = t, Ue = e;
    else {
      if (e === null) throw Error(d(310));
      Ue = e, e = { memoizedState: Ue.memoizedState, baseState: Ue.baseState, baseQueue: Ue.baseQueue, queue: Ue.queue, next: null }, We === null ? Le.memoizedState = We = e : We = We.next = e;
    }
    return We;
  }
  function Nl(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Wo(e) {
    var t = Rt(), n = t.queue;
    if (n === null) throw Error(d(311));
    n.lastRenderedReducer = e;
    var r = Ue, l = r.baseQueue, i = n.pending;
    if (i !== null) {
      if (l !== null) {
        var o = l.next;
        l.next = i.next, i.next = o;
      }
      r.baseQueue = l = i, n.pending = null;
    }
    if (l !== null) {
      i = l.next, r = r.baseState;
      var u = o = null, f = null, _ = i;
      do {
        var C = _.lane;
        if ((tr & C) === C) f !== null && (f = f.next = { lane: 0, action: _.action, hasEagerState: _.hasEagerState, eagerState: _.eagerState, next: null }), r = _.hasEagerState ? _.eagerState : e(r, _.action);
        else {
          var j = {
            lane: C,
            action: _.action,
            hasEagerState: _.hasEagerState,
            eagerState: _.eagerState,
            next: null
          };
          f === null ? (u = f = j, o = r) : f = f.next = j, Le.lanes |= C, nr |= C;
        }
        _ = _.next;
      } while (_ !== null && _ !== i);
      f === null ? o = r : f.next = u, At(r, t.memoizedState) || (mt = !0), t.memoizedState = r, t.baseState = o, t.baseQueue = f, n.lastRenderedState = r;
    }
    if (e = n.interleaved, e !== null) {
      l = e;
      do
        i = l.lane, Le.lanes |= i, nr |= i, l = l.next;
      while (l !== e);
    } else l === null && (n.lanes = 0);
    return [t.memoizedState, n.dispatch];
  }
  function Qo(e) {
    var t = Rt(), n = t.queue;
    if (n === null) throw Error(d(311));
    n.lastRenderedReducer = e;
    var r = n.dispatch, l = n.pending, i = t.memoizedState;
    if (l !== null) {
      n.pending = null;
      var o = l = l.next;
      do
        i = e(i, o.action), o = o.next;
      while (o !== l);
      At(i, t.memoizedState) || (mt = !0), t.memoizedState = i, t.baseQueue === null && (t.baseState = i), n.lastRenderedState = i;
    }
    return [i, r];
  }
  function Fu() {
  }
  function Au(e, t) {
    var n = Le, r = Rt(), l = t(), i = !At(r.memoizedState, l);
    if (i && (r.memoizedState = l, mt = !0), r = r.queue, Ko(Vu.bind(null, n, r, e), [e]), r.getSnapshot !== t || i || We !== null && We.memoizedState.tag & 1) {
      if (n.flags |= 2048, El(9, Bu.bind(null, n, r, l, t), void 0, null), Qe === null) throw Error(d(349));
      (tr & 30) !== 0 || Uu(n, t, l);
    }
    return l;
  }
  function Uu(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = Le.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, Le.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function Bu(e, t, n, r) {
    t.value = n, t.getSnapshot = r, Hu(t) && Wu(e);
  }
  function Vu(e, t, n) {
    return n(function() {
      Hu(t) && Wu(e);
    });
  }
  function Hu(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !At(e, n);
    } catch {
      return !0;
    }
  }
  function Wu(e) {
    var t = on(e, 1);
    t !== null && Wt(t, e, 1, -1);
  }
  function Qu(e) {
    var t = Jt();
    return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Nl, lastRenderedState: e }, t.queue = e, e = e.dispatch = wd.bind(null, Le, e), [t.memoizedState, e];
  }
  function El(e, t, n, r) {
    return e = { tag: e, create: t, destroy: n, deps: r, next: null }, t = Le.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, Le.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e;
  }
  function Ku() {
    return Rt().memoizedState;
  }
  function ki(e, t, n, r) {
    var l = Jt();
    Le.flags |= e, l.memoizedState = El(1 | t, n, void 0, r === void 0 ? null : r);
  }
  function Si(e, t, n, r) {
    var l = Rt();
    r = r === void 0 ? null : r;
    var i = void 0;
    if (Ue !== null) {
      var o = Ue.memoizedState;
      if (i = o.destroy, r !== null && Bo(r, o.deps)) {
        l.memoizedState = El(t, n, i, r);
        return;
      }
    }
    Le.flags |= e, l.memoizedState = El(1 | t, n, i, r);
  }
  function Gu(e, t) {
    return ki(8390656, 8, e, t);
  }
  function Ko(e, t) {
    return Si(2048, 8, e, t);
  }
  function Xu(e, t) {
    return Si(4, 2, e, t);
  }
  function Yu(e, t) {
    return Si(4, 4, e, t);
  }
  function qu(e, t) {
    if (typeof t == "function") return e = e(), t(e), function() {
      t(null);
    };
    if (t != null) return e = e(), t.current = e, function() {
      t.current = null;
    };
  }
  function Ju(e, t, n) {
    return n = n != null ? n.concat([e]) : null, Si(4, 4, qu.bind(null, t, e), n);
  }
  function Go() {
  }
  function Zu(e, t) {
    var n = Rt();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && Bo(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
  }
  function bu(e, t) {
    var n = Rt();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && Bo(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e);
  }
  function ea(e, t, n) {
    return (tr & 21) === 0 ? (e.baseState && (e.baseState = !1, mt = !0), e.memoizedState = n) : (At(n, t) || (n = Ie(), Le.lanes |= n, nr |= n, e.baseState = !0), t);
  }
  function xd(e, t) {
    var n = ae;
    ae = n !== 0 && 4 > n ? n : 4, e(!0);
    var r = Uo.transition;
    Uo.transition = {};
    try {
      e(!1), t();
    } finally {
      ae = n, Uo.transition = r;
    }
  }
  function ta() {
    return Rt().memoizedState;
  }
  function _d(e, t, n) {
    var r = Ln(e);
    if (n = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null }, na(e)) ra(t, n);
    else if (n = Ou(e, t, n, r), n !== null) {
      var l = st();
      Wt(n, e, r, l), la(n, t, r);
    }
  }
  function wd(e, t, n) {
    var r = Ln(e), l = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
    if (na(e)) ra(t, l);
    else {
      var i = e.alternate;
      if (e.lanes === 0 && (i === null || i.lanes === 0) && (i = t.lastRenderedReducer, i !== null)) try {
        var o = t.lastRenderedState, u = i(o, n);
        if (l.hasEagerState = !0, l.eagerState = u, At(u, o)) {
          var f = t.interleaved;
          f === null ? (l.next = l, $o(t)) : (l.next = f.next, f.next = l), t.interleaved = l;
          return;
        }
      } catch {
      } finally {
      }
      n = Ou(e, t, l, r), n !== null && (l = st(), Wt(n, e, r, l), la(n, t, r));
    }
  }
  function na(e) {
    var t = e.alternate;
    return e === Le || t !== null && t === Le;
  }
  function ra(e, t) {
    Cl = wi = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function la(e, t, n) {
    if ((n & 4194240) !== 0) {
      var r = t.lanes;
      r &= e.pendingLanes, n |= r, t.lanes = n, hn(e, n);
    }
  }
  var Ci = { readContext: Lt, useCallback: tt, useContext: tt, useEffect: tt, useImperativeHandle: tt, useInsertionEffect: tt, useLayoutEffect: tt, useMemo: tt, useReducer: tt, useRef: tt, useState: tt, useDebugValue: tt, useDeferredValue: tt, useTransition: tt, useMutableSource: tt, useSyncExternalStore: tt, useId: tt, unstable_isNewReconciler: !1 }, kd = { readContext: Lt, useCallback: function(e, t) {
    return Jt().memoizedState = [e, t === void 0 ? null : t], e;
  }, useContext: Lt, useEffect: Gu, useImperativeHandle: function(e, t, n) {
    return n = n != null ? n.concat([e]) : null, ki(
      4194308,
      4,
      qu.bind(null, t, e),
      n
    );
  }, useLayoutEffect: function(e, t) {
    return ki(4194308, 4, e, t);
  }, useInsertionEffect: function(e, t) {
    return ki(4, 2, e, t);
  }, useMemo: function(e, t) {
    var n = Jt();
    return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
  }, useReducer: function(e, t, n) {
    var r = Jt();
    return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, r.queue = e, e = e.dispatch = _d.bind(null, Le, e), [r.memoizedState, e];
  }, useRef: function(e) {
    var t = Jt();
    return e = { current: e }, t.memoizedState = e;
  }, useState: Qu, useDebugValue: Go, useDeferredValue: function(e) {
    return Jt().memoizedState = e;
  }, useTransition: function() {
    var e = Qu(!1), t = e[0];
    return e = xd.bind(null, e[1]), Jt().memoizedState = e, [t, e];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(e, t, n) {
    var r = Le, l = Jt();
    if (Ee) {
      if (n === void 0) throw Error(d(407));
      n = n();
    } else {
      if (n = t(), Qe === null) throw Error(d(349));
      (tr & 30) !== 0 || Uu(r, t, n);
    }
    l.memoizedState = n;
    var i = { value: n, getSnapshot: t };
    return l.queue = i, Gu(Vu.bind(
      null,
      r,
      i,
      e
    ), [e]), r.flags |= 2048, El(9, Bu.bind(null, r, i, n, t), void 0, null), n;
  }, useId: function() {
    var e = Jt(), t = Qe.identifierPrefix;
    if (Ee) {
      var n = ln, r = rn;
      n = (r & ~(1 << 32 - w(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = jl++, 0 < n && (t += "H" + n.toString(32)), t += ":";
    } else n = yd++, t = ":" + t + "r" + n.toString(32) + ":";
    return e.memoizedState = t;
  }, unstable_isNewReconciler: !1 }, Sd = {
    readContext: Lt,
    useCallback: Zu,
    useContext: Lt,
    useEffect: Ko,
    useImperativeHandle: Ju,
    useInsertionEffect: Xu,
    useLayoutEffect: Yu,
    useMemo: bu,
    useReducer: Wo,
    useRef: Ku,
    useState: function() {
      return Wo(Nl);
    },
    useDebugValue: Go,
    useDeferredValue: function(e) {
      var t = Rt();
      return ea(t, Ue.memoizedState, e);
    },
    useTransition: function() {
      var e = Wo(Nl)[0], t = Rt().memoizedState;
      return [e, t];
    },
    useMutableSource: Fu,
    useSyncExternalStore: Au,
    useId: ta,
    unstable_isNewReconciler: !1
  }, Cd = { readContext: Lt, useCallback: Zu, useContext: Lt, useEffect: Ko, useImperativeHandle: Ju, useInsertionEffect: Xu, useLayoutEffect: Yu, useMemo: bu, useReducer: Qo, useRef: Ku, useState: function() {
    return Qo(Nl);
  }, useDebugValue: Go, useDeferredValue: function(e) {
    var t = Rt();
    return Ue === null ? t.memoizedState = e : ea(t, Ue.memoizedState, e);
  }, useTransition: function() {
    var e = Qo(Nl)[0], t = Rt().memoizedState;
    return [e, t];
  }, useMutableSource: Fu, useSyncExternalStore: Au, useId: ta, unstable_isNewReconciler: !1 };
  function Bt(e, t) {
    if (e && e.defaultProps) {
      t = R({}, t), e = e.defaultProps;
      for (var n in e) t[n] === void 0 && (t[n] = e[n]);
      return t;
    }
    return t;
  }
  function Xo(e, t, n, r) {
    t = e.memoizedState, n = n(r, t), n = n == null ? t : R({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var ji = { isMounted: function(e) {
    return (e = e._reactInternals) ? en(e) === e : !1;
  }, enqueueSetState: function(e, t, n) {
    e = e._reactInternals;
    var r = st(), l = Ln(e), i = sn(r, l);
    i.payload = t, n != null && (i.callback = n), t = En(e, i, l), t !== null && (Wt(t, e, l, r), vi(t, e, l));
  }, enqueueReplaceState: function(e, t, n) {
    e = e._reactInternals;
    var r = st(), l = Ln(e), i = sn(r, l);
    i.tag = 1, i.payload = t, n != null && (i.callback = n), t = En(e, i, l), t !== null && (Wt(t, e, l, r), vi(t, e, l));
  }, enqueueForceUpdate: function(e, t) {
    e = e._reactInternals;
    var n = st(), r = Ln(e), l = sn(n, r);
    l.tag = 2, t != null && (l.callback = t), t = En(e, l, r), t !== null && (Wt(t, e, r, n), vi(t, e, r));
  } };
  function ia(e, t, n, r, l, i, o) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, i, o) : t.prototype && t.prototype.isPureReactComponent ? !pl(n, r) || !pl(l, i) : !0;
  }
  function oa(e, t, n) {
    var r = !1, l = Cn, i = t.contextType;
    return typeof i == "object" && i !== null ? i = Lt(i) : (l = pt(t) ? qn : et.current, r = t.contextTypes, i = (r = r != null) ? Nr(e, l) : Cn), t = new t(n, i), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = ji, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = l, e.__reactInternalMemoizedMaskedChildContext = i), t;
  }
  function sa(e, t, n, r) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && ji.enqueueReplaceState(t, t.state, null);
  }
  function Yo(e, t, n, r) {
    var l = e.stateNode;
    l.props = n, l.state = e.memoizedState, l.refs = {}, Mo(e);
    var i = t.contextType;
    typeof i == "object" && i !== null ? l.context = Lt(i) : (i = pt(t) ? qn : et.current, l.context = Nr(e, i)), l.state = e.memoizedState, i = t.getDerivedStateFromProps, typeof i == "function" && (Xo(e, t, i, n), l.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof l.getSnapshotBeforeUpdate == "function" || typeof l.UNSAFE_componentWillMount != "function" && typeof l.componentWillMount != "function" || (t = l.state, typeof l.componentWillMount == "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount == "function" && l.UNSAFE_componentWillMount(), t !== l.state && ji.enqueueReplaceState(l, l.state, null), yi(e, n, l, r), l.state = e.memoizedState), typeof l.componentDidMount == "function" && (e.flags |= 4194308);
  }
  function $r(e, t) {
    try {
      var n = "", r = t;
      do
        n += te(r), r = r.return;
      while (r);
      var l = n;
    } catch (i) {
      l = `
Error generating stack: ` + i.message + `
` + i.stack;
    }
    return { value: e, source: t, stack: l, digest: null };
  }
  function qo(e, t, n) {
    return { value: e, source: null, stack: n ?? null, digest: t ?? null };
  }
  function Jo(e, t) {
    try {
      console.error(t.value);
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  var jd = typeof WeakMap == "function" ? WeakMap : Map;
  function ua(e, t, n) {
    n = sn(-1, n), n.tag = 3, n.payload = { element: null };
    var r = t.value;
    return n.callback = function() {
      Ri || (Ri = !0, fs = r), Jo(e, t);
    }, n;
  }
  function aa(e, t, n) {
    n = sn(-1, n), n.tag = 3;
    var r = e.type.getDerivedStateFromError;
    if (typeof r == "function") {
      var l = t.value;
      n.payload = function() {
        return r(l);
      }, n.callback = function() {
        Jo(e, t);
      };
    }
    var i = e.stateNode;
    return i !== null && typeof i.componentDidCatch == "function" && (n.callback = function() {
      Jo(e, t), typeof r != "function" && (Tn === null ? Tn = /* @__PURE__ */ new Set([this]) : Tn.add(this));
      var o = t.stack;
      this.componentDidCatch(t.value, { componentStack: o !== null ? o : "" });
    }), n;
  }
  function ca(e, t, n) {
    var r = e.pingCache;
    if (r === null) {
      r = e.pingCache = new jd();
      var l = /* @__PURE__ */ new Set();
      r.set(t, l);
    } else l = r.get(t), l === void 0 && (l = /* @__PURE__ */ new Set(), r.set(t, l));
    l.has(n) || (l.add(n), e = Ad.bind(null, e, t, n), t.then(e, e));
  }
  function da(e) {
    do {
      var t;
      if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function fa(e, t, n, r, l) {
    return (e.mode & 1) === 0 ? (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = sn(-1, 1), t.tag = 2, En(n, t, 1))), n.lanes |= 1), e) : (e.flags |= 65536, e.lanes = l, e);
  }
  var Nd = Me.ReactCurrentOwner, mt = !1;
  function ot(e, t, n, r) {
    t.child = e === null ? Ru(t, null, n, r) : zr(t, e.child, n, r);
  }
  function pa(e, t, n, r, l) {
    n = n.render;
    var i = t.ref;
    return Rr(t, l), r = Vo(e, t, n, r, i, l), n = Ho(), e !== null && !mt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, un(e, t, l)) : (Ee && n && jo(t), t.flags |= 1, ot(e, t, r, l), t.child);
  }
  function ma(e, t, n, r, l) {
    if (e === null) {
      var i = n.type;
      return typeof i == "function" && !xs(i) && i.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = i, ha(e, t, i, r, l)) : (e = Fi(n.type, null, r, t, t.mode, l), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (i = e.child, (e.lanes & l) === 0) {
      var o = i.memoizedProps;
      if (n = n.compare, n = n !== null ? n : pl, n(o, r) && e.ref === t.ref) return un(e, t, l);
    }
    return t.flags |= 1, e = On(i, r), e.ref = t.ref, e.return = t, t.child = e;
  }
  function ha(e, t, n, r, l) {
    if (e !== null) {
      var i = e.memoizedProps;
      if (pl(i, r) && e.ref === t.ref) if (mt = !1, t.pendingProps = r = i, (e.lanes & l) !== 0) (e.flags & 131072) !== 0 && (mt = !0);
      else return t.lanes = e.lanes, un(e, t, l);
    }
    return Zo(e, t, n, r, l);
  }
  function ga(e, t, n) {
    var r = t.pendingProps, l = r.children, i = e !== null ? e.memoizedState : null;
    if (r.mode === "hidden") if ((t.mode & 1) === 0) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, ke(Ir, Nt), Nt |= n;
    else {
      if ((n & 1073741824) === 0) return e = i !== null ? i.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, ke(Ir, Nt), Nt |= e, null;
      t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, r = i !== null ? i.baseLanes : n, ke(Ir, Nt), Nt |= r;
    }
    else i !== null ? (r = i.baseLanes | n, t.memoizedState = null) : r = n, ke(Ir, Nt), Nt |= r;
    return ot(e, t, l, n), t.child;
  }
  function va(e, t) {
    var n = t.ref;
    (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
  }
  function Zo(e, t, n, r, l) {
    var i = pt(n) ? qn : et.current;
    return i = Nr(t, i), Rr(t, l), n = Vo(e, t, n, r, i, l), r = Ho(), e !== null && !mt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, un(e, t, l)) : (Ee && r && jo(t), t.flags |= 1, ot(e, t, n, l), t.child);
  }
  function ya(e, t, n, r, l) {
    if (pt(n)) {
      var i = !0;
      ai(t);
    } else i = !1;
    if (Rr(t, l), t.stateNode === null) Ei(e, t), oa(t, n, r), Yo(t, n, r, l), r = !0;
    else if (e === null) {
      var o = t.stateNode, u = t.memoizedProps;
      o.props = u;
      var f = o.context, _ = n.contextType;
      typeof _ == "object" && _ !== null ? _ = Lt(_) : (_ = pt(n) ? qn : et.current, _ = Nr(t, _));
      var C = n.getDerivedStateFromProps, j = typeof C == "function" || typeof o.getSnapshotBeforeUpdate == "function";
      j || typeof o.UNSAFE_componentWillReceiveProps != "function" && typeof o.componentWillReceiveProps != "function" || (u !== r || f !== _) && sa(t, o, r, _), Nn = !1;
      var S = t.memoizedState;
      o.state = S, yi(t, r, o, l), f = t.memoizedState, u !== r || S !== f || ft.current || Nn ? (typeof C == "function" && (Xo(t, n, C, r), f = t.memoizedState), (u = Nn || ia(t, n, u, r, S, f, _)) ? (j || typeof o.UNSAFE_componentWillMount != "function" && typeof o.componentWillMount != "function" || (typeof o.componentWillMount == "function" && o.componentWillMount(), typeof o.UNSAFE_componentWillMount == "function" && o.UNSAFE_componentWillMount()), typeof o.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof o.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = f), o.props = r, o.state = f, o.context = _, r = u) : (typeof o.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
    } else {
      o = t.stateNode, $u(e, t), u = t.memoizedProps, _ = t.type === t.elementType ? u : Bt(t.type, u), o.props = _, j = t.pendingProps, S = o.context, f = n.contextType, typeof f == "object" && f !== null ? f = Lt(f) : (f = pt(n) ? qn : et.current, f = Nr(t, f));
      var L = n.getDerivedStateFromProps;
      (C = typeof L == "function" || typeof o.getSnapshotBeforeUpdate == "function") || typeof o.UNSAFE_componentWillReceiveProps != "function" && typeof o.componentWillReceiveProps != "function" || (u !== j || S !== f) && sa(t, o, r, f), Nn = !1, S = t.memoizedState, o.state = S, yi(t, r, o, l);
      var $ = t.memoizedState;
      u !== j || S !== $ || ft.current || Nn ? (typeof L == "function" && (Xo(t, n, L, r), $ = t.memoizedState), (_ = Nn || ia(t, n, _, r, S, $, f) || !1) ? (C || typeof o.UNSAFE_componentWillUpdate != "function" && typeof o.componentWillUpdate != "function" || (typeof o.componentWillUpdate == "function" && o.componentWillUpdate(r, $, f), typeof o.UNSAFE_componentWillUpdate == "function" && o.UNSAFE_componentWillUpdate(r, $, f)), typeof o.componentDidUpdate == "function" && (t.flags |= 4), typeof o.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof o.componentDidUpdate != "function" || u === e.memoizedProps && S === e.memoizedState || (t.flags |= 4), typeof o.getSnapshotBeforeUpdate != "function" || u === e.memoizedProps && S === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = $), o.props = r, o.state = $, o.context = f, r = _) : (typeof o.componentDidUpdate != "function" || u === e.memoizedProps && S === e.memoizedState || (t.flags |= 4), typeof o.getSnapshotBeforeUpdate != "function" || u === e.memoizedProps && S === e.memoizedState || (t.flags |= 1024), r = !1);
    }
    return bo(e, t, n, r, i, l);
  }
  function bo(e, t, n, r, l, i) {
    va(e, t);
    var o = (t.flags & 128) !== 0;
    if (!r && !o) return l && Su(t, n, !1), un(e, t, i);
    r = t.stateNode, Nd.current = t;
    var u = o && typeof n.getDerivedStateFromError != "function" ? null : r.render();
    return t.flags |= 1, e !== null && o ? (t.child = zr(t, e.child, null, i), t.child = zr(t, null, u, i)) : ot(e, t, u, i), t.memoizedState = r.state, l && Su(t, n, !0), t.child;
  }
  function xa(e) {
    var t = e.stateNode;
    t.pendingContext ? wu(e, t.pendingContext, t.pendingContext !== t.context) : t.context && wu(e, t.context, !1), Io(e, t.containerInfo);
  }
  function _a(e, t, n, r, l) {
    return Tr(), To(l), t.flags |= 256, ot(e, t, n, r), t.child;
  }
  var es = { dehydrated: null, treeContext: null, retryLane: 0 };
  function ts(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function wa(e, t, n) {
    var r = t.pendingProps, l = ze.current, i = !1, o = (t.flags & 128) !== 0, u;
    if ((u = o) || (u = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0), u ? (i = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (l |= 1), ke(ze, l & 1), e === null)
      return Po(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? ((t.mode & 1) === 0 ? t.lanes = 1 : e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824, null) : (o = r.children, e = r.fallback, i ? (r = t.mode, i = t.child, o = { mode: "hidden", children: o }, (r & 1) === 0 && i !== null ? (i.childLanes = 0, i.pendingProps = o) : i = Ai(o, r, 0, null), e = or(e, r, n, null), i.return = t, e.return = t, i.sibling = e, t.child = i, t.child.memoizedState = ts(n), t.memoizedState = es, e) : ns(t, o));
    if (l = e.memoizedState, l !== null && (u = l.dehydrated, u !== null)) return Ed(e, t, o, r, u, l, n);
    if (i) {
      i = r.fallback, o = t.mode, l = e.child, u = l.sibling;
      var f = { mode: "hidden", children: r.children };
      return (o & 1) === 0 && t.child !== l ? (r = t.child, r.childLanes = 0, r.pendingProps = f, t.deletions = null) : (r = On(l, f), r.subtreeFlags = l.subtreeFlags & 14680064), u !== null ? i = On(u, i) : (i = or(i, o, n, null), i.flags |= 2), i.return = t, r.return = t, r.sibling = i, t.child = r, r = i, i = t.child, o = e.child.memoizedState, o = o === null ? ts(n) : { baseLanes: o.baseLanes | n, cachePool: null, transitions: o.transitions }, i.memoizedState = o, i.childLanes = e.childLanes & ~n, t.memoizedState = es, r;
    }
    return i = e.child, e = i.sibling, r = On(i, { mode: "visible", children: r.children }), (t.mode & 1) === 0 && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r;
  }
  function ns(e, t) {
    return t = Ai({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
  }
  function Ni(e, t, n, r) {
    return r !== null && To(r), zr(t, e.child, null, n), e = ns(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
  }
  function Ed(e, t, n, r, l, i, o) {
    if (n)
      return t.flags & 256 ? (t.flags &= -257, r = qo(Error(d(422))), Ni(e, t, o, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (i = r.fallback, l = t.mode, r = Ai({ mode: "visible", children: r.children }, l, 0, null), i = or(i, l, o, null), i.flags |= 2, r.return = t, i.return = t, r.sibling = i, t.child = r, (t.mode & 1) !== 0 && zr(t, e.child, null, o), t.child.memoizedState = ts(o), t.memoizedState = es, i);
    if ((t.mode & 1) === 0) return Ni(e, t, o, null);
    if (l.data === "$!") {
      if (r = l.nextSibling && l.nextSibling.dataset, r) var u = r.dgst;
      return r = u, i = Error(d(419)), r = qo(i, r, void 0), Ni(e, t, o, r);
    }
    if (u = (o & e.childLanes) !== 0, mt || u) {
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
        l = (l & (r.suspendedLanes | o)) !== 0 ? 0 : l, l !== 0 && l !== i.retryLane && (i.retryLane = l, on(e, l), Wt(r, e, l, -1));
      }
      return ys(), r = qo(Error(d(421))), Ni(e, t, o, r);
    }
    return l.data === "$?" ? (t.flags |= 128, t.child = e.child, t = Ud.bind(null, e), l._reactRetry = t, null) : (e = i.treeContext, jt = kn(l.nextSibling), Ct = t, Ee = !0, Ut = null, e !== null && (Tt[zt++] = rn, Tt[zt++] = ln, Tt[zt++] = Jn, rn = e.id, ln = e.overflow, Jn = t), t = ns(t, r.children), t.flags |= 4096, t);
  }
  function ka(e, t, n) {
    e.lanes |= t;
    var r = e.alternate;
    r !== null && (r.lanes |= t), Oo(e.return, t, n);
  }
  function rs(e, t, n, r, l) {
    var i = e.memoizedState;
    i === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: r, tail: n, tailMode: l } : (i.isBackwards = t, i.rendering = null, i.renderingStartTime = 0, i.last = r, i.tail = n, i.tailMode = l);
  }
  function Sa(e, t, n) {
    var r = t.pendingProps, l = r.revealOrder, i = r.tail;
    if (ot(e, t, r.children, n), r = ze.current, (r & 2) !== 0) r = r & 1 | 2, t.flags |= 128;
    else {
      if (e !== null && (e.flags & 128) !== 0) e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && ka(e, n, t);
        else if (e.tag === 19) ka(e, n, t);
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
    if (ke(ze, r), (t.mode & 1) === 0) t.memoizedState = null;
    else switch (l) {
      case "forwards":
        for (n = t.child, l = null; n !== null; ) e = n.alternate, e !== null && xi(e) === null && (l = n), n = n.sibling;
        n = l, n === null ? (l = t.child, t.child = null) : (l = n.sibling, n.sibling = null), rs(t, !1, l, n, i);
        break;
      case "backwards":
        for (n = null, l = t.child, t.child = null; l !== null; ) {
          if (e = l.alternate, e !== null && xi(e) === null) {
            t.child = l;
            break;
          }
          e = l.sibling, l.sibling = n, n = l, l = e;
        }
        rs(t, !0, n, null, i);
        break;
      case "together":
        rs(t, !1, null, null, void 0);
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function Ei(e, t) {
    (t.mode & 1) === 0 && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
  }
  function un(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies), nr |= t.lanes, (n & t.childLanes) === 0) return null;
    if (e !== null && t.child !== e.child) throw Error(d(153));
    if (t.child !== null) {
      for (e = t.child, n = On(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = On(e, e.pendingProps), n.return = t;
      n.sibling = null;
    }
    return t.child;
  }
  function Pd(e, t, n) {
    switch (t.tag) {
      case 3:
        xa(t), Tr();
        break;
      case 5:
        Du(t);
        break;
      case 1:
        pt(t.type) && ai(t);
        break;
      case 4:
        Io(t, t.stateNode.containerInfo);
        break;
      case 10:
        var r = t.type._context, l = t.memoizedProps.value;
        ke(hi, r._currentValue), r._currentValue = l;
        break;
      case 13:
        if (r = t.memoizedState, r !== null)
          return r.dehydrated !== null ? (ke(ze, ze.current & 1), t.flags |= 128, null) : (n & t.child.childLanes) !== 0 ? wa(e, t, n) : (ke(ze, ze.current & 1), e = un(e, t, n), e !== null ? e.sibling : null);
        ke(ze, ze.current & 1);
        break;
      case 19:
        if (r = (n & t.childLanes) !== 0, (e.flags & 128) !== 0) {
          if (r) return Sa(e, t, n);
          t.flags |= 128;
        }
        if (l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null, l.lastEffect = null), ke(ze, ze.current), r) break;
        return null;
      case 22:
      case 23:
        return t.lanes = 0, ga(e, t, n);
    }
    return un(e, t, n);
  }
  var Ca, ls, ja, Na;
  Ca = function(e, t) {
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
  }, ls = function() {
  }, ja = function(e, t, n, r) {
    var l = e.memoizedProps;
    if (l !== r) {
      e = t.stateNode, er(qt.current);
      var i = null;
      switch (n) {
        case "input":
          l = ur(e, l), r = ur(e, r), i = [];
          break;
        case "select":
          l = R({}, l, { value: void 0 }), r = R({}, r, { value: void 0 }), i = [];
          break;
        case "textarea":
          l = Hr(e, l), r = Hr(e, r), i = [];
          break;
        default:
          typeof l.onClick != "function" && typeof r.onClick == "function" && (e.onclick = oi);
      }
      ar(n, r);
      var o;
      n = null;
      for (_ in l) if (!r.hasOwnProperty(_) && l.hasOwnProperty(_) && l[_] != null) if (_ === "style") {
        var u = l[_];
        for (o in u) u.hasOwnProperty(o) && (n || (n = {}), n[o] = "");
      } else _ !== "dangerouslySetInnerHTML" && _ !== "children" && _ !== "suppressContentEditableWarning" && _ !== "suppressHydrationWarning" && _ !== "autoFocus" && (x.hasOwnProperty(_) ? i || (i = []) : (i = i || []).push(_, null));
      for (_ in r) {
        var f = r[_];
        if (u = l != null ? l[_] : void 0, r.hasOwnProperty(_) && f !== u && (f != null || u != null)) if (_ === "style") if (u) {
          for (o in u) !u.hasOwnProperty(o) || f && f.hasOwnProperty(o) || (n || (n = {}), n[o] = "");
          for (o in f) f.hasOwnProperty(o) && u[o] !== f[o] && (n || (n = {}), n[o] = f[o]);
        } else n || (i || (i = []), i.push(
          _,
          n
        )), n = f;
        else _ === "dangerouslySetInnerHTML" ? (f = f ? f.__html : void 0, u = u ? u.__html : void 0, f != null && u !== f && (i = i || []).push(_, f)) : _ === "children" ? typeof f != "string" && typeof f != "number" || (i = i || []).push(_, "" + f) : _ !== "suppressContentEditableWarning" && _ !== "suppressHydrationWarning" && (x.hasOwnProperty(_) ? (f != null && _ === "onScroll" && Ce("scroll", e), i || u === f || (i = [])) : (i = i || []).push(_, f));
      }
      n && (i = i || []).push("style", n);
      var _ = i;
      (t.updateQueue = _) && (t.flags |= 4);
    }
  }, Na = function(e, t, n, r) {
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
  function nt(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
    if (t) for (var l = e.child; l !== null; ) n |= l.lanes | l.childLanes, r |= l.subtreeFlags & 14680064, r |= l.flags & 14680064, l.return = e, l = l.sibling;
    else for (l = e.child; l !== null; ) n |= l.lanes | l.childLanes, r |= l.subtreeFlags, r |= l.flags, l.return = e, l = l.sibling;
    return e.subtreeFlags |= r, e.childLanes = n, t;
  }
  function Td(e, t, n) {
    var r = t.pendingProps;
    switch (No(t), t.tag) {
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
        return nt(t), null;
      case 1:
        return pt(t.type) && ui(), nt(t), null;
      case 3:
        return r = t.stateNode, Or(), je(ft), je(et), Ao(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (pi(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Ut !== null && (hs(Ut), Ut = null))), ls(e, t), nt(t), null;
      case 5:
        Do(t);
        var l = er(Sl.current);
        if (n = t.type, e !== null && t.stateNode != null) ja(e, t, n, r, l), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
        else {
          if (!r) {
            if (t.stateNode === null) throw Error(d(166));
            return nt(t), null;
          }
          if (e = er(qt.current), pi(t)) {
            r = t.stateNode, n = t.type;
            var i = t.memoizedProps;
            switch (r[Yt] = t, r[yl] = i, e = (t.mode & 1) !== 0, n) {
              case "dialog":
                Ce("cancel", r), Ce("close", r);
                break;
              case "iframe":
              case "object":
              case "embed":
                Ce("load", r);
                break;
              case "video":
              case "audio":
                for (l = 0; l < hl.length; l++) Ce(hl[l], r);
                break;
              case "source":
                Ce("error", r);
                break;
              case "img":
              case "image":
              case "link":
                Ce(
                  "error",
                  r
                ), Ce("load", r);
                break;
              case "details":
                Ce("toggle", r);
                break;
              case "input":
                Br(r, i), Ce("invalid", r);
                break;
              case "select":
                r._wrapperState = { wasMultiple: !!i.multiple }, Ce("invalid", r);
                break;
              case "textarea":
                ge(r, i), Ce("invalid", r);
            }
            ar(n, i), l = null;
            for (var o in i) if (i.hasOwnProperty(o)) {
              var u = i[o];
              o === "children" ? typeof u == "string" ? r.textContent !== u && (i.suppressHydrationWarning !== !0 && ii(r.textContent, u, e), l = ["children", u]) : typeof u == "number" && r.textContent !== "" + u && (i.suppressHydrationWarning !== !0 && ii(
                r.textContent,
                u,
                e
              ), l = ["children", "" + u]) : x.hasOwnProperty(o) && u != null && o === "onScroll" && Ce("scroll", r);
            }
            switch (n) {
              case "input":
                sr(r), Vr(r, i, !0);
                break;
              case "textarea":
                sr(r), Dt(r);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof i.onClick == "function" && (r.onclick = oi);
            }
            r = l, t.updateQueue = r, r !== null && (t.flags |= 4);
          } else {
            o = l.nodeType === 9 ? l : l.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = Il(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = o.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = o.createElement(n, { is: r.is }) : (e = o.createElement(n), n === "select" && (o = e, r.multiple ? o.multiple = !0 : r.size && (o.size = r.size))) : e = o.createElementNS(e, n), e[Yt] = t, e[yl] = r, Ca(e, t, !1, !1), t.stateNode = e;
            e: {
              switch (o = Qr(n, r), n) {
                case "dialog":
                  Ce("cancel", e), Ce("close", e), l = r;
                  break;
                case "iframe":
                case "object":
                case "embed":
                  Ce("load", e), l = r;
                  break;
                case "video":
                case "audio":
                  for (l = 0; l < hl.length; l++) Ce(hl[l], e);
                  l = r;
                  break;
                case "source":
                  Ce("error", e), l = r;
                  break;
                case "img":
                case "image":
                case "link":
                  Ce(
                    "error",
                    e
                  ), Ce("load", e), l = r;
                  break;
                case "details":
                  Ce("toggle", e), l = r;
                  break;
                case "input":
                  Br(e, r), l = ur(e, r), Ce("invalid", e);
                  break;
                case "option":
                  l = r;
                  break;
                case "select":
                  e._wrapperState = { wasMultiple: !!r.multiple }, l = R({}, r, { value: void 0 }), Ce("invalid", e);
                  break;
                case "textarea":
                  ge(e, r), l = Hr(e, r), Ce("invalid", e);
                  break;
                default:
                  l = r;
              }
              ar(n, l), u = l;
              for (i in u) if (u.hasOwnProperty(i)) {
                var f = u[i];
                i === "style" ? Wr(e, f) : i === "dangerouslySetInnerHTML" ? (f = f ? f.__html : void 0, f != null && Un(e, f)) : i === "children" ? typeof f == "string" ? (n !== "textarea" || f !== "") && pn(e, f) : typeof f == "number" && pn(e, "" + f) : i !== "suppressContentEditableWarning" && i !== "suppressHydrationWarning" && i !== "autoFocus" && (x.hasOwnProperty(i) ? f != null && i === "onScroll" && Ce("scroll", e) : f != null && qe(e, i, f, o));
              }
              switch (n) {
                case "input":
                  sr(e), Vr(e, r, !1);
                  break;
                case "textarea":
                  sr(e), Dt(e);
                  break;
                case "option":
                  r.value != null && e.setAttribute("value", "" + me(r.value));
                  break;
                case "select":
                  e.multiple = !!r.multiple, i = r.value, i != null ? Z(e, !!r.multiple, i, !1) : r.defaultValue != null && Z(
                    e,
                    !!r.multiple,
                    r.defaultValue,
                    !0
                  );
                  break;
                default:
                  typeof l.onClick == "function" && (e.onclick = oi);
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
        return nt(t), null;
      case 6:
        if (e && t.stateNode != null) Na(e, t, e.memoizedProps, r);
        else {
          if (typeof r != "string" && t.stateNode === null) throw Error(d(166));
          if (n = er(Sl.current), er(qt.current), pi(t)) {
            if (r = t.stateNode, n = t.memoizedProps, r[Yt] = t, (i = r.nodeValue !== n) && (e = Ct, e !== null)) switch (e.tag) {
              case 3:
                ii(r.nodeValue, n, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 && ii(r.nodeValue, n, (e.mode & 1) !== 0);
            }
            i && (t.flags |= 4);
          } else r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r), r[Yt] = t, t.stateNode = r;
        }
        return nt(t), null;
      case 13:
        if (je(ze), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (Ee && jt !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0) Tu(), Tr(), t.flags |= 98560, i = !1;
          else if (i = pi(t), r !== null && r.dehydrated !== null) {
            if (e === null) {
              if (!i) throw Error(d(318));
              if (i = t.memoizedState, i = i !== null ? i.dehydrated : null, !i) throw Error(d(317));
              i[Yt] = t;
            } else Tr(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            nt(t), i = !1;
          } else Ut !== null && (hs(Ut), Ut = null), i = !0;
          if (!i) return t.flags & 65536 ? t : null;
        }
        return (t.flags & 128) !== 0 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, (t.mode & 1) !== 0 && (e === null || (ze.current & 1) !== 0 ? Be === 0 && (Be = 3) : ys())), t.updateQueue !== null && (t.flags |= 4), nt(t), null);
      case 4:
        return Or(), ls(e, t), e === null && gl(t.stateNode.containerInfo), nt(t), null;
      case 10:
        return Ro(t.type._context), nt(t), null;
      case 17:
        return pt(t.type) && ui(), nt(t), null;
      case 19:
        if (je(ze), i = t.memoizedState, i === null) return nt(t), null;
        if (r = (t.flags & 128) !== 0, o = i.rendering, o === null) if (r) Pl(i, !1);
        else {
          if (Be !== 0 || e !== null && (e.flags & 128) !== 0) for (e = t.child; e !== null; ) {
            if (o = xi(e), o !== null) {
              for (t.flags |= 128, Pl(i, !1), r = o.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; n !== null; ) i = n, e = r, i.flags &= 14680066, o = i.alternate, o === null ? (i.childLanes = 0, i.lanes = e, i.child = null, i.subtreeFlags = 0, i.memoizedProps = null, i.memoizedState = null, i.updateQueue = null, i.dependencies = null, i.stateNode = null) : (i.childLanes = o.childLanes, i.lanes = o.lanes, i.child = o.child, i.subtreeFlags = 0, i.deletions = null, i.memoizedProps = o.memoizedProps, i.memoizedState = o.memoizedState, i.updateQueue = o.updateQueue, i.type = o.type, e = o.dependencies, i.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
              return ke(ze, ze.current & 1 | 2), t.child;
            }
            e = e.sibling;
          }
          i.tail !== null && Te() > Dr && (t.flags |= 128, r = !0, Pl(i, !1), t.lanes = 4194304);
        }
        else {
          if (!r) if (e = xi(o), e !== null) {
            if (t.flags |= 128, r = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), Pl(i, !0), i.tail === null && i.tailMode === "hidden" && !o.alternate && !Ee) return nt(t), null;
          } else 2 * Te() - i.renderingStartTime > Dr && n !== 1073741824 && (t.flags |= 128, r = !0, Pl(i, !1), t.lanes = 4194304);
          i.isBackwards ? (o.sibling = t.child, t.child = o) : (n = i.last, n !== null ? n.sibling = o : t.child = o, i.last = o);
        }
        return i.tail !== null ? (t = i.tail, i.rendering = t, i.tail = t.sibling, i.renderingStartTime = Te(), t.sibling = null, n = ze.current, ke(ze, r ? n & 1 | 2 : n & 1), t) : (nt(t), null);
      case 22:
      case 23:
        return vs(), r = t.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (t.flags |= 8192), r && (t.mode & 1) !== 0 ? (Nt & 1073741824) !== 0 && (nt(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : nt(t), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(d(156, t.tag));
  }
  function zd(e, t) {
    switch (No(t), t.tag) {
      case 1:
        return pt(t.type) && ui(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return Or(), je(ft), je(et), Ao(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 5:
        return Do(t), null;
      case 13:
        if (je(ze), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null) throw Error(d(340));
          Tr();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return je(ze), null;
      case 4:
        return Or(), null;
      case 10:
        return Ro(t.type._context), null;
      case 22:
      case 23:
        return vs(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var Pi = !1, rt = !1, Ld = typeof WeakSet == "function" ? WeakSet : Set, O = null;
  function Mr(e, t) {
    var n = e.ref;
    if (n !== null) if (typeof n == "function") try {
      n(null);
    } catch (r) {
      $e(e, t, r);
    }
    else n.current = null;
  }
  function is(e, t, n) {
    try {
      n();
    } catch (r) {
      $e(e, t, r);
    }
  }
  var Ea = !1;
  function Rd(e, t) {
    if (vo = Xl, e = iu(), uo(e)) {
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
          var o = 0, u = -1, f = -1, _ = 0, C = 0, j = e, S = null;
          t: for (; ; ) {
            for (var L; j !== n || l !== 0 && j.nodeType !== 3 || (u = o + l), j !== i || r !== 0 && j.nodeType !== 3 || (f = o + r), j.nodeType === 3 && (o += j.nodeValue.length), (L = j.firstChild) !== null; )
              S = j, j = L;
            for (; ; ) {
              if (j === e) break t;
              if (S === n && ++_ === l && (u = o), S === i && ++C === r && (f = o), (L = j.nextSibling) !== null) break;
              j = S, S = j.parentNode;
            }
            j = L;
          }
          n = u === -1 || f === -1 ? null : { start: u, end: f };
        } else n = null;
      }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (yo = { focusedElem: e, selectionRange: n }, Xl = !1, O = t; O !== null; ) if (t = O, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, O = e;
    else for (; O !== null; ) {
      t = O;
      try {
        var $ = t.alternate;
        if ((t.flags & 1024) !== 0) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if ($ !== null) {
              var I = $.memoizedProps, De = $.memoizedState, g = t.stateNode, m = g.getSnapshotBeforeUpdate(t.elementType === t.type ? I : Bt(t.type, I), De);
              g.__reactInternalSnapshotBeforeUpdate = m;
            }
            break;
          case 3:
            var v = t.stateNode.containerInfo;
            v.nodeType === 1 ? v.textContent = "" : v.nodeType === 9 && v.documentElement && v.removeChild(v.documentElement);
            break;
          case 5:
          case 6:
          case 4:
          case 17:
            break;
          default:
            throw Error(d(163));
        }
      } catch (P) {
        $e(t, t.return, P);
      }
      if (e = t.sibling, e !== null) {
        e.return = t.return, O = e;
        break;
      }
      O = t.return;
    }
    return $ = Ea, Ea = !1, $;
  }
  function Tl(e, t, n) {
    var r = t.updateQueue;
    if (r = r !== null ? r.lastEffect : null, r !== null) {
      var l = r = r.next;
      do {
        if ((l.tag & e) === e) {
          var i = l.destroy;
          l.destroy = void 0, i !== void 0 && is(t, n, i);
        }
        l = l.next;
      } while (l !== r);
    }
  }
  function Ti(e, t) {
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
  function os(e) {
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
  function Pa(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, Pa(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[Yt], delete t[yl], delete t[ko], delete t[md], delete t[hd])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  function Ta(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function za(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || Ta(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function ss(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = oi));
    else if (r !== 4 && (e = e.child, e !== null)) for (ss(e, t, n), e = e.sibling; e !== null; ) ss(e, t, n), e = e.sibling;
  }
  function us(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (r !== 4 && (e = e.child, e !== null)) for (us(e, t, n), e = e.sibling; e !== null; ) us(e, t, n), e = e.sibling;
  }
  var Xe = null, Vt = !1;
  function Pn(e, t, n) {
    for (n = n.child; n !== null; ) La(e, t, n), n = n.sibling;
  }
  function La(e, t, n) {
    if (kt && typeof kt.onCommitFiberUnmount == "function") try {
      kt.onCommitFiberUnmount(Gn, n);
    } catch {
    }
    switch (n.tag) {
      case 5:
        rt || Mr(n, t);
      case 6:
        var r = Xe, l = Vt;
        Xe = null, Pn(e, t, n), Xe = r, Vt = l, Xe !== null && (Vt ? (e = Xe, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : Xe.removeChild(n.stateNode));
        break;
      case 18:
        Xe !== null && (Vt ? (e = Xe, n = n.stateNode, e.nodeType === 8 ? wo(e.parentNode, n) : e.nodeType === 1 && wo(e, n), sl(e)) : wo(Xe, n.stateNode));
        break;
      case 4:
        r = Xe, l = Vt, Xe = n.stateNode.containerInfo, Vt = !0, Pn(e, t, n), Xe = r, Vt = l;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!rt && (r = n.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
          l = r = r.next;
          do {
            var i = l, o = i.destroy;
            i = i.tag, o !== void 0 && ((i & 2) !== 0 || (i & 4) !== 0) && is(n, t, o), l = l.next;
          } while (l !== r);
        }
        Pn(e, t, n);
        break;
      case 1:
        if (!rt && (Mr(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function")) try {
          r.props = n.memoizedProps, r.state = n.memoizedState, r.componentWillUnmount();
        } catch (u) {
          $e(n, t, u);
        }
        Pn(e, t, n);
        break;
      case 21:
        Pn(e, t, n);
        break;
      case 22:
        n.mode & 1 ? (rt = (r = rt) || n.memoizedState !== null, Pn(e, t, n), rt = r) : Pn(e, t, n);
        break;
      default:
        Pn(e, t, n);
    }
  }
  function Ra(e) {
    var t = e.updateQueue;
    if (t !== null) {
      e.updateQueue = null;
      var n = e.stateNode;
      n === null && (n = e.stateNode = new Ld()), t.forEach(function(r) {
        var l = Bd.bind(null, e, r);
        n.has(r) || (n.add(r), r.then(l, l));
      });
    }
  }
  function Ht(e, t) {
    var n = t.deletions;
    if (n !== null) for (var r = 0; r < n.length; r++) {
      var l = n[r];
      try {
        var i = e, o = t, u = o;
        e: for (; u !== null; ) {
          switch (u.tag) {
            case 5:
              Xe = u.stateNode, Vt = !1;
              break e;
            case 3:
              Xe = u.stateNode.containerInfo, Vt = !0;
              break e;
            case 4:
              Xe = u.stateNode.containerInfo, Vt = !0;
              break e;
          }
          u = u.return;
        }
        if (Xe === null) throw Error(d(160));
        La(i, o, l), Xe = null, Vt = !1;
        var f = l.alternate;
        f !== null && (f.return = null), l.return = null;
      } catch (_) {
        $e(l, t, _);
      }
    }
    if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) Oa(t, e), t = t.sibling;
  }
  function Oa(e, t) {
    var n = e.alternate, r = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (Ht(t, e), Zt(e), r & 4) {
          try {
            Tl(3, e, e.return), Ti(3, e);
          } catch (I) {
            $e(e, e.return, I);
          }
          try {
            Tl(5, e, e.return);
          } catch (I) {
            $e(e, e.return, I);
          }
        }
        break;
      case 1:
        Ht(t, e), Zt(e), r & 512 && n !== null && Mr(n, n.return);
        break;
      case 5:
        if (Ht(t, e), Zt(e), r & 512 && n !== null && Mr(n, n.return), e.flags & 32) {
          var l = e.stateNode;
          try {
            pn(l, "");
          } catch (I) {
            $e(e, e.return, I);
          }
        }
        if (r & 4 && (l = e.stateNode, l != null)) {
          var i = e.memoizedProps, o = n !== null ? n.memoizedProps : i, u = e.type, f = e.updateQueue;
          if (e.updateQueue = null, f !== null) try {
            u === "input" && i.type === "radio" && i.name != null && Fn(l, i), Qr(u, o);
            var _ = Qr(u, i);
            for (o = 0; o < f.length; o += 2) {
              var C = f[o], j = f[o + 1];
              C === "style" ? Wr(l, j) : C === "dangerouslySetInnerHTML" ? Un(l, j) : C === "children" ? pn(l, j) : qe(l, C, j, _);
            }
            switch (u) {
              case "input":
                Et(l, i);
                break;
              case "textarea":
                Oe(l, i);
                break;
              case "select":
                var S = l._wrapperState.wasMultiple;
                l._wrapperState.wasMultiple = !!i.multiple;
                var L = i.value;
                L != null ? Z(l, !!i.multiple, L, !1) : S !== !!i.multiple && (i.defaultValue != null ? Z(
                  l,
                  !!i.multiple,
                  i.defaultValue,
                  !0
                ) : Z(l, !!i.multiple, i.multiple ? [] : "", !1));
            }
            l[yl] = i;
          } catch (I) {
            $e(e, e.return, I);
          }
        }
        break;
      case 6:
        if (Ht(t, e), Zt(e), r & 4) {
          if (e.stateNode === null) throw Error(d(162));
          l = e.stateNode, i = e.memoizedProps;
          try {
            l.nodeValue = i;
          } catch (I) {
            $e(e, e.return, I);
          }
        }
        break;
      case 3:
        if (Ht(t, e), Zt(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
          sl(t.containerInfo);
        } catch (I) {
          $e(e, e.return, I);
        }
        break;
      case 4:
        Ht(t, e), Zt(e);
        break;
      case 13:
        Ht(t, e), Zt(e), l = e.child, l.flags & 8192 && (i = l.memoizedState !== null, l.stateNode.isHidden = i, !i || l.alternate !== null && l.alternate.memoizedState !== null || (ds = Te())), r & 4 && Ra(e);
        break;
      case 22:
        if (C = n !== null && n.memoizedState !== null, e.mode & 1 ? (rt = (_ = rt) || C, Ht(t, e), rt = _) : Ht(t, e), Zt(e), r & 8192) {
          if (_ = e.memoizedState !== null, (e.stateNode.isHidden = _) && !C && (e.mode & 1) !== 0) for (O = e, C = e.child; C !== null; ) {
            for (j = O = C; O !== null; ) {
              switch (S = O, L = S.child, S.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  Tl(4, S, S.return);
                  break;
                case 1:
                  Mr(S, S.return);
                  var $ = S.stateNode;
                  if (typeof $.componentWillUnmount == "function") {
                    r = S, n = S.return;
                    try {
                      t = r, $.props = t.memoizedProps, $.state = t.memoizedState, $.componentWillUnmount();
                    } catch (I) {
                      $e(r, n, I);
                    }
                  }
                  break;
                case 5:
                  Mr(S, S.return);
                  break;
                case 22:
                  if (S.memoizedState !== null) {
                    Ia(j);
                    continue;
                  }
              }
              L !== null ? (L.return = S, O = L) : Ia(j);
            }
            C = C.sibling;
          }
          e: for (C = null, j = e; ; ) {
            if (j.tag === 5) {
              if (C === null) {
                C = j;
                try {
                  l = j.stateNode, _ ? (i = l.style, typeof i.setProperty == "function" ? i.setProperty("display", "none", "important") : i.display = "none") : (u = j.stateNode, f = j.memoizedProps.style, o = f != null && f.hasOwnProperty("display") ? f.display : null, u.style.display = Bn("display", o));
                } catch (I) {
                  $e(e, e.return, I);
                }
              }
            } else if (j.tag === 6) {
              if (C === null) try {
                j.stateNode.nodeValue = _ ? "" : j.memoizedProps;
              } catch (I) {
                $e(e, e.return, I);
              }
            } else if ((j.tag !== 22 && j.tag !== 23 || j.memoizedState === null || j === e) && j.child !== null) {
              j.child.return = j, j = j.child;
              continue;
            }
            if (j === e) break e;
            for (; j.sibling === null; ) {
              if (j.return === null || j.return === e) break e;
              C === j && (C = null), j = j.return;
            }
            C === j && (C = null), j.sibling.return = j.return, j = j.sibling;
          }
        }
        break;
      case 19:
        Ht(t, e), Zt(e), r & 4 && Ra(e);
        break;
      case 21:
        break;
      default:
        Ht(
          t,
          e
        ), Zt(e);
    }
  }
  function Zt(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        e: {
          for (var n = e.return; n !== null; ) {
            if (Ta(n)) {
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
            var i = za(e);
            us(e, i, l);
            break;
          case 3:
          case 4:
            var o = r.stateNode.containerInfo, u = za(e);
            ss(e, u, o);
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
  function Od(e, t, n) {
    O = e, $a(e);
  }
  function $a(e, t, n) {
    for (var r = (e.mode & 1) !== 0; O !== null; ) {
      var l = O, i = l.child;
      if (l.tag === 22 && r) {
        var o = l.memoizedState !== null || Pi;
        if (!o) {
          var u = l.alternate, f = u !== null && u.memoizedState !== null || rt;
          u = Pi;
          var _ = rt;
          if (Pi = o, (rt = f) && !_) for (O = l; O !== null; ) o = O, f = o.child, o.tag === 22 && o.memoizedState !== null ? Da(l) : f !== null ? (f.return = o, O = f) : Da(l);
          for (; i !== null; ) O = i, $a(i), i = i.sibling;
          O = l, Pi = u, rt = _;
        }
        Ma(e);
      } else (l.subtreeFlags & 8772) !== 0 && i !== null ? (i.return = l, O = i) : Ma(e);
    }
  }
  function Ma(e) {
    for (; O !== null; ) {
      var t = O;
      if ((t.flags & 8772) !== 0) {
        var n = t.alternate;
        try {
          if ((t.flags & 8772) !== 0) switch (t.tag) {
            case 0:
            case 11:
            case 15:
              rt || Ti(5, t);
              break;
            case 1:
              var r = t.stateNode;
              if (t.flags & 4 && !rt) if (n === null) r.componentDidMount();
              else {
                var l = t.elementType === t.type ? n.memoizedProps : Bt(t.type, n.memoizedProps);
                r.componentDidUpdate(l, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate);
              }
              var i = t.updateQueue;
              i !== null && Iu(t, i, r);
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
                Iu(t, o, n);
              }
              break;
            case 5:
              var u = t.stateNode;
              if (n === null && t.flags & 4) {
                n = u;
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
                var _ = t.alternate;
                if (_ !== null) {
                  var C = _.memoizedState;
                  if (C !== null) {
                    var j = C.dehydrated;
                    j !== null && sl(j);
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
          rt || t.flags & 512 && os(t);
        } catch (S) {
          $e(t, t.return, S);
        }
      }
      if (t === e) {
        O = null;
        break;
      }
      if (n = t.sibling, n !== null) {
        n.return = t.return, O = n;
        break;
      }
      O = t.return;
    }
  }
  function Ia(e) {
    for (; O !== null; ) {
      var t = O;
      if (t === e) {
        O = null;
        break;
      }
      var n = t.sibling;
      if (n !== null) {
        n.return = t.return, O = n;
        break;
      }
      O = t.return;
    }
  }
  function Da(e) {
    for (; O !== null; ) {
      var t = O;
      try {
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            var n = t.return;
            try {
              Ti(4, t);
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
              os(t);
            } catch (f) {
              $e(t, i, f);
            }
            break;
          case 5:
            var o = t.return;
            try {
              os(t);
            } catch (f) {
              $e(t, o, f);
            }
        }
      } catch (f) {
        $e(t, t.return, f);
      }
      if (t === e) {
        O = null;
        break;
      }
      var u = t.sibling;
      if (u !== null) {
        u.return = t.return, O = u;
        break;
      }
      O = t.return;
    }
  }
  var $d = Math.ceil, zi = Me.ReactCurrentDispatcher, as = Me.ReactCurrentOwner, Ot = Me.ReactCurrentBatchConfig, ce = 0, Qe = null, Ae = null, Ye = 0, Nt = 0, Ir = Sn(0), Be = 0, zl = null, nr = 0, Li = 0, cs = 0, Ll = null, ht = null, ds = 0, Dr = 1 / 0, an = null, Ri = !1, fs = null, Tn = null, Oi = !1, zn = null, $i = 0, Rl = 0, ps = null, Mi = -1, Ii = 0;
  function st() {
    return (ce & 6) !== 0 ? Te() : Mi !== -1 ? Mi : Mi = Te();
  }
  function Ln(e) {
    return (e.mode & 1) === 0 ? 1 : (ce & 2) !== 0 && Ye !== 0 ? Ye & -Ye : vd.transition !== null ? (Ii === 0 && (Ii = Ie()), Ii) : (e = ae, e !== 0 || (e = window.event, e = e === void 0 ? 16 : As(e.type)), e);
  }
  function Wt(e, t, n, r) {
    if (50 < Rl) throw Rl = 0, ps = null, Error(d(185));
    Xt(e, n, r), ((ce & 2) === 0 || e !== Qe) && (e === Qe && ((ce & 2) === 0 && (Li |= n), Be === 4 && Rn(e, Ye)), gt(e, r), n === 1 && ce === 0 && (t.mode & 1) === 0 && (Dr = Te() + 500, ci && jn()));
  }
  function gt(e, t) {
    var n = e.callbackNode;
    he(e, t);
    var r = Q(e, e === Qe ? Ye : 0);
    if (r === 0) n !== null && qr(n), e.callbackNode = null, e.callbackPriority = 0;
    else if (t = r & -r, e.callbackPriority !== t) {
      if (n != null && qr(n), t === 1) e.tag === 0 ? gd(Aa.bind(null, e)) : Cu(Aa.bind(null, e)), fd(function() {
        (ce & 6) === 0 && jn();
      }), n = null;
      else {
        switch (Xn(r)) {
          case 1:
            n = mr;
            break;
          case 4:
            n = Wl;
            break;
          case 16:
            n = Kn;
            break;
          case 536870912:
            n = Zr;
            break;
          default:
            n = Kn;
        }
        n = Ga(n, Fa.bind(null, e));
      }
      e.callbackPriority = t, e.callbackNode = n;
    }
  }
  function Fa(e, t) {
    if (Mi = -1, Ii = 0, (ce & 6) !== 0) throw Error(d(327));
    var n = e.callbackNode;
    if (Fr() && e.callbackNode !== n) return null;
    var r = Q(e, e === Qe ? Ye : 0);
    if (r === 0) return null;
    if ((r & 30) !== 0 || (r & e.expiredLanes) !== 0 || t) t = Di(e, r);
    else {
      t = r;
      var l = ce;
      ce |= 2;
      var i = Ba();
      (Qe !== e || Ye !== t) && (an = null, Dr = Te() + 500, lr(e, t));
      do
        try {
          Dd();
          break;
        } catch (u) {
          Ua(e, u);
        }
      while (!0);
      Lo(), zi.current = i, ce = l, Ae !== null ? t = 0 : (Qe = null, Ye = 0, t = Be);
    }
    if (t !== 0) {
      if (t === 2 && (l = Se(e), l !== 0 && (r = l, t = ms(e, l))), t === 1) throw n = zl, lr(e, 0), Rn(e, r), gt(e, Te()), n;
      if (t === 6) Rn(e, r);
      else {
        if (l = e.current.alternate, (r & 30) === 0 && !Md(l) && (t = Di(e, r), t === 2 && (i = Se(e), i !== 0 && (r = i, t = ms(e, i))), t === 1)) throw n = zl, lr(e, 0), Rn(e, r), gt(e, Te()), n;
        switch (e.finishedWork = l, e.finishedLanes = r, t) {
          case 0:
          case 1:
            throw Error(d(345));
          case 2:
            ir(e, ht, an);
            break;
          case 3:
            if (Rn(e, r), (r & 130023424) === r && (t = ds + 500 - Te(), 10 < t)) {
              if (Q(e, 0) !== 0) break;
              if (l = e.suspendedLanes, (l & r) !== r) {
                st(), e.pingedLanes |= e.suspendedLanes & l;
                break;
              }
              e.timeoutHandle = _o(ir.bind(null, e, ht, an), t);
              break;
            }
            ir(e, ht, an);
            break;
          case 4:
            if (Rn(e, r), (r & 4194240) === r) break;
            for (t = e.eventTimes, l = -1; 0 < r; ) {
              var o = 31 - w(r);
              i = 1 << o, o = t[o], o > l && (l = o), r &= ~i;
            }
            if (r = l, r = Te() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * $d(r / 1960)) - r, 10 < r) {
              e.timeoutHandle = _o(ir.bind(null, e, ht, an), r);
              break;
            }
            ir(e, ht, an);
            break;
          case 5:
            ir(e, ht, an);
            break;
          default:
            throw Error(d(329));
        }
      }
    }
    return gt(e, Te()), e.callbackNode === n ? Fa.bind(null, e) : null;
  }
  function ms(e, t) {
    var n = Ll;
    return e.current.memoizedState.isDehydrated && (lr(e, t).flags |= 256), e = Di(e, t), e !== 2 && (t = ht, ht = n, t !== null && hs(t)), e;
  }
  function hs(e) {
    ht === null ? ht = e : ht.push.apply(ht, e);
  }
  function Md(e) {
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
    for (t &= ~cs, t &= ~Li, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
      var n = 31 - w(t), r = 1 << n;
      e[n] = -1, t &= ~r;
    }
  }
  function Aa(e) {
    if ((ce & 6) !== 0) throw Error(d(327));
    Fr();
    var t = Q(e, 0);
    if ((t & 1) === 0) return gt(e, Te()), null;
    var n = Di(e, t);
    if (e.tag !== 0 && n === 2) {
      var r = Se(e);
      r !== 0 && (t = r, n = ms(e, r));
    }
    if (n === 1) throw n = zl, lr(e, 0), Rn(e, t), gt(e, Te()), n;
    if (n === 6) throw Error(d(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = t, ir(e, ht, an), gt(e, Te()), null;
  }
  function gs(e, t) {
    var n = ce;
    ce |= 1;
    try {
      return e(t);
    } finally {
      ce = n, ce === 0 && (Dr = Te() + 500, ci && jn());
    }
  }
  function rr(e) {
    zn !== null && zn.tag === 0 && (ce & 6) === 0 && Fr();
    var t = ce;
    ce |= 1;
    var n = Ot.transition, r = ae;
    try {
      if (Ot.transition = null, ae = 1, e) return e();
    } finally {
      ae = r, Ot.transition = n, ce = t, (ce & 6) === 0 && jn();
    }
  }
  function vs() {
    Nt = Ir.current, je(Ir);
  }
  function lr(e, t) {
    e.finishedWork = null, e.finishedLanes = 0;
    var n = e.timeoutHandle;
    if (n !== -1 && (e.timeoutHandle = -1, dd(n)), Ae !== null) for (n = Ae.return; n !== null; ) {
      var r = n;
      switch (No(r), r.tag) {
        case 1:
          r = r.type.childContextTypes, r != null && ui();
          break;
        case 3:
          Or(), je(ft), je(et), Ao();
          break;
        case 5:
          Do(r);
          break;
        case 4:
          Or();
          break;
        case 13:
          je(ze);
          break;
        case 19:
          je(ze);
          break;
        case 10:
          Ro(r.type._context);
          break;
        case 22:
        case 23:
          vs();
      }
      n = n.return;
    }
    if (Qe = e, Ae = e = On(e.current, null), Ye = Nt = t, Be = 0, zl = null, cs = Li = nr = 0, ht = Ll = null, bn !== null) {
      for (t = 0; t < bn.length; t++) if (n = bn[t], r = n.interleaved, r !== null) {
        n.interleaved = null;
        var l = r.next, i = n.pending;
        if (i !== null) {
          var o = i.next;
          i.next = l, r.next = o;
        }
        n.pending = r;
      }
      bn = null;
    }
    return e;
  }
  function Ua(e, t) {
    do {
      var n = Ae;
      try {
        if (Lo(), _i.current = Ci, wi) {
          for (var r = Le.memoizedState; r !== null; ) {
            var l = r.queue;
            l !== null && (l.pending = null), r = r.next;
          }
          wi = !1;
        }
        if (tr = 0, We = Ue = Le = null, Cl = !1, jl = 0, as.current = null, n === null || n.return === null) {
          Be = 1, zl = t, Ae = null;
          break;
        }
        e: {
          var i = e, o = n.return, u = n, f = t;
          if (t = Ye, u.flags |= 32768, f !== null && typeof f == "object" && typeof f.then == "function") {
            var _ = f, C = u, j = C.tag;
            if ((C.mode & 1) === 0 && (j === 0 || j === 11 || j === 15)) {
              var S = C.alternate;
              S ? (C.updateQueue = S.updateQueue, C.memoizedState = S.memoizedState, C.lanes = S.lanes) : (C.updateQueue = null, C.memoizedState = null);
            }
            var L = da(o);
            if (L !== null) {
              L.flags &= -257, fa(L, o, u, i, t), L.mode & 1 && ca(i, _, t), t = L, f = _;
              var $ = t.updateQueue;
              if ($ === null) {
                var I = /* @__PURE__ */ new Set();
                I.add(f), t.updateQueue = I;
              } else $.add(f);
              break e;
            } else {
              if ((t & 1) === 0) {
                ca(i, _, t), ys();
                break e;
              }
              f = Error(d(426));
            }
          } else if (Ee && u.mode & 1) {
            var De = da(o);
            if (De !== null) {
              (De.flags & 65536) === 0 && (De.flags |= 256), fa(De, o, u, i, t), To($r(f, u));
              break e;
            }
          }
          i = f = $r(f, u), Be !== 4 && (Be = 2), Ll === null ? Ll = [i] : Ll.push(i), i = o;
          do {
            switch (i.tag) {
              case 3:
                i.flags |= 65536, t &= -t, i.lanes |= t;
                var g = ua(i, f, t);
                Mu(i, g);
                break e;
              case 1:
                u = f;
                var m = i.type, v = i.stateNode;
                if ((i.flags & 128) === 0 && (typeof m.getDerivedStateFromError == "function" || v !== null && typeof v.componentDidCatch == "function" && (Tn === null || !Tn.has(v)))) {
                  i.flags |= 65536, t &= -t, i.lanes |= t;
                  var P = aa(i, u, t);
                  Mu(i, P);
                  break e;
                }
            }
            i = i.return;
          } while (i !== null);
        }
        Ha(n);
      } catch (F) {
        t = F, Ae === n && n !== null && (Ae = n = n.return);
        continue;
      }
      break;
    } while (!0);
  }
  function Ba() {
    var e = zi.current;
    return zi.current = Ci, e === null ? Ci : e;
  }
  function ys() {
    (Be === 0 || Be === 3 || Be === 2) && (Be = 4), Qe === null || (nr & 268435455) === 0 && (Li & 268435455) === 0 || Rn(Qe, Ye);
  }
  function Di(e, t) {
    var n = ce;
    ce |= 2;
    var r = Ba();
    (Qe !== e || Ye !== t) && (an = null, lr(e, t));
    do
      try {
        Id();
        break;
      } catch (l) {
        Ua(e, l);
      }
    while (!0);
    if (Lo(), ce = n, zi.current = r, Ae !== null) throw Error(d(261));
    return Qe = null, Ye = 0, Be;
  }
  function Id() {
    for (; Ae !== null; ) Va(Ae);
  }
  function Dd() {
    for (; Ae !== null && !Yi(); ) Va(Ae);
  }
  function Va(e) {
    var t = Ka(e.alternate, e, Nt);
    e.memoizedProps = e.pendingProps, t === null ? Ha(e) : Ae = t, as.current = null;
  }
  function Ha(e) {
    var t = e;
    do {
      var n = t.alternate;
      if (e = t.return, (t.flags & 32768) === 0) {
        if (n = Td(n, t, Nt), n !== null) {
          Ae = n;
          return;
        }
      } else {
        if (n = zd(n, t), n !== null) {
          n.flags &= 32767, Ae = n;
          return;
        }
        if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
        else {
          Be = 6, Ae = null;
          return;
        }
      }
      if (t = t.sibling, t !== null) {
        Ae = t;
        return;
      }
      Ae = t = e;
    } while (t !== null);
    Be === 0 && (Be = 5);
  }
  function ir(e, t, n) {
    var r = ae, l = Ot.transition;
    try {
      Ot.transition = null, ae = 1, Fd(e, t, n, r);
    } finally {
      Ot.transition = l, ae = r;
    }
    return null;
  }
  function Fd(e, t, n, r) {
    do
      Fr();
    while (zn !== null);
    if ((ce & 6) !== 0) throw Error(d(327));
    n = e.finishedWork;
    var l = e.finishedLanes;
    if (n === null) return null;
    if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(d(177));
    e.callbackNode = null, e.callbackPriority = 0;
    var i = n.lanes | n.childLanes;
    if (br(e, i), e === Qe && (Ae = Qe = null, Ye = 0), (n.subtreeFlags & 2064) === 0 && (n.flags & 2064) === 0 || Oi || (Oi = !0, Ga(Kn, function() {
      return Fr(), null;
    })), i = (n.flags & 15990) !== 0, (n.subtreeFlags & 15990) !== 0 || i) {
      i = Ot.transition, Ot.transition = null;
      var o = ae;
      ae = 1;
      var u = ce;
      ce |= 4, as.current = null, Rd(e, n), Oa(n, e), ld(yo), Xl = !!vo, yo = vo = null, e.current = n, Od(n), qi(), ce = u, ae = o, Ot.transition = i;
    } else e.current = n;
    if (Oi && (Oi = !1, zn = e, $i = l), i = e.pendingLanes, i === 0 && (Tn = null), p(n.stateNode), gt(e, Te()), t !== null) for (r = e.onRecoverableError, n = 0; n < t.length; n++) l = t[n], r(l.value, { componentStack: l.stack, digest: l.digest });
    if (Ri) throw Ri = !1, e = fs, fs = null, e;
    return ($i & 1) !== 0 && e.tag !== 0 && Fr(), i = e.pendingLanes, (i & 1) !== 0 ? e === ps ? Rl++ : (Rl = 0, ps = e) : Rl = 0, jn(), null;
  }
  function Fr() {
    if (zn !== null) {
      var e = Xn($i), t = Ot.transition, n = ae;
      try {
        if (Ot.transition = null, ae = 16 > e ? 16 : e, zn === null) var r = !1;
        else {
          if (e = zn, zn = null, $i = 0, (ce & 6) !== 0) throw Error(d(331));
          var l = ce;
          for (ce |= 4, O = e.current; O !== null; ) {
            var i = O, o = i.child;
            if ((O.flags & 16) !== 0) {
              var u = i.deletions;
              if (u !== null) {
                for (var f = 0; f < u.length; f++) {
                  var _ = u[f];
                  for (O = _; O !== null; ) {
                    var C = O;
                    switch (C.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Tl(8, C, i);
                    }
                    var j = C.child;
                    if (j !== null) j.return = C, O = j;
                    else for (; O !== null; ) {
                      C = O;
                      var S = C.sibling, L = C.return;
                      if (Pa(C), C === _) {
                        O = null;
                        break;
                      }
                      if (S !== null) {
                        S.return = L, O = S;
                        break;
                      }
                      O = L;
                    }
                  }
                }
                var $ = i.alternate;
                if ($ !== null) {
                  var I = $.child;
                  if (I !== null) {
                    $.child = null;
                    do {
                      var De = I.sibling;
                      I.sibling = null, I = De;
                    } while (I !== null);
                  }
                }
                O = i;
              }
            }
            if ((i.subtreeFlags & 2064) !== 0 && o !== null) o.return = i, O = o;
            else e: for (; O !== null; ) {
              if (i = O, (i.flags & 2048) !== 0) switch (i.tag) {
                case 0:
                case 11:
                case 15:
                  Tl(9, i, i.return);
              }
              var g = i.sibling;
              if (g !== null) {
                g.return = i.return, O = g;
                break e;
              }
              O = i.return;
            }
          }
          var m = e.current;
          for (O = m; O !== null; ) {
            o = O;
            var v = o.child;
            if ((o.subtreeFlags & 2064) !== 0 && v !== null) v.return = o, O = v;
            else e: for (o = m; O !== null; ) {
              if (u = O, (u.flags & 2048) !== 0) try {
                switch (u.tag) {
                  case 0:
                  case 11:
                  case 15:
                    Ti(9, u);
                }
              } catch (F) {
                $e(u, u.return, F);
              }
              if (u === o) {
                O = null;
                break e;
              }
              var P = u.sibling;
              if (P !== null) {
                P.return = u.return, O = P;
                break e;
              }
              O = u.return;
            }
          }
          if (ce = l, jn(), kt && typeof kt.onPostCommitFiberRoot == "function") try {
            kt.onPostCommitFiberRoot(Gn, e);
          } catch {
          }
          r = !0;
        }
        return r;
      } finally {
        ae = n, Ot.transition = t;
      }
    }
    return !1;
  }
  function Wa(e, t, n) {
    t = $r(n, t), t = ua(e, t, 1), e = En(e, t, 1), t = st(), e !== null && (Xt(e, 1, t), gt(e, t));
  }
  function $e(e, t, n) {
    if (e.tag === 3) Wa(e, e, n);
    else for (; t !== null; ) {
      if (t.tag === 3) {
        Wa(t, e, n);
        break;
      } else if (t.tag === 1) {
        var r = t.stateNode;
        if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (Tn === null || !Tn.has(r))) {
          e = $r(n, e), e = aa(t, e, 1), t = En(t, e, 1), e = st(), t !== null && (Xt(t, 1, e), gt(t, e));
          break;
        }
      }
      t = t.return;
    }
  }
  function Ad(e, t, n) {
    var r = e.pingCache;
    r !== null && r.delete(t), t = st(), e.pingedLanes |= e.suspendedLanes & n, Qe === e && (Ye & n) === n && (Be === 4 || Be === 3 && (Ye & 130023424) === Ye && 500 > Te() - ds ? lr(e, 0) : cs |= n), gt(e, t);
  }
  function Qa(e, t) {
    t === 0 && ((e.mode & 1) === 0 ? t = 1 : (t = _e, _e <<= 1, (_e & 130023424) === 0 && (_e = 4194304)));
    var n = st();
    e = on(e, t), e !== null && (Xt(e, t, n), gt(e, n));
  }
  function Ud(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), Qa(e, n);
  }
  function Bd(e, t) {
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
    r !== null && r.delete(t), Qa(e, n);
  }
  var Ka;
  Ka = function(e, t, n) {
    if (e !== null) if (e.memoizedProps !== t.pendingProps || ft.current) mt = !0;
    else {
      if ((e.lanes & n) === 0 && (t.flags & 128) === 0) return mt = !1, Pd(e, t, n);
      mt = (e.flags & 131072) !== 0;
    }
    else mt = !1, Ee && (t.flags & 1048576) !== 0 && ju(t, fi, t.index);
    switch (t.lanes = 0, t.tag) {
      case 2:
        var r = t.type;
        Ei(e, t), e = t.pendingProps;
        var l = Nr(t, et.current);
        Rr(t, n), l = Vo(null, t, r, e, l, n);
        var i = Ho();
        return t.flags |= 1, typeof l == "object" && l !== null && typeof l.render == "function" && l.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, pt(r) ? (i = !0, ai(t)) : i = !1, t.memoizedState = l.state !== null && l.state !== void 0 ? l.state : null, Mo(t), l.updater = ji, t.stateNode = l, l._reactInternals = t, Yo(t, r, e, n), t = bo(null, t, r, !0, i, n)) : (t.tag = 0, Ee && i && jo(t), ot(null, t, l, n), t = t.child), t;
      case 16:
        r = t.elementType;
        e: {
          switch (Ei(e, t), e = t.pendingProps, l = r._init, r = l(r._payload), t.type = r, l = t.tag = Hd(r), e = Bt(r, e), l) {
            case 0:
              t = Zo(null, t, r, e, n);
              break e;
            case 1:
              t = ya(null, t, r, e, n);
              break e;
            case 11:
              t = pa(null, t, r, e, n);
              break e;
            case 14:
              t = ma(null, t, r, Bt(r.type, e), n);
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
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Bt(r, l), Zo(e, t, r, l, n);
      case 1:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Bt(r, l), ya(e, t, r, l, n);
      case 3:
        e: {
          if (xa(t), e === null) throw Error(d(387));
          r = t.pendingProps, i = t.memoizedState, l = i.element, $u(e, t), yi(t, r, null, n);
          var o = t.memoizedState;
          if (r = o.element, i.isDehydrated) if (i = { element: r, isDehydrated: !1, cache: o.cache, pendingSuspenseBoundaries: o.pendingSuspenseBoundaries, transitions: o.transitions }, t.updateQueue.baseState = i, t.memoizedState = i, t.flags & 256) {
            l = $r(Error(d(423)), t), t = _a(e, t, r, n, l);
            break e;
          } else if (r !== l) {
            l = $r(Error(d(424)), t), t = _a(e, t, r, n, l);
            break e;
          } else for (jt = kn(t.stateNode.containerInfo.firstChild), Ct = t, Ee = !0, Ut = null, n = Ru(t, null, r, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
          else {
            if (Tr(), r === l) {
              t = un(e, t, n);
              break e;
            }
            ot(e, t, r, n);
          }
          t = t.child;
        }
        return t;
      case 5:
        return Du(t), e === null && Po(t), r = t.type, l = t.pendingProps, i = e !== null ? e.memoizedProps : null, o = l.children, xo(r, l) ? o = null : i !== null && xo(r, i) && (t.flags |= 32), va(e, t), ot(e, t, o, n), t.child;
      case 6:
        return e === null && Po(t), null;
      case 13:
        return wa(e, t, n);
      case 4:
        return Io(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = zr(t, null, r, n) : ot(e, t, r, n), t.child;
      case 11:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Bt(r, l), pa(e, t, r, l, n);
      case 7:
        return ot(e, t, t.pendingProps, n), t.child;
      case 8:
        return ot(e, t, t.pendingProps.children, n), t.child;
      case 12:
        return ot(e, t, t.pendingProps.children, n), t.child;
      case 10:
        e: {
          if (r = t.type._context, l = t.pendingProps, i = t.memoizedProps, o = l.value, ke(hi, r._currentValue), r._currentValue = o, i !== null) if (At(i.value, o)) {
            if (i.children === l.children && !ft.current) {
              t = un(e, t, n);
              break e;
            }
          } else for (i = t.child, i !== null && (i.return = t); i !== null; ) {
            var u = i.dependencies;
            if (u !== null) {
              o = i.child;
              for (var f = u.firstContext; f !== null; ) {
                if (f.context === r) {
                  if (i.tag === 1) {
                    f = sn(-1, n & -n), f.tag = 2;
                    var _ = i.updateQueue;
                    if (_ !== null) {
                      _ = _.shared;
                      var C = _.pending;
                      C === null ? f.next = f : (f.next = C.next, C.next = f), _.pending = f;
                    }
                  }
                  i.lanes |= n, f = i.alternate, f !== null && (f.lanes |= n), Oo(
                    i.return,
                    n,
                    t
                  ), u.lanes |= n;
                  break;
                }
                f = f.next;
              }
            } else if (i.tag === 10) o = i.type === t.type ? null : i.child;
            else if (i.tag === 18) {
              if (o = i.return, o === null) throw Error(d(341));
              o.lanes |= n, u = o.alternate, u !== null && (u.lanes |= n), Oo(o, n, t), o = i.sibling;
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
          ot(e, t, l.children, n), t = t.child;
        }
        return t;
      case 9:
        return l = t.type, r = t.pendingProps.children, Rr(t, n), l = Lt(l), r = r(l), t.flags |= 1, ot(e, t, r, n), t.child;
      case 14:
        return r = t.type, l = Bt(r, t.pendingProps), l = Bt(r.type, l), ma(e, t, r, l, n);
      case 15:
        return ha(e, t, t.type, t.pendingProps, n);
      case 17:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Bt(r, l), Ei(e, t), t.tag = 1, pt(r) ? (e = !0, ai(t)) : e = !1, Rr(t, n), oa(t, r, l), Yo(t, r, l, n), bo(null, t, r, !0, e, n);
      case 19:
        return Sa(e, t, n);
      case 22:
        return ga(e, t, n);
    }
    throw Error(d(156, t.tag));
  };
  function Ga(e, t) {
    return Pt(e, t);
  }
  function Vd(e, t, n, r) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function $t(e, t, n, r) {
    return new Vd(e, t, n, r);
  }
  function xs(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function Hd(e) {
    if (typeof e == "function") return xs(e) ? 1 : 0;
    if (e != null) {
      if (e = e.$$typeof, e === xt) return 11;
      if (e === _t) return 14;
    }
    return 2;
  }
  function On(e, t) {
    var n = e.alternate;
    return n === null ? (n = $t(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
  }
  function Fi(e, t, n, r, l, i) {
    var o = 2;
    if (r = e, typeof e == "function") xs(e) && (o = 1);
    else if (typeof e == "string") o = 5;
    else e: switch (e) {
      case Fe:
        return or(n.children, l, i, t);
      case xe:
        o = 8, l |= 8;
        break;
      case It:
        return e = $t(12, n, t, l | 2), e.elementType = It, e.lanes = i, e;
      case J:
        return e = $t(13, n, t, l), e.elementType = J, e.lanes = i, e;
      case Ve:
        return e = $t(19, n, t, l), e.elementType = Ve, e.lanes = i, e;
      case fe:
        return Ai(n, l, i, t);
      default:
        if (typeof e == "object" && e !== null) switch (e.$$typeof) {
          case at:
            o = 10;
            break e;
          case yt:
            o = 9;
            break e;
          case xt:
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
    return t = $t(o, n, t, l), t.elementType = e, t.type = r, t.lanes = i, t;
  }
  function or(e, t, n, r) {
    return e = $t(7, e, r, t), e.lanes = n, e;
  }
  function Ai(e, t, n, r) {
    return e = $t(22, e, r, t), e.elementType = fe, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
  }
  function _s(e, t, n) {
    return e = $t(6, e, null, t), e.lanes = n, e;
  }
  function ws(e, t, n) {
    return t = $t(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
  }
  function Wd(e, t, n, r, l) {
    this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Gt(0), this.expirationTimes = Gt(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Gt(0), this.identifierPrefix = r, this.onRecoverableError = l, this.mutableSourceEagerHydrationData = null;
  }
  function ks(e, t, n, r, l, i, o, u, f) {
    return e = new Wd(e, t, n, u, f), t === 1 ? (t = 1, i === !0 && (t |= 8)) : t = 0, i = $t(3, null, null, t), e.current = i, i.stateNode = e, i.memoizedState = { element: r, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, Mo(i), e;
  }
  function Qd(e, t, n) {
    var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: Re, key: r == null ? null : "" + r, children: e, containerInfo: t, implementation: n };
  }
  function Xa(e) {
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
            if (pt(t.type)) {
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
      if (pt(n)) return ku(e, n, t);
    }
    return t;
  }
  function Ya(e, t, n, r, l, i, o, u, f) {
    return e = ks(n, r, !0, e, l, i, o, u, f), e.context = Xa(null), n = e.current, r = st(), l = Ln(n), i = sn(r, l), i.callback = t ?? null, En(n, i, l), e.current.lanes = l, Xt(e, l, r), gt(e, r), e;
  }
  function Ui(e, t, n, r) {
    var l = t.current, i = st(), o = Ln(l);
    return n = Xa(n), t.context === null ? t.context = n : t.pendingContext = n, t = sn(i, o), t.payload = { element: e }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = En(l, t, o), e !== null && (Wt(e, l, o, i), vi(e, l, o)), o;
  }
  function Bi(e) {
    if (e = e.current, !e.child) return null;
    switch (e.child.tag) {
      case 5:
        return e.child.stateNode;
      default:
        return e.child.stateNode;
    }
  }
  function qa(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function Ss(e, t) {
    qa(e, t), (e = e.alternate) && qa(e, t);
  }
  function Kd() {
    return null;
  }
  var Ja = typeof reportError == "function" ? reportError : function(e) {
    console.error(e);
  };
  function Cs(e) {
    this._internalRoot = e;
  }
  Vi.prototype.render = Cs.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(d(409));
    Ui(e, t, null, null);
  }, Vi.prototype.unmount = Cs.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      rr(function() {
        Ui(null, e, null, null);
      }), t[tn] = null;
    }
  };
  function Vi(e) {
    this._internalRoot = e;
  }
  Vi.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = tl();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < xn.length && t !== 0 && t < xn[n].priority; n++) ;
      xn.splice(n, 0, e), n === 0 && Ds(e);
    }
  };
  function js(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function Hi(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
  }
  function Za() {
  }
  function Gd(e, t, n, r, l) {
    if (l) {
      if (typeof r == "function") {
        var i = r;
        r = function() {
          var _ = Bi(o);
          i.call(_);
        };
      }
      var o = Ya(t, r, e, 0, null, !1, !1, "", Za);
      return e._reactRootContainer = o, e[tn] = o.current, gl(e.nodeType === 8 ? e.parentNode : e), rr(), o;
    }
    for (; l = e.lastChild; ) e.removeChild(l);
    if (typeof r == "function") {
      var u = r;
      r = function() {
        var _ = Bi(f);
        u.call(_);
      };
    }
    var f = ks(e, 0, !1, null, null, !1, !1, "", Za);
    return e._reactRootContainer = f, e[tn] = f.current, gl(e.nodeType === 8 ? e.parentNode : e), rr(function() {
      Ui(t, f, n, r);
    }), f;
  }
  function Wi(e, t, n, r, l) {
    var i = n._reactRootContainer;
    if (i) {
      var o = i;
      if (typeof l == "function") {
        var u = l;
        l = function() {
          var f = Bi(o);
          u.call(f);
        };
      }
      Ui(t, o, e, l);
    } else o = Gd(n, t, e, l, r);
    return Bi(o);
  }
  hr = function(e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var n = b(t.pendingLanes);
          n !== 0 && (hn(t, n | 1), gt(t, Te()), (ce & 6) === 0 && (Dr = Te() + 500, jn()));
        }
        break;
      case 13:
        rr(function() {
          var r = on(e, 1);
          if (r !== null) {
            var l = st();
            Wt(r, e, 1, l);
          }
        }), Ss(e, 1);
    }
  }, el = function(e) {
    if (e.tag === 13) {
      var t = on(e, 134217728);
      if (t !== null) {
        var n = st();
        Wt(t, e, 134217728, n);
      }
      Ss(e, 134217728);
    }
  }, Ft = function(e) {
    if (e.tag === 13) {
      var t = Ln(e), n = on(e, t);
      if (n !== null) {
        var r = st();
        Wt(n, e, t, r);
      }
      Ss(e, t);
    }
  }, tl = function() {
    return ae;
  }, gr = function(e, t) {
    var n = ae;
    try {
      return ae = e, t();
    } finally {
      ae = n;
    }
  }, Kt = function(e, t, n) {
    switch (t) {
      case "input":
        if (Et(e, n), t = n.name, n.type === "radio" && t != null) {
          for (n = e; n.parentNode; ) n = n.parentNode;
          for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
            var r = n[t];
            if (r !== e && r.form === e.form) {
              var l = si(r);
              if (!l) throw Error(d(90));
              Ur(r), Et(r, l);
            }
          }
        }
        break;
      case "textarea":
        Oe(e, n);
        break;
      case "select":
        t = n.value, t != null && Z(e, !!n.multiple, t, !1);
    }
  }, Al = gs, Vn = rr;
  var Xd = { usingClientEntryPoint: !1, Events: [xl, Cr, si, Gr, Fl, gs] }, Ol = { findFiberByHostInstance: Yn, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, Yd = { bundleType: Ol.bundleType, version: Ol.version, rendererPackageName: Ol.rendererPackageName, rendererConfig: Ol.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: Me.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
    return e = Pe(e), e === null ? null : e.stateNode;
  }, findFiberByHostInstance: Ol.findFiberByHostInstance || Kd, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Qi = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Qi.isDisabled && Qi.supportsFiber) try {
      Gn = Qi.inject(Yd), kt = Qi;
    } catch {
    }
  }
  return vt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Xd, vt.createPortal = function(e, t) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!js(t)) throw Error(d(200));
    return Qd(e, t, null, n);
  }, vt.createRoot = function(e, t) {
    if (!js(e)) throw Error(d(299));
    var n = !1, r = "", l = Ja;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (l = t.onRecoverableError)), t = ks(e, 1, !1, null, null, n, !1, r, l), e[tn] = t.current, gl(e.nodeType === 8 ? e.parentNode : e), new Cs(t);
  }, vt.findDOMNode = function(e) {
    if (e == null) return null;
    if (e.nodeType === 1) return e;
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(d(188)) : (e = Object.keys(e).join(","), Error(d(268, e)));
    return e = Pe(t), e = e === null ? null : e.stateNode, e;
  }, vt.flushSync = function(e) {
    return rr(e);
  }, vt.hydrate = function(e, t, n) {
    if (!Hi(t)) throw Error(d(200));
    return Wi(null, e, t, !0, n);
  }, vt.hydrateRoot = function(e, t, n) {
    if (!js(e)) throw Error(d(405));
    var r = n != null && n.hydratedSources || null, l = !1, i = "", o = Ja;
    if (n != null && (n.unstable_strictMode === !0 && (l = !0), n.identifierPrefix !== void 0 && (i = n.identifierPrefix), n.onRecoverableError !== void 0 && (o = n.onRecoverableError)), t = Ya(t, null, e, 1, n ?? null, l, !1, i, o), e[tn] = t.current, gl(e), r) for (e = 0; e < r.length; e++) n = r[e], l = n._getVersion, l = l(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, l] : t.mutableSourceEagerHydrationData.push(
      n,
      l
    );
    return new Vi(t);
  }, vt.render = function(e, t, n) {
    if (!Hi(t)) throw Error(d(200));
    return Wi(null, e, t, !1, n);
  }, vt.unmountComponentAtNode = function(e) {
    if (!Hi(e)) throw Error(d(40));
    return e._reactRootContainer ? (rr(function() {
      Wi(null, null, e, !1, function() {
        e._reactRootContainer = null, e[tn] = null;
      });
    }), !0) : !1;
  }, vt.unstable_batchedUpdates = gs, vt.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
    if (!Hi(n)) throw Error(d(200));
    if (e == null || e._reactInternals === void 0) throw Error(d(38));
    return Wi(e, t, n, !1, r);
  }, vt.version = "18.3.1-next-f1338f8080-20240426", vt;
}
var oc;
function rf() {
  if (oc) return Ps.exports;
  oc = 1;
  function a() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a);
      } catch (c) {
        console.error(c);
      }
  }
  return a(), Ps.exports = nf(), Ps.exports;
}
var sc;
function lf() {
  if (sc) return Ki;
  sc = 1;
  var a = rf();
  return Ki.createRoot = a.createRoot, Ki.hydrateRoot = a.hydrateRoot, Ki;
}
var of = lf(), ie = Os();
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
}, sf = {
  signed: { label: "签到成功", tone: "ok" },
  already: { label: "今日已签", tone: "info" },
  logged_in: { label: "保活有效", tone: "info" },
  visited: { label: "访问保活", tone: "info" },
  captcha_required: { label: "需验证码", tone: "warn" },
  cookie_expired: { label: "Cookie 失效", tone: "err" },
  cloudflare: { label: "CF 质询", tone: "warn" },
  failed: { label: "执行失败", tone: "err" },
  skipped: { label: "已跳过", tone: "neutral" }
}, uf = [
  { label: "每日 08:00", value: "0 8 * * *" },
  { label: "每日 00:15", value: "15 0 * * *" },
  { label: "早晚 8/20 点", value: "0 8,20 * * *" }
], af = [
  { value: "", label: "自动（默认）" },
  { value: "application/x-www-form-urlencoded", label: "Form 表单 (x-www-form-urlencoded)" },
  { value: "application/json", label: "JSON (application/json)" }
], uc = {
  gridTemplateColumns: "minmax(0, 1.35fr) 68px minmax(0, 1fr) 28px"
};
function Ls(a) {
  return String(a || "").split(/[,，]/).map((c) => c.trim()).filter(Boolean);
}
function cf(a) {
  return !a || typeof a != "object" ? "" : Object.entries(a).filter(([c, d]) => c.trim() && String(d || "").trim()).map(([c, d]) => `${c.trim()}: ${String(d).trim()}`).join(`
`);
}
function df(a) {
  const c = {};
  for (const d of String(a || "").split(/\r?\n/)) {
    const E = d.trim();
    if (!E) continue;
    const x = E.indexOf(":");
    if (x <= 0) continue;
    const N = E.slice(0, x).trim(), T = E.slice(x + 1).trim();
    N && T && (c[N] = T);
  }
  return Object.keys(c).length > 0 ? c : void 0;
}
function ac(a) {
  return (a || []).map((c, d) => {
    var E, x, N, T, D, H;
    return {
      uid: `rule-${d}-${c.site_id || c.domain || "new"}`,
      site_id: c.site_id && c.site_id > 0 ? c.site_id : void 0,
      domain: c.domain || "",
      method: c.method || "GET",
      path: c.path || "/attendance.php",
      step_mode: c.step_mode === "form" ? "form" : "direct",
      body: c.body || "",
      content_type: c.content_type || "",
      headers_text: cf(c.headers),
      success_text: (c.success_keywords || []).join(", "),
      already_text: (c.already_keywords || []).join(", "),
      fail_text: (c.fail_keywords || []).join(", "),
      ocr_flow_enabled: !!c.ocr_flow,
      ocr_code_path: ((E = c.ocr_flow) == null ? void 0 : E.code_path) || "",
      ocr_code_body: ((x = c.ocr_flow) == null ? void 0 : x.code_body) || "",
      ocr_code_field: ((N = c.ocr_flow) == null ? void 0 : N.code_field) || "",
      ocr_image_path: ((T = c.ocr_flow) == null ? void 0 : T.image_path) || "",
      ocr_submit_path: ((D = c.ocr_flow) == null ? void 0 : D.submit_path) || "",
      ocr_submit_body: ((H = c.ocr_flow) == null ? void 0 : H.submit_body) || ""
    };
  });
}
function hc(a) {
  return Array.isArray(a) ? a.map((c) => {
    const d = {
      method: (c.method || "GET").toUpperCase(),
      path: (c.path || "").trim(),
      step_mode: c.step_mode === "form" ? "form" : "direct"
    };
    if (c.site_id && c.site_id > 0 && (d.site_id = c.site_id), (c.domain || "").trim() && (d.domain = (c.domain || "").trim().toLowerCase()), (c.body || "").trim() && (d.body = c.body), (c.content_type || "").trim() && (d.content_type = (c.content_type || "").trim()), c.headers && typeof c.headers == "object") {
      const T = Object.keys(c.headers).map((D) => D.trim()).filter((D) => D && String(c.headers[D] || "").trim()).sort();
      if (T.length > 0) {
        const D = {};
        for (const H of T)
          D[H] = String(c.headers[H]).trim();
        d.headers = D;
      }
    }
    const E = Array.isArray(c.success_keywords) ? c.success_keywords.map((T) => T.trim()).filter(Boolean) : [];
    E.length > 0 && (d.success_keywords = E);
    const x = Array.isArray(c.already_keywords) ? c.already_keywords.map((T) => T.trim()).filter(Boolean) : [];
    x.length > 0 && (d.already_keywords = x);
    const N = Array.isArray(c.fail_keywords) ? c.fail_keywords.map((T) => T.trim()).filter(Boolean) : [];
    if (N.length > 0 && (d.fail_keywords = N), c.ocr_flow && typeof c.ocr_flow == "object") {
      const T = c.ocr_flow, D = {
        code_path: (T.code_path || "").trim(),
        image_path: (T.image_path || "").trim()
      };
      (T.code_body || "").trim() && (D.code_body = T.code_body.trim()), (T.code_field || "").trim() && (D.code_field = T.code_field.trim()), (T.submit_path || "").trim() && (D.submit_path = T.submit_path.trim()), (T.submit_body || "").trim() && (D.submit_body = T.submit_body.trim()), (D.code_path || D.image_path) && (d.ocr_flow = D);
    }
    return d;
  }) : [];
}
function ff(a) {
  return hc(
    a.map((c) => ({
      site_id: c.site_id && c.site_id > 0 ? c.site_id : void 0,
      domain: c.domain,
      method: c.method || "GET",
      path: c.path,
      step_mode: c.step_mode === "form" ? "form" : "direct",
      body: c.body,
      content_type: c.content_type,
      headers: df(c.headers_text),
      success_keywords: Ls(c.success_text),
      already_keywords: Ls(c.already_text),
      fail_keywords: Ls(c.fail_text),
      ocr_flow: c.ocr_flow_enabled ? {
        code_path: c.ocr_code_path.trim(),
        code_body: c.ocr_code_body.trim(),
        code_field: c.ocr_code_field.trim(),
        image_path: c.ocr_image_path.trim(),
        submit_path: c.ocr_submit_path.trim(),
        submit_body: c.ocr_submit_body.trim()
      } : void 0
    }))
  );
}
function cc(a) {
  const c = {};
  if (a != null && a.site_policies && typeof a.site_policies == "object")
    for (const [d, E] of Object.entries(a.site_policies))
      E && typeof E == "object" && (c[d] = {
        signin: !!E.signin,
        login: !!E.login
      });
  return {
    ...Rs,
    ...a || {},
    ocr_enabled: !!(a != null && a.ocr_enabled),
    ocr_host: String((a == null ? void 0 : a.ocr_host) || ""),
    selected_sites: Array.isArray(a == null ? void 0 : a.selected_sites) ? [...a.selected_sites] : [],
    site_policies: c,
    custom_rules: hc(a == null ? void 0 : a.custom_rules)
  };
}
function Mn(a, c) {
  const d = String(a);
  if (c.site_policies && Object.prototype.hasOwnProperty.call(c.site_policies, d))
    return c.site_policies[d];
  const E = c.selected_sites.includes(a);
  return c.site_mode === "include" ? { signin: E, login: !1 } : c.site_mode === "exclude" ? { signin: !E, login: !1 } : { signin: !0, login: !1 };
}
function In(a) {
  return a === "signed" || a === "already" || a === "logged_in" || a === "visited";
}
function Ar(a) {
  return a === "cookie_expired" || a === "cloudflare" || a === "captcha_required" || a === "failed";
}
function pf(a) {
  return a ? a.action === "login" || a.action === "signin" ? a.action : a.status === "logged_in" || a.status === "visited" ? "login" : "signin" : "signin";
}
function mf(a) {
  if (!a) return "—";
  const c = new Date(a);
  return Number.isNaN(c.getTime()) ? a : c.toLocaleString("zh-CN", { hour12: !1 });
}
function cn(a) {
  if (!a) return "";
  const c = new Date(a);
  return Number.isNaN(c.getTime()) ? "" : c.toLocaleTimeString("zh-CN", { hour12: !1, hour: "2-digit", minute: "2-digit" });
}
function hf(a) {
  return a === "signin" ? "仅签到" : a === "login" ? "仅模拟登录" : "按策略全部";
}
function gf(a) {
  return String(a || "").trim().replace(/^https?:\/\//i, "").replace(/^www\./i, "").replace(/\/.*$/, "");
}
function vf(a) {
  const c = String(a || "").trim();
  if (!c) return "";
  const d = c.match(/([0-9]+(?:\.[0-9]+)?)/);
  return d ? `+${d[1]}` : c.startsWith("+") ? c : `+${c}`;
}
function $s(a) {
  var d;
  const c = (d = a == null ? void 0 : a.schema) == null ? void 0 : d.toLowerCase();
  return c === "sunnypt" || c === "mtorrent";
}
function Ms(a, c) {
  return c != null && c.strategy ? c.strategy.startsWith("api:") : $s(a);
}
function gc(a, c) {
  var E;
  const d = Ms(c, a);
  return a.status === "cookie_expired" && d ? {
    label: (E = a.strategy) != null && E.endsWith(":missing_key") ? "缺少 API Key" : "API Key 失效",
    tone: "err"
  } : a.status === "cookie_expired" && a.strategy === "web:missing_cookie" ? { label: "缺少 Cookie", tone: "err" } : a.status === "logged_in" && d ? { label: "API 有效", tone: "info" } : sf[a.status] || { label: a.status, tone: "neutral" };
}
function dc(a, c, d) {
  var T;
  const E = a.site_today || c, x = a.latest_signin && a.latest_signin.signed_date === E ? a.latest_signin : void 0, N = a.latest_login && a.latest_login.signed_date === E ? a.latest_login : void 0;
  return Ar(x == null ? void 0 : x.status) || Ar(N == null ? void 0 : N.status) ? !0 : !!(((T = a.latest_signin) == null ? void 0 : T.status) === "captcha_required" && d.signin);
}
function yf(a, c, d, E) {
  const x = a.site_today || c, N = a.latest_signin, T = a.latest_login, D = !!(N && N.signed_date === x), H = !!(T && T.signed_date === x), ve = [];
  N ? ve.push(`签到(${N.signed_date} ${cn(N.updated_at)}): ${N.message}`) : ve.push(`签到: ${d.signin ? "待今日执行" : "未启用"}`);
  const ye = $s(a) ? "API 校验" : "模拟登录";
  T ? ve.push(`${ye}(${T.signed_date} ${cn(T.updated_at)}): ${T.message}`) : ve.push(`${ye}: ${d.login ? "待今日执行" : "未启用"}`);
  const G = ve.join(`
`), de = !!((N == null ? void 0 : N.status) === "captcha_required" && (D || d.signin));
  if (a.enabled && de) {
    if (d.signin || !d.login)
      return {
        mode: "captcha_action",
        text: "需验证 · 切保活",
        tone: "warn",
        dot: "warn",
        tooltip: G
      };
    if (E)
      return {
        mode: "text",
        text: "已切保活 · 待保存",
        tone: "info",
        dot: "info",
        tooltip: G
      };
  }
  const Ne = D && Ar(N == null ? void 0 : N.status) && N || H && Ar(T == null ? void 0 : T.status) && T || null;
  if (Ne) {
    const we = cn(Ne.updated_at), Y = gc(Ne, a).label, q = Ne.status === "cloudflare" || Ne.status === "captcha_required";
    return {
      mode: "text",
      text: we ? `${Y} · ${we}` : Y,
      tone: q ? "warn" : "err",
      dot: a.enabled ? q ? "warn" : "err" : "idle",
      tooltip: G
    };
  }
  if (D && In(N == null ? void 0 : N.status)) {
    const we = cn(N == null ? void 0 : N.updated_at), Y = vf(N == null ? void 0 : N.bonus_text);
    let q;
    if (N != null && N.streak_days && N.streak_days > 0) {
      const oe = Y || we;
      q = oe ? `连签 ${N.streak_days} 天 · ${oe}` : `连签 ${N.streak_days} 天`;
    } else Y ? q = `已签 · ${Y}` : we ? q = `已签 · ${we}` : q = "今日已签";
    return {
      mode: "text",
      text: q,
      tone: "ok",
      dot: a.enabled ? "ok" : "idle",
      tooltip: G
    };
  }
  if (H && In(T == null ? void 0 : T.status)) {
    const we = cn(T == null ? void 0 : T.updated_at), Y = Ms(a, T) ? "API 有效" : "保活有效";
    return {
      mode: "text",
      text: we ? `${Y} · ${we}` : Y,
      tone: "info",
      dot: a.enabled ? "info" : "idle",
      tooltip: G
    };
  }
  return a.enabled ? !d.signin && !d.login ? { mode: "text", text: "未启用", tone: "muted", dot: "idle", tooltip: G } : N != null && N.streak_days && N.streak_days > 0 ? { mode: "text", text: `连签 ${N.streak_days} 天 · 待签`, tone: "muted", dot: "idle", tooltip: G } : { mode: "text", text: "待今日执行", tone: "muted", dot: "idle", tooltip: G } : { mode: "text", text: "站点已禁用", tone: "muted", dot: "idle", tooltip: G };
}
function xf({
  title: a,
  description: c,
  actions: d,
  className: E = ""
}) {
  return /* @__PURE__ */ s.jsxs("div", { className: `flex flex-wrap items-center justify-between gap-3 ${E}`, children: [
    /* @__PURE__ */ s.jsxs("div", { className: "min-w-0", children: [
      /* @__PURE__ */ s.jsx("h2", { className: "text-[13.5px] font-semibold tracking-[-0.01em] text-[var(--fg-primary)] leading-5", children: a }),
      c && /* @__PURE__ */ s.jsx("p", { className: "mt-0.5 text-xs text-[var(--fg-muted)] truncate", children: c })
    ] }),
    d && /* @__PURE__ */ s.jsx("div", { className: "flex flex-wrap items-center gap-2 shrink-0", children: d })
  ] });
}
function _f({
  padding: a = "sm",
  selected: c = !1,
  className: d = "",
  style: E,
  children: x
}) {
  const N = a === "none" ? "p-0" : a === "xs" ? "p-2.5" : a === "md" ? "p-4" : "p-3", T = c ? "is-selected" : "";
  return /* @__PURE__ */ s.jsx("div", { style: E, className: `mp-well rounded-[10px] bg-[var(--surface-recessed)] ${N} ${T} ${d}`, children: x });
}
function wf({
  status: a,
  className: c = ""
}) {
  const d = a === "ok" ? "bg-[var(--status-ok)]" : a === "warn" ? "bg-[var(--status-warn)]" : a === "err" ? "bg-[var(--status-err)]" : a === "accent" ? "bg-[var(--accent-primary)]" : "bg-[var(--fg-muted)]";
  return /* @__PURE__ */ s.jsx("span", { className: `inline-block h-1.5 w-1.5 rounded-full shrink-0 ${d} ${c}` });
}
function kf({
  title: a,
  description: c,
  control: d,
  disabled: E = !1,
  className: x = ""
}) {
  return /* @__PURE__ */ s.jsxs(
    "div",
    {
      className: `mp-well flex items-center justify-between gap-3 rounded-[10px] bg-[var(--surface-recessed)] px-4 py-3 min-h-[44px] ${E ? "opacity-60" : ""} ${x}`,
      children: [
        /* @__PURE__ */ s.jsxs("div", { className: "min-w-0 flex-1", children: [
          /* @__PURE__ */ s.jsx("div", { className: "text-[13px] font-medium text-[var(--fg-primary)] leading-5", children: a }),
          c && /* @__PURE__ */ s.jsx("div", { className: "mt-0.5 text-xs text-[var(--fg-muted)] leading-4", children: c })
        ] }),
        /* @__PURE__ */ s.jsx("div", { className: "shrink-0 flex items-center gap-2", children: d })
      ]
    }
  );
}
function Sf({
  selected: a = !1,
  size: c = "md",
  className: d = "",
  children: E,
  onClick: x,
  disabled: N
}) {
  const T = c === "sm" ? "h-7 px-2.5" : "h-8 px-3", D = a ? "bg-[var(--accent-soft)] text-[var(--accent-text)] border-[var(--accent-primary)]" : "bg-[var(--tile-bg)] text-[var(--fg-secondary)] border-transparent hover:bg-[var(--tile-hover-bg)] hover:text-[var(--fg-primary)]";
  return /* @__PURE__ */ s.jsx(
    "button",
    {
      type: "button",
      "aria-pressed": a,
      disabled: N,
      onClick: x,
      className: `inline-flex items-center justify-center gap-1.5 rounded-lg border text-xs font-medium whitespace-nowrap transition-colors cursor-pointer disabled:pointer-events-none disabled:opacity-50 ${T} ${D} ${d}`,
      children: E
    }
  );
}
function Cf({
  options: a,
  value: c,
  onValueChange: d
}) {
  return /* @__PURE__ */ s.jsx("div", { className: "mp-tab-groove inline-flex items-center gap-0.5 p-0.5 rounded-[9px] bg-[var(--surface-recessed)]", children: a.map((E) => {
    const x = E.value === c;
    return /* @__PURE__ */ s.jsxs(
      "button",
      {
        type: "button",
        onClick: () => d(E.value),
        className: `inline-flex items-center gap-1.5 h-7 px-2.5 rounded-md text-xs transition-colors cursor-pointer ${x ? "bg-[var(--bg-surface)] text-[var(--fg-primary)] font-semibold" : "text-[var(--fg-secondary)] font-medium hover:text-[var(--fg-primary)]"}`,
        children: [
          /* @__PURE__ */ s.jsx("span", { children: E.label }),
          E.badge !== void 0 && /* @__PURE__ */ s.jsx("span", { className: "mp-text-ui text-[var(--fg-muted)] tabular-nums", children: E.badge })
        ]
      },
      E.value
    );
  }) });
}
function jf({
  visible: a,
  count: c,
  saving: d = !1,
  onSave: E,
  onDiscard: x,
  saveText: N = "保存配置",
  discardText: T = "还原"
}) {
  return a ? /* @__PURE__ */ s.jsxs("div", { className: "sticky bottom-4 z-20 mt-4 flex items-center justify-between gap-3 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-3", children: [
    /* @__PURE__ */ s.jsxs("div", { className: "flex items-center gap-2 text-[13px] font-medium text-[var(--fg-primary)]", children: [
      /* @__PURE__ */ s.jsx("span", { className: "h-1.5 w-1.5 rounded-full bg-[var(--status-warn)]" }),
      /* @__PURE__ */ s.jsx("span", { className: "tabular-nums", children: c && c > 0 ? `有 ${c} 项未保存更改` : "有未保存的策略更改" })
    ] }),
    /* @__PURE__ */ s.jsxs("div", { className: "flex items-center gap-2 shrink-0", children: [
      /* @__PURE__ */ s.jsx(
        "button",
        {
          type: "button",
          disabled: d,
          onClick: x,
          className: "h-8 px-2.5 rounded-lg text-xs font-medium text-[var(--fg-secondary)] hover:text-[var(--fg-primary)] hover:bg-[var(--tile-bg)] cursor-pointer",
          children: T
        }
      ),
      /* @__PURE__ */ s.jsx(
        "button",
        {
          type: "button",
          disabled: d,
          onClick: () => void E(),
          className: "h-8 px-2.5 rounded-lg text-xs font-medium bg-[var(--accent-primary)] text-[var(--accent-fg)] cursor-pointer",
          children: d ? "保存中..." : N
        }
      )
    ] })
  ] }) : null;
}
function fc({
  ui: a,
  label: c,
  icon: d,
  chevronIcon: E,
  variant: x = "secondary",
  size: N = "sm",
  disabled: T = !1,
  loading: D = !1,
  items: H
}) {
  const { Button: ve, DropdownMenu: ye, DropdownMenuTrigger: G, DropdownMenuContent: de, DropdownMenuItem: Ne } = a, [we, Y] = ie.useState(!1);
  return ye && G && de && Ne ? /* @__PURE__ */ s.jsxs(ye, { children: [
    /* @__PURE__ */ s.jsx(G, { asChild: !0, children: /* @__PURE__ */ s.jsxs(ve, { variant: x, size: N, loading: D, disabled: T, children: [
      d,
      /* @__PURE__ */ s.jsx("span", { children: c }),
      E
    ] }) }),
    /* @__PURE__ */ s.jsx(de, { align: "end", children: H.map((oe) => /* @__PURE__ */ s.jsx(
      Ne,
      {
        disabled: oe.disabled,
        onSelect: () => oe.onSelect(),
        className: oe.danger ? "text-[var(--status-err)]" : void 0,
        children: /* @__PURE__ */ s.jsxs("div", { className: "flex items-center gap-2 min-w-0", children: [
          oe.icon,
          /* @__PURE__ */ s.jsxs("div", { className: "min-w-0", children: [
            /* @__PURE__ */ s.jsx("div", { className: "text-xs font-medium leading-4", children: oe.label }),
            oe.hint && /* @__PURE__ */ s.jsx("div", { className: "text-[11px] text-[var(--fg-muted)] leading-4", children: oe.hint })
          ] })
        ] })
      },
      oe.key
    )) })
  ] }) : /* @__PURE__ */ s.jsxs("div", { className: "relative inline-flex", children: [
    /* @__PURE__ */ s.jsxs(
      ve,
      {
        variant: x,
        size: N,
        loading: D,
        disabled: T,
        "aria-expanded": we,
        onClick: () => Y((oe) => !oe),
        children: [
          d,
          /* @__PURE__ */ s.jsx("span", { children: c }),
          E
        ]
      }
    ),
    we && /* @__PURE__ */ s.jsx("div", { className: "absolute right-0 top-full mt-1 z-20 min-w-[180px] rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-1 space-y-0.5", children: H.map((oe) => /* @__PURE__ */ s.jsxs(
      "button",
      {
        type: "button",
        disabled: oe.disabled,
        onClick: () => {
          Y(!1), oe.onSelect();
        },
        className: `w-full flex items-center gap-2 rounded-md px-2.5 py-1.5 text-left text-xs transition-colors hover:bg-[var(--tile-hover-bg)] cursor-pointer disabled:opacity-50 ${oe.danger ? "text-[var(--status-err)]" : "text-[var(--fg-primary)]"}`,
        children: [
          oe.icon,
          /* @__PURE__ */ s.jsx("span", { className: "truncate", children: oe.label })
        ]
      },
      oe.key
    )) })
  ] });
}
function Nf({
  useUnsavedGuardHook: a,
  isDirty: c,
  count: d
}) {
  const { guardDialog: E } = a(c, { count: d });
  return E || null;
}
function Ef({ pluginId: a = "AutoSignIn", sdk: c }) {
  var Ql, Zr, Gn, kt;
  const { ui: d, api: E, toast: x } = c, N = (c == null ? void 0 : c.lucide) || {}, {
    Check: T,
    KeyRound: D,
    ChevronDown: H,
    ChevronRight: ve,
    RefreshCw: ye,
    Play: G,
    ShieldAlert: de,
    AlertTriangle: Ne,
    CheckCircle2: we,
    XCircle: Y,
    Settings: q,
    Plus: oe,
    Trash2: lt,
    Clock: qe,
    RotateCcw: Me
  } = N, {
    Surface: Je,
    Button: Re,
    Badge: Fe,
    Input: xe,
    SearchInput: It,
    NumberInput: at,
    Select: yt,
    Textarea: xt,
    Label: J,
    Switch: Ve,
    InlineNote: _t,
    EmptyState: Ge,
    Skeleton: fe,
    ConfirmDialog: z,
    DangerConfirmDialog: A
  } = d, R = d.SegmentedControl || Cf, h = d.SectionHeader || xf, k = d.Well || _f, X = d.StatusDot || wf, K = d.SettingRow || kf, te = d.ChoiceChip || Sf, le = d.UnsavedChangesBar || jf, [se, me] = ie.useState("board"), [ue, it] = ie.useState(!0), [sr, Ur] = ie.useState(!1), [Dn, ur] = ie.useState(!1), [Br, Fn] = ie.useState(!1), [Et, Vr] = ie.useState(null), [An, dn] = ie.useState(null), [Z, Hr] = ie.useState(null), [ge, Oe] = ie.useState(Rs), [Dt, Il] = ie.useState(Rs), [fn, Qt] = ie.useState([]), [Un, pn] = ie.useState(""), [bt, Gi] = ie.useState("all"), [Bn, Wr] = ie.useState("all"), [Dl, ar] = ie.useState(null), [Qr, Kr] = ie.useState(null), cr = ie.useRef(null), Kt = `plugin/${a}/action`, ct = ie.useCallback(async () => {
    var p;
    try {
      const w = await E.get(`${Kt}/overview`), y = w == null ? void 0 : w.data;
      if (y) {
        Hr(y);
        const M = cc(y.config);
        Oe(M), Il(M), Qt(ac(M.custom_rules));
      }
    } catch (w) {
      (p = x == null ? void 0 : x.error) == null || p.call(x, (w == null ? void 0 : w.message) || "加载站点签到状态失败");
    } finally {
      it(!1);
    }
  }, [Kt, E, x]);
  ie.useEffect(() => {
    ct();
  }, [ct]), ie.useEffect(() => {
    if (typeof window > "u" || se !== "board") return;
    const p = (w) => {
      var re, _e;
      if (w.key !== "/" || w.metaKey || w.ctrlKey || w.altKey) return;
      const y = w.target, M = (re = y == null ? void 0 : y.tagName) == null ? void 0 : re.toLowerCase();
      if (M === "input" || M === "textarea" || M === "select" || y != null && y.isContentEditable) return;
      const U = (_e = cr.current) == null ? void 0 : _e.querySelector("input");
      U && (w.preventDefault(), U.focus());
    };
    return window.addEventListener("keydown", p), () => window.removeEventListener("keydown", p);
  }, [se]);
  const dt = ie.useMemo(
    () => ({
      ...ge,
      custom_rules: ff(fn)
    }),
    [ge, fn]
  ), dr = ie.useMemo(() => {
    let p = 0;
    const w = [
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
    for (const M of w)
      dt[M] !== Dt[M] && p++;
    JSON.stringify(dt.selected_sites) !== JSON.stringify(Dt.selected_sites) && p++;
    const y = /* @__PURE__ */ new Set([
      ...Object.keys(dt.site_policies || {}),
      ...Object.keys(Dt.site_policies || {})
    ]);
    for (const M of y) {
      const U = Number(M);
      if (!Number.isFinite(U) || U <= 0) continue;
      const re = Mn(U, dt), _e = Mn(U, Dt);
      (re.signin !== _e.signin || re.login !== _e.login) && p++;
    }
    return JSON.stringify(dt.custom_rules) !== JSON.stringify(Dt.custom_rules) && p++, p;
  }, [dt, Dt]), Gr = dr > 0, Fl = async () => {
    var p, w, y;
    Ur(!0);
    try {
      const M = await E.post(`${Kt}/config`, dt);
      if ((M == null ? void 0 : M.success) === !1) {
        (p = x == null ? void 0 : x.error) == null || p.call(x, (M == null ? void 0 : M.message) || "保存失败");
        return;
      }
      (w = x == null ? void 0 : x.success) == null || w.call(x, (M == null ? void 0 : M.message) || "配置已保存"), await ct();
    } catch (M) {
      (y = x == null ? void 0 : x.error) == null || y.call(x, (M == null ? void 0 : M.message) || "保存配置失败");
    } finally {
      Ur(!1);
    }
  }, Al = () => {
    const p = cc(Dt);
    Oe(p), Qt(ac(p.custom_rules));
  }, Vn = async (p, w) => {
    var M, U, re, _e, b;
    Vr(w ? "force" : p);
    try {
      const Q = await E.post(`${Kt}/run`, { mode: p, force: w });
      if ((Q == null ? void 0 : Q.success) === !1) {
        (M = x == null ? void 0 : x.error) == null || M.call(x, (Q == null ? void 0 : Q.message) || "批量任务执行失败");
        return;
      }
      const ne = Q == null ? void 0 : Q.data;
      if (ne) {
        const he = (ne.signed_count || 0) + (ne.already_count || 0) + (ne.logged_in_count || 0) + (ne.visited_count || 0), Se = (ne.failed_count || 0) + (ne.expired_count || 0) + (ne.captcha_count || 0), Ie = p === "signin" ? "批量签到" : p === "login" ? "批量模拟登录" : "批量任务";
        if ((ne.total_sites || 0) === 0)
          (U = x == null ? void 0 : x.info) == null || U.call(x, `${Ie}：当前没有符合条件的已启用站点`);
        else {
          const Gt = (ne.captcha_count || 0) > 0 ? `，需验证码 ${ne.captcha_count} 项` : "";
          (re = x == null ? void 0 : x.success) == null || re.call(x, `${Ie}完成：正常 ${he} 项，跳过 ${ne.skipped_count || 0} 项${Gt}，需关注 ${Se} 项`);
        }
      } else
        (_e = x == null ? void 0 : x.success) == null || _e.call(x, "任务已完成");
      await ct();
    } catch (Q) {
      (b = x == null ? void 0 : x.error) == null || b.call(x, (Q == null ? void 0 : Q.message) || "执行批量任务失败");
    } finally {
      Vr(null);
    }
  }, Hn = async (p, w, y) => {
    var re, _e, b, Q, ne;
    const M = `${p}:${y}`;
    dn(M);
    const U = y === "login" ? "模拟登录" : "签到";
    try {
      const he = await E.post(`${Kt}/site/sign`, { site_id: p, mode: y });
      if ((he == null ? void 0 : he.success) === !1) {
        (re = x == null ? void 0 : x.error) == null || re.call(x, (he == null ? void 0 : he.message) || `${w} ${U}失败`);
        return;
      }
      const Se = he == null ? void 0 : he.data;
      Se && In(Se.status) ? (_e = x == null ? void 0 : x.success) == null || _e.call(x, `${w}（${U}）：${Se.message}`) : Se && Se.status === "captcha_required" ? (b = x == null ? void 0 : x.warning) == null || b.call(x, `${w}：检测到图形验证码，建议改用「模拟登录」保活`) : (Q = x == null ? void 0 : x.error) == null || Q.call(x, `${w}（${U}）：${(Se == null ? void 0 : Se.message) || `${U}未成功`}`), await ct();
    } catch (he) {
      (ne = x == null ? void 0 : x.error) == null || ne.call(x, (he == null ? void 0 : he.message) || `${w} ${U}请求失败`);
    } finally {
      dn(null);
    }
  }, fr = async () => {
    var p, w;
    ur(!0);
    try {
      await E.post(`${Kt}/history/clear`, {}), (p = x == null ? void 0 : x.success) == null || p.call(x, "已清空执行历史记录"), Fn(!1), ar(null), await ct();
    } catch (y) {
      (w = x == null ? void 0 : x.error) == null || w.call(x, (y == null ? void 0 : y.message) || "清空历史失败");
    } finally {
      ur(!1);
    }
  }, Wn = (p, w) => {
    Oe((y) => ({
      ...y,
      site_policies: {
        ...y.site_policies,
        [String(p)]: w
      }
    }));
  }, pr = (p, w) => {
    Oe((y) => {
      const M = Mn(p, y);
      return {
        ...y,
        site_policies: {
          ...y.site_policies,
          [String(p)]: {
            ...M,
            [w]: !M[w]
          }
        }
      };
    });
  }, mn = (p, w) => {
    var y;
    Wn(p, { signin: !1, login: !0 }), (y = x == null ? void 0 : x.info) == null || y.call(x, `已将「${w}」切换为模拟登录草稿，点击底部「保存配置」生效`);
  }, Xr = (p, w) => {
    const y = p.filter((M) => M.enabled);
    y.length !== 0 && Oe((M) => {
      const U = { ...M.site_policies };
      for (const re of y) {
        const _e = Mn(re.id, M);
        U[String(re.id)] = w(_e);
      }
      return { ...M, site_policies: U };
    });
  }, Qn = (p) => {
    Oe((w) => {
      const y = w.selected_sites.includes(p);
      return {
        ...w,
        selected_sites: y ? w.selected_sites.filter((M) => M !== p) : [...w.selected_sites, p]
      };
    });
  }, He = (Z == null ? void 0 : Z.sites) || [], wt = (Z == null ? void 0 : Z.today) || "", Yr = ie.useMemo(() => {
    const p = /* @__PURE__ */ new Map();
    for (const w of He)
      p.set(w.id, w);
    return p;
  }, [He]), Ze = ie.useMemo(() => {
    var _e;
    let p = 0, w = 0, y = 0, M = 0, U = 0, re = 0;
    for (const b of He) {
      const Q = Mn(b.id, ge);
      b.enabled && (Q.signin && p++, Q.login && w++);
      const ne = b.site_today || wt, he = b.latest_signin && b.latest_signin.signed_date === ne ? b.latest_signin : void 0, Se = b.latest_login && b.latest_login.signed_date === ne ? b.latest_login : void 0, Ie = dc(b, wt, Q), Gt = !Ie && (In(he == null ? void 0 : he.status) || In(Se == null ? void 0 : Se.status));
      ((he == null ? void 0 : he.status) === "captcha_required" || ((_e = b.latest_signin) == null ? void 0 : _e.status) === "captcha_required" && Q.signin) && re++, Ie && y++, Gt && M++, (!b.enabled || !Q.signin && !Q.login) && U++;
    }
    return {
      signinEnabled: p,
      loginEnabled: w,
      countAll: He.length,
      countFail: y,
      countOK: M,
      countOff: U,
      countCaptcha: re
    };
  }, [He, ge, wt]), be = ie.useMemo(() => {
    const p = Un.trim().toLowerCase();
    return He.filter((w) => {
      if (p && !w.name.toLowerCase().includes(p) && !w.domain.toLowerCase().includes(p))
        return !1;
      const y = Mn(w.id, ge), M = w.site_today || wt, U = w.latest_signin && w.latest_signin.signed_date === M ? w.latest_signin : void 0, re = w.latest_login && w.latest_login.signed_date === M ? w.latest_login : void 0, _e = dc(w, wt, y), b = !_e && (In(U == null ? void 0 : U.status) || In(re == null ? void 0 : re.status));
      switch (bt) {
        case "fail":
          return _e;
        case "ok":
          return b;
        case "signin":
          return w.enabled && y.signin;
        case "login":
          return w.enabled && y.login;
        case "off":
          return !w.enabled || !y.signin && !y.login;
        default:
          return !0;
      }
    });
  }, [He, ge, bt, Un, wt]), Ul = ie.useMemo(() => {
    const p = (Z == null ? void 0 : Z.history) || [];
    return Bn === "all" ? p : p.filter((w) => (w.failed_count || 0) + (w.expired_count || 0) + (w.captcha_count || 0) > 0);
  }, [Z == null ? void 0 : Z.history, Bn]), en = ie.useMemo(
    () => {
      var p;
      return [
        { value: "board", label: "签到看板" },
        { value: "config", label: "策略与规则" },
        { value: "history", label: "执行历史", badge: ((p = Z == null ? void 0 : Z.history) == null ? void 0 : p.length) || 0 }
      ];
    },
    [(Ql = Z == null ? void 0 : Z.history) == null ? void 0 : Ql.length]
  ), Bl = [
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
  ], Vl = ie.useMemo(
    () => [
      { value: "", label: "按域名手动匹配" },
      ...He.map((p) => ({
        value: String(p.id),
        label: `${p.name} (${p.domain})`
      }))
    ],
    [He]
  ), Xi = () => {
    Qt((p) => [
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
  }, Pe = (p, w) => {
    Qt((y) => y.map((M) => M.uid === p ? { ...M, ...w } : M));
  }, Hl = (p) => {
    Qt((w) => w.filter((y) => y.uid !== p));
  }, Pt = Et !== null, qr = (p, w) => p ? p.status === "captcha_required" ? de ? /* @__PURE__ */ s.jsx(de, { className: "h-3.5 w-3.5 shrink-0 text-[var(--status-warn)]" }) : null : w && p.status === "cloudflare" ? Ne ? /* @__PURE__ */ s.jsx(Ne, { className: "h-3.5 w-3.5 shrink-0 text-[var(--status-warn)]" }) : null : w && Ar(p.status) ? Y ? /* @__PURE__ */ s.jsx(Y, { className: "h-3.5 w-3.5 shrink-0 text-[var(--status-err)]" }) : null : w && In(p.status) ? we ? /* @__PURE__ */ s.jsx(we, { className: "h-3.5 w-3.5 shrink-0 text-[var(--status-ok)]" }) : null : qe ? /* @__PURE__ */ s.jsx(qe, { className: "h-3.5 w-3.5 shrink-0 text-[var(--fg-muted)]" }) : null : qe ? /* @__PURE__ */ s.jsx(qe, { className: "h-3.5 w-3.5 shrink-0 text-[var(--fg-muted)]" }) : null, Yi = (p) => p === "info" ? /* @__PURE__ */ s.jsx("span", { className: "inline-block h-1.5 w-1.5 rounded-full shrink-0 bg-[var(--status-info)]" }) : /* @__PURE__ */ s.jsx(X, { status: p }), qi = [
    {
      key: "signin",
      label: "仅执行全部签到",
      hint: `覆盖 ${Ze.signinEnabled} 个已启用签到站点`,
      icon: T ? /* @__PURE__ */ s.jsx(T, { className: "h-3.5 w-3.5 text-[var(--status-ok)]" }) : null,
      disabled: ue || Pt,
      onSelect: () => void Vn("signin", !1)
    },
    {
      key: "login",
      label: "仅执行全部模拟登录",
      hint: `覆盖 ${Ze.loginEnabled} 个已启用保活站点`,
      icon: D ? /* @__PURE__ */ s.jsx(D, { className: "h-3.5 w-3.5 text-[var(--status-info)]" }) : null,
      disabled: ue || Pt,
      onSelect: () => void Vn("login", !1)
    },
    {
      key: "force",
      label: "强制重跑全部",
      hint: "忽略今日已完成状态，重新执行全部策略",
      icon: Me ? /* @__PURE__ */ s.jsx(Me, { className: "h-3.5 w-3.5 text-[var(--status-warn)]" }) : null,
      disabled: ue || Pt,
      onSelect: () => void Vn("auto", !0)
    }
  ], Te = [
    {
      key: "select-signin",
      label: "当前筛选全选签到",
      hint: `对当前 ${be.filter((p) => p.enabled).length} 个启用站开启自动签到`,
      icon: T ? /* @__PURE__ */ s.jsx(T, { className: "h-3.5 w-3.5 text-[var(--status-ok)]" }) : null,
      disabled: be.length === 0,
      onSelect: () => Xr(be, (p) => ({ ...p, signin: !0 }))
    },
    {
      key: "select-login",
      label: "当前筛选全选模拟登录",
      hint: "开启模拟登录刷新活跃度，不触碰签到接口",
      icon: D ? /* @__PURE__ */ s.jsx(D, { className: "h-3.5 w-3.5 text-[var(--status-info)]" }) : null,
      disabled: be.length === 0,
      onSelect: () => Xr(be, (p) => ({ ...p, login: !0 }))
    },
    {
      key: "clear-policy",
      label: "清空当前筛选策略",
      hint: "关闭签到与模拟登录定时策略（可还原恢复）",
      icon: lt ? /* @__PURE__ */ s.jsx(lt, { className: "h-3.5 w-3.5" }) : null,
      danger: !0,
      disabled: be.length === 0,
      onSelect: () => Xr(be, () => ({ signin: !1, login: !1 }))
    }
  ], Jr = (p, w) => /* @__PURE__ */ s.jsxs(
    "div",
    {
      className: "rounded-[10px] bg-[var(--bg-surface)] border border-[var(--border-subtle)] overflow-hidden min-w-0",
      children: [
        /* @__PURE__ */ s.jsxs(
          "div",
          {
            className: "grid items-center gap-1.5 px-2.5 py-1.5 bg-[var(--surface-recessed)] border-b border-[var(--border-subtle)] text-[11px] font-medium text-[var(--fg-muted)]",
            style: uc,
            children: [
              /* @__PURE__ */ s.jsx("span", { children: "站点" }),
              /* @__PURE__ */ s.jsx("span", { children: "策略" }),
              /* @__PURE__ */ s.jsx("span", { className: "text-right", children: "今日状态" }),
              /* @__PURE__ */ s.jsx("span", { className: "sr-only", children: "执行" })
            ]
          }
        ),
        /* @__PURE__ */ s.jsx("div", { children: p.map((y, M) => {
          const U = Mn(y.id, ge), re = Mn(y.id, Dt), _e = U.signin !== re.signin || U.login !== re.login, b = y.site_today || wt, Q = y.latest_signin, ne = y.latest_login, he = !!(Q && Q.signed_date === b), Se = !!(ne && ne.signed_date === b), Ie = yf(y, wt, U, _e), Gt = gf(y.domain), Xt = An === `${y.id}:signin`, br = An === `${y.id}:login`, hn = Xt || br, ae = An !== null && !hn, Xn = U.signin ? "signin" : U.login ? "login" : "signin", hr = Xn === "login" ? ne : Q, el = Xn === "login" ? Se : he, Ft = $s(y), tl = Xn === "login" ? Ft ? "API 校验" : "模拟登录" : "签到", gr = Qr === y.id, nl = Ie.tone === "ok" ? "text-[var(--status-ok)]" : Ie.tone === "info" ? "text-[var(--status-info)]" : Ie.tone === "warn" ? "text-[var(--status-warn)]" : Ie.tone === "err" ? "text-[var(--status-err)]" : "text-[var(--fg-muted)]";
          return /* @__PURE__ */ s.jsxs(
            "div",
            {
              className: M > 0 ? "border-t border-[var(--border-subtle)]" : void 0,
              children: [
                /* @__PURE__ */ s.jsxs(
                  "div",
                  {
                    className: `group grid items-center gap-1.5 px-2.5 min-h-[36px] py-1 transition-colors hover:bg-[var(--tile-bg)] ${y.enabled ? "" : "opacity-50"} ${_e ? "bg-[var(--accent-soft)]" : ""}`,
                    style: uc,
                    children: [
                      /* @__PURE__ */ s.jsxs("div", { className: "flex items-center gap-1.5 min-w-0", children: [
                        Yi(Ie.dot),
                        /* @__PURE__ */ s.jsxs("div", { className: "flex items-baseline gap-1.5 min-w-0 flex-1", children: [
                          /* @__PURE__ */ s.jsx(
                            "span",
                            {
                              className: "text-[13px] font-medium text-[var(--fg-primary)] truncate mp-privacy shrink-0",
                              style: { maxWidth: "62%" },
                              title: y.name,
                              children: y.name
                            }
                          ),
                          Gt && /* @__PURE__ */ s.jsx(
                            "span",
                            {
                              className: "font-mono text-[11px] text-[var(--fg-muted)] truncate mp-privacy min-w-0",
                              title: y.domain,
                              children: Gt
                            }
                          )
                        ] })
                      ] }),
                      /* @__PURE__ */ s.jsxs("div", { className: "inline-flex items-center gap-1 shrink-0", children: [
                        /* @__PURE__ */ s.jsx(
                          "button",
                          {
                            type: "button",
                            disabled: !y.enabled,
                            "aria-pressed": U.signin,
                            "aria-label": `切换 ${y.name} 自动签到策略`,
                            title: U.signin ? "每日自动签到：已开启（点击关闭）" : "每日自动签到：未开启（点击开启）",
                            onClick: () => pr(y.id, "signin"),
                            style: U.signin ? { borderColor: "color-mix(in srgb, var(--status-ok) 38%, transparent)" } : void 0,
                            className: `h-6 px-2 rounded-md border text-[11px] leading-none transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${U.signin ? "bg-[var(--status-ok-soft)] text-[var(--status-ok)] font-medium" : "bg-transparent text-[var(--fg-muted)] border-[var(--border-hairline)] hover:text-[var(--fg-primary)] hover:border-[var(--border-strong)]"}`,
                            children: "签"
                          }
                        ),
                        /* @__PURE__ */ s.jsx(
                          "button",
                          {
                            type: "button",
                            disabled: !y.enabled,
                            "aria-pressed": U.login,
                            "aria-label": Ft ? `切换 ${y.name} API 连通校验策略` : `切换 ${y.name} 模拟登录策略`,
                            title: Ft ? U.login ? `每日 API 连通校验（${(y.schema || "").trim().toLowerCase() === "mtorrent" ? "POST /member/profile" : "GET /profile"}，仅用 API Key）：已开启（点击关闭）` : `每日 API 连通校验（${(y.schema || "").trim().toLowerCase() === "mtorrent" ? "POST /member/profile" : "GET /profile"}，仅用 API Key）：未开启（点击开启）` : U.login ? "每日模拟登录：已开启（点击关闭）" : "每日模拟登录：未开启（点击开启）",
                            onClick: () => pr(y.id, "login"),
                            style: U.login ? { borderColor: "color-mix(in srgb, var(--status-info) 38%, transparent)" } : void 0,
                            className: `h-6 px-2 rounded-md border text-[11px] leading-none transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${U.login ? "bg-[var(--status-info-soft)] text-[var(--status-info)] font-medium" : "bg-transparent text-[var(--fg-muted)] border-[var(--border-hairline)] hover:text-[var(--fg-primary)] hover:border-[var(--border-strong)]"}`,
                            children: "登"
                          }
                        )
                      ] }),
                      /* @__PURE__ */ s.jsx("div", { className: "flex items-center justify-end min-w-0", children: Ie.mode === "captcha_action" ? /* @__PURE__ */ s.jsx(
                        "button",
                        {
                          type: "button",
                          disabled: !y.enabled,
                          title: `${Ie.tooltip}
点击切换为「仅模拟登录保活」草稿`,
                          "aria-label": `将 ${y.name} 从签到切换为模拟登录保活`,
                          onClick: () => mn(y.id, y.name),
                          style: { borderColor: "color-mix(in srgb, var(--status-warn) 38%, transparent)" },
                          className: "h-6 px-2 rounded-md border bg-[var(--status-warn-soft)] text-[var(--status-warn)] text-[11px] font-medium leading-none whitespace-nowrap transition-colors hover:bg-[var(--tile-hover-bg)] cursor-pointer disabled:opacity-40",
                          children: Ie.text
                        }
                      ) : /* @__PURE__ */ s.jsx(
                        "button",
                        {
                          type: "button",
                          "aria-expanded": gr,
                          title: `${Ie.tooltip}
点击展开/收起详情与分项执行`,
                          onClick: () => Kr(gr ? null : y.id),
                          className: `max-w-full text-right text-[11px] leading-4 tabular-nums truncate rounded-md px-1 py-0.5 transition-colors hover:bg-[var(--tile-hover-bg)] cursor-pointer focus-visible:outline-none ${nl}`,
                          children: Ie.text
                        }
                      ) }),
                      /* @__PURE__ */ s.jsx("div", { className: "flex items-center justify-end", children: /* @__PURE__ */ s.jsx(
                        "button",
                        {
                          type: "button",
                          disabled: !y.enabled || Pt || ae || hn,
                          "aria-label": `立即执行 ${y.name} ${tl}`,
                          title: `立即执行 ${y.name}（${tl}）；点击状态文字可展开「仅签 / 仅登」`,
                          onClick: () => void Hn(y.id, y.name, Xn),
                          className: `mp-touch-target w-6 h-6 rounded-md inline-flex items-center justify-center text-[var(--fg-muted)] hover:bg-[var(--tile-hover-bg)] hover:text-[var(--fg-primary)] transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${hn ? "opacity-100" : "opacity-40 group-hover:opacity-100 group-focus-within:opacity-100 focus-visible:opacity-100"}`,
                          children: hn ? ye && /* @__PURE__ */ s.jsx(ye, { className: "h-3 w-3 animate-spin" }) : el && Ar(hr == null ? void 0 : hr.status) ? Me && /* @__PURE__ */ s.jsx(Me, { className: "h-3 w-3" }) : G && /* @__PURE__ */ s.jsx(G, { className: "h-3 w-3" })
                        }
                      ) })
                    ]
                  }
                ),
                gr && /* @__PURE__ */ s.jsxs("div", { className: "bg-[var(--surface-recessed)] border-t border-[var(--border-subtle)] px-2.5 py-2 space-y-1.5", children: [
                  /* @__PURE__ */ s.jsxs("div", { className: "flex items-start gap-1.5 min-w-0 text-[11px] leading-4", children: [
                    /* @__PURE__ */ s.jsx("span", { className: "mt-0.5 shrink-0", children: qr(Q, he) }),
                    /* @__PURE__ */ s.jsx("span", { className: "text-[var(--fg-muted)] shrink-0", children: "签到" }),
                    /* @__PURE__ */ s.jsx("span", { className: "text-[var(--fg-secondary)] break-words min-w-0 flex-1", children: Q ? Q.message : U.signin ? "待今日执行" : "未启用定时" }),
                    (Q == null ? void 0 : Q.updated_at) && /* @__PURE__ */ s.jsx("span", { className: "font-mono tabular-nums text-[var(--fg-muted)] shrink-0", children: he ? cn(Q.updated_at) : `${Q.signed_date} ${cn(Q.updated_at)}` })
                  ] }),
                  /* @__PURE__ */ s.jsxs("div", { className: "flex items-start gap-1.5 min-w-0 text-[11px] leading-4", children: [
                    /* @__PURE__ */ s.jsx("span", { className: "mt-0.5 shrink-0", children: qr(ne, Se) }),
                    /* @__PURE__ */ s.jsx("span", { className: "text-[var(--fg-muted)] shrink-0", children: Ft ? "校验" : "保活" }),
                    /* @__PURE__ */ s.jsx("span", { className: "text-[var(--fg-secondary)] break-words min-w-0 flex-1", children: ne ? ne.message : U.login ? "待今日执行" : "未启用定时" }),
                    (ne == null ? void 0 : ne.updated_at) && /* @__PURE__ */ s.jsx("span", { className: "font-mono tabular-nums text-[var(--fg-muted)] shrink-0", children: Se ? cn(ne.updated_at) : `${ne.signed_date} ${cn(ne.updated_at)}` })
                  ] }),
                  /* @__PURE__ */ s.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-[var(--border-subtle)]", children: [
                    /* @__PURE__ */ s.jsx("span", { className: "text-[11px] font-mono text-[var(--fg-muted)] truncate mp-privacy", children: y.domain }),
                    /* @__PURE__ */ s.jsxs("div", { className: "flex items-center gap-1.5 shrink-0", children: [
                      (Q == null ? void 0 : Q.status) === "captcha_required" && (U.signin || !U.login) && /* @__PURE__ */ s.jsx(
                        "button",
                        {
                          type: "button",
                          disabled: !y.enabled,
                          onClick: () => mn(y.id, y.name),
                          className: "h-6 px-2 rounded-md bg-[var(--status-warn-soft)] text-[var(--status-warn)] text-[11px] font-medium hover:bg-[var(--tile-hover-bg)] transition-colors cursor-pointer disabled:opacity-40",
                          children: "切保活"
                        }
                      ),
                      /* @__PURE__ */ s.jsxs(
                        "button",
                        {
                          type: "button",
                          disabled: !y.enabled || Pt || ae || Xt,
                          "aria-label": `立即执行 ${y.name} 单站签到`,
                          onClick: () => void Hn(y.id, y.name, "signin"),
                          className: "inline-flex items-center gap-1 h-6 px-2 rounded-md bg-[var(--tile-bg)] text-[var(--fg-secondary)] text-[11px] font-medium hover:bg-[var(--tile-hover-bg)] hover:text-[var(--fg-primary)] transition-colors cursor-pointer disabled:opacity-40",
                          children: [
                            G && /* @__PURE__ */ s.jsx(G, { className: "h-3 w-3 shrink-0" }),
                            /* @__PURE__ */ s.jsx("span", { children: Xt ? "签到中..." : "仅签" })
                          ]
                        }
                      ),
                      /* @__PURE__ */ s.jsxs(
                        "button",
                        {
                          type: "button",
                          disabled: !y.enabled || Pt || ae || br,
                          "aria-label": Ft ? `立即执行 ${y.name} API 连通校验` : `立即执行 ${y.name} 模拟登录`,
                          title: Ft ? `立即执行只读 API 连通性校验（${(y.schema || "").trim().toLowerCase() === "mtorrent" ? "POST /member/profile" : "GET /profile"}）` : void 0,
                          onClick: () => void Hn(y.id, y.name, "login"),
                          className: "inline-flex items-center gap-1 h-6 px-2 rounded-md bg-[var(--tile-bg)] text-[var(--fg-secondary)] text-[11px] font-medium hover:bg-[var(--tile-hover-bg)] hover:text-[var(--fg-primary)] transition-colors cursor-pointer disabled:opacity-40",
                          children: [
                            D && /* @__PURE__ */ s.jsx(D, { className: "h-3 w-3 shrink-0" }),
                            /* @__PURE__ */ s.jsx("span", { children: br ? Ft ? "校验中..." : "保活中..." : Ft ? "校验" : "仅登" })
                          ]
                        }
                      )
                    ] })
                  ] })
                ] })
              ]
            },
            y.id
          );
        }) })
      ]
    },
    `ops-panel-${w}`
  ), mr = Math.ceil(be.length / 2), Wl = be.slice(0, mr), Kn = be.slice(mr);
  return /* @__PURE__ */ s.jsxs("div", { className: "space-y-3", children: [
    /* @__PURE__ */ s.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-2", children: [
      /* @__PURE__ */ s.jsx(R, { value: se, onValueChange: me, options: en, size: "sm" }),
      /* @__PURE__ */ s.jsxs("div", { className: "flex items-center gap-1.5 shrink-0", children: [
        /* @__PURE__ */ s.jsxs(Re, { variant: "secondary", size: "sm", onClick: () => void ct(), disabled: ue || Pt, children: [
          ye && /* @__PURE__ */ s.jsx(ye, { className: "h-3.5 w-3.5" }),
          "刷新"
        ] }),
        /* @__PURE__ */ s.jsxs(
          Re,
          {
            variant: "primary",
            size: "sm",
            loading: Et === "auto",
            disabled: ue || Pt && Et !== "auto",
            onClick: () => void Vn("auto", !1),
            children: [
              G && /* @__PURE__ */ s.jsx(G, { className: "h-3.5 w-3.5" }),
              Et === "auto" ? "执行中..." : "执行全部"
            ]
          }
        ),
        /* @__PURE__ */ s.jsx(
          fc,
          {
            ui: d,
            label: Et && Et !== "auto" ? "执行中..." : "分项",
            chevronIcon: H ? /* @__PURE__ */ s.jsx(H, { className: "h-3.5 w-3.5 text-[var(--fg-muted)]" }) : null,
            variant: "secondary",
            size: "sm",
            loading: Et !== null && Et !== "auto",
            disabled: ue || Pt,
            items: qi
          }
        )
      ] })
    ] }),
    (Z == null ? void 0 : Z.sites_error) && /* @__PURE__ */ s.jsxs(_t, { tone: "warn", children: [
      "读取宿主站点列表失败（请确认已授予「读取站点脱敏列表」与「代表站点发起受控请求」权限）：",
      Z.sites_error
    ] }),
    se === "board" && /* @__PURE__ */ s.jsxs("div", { className: "space-y-3", children: [
      /* @__PURE__ */ s.jsx("div", { className: "flex flex-wrap items-center justify-between gap-2", children: ue ? fe ? /* @__PURE__ */ s.jsx(fe, { className: "h-7 w-full" }) : /* @__PURE__ */ s.jsx("div", { className: "h-7 flex items-center text-xs text-[var(--fg-muted)]", children: "加载概览中..." }) : /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
        /* @__PURE__ */ s.jsx("div", { className: "flex flex-wrap items-center gap-1 min-w-0", children: Bl.map((p) => {
          const w = bt === p.value, y = p.numTone === "ok" ? "text-[var(--status-ok)]" : p.numTone === "info" ? "text-[var(--status-info)]" : p.numTone === "warn" ? "text-[var(--status-warn)]" : p.numTone === "err" ? "text-[var(--status-err)]" : "text-[var(--fg-primary)]";
          return /* @__PURE__ */ s.jsxs(
            "button",
            {
              type: "button",
              title: p.title,
              "aria-pressed": w,
              onClick: () => Gi(
                p.value === "all" || w ? "all" : p.value
              ),
              className: `inline-flex items-center gap-1.5 h-7 px-2 rounded-md border text-[11px] whitespace-nowrap transition-colors cursor-pointer ${w ? "bg-[var(--tile-hover-bg)] border-[var(--border-strong)] text-[var(--fg-primary)] font-medium" : "bg-[var(--bg-surface)] border-transparent text-[var(--fg-secondary)] hover:bg-[var(--tile-bg)] hover:text-[var(--fg-primary)]"}`,
              children: [
                /* @__PURE__ */ s.jsx("span", { children: p.label }),
                /* @__PURE__ */ s.jsx("span", { className: `font-semibold tabular-nums ${y}`, children: p.count })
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
              value: Un,
              onValueChange: pn,
              placeholder: "搜索站名或域名 (/)"
            }
          ) : /* @__PURE__ */ s.jsx(
            xe,
            {
              value: Un,
              onChange: (p) => pn(p.target.value),
              placeholder: "搜索站名或域名 (/)"
            }
          ) }),
          be.length > 0 && /* @__PURE__ */ s.jsx(
            fc,
            {
              ui: d,
              label: "批量策略",
              icon: q ? /* @__PURE__ */ s.jsx(q, { className: "h-3.5 w-3.5" }) : null,
              chevronIcon: H ? /* @__PURE__ */ s.jsx(H, { className: "h-3.5 w-3.5 text-[var(--fg-muted)]" }) : null,
              variant: "secondary",
              size: "sm",
              items: Te
            }
          )
        ] })
      ] }) }),
      ue ? /* @__PURE__ */ s.jsx("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-3", children: [0, 1].map((p) => /* @__PURE__ */ s.jsx(
        "div",
        {
          className: "rounded-[10px] bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-2.5 space-y-2",
          children: fe ? /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
            /* @__PURE__ */ s.jsx(fe, { className: "h-6 w-full" }),
            /* @__PURE__ */ s.jsx(fe, { className: "h-7 w-full" }),
            /* @__PURE__ */ s.jsx(fe, { className: "h-7 w-full" }),
            /* @__PURE__ */ s.jsx(fe, { className: "h-7 w-full" }),
            /* @__PURE__ */ s.jsx(fe, { className: "h-7 w-full" }),
            /* @__PURE__ */ s.jsx(fe, { className: "h-7 w-full" })
          ] }) : /* @__PURE__ */ s.jsx("div", { className: "py-6 text-center text-xs text-[var(--fg-muted)]", children: "加载站点中..." })
        },
        `skel-col-${p}`
      )) }) : be.length === 0 ? /* @__PURE__ */ s.jsx(Je, { padding: "md", children: /* @__PURE__ */ s.jsx(
        Ge,
        {
          title: He.length === 0 ? "暂无私站可管理" : "没有符合筛选条件的站点",
          description: He.length === 0 ? "请先在「站点管理」中添加并启用 PT 站点，并确保为本插件授予 site:read 与 site:fetch 权限。" : "可清空搜索词或点击上方「全部」胶囊恢复完整列表。"
        }
      ) }) : be.length === 1 ? /* @__PURE__ */ s.jsx("div", { className: "grid grid-cols-1 gap-3", children: Jr(be, 0) }) : /* @__PURE__ */ s.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-3 items-start", children: [
        Jr(Wl, 0),
        Kn.length > 0 && Jr(Kn, 1)
      ] })
    ] }),
    se === "config" && /* @__PURE__ */ s.jsxs("div", { className: "space-y-3", children: [
      /* @__PURE__ */ s.jsxs(Je, { padding: "none", className: "p-3 space-y-3", children: [
        /* @__PURE__ */ s.jsx(
          h,
          {
            title: "调度与执行策略",
            description: "配置每日定时、通知与请求参数；单站「签 / 登」策略可在「签到看板」直接切换",
            actions: /* @__PURE__ */ s.jsx(Fe, { tone: ge.enabled ? "ok" : "neutral", children: ge.enabled ? `定时开启 · ${ge.cron}` : "定时未启用" })
          }
        ),
        /* @__PURE__ */ s.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-2", children: [
          /* @__PURE__ */ s.jsx(
            K,
            {
              title: "启用每日定时任务",
              description: "按下方 5 段 Cron 自动执行已勾选的签到与模拟登录",
              control: /* @__PURE__ */ s.jsx(
                Ve,
                {
                  checked: ge.enabled,
                  onCheckedChange: (p) => Oe((w) => ({ ...w, enabled: p }))
                }
              )
            }
          ),
          /* @__PURE__ */ s.jsx(
            K,
            {
              title: "跳过今日已完成动作",
              description: "同一天内已成功签到或已模拟登录的对应动作自动跳过",
              control: /* @__PURE__ */ s.jsx(
                Ve,
                {
                  checked: ge.skip_signed_today,
                  onCheckedChange: (p) => Oe((w) => ({ ...w, skip_signed_today: p }))
                }
              )
            }
          ),
          /* @__PURE__ */ s.jsx(
            K,
            {
              title: "推送执行汇总通知",
              description: "批量任务完成后推送签到、验证码提醒与模拟登录汇总",
              control: /* @__PURE__ */ s.jsx(
                Ve,
                {
                  checked: ge.notify,
                  onCheckedChange: (p) => Oe((w) => ({ ...w, notify: p }))
                }
              )
            }
          ),
          /* @__PURE__ */ s.jsx(
            K,
            {
              title: "仅异常/失效时通知",
              description: "全部正常时静默，仅失败、Cookie / API Key 失效或需验证码时告警",
              control: /* @__PURE__ */ s.jsx(
                Ve,
                {
                  checked: ge.notify_on_failure_only,
                  onCheckedChange: (p) => Oe((w) => ({ ...w, notify_on_failure_only: p }))
                }
              )
            }
          )
        ] }),
        /* @__PURE__ */ s.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-3", children: [
          /* @__PURE__ */ s.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ s.jsxs("div", { children: [
              /* @__PURE__ */ s.jsx(J, { children: "定时 Cron（5 段）" }),
              /* @__PURE__ */ s.jsx(
                xe,
                {
                  value: ge.cron,
                  onChange: (p) => Oe((w) => ({ ...w, cron: p.target.value })),
                  placeholder: "0 8 * * *",
                  className: "font-mono"
                }
              )
            ] }),
            /* @__PURE__ */ s.jsx("div", { className: "flex flex-wrap gap-1", children: uf.map((p) => /* @__PURE__ */ s.jsx(
              te,
              {
                size: "sm",
                selected: ge.cron === p.value,
                onClick: () => Oe((w) => ({ ...w, cron: p.value })),
                children: p.label
              },
              p.value
            )) })
          ] }),
          /* @__PURE__ */ s.jsxs("div", { children: [
            /* @__PURE__ */ s.jsx(J, { children: "未单独配置站点的默认策略" }),
            /* @__PURE__ */ s.jsx(
              yt,
              {
                value: ge.site_mode,
                onValueChange: (p) => Oe((w) => ({ ...w, site_mode: p })),
                options: [
                  { value: "all", label: "新站点默认启用签到" },
                  { value: "include", label: "仅下方选中站点默认签到" },
                  { value: "exclude", label: "排除下方选中站点" }
                ]
              }
            )
          ] }),
          /* @__PURE__ */ s.jsxs("div", { children: [
            /* @__PURE__ */ s.jsx(J, { children: "并发数（1–4）" }),
            /* @__PURE__ */ s.jsx(
              at,
              {
                value: ge.concurrency,
                min: 1,
                max: 4,
                onValueChange: (p) => Oe((w) => ({ ...w, concurrency: p }))
              }
            )
          ] }),
          /* @__PURE__ */ s.jsxs("div", { children: [
            /* @__PURE__ */ s.jsx(J, { children: "失败重试次数（0–3）" }),
            /* @__PURE__ */ s.jsx(
              at,
              {
                value: ge.retry_count,
                min: 0,
                max: 3,
                onValueChange: (p) => Oe((w) => ({ ...w, retry_count: p }))
              }
            )
          ] }),
          /* @__PURE__ */ s.jsxs("div", { children: [
            /* @__PURE__ */ s.jsx(J, { children: "站间最小延迟（秒）" }),
            /* @__PURE__ */ s.jsx(
              at,
              {
                value: ge.delay_min_sec,
                min: 0,
                max: 30,
                onValueChange: (p) => Oe((w) => ({ ...w, delay_min_sec: p }))
              }
            )
          ] }),
          /* @__PURE__ */ s.jsxs("div", { children: [
            /* @__PURE__ */ s.jsx(J, { children: "单站超时（5–30 秒）" }),
            /* @__PURE__ */ s.jsx(
              at,
              {
                value: ge.timeout_sec,
                min: 5,
                max: 30,
                onValueChange: (p) => Oe((w) => ({ ...w, timeout_sec: p }))
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ s.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-3 items-center", children: [
          /* @__PURE__ */ s.jsx(
            K,
            {
              title: "启用图形验证码 OCR",
              description: "带「OCR 验证码流程」的自定义规则遇到图形验证码时，调用 OCR 服务识别后提交",
              control: /* @__PURE__ */ s.jsx(
                Ve,
                {
                  checked: ge.ocr_enabled,
                  onCheckedChange: (p) => Oe((w) => ({ ...w, ocr_enabled: p }))
                }
              )
            }
          ),
          /* @__PURE__ */ s.jsxs("div", { children: [
            /* @__PURE__ */ s.jsx(J, { children: "OCR 服务地址（moviepilot-ocr）" }),
            /* @__PURE__ */ s.jsx(
              xe,
              {
                value: ge.ocr_host,
                onChange: (p) => Oe((w) => ({ ...w, ocr_host: p.target.value })),
                placeholder: "http://127.0.0.1:39899",
                className: "font-mono"
              }
            )
          ] })
        ] }),
        ge.site_mode !== "all" && /* @__PURE__ */ s.jsxs(k, { padding: "xs", className: "space-y-1.5", children: [
          /* @__PURE__ */ s.jsxs(J, { className: "mb-0", children: [
            ge.site_mode === "include" ? "默认参与签到的站点" : "默认排除签到的站点",
            "（已选",
            " ",
            /* @__PURE__ */ s.jsx("span", { className: "tabular-nums", children: ge.selected_sites.length }),
            " 个；看板中单独切换的策略优先）"
          ] }),
          /* @__PURE__ */ s.jsx("div", { className: "flex flex-wrap gap-1.5", children: He.map((p) => {
            const w = ge.selected_sites.includes(p.id);
            return /* @__PURE__ */ s.jsx(te, { size: "sm", selected: w, onClick: () => Qn(p.id), children: /* @__PURE__ */ s.jsx("span", { className: "mp-privacy", children: p.name }) }, p.id);
          }) })
        ] })
      ] }),
      /* @__PURE__ */ s.jsxs(Je, { padding: "none", className: "p-3 space-y-3", children: [
        /* @__PURE__ */ s.jsx(
          h,
          {
            title: "自定义站点签到规则（可选）",
            description: "默认自动适配标准直签、两步表单、首页发现、JSON 响应与 GBK/Big5 编码；非标准端点按站补充",
            actions: /* @__PURE__ */ s.jsxs(Re, { variant: "secondary", size: "sm", onClick: Xi, children: [
              oe && /* @__PURE__ */ s.jsx(oe, { className: "h-3.5 w-3.5" }),
              "新增规则"
            ] })
          }
        ),
        fn.length === 0 ? /* @__PURE__ */ s.jsx(_t, { tone: "neutral", children: "当前未配置自定义规则；带图形验证码或无签到入口的站点可在「签到看板」关闭「签」并开启「登」保活。" }) : /* @__PURE__ */ s.jsx("div", { className: "space-y-2", children: fn.map((p, w) => /* @__PURE__ */ s.jsxs(k, { padding: "xs", className: "space-y-2", children: [
          /* @__PURE__ */ s.jsxs("div", { className: "flex items-center justify-between gap-2", children: [
            /* @__PURE__ */ s.jsxs("span", { className: "text-xs font-medium text-[var(--fg-secondary)] tabular-nums", children: [
              "规则 #",
              w + 1
            ] }),
            /* @__PURE__ */ s.jsx(
              Re,
              {
                variant: "ghost",
                size: "icon-xs",
                className: "mp-touch-target text-[var(--fg-muted)] hover:text-[var(--status-err)]",
                "aria-label": `删除自定义规则 #${w + 1}`,
                onClick: () => Hl(p.uid),
                children: lt && /* @__PURE__ */ s.jsx(lt, { className: "h-3.5 w-3.5" })
              }
            )
          ] }),
          /* @__PURE__ */ s.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-4 gap-2", children: [
            /* @__PURE__ */ s.jsxs("div", { children: [
              /* @__PURE__ */ s.jsx(J, { children: "绑定站点" }),
              /* @__PURE__ */ s.jsx(
                yt,
                {
                  value: p.site_id ? String(p.site_id) : "",
                  onValueChange: (y) => {
                    if (!y) {
                      Pe(p.uid, { site_id: void 0 });
                      return;
                    }
                    const M = Number(y), U = He.find((re) => re.id === M);
                    Pe(p.uid, {
                      site_id: M,
                      domain: U ? U.domain : p.domain
                    });
                  },
                  options: Vl
                }
              )
            ] }),
            /* @__PURE__ */ s.jsxs("div", { children: [
              /* @__PURE__ */ s.jsx(J, { children: "匹配域名" }),
              /* @__PURE__ */ s.jsx(
                xe,
                {
                  value: p.domain,
                  onChange: (y) => Pe(p.uid, { domain: y.target.value }),
                  placeholder: "site.example.com",
                  className: "font-mono mp-privacy"
                }
              )
            ] }),
            /* @__PURE__ */ s.jsxs("div", { children: [
              /* @__PURE__ */ s.jsx(J, { children: "请求模式" }),
              /* @__PURE__ */ s.jsx(
                yt,
                {
                  value: p.step_mode,
                  onValueChange: (y) => Pe(p.uid, { step_mode: y === "form" ? "form" : "direct" }),
                  options: [
                    { value: "direct", label: "直接请求（GET / POST）" },
                    { value: "form", label: "两步表单（先 GET 再提交）" }
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ s.jsxs("div", { children: [
              /* @__PURE__ */ s.jsx(J, { children: "HTTP 方法" }),
              /* @__PURE__ */ s.jsx(
                yt,
                {
                  value: p.method,
                  onValueChange: (y) => Pe(p.uid, { method: y }),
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
              /* @__PURE__ */ s.jsx(J, { children: "相对签到路径（须以 / 开头）" }),
              /* @__PURE__ */ s.jsx(
                xe,
                {
                  value: p.path,
                  onChange: (y) => Pe(p.uid, { path: y.target.value }),
                  placeholder: "/attendance.php 或 /api/signin",
                  className: "font-mono"
                }
              )
            ] }),
            /* @__PURE__ */ s.jsxs("div", { children: [
              /* @__PURE__ */ s.jsx(J, { children: "Content-Type（可选）" }),
              /* @__PURE__ */ s.jsx(
                yt,
                {
                  value: p.content_type,
                  onValueChange: (y) => Pe(p.uid, { content_type: y }),
                  options: af
                }
              )
            ] }),
            /* @__PURE__ */ s.jsxs("div", { children: [
              /* @__PURE__ */ s.jsx(J, { children: "POST Body（可选）" }),
              /* @__PURE__ */ s.jsx(
                xe,
                {
                  value: p.body,
                  onChange: (y) => Pe(p.uid, { body: y.target.value }),
                  placeholder: 'action=sign 或 {"ok":true}',
                  className: "font-mono"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ s.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-2", children: [
            /* @__PURE__ */ s.jsxs("div", { children: [
              /* @__PURE__ */ s.jsx(J, { children: "成功关键字（逗号分隔）" }),
              /* @__PURE__ */ s.jsx(
                xe,
                {
                  value: p.success_text,
                  onChange: (y) => Pe(p.uid, { success_text: y.target.value }),
                  placeholder: "签到成功, success"
                }
              )
            ] }),
            /* @__PURE__ */ s.jsxs("div", { children: [
              /* @__PURE__ */ s.jsx(J, { children: "已签关键字（逗号分隔）" }),
              /* @__PURE__ */ s.jsx(
                xe,
                {
                  value: p.already_text,
                  onChange: (y) => Pe(p.uid, { already_text: y.target.value }),
                  placeholder: "已经签到, already"
                }
              )
            ] }),
            /* @__PURE__ */ s.jsxs("div", { children: [
              /* @__PURE__ */ s.jsx(J, { children: "失败关键字（逗号分隔）" }),
              /* @__PURE__ */ s.jsx(
                xe,
                {
                  value: p.fail_text,
                  onChange: (y) => Pe(p.uid, { fail_text: y.target.value }),
                  placeholder: "签到失败, error"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ s.jsxs("div", { children: [
            /* @__PURE__ */ s.jsx(J, { children: "自定义非敏感请求头（可选，每行一条 Key: Value，自动过滤 Cookie/UA/Host/Authorization/X-API-Key）" }),
            xt ? /* @__PURE__ */ s.jsx(
              xt,
              {
                rows: 2,
                value: p.headers_text,
                onChange: (y) => Pe(p.uid, { headers_text: y.target.value }),
                placeholder: "X-Requested-With: XMLHttpRequest",
                className: "font-mono text-xs"
              }
            ) : /* @__PURE__ */ s.jsx(
              xe,
              {
                value: p.headers_text,
                onChange: (y) => Pe(p.uid, { headers_text: y.target.value }),
                placeholder: "X-Requested-With: XMLHttpRequest",
                className: "font-mono"
              }
            )
          ] }),
          /* @__PURE__ */ s.jsxs("div", { className: "space-y-2 border-t border-[var(--border-subtle)] pt-2", children: [
            /* @__PURE__ */ s.jsx(
              K,
              {
                title: "图形验证码 OCR 流程（可选）",
                description: "启用后按「取 imagehash → 下载验证码图 → OCR → 按模板提交」执行；需在上方开启「启用图形验证码 OCR」",
                control: /* @__PURE__ */ s.jsx(
                  Ve,
                  {
                    checked: p.ocr_flow_enabled,
                    onCheckedChange: (y) => Pe(p.uid, { ocr_flow_enabled: y })
                  }
                )
              }
            ),
            p.ocr_flow_enabled && /* @__PURE__ */ s.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-2", children: [
              /* @__PURE__ */ s.jsxs("div", { children: [
                /* @__PURE__ */ s.jsx(J, { children: "取 imagehash 路径（须以 / 开头）" }),
                /* @__PURE__ */ s.jsx(
                  xe,
                  {
                    value: p.ocr_code_path,
                    onChange: (y) => Pe(p.uid, { ocr_code_path: y.target.value }),
                    placeholder: "/image_code_ajax.php",
                    className: "font-mono"
                  }
                )
              ] }),
              /* @__PURE__ */ s.jsxs("div", { children: [
                /* @__PURE__ */ s.jsx(J, { children: "取 imagehash Body（可选）" }),
                /* @__PURE__ */ s.jsx(
                  xe,
                  {
                    value: p.ocr_code_body,
                    onChange: (y) => Pe(p.uid, { ocr_code_body: y.target.value }),
                    placeholder: "action=new",
                    className: "font-mono"
                  }
                )
              ] }),
              /* @__PURE__ */ s.jsxs("div", { children: [
                /* @__PURE__ */ s.jsx(J, { children: "imagehash 字段名（默认 code）" }),
                /* @__PURE__ */ s.jsx(
                  xe,
                  {
                    value: p.ocr_code_field,
                    onChange: (y) => Pe(p.uid, { ocr_code_field: y.target.value }),
                    placeholder: "code",
                    className: "font-mono"
                  }
                )
              ] }),
              /* @__PURE__ */ s.jsxs("div", { children: [
                /* @__PURE__ */ s.jsxs(J, { children: [
                  "验证码图片路径（可含 ",
                  "{imagehash}",
                  "）"
                ] }),
                /* @__PURE__ */ s.jsx(
                  xe,
                  {
                    value: p.ocr_image_path,
                    onChange: (y) => Pe(p.uid, { ocr_image_path: y.target.value }),
                    placeholder: "/image.php?action=regimage&imagehash={imagehash}",
                    className: "font-mono"
                  }
                )
              ] }),
              /* @__PURE__ */ s.jsxs("div", { children: [
                /* @__PURE__ */ s.jsx(J, { children: "提交路径（留空用上方签到路径）" }),
                /* @__PURE__ */ s.jsx(
                  xe,
                  {
                    value: p.ocr_submit_path,
                    onChange: (y) => Pe(p.uid, { ocr_submit_path: y.target.value }),
                    placeholder: "/showup.php",
                    className: "font-mono"
                  }
                )
              ] }),
              /* @__PURE__ */ s.jsxs("div", { children: [
                /* @__PURE__ */ s.jsxs(J, { children: [
                  "提交 Body 模板（可含 ",
                  "{imagehash}",
                  " / ",
                  "{imagestring}",
                  "）"
                ] }),
                /* @__PURE__ */ s.jsx(
                  xe,
                  {
                    value: p.ocr_submit_body,
                    onChange: (y) => Pe(p.uid, { ocr_submit_body: y.target.value }),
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
    se === "history" && /* @__PURE__ */ s.jsxs(Je, { padding: "none", className: "p-3 space-y-3", children: [
      /* @__PURE__ */ s.jsx(
        h,
        {
          title: "最近执行记录",
          description: "区分展示「签到」「模拟登录」与「需验证码」状态及单站耗时明细",
          actions: /* @__PURE__ */ s.jsxs("div", { className: "flex flex-wrap items-center gap-1.5", children: [
            /* @__PURE__ */ s.jsxs("div", { className: "flex items-center gap-1", children: [
              /* @__PURE__ */ s.jsx(
                te,
                {
                  size: "sm",
                  selected: Bn === "all",
                  onClick: () => Wr("all"),
                  children: "全部记录"
                }
              ),
              /* @__PURE__ */ s.jsx(
                te,
                {
                  size: "sm",
                  selected: Bn === "attention",
                  onClick: () => Wr("attention"),
                  children: "仅需关注"
                }
              )
            ] }),
            (((Zr = Z == null ? void 0 : Z.history) == null ? void 0 : Zr.length) || 0) > 0 && /* @__PURE__ */ s.jsx(
              Re,
              {
                variant: "ghost",
                size: "sm",
                onClick: () => {
                  A || z ? Fn(!0) : fr();
                },
                children: "清空记录"
              }
            )
          ] })
        }
      ),
      Ul.length ? /* @__PURE__ */ s.jsx("div", { className: "space-y-1.5", children: Ul.map((p, w) => {
        const y = Dl ? Dl === p.run_id : w === 0, M = p.results || [], U = (p.logged_in_count || 0) + (p.visited_count || 0), re = p.captcha_count || 0, _e = (p.failed_count || 0) + (p.expired_count || 0) + re > 0;
        return /* @__PURE__ */ s.jsxs(k, { padding: "xs", className: "space-y-1.5", children: [
          /* @__PURE__ */ s.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-2", children: [
            /* @__PURE__ */ s.jsxs("div", { className: "flex flex-wrap items-center gap-1.5", children: [
              M.length > 0 && /* @__PURE__ */ s.jsx(
                Re,
                {
                  variant: "ghost",
                  size: "icon-xs",
                  className: "mp-touch-target",
                  "aria-label": y ? "收起明细" : "展开明细",
                  onClick: () => ar(y ? "__none__" : p.run_id),
                  children: y ? H && /* @__PURE__ */ s.jsx(H, { className: "h-3.5 w-3.5" }) : ve && /* @__PURE__ */ s.jsx(ve, { className: "h-3.5 w-3.5" })
                }
              ),
              /* @__PURE__ */ s.jsx(Fe, { tone: _e ? "warn" : "ok", children: p.trigger === "cron" ? "定时任务" : p.trigger === "single" ? "单站执行" : "手动批量" }),
              /* @__PURE__ */ s.jsx(Fe, { tone: p.mode === "login" ? "info" : p.mode === "signin" ? "accent" : "neutral", children: hf(p.mode) }),
              /* @__PURE__ */ s.jsx("span", { className: "text-xs font-mono text-[var(--fg-muted)] tabular-nums", children: mf(p.started_at) }),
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
              U,
              re > 0 ? ` · 需验证码 ${re}` : "",
              " · 跳过 ",
              p.skipped_count,
              " · 失效",
              " ",
              p.expired_count,
              " · 失败 ",
              p.failed_count
            ] })
          ] }),
          y && M.length > 0 && /* @__PURE__ */ s.jsx("div", { className: "border-t border-[var(--border-subtle)] pt-1.5 space-y-1", children: M.map((b, Q) => {
            const ne = pf(b), he = Yr.get(b.site_id), Se = gc(b, he), Ie = ne === "login" ? Ms(he, b) ? "API 校验" : "模拟登录" : "签到";
            return /* @__PURE__ */ s.jsxs(
              "div",
              {
                className: "flex flex-wrap items-center justify-between gap-2 text-xs py-0.5",
                children: [
                  /* @__PURE__ */ s.jsxs("div", { className: "flex flex-wrap items-center gap-1.5 min-w-0 flex-1", children: [
                    /* @__PURE__ */ s.jsx(Fe, { tone: ne === "login" ? "info" : "accent", children: Ie }),
                    /* @__PURE__ */ s.jsx("span", { className: "font-medium text-[var(--fg-primary)] truncate mp-privacy", children: b.site_name }),
                    /* @__PURE__ */ s.jsx(Fe, { tone: Se.tone, children: Se.label }),
                    /* @__PURE__ */ s.jsx("span", { className: "text-[var(--fg-muted)] truncate", children: b.message })
                  ] }),
                  /* @__PURE__ */ s.jsxs("span", { className: "text-[11px] font-mono text-[var(--fg-muted)] tabular-nums shrink-0", children: [
                    b.duration_ms,
                    "ms"
                  ] })
                ]
              },
              `${p.run_id}-${b.site_id}-${ne}-${Q}`
            );
          }) })
        ] }, p.run_id);
      }) }) : /* @__PURE__ */ s.jsx(
        Ge,
        {
          title: (Gn = Z == null ? void 0 : Z.history) != null && Gn.length ? "没有包含异常或验证码的历史记录" : "暂无执行历史",
          description: (kt = Z == null ? void 0 : Z.history) != null && kt.length ? "可切回「全部记录」查看正常执行流水。" : "点击上方「执行全部」或等待每日定时任务执行后即可在此查看明细。"
        }
      )
    ] }),
    /* @__PURE__ */ s.jsx(
      le,
      {
        visible: Gr,
        count: dr,
        saving: sr,
        saveText: "保存配置",
        discardText: "还原",
        onSave: Fl,
        onDiscard: Al
      }
    ),
    typeof d.useUnsavedGuard == "function" && /* @__PURE__ */ s.jsx(Nf, { useUnsavedGuardHook: d.useUnsavedGuard, isDirty: Gr, count: dr }),
    A ? /* @__PURE__ */ s.jsx(
      A,
      {
        open: Br,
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
        open: Br,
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
const Pf = (a) => a.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), vc = (...a) => a.filter((c, d, E) => !!c && c.trim() !== "" && E.indexOf(c) === d).join(" ").trim();
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var Tf = {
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
const zf = ie.forwardRef(
  ({
    color: a = "currentColor",
    size: c = 24,
    strokeWidth: d = 2,
    absoluteStrokeWidth: E,
    className: x = "",
    children: N,
    iconNode: T,
    ...D
  }, H) => ie.createElement(
    "svg",
    {
      ref: H,
      ...Tf,
      width: c,
      height: c,
      stroke: a,
      strokeWidth: E ? Number(d) * 24 / Number(c) : d,
      className: vc("lucide", x),
      ...D
    },
    [
      ...T.map(([ve, ye]) => ie.createElement(ve, ye)),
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
const ut = (a, c) => {
  const d = ie.forwardRef(
    ({ className: E, ...x }, N) => ie.createElement(zf, {
      ref: N,
      iconNode: c,
      className: vc(`lucide-${Pf(a)}`, E),
      ...x
    })
  );
  return d.displayName = `${a}`, d;
};
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Lf = [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]], Rf = ut("Check", Lf);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Of = [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]], $f = ut("ChevronDown", Of);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Mf = [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]], If = ut("ChevronRight", Mf);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Df = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
], Ff = ut("CircleCheck", Df);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Af = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
  ["path", { d: "m9 9 6 6", key: "z0biqf" }]
], Uf = ut("CircleX", Af);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Bf = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["polyline", { points: "12 6 12 12 16 14", key: "68esgv" }]
], Vf = ut("Clock", Bf);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Hf = [
  [
    "path",
    {
      d: "M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z",
      key: "1s6t7t"
    }
  ],
  ["circle", { cx: "16.5", cy: "7.5", r: ".5", fill: "currentColor", key: "w0ekpg" }]
], Wf = ut("KeyRound", Hf);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Qf = [["polygon", { points: "6 3 20 12 6 21 6 3", key: "1oa8hb" }]], Kf = ut("Play", Qf);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Gf = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
], Xf = ut("Plus", Gf);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Yf = [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
], qf = ut("RefreshCw", Yf);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Jf = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
], Zf = ut("RotateCcw", Jf);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const bf = [
  [
    "path",
    {
      d: "M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z",
      key: "1qme2f"
    }
  ],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
], ep = ut("Settings", bf);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const tp = [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ],
  ["path", { d: "M12 8v4", key: "1got3b" }],
  ["path", { d: "M12 16h.01", key: "1drbdi" }]
], np = ut("ShieldAlert", tp);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const rp = [
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6", key: "4alrt4" }],
  ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2", key: "v07s0e" }],
  ["line", { x1: "10", x2: "10", y1: "11", y2: "17", key: "1uufr5" }],
  ["line", { x1: "14", x2: "14", y1: "11", y2: "17", key: "xtxkd" }]
], lp = ut("Trash2", rp);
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
      d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
      key: "wmoenq"
    }
  ],
  ["path", { d: "M12 9v4", key: "juzpu7" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }]
], op = ut("TriangleAlert", ip), Mt = (...a) => a.filter(Boolean).join(" ");
function sp({ padding: a = "md", className: c = "", children: d, ...E }) {
  const x = a === "none" ? "" : a === "sm" ? "p-2" : "p-3";
  return /* @__PURE__ */ s.jsx("div", { className: Mt("rounded-xl bg-[var(--bg-surface)] border border-[var(--border-hairline)] [box-shadow:var(--card-shadow)]", x, c), ...E, children: d });
}
function up({ variant: a = "secondary", size: c = "sm", loading: d, className: E = "", children: x, disabled: N, ...T }) {
  const D = a === "primary" ? "bg-[var(--accent-primary)] text-white border-transparent" : a === "ghost" ? "bg-transparent border-transparent" : a === "outline" ? "bg-transparent border-[var(--border-strong)]" : "bg-[var(--bg-elevated)] border-[var(--border-subtle)]", H = c === "icon-xs" ? "h-6 w-6" : c === "xs" ? "h-6 px-2" : "h-7 px-2";
  return /* @__PURE__ */ s.jsx("button", { type: "button", disabled: N || d, className: Mt("inline-flex items-center justify-center gap-1 rounded-lg border text-xs cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed", D, H, E), ...T, children: d ? "…" : x });
}
function ap({ tone: a = "neutral", children: c, className: d = "" }) {
  return /* @__PURE__ */ s.jsx("span", { className: Mt("inline-flex items-center rounded-md border border-transparent px-1.5 py-0.5 text-[11px]", d), children: c });
}
function cp({ className: a = "", ...c }) {
  return /* @__PURE__ */ s.jsx("input", { className: Mt("h-8 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2 text-xs text-[var(--fg-primary)] outline-none", a), ...c });
}
function dp({ value: a, onValueChange: c, placeholder: d, className: E = "" }) {
  return /* @__PURE__ */ s.jsx("input", { value: a || "", placeholder: d, onChange: (x) => c && c(x.target.value), className: Mt("h-8 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2 text-xs text-[var(--fg-primary)] outline-none", E) });
}
function fp({ value: a, min: c = 0, max: d = 9999, onValueChange: E, className: x = "" }) {
  const N = (T) => E && E(Math.max(c, Math.min(d, T)));
  return /* @__PURE__ */ s.jsxs("div", { className: Mt("flex items-center gap-1", x), children: [
    /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => N(Number(a) - 1), className: "h-7 w-6 rounded border border-[var(--border-subtle)]", children: "-" }),
    /* @__PURE__ */ s.jsx("input", { value: a, onChange: (T) => {
      const D = Number(T.target.value);
      Number.isNaN(D) || N(D);
    }, className: "h-7 w-14 rounded border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-1 text-xs" }),
    /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => N(Number(a) + 1), className: "h-7 w-6 rounded border border-[var(--border-subtle)]", children: "+" })
  ] });
}
function pp({ value: a, onValueChange: c, options: d = [], className: E = "", placeholder: x }) {
  return /* @__PURE__ */ s.jsxs("select", { value: a ?? "", onChange: (N) => c && c(N.target.value), className: Mt("h-8 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2 text-xs text-[var(--fg-primary)] outline-none", E), children: [
    x != null && /* @__PURE__ */ s.jsx("option", { value: "", children: x }),
    d.map((N) => /* @__PURE__ */ s.jsx("option", { value: N.value, children: N.label }, String(N.value)))
  ] });
}
function mp({ className: a = "", ...c }) {
  return /* @__PURE__ */ s.jsx("textarea", { className: Mt("w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2 py-1 text-xs text-[var(--fg-primary)] outline-none", a), ...c });
}
function hp({ children: a, className: c = "", ...d }) {
  return /* @__PURE__ */ s.jsx("label", { className: Mt("block text-xs text-[var(--fg-secondary)] mb-1", c), ...d, children: a });
}
function gp({ checked: a, onCheckedChange: c, disabled: d }) {
  return /* @__PURE__ */ s.jsx(
    "button",
    {
      type: "button",
      role: "switch",
      "aria-checked": !!a,
      disabled: d,
      onClick: () => c && c(!a),
      className: Mt("relative inline-flex h-5 w-9 shrink-0 items-center rounded-full border transition-colors cursor-pointer disabled:opacity-50", a ? "bg-[var(--accent-primary)] border-transparent" : "bg-[var(--bg-elevated)] border-[var(--border-strong)]"),
      children: /* @__PURE__ */ s.jsx("span", { className: Mt("inline-block h-4 w-4 rounded-full bg-white transition-transform", a ? "translate-x-4" : "translate-x-0.5") })
    }
  );
}
function vp({ tone: a = "neutral", icon: c, children: d }) {
  return /* @__PURE__ */ s.jsxs("div", { className: "flex items-start gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-2 text-xs", children: [
    c,
    d
  ] });
}
function yp({ title: a, description: c }) {
  return /* @__PURE__ */ s.jsxs("div", { className: "p-6 text-center", children: [
    /* @__PURE__ */ s.jsx("div", { className: "text-sm", children: a }),
    /* @__PURE__ */ s.jsx("div", { className: "text-xs text-[var(--fg-muted)] mt-1", children: c })
  ] });
}
function xp({ className: a = "" }) {
  return /* @__PURE__ */ s.jsx("div", { className: Mt("animate-pulse rounded bg-[var(--bg-elevated)]", a) });
}
function yc({ open: a, onOpenChange: c, title: d, description: E, confirmText: x = "确认", loading: N, onConfirm: T }) {
  return a ? /* @__PURE__ */ s.jsx("div", { style: { position: "fixed", inset: 0, zIndex: 50, display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(0,0,0,.45)", padding: 16 }, children: /* @__PURE__ */ s.jsxs("div", { style: { width: 360, background: "var(--bg-elevated, #1c1f27)", border: "1px solid var(--border-strong, #404556)", borderRadius: 12, padding: 16 }, children: [
    /* @__PURE__ */ s.jsx("div", { style: { fontWeight: 600, marginBottom: 6 }, children: d }),
    /* @__PURE__ */ s.jsx("div", { style: { fontSize: 12, color: "var(--fg-secondary, #9096a4)", marginBottom: 12 }, children: E }),
    /* @__PURE__ */ s.jsxs("div", { style: { display: "flex", justifyContent: "flex-end", gap: 8 }, children: [
      /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => c && c(!1), children: "取消" }),
      /* @__PURE__ */ s.jsx("button", { type: "button", disabled: N, onClick: () => T && T(), children: x })
    ] })
  ] }) }) : null;
}
const _p = yc, wp = { Surface: sp, Button: up, Badge: ap, Input: cp, SearchInput: dp, NumberInput: fp, Select: pp, Textarea: mp, Label: hp, Switch: gp, InlineNote: vp, EmptyState: yp, Skeleton: xp, ConfirmDialog: yc, DangerConfirmDialog: _p }, kp = { Check: Rf, KeyRound: Wf, ChevronDown: $f, ChevronRight: If, RefreshCw: qf, Play: Kf, ShieldAlert: np, AlertTriangle: op, CheckCircle2: Ff, XCircle: Uf, Settings: ep, Plus: Xf, Trash2: lp, Clock: Vf, RotateCcw: Zf }, Ml = window.mpPluginBridge;
function Sp(a) {
  const c = String(a || ""), d = "/action/", E = c.indexOf(d);
  return E >= 0 ? "/" + c.slice(E + d.length) : c.startsWith("/") ? c : "/" + c;
}
async function pc(a, c = "GET", d) {
  const E = { method: c };
  d !== void 0 && (E.headers = { "Content-Type": "application/json" }, E.body = JSON.stringify(d));
  const N = await (await Ml.fetch(Sp(a), E)).text();
  try {
    return JSON.parse(N);
  } catch {
    return { success: !1, message: N };
  }
}
const Cp = {
  get: (a) => pc(a, "GET"),
  post: (a, c) => pc(a, "POST", c)
}, jp = {
  success: (a, c) => Ml.toast.success(a, c),
  info: (a, c) => Ml.toast.info(a, c),
  warning: (a, c) => Ml.toast.warning(a, c),
  error: (a, c) => Ml.toast.error(a, c)
}, Np = { ui: wp, api: Cp, toast: jp, lucide: kp }, mc = document.getElementById("app");
mc && of.createRoot(mc).render(/* @__PURE__ */ s.jsx(Ef, { pluginId: "AutoSignIn", sdk: Np }));
