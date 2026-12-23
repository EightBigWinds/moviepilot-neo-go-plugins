var ey = { exports: {} }, av = {}, ty = { exports: {} }, $t = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var lE;
function yk() {
  if (lE) return $t;
  lE = 1;
  var b = Symbol.for("react.element"), C = Symbol.for("react.portal"), E = Symbol.for("react.fragment"), K = Symbol.for("react.strict_mode"), L = Symbol.for("react.profiler"), X = Symbol.for("react.provider"), g = Symbol.for("react.context"), xe = Symbol.for("react.forward_ref"), ie = Symbol.for("react.suspense"), fe = Symbol.for("react.memo"), Ge = Symbol.for("react.lazy"), ne = Symbol.iterator;
  function Te(j) {
    return j === null || typeof j != "object" ? null : (j = ne && j[ne] || j["@@iterator"], typeof j == "function" ? j : null);
  }
  var se = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, Me = Object.assign, Xe = {};
  function Ze(j, Q, Je) {
    this.props = j, this.context = Q, this.refs = Xe, this.updater = Je || se;
  }
  Ze.prototype.isReactComponent = {}, Ze.prototype.setState = function(j, Q) {
    if (typeof j != "object" && typeof j != "function" && j != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, j, Q, "setState");
  }, Ze.prototype.forceUpdate = function(j) {
    this.updater.enqueueForceUpdate(this, j, "forceUpdate");
  };
  function lt() {
  }
  lt.prototype = Ze.prototype;
  function gt(j, Q, Je) {
    this.props = j, this.context = Q, this.refs = Xe, this.updater = Je || se;
  }
  var et = gt.prototype = new lt();
  et.constructor = gt, Me(et, Ze.prototype), et.isPureReactComponent = !0;
  var Et = Array.isArray, ze = Object.prototype.hasOwnProperty, st = { current: null }, $e = { key: !0, ref: !0, __self: !0, __source: !0 };
  function _t(j, Q, Je) {
    var Ue, vt = {}, St = null, rt = null;
    if (Q != null) for (Ue in Q.ref !== void 0 && (rt = Q.ref), Q.key !== void 0 && (St = "" + Q.key), Q) ze.call(Q, Ue) && !$e.hasOwnProperty(Ue) && (vt[Ue] = Q[Ue]);
    var xt = arguments.length - 2;
    if (xt === 1) vt.children = Je;
    else if (1 < xt) {
      for (var at = Array(xt), un = 0; un < xt; un++) at[un] = arguments[un + 2];
      vt.children = at;
    }
    if (j && j.defaultProps) for (Ue in xt = j.defaultProps, xt) vt[Ue] === void 0 && (vt[Ue] = xt[Ue]);
    return { $$typeof: b, type: j, key: St, ref: rt, props: vt, _owner: st.current };
  }
  function Xt(j, Q) {
    return { $$typeof: b, type: j.type, key: Q, ref: j.ref, props: j.props, _owner: j._owner };
  }
  function ln(j) {
    return typeof j == "object" && j !== null && j.$$typeof === b;
  }
  function on(j) {
    var Q = { "=": "=0", ":": "=2" };
    return "$" + j.replace(/[=:]/g, function(Je) {
      return Q[Je];
    });
  }
  var Ft = /\/+/g;
  function de(j, Q) {
    return typeof j == "object" && j !== null && j.key != null ? on("" + j.key) : Q.toString(36);
  }
  function Lt(j, Q, Je, Ue, vt) {
    var St = typeof j;
    (St === "undefined" || St === "boolean") && (j = null);
    var rt = !1;
    if (j === null) rt = !0;
    else switch (St) {
      case "string":
      case "number":
        rt = !0;
        break;
      case "object":
        switch (j.$$typeof) {
          case b:
          case C:
            rt = !0;
        }
    }
    if (rt) return rt = j, vt = vt(rt), j = Ue === "" ? "." + de(rt, 0) : Ue, Et(vt) ? (Je = "", j != null && (Je = j.replace(Ft, "$&/") + "/"), Lt(vt, Q, Je, "", function(un) {
      return un;
    })) : vt != null && (ln(vt) && (vt = Xt(vt, Je + (!vt.key || rt && rt.key === vt.key ? "" : ("" + vt.key).replace(Ft, "$&/") + "/") + j)), Q.push(vt)), 1;
    if (rt = 0, Ue = Ue === "" ? "." : Ue + ":", Et(j)) for (var xt = 0; xt < j.length; xt++) {
      St = j[xt];
      var at = Ue + de(St, xt);
      rt += Lt(St, Q, Je, at, vt);
    }
    else if (at = Te(j), typeof at == "function") for (j = at.call(j), xt = 0; !(St = j.next()).done; ) St = St.value, at = Ue + de(St, xt++), rt += Lt(St, Q, Je, at, vt);
    else if (St === "object") throw Q = String(j), Error("Objects are not valid as a React child (found: " + (Q === "[object Object]" ? "object with keys {" + Object.keys(j).join(", ") + "}" : Q) + "). If you meant to render a collection of children, use an array instead.");
    return rt;
  }
  function Ht(j, Q, Je) {
    if (j == null) return j;
    var Ue = [], vt = 0;
    return Lt(j, Ue, "", "", function(St) {
      return Q.call(Je, St, vt++);
    }), Ue;
  }
  function Bt(j) {
    if (j._status === -1) {
      var Q = j._result;
      Q = Q(), Q.then(function(Je) {
        (j._status === 0 || j._status === -1) && (j._status = 1, j._result = Je);
      }, function(Je) {
        (j._status === 0 || j._status === -1) && (j._status = 2, j._result = Je);
      }), j._status === -1 && (j._status = 0, j._result = Q);
    }
    if (j._status === 1) return j._result.default;
    throw j._result;
  }
  var Se = { current: null }, le = { transition: null }, Oe = { ReactCurrentDispatcher: Se, ReactCurrentBatchConfig: le, ReactCurrentOwner: st };
  function pe() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return $t.Children = { map: Ht, forEach: function(j, Q, Je) {
    Ht(j, function() {
      Q.apply(this, arguments);
    }, Je);
  }, count: function(j) {
    var Q = 0;
    return Ht(j, function() {
      Q++;
    }), Q;
  }, toArray: function(j) {
    return Ht(j, function(Q) {
      return Q;
    }) || [];
  }, only: function(j) {
    if (!ln(j)) throw Error("React.Children.only expected to receive a single React element child.");
    return j;
  } }, $t.Component = Ze, $t.Fragment = E, $t.Profiler = L, $t.PureComponent = gt, $t.StrictMode = K, $t.Suspense = ie, $t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Oe, $t.act = pe, $t.cloneElement = function(j, Q, Je) {
    if (j == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + j + ".");
    var Ue = Me({}, j.props), vt = j.key, St = j.ref, rt = j._owner;
    if (Q != null) {
      if (Q.ref !== void 0 && (St = Q.ref, rt = st.current), Q.key !== void 0 && (vt = "" + Q.key), j.type && j.type.defaultProps) var xt = j.type.defaultProps;
      for (at in Q) ze.call(Q, at) && !$e.hasOwnProperty(at) && (Ue[at] = Q[at] === void 0 && xt !== void 0 ? xt[at] : Q[at]);
    }
    var at = arguments.length - 2;
    if (at === 1) Ue.children = Je;
    else if (1 < at) {
      xt = Array(at);
      for (var un = 0; un < at; un++) xt[un] = arguments[un + 2];
      Ue.children = xt;
    }
    return { $$typeof: b, type: j.type, key: vt, ref: St, props: Ue, _owner: rt };
  }, $t.createContext = function(j) {
    return j = { $$typeof: g, _currentValue: j, _currentValue2: j, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, j.Provider = { $$typeof: X, _context: j }, j.Consumer = j;
  }, $t.createElement = _t, $t.createFactory = function(j) {
    var Q = _t.bind(null, j);
    return Q.type = j, Q;
  }, $t.createRef = function() {
    return { current: null };
  }, $t.forwardRef = function(j) {
    return { $$typeof: xe, render: j };
  }, $t.isValidElement = ln, $t.lazy = function(j) {
    return { $$typeof: Ge, _payload: { _status: -1, _result: j }, _init: Bt };
  }, $t.memo = function(j, Q) {
    return { $$typeof: fe, type: j, compare: Q === void 0 ? null : Q };
  }, $t.startTransition = function(j) {
    var Q = le.transition;
    le.transition = {};
    try {
      j();
    } finally {
      le.transition = Q;
    }
  }, $t.unstable_act = pe, $t.useCallback = function(j, Q) {
    return Se.current.useCallback(j, Q);
  }, $t.useContext = function(j) {
    return Se.current.useContext(j);
  }, $t.useDebugValue = function() {
  }, $t.useDeferredValue = function(j) {
    return Se.current.useDeferredValue(j);
  }, $t.useEffect = function(j, Q) {
    return Se.current.useEffect(j, Q);
  }, $t.useId = function() {
    return Se.current.useId();
  }, $t.useImperativeHandle = function(j, Q, Je) {
    return Se.current.useImperativeHandle(j, Q, Je);
  }, $t.useInsertionEffect = function(j, Q) {
    return Se.current.useInsertionEffect(j, Q);
  }, $t.useLayoutEffect = function(j, Q) {
    return Se.current.useLayoutEffect(j, Q);
  }, $t.useMemo = function(j, Q) {
    return Se.current.useMemo(j, Q);
  }, $t.useReducer = function(j, Q, Je) {
    return Se.current.useReducer(j, Q, Je);
  }, $t.useRef = function(j) {
    return Se.current.useRef(j);
  }, $t.useState = function(j) {
    return Se.current.useState(j);
  }, $t.useSyncExternalStore = function(j, Q, Je) {
    return Se.current.useSyncExternalStore(j, Q, Je);
  }, $t.useTransition = function() {
    return Se.current.useTransition();
  }, $t.version = "18.3.1", $t;
}
var lv = { exports: {} };
/**
 * @license React
 * react.development.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
lv.exports;
var oE;
function gk() {
  return oE || (oE = 1, (function(b, C) {
    process.env.NODE_ENV !== "production" && (function() {
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(new Error());
      var E = "18.3.1", K = Symbol.for("react.element"), L = Symbol.for("react.portal"), X = Symbol.for("react.fragment"), g = Symbol.for("react.strict_mode"), xe = Symbol.for("react.profiler"), ie = Symbol.for("react.provider"), fe = Symbol.for("react.context"), Ge = Symbol.for("react.forward_ref"), ne = Symbol.for("react.suspense"), Te = Symbol.for("react.suspense_list"), se = Symbol.for("react.memo"), Me = Symbol.for("react.lazy"), Xe = Symbol.for("react.offscreen"), Ze = Symbol.iterator, lt = "@@iterator";
      function gt(h) {
        if (h === null || typeof h != "object")
          return null;
        var T = Ze && h[Ze] || h[lt];
        return typeof T == "function" ? T : null;
      }
      var et = {
        /**
         * @internal
         * @type {ReactComponent}
         */
        current: null
      }, Et = {
        transition: null
      }, ze = {
        current: null,
        // Used to reproduce behavior of `batchedUpdates` in legacy mode.
        isBatchingLegacy: !1,
        didScheduleLegacyUpdate: !1
      }, st = {
        /**
         * @internal
         * @type {ReactComponent}
         */
        current: null
      }, $e = {}, _t = null;
      function Xt(h) {
        _t = h;
      }
      $e.setExtraStackFrame = function(h) {
        _t = h;
      }, $e.getCurrentStack = null, $e.getStackAddendum = function() {
        var h = "";
        _t && (h += _t);
        var T = $e.getCurrentStack;
        return T && (h += T() || ""), h;
      };
      var ln = !1, on = !1, Ft = !1, de = !1, Lt = !1, Ht = {
        ReactCurrentDispatcher: et,
        ReactCurrentBatchConfig: Et,
        ReactCurrentOwner: st
      };
      Ht.ReactDebugCurrentFrame = $e, Ht.ReactCurrentActQueue = ze;
      function Bt(h) {
        {
          for (var T = arguments.length, P = new Array(T > 1 ? T - 1 : 0), I = 1; I < T; I++)
            P[I - 1] = arguments[I];
          le("warn", h, P);
        }
      }
      function Se(h) {
        {
          for (var T = arguments.length, P = new Array(T > 1 ? T - 1 : 0), I = 1; I < T; I++)
            P[I - 1] = arguments[I];
          le("error", h, P);
        }
      }
      function le(h, T, P) {
        {
          var I = Ht.ReactDebugCurrentFrame, ue = I.getStackAddendum();
          ue !== "" && (T += "%s", P = P.concat([ue]));
          var Be = P.map(function(he) {
            return String(he);
          });
          Be.unshift("Warning: " + T), Function.prototype.apply.call(console[h], console, Be);
        }
      }
      var Oe = {};
      function pe(h, T) {
        {
          var P = h.constructor, I = P && (P.displayName || P.name) || "ReactClass", ue = I + "." + T;
          if (Oe[ue])
            return;
          Se("Can't call %s on a component that is not yet mounted. This is a no-op, but it might indicate a bug in your application. Instead, assign to `this.state` directly or define a `state = {};` class property with the desired state in the %s component.", T, I), Oe[ue] = !0;
        }
      }
      var j = {
        /**
         * Checks whether or not this composite component is mounted.
         * @param {ReactClass} publicInstance The instance we want to test.
         * @return {boolean} True if mounted, false otherwise.
         * @protected
         * @final
         */
        isMounted: function(h) {
          return !1;
        },
        /**
         * Forces an update. This should only be invoked when it is known with
         * certainty that we are **not** in a DOM transaction.
         *
         * You may want to call this when you know that some deeper aspect of the
         * component's state has changed but `setState` was not called.
         *
         * This will not invoke `shouldComponentUpdate`, but it will invoke
         * `componentWillUpdate` and `componentDidUpdate`.
         *
         * @param {ReactClass} publicInstance The instance that should rerender.
         * @param {?function} callback Called after component is updated.
         * @param {?string} callerName name of the calling function in the public API.
         * @internal
         */
        enqueueForceUpdate: function(h, T, P) {
          pe(h, "forceUpdate");
        },
        /**
         * Replaces all of the state. Always use this or `setState` to mutate state.
         * You should treat `this.state` as immutable.
         *
         * There is no guarantee that `this.state` will be immediately updated, so
         * accessing `this.state` after calling this method may return the old value.
         *
         * @param {ReactClass} publicInstance The instance that should rerender.
         * @param {object} completeState Next state.
         * @param {?function} callback Called after component is updated.
         * @param {?string} callerName name of the calling function in the public API.
         * @internal
         */
        enqueueReplaceState: function(h, T, P, I) {
          pe(h, "replaceState");
        },
        /**
         * Sets a subset of the state. This only exists because _pendingState is
         * internal. This provides a merging strategy that is not available to deep
         * properties which is confusing. TODO: Expose pendingState or don't use it
         * during the merge.
         *
         * @param {ReactClass} publicInstance The instance that should rerender.
         * @param {object} partialState Next partial state to be merged with state.
         * @param {?function} callback Called after component is updated.
         * @param {?string} Name of the calling function in the public API.
         * @internal
         */
        enqueueSetState: function(h, T, P, I) {
          pe(h, "setState");
        }
      }, Q = Object.assign, Je = {};
      Object.freeze(Je);
      function Ue(h, T, P) {
        this.props = h, this.context = T, this.refs = Je, this.updater = P || j;
      }
      Ue.prototype.isReactComponent = {}, Ue.prototype.setState = function(h, T) {
        if (typeof h != "object" && typeof h != "function" && h != null)
          throw new Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
        this.updater.enqueueSetState(this, h, T, "setState");
      }, Ue.prototype.forceUpdate = function(h) {
        this.updater.enqueueForceUpdate(this, h, "forceUpdate");
      };
      {
        var vt = {
          isMounted: ["isMounted", "Instead, make sure to clean up subscriptions and pending requests in componentWillUnmount to prevent memory leaks."],
          replaceState: ["replaceState", "Refactor your code to use setState instead (see https://github.com/facebook/react/issues/3236)."]
        }, St = function(h, T) {
          Object.defineProperty(Ue.prototype, h, {
            get: function() {
              Bt("%s(...) is deprecated in plain JavaScript React classes. %s", T[0], T[1]);
            }
          });
        };
        for (var rt in vt)
          vt.hasOwnProperty(rt) && St(rt, vt[rt]);
      }
      function xt() {
      }
      xt.prototype = Ue.prototype;
      function at(h, T, P) {
        this.props = h, this.context = T, this.refs = Je, this.updater = P || j;
      }
      var un = at.prototype = new xt();
      un.constructor = at, Q(un, Ue.prototype), un.isPureReactComponent = !0;
      function In() {
        var h = {
          current: null
        };
        return Object.seal(h), h;
      }
      var Er = Array.isArray;
      function jn(h) {
        return Er(h);
      }
      function nr(h) {
        {
          var T = typeof Symbol == "function" && Symbol.toStringTag, P = T && h[Symbol.toStringTag] || h.constructor.name || "Object";
          return P;
        }
      }
      function Yn(h) {
        try {
          return Ln(h), !1;
        } catch {
          return !0;
        }
      }
      function Ln(h) {
        return "" + h;
      }
      function Fn(h) {
        if (Yn(h))
          return Se("The provided key is an unsupported type %s. This value must be coerced to a string before before using it here.", nr(h)), Ln(h);
      }
      function za(h, T, P) {
        var I = h.displayName;
        if (I)
          return I;
        var ue = T.displayName || T.name || "";
        return ue !== "" ? P + "(" + ue + ")" : P;
      }
      function jr(h) {
        return h.displayName || "Context";
      }
      function Qn(h) {
        if (h == null)
          return null;
        if (typeof h.tag == "number" && Se("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."), typeof h == "function")
          return h.displayName || h.name || null;
        if (typeof h == "string")
          return h;
        switch (h) {
          case X:
            return "Fragment";
          case L:
            return "Portal";
          case xe:
            return "Profiler";
          case g:
            return "StrictMode";
          case ne:
            return "Suspense";
          case Te:
            return "SuspenseList";
        }
        if (typeof h == "object")
          switch (h.$$typeof) {
            case fe:
              var T = h;
              return jr(T) + ".Consumer";
            case ie:
              var P = h;
              return jr(P._context) + ".Provider";
            case Ge:
              return za(h, h.render, "ForwardRef");
            case se:
              var I = h.displayName || null;
              return I !== null ? I : Qn(h.type) || "Memo";
            case Me: {
              var ue = h, Be = ue._payload, he = ue._init;
              try {
                return Qn(he(Be));
              } catch {
                return null;
              }
            }
          }
        return null;
      }
      var Ye = Object.prototype.hasOwnProperty, Gn = {
        key: !0,
        ref: !0,
        __self: !0,
        __source: !0
      }, mt, sn, vn;
      vn = {};
      function _r(h) {
        if (Ye.call(h, "ref")) {
          var T = Object.getOwnPropertyDescriptor(h, "ref").get;
          if (T && T.isReactWarning)
            return !1;
        }
        return h.ref !== void 0;
      }
      function Tr(h) {
        if (Ye.call(h, "key")) {
          var T = Object.getOwnPropertyDescriptor(h, "key").get;
          if (T && T.isReactWarning)
            return !1;
        }
        return h.key !== void 0;
      }
      function Lr(h, T) {
        var P = function() {
          mt || (mt = !0, Se("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://reactjs.org/link/special-props)", T));
        };
        P.isReactWarning = !0, Object.defineProperty(h, "key", {
          get: P,
          configurable: !0
        });
      }
      function Zr(h, T) {
        var P = function() {
          sn || (sn = !0, Se("%s: `ref` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://reactjs.org/link/special-props)", T));
        };
        P.isReactWarning = !0, Object.defineProperty(h, "ref", {
          get: P,
          configurable: !0
        });
      }
      function ce(h) {
        if (typeof h.ref == "string" && st.current && h.__self && st.current.stateNode !== h.__self) {
          var T = Qn(st.current.type);
          vn[T] || (Se('Component "%s" contains the string ref "%s". Support for string refs will be removed in a future major release. This case cannot be automatically converted to an arrow function. We ask you to manually fix this case by using useRef() or createRef() instead. Learn more about using refs safely here: https://reactjs.org/link/strict-mode-string-ref', T, h.ref), vn[T] = !0);
        }
      }
      var je = function(h, T, P, I, ue, Be, he) {
        var qe = {
          // This tag allows us to uniquely identify this as a React Element
          $$typeof: K,
          // Built-in properties that belong on the element
          type: h,
          key: T,
          ref: P,
          props: he,
          // Record the component responsible for creating this element.
          _owner: Be
        };
        return qe._store = {}, Object.defineProperty(qe._store, "validated", {
          configurable: !1,
          enumerable: !1,
          writable: !0,
          value: !1
        }), Object.defineProperty(qe, "_self", {
          configurable: !1,
          enumerable: !1,
          writable: !1,
          value: I
        }), Object.defineProperty(qe, "_source", {
          configurable: !1,
          enumerable: !1,
          writable: !1,
          value: ue
        }), Object.freeze && (Object.freeze(qe.props), Object.freeze(qe)), qe;
      };
      function Ct(h, T, P) {
        var I, ue = {}, Be = null, he = null, qe = null, jt = null;
        if (T != null) {
          _r(T) && (he = T.ref, ce(T)), Tr(T) && (Fn(T.key), Be = "" + T.key), qe = T.__self === void 0 ? null : T.__self, jt = T.__source === void 0 ? null : T.__source;
          for (I in T)
            Ye.call(T, I) && !Gn.hasOwnProperty(I) && (ue[I] = T[I]);
        }
        var Kt = arguments.length - 2;
        if (Kt === 1)
          ue.children = P;
        else if (Kt > 1) {
          for (var wn = Array(Kt), xn = 0; xn < Kt; xn++)
            wn[xn] = arguments[xn + 2];
          Object.freeze && Object.freeze(wn), ue.children = wn;
        }
        if (h && h.defaultProps) {
          var Dt = h.defaultProps;
          for (I in Dt)
            ue[I] === void 0 && (ue[I] = Dt[I]);
        }
        if (Be || he) {
          var Cn = typeof h == "function" ? h.displayName || h.name || "Unknown" : h;
          Be && Lr(ue, Cn), he && Zr(ue, Cn);
        }
        return je(h, Be, he, qe, jt, st.current, ue);
      }
      function Pt(h, T) {
        var P = je(h.type, T, h.ref, h._self, h._source, h._owner, h.props);
        return P;
      }
      function hn(h, T, P) {
        if (h == null)
          throw new Error("React.cloneElement(...): The argument must be a React element, but you passed " + h + ".");
        var I, ue = Q({}, h.props), Be = h.key, he = h.ref, qe = h._self, jt = h._source, Kt = h._owner;
        if (T != null) {
          _r(T) && (he = T.ref, Kt = st.current), Tr(T) && (Fn(T.key), Be = "" + T.key);
          var wn;
          h.type && h.type.defaultProps && (wn = h.type.defaultProps);
          for (I in T)
            Ye.call(T, I) && !Gn.hasOwnProperty(I) && (T[I] === void 0 && wn !== void 0 ? ue[I] = wn[I] : ue[I] = T[I]);
        }
        var xn = arguments.length - 2;
        if (xn === 1)
          ue.children = P;
        else if (xn > 1) {
          for (var Dt = Array(xn), Cn = 0; Cn < xn; Cn++)
            Dt[Cn] = arguments[Cn + 2];
          ue.children = Dt;
        }
        return je(h.type, Be, he, qe, jt, Kt, ue);
      }
      function Rn(h) {
        return typeof h == "object" && h !== null && h.$$typeof === K;
      }
      var mn = ".", rr = ":";
      function yn(h) {
        var T = /[=:]/g, P = {
          "=": "=0",
          ":": "=2"
        }, I = h.replace(T, function(ue) {
          return P[ue];
        });
        return "$" + I;
      }
      var cn = !1, It = /\/+/g;
      function qn(h) {
        return h.replace(It, "$&/");
      }
      function Mn(h, T) {
        return typeof h == "object" && h !== null && h.key != null ? (Fn(h.key), yn("" + h.key)) : T.toString(36);
      }
      function Gr(h, T, P, I, ue) {
        var Be = typeof h;
        (Be === "undefined" || Be === "boolean") && (h = null);
        var he = !1;
        if (h === null)
          he = !0;
        else
          switch (Be) {
            case "string":
            case "number":
              he = !0;
              break;
            case "object":
              switch (h.$$typeof) {
                case K:
                case L:
                  he = !0;
              }
          }
        if (he) {
          var qe = h, jt = ue(qe), Kt = I === "" ? mn + Mn(qe, 0) : I;
          if (jn(jt)) {
            var wn = "";
            Kt != null && (wn = qn(Kt) + "/"), Gr(jt, T, wn, "", function(nd) {
              return nd;
            });
          } else jt != null && (Rn(jt) && (jt.key && (!qe || qe.key !== jt.key) && Fn(jt.key), jt = Pt(
            jt,
            // Keep both the (mapped) and old keys if they differ, just as
            // traverseAllChildren used to do for objects as children
            P + // $FlowFixMe Flow incorrectly thinks React.Portal doesn't have a key
            (jt.key && (!qe || qe.key !== jt.key) ? (
              // $FlowFixMe Flow incorrectly thinks existing element's key can be a number
              // eslint-disable-next-line react-internal/safe-string-coercion
              qn("" + jt.key) + "/"
            ) : "") + Kt
          )), T.push(jt));
          return 1;
        }
        var xn, Dt, Cn = 0, Hn = I === "" ? mn : I + rr;
        if (jn(h))
          for (var Pl = 0; Pl < h.length; Pl++)
            xn = h[Pl], Dt = Hn + Mn(xn, Pl), Cn += Gr(xn, T, P, Dt, ue);
        else {
          var rs = gt(h);
          if (typeof rs == "function") {
            var dl = h;
            rs === dl.entries && (cn || Bt("Using Maps as children is not supported. Use an array of keyed ReactElements instead."), cn = !0);
            for (var as = rs.call(dl), Eo, td = 0; !(Eo = as.next()).done; )
              xn = Eo.value, Dt = Hn + Mn(xn, td++), Cn += Gr(xn, T, P, Dt, ue);
          } else if (Be === "object") {
            var vc = String(h);
            throw new Error("Objects are not valid as a React child (found: " + (vc === "[object Object]" ? "object with keys {" + Object.keys(h).join(", ") + "}" : vc) + "). If you meant to render a collection of children, use an array instead.");
          }
        }
        return Cn;
      }
      function Za(h, T, P) {
        if (h == null)
          return h;
        var I = [], ue = 0;
        return Gr(h, I, "", "", function(Be) {
          return T.call(P, Be, ue++);
        }), I;
      }
      function ul(h) {
        var T = 0;
        return Za(h, function() {
          T++;
        }), T;
      }
      function sl(h, T, P) {
        Za(h, function() {
          T.apply(this, arguments);
        }, P);
      }
      function Aa(h) {
        return Za(h, function(T) {
          return T;
        }) || [];
      }
      function ei(h) {
        if (!Rn(h))
          throw new Error("React.Children.only expected to receive a single React element child.");
        return h;
      }
      function Ci(h) {
        var T = {
          $$typeof: fe,
          // As a workaround to support multiple concurrent renderers, we categorize
          // some renderers as primary and others as secondary. We only expect
          // there to be two concurrent renderers at most: React Native (primary) and
          // Fabric (secondary); React DOM (primary) and React ART (secondary).
          // Secondary renderers store their context values on separate fields.
          _currentValue: h,
          _currentValue2: h,
          // Used to track how many concurrent renderers this context currently
          // supports within in a single renderer. Such as parallel server rendering.
          _threadCount: 0,
          // These are circular
          Provider: null,
          Consumer: null,
          // Add these to use same hidden class in VM as ServerContext
          _defaultValue: null,
          _globalName: null
        };
        T.Provider = {
          $$typeof: ie,
          _context: T
        };
        var P = !1, I = !1, ue = !1;
        {
          var Be = {
            $$typeof: fe,
            _context: T
          };
          Object.defineProperties(Be, {
            Provider: {
              get: function() {
                return I || (I = !0, Se("Rendering <Context.Consumer.Provider> is not supported and will be removed in a future major release. Did you mean to render <Context.Provider> instead?")), T.Provider;
              },
              set: function(he) {
                T.Provider = he;
              }
            },
            _currentValue: {
              get: function() {
                return T._currentValue;
              },
              set: function(he) {
                T._currentValue = he;
              }
            },
            _currentValue2: {
              get: function() {
                return T._currentValue2;
              },
              set: function(he) {
                T._currentValue2 = he;
              }
            },
            _threadCount: {
              get: function() {
                return T._threadCount;
              },
              set: function(he) {
                T._threadCount = he;
              }
            },
            Consumer: {
              get: function() {
                return P || (P = !0, Se("Rendering <Context.Consumer.Consumer> is not supported and will be removed in a future major release. Did you mean to render <Context.Consumer> instead?")), T.Consumer;
              }
            },
            displayName: {
              get: function() {
                return T.displayName;
              },
              set: function(he) {
                ue || (Bt("Setting `displayName` on Context.Consumer has no effect. You should set it directly on the context with Context.displayName = '%s'.", he), ue = !0);
              }
            }
          }), T.Consumer = Be;
        }
        return T._currentRenderer = null, T._currentRenderer2 = null, T;
      }
      var Mr = -1, Rr = 0, ar = 1, ha = 2;
      function Ua(h) {
        if (h._status === Mr) {
          var T = h._result, P = T();
          if (P.then(function(Be) {
            if (h._status === Rr || h._status === Mr) {
              var he = h;
              he._status = ar, he._result = Be;
            }
          }, function(Be) {
            if (h._status === Rr || h._status === Mr) {
              var he = h;
              he._status = ha, he._result = Be;
            }
          }), h._status === Mr) {
            var I = h;
            I._status = Rr, I._result = P;
          }
        }
        if (h._status === ar) {
          var ue = h._result;
          return ue === void 0 && Se(`lazy: Expected the result of a dynamic import() call. Instead received: %s

Your code should look like: 
  const MyComponent = lazy(() => import('./MyComponent'))

Did you accidentally put curly braces around the import?`, ue), "default" in ue || Se(`lazy: Expected the result of a dynamic import() call. Instead received: %s

Your code should look like: 
  const MyComponent = lazy(() => import('./MyComponent'))`, ue), ue.default;
        } else
          throw h._result;
      }
      function zn(h) {
        var T = {
          // We use these fields to store the result.
          _status: Mr,
          _result: h
        }, P = {
          $$typeof: Me,
          _payload: T,
          _init: Ua
        };
        {
          var I, ue;
          Object.defineProperties(P, {
            defaultProps: {
              configurable: !0,
              get: function() {
                return I;
              },
              set: function(Be) {
                Se("React.lazy(...): It is not supported to assign `defaultProps` to a lazy component import. Either specify them where the component is defined, or create a wrapping component around it."), I = Be, Object.defineProperty(P, "defaultProps", {
                  enumerable: !0
                });
              }
            },
            propTypes: {
              configurable: !0,
              get: function() {
                return ue;
              },
              set: function(Be) {
                Se("React.lazy(...): It is not supported to assign `propTypes` to a lazy component import. Either specify them where the component is defined, or create a wrapping component around it."), ue = Be, Object.defineProperty(P, "propTypes", {
                  enumerable: !0
                });
              }
            }
          });
        }
        return P;
      }
      function hr(h) {
        h != null && h.$$typeof === se ? Se("forwardRef requires a render function but received a `memo` component. Instead of forwardRef(memo(...)), use memo(forwardRef(...)).") : typeof h != "function" ? Se("forwardRef requires a render function but was given %s.", h === null ? "null" : typeof h) : h.length !== 0 && h.length !== 2 && Se("forwardRef render functions accept exactly two parameters: props and ref. %s", h.length === 1 ? "Did you forget to use the ref parameter?" : "Any additional parameter will be undefined."), h != null && (h.defaultProps != null || h.propTypes != null) && Se("forwardRef render functions do not support propTypes or defaultProps. Did you accidentally pass a React component?");
        var T = {
          $$typeof: Ge,
          render: h
        };
        {
          var P;
          Object.defineProperty(T, "displayName", {
            enumerable: !1,
            configurable: !0,
            get: function() {
              return P;
            },
            set: function(I) {
              P = I, !h.name && !h.displayName && (h.displayName = I);
            }
          });
        }
        return T;
      }
      var R;
      R = Symbol.for("react.module.reference");
      function G(h) {
        return !!(typeof h == "string" || typeof h == "function" || h === X || h === xe || Lt || h === g || h === ne || h === Te || de || h === Xe || ln || on || Ft || typeof h == "object" && h !== null && (h.$$typeof === Me || h.$$typeof === se || h.$$typeof === ie || h.$$typeof === fe || h.$$typeof === Ge || // This needs to include all possible module reference object
        // types supported by any Flight configuration anywhere since
        // we don't know which Flight build this will end up being used
        // with.
        h.$$typeof === R || h.getModuleId !== void 0));
      }
      function oe(h, T) {
        G(h) || Se("memo: The first argument must be a component. Instead received: %s", h === null ? "null" : typeof h);
        var P = {
          $$typeof: se,
          type: h,
          compare: T === void 0 ? null : T
        };
        {
          var I;
          Object.defineProperty(P, "displayName", {
            enumerable: !1,
            configurable: !0,
            get: function() {
              return I;
            },
            set: function(ue) {
              I = ue, !h.name && !h.displayName && (h.displayName = ue);
            }
          });
        }
        return P;
      }
      function Ce() {
        var h = et.current;
        return h === null && Se(`Invalid hook call. Hooks can only be called inside of the body of a function component. This could happen for one of the following reasons:
1. You might have mismatching versions of React and the renderer (such as React DOM)
2. You might be breaking the Rules of Hooks
3. You might have more than one copy of React in the same app
See https://reactjs.org/link/invalid-hook-call for tips about how to debug and fix this problem.`), h;
      }
      function ct(h) {
        var T = Ce();
        if (h._context !== void 0) {
          var P = h._context;
          P.Consumer === h ? Se("Calling useContext(Context.Consumer) is not supported, may cause bugs, and will be removed in a future major release. Did you mean to call useContext(Context) instead?") : P.Provider === h && Se("Calling useContext(Context.Provider) is not supported. Did you mean to call useContext(Context) instead?");
        }
        return T.useContext(h);
      }
      function ot(h) {
        var T = Ce();
        return T.useState(h);
      }
      function kt(h, T, P) {
        var I = Ce();
        return I.useReducer(h, T, P);
      }
      function Tt(h) {
        var T = Ce();
        return T.useRef(h);
      }
      function Rt(h, T) {
        var P = Ce();
        return P.useEffect(h, T);
      }
      function gn(h, T) {
        var P = Ce();
        return P.useInsertionEffect(h, T);
      }
      function Yt(h, T) {
        var P = Ce();
        return P.useLayoutEffect(h, T);
      }
      function ir(h, T) {
        var P = Ce();
        return P.useCallback(h, T);
      }
      function Fa(h, T) {
        var P = Ce();
        return P.useMemo(h, T);
      }
      function Ha(h, T, P) {
        var I = Ce();
        return I.useImperativeHandle(h, T, P);
      }
      function ft(h, T) {
        {
          var P = Ce();
          return P.useDebugValue(h, T);
        }
      }
      function dt() {
        var h = Ce();
        return h.useTransition();
      }
      function ma(h) {
        var T = Ce();
        return T.useDeferredValue(h);
      }
      function cl() {
        var h = Ce();
        return h.useId();
      }
      function Ai(h, T, P) {
        var I = Ce();
        return I.useSyncExternalStore(h, T, P);
      }
      var bi = 0, fl, Ei, zr, w, B, F, we;
      function He() {
      }
      He.__reactDisabledLog = !0;
      function Ot() {
        {
          if (bi === 0) {
            fl = console.log, Ei = console.info, zr = console.warn, w = console.error, B = console.group, F = console.groupCollapsed, we = console.groupEnd;
            var h = {
              configurable: !0,
              enumerable: !0,
              value: He,
              writable: !0
            };
            Object.defineProperties(console, {
              info: h,
              log: h,
              warn: h,
              error: h,
              group: h,
              groupCollapsed: h,
              groupEnd: h
            });
          }
          bi++;
        }
      }
      function Mt() {
        {
          if (bi--, bi === 0) {
            var h = {
              configurable: !0,
              enumerable: !0,
              writable: !0
            };
            Object.defineProperties(console, {
              log: Q({}, h, {
                value: fl
              }),
              info: Q({}, h, {
                value: Ei
              }),
              warn: Q({}, h, {
                value: zr
              }),
              error: Q({}, h, {
                value: w
              }),
              group: Q({}, h, {
                value: B
              }),
              groupCollapsed: Q({}, h, {
                value: F
              }),
              groupEnd: Q({}, h, {
                value: we
              })
            });
          }
          bi < 0 && Se("disabledDepth fell below zero. This is a bug in React. Please file an issue.");
        }
      }
      var yt = Ht.ReactCurrentDispatcher, We;
      function wt(h, T, P) {
        {
          if (We === void 0)
            try {
              throw Error();
            } catch (ue) {
              var I = ue.stack.trim().match(/\n( *(at )?)/);
              We = I && I[1] || "";
            }
          return `
` + We + h;
        }
      }
      var At = !1, fn;
      {
        var Dn = typeof WeakMap == "function" ? WeakMap : Map;
        fn = new Dn();
      }
      function Pa(h, T) {
        if (!h || At)
          return "";
        {
          var P = fn.get(h);
          if (P !== void 0)
            return P;
        }
        var I;
        At = !0;
        var ue = Error.prepareStackTrace;
        Error.prepareStackTrace = void 0;
        var Be;
        Be = yt.current, yt.current = null, Ot();
        try {
          if (T) {
            var he = function() {
              throw Error();
            };
            if (Object.defineProperty(he.prototype, "props", {
              set: function() {
                throw Error();
              }
            }), typeof Reflect == "object" && Reflect.construct) {
              try {
                Reflect.construct(he, []);
              } catch (Hn) {
                I = Hn;
              }
              Reflect.construct(h, [], he);
            } else {
              try {
                he.call();
              } catch (Hn) {
                I = Hn;
              }
              h.call(he.prototype);
            }
          } else {
            try {
              throw Error();
            } catch (Hn) {
              I = Hn;
            }
            h();
          }
        } catch (Hn) {
          if (Hn && I && typeof Hn.stack == "string") {
            for (var qe = Hn.stack.split(`
`), jt = I.stack.split(`
`), Kt = qe.length - 1, wn = jt.length - 1; Kt >= 1 && wn >= 0 && qe[Kt] !== jt[wn]; )
              wn--;
            for (; Kt >= 1 && wn >= 0; Kt--, wn--)
              if (qe[Kt] !== jt[wn]) {
                if (Kt !== 1 || wn !== 1)
                  do
                    if (Kt--, wn--, wn < 0 || qe[Kt] !== jt[wn]) {
                      var xn = `
` + qe[Kt].replace(" at new ", " at ");
                      return h.displayName && xn.includes("<anonymous>") && (xn = xn.replace("<anonymous>", h.displayName)), typeof h == "function" && fn.set(h, xn), xn;
                    }
                  while (Kt >= 1 && wn >= 0);
                break;
              }
          }
        } finally {
          At = !1, yt.current = Be, Mt(), Error.prepareStackTrace = ue;
        }
        var Dt = h ? h.displayName || h.name : "", Cn = Dt ? wt(Dt) : "";
        return typeof h == "function" && fn.set(h, Cn), Cn;
      }
      function ya(h, T, P) {
        return Pa(h, !1);
      }
      function go(h) {
        var T = h.prototype;
        return !!(T && T.isReactComponent);
      }
      function ga(h, T, P) {
        if (h == null)
          return "";
        if (typeof h == "function")
          return Pa(h, go(h));
        if (typeof h == "string")
          return wt(h);
        switch (h) {
          case ne:
            return wt("Suspense");
          case Te:
            return wt("SuspenseList");
        }
        if (typeof h == "object")
          switch (h.$$typeof) {
            case Ge:
              return ya(h.render);
            case se:
              return ga(h.type, T, P);
            case Me: {
              var I = h, ue = I._payload, Be = I._init;
              try {
                return ga(Be(ue), T, P);
              } catch {
              }
            }
          }
        return "";
      }
      var Vt = {}, _i = Ht.ReactDebugCurrentFrame;
      function zt(h) {
        if (h) {
          var T = h._owner, P = ga(h.type, h._source, T ? T.type : null);
          _i.setExtraStackFrame(P);
        } else
          _i.setExtraStackFrame(null);
      }
      function So(h, T, P, I, ue) {
        {
          var Be = Function.call.bind(Ye);
          for (var he in h)
            if (Be(h, he)) {
              var qe = void 0;
              try {
                if (typeof h[he] != "function") {
                  var jt = Error((I || "React class") + ": " + P + " type `" + he + "` is invalid; it must be a function, usually from the `prop-types` package, but received `" + typeof h[he] + "`.This often happens because of typos such as `PropTypes.function` instead of `PropTypes.func`.");
                  throw jt.name = "Invariant Violation", jt;
                }
                qe = h[he](T, he, I, P, null, "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED");
              } catch (Kt) {
                qe = Kt;
              }
              qe && !(qe instanceof Error) && (zt(ue), Se("%s: type specification of %s `%s` is invalid; the type checker function must return `null` or an `Error` but returned a %s. You may have forgotten to pass an argument to the type checker creator (arrayOf, instanceOf, objectOf, oneOf, oneOfType, and shape all require an argument).", I || "React class", P, he, typeof qe), zt(null)), qe instanceof Error && !(qe.message in Vt) && (Vt[qe.message] = !0, zt(ue), Se("Failed %s type: %s", P, qe.message), zt(null));
            }
        }
      }
      function mr(h) {
        if (h) {
          var T = h._owner, P = ga(h.type, h._source, T ? T.type : null);
          Xt(P);
        } else
          Xt(null);
      }
      var tt;
      tt = !1;
      function Ui() {
        if (st.current) {
          var h = Qn(st.current.type);
          if (h)
            return `

Check the render method of \`` + h + "`.";
        }
        return "";
      }
      function yr(h) {
        if (h !== void 0) {
          var T = h.fileName.replace(/^.*[\\\/]/, ""), P = h.lineNumber;
          return `

Check your code at ` + T + ":" + P + ".";
        }
        return "";
      }
      function Fi(h) {
        return h != null ? yr(h.__source) : "";
      }
      var ea = {};
      function Hi(h) {
        var T = Ui();
        if (!T) {
          var P = typeof h == "string" ? h : h.displayName || h.name;
          P && (T = `

Check the top-level render call using <` + P + ">.");
        }
        return T;
      }
      function Nn(h, T) {
        if (!(!h._store || h._store.validated || h.key != null)) {
          h._store.validated = !0;
          var P = Hi(T);
          if (!ea[P]) {
            ea[P] = !0;
            var I = "";
            h && h._owner && h._owner !== st.current && (I = " It was passed a child from " + Qn(h._owner.type) + "."), mr(h), Se('Each child in a list should have a unique "key" prop.%s%s See https://reactjs.org/link/warning-keys for more information.', P, I), mr(null);
          }
        }
      }
      function Sn(h, T) {
        if (typeof h == "object") {
          if (jn(h))
            for (var P = 0; P < h.length; P++) {
              var I = h[P];
              Rn(I) && Nn(I, T);
            }
          else if (Rn(h))
            h._store && (h._store.validated = !0);
          else if (h) {
            var ue = gt(h);
            if (typeof ue == "function" && ue !== h.entries)
              for (var Be = ue.call(h), he; !(he = Be.next()).done; )
                Rn(he.value) && Nn(he.value, T);
          }
        }
      }
      function Ul(h) {
        {
          var T = h.type;
          if (T == null || typeof T == "string")
            return;
          var P;
          if (typeof T == "function")
            P = T.propTypes;
          else if (typeof T == "object" && (T.$$typeof === Ge || // Note: Memo only checks outer props here.
          // Inner props are checked in the reconciler.
          T.$$typeof === se))
            P = T.propTypes;
          else
            return;
          if (P) {
            var I = Qn(T);
            So(P, h.props, "prop", I, h);
          } else if (T.PropTypes !== void 0 && !tt) {
            tt = !0;
            var ue = Qn(T);
            Se("Component %s declared `PropTypes` instead of `propTypes`. Did you misspell the property assignment?", ue || "Unknown");
          }
          typeof T.getDefaultProps == "function" && !T.getDefaultProps.isReactClassApproved && Se("getDefaultProps is only used on classic React.createClass definitions. Use a static property named `defaultProps` instead.");
        }
      }
      function gr(h) {
        {
          for (var T = Object.keys(h.props), P = 0; P < T.length; P++) {
            var I = T[P];
            if (I !== "children" && I !== "key") {
              mr(h), Se("Invalid prop `%s` supplied to `React.Fragment`. React.Fragment can only have `key` and `children` props.", I), mr(null);
              break;
            }
          }
          h.ref !== null && (mr(h), Se("Invalid attribute `ref` supplied to `React.Fragment`."), mr(null));
        }
      }
      function ta(h, T, P) {
        var I = G(h);
        if (!I) {
          var ue = "";
          (h === void 0 || typeof h == "object" && h !== null && Object.keys(h).length === 0) && (ue += " You likely forgot to export your component from the file it's defined in, or you might have mixed up default and named imports.");
          var Be = Fi(T);
          Be ? ue += Be : ue += Ui();
          var he;
          h === null ? he = "null" : jn(h) ? he = "array" : h !== void 0 && h.$$typeof === K ? (he = "<" + (Qn(h.type) || "Unknown") + " />", ue = " Did you accidentally export a JSX literal instead of a component?") : he = typeof h, Se("React.createElement: type is invalid -- expected a string (for built-in components) or a class/function (for composite components) but got: %s.%s", he, ue);
        }
        var qe = Ct.apply(this, arguments);
        if (qe == null)
          return qe;
        if (I)
          for (var jt = 2; jt < arguments.length; jt++)
            Sn(arguments[jt], h);
        return h === X ? gr(qe) : Ul(qe), qe;
      }
      var ti = !1;
      function xo(h) {
        var T = ta.bind(null, h);
        return T.type = h, ti || (ti = !0, Bt("React.createFactory() is deprecated and will be removed in a future major release. Consider using JSX or use React.createElement() directly instead.")), Object.defineProperty(T, "type", {
          enumerable: !1,
          get: function() {
            return Bt("Factory.type is deprecated. Access the class directly before passing it to createFactory."), Object.defineProperty(this, "type", {
              value: h
            }), h;
          }
        }), T;
      }
      function ts(h, T, P) {
        for (var I = hn.apply(this, arguments), ue = 2; ue < arguments.length; ue++)
          Sn(arguments[ue], I.type);
        return Ul(I), I;
      }
      function ns(h, T) {
        var P = Et.transition;
        Et.transition = {};
        var I = Et.transition;
        Et.transition._updatedFibers = /* @__PURE__ */ new Set();
        try {
          h();
        } finally {
          if (Et.transition = P, P === null && I._updatedFibers) {
            var ue = I._updatedFibers.size;
            ue > 10 && Bt("Detected a large number of updates inside startTransition. If this is due to a subscription please re-write it to use React provided hooks. Otherwise concurrent mode guarantees are off the table."), I._updatedFibers.clear();
          }
        }
      }
      var Fl = !1, Co = null;
      function ed(h) {
        if (Co === null)
          try {
            var T = ("require" + Math.random()).slice(0, 7), P = b && b[T];
            Co = P.call(b, "timers").setImmediate;
          } catch {
            Co = function(ue) {
              Fl === !1 && (Fl = !0, typeof MessageChannel > "u" && Se("This browser does not have a MessageChannel implementation, so enqueuing tasks via await act(async () => ...) will fail. Please file an issue at https://github.com/facebook/react/issues if you encounter this warning."));
              var Be = new MessageChannel();
              Be.port1.onmessage = ue, Be.port2.postMessage(void 0);
            };
          }
        return Co(h);
      }
      var ni = 0, Ti = !1;
      function Pi(h) {
        {
          var T = ni;
          ni++, ze.current === null && (ze.current = []);
          var P = ze.isBatchingLegacy, I;
          try {
            if (ze.isBatchingLegacy = !0, I = h(), !P && ze.didScheduleLegacyUpdate) {
              var ue = ze.current;
              ue !== null && (ze.didScheduleLegacyUpdate = !1, Hl(ue));
            }
          } catch (Dt) {
            throw ri(T), Dt;
          } finally {
            ze.isBatchingLegacy = P;
          }
          if (I !== null && typeof I == "object" && typeof I.then == "function") {
            var Be = I, he = !1, qe = {
              then: function(Dt, Cn) {
                he = !0, Be.then(function(Hn) {
                  ri(T), ni === 0 ? su(Hn, Dt, Cn) : Dt(Hn);
                }, function(Hn) {
                  ri(T), Cn(Hn);
                });
              }
            };
            return !Ti && typeof Promise < "u" && Promise.resolve().then(function() {
            }).then(function() {
              he || (Ti = !0, Se("You called act(async () => ...) without await. This could lead to unexpected testing behaviour, interleaving multiple act calls and mixing their scopes. You should - await act(async () => ...);"));
            }), qe;
          } else {
            var jt = I;
            if (ri(T), ni === 0) {
              var Kt = ze.current;
              Kt !== null && (Hl(Kt), ze.current = null);
              var wn = {
                then: function(Dt, Cn) {
                  ze.current === null ? (ze.current = [], su(jt, Dt, Cn)) : Dt(jt);
                }
              };
              return wn;
            } else {
              var xn = {
                then: function(Dt, Cn) {
                  Dt(jt);
                }
              };
              return xn;
            }
          }
        }
      }
      function ri(h) {
        h !== ni - 1 && Se("You seem to have overlapping act() calls, this is not supported. Be sure to await previous act() calls before making a new one. "), ni = h;
      }
      function su(h, T, P) {
        {
          var I = ze.current;
          if (I !== null)
            try {
              Hl(I), ed(function() {
                I.length === 0 ? (ze.current = null, T(h)) : su(h, T, P);
              });
            } catch (ue) {
              P(ue);
            }
          else
            T(h);
        }
      }
      var cu = !1;
      function Hl(h) {
        if (!cu) {
          cu = !0;
          var T = 0;
          try {
            for (; T < h.length; T++) {
              var P = h[T];
              do
                P = P(!0);
              while (P !== null);
            }
            h.length = 0;
          } catch (I) {
            throw h = h.slice(T + 1), I;
          } finally {
            cu = !1;
          }
        }
      }
      var bo = ta, fu = ts, du = xo, Ri = {
        map: Za,
        forEach: sl,
        count: ul,
        toArray: Aa,
        only: ei
      };
      C.Children = Ri, C.Component = Ue, C.Fragment = X, C.Profiler = xe, C.PureComponent = at, C.StrictMode = g, C.Suspense = ne, C.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Ht, C.act = Pi, C.cloneElement = fu, C.createContext = Ci, C.createElement = bo, C.createFactory = du, C.createRef = In, C.forwardRef = hr, C.isValidElement = Rn, C.lazy = zn, C.memo = oe, C.startTransition = ns, C.unstable_act = Pi, C.useCallback = ir, C.useContext = ct, C.useDebugValue = ft, C.useDeferredValue = ma, C.useEffect = Rt, C.useId = cl, C.useImperativeHandle = Ha, C.useInsertionEffect = gn, C.useLayoutEffect = Yt, C.useMemo = Fa, C.useReducer = kt, C.useRef = Tt, C.useState = ot, C.useSyncExternalStore = Ai, C.useTransition = dt, C.version = E, typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(new Error());
    })();
  })(lv, lv.exports)), lv.exports;
}
var uE;
function uv() {
  return uE || (uE = 1, process.env.NODE_ENV === "production" ? ty.exports = yk() : ty.exports = gk()), ty.exports;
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
var sE;
function Sk() {
  if (sE) return av;
  sE = 1;
  var b = uv(), C = Symbol.for("react.element"), E = Symbol.for("react.fragment"), K = Object.prototype.hasOwnProperty, L = b.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, X = { key: !0, ref: !0, __self: !0, __source: !0 };
  function g(xe, ie, fe) {
    var Ge, ne = {}, Te = null, se = null;
    fe !== void 0 && (Te = "" + fe), ie.key !== void 0 && (Te = "" + ie.key), ie.ref !== void 0 && (se = ie.ref);
    for (Ge in ie) K.call(ie, Ge) && !X.hasOwnProperty(Ge) && (ne[Ge] = ie[Ge]);
    if (xe && xe.defaultProps) for (Ge in ie = xe.defaultProps, ie) ne[Ge] === void 0 && (ne[Ge] = ie[Ge]);
    return { $$typeof: C, type: xe, key: Te, ref: se, props: ne, _owner: L.current };
  }
  return av.Fragment = E, av.jsx = g, av.jsxs = g, av;
}
var iv = {};
/**
 * @license React
 * react-jsx-runtime.development.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var cE;
function xk() {
  return cE || (cE = 1, process.env.NODE_ENV !== "production" && (function() {
    var b = uv(), C = Symbol.for("react.element"), E = Symbol.for("react.portal"), K = Symbol.for("react.fragment"), L = Symbol.for("react.strict_mode"), X = Symbol.for("react.profiler"), g = Symbol.for("react.provider"), xe = Symbol.for("react.context"), ie = Symbol.for("react.forward_ref"), fe = Symbol.for("react.suspense"), Ge = Symbol.for("react.suspense_list"), ne = Symbol.for("react.memo"), Te = Symbol.for("react.lazy"), se = Symbol.for("react.offscreen"), Me = Symbol.iterator, Xe = "@@iterator";
    function Ze(R) {
      if (R === null || typeof R != "object")
        return null;
      var G = Me && R[Me] || R[Xe];
      return typeof G == "function" ? G : null;
    }
    var lt = b.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
    function gt(R) {
      {
        for (var G = arguments.length, oe = new Array(G > 1 ? G - 1 : 0), Ce = 1; Ce < G; Ce++)
          oe[Ce - 1] = arguments[Ce];
        et("error", R, oe);
      }
    }
    function et(R, G, oe) {
      {
        var Ce = lt.ReactDebugCurrentFrame, ct = Ce.getStackAddendum();
        ct !== "" && (G += "%s", oe = oe.concat([ct]));
        var ot = oe.map(function(kt) {
          return String(kt);
        });
        ot.unshift("Warning: " + G), Function.prototype.apply.call(console[R], console, ot);
      }
    }
    var Et = !1, ze = !1, st = !1, $e = !1, _t = !1, Xt;
    Xt = Symbol.for("react.module.reference");
    function ln(R) {
      return !!(typeof R == "string" || typeof R == "function" || R === K || R === X || _t || R === L || R === fe || R === Ge || $e || R === se || Et || ze || st || typeof R == "object" && R !== null && (R.$$typeof === Te || R.$$typeof === ne || R.$$typeof === g || R.$$typeof === xe || R.$$typeof === ie || // This needs to include all possible module reference object
      // types supported by any Flight configuration anywhere since
      // we don't know which Flight build this will end up being used
      // with.
      R.$$typeof === Xt || R.getModuleId !== void 0));
    }
    function on(R, G, oe) {
      var Ce = R.displayName;
      if (Ce)
        return Ce;
      var ct = G.displayName || G.name || "";
      return ct !== "" ? oe + "(" + ct + ")" : oe;
    }
    function Ft(R) {
      return R.displayName || "Context";
    }
    function de(R) {
      if (R == null)
        return null;
      if (typeof R.tag == "number" && gt("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."), typeof R == "function")
        return R.displayName || R.name || null;
      if (typeof R == "string")
        return R;
      switch (R) {
        case K:
          return "Fragment";
        case E:
          return "Portal";
        case X:
          return "Profiler";
        case L:
          return "StrictMode";
        case fe:
          return "Suspense";
        case Ge:
          return "SuspenseList";
      }
      if (typeof R == "object")
        switch (R.$$typeof) {
          case xe:
            var G = R;
            return Ft(G) + ".Consumer";
          case g:
            var oe = R;
            return Ft(oe._context) + ".Provider";
          case ie:
            return on(R, R.render, "ForwardRef");
          case ne:
            var Ce = R.displayName || null;
            return Ce !== null ? Ce : de(R.type) || "Memo";
          case Te: {
            var ct = R, ot = ct._payload, kt = ct._init;
            try {
              return de(kt(ot));
            } catch {
              return null;
            }
          }
        }
      return null;
    }
    var Lt = Object.assign, Ht = 0, Bt, Se, le, Oe, pe, j, Q;
    function Je() {
    }
    Je.__reactDisabledLog = !0;
    function Ue() {
      {
        if (Ht === 0) {
          Bt = console.log, Se = console.info, le = console.warn, Oe = console.error, pe = console.group, j = console.groupCollapsed, Q = console.groupEnd;
          var R = {
            configurable: !0,
            enumerable: !0,
            value: Je,
            writable: !0
          };
          Object.defineProperties(console, {
            info: R,
            log: R,
            warn: R,
            error: R,
            group: R,
            groupCollapsed: R,
            groupEnd: R
          });
        }
        Ht++;
      }
    }
    function vt() {
      {
        if (Ht--, Ht === 0) {
          var R = {
            configurable: !0,
            enumerable: !0,
            writable: !0
          };
          Object.defineProperties(console, {
            log: Lt({}, R, {
              value: Bt
            }),
            info: Lt({}, R, {
              value: Se
            }),
            warn: Lt({}, R, {
              value: le
            }),
            error: Lt({}, R, {
              value: Oe
            }),
            group: Lt({}, R, {
              value: pe
            }),
            groupCollapsed: Lt({}, R, {
              value: j
            }),
            groupEnd: Lt({}, R, {
              value: Q
            })
          });
        }
        Ht < 0 && gt("disabledDepth fell below zero. This is a bug in React. Please file an issue.");
      }
    }
    var St = lt.ReactCurrentDispatcher, rt;
    function xt(R, G, oe) {
      {
        if (rt === void 0)
          try {
            throw Error();
          } catch (ct) {
            var Ce = ct.stack.trim().match(/\n( *(at )?)/);
            rt = Ce && Ce[1] || "";
          }
        return `
` + rt + R;
      }
    }
    var at = !1, un;
    {
      var In = typeof WeakMap == "function" ? WeakMap : Map;
      un = new In();
    }
    function Er(R, G) {
      if (!R || at)
        return "";
      {
        var oe = un.get(R);
        if (oe !== void 0)
          return oe;
      }
      var Ce;
      at = !0;
      var ct = Error.prepareStackTrace;
      Error.prepareStackTrace = void 0;
      var ot;
      ot = St.current, St.current = null, Ue();
      try {
        if (G) {
          var kt = function() {
            throw Error();
          };
          if (Object.defineProperty(kt.prototype, "props", {
            set: function() {
              throw Error();
            }
          }), typeof Reflect == "object" && Reflect.construct) {
            try {
              Reflect.construct(kt, []);
            } catch (ft) {
              Ce = ft;
            }
            Reflect.construct(R, [], kt);
          } else {
            try {
              kt.call();
            } catch (ft) {
              Ce = ft;
            }
            R.call(kt.prototype);
          }
        } else {
          try {
            throw Error();
          } catch (ft) {
            Ce = ft;
          }
          R();
        }
      } catch (ft) {
        if (ft && Ce && typeof ft.stack == "string") {
          for (var Tt = ft.stack.split(`
`), Rt = Ce.stack.split(`
`), gn = Tt.length - 1, Yt = Rt.length - 1; gn >= 1 && Yt >= 0 && Tt[gn] !== Rt[Yt]; )
            Yt--;
          for (; gn >= 1 && Yt >= 0; gn--, Yt--)
            if (Tt[gn] !== Rt[Yt]) {
              if (gn !== 1 || Yt !== 1)
                do
                  if (gn--, Yt--, Yt < 0 || Tt[gn] !== Rt[Yt]) {
                    var ir = `
` + Tt[gn].replace(" at new ", " at ");
                    return R.displayName && ir.includes("<anonymous>") && (ir = ir.replace("<anonymous>", R.displayName)), typeof R == "function" && un.set(R, ir), ir;
                  }
                while (gn >= 1 && Yt >= 0);
              break;
            }
        }
      } finally {
        at = !1, St.current = ot, vt(), Error.prepareStackTrace = ct;
      }
      var Fa = R ? R.displayName || R.name : "", Ha = Fa ? xt(Fa) : "";
      return typeof R == "function" && un.set(R, Ha), Ha;
    }
    function jn(R, G, oe) {
      return Er(R, !1);
    }
    function nr(R) {
      var G = R.prototype;
      return !!(G && G.isReactComponent);
    }
    function Yn(R, G, oe) {
      if (R == null)
        return "";
      if (typeof R == "function")
        return Er(R, nr(R));
      if (typeof R == "string")
        return xt(R);
      switch (R) {
        case fe:
          return xt("Suspense");
        case Ge:
          return xt("SuspenseList");
      }
      if (typeof R == "object")
        switch (R.$$typeof) {
          case ie:
            return jn(R.render);
          case ne:
            return Yn(R.type, G, oe);
          case Te: {
            var Ce = R, ct = Ce._payload, ot = Ce._init;
            try {
              return Yn(ot(ct), G, oe);
            } catch {
            }
          }
        }
      return "";
    }
    var Ln = Object.prototype.hasOwnProperty, Fn = {}, za = lt.ReactDebugCurrentFrame;
    function jr(R) {
      if (R) {
        var G = R._owner, oe = Yn(R.type, R._source, G ? G.type : null);
        za.setExtraStackFrame(oe);
      } else
        za.setExtraStackFrame(null);
    }
    function Qn(R, G, oe, Ce, ct) {
      {
        var ot = Function.call.bind(Ln);
        for (var kt in R)
          if (ot(R, kt)) {
            var Tt = void 0;
            try {
              if (typeof R[kt] != "function") {
                var Rt = Error((Ce || "React class") + ": " + oe + " type `" + kt + "` is invalid; it must be a function, usually from the `prop-types` package, but received `" + typeof R[kt] + "`.This often happens because of typos such as `PropTypes.function` instead of `PropTypes.func`.");
                throw Rt.name = "Invariant Violation", Rt;
              }
              Tt = R[kt](G, kt, Ce, oe, null, "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED");
            } catch (gn) {
              Tt = gn;
            }
            Tt && !(Tt instanceof Error) && (jr(ct), gt("%s: type specification of %s `%s` is invalid; the type checker function must return `null` or an `Error` but returned a %s. You may have forgotten to pass an argument to the type checker creator (arrayOf, instanceOf, objectOf, oneOf, oneOfType, and shape all require an argument).", Ce || "React class", oe, kt, typeof Tt), jr(null)), Tt instanceof Error && !(Tt.message in Fn) && (Fn[Tt.message] = !0, jr(ct), gt("Failed %s type: %s", oe, Tt.message), jr(null));
          }
      }
    }
    var Ye = Array.isArray;
    function Gn(R) {
      return Ye(R);
    }
    function mt(R) {
      {
        var G = typeof Symbol == "function" && Symbol.toStringTag, oe = G && R[Symbol.toStringTag] || R.constructor.name || "Object";
        return oe;
      }
    }
    function sn(R) {
      try {
        return vn(R), !1;
      } catch {
        return !0;
      }
    }
    function vn(R) {
      return "" + R;
    }
    function _r(R) {
      if (sn(R))
        return gt("The provided key is an unsupported type %s. This value must be coerced to a string before before using it here.", mt(R)), vn(R);
    }
    var Tr = lt.ReactCurrentOwner, Lr = {
      key: !0,
      ref: !0,
      __self: !0,
      __source: !0
    }, Zr, ce;
    function je(R) {
      if (Ln.call(R, "ref")) {
        var G = Object.getOwnPropertyDescriptor(R, "ref").get;
        if (G && G.isReactWarning)
          return !1;
      }
      return R.ref !== void 0;
    }
    function Ct(R) {
      if (Ln.call(R, "key")) {
        var G = Object.getOwnPropertyDescriptor(R, "key").get;
        if (G && G.isReactWarning)
          return !1;
      }
      return R.key !== void 0;
    }
    function Pt(R, G) {
      typeof R.ref == "string" && Tr.current;
    }
    function hn(R, G) {
      {
        var oe = function() {
          Zr || (Zr = !0, gt("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://reactjs.org/link/special-props)", G));
        };
        oe.isReactWarning = !0, Object.defineProperty(R, "key", {
          get: oe,
          configurable: !0
        });
      }
    }
    function Rn(R, G) {
      {
        var oe = function() {
          ce || (ce = !0, gt("%s: `ref` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://reactjs.org/link/special-props)", G));
        };
        oe.isReactWarning = !0, Object.defineProperty(R, "ref", {
          get: oe,
          configurable: !0
        });
      }
    }
    var mn = function(R, G, oe, Ce, ct, ot, kt) {
      var Tt = {
        // This tag allows us to uniquely identify this as a React Element
        $$typeof: C,
        // Built-in properties that belong on the element
        type: R,
        key: G,
        ref: oe,
        props: kt,
        // Record the component responsible for creating this element.
        _owner: ot
      };
      return Tt._store = {}, Object.defineProperty(Tt._store, "validated", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: !1
      }), Object.defineProperty(Tt, "_self", {
        configurable: !1,
        enumerable: !1,
        writable: !1,
        value: Ce
      }), Object.defineProperty(Tt, "_source", {
        configurable: !1,
        enumerable: !1,
        writable: !1,
        value: ct
      }), Object.freeze && (Object.freeze(Tt.props), Object.freeze(Tt)), Tt;
    };
    function rr(R, G, oe, Ce, ct) {
      {
        var ot, kt = {}, Tt = null, Rt = null;
        oe !== void 0 && (_r(oe), Tt = "" + oe), Ct(G) && (_r(G.key), Tt = "" + G.key), je(G) && (Rt = G.ref, Pt(G, ct));
        for (ot in G)
          Ln.call(G, ot) && !Lr.hasOwnProperty(ot) && (kt[ot] = G[ot]);
        if (R && R.defaultProps) {
          var gn = R.defaultProps;
          for (ot in gn)
            kt[ot] === void 0 && (kt[ot] = gn[ot]);
        }
        if (Tt || Rt) {
          var Yt = typeof R == "function" ? R.displayName || R.name || "Unknown" : R;
          Tt && hn(kt, Yt), Rt && Rn(kt, Yt);
        }
        return mn(R, Tt, Rt, ct, Ce, Tr.current, kt);
      }
    }
    var yn = lt.ReactCurrentOwner, cn = lt.ReactDebugCurrentFrame;
    function It(R) {
      if (R) {
        var G = R._owner, oe = Yn(R.type, R._source, G ? G.type : null);
        cn.setExtraStackFrame(oe);
      } else
        cn.setExtraStackFrame(null);
    }
    var qn;
    qn = !1;
    function Mn(R) {
      return typeof R == "object" && R !== null && R.$$typeof === C;
    }
    function Gr() {
      {
        if (yn.current) {
          var R = de(yn.current.type);
          if (R)
            return `

Check the render method of \`` + R + "`.";
        }
        return "";
      }
    }
    function Za(R) {
      return "";
    }
    var ul = {};
    function sl(R) {
      {
        var G = Gr();
        if (!G) {
          var oe = typeof R == "string" ? R : R.displayName || R.name;
          oe && (G = `

Check the top-level render call using <` + oe + ">.");
        }
        return G;
      }
    }
    function Aa(R, G) {
      {
        if (!R._store || R._store.validated || R.key != null)
          return;
        R._store.validated = !0;
        var oe = sl(G);
        if (ul[oe])
          return;
        ul[oe] = !0;
        var Ce = "";
        R && R._owner && R._owner !== yn.current && (Ce = " It was passed a child from " + de(R._owner.type) + "."), It(R), gt('Each child in a list should have a unique "key" prop.%s%s See https://reactjs.org/link/warning-keys for more information.', oe, Ce), It(null);
      }
    }
    function ei(R, G) {
      {
        if (typeof R != "object")
          return;
        if (Gn(R))
          for (var oe = 0; oe < R.length; oe++) {
            var Ce = R[oe];
            Mn(Ce) && Aa(Ce, G);
          }
        else if (Mn(R))
          R._store && (R._store.validated = !0);
        else if (R) {
          var ct = Ze(R);
          if (typeof ct == "function" && ct !== R.entries)
            for (var ot = ct.call(R), kt; !(kt = ot.next()).done; )
              Mn(kt.value) && Aa(kt.value, G);
        }
      }
    }
    function Ci(R) {
      {
        var G = R.type;
        if (G == null || typeof G == "string")
          return;
        var oe;
        if (typeof G == "function")
          oe = G.propTypes;
        else if (typeof G == "object" && (G.$$typeof === ie || // Note: Memo only checks outer props here.
        // Inner props are checked in the reconciler.
        G.$$typeof === ne))
          oe = G.propTypes;
        else
          return;
        if (oe) {
          var Ce = de(G);
          Qn(oe, R.props, "prop", Ce, R);
        } else if (G.PropTypes !== void 0 && !qn) {
          qn = !0;
          var ct = de(G);
          gt("Component %s declared `PropTypes` instead of `propTypes`. Did you misspell the property assignment?", ct || "Unknown");
        }
        typeof G.getDefaultProps == "function" && !G.getDefaultProps.isReactClassApproved && gt("getDefaultProps is only used on classic React.createClass definitions. Use a static property named `defaultProps` instead.");
      }
    }
    function Mr(R) {
      {
        for (var G = Object.keys(R.props), oe = 0; oe < G.length; oe++) {
          var Ce = G[oe];
          if (Ce !== "children" && Ce !== "key") {
            It(R), gt("Invalid prop `%s` supplied to `React.Fragment`. React.Fragment can only have `key` and `children` props.", Ce), It(null);
            break;
          }
        }
        R.ref !== null && (It(R), gt("Invalid attribute `ref` supplied to `React.Fragment`."), It(null));
      }
    }
    var Rr = {};
    function ar(R, G, oe, Ce, ct, ot) {
      {
        var kt = ln(R);
        if (!kt) {
          var Tt = "";
          (R === void 0 || typeof R == "object" && R !== null && Object.keys(R).length === 0) && (Tt += " You likely forgot to export your component from the file it's defined in, or you might have mixed up default and named imports.");
          var Rt = Za();
          Rt ? Tt += Rt : Tt += Gr();
          var gn;
          R === null ? gn = "null" : Gn(R) ? gn = "array" : R !== void 0 && R.$$typeof === C ? (gn = "<" + (de(R.type) || "Unknown") + " />", Tt = " Did you accidentally export a JSX literal instead of a component?") : gn = typeof R, gt("React.jsx: type is invalid -- expected a string (for built-in components) or a class/function (for composite components) but got: %s.%s", gn, Tt);
        }
        var Yt = rr(R, G, oe, ct, ot);
        if (Yt == null)
          return Yt;
        if (kt) {
          var ir = G.children;
          if (ir !== void 0)
            if (Ce)
              if (Gn(ir)) {
                for (var Fa = 0; Fa < ir.length; Fa++)
                  ei(ir[Fa], R);
                Object.freeze && Object.freeze(ir);
              } else
                gt("React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead.");
            else
              ei(ir, R);
        }
        if (Ln.call(G, "key")) {
          var Ha = de(R), ft = Object.keys(G).filter(function(cl) {
            return cl !== "key";
          }), dt = ft.length > 0 ? "{key: someKey, " + ft.join(": ..., ") + ": ...}" : "{key: someKey}";
          if (!Rr[Ha + dt]) {
            var ma = ft.length > 0 ? "{" + ft.join(": ..., ") + ": ...}" : "{}";
            gt(`A props object containing a "key" prop is being spread into JSX:
  let props = %s;
  <%s {...props} />
React keys must be passed directly to JSX without using spread:
  let props = %s;
  <%s key={someKey} {...props} />`, dt, Ha, ma, Ha), Rr[Ha + dt] = !0;
          }
        }
        return R === K ? Mr(Yt) : Ci(Yt), Yt;
      }
    }
    function ha(R, G, oe) {
      return ar(R, G, oe, !0);
    }
    function Ua(R, G, oe) {
      return ar(R, G, oe, !1);
    }
    var zn = Ua, hr = ha;
    iv.Fragment = K, iv.jsx = zn, iv.jsxs = hr;
  })()), iv;
}
var fE;
function Ck() {
  return fE || (fE = 1, process.env.NODE_ENV === "production" ? ey.exports = Sk() : ey.exports = xk()), ey.exports;
}
var S = Ck(), Jf = {}, ny = { exports: {} }, Si = {}, ry = { exports: {} }, xx = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var dE;
function bk() {
  return dE || (dE = 1, (function(b) {
    function C(le, Oe) {
      var pe = le.length;
      le.push(Oe);
      e: for (; 0 < pe; ) {
        var j = pe - 1 >>> 1, Q = le[j];
        if (0 < L(Q, Oe)) le[j] = Oe, le[pe] = Q, pe = j;
        else break e;
      }
    }
    function E(le) {
      return le.length === 0 ? null : le[0];
    }
    function K(le) {
      if (le.length === 0) return null;
      var Oe = le[0], pe = le.pop();
      if (pe !== Oe) {
        le[0] = pe;
        e: for (var j = 0, Q = le.length, Je = Q >>> 1; j < Je; ) {
          var Ue = 2 * (j + 1) - 1, vt = le[Ue], St = Ue + 1, rt = le[St];
          if (0 > L(vt, pe)) St < Q && 0 > L(rt, vt) ? (le[j] = rt, le[St] = pe, j = St) : (le[j] = vt, le[Ue] = pe, j = Ue);
          else if (St < Q && 0 > L(rt, pe)) le[j] = rt, le[St] = pe, j = St;
          else break e;
        }
      }
      return Oe;
    }
    function L(le, Oe) {
      var pe = le.sortIndex - Oe.sortIndex;
      return pe !== 0 ? pe : le.id - Oe.id;
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
      var X = performance;
      b.unstable_now = function() {
        return X.now();
      };
    } else {
      var g = Date, xe = g.now();
      b.unstable_now = function() {
        return g.now() - xe;
      };
    }
    var ie = [], fe = [], Ge = 1, ne = null, Te = 3, se = !1, Me = !1, Xe = !1, Ze = typeof setTimeout == "function" ? setTimeout : null, lt = typeof clearTimeout == "function" ? clearTimeout : null, gt = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function et(le) {
      for (var Oe = E(fe); Oe !== null; ) {
        if (Oe.callback === null) K(fe);
        else if (Oe.startTime <= le) K(fe), Oe.sortIndex = Oe.expirationTime, C(ie, Oe);
        else break;
        Oe = E(fe);
      }
    }
    function Et(le) {
      if (Xe = !1, et(le), !Me) if (E(ie) !== null) Me = !0, Bt(ze);
      else {
        var Oe = E(fe);
        Oe !== null && Se(Et, Oe.startTime - le);
      }
    }
    function ze(le, Oe) {
      Me = !1, Xe && (Xe = !1, lt(_t), _t = -1), se = !0;
      var pe = Te;
      try {
        for (et(Oe), ne = E(ie); ne !== null && (!(ne.expirationTime > Oe) || le && !on()); ) {
          var j = ne.callback;
          if (typeof j == "function") {
            ne.callback = null, Te = ne.priorityLevel;
            var Q = j(ne.expirationTime <= Oe);
            Oe = b.unstable_now(), typeof Q == "function" ? ne.callback = Q : ne === E(ie) && K(ie), et(Oe);
          } else K(ie);
          ne = E(ie);
        }
        if (ne !== null) var Je = !0;
        else {
          var Ue = E(fe);
          Ue !== null && Se(Et, Ue.startTime - Oe), Je = !1;
        }
        return Je;
      } finally {
        ne = null, Te = pe, se = !1;
      }
    }
    var st = !1, $e = null, _t = -1, Xt = 5, ln = -1;
    function on() {
      return !(b.unstable_now() - ln < Xt);
    }
    function Ft() {
      if ($e !== null) {
        var le = b.unstable_now();
        ln = le;
        var Oe = !0;
        try {
          Oe = $e(!0, le);
        } finally {
          Oe ? de() : (st = !1, $e = null);
        }
      } else st = !1;
    }
    var de;
    if (typeof gt == "function") de = function() {
      gt(Ft);
    };
    else if (typeof MessageChannel < "u") {
      var Lt = new MessageChannel(), Ht = Lt.port2;
      Lt.port1.onmessage = Ft, de = function() {
        Ht.postMessage(null);
      };
    } else de = function() {
      Ze(Ft, 0);
    };
    function Bt(le) {
      $e = le, st || (st = !0, de());
    }
    function Se(le, Oe) {
      _t = Ze(function() {
        le(b.unstable_now());
      }, Oe);
    }
    b.unstable_IdlePriority = 5, b.unstable_ImmediatePriority = 1, b.unstable_LowPriority = 4, b.unstable_NormalPriority = 3, b.unstable_Profiling = null, b.unstable_UserBlockingPriority = 2, b.unstable_cancelCallback = function(le) {
      le.callback = null;
    }, b.unstable_continueExecution = function() {
      Me || se || (Me = !0, Bt(ze));
    }, b.unstable_forceFrameRate = function(le) {
      0 > le || 125 < le ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : Xt = 0 < le ? Math.floor(1e3 / le) : 5;
    }, b.unstable_getCurrentPriorityLevel = function() {
      return Te;
    }, b.unstable_getFirstCallbackNode = function() {
      return E(ie);
    }, b.unstable_next = function(le) {
      switch (Te) {
        case 1:
        case 2:
        case 3:
          var Oe = 3;
          break;
        default:
          Oe = Te;
      }
      var pe = Te;
      Te = Oe;
      try {
        return le();
      } finally {
        Te = pe;
      }
    }, b.unstable_pauseExecution = function() {
    }, b.unstable_requestPaint = function() {
    }, b.unstable_runWithPriority = function(le, Oe) {
      switch (le) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          le = 3;
      }
      var pe = Te;
      Te = le;
      try {
        return Oe();
      } finally {
        Te = pe;
      }
    }, b.unstable_scheduleCallback = function(le, Oe, pe) {
      var j = b.unstable_now();
      switch (typeof pe == "object" && pe !== null ? (pe = pe.delay, pe = typeof pe == "number" && 0 < pe ? j + pe : j) : pe = j, le) {
        case 1:
          var Q = -1;
          break;
        case 2:
          Q = 250;
          break;
        case 5:
          Q = 1073741823;
          break;
        case 4:
          Q = 1e4;
          break;
        default:
          Q = 5e3;
      }
      return Q = pe + Q, le = { id: Ge++, callback: Oe, priorityLevel: le, startTime: pe, expirationTime: Q, sortIndex: -1 }, pe > j ? (le.sortIndex = pe, C(fe, le), E(ie) === null && le === E(fe) && (Xe ? (lt(_t), _t = -1) : Xe = !0, Se(Et, pe - j))) : (le.sortIndex = Q, C(ie, le), Me || se || (Me = !0, Bt(ze))), le;
    }, b.unstable_shouldYield = on, b.unstable_wrapCallback = function(le) {
      var Oe = Te;
      return function() {
        var pe = Te;
        Te = Oe;
        try {
          return le.apply(this, arguments);
        } finally {
          Te = pe;
        }
      };
    };
  })(xx)), xx;
}
var Cx = {};
/**
 * @license React
 * scheduler.development.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var pE;
function Ek() {
  return pE || (pE = 1, (function(b) {
    process.env.NODE_ENV !== "production" && (function() {
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(new Error());
      var C = !1, E = 5;
      function K(ce, je) {
        var Ct = ce.length;
        ce.push(je), g(ce, je, Ct);
      }
      function L(ce) {
        return ce.length === 0 ? null : ce[0];
      }
      function X(ce) {
        if (ce.length === 0)
          return null;
        var je = ce[0], Ct = ce.pop();
        return Ct !== je && (ce[0] = Ct, xe(ce, Ct, 0)), je;
      }
      function g(ce, je, Ct) {
        for (var Pt = Ct; Pt > 0; ) {
          var hn = Pt - 1 >>> 1, Rn = ce[hn];
          if (ie(Rn, je) > 0)
            ce[hn] = je, ce[Pt] = Rn, Pt = hn;
          else
            return;
        }
      }
      function xe(ce, je, Ct) {
        for (var Pt = Ct, hn = ce.length, Rn = hn >>> 1; Pt < Rn; ) {
          var mn = (Pt + 1) * 2 - 1, rr = ce[mn], yn = mn + 1, cn = ce[yn];
          if (ie(rr, je) < 0)
            yn < hn && ie(cn, rr) < 0 ? (ce[Pt] = cn, ce[yn] = je, Pt = yn) : (ce[Pt] = rr, ce[mn] = je, Pt = mn);
          else if (yn < hn && ie(cn, je) < 0)
            ce[Pt] = cn, ce[yn] = je, Pt = yn;
          else
            return;
        }
      }
      function ie(ce, je) {
        var Ct = ce.sortIndex - je.sortIndex;
        return Ct !== 0 ? Ct : ce.id - je.id;
      }
      var fe = 1, Ge = 2, ne = 3, Te = 4, se = 5;
      function Me(ce, je) {
      }
      var Xe = typeof performance == "object" && typeof performance.now == "function";
      if (Xe) {
        var Ze = performance;
        b.unstable_now = function() {
          return Ze.now();
        };
      } else {
        var lt = Date, gt = lt.now();
        b.unstable_now = function() {
          return lt.now() - gt;
        };
      }
      var et = 1073741823, Et = -1, ze = 250, st = 5e3, $e = 1e4, _t = et, Xt = [], ln = [], on = 1, Ft = null, de = ne, Lt = !1, Ht = !1, Bt = !1, Se = typeof setTimeout == "function" ? setTimeout : null, le = typeof clearTimeout == "function" ? clearTimeout : null, Oe = typeof setImmediate < "u" ? setImmediate : null;
      typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
      function pe(ce) {
        for (var je = L(ln); je !== null; ) {
          if (je.callback === null)
            X(ln);
          else if (je.startTime <= ce)
            X(ln), je.sortIndex = je.expirationTime, K(Xt, je);
          else
            return;
          je = L(ln);
        }
      }
      function j(ce) {
        if (Bt = !1, pe(ce), !Ht)
          if (L(Xt) !== null)
            Ht = !0, vn(Q);
          else {
            var je = L(ln);
            je !== null && _r(j, je.startTime - ce);
          }
      }
      function Q(ce, je) {
        Ht = !1, Bt && (Bt = !1, Tr()), Lt = !0;
        var Ct = de;
        try {
          var Pt;
          if (!C) return Je(ce, je);
        } finally {
          Ft = null, de = Ct, Lt = !1;
        }
      }
      function Je(ce, je) {
        var Ct = je;
        for (pe(Ct), Ft = L(Xt); Ft !== null && !(Ft.expirationTime > Ct && (!ce || za())); ) {
          var Pt = Ft.callback;
          if (typeof Pt == "function") {
            Ft.callback = null, de = Ft.priorityLevel;
            var hn = Ft.expirationTime <= Ct, Rn = Pt(hn);
            Ct = b.unstable_now(), typeof Rn == "function" ? Ft.callback = Rn : Ft === L(Xt) && X(Xt), pe(Ct);
          } else
            X(Xt);
          Ft = L(Xt);
        }
        if (Ft !== null)
          return !0;
        var mn = L(ln);
        return mn !== null && _r(j, mn.startTime - Ct), !1;
      }
      function Ue(ce, je) {
        switch (ce) {
          case fe:
          case Ge:
          case ne:
          case Te:
          case se:
            break;
          default:
            ce = ne;
        }
        var Ct = de;
        de = ce;
        try {
          return je();
        } finally {
          de = Ct;
        }
      }
      function vt(ce) {
        var je;
        switch (de) {
          case fe:
          case Ge:
          case ne:
            je = ne;
            break;
          default:
            je = de;
            break;
        }
        var Ct = de;
        de = je;
        try {
          return ce();
        } finally {
          de = Ct;
        }
      }
      function St(ce) {
        var je = de;
        return function() {
          var Ct = de;
          de = je;
          try {
            return ce.apply(this, arguments);
          } finally {
            de = Ct;
          }
        };
      }
      function rt(ce, je, Ct) {
        var Pt = b.unstable_now(), hn;
        if (typeof Ct == "object" && Ct !== null) {
          var Rn = Ct.delay;
          typeof Rn == "number" && Rn > 0 ? hn = Pt + Rn : hn = Pt;
        } else
          hn = Pt;
        var mn;
        switch (ce) {
          case fe:
            mn = Et;
            break;
          case Ge:
            mn = ze;
            break;
          case se:
            mn = _t;
            break;
          case Te:
            mn = $e;
            break;
          case ne:
          default:
            mn = st;
            break;
        }
        var rr = hn + mn, yn = {
          id: on++,
          callback: je,
          priorityLevel: ce,
          startTime: hn,
          expirationTime: rr,
          sortIndex: -1
        };
        return hn > Pt ? (yn.sortIndex = hn, K(ln, yn), L(Xt) === null && yn === L(ln) && (Bt ? Tr() : Bt = !0, _r(j, hn - Pt))) : (yn.sortIndex = rr, K(Xt, yn), !Ht && !Lt && (Ht = !0, vn(Q))), yn;
      }
      function xt() {
      }
      function at() {
        !Ht && !Lt && (Ht = !0, vn(Q));
      }
      function un() {
        return L(Xt);
      }
      function In(ce) {
        ce.callback = null;
      }
      function Er() {
        return de;
      }
      var jn = !1, nr = null, Yn = -1, Ln = E, Fn = -1;
      function za() {
        var ce = b.unstable_now() - Fn;
        return !(ce < Ln);
      }
      function jr() {
      }
      function Qn(ce) {
        if (ce < 0 || ce > 125) {
          console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported");
          return;
        }
        ce > 0 ? Ln = Math.floor(1e3 / ce) : Ln = E;
      }
      var Ye = function() {
        if (nr !== null) {
          var ce = b.unstable_now();
          Fn = ce;
          var je = !0, Ct = !0;
          try {
            Ct = nr(je, ce);
          } finally {
            Ct ? Gn() : (jn = !1, nr = null);
          }
        } else
          jn = !1;
      }, Gn;
      if (typeof Oe == "function")
        Gn = function() {
          Oe(Ye);
        };
      else if (typeof MessageChannel < "u") {
        var mt = new MessageChannel(), sn = mt.port2;
        mt.port1.onmessage = Ye, Gn = function() {
          sn.postMessage(null);
        };
      } else
        Gn = function() {
          Se(Ye, 0);
        };
      function vn(ce) {
        nr = ce, jn || (jn = !0, Gn());
      }
      function _r(ce, je) {
        Yn = Se(function() {
          ce(b.unstable_now());
        }, je);
      }
      function Tr() {
        le(Yn), Yn = -1;
      }
      var Lr = jr, Zr = null;
      b.unstable_IdlePriority = se, b.unstable_ImmediatePriority = fe, b.unstable_LowPriority = Te, b.unstable_NormalPriority = ne, b.unstable_Profiling = Zr, b.unstable_UserBlockingPriority = Ge, b.unstable_cancelCallback = In, b.unstable_continueExecution = at, b.unstable_forceFrameRate = Qn, b.unstable_getCurrentPriorityLevel = Er, b.unstable_getFirstCallbackNode = un, b.unstable_next = vt, b.unstable_pauseExecution = xt, b.unstable_requestPaint = Lr, b.unstable_runWithPriority = Ue, b.unstable_scheduleCallback = rt, b.unstable_shouldYield = za, b.unstable_wrapCallback = St, typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(new Error());
    })();
  })(Cx)), Cx;
}
var vE;
function RE() {
  return vE || (vE = 1, process.env.NODE_ENV === "production" ? ry.exports = bk() : ry.exports = Ek()), ry.exports;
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
var hE;
function _k() {
  if (hE) return Si;
  hE = 1;
  var b = uv(), C = RE();
  function E(n) {
    for (var r = "https://reactjs.org/docs/error-decoder.html?invariant=" + n, l = 1; l < arguments.length; l++) r += "&args[]=" + encodeURIComponent(arguments[l]);
    return "Minified React error #" + n + "; visit " + r + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  var K = /* @__PURE__ */ new Set(), L = {};
  function X(n, r) {
    g(n, r), g(n + "Capture", r);
  }
  function g(n, r) {
    for (L[n] = r, n = 0; n < r.length; n++) K.add(r[n]);
  }
  var xe = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), ie = Object.prototype.hasOwnProperty, fe = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, Ge = {}, ne = {};
  function Te(n) {
    return ie.call(ne, n) ? !0 : ie.call(Ge, n) ? !1 : fe.test(n) ? ne[n] = !0 : (Ge[n] = !0, !1);
  }
  function se(n, r, l, u) {
    if (l !== null && l.type === 0) return !1;
    switch (typeof r) {
      case "function":
      case "symbol":
        return !0;
      case "boolean":
        return u ? !1 : l !== null ? !l.acceptsBooleans : (n = n.toLowerCase().slice(0, 5), n !== "data-" && n !== "aria-");
      default:
        return !1;
    }
  }
  function Me(n, r, l, u) {
    if (r === null || typeof r > "u" || se(n, r, l, u)) return !0;
    if (u) return !1;
    if (l !== null) switch (l.type) {
      case 3:
        return !r;
      case 4:
        return r === !1;
      case 5:
        return isNaN(r);
      case 6:
        return isNaN(r) || 1 > r;
    }
    return !1;
  }
  function Xe(n, r, l, u, c, d, m) {
    this.acceptsBooleans = r === 2 || r === 3 || r === 4, this.attributeName = u, this.attributeNamespace = c, this.mustUseProperty = l, this.propertyName = n, this.type = r, this.sanitizeURL = d, this.removeEmptyString = m;
  }
  var Ze = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n) {
    Ze[n] = new Xe(n, 0, !1, n, null, !1, !1);
  }), [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(n) {
    var r = n[0];
    Ze[r] = new Xe(r, 1, !1, n[1], null, !1, !1);
  }), ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(n) {
    Ze[n] = new Xe(n, 2, !1, n.toLowerCase(), null, !1, !1);
  }), ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(n) {
    Ze[n] = new Xe(n, 2, !1, n, null, !1, !1);
  }), "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n) {
    Ze[n] = new Xe(n, 3, !1, n.toLowerCase(), null, !1, !1);
  }), ["checked", "multiple", "muted", "selected"].forEach(function(n) {
    Ze[n] = new Xe(n, 3, !0, n, null, !1, !1);
  }), ["capture", "download"].forEach(function(n) {
    Ze[n] = new Xe(n, 4, !1, n, null, !1, !1);
  }), ["cols", "rows", "size", "span"].forEach(function(n) {
    Ze[n] = new Xe(n, 6, !1, n, null, !1, !1);
  }), ["rowSpan", "start"].forEach(function(n) {
    Ze[n] = new Xe(n, 5, !1, n.toLowerCase(), null, !1, !1);
  });
  var lt = /[\-:]([a-z])/g;
  function gt(n) {
    return n[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n) {
    var r = n.replace(
      lt,
      gt
    );
    Ze[r] = new Xe(r, 1, !1, n, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n) {
    var r = n.replace(lt, gt);
    Ze[r] = new Xe(r, 1, !1, n, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(n) {
    var r = n.replace(lt, gt);
    Ze[r] = new Xe(r, 1, !1, n, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(n) {
    Ze[n] = new Xe(n, 1, !1, n.toLowerCase(), null, !1, !1);
  }), Ze.xlinkHref = new Xe("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(n) {
    Ze[n] = new Xe(n, 1, !1, n.toLowerCase(), null, !0, !0);
  });
  function et(n, r, l, u) {
    var c = Ze.hasOwnProperty(r) ? Ze[r] : null;
    (c !== null ? c.type !== 0 : u || !(2 < r.length) || r[0] !== "o" && r[0] !== "O" || r[1] !== "n" && r[1] !== "N") && (Me(r, l, c, u) && (l = null), u || c === null ? Te(r) && (l === null ? n.removeAttribute(r) : n.setAttribute(r, "" + l)) : c.mustUseProperty ? n[c.propertyName] = l === null ? c.type === 3 ? !1 : "" : l : (r = c.attributeName, u = c.attributeNamespace, l === null ? n.removeAttribute(r) : (c = c.type, l = c === 3 || c === 4 && l === !0 ? "" : "" + l, u ? n.setAttributeNS(u, r, l) : n.setAttribute(r, l))));
  }
  var Et = b.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, ze = Symbol.for("react.element"), st = Symbol.for("react.portal"), $e = Symbol.for("react.fragment"), _t = Symbol.for("react.strict_mode"), Xt = Symbol.for("react.profiler"), ln = Symbol.for("react.provider"), on = Symbol.for("react.context"), Ft = Symbol.for("react.forward_ref"), de = Symbol.for("react.suspense"), Lt = Symbol.for("react.suspense_list"), Ht = Symbol.for("react.memo"), Bt = Symbol.for("react.lazy"), Se = Symbol.for("react.offscreen"), le = Symbol.iterator;
  function Oe(n) {
    return n === null || typeof n != "object" ? null : (n = le && n[le] || n["@@iterator"], typeof n == "function" ? n : null);
  }
  var pe = Object.assign, j;
  function Q(n) {
    if (j === void 0) try {
      throw Error();
    } catch (l) {
      var r = l.stack.trim().match(/\n( *(at )?)/);
      j = r && r[1] || "";
    }
    return `
` + j + n;
  }
  var Je = !1;
  function Ue(n, r) {
    if (!n || Je) return "";
    Je = !0;
    var l = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      if (r) if (r = function() {
        throw Error();
      }, Object.defineProperty(r.prototype, "props", { set: function() {
        throw Error();
      } }), typeof Reflect == "object" && Reflect.construct) {
        try {
          Reflect.construct(r, []);
        } catch (V) {
          var u = V;
        }
        Reflect.construct(n, [], r);
      } else {
        try {
          r.call();
        } catch (V) {
          u = V;
        }
        n.call(r.prototype);
      }
      else {
        try {
          throw Error();
        } catch (V) {
          u = V;
        }
        n();
      }
    } catch (V) {
      if (V && u && typeof V.stack == "string") {
        for (var c = V.stack.split(`
`), d = u.stack.split(`
`), m = c.length - 1, _ = d.length - 1; 1 <= m && 0 <= _ && c[m] !== d[_]; ) _--;
        for (; 1 <= m && 0 <= _; m--, _--) if (c[m] !== d[_]) {
          if (m !== 1 || _ !== 1)
            do
              if (m--, _--, 0 > _ || c[m] !== d[_]) {
                var k = `
` + c[m].replace(" at new ", " at ");
                return n.displayName && k.includes("<anonymous>") && (k = k.replace("<anonymous>", n.displayName)), k;
              }
            while (1 <= m && 0 <= _);
          break;
        }
      }
    } finally {
      Je = !1, Error.prepareStackTrace = l;
    }
    return (n = n ? n.displayName || n.name : "") ? Q(n) : "";
  }
  function vt(n) {
    switch (n.tag) {
      case 5:
        return Q(n.type);
      case 16:
        return Q("Lazy");
      case 13:
        return Q("Suspense");
      case 19:
        return Q("SuspenseList");
      case 0:
      case 2:
      case 15:
        return n = Ue(n.type, !1), n;
      case 11:
        return n = Ue(n.type.render, !1), n;
      case 1:
        return n = Ue(n.type, !0), n;
      default:
        return "";
    }
  }
  function St(n) {
    if (n == null) return null;
    if (typeof n == "function") return n.displayName || n.name || null;
    if (typeof n == "string") return n;
    switch (n) {
      case $e:
        return "Fragment";
      case st:
        return "Portal";
      case Xt:
        return "Profiler";
      case _t:
        return "StrictMode";
      case de:
        return "Suspense";
      case Lt:
        return "SuspenseList";
    }
    if (typeof n == "object") switch (n.$$typeof) {
      case on:
        return (n.displayName || "Context") + ".Consumer";
      case ln:
        return (n._context.displayName || "Context") + ".Provider";
      case Ft:
        var r = n.render;
        return n = n.displayName, n || (n = r.displayName || r.name || "", n = n !== "" ? "ForwardRef(" + n + ")" : "ForwardRef"), n;
      case Ht:
        return r = n.displayName || null, r !== null ? r : St(n.type) || "Memo";
      case Bt:
        r = n._payload, n = n._init;
        try {
          return St(n(r));
        } catch {
        }
    }
    return null;
  }
  function rt(n) {
    var r = n.type;
    switch (n.tag) {
      case 24:
        return "Cache";
      case 9:
        return (r.displayName || "Context") + ".Consumer";
      case 10:
        return (r._context.displayName || "Context") + ".Provider";
      case 18:
        return "DehydratedFragment";
      case 11:
        return n = r.render, n = n.displayName || n.name || "", r.displayName || (n !== "" ? "ForwardRef(" + n + ")" : "ForwardRef");
      case 7:
        return "Fragment";
      case 5:
        return r;
      case 4:
        return "Portal";
      case 3:
        return "Root";
      case 6:
        return "Text";
      case 16:
        return St(r);
      case 8:
        return r === _t ? "StrictMode" : "Mode";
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
        if (typeof r == "function") return r.displayName || r.name || null;
        if (typeof r == "string") return r;
    }
    return null;
  }
  function xt(n) {
    switch (typeof n) {
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return n;
      case "object":
        return n;
      default:
        return "";
    }
  }
  function at(n) {
    var r = n.type;
    return (n = n.nodeName) && n.toLowerCase() === "input" && (r === "checkbox" || r === "radio");
  }
  function un(n) {
    var r = at(n) ? "checked" : "value", l = Object.getOwnPropertyDescriptor(n.constructor.prototype, r), u = "" + n[r];
    if (!n.hasOwnProperty(r) && typeof l < "u" && typeof l.get == "function" && typeof l.set == "function") {
      var c = l.get, d = l.set;
      return Object.defineProperty(n, r, { configurable: !0, get: function() {
        return c.call(this);
      }, set: function(m) {
        u = "" + m, d.call(this, m);
      } }), Object.defineProperty(n, r, { enumerable: l.enumerable }), { getValue: function() {
        return u;
      }, setValue: function(m) {
        u = "" + m;
      }, stopTracking: function() {
        n._valueTracker = null, delete n[r];
      } };
    }
  }
  function In(n) {
    n._valueTracker || (n._valueTracker = un(n));
  }
  function Er(n) {
    if (!n) return !1;
    var r = n._valueTracker;
    if (!r) return !0;
    var l = r.getValue(), u = "";
    return n && (u = at(n) ? n.checked ? "true" : "false" : n.value), n = u, n !== l ? (r.setValue(n), !0) : !1;
  }
  function jn(n) {
    if (n = n || (typeof document < "u" ? document : void 0), typeof n > "u") return null;
    try {
      return n.activeElement || n.body;
    } catch {
      return n.body;
    }
  }
  function nr(n, r) {
    var l = r.checked;
    return pe({}, r, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: l ?? n._wrapperState.initialChecked });
  }
  function Yn(n, r) {
    var l = r.defaultValue == null ? "" : r.defaultValue, u = r.checked != null ? r.checked : r.defaultChecked;
    l = xt(r.value != null ? r.value : l), n._wrapperState = { initialChecked: u, initialValue: l, controlled: r.type === "checkbox" || r.type === "radio" ? r.checked != null : r.value != null };
  }
  function Ln(n, r) {
    r = r.checked, r != null && et(n, "checked", r, !1);
  }
  function Fn(n, r) {
    Ln(n, r);
    var l = xt(r.value), u = r.type;
    if (l != null) u === "number" ? (l === 0 && n.value === "" || n.value != l) && (n.value = "" + l) : n.value !== "" + l && (n.value = "" + l);
    else if (u === "submit" || u === "reset") {
      n.removeAttribute("value");
      return;
    }
    r.hasOwnProperty("value") ? jr(n, r.type, l) : r.hasOwnProperty("defaultValue") && jr(n, r.type, xt(r.defaultValue)), r.checked == null && r.defaultChecked != null && (n.defaultChecked = !!r.defaultChecked);
  }
  function za(n, r, l) {
    if (r.hasOwnProperty("value") || r.hasOwnProperty("defaultValue")) {
      var u = r.type;
      if (!(u !== "submit" && u !== "reset" || r.value !== void 0 && r.value !== null)) return;
      r = "" + n._wrapperState.initialValue, l || r === n.value || (n.value = r), n.defaultValue = r;
    }
    l = n.name, l !== "" && (n.name = ""), n.defaultChecked = !!n._wrapperState.initialChecked, l !== "" && (n.name = l);
  }
  function jr(n, r, l) {
    (r !== "number" || jn(n.ownerDocument) !== n) && (l == null ? n.defaultValue = "" + n._wrapperState.initialValue : n.defaultValue !== "" + l && (n.defaultValue = "" + l));
  }
  var Qn = Array.isArray;
  function Ye(n, r, l, u) {
    if (n = n.options, r) {
      r = {};
      for (var c = 0; c < l.length; c++) r["$" + l[c]] = !0;
      for (l = 0; l < n.length; l++) c = r.hasOwnProperty("$" + n[l].value), n[l].selected !== c && (n[l].selected = c), c && u && (n[l].defaultSelected = !0);
    } else {
      for (l = "" + xt(l), r = null, c = 0; c < n.length; c++) {
        if (n[c].value === l) {
          n[c].selected = !0, u && (n[c].defaultSelected = !0);
          return;
        }
        r !== null || n[c].disabled || (r = n[c]);
      }
      r !== null && (r.selected = !0);
    }
  }
  function Gn(n, r) {
    if (r.dangerouslySetInnerHTML != null) throw Error(E(91));
    return pe({}, r, { value: void 0, defaultValue: void 0, children: "" + n._wrapperState.initialValue });
  }
  function mt(n, r) {
    var l = r.value;
    if (l == null) {
      if (l = r.children, r = r.defaultValue, l != null) {
        if (r != null) throw Error(E(92));
        if (Qn(l)) {
          if (1 < l.length) throw Error(E(93));
          l = l[0];
        }
        r = l;
      }
      r == null && (r = ""), l = r;
    }
    n._wrapperState = { initialValue: xt(l) };
  }
  function sn(n, r) {
    var l = xt(r.value), u = xt(r.defaultValue);
    l != null && (l = "" + l, l !== n.value && (n.value = l), r.defaultValue == null && n.defaultValue !== l && (n.defaultValue = l)), u != null && (n.defaultValue = "" + u);
  }
  function vn(n) {
    var r = n.textContent;
    r === n._wrapperState.initialValue && r !== "" && r !== null && (n.value = r);
  }
  function _r(n) {
    switch (n) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function Tr(n, r) {
    return n == null || n === "http://www.w3.org/1999/xhtml" ? _r(r) : n === "http://www.w3.org/2000/svg" && r === "foreignObject" ? "http://www.w3.org/1999/xhtml" : n;
  }
  var Lr, Zr = (function(n) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(r, l, u, c) {
      MSApp.execUnsafeLocalFunction(function() {
        return n(r, l, u, c);
      });
    } : n;
  })(function(n, r) {
    if (n.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in n) n.innerHTML = r;
    else {
      for (Lr = Lr || document.createElement("div"), Lr.innerHTML = "<svg>" + r.valueOf().toString() + "</svg>", r = Lr.firstChild; n.firstChild; ) n.removeChild(n.firstChild);
      for (; r.firstChild; ) n.appendChild(r.firstChild);
    }
  });
  function ce(n, r) {
    if (r) {
      var l = n.firstChild;
      if (l && l === n.lastChild && l.nodeType === 3) {
        l.nodeValue = r;
        return;
      }
    }
    n.textContent = r;
  }
  var je = {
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
  }, Ct = ["Webkit", "ms", "Moz", "O"];
  Object.keys(je).forEach(function(n) {
    Ct.forEach(function(r) {
      r = r + n.charAt(0).toUpperCase() + n.substring(1), je[r] = je[n];
    });
  });
  function Pt(n, r, l) {
    return r == null || typeof r == "boolean" || r === "" ? "" : l || typeof r != "number" || r === 0 || je.hasOwnProperty(n) && je[n] ? ("" + r).trim() : r + "px";
  }
  function hn(n, r) {
    n = n.style;
    for (var l in r) if (r.hasOwnProperty(l)) {
      var u = l.indexOf("--") === 0, c = Pt(l, r[l], u);
      l === "float" && (l = "cssFloat"), u ? n.setProperty(l, c) : n[l] = c;
    }
  }
  var Rn = pe({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
  function mn(n, r) {
    if (r) {
      if (Rn[n] && (r.children != null || r.dangerouslySetInnerHTML != null)) throw Error(E(137, n));
      if (r.dangerouslySetInnerHTML != null) {
        if (r.children != null) throw Error(E(60));
        if (typeof r.dangerouslySetInnerHTML != "object" || !("__html" in r.dangerouslySetInnerHTML)) throw Error(E(61));
      }
      if (r.style != null && typeof r.style != "object") throw Error(E(62));
    }
  }
  function rr(n, r) {
    if (n.indexOf("-") === -1) return typeof r.is == "string";
    switch (n) {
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
  var yn = null;
  function cn(n) {
    return n = n.target || n.srcElement || window, n.correspondingUseElement && (n = n.correspondingUseElement), n.nodeType === 3 ? n.parentNode : n;
  }
  var It = null, qn = null, Mn = null;
  function Gr(n) {
    if (n = Pe(n)) {
      if (typeof It != "function") throw Error(E(280));
      var r = n.stateNode;
      r && (r = Pn(r), It(n.stateNode, n.type, r));
    }
  }
  function Za(n) {
    qn ? Mn ? Mn.push(n) : Mn = [n] : qn = n;
  }
  function ul() {
    if (qn) {
      var n = qn, r = Mn;
      if (Mn = qn = null, Gr(n), r) for (n = 0; n < r.length; n++) Gr(r[n]);
    }
  }
  function sl(n, r) {
    return n(r);
  }
  function Aa() {
  }
  var ei = !1;
  function Ci(n, r, l) {
    if (ei) return n(r, l);
    ei = !0;
    try {
      return sl(n, r, l);
    } finally {
      ei = !1, (qn !== null || Mn !== null) && (Aa(), ul());
    }
  }
  function Mr(n, r) {
    var l = n.stateNode;
    if (l === null) return null;
    var u = Pn(l);
    if (u === null) return null;
    l = u[r];
    e: switch (r) {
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
        (u = !u.disabled) || (n = n.type, u = !(n === "button" || n === "input" || n === "select" || n === "textarea")), n = !u;
        break e;
      default:
        n = !1;
    }
    if (n) return null;
    if (l && typeof l != "function") throw Error(E(231, r, typeof l));
    return l;
  }
  var Rr = !1;
  if (xe) try {
    var ar = {};
    Object.defineProperty(ar, "passive", { get: function() {
      Rr = !0;
    } }), window.addEventListener("test", ar, ar), window.removeEventListener("test", ar, ar);
  } catch {
    Rr = !1;
  }
  function ha(n, r, l, u, c, d, m, _, k) {
    var V = Array.prototype.slice.call(arguments, 3);
    try {
      r.apply(l, V);
    } catch (ee) {
      this.onError(ee);
    }
  }
  var Ua = !1, zn = null, hr = !1, R = null, G = { onError: function(n) {
    Ua = !0, zn = n;
  } };
  function oe(n, r, l, u, c, d, m, _, k) {
    Ua = !1, zn = null, ha.apply(G, arguments);
  }
  function Ce(n, r, l, u, c, d, m, _, k) {
    if (oe.apply(this, arguments), Ua) {
      if (Ua) {
        var V = zn;
        Ua = !1, zn = null;
      } else throw Error(E(198));
      hr || (hr = !0, R = V);
    }
  }
  function ct(n) {
    var r = n, l = n;
    if (n.alternate) for (; r.return; ) r = r.return;
    else {
      n = r;
      do
        r = n, (r.flags & 4098) !== 0 && (l = r.return), n = r.return;
      while (n);
    }
    return r.tag === 3 ? l : null;
  }
  function ot(n) {
    if (n.tag === 13) {
      var r = n.memoizedState;
      if (r === null && (n = n.alternate, n !== null && (r = n.memoizedState)), r !== null) return r.dehydrated;
    }
    return null;
  }
  function kt(n) {
    if (ct(n) !== n) throw Error(E(188));
  }
  function Tt(n) {
    var r = n.alternate;
    if (!r) {
      if (r = ct(n), r === null) throw Error(E(188));
      return r !== n ? null : n;
    }
    for (var l = n, u = r; ; ) {
      var c = l.return;
      if (c === null) break;
      var d = c.alternate;
      if (d === null) {
        if (u = c.return, u !== null) {
          l = u;
          continue;
        }
        break;
      }
      if (c.child === d.child) {
        for (d = c.child; d; ) {
          if (d === l) return kt(c), n;
          if (d === u) return kt(c), r;
          d = d.sibling;
        }
        throw Error(E(188));
      }
      if (l.return !== u.return) l = c, u = d;
      else {
        for (var m = !1, _ = c.child; _; ) {
          if (_ === l) {
            m = !0, l = c, u = d;
            break;
          }
          if (_ === u) {
            m = !0, u = c, l = d;
            break;
          }
          _ = _.sibling;
        }
        if (!m) {
          for (_ = d.child; _; ) {
            if (_ === l) {
              m = !0, l = d, u = c;
              break;
            }
            if (_ === u) {
              m = !0, u = d, l = c;
              break;
            }
            _ = _.sibling;
          }
          if (!m) throw Error(E(189));
        }
      }
      if (l.alternate !== u) throw Error(E(190));
    }
    if (l.tag !== 3) throw Error(E(188));
    return l.stateNode.current === l ? n : r;
  }
  function Rt(n) {
    return n = Tt(n), n !== null ? gn(n) : null;
  }
  function gn(n) {
    if (n.tag === 5 || n.tag === 6) return n;
    for (n = n.child; n !== null; ) {
      var r = gn(n);
      if (r !== null) return r;
      n = n.sibling;
    }
    return null;
  }
  var Yt = C.unstable_scheduleCallback, ir = C.unstable_cancelCallback, Fa = C.unstable_shouldYield, Ha = C.unstable_requestPaint, ft = C.unstable_now, dt = C.unstable_getCurrentPriorityLevel, ma = C.unstable_ImmediatePriority, cl = C.unstable_UserBlockingPriority, Ai = C.unstable_NormalPriority, bi = C.unstable_LowPriority, fl = C.unstable_IdlePriority, Ei = null, zr = null;
  function w(n) {
    if (zr && typeof zr.onCommitFiberRoot == "function") try {
      zr.onCommitFiberRoot(Ei, n, void 0, (n.current.flags & 128) === 128);
    } catch {
    }
  }
  var B = Math.clz32 ? Math.clz32 : He, F = Math.log, we = Math.LN2;
  function He(n) {
    return n >>>= 0, n === 0 ? 32 : 31 - (F(n) / we | 0) | 0;
  }
  var Ot = 64, Mt = 4194304;
  function yt(n) {
    switch (n & -n) {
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
        return n & 4194240;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
      case 67108864:
        return n & 130023424;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 1073741824;
      default:
        return n;
    }
  }
  function We(n, r) {
    var l = n.pendingLanes;
    if (l === 0) return 0;
    var u = 0, c = n.suspendedLanes, d = n.pingedLanes, m = l & 268435455;
    if (m !== 0) {
      var _ = m & ~c;
      _ !== 0 ? u = yt(_) : (d &= m, d !== 0 && (u = yt(d)));
    } else m = l & ~c, m !== 0 ? u = yt(m) : d !== 0 && (u = yt(d));
    if (u === 0) return 0;
    if (r !== 0 && r !== u && (r & c) === 0 && (c = u & -u, d = r & -r, c >= d || c === 16 && (d & 4194240) !== 0)) return r;
    if ((u & 4) !== 0 && (u |= l & 16), r = n.entangledLanes, r !== 0) for (n = n.entanglements, r &= u; 0 < r; ) l = 31 - B(r), c = 1 << l, u |= n[l], r &= ~c;
    return u;
  }
  function wt(n, r) {
    switch (n) {
      case 1:
      case 2:
      case 4:
        return r + 250;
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
        return r + 5e3;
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
  function At(n, r) {
    for (var l = n.suspendedLanes, u = n.pingedLanes, c = n.expirationTimes, d = n.pendingLanes; 0 < d; ) {
      var m = 31 - B(d), _ = 1 << m, k = c[m];
      k === -1 ? ((_ & l) === 0 || (_ & u) !== 0) && (c[m] = wt(_, r)) : k <= r && (n.expiredLanes |= _), d &= ~_;
    }
  }
  function fn(n) {
    return n = n.pendingLanes & -1073741825, n !== 0 ? n : n & 1073741824 ? 1073741824 : 0;
  }
  function Dn() {
    var n = Ot;
    return Ot <<= 1, (Ot & 4194240) === 0 && (Ot = 64), n;
  }
  function Pa(n) {
    for (var r = [], l = 0; 31 > l; l++) r.push(n);
    return r;
  }
  function ya(n, r, l) {
    n.pendingLanes |= r, r !== 536870912 && (n.suspendedLanes = 0, n.pingedLanes = 0), n = n.eventTimes, r = 31 - B(r), n[r] = l;
  }
  function go(n, r) {
    var l = n.pendingLanes & ~r;
    n.pendingLanes = r, n.suspendedLanes = 0, n.pingedLanes = 0, n.expiredLanes &= r, n.mutableReadLanes &= r, n.entangledLanes &= r, r = n.entanglements;
    var u = n.eventTimes;
    for (n = n.expirationTimes; 0 < l; ) {
      var c = 31 - B(l), d = 1 << c;
      r[c] = 0, u[c] = -1, n[c] = -1, l &= ~d;
    }
  }
  function ga(n, r) {
    var l = n.entangledLanes |= r;
    for (n = n.entanglements; l; ) {
      var u = 31 - B(l), c = 1 << u;
      c & r | n[u] & r && (n[u] |= r), l &= ~c;
    }
  }
  var Vt = 0;
  function _i(n) {
    return n &= -n, 1 < n ? 4 < n ? (n & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var zt, So, mr, tt, Ui, yr = !1, Fi = [], ea = null, Hi = null, Nn = null, Sn = /* @__PURE__ */ new Map(), Ul = /* @__PURE__ */ new Map(), gr = [], ta = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function ti(n, r) {
    switch (n) {
      case "focusin":
      case "focusout":
        ea = null;
        break;
      case "dragenter":
      case "dragleave":
        Hi = null;
        break;
      case "mouseover":
      case "mouseout":
        Nn = null;
        break;
      case "pointerover":
      case "pointerout":
        Sn.delete(r.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Ul.delete(r.pointerId);
    }
  }
  function xo(n, r, l, u, c, d) {
    return n === null || n.nativeEvent !== d ? (n = { blockedOn: r, domEventName: l, eventSystemFlags: u, nativeEvent: d, targetContainers: [c] }, r !== null && (r = Pe(r), r !== null && So(r)), n) : (n.eventSystemFlags |= u, r = n.targetContainers, c !== null && r.indexOf(c) === -1 && r.push(c), n);
  }
  function ts(n, r, l, u, c) {
    switch (r) {
      case "focusin":
        return ea = xo(ea, n, r, l, u, c), !0;
      case "dragenter":
        return Hi = xo(Hi, n, r, l, u, c), !0;
      case "mouseover":
        return Nn = xo(Nn, n, r, l, u, c), !0;
      case "pointerover":
        var d = c.pointerId;
        return Sn.set(d, xo(Sn.get(d) || null, n, r, l, u, c)), !0;
      case "gotpointercapture":
        return d = c.pointerId, Ul.set(d, xo(Ul.get(d) || null, n, r, l, u, c)), !0;
    }
    return !1;
  }
  function ns(n) {
    var r = Do(n.target);
    if (r !== null) {
      var l = ct(r);
      if (l !== null) {
        if (r = l.tag, r === 13) {
          if (r = ot(l), r !== null) {
            n.blockedOn = r, Ui(n.priority, function() {
              mr(l);
            });
            return;
          }
        } else if (r === 3 && l.stateNode.current.memoizedState.isDehydrated) {
          n.blockedOn = l.tag === 3 ? l.stateNode.containerInfo : null;
          return;
        }
      }
    }
    n.blockedOn = null;
  }
  function Fl(n) {
    if (n.blockedOn !== null) return !1;
    for (var r = n.targetContainers; 0 < r.length; ) {
      var l = fu(n.domEventName, n.eventSystemFlags, r[0], n.nativeEvent);
      if (l === null) {
        l = n.nativeEvent;
        var u = new l.constructor(l.type, l);
        yn = u, l.target.dispatchEvent(u), yn = null;
      } else return r = Pe(l), r !== null && So(r), n.blockedOn = l, !1;
      r.shift();
    }
    return !0;
  }
  function Co(n, r, l) {
    Fl(n) && l.delete(r);
  }
  function ed() {
    yr = !1, ea !== null && Fl(ea) && (ea = null), Hi !== null && Fl(Hi) && (Hi = null), Nn !== null && Fl(Nn) && (Nn = null), Sn.forEach(Co), Ul.forEach(Co);
  }
  function ni(n, r) {
    n.blockedOn === r && (n.blockedOn = null, yr || (yr = !0, C.unstable_scheduleCallback(C.unstable_NormalPriority, ed)));
  }
  function Ti(n) {
    function r(c) {
      return ni(c, n);
    }
    if (0 < Fi.length) {
      ni(Fi[0], n);
      for (var l = 1; l < Fi.length; l++) {
        var u = Fi[l];
        u.blockedOn === n && (u.blockedOn = null);
      }
    }
    for (ea !== null && ni(ea, n), Hi !== null && ni(Hi, n), Nn !== null && ni(Nn, n), Sn.forEach(r), Ul.forEach(r), l = 0; l < gr.length; l++) u = gr[l], u.blockedOn === n && (u.blockedOn = null);
    for (; 0 < gr.length && (l = gr[0], l.blockedOn === null); ) ns(l), l.blockedOn === null && gr.shift();
  }
  var Pi = Et.ReactCurrentBatchConfig, ri = !0;
  function su(n, r, l, u) {
    var c = Vt, d = Pi.transition;
    Pi.transition = null;
    try {
      Vt = 1, Hl(n, r, l, u);
    } finally {
      Vt = c, Pi.transition = d;
    }
  }
  function cu(n, r, l, u) {
    var c = Vt, d = Pi.transition;
    Pi.transition = null;
    try {
      Vt = 4, Hl(n, r, l, u);
    } finally {
      Vt = c, Pi.transition = d;
    }
  }
  function Hl(n, r, l, u) {
    if (ri) {
      var c = fu(n, r, l, u);
      if (c === null) Tc(n, r, u, bo, l), ti(n, u);
      else if (ts(c, n, r, l, u)) u.stopPropagation();
      else if (ti(n, u), r & 4 && -1 < ta.indexOf(n)) {
        for (; c !== null; ) {
          var d = Pe(c);
          if (d !== null && zt(d), d = fu(n, r, l, u), d === null && Tc(n, r, u, bo, l), d === c) break;
          c = d;
        }
        c !== null && u.stopPropagation();
      } else Tc(n, r, u, null, l);
    }
  }
  var bo = null;
  function fu(n, r, l, u) {
    if (bo = null, n = cn(u), n = Do(n), n !== null) if (r = ct(n), r === null) n = null;
    else if (l = r.tag, l === 13) {
      if (n = ot(r), n !== null) return n;
      n = null;
    } else if (l === 3) {
      if (r.stateNode.current.memoizedState.isDehydrated) return r.tag === 3 ? r.stateNode.containerInfo : null;
      n = null;
    } else r !== n && (n = null);
    return bo = n, null;
  }
  function du(n) {
    switch (n) {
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
        switch (dt()) {
          case ma:
            return 1;
          case cl:
            return 4;
          case Ai:
          case bi:
            return 16;
          case fl:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var Ri = null, h = null, T = null;
  function P() {
    if (T) return T;
    var n, r = h, l = r.length, u, c = "value" in Ri ? Ri.value : Ri.textContent, d = c.length;
    for (n = 0; n < l && r[n] === c[n]; n++) ;
    var m = l - n;
    for (u = 1; u <= m && r[l - u] === c[d - u]; u++) ;
    return T = c.slice(n, 1 < u ? 1 - u : void 0);
  }
  function I(n) {
    var r = n.keyCode;
    return "charCode" in n ? (n = n.charCode, n === 0 && r === 13 && (n = 13)) : n = r, n === 10 && (n = 13), 32 <= n || n === 13 ? n : 0;
  }
  function ue() {
    return !0;
  }
  function Be() {
    return !1;
  }
  function he(n) {
    function r(l, u, c, d, m) {
      this._reactName = l, this._targetInst = c, this.type = u, this.nativeEvent = d, this.target = m, this.currentTarget = null;
      for (var _ in n) n.hasOwnProperty(_) && (l = n[_], this[_] = l ? l(d) : d[_]);
      return this.isDefaultPrevented = (d.defaultPrevented != null ? d.defaultPrevented : d.returnValue === !1) ? ue : Be, this.isPropagationStopped = Be, this;
    }
    return pe(r.prototype, { preventDefault: function() {
      this.defaultPrevented = !0;
      var l = this.nativeEvent;
      l && (l.preventDefault ? l.preventDefault() : typeof l.returnValue != "unknown" && (l.returnValue = !1), this.isDefaultPrevented = ue);
    }, stopPropagation: function() {
      var l = this.nativeEvent;
      l && (l.stopPropagation ? l.stopPropagation() : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0), this.isPropagationStopped = ue);
    }, persist: function() {
    }, isPersistent: ue }), r;
  }
  var qe = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(n) {
    return n.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, jt = he(qe), Kt = pe({}, qe, { view: 0, detail: 0 }), wn = he(Kt), xn, Dt, Cn, Hn = pe({}, Kt, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: id, button: 0, buttons: 0, relatedTarget: function(n) {
    return n.relatedTarget === void 0 ? n.fromElement === n.srcElement ? n.toElement : n.fromElement : n.relatedTarget;
  }, movementX: function(n) {
    return "movementX" in n ? n.movementX : (n !== Cn && (Cn && n.type === "mousemove" ? (xn = n.screenX - Cn.screenX, Dt = n.screenY - Cn.screenY) : Dt = xn = 0, Cn = n), xn);
  }, movementY: function(n) {
    return "movementY" in n ? n.movementY : Dt;
  } }), Pl = he(Hn), rs = pe({}, Hn, { dataTransfer: 0 }), dl = he(rs), as = pe({}, Kt, { relatedTarget: 0 }), Eo = he(as), td = pe({}, qe, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), vc = he(td), nd = pe({}, qe, { clipboardData: function(n) {
    return "clipboardData" in n ? n.clipboardData : window.clipboardData;
  } }), sv = he(nd), rd = pe({}, qe, { data: 0 }), ad = he(rd), cv = {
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
  }, fv = {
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
  }, ay = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function pl(n) {
    var r = this.nativeEvent;
    return r.getModifierState ? r.getModifierState(n) : (n = ay[n]) ? !!r[n] : !1;
  }
  function id() {
    return pl;
  }
  var ld = pe({}, Kt, { key: function(n) {
    if (n.key) {
      var r = cv[n.key] || n.key;
      if (r !== "Unidentified") return r;
    }
    return n.type === "keypress" ? (n = I(n), n === 13 ? "Enter" : String.fromCharCode(n)) : n.type === "keydown" || n.type === "keyup" ? fv[n.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: id, charCode: function(n) {
    return n.type === "keypress" ? I(n) : 0;
  }, keyCode: function(n) {
    return n.type === "keydown" || n.type === "keyup" ? n.keyCode : 0;
  }, which: function(n) {
    return n.type === "keypress" ? I(n) : n.type === "keydown" || n.type === "keyup" ? n.keyCode : 0;
  } }), od = he(ld), ud = pe({}, Hn, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), dv = he(ud), hc = pe({}, Kt, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: id }), pv = he(hc), Sa = pe({}, qe, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), vl = he(Sa), lr = pe({}, Hn, {
    deltaX: function(n) {
      return "deltaX" in n ? n.deltaX : "wheelDeltaX" in n ? -n.wheelDeltaX : 0;
    },
    deltaY: function(n) {
      return "deltaY" in n ? n.deltaY : "wheelDeltaY" in n ? -n.wheelDeltaY : "wheelDelta" in n ? -n.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), hl = he(lr), sd = [9, 13, 27, 32], pu = xe && "CompositionEvent" in window, is = null;
  xe && "documentMode" in document && (is = document.documentMode);
  var ls = xe && "TextEvent" in window && !is, vv = xe && (!pu || is && 8 < is && 11 >= is), hv = " ", mc = !1;
  function mv(n, r) {
    switch (n) {
      case "keyup":
        return sd.indexOf(r.keyCode) !== -1;
      case "keydown":
        return r.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function yv(n) {
    return n = n.detail, typeof n == "object" && "data" in n ? n.data : null;
  }
  var vu = !1;
  function gv(n, r) {
    switch (n) {
      case "compositionend":
        return yv(r);
      case "keypress":
        return r.which !== 32 ? null : (mc = !0, hv);
      case "textInput":
        return n = r.data, n === hv && mc ? null : n;
      default:
        return null;
    }
  }
  function iy(n, r) {
    if (vu) return n === "compositionend" || !pu && mv(n, r) ? (n = P(), T = h = Ri = null, vu = !1, n) : null;
    switch (n) {
      case "paste":
        return null;
      case "keypress":
        if (!(r.ctrlKey || r.altKey || r.metaKey) || r.ctrlKey && r.altKey) {
          if (r.char && 1 < r.char.length) return r.char;
          if (r.which) return String.fromCharCode(r.which);
        }
        return null;
      case "compositionend":
        return vv && r.locale !== "ko" ? null : r.data;
      default:
        return null;
    }
  }
  var ly = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function Sv(n) {
    var r = n && n.nodeName && n.nodeName.toLowerCase();
    return r === "input" ? !!ly[n.type] : r === "textarea";
  }
  function cd(n, r, l, u) {
    Za(u), r = ds(r, "onChange"), 0 < r.length && (l = new jt("onChange", "change", null, l, u), n.push({ event: l, listeners: r }));
  }
  var Vi = null, _o = null;
  function xv(n) {
    wo(n, 0);
  }
  function os(n) {
    var r = ki(n);
    if (Er(r)) return n;
  }
  function oy(n, r) {
    if (n === "change") return r;
  }
  var Cv = !1;
  if (xe) {
    var fd;
    if (xe) {
      var dd = "oninput" in document;
      if (!dd) {
        var bv = document.createElement("div");
        bv.setAttribute("oninput", "return;"), dd = typeof bv.oninput == "function";
      }
      fd = dd;
    } else fd = !1;
    Cv = fd && (!document.documentMode || 9 < document.documentMode);
  }
  function Ev() {
    Vi && (Vi.detachEvent("onpropertychange", _v), _o = Vi = null);
  }
  function _v(n) {
    if (n.propertyName === "value" && os(_o)) {
      var r = [];
      cd(r, _o, n, cn(n)), Ci(xv, r);
    }
  }
  function uy(n, r, l) {
    n === "focusin" ? (Ev(), Vi = r, _o = l, Vi.attachEvent("onpropertychange", _v)) : n === "focusout" && Ev();
  }
  function Tv(n) {
    if (n === "selectionchange" || n === "keyup" || n === "keydown") return os(_o);
  }
  function sy(n, r) {
    if (n === "click") return os(r);
  }
  function Rv(n, r) {
    if (n === "input" || n === "change") return os(r);
  }
  function cy(n, r) {
    return n === r && (n !== 0 || 1 / n === 1 / r) || n !== n && r !== r;
  }
  var wi = typeof Object.is == "function" ? Object.is : cy;
  function us(n, r) {
    if (wi(n, r)) return !0;
    if (typeof n != "object" || n === null || typeof r != "object" || r === null) return !1;
    var l = Object.keys(n), u = Object.keys(r);
    if (l.length !== u.length) return !1;
    for (u = 0; u < l.length; u++) {
      var c = l[u];
      if (!ie.call(r, c) || !wi(n[c], r[c])) return !1;
    }
    return !0;
  }
  function wv(n) {
    for (; n && n.firstChild; ) n = n.firstChild;
    return n;
  }
  function yc(n, r) {
    var l = wv(n);
    n = 0;
    for (var u; l; ) {
      if (l.nodeType === 3) {
        if (u = n + l.textContent.length, n <= r && u >= r) return { node: l, offset: r - n };
        n = u;
      }
      e: {
        for (; l; ) {
          if (l.nextSibling) {
            l = l.nextSibling;
            break e;
          }
          l = l.parentNode;
        }
        l = void 0;
      }
      l = wv(l);
    }
  }
  function Vl(n, r) {
    return n && r ? n === r ? !0 : n && n.nodeType === 3 ? !1 : r && r.nodeType === 3 ? Vl(n, r.parentNode) : "contains" in n ? n.contains(r) : n.compareDocumentPosition ? !!(n.compareDocumentPosition(r) & 16) : !1 : !1;
  }
  function ss() {
    for (var n = window, r = jn(); r instanceof n.HTMLIFrameElement; ) {
      try {
        var l = typeof r.contentWindow.location.href == "string";
      } catch {
        l = !1;
      }
      if (l) n = r.contentWindow;
      else break;
      r = jn(n.document);
    }
    return r;
  }
  function gc(n) {
    var r = n && n.nodeName && n.nodeName.toLowerCase();
    return r && (r === "input" && (n.type === "text" || n.type === "search" || n.type === "tel" || n.type === "url" || n.type === "password") || r === "textarea" || n.contentEditable === "true");
  }
  function hu(n) {
    var r = ss(), l = n.focusedElem, u = n.selectionRange;
    if (r !== l && l && l.ownerDocument && Vl(l.ownerDocument.documentElement, l)) {
      if (u !== null && gc(l)) {
        if (r = u.start, n = u.end, n === void 0 && (n = r), "selectionStart" in l) l.selectionStart = r, l.selectionEnd = Math.min(n, l.value.length);
        else if (n = (r = l.ownerDocument || document) && r.defaultView || window, n.getSelection) {
          n = n.getSelection();
          var c = l.textContent.length, d = Math.min(u.start, c);
          u = u.end === void 0 ? d : Math.min(u.end, c), !n.extend && d > u && (c = u, u = d, d = c), c = yc(l, d);
          var m = yc(
            l,
            u
          );
          c && m && (n.rangeCount !== 1 || n.anchorNode !== c.node || n.anchorOffset !== c.offset || n.focusNode !== m.node || n.focusOffset !== m.offset) && (r = r.createRange(), r.setStart(c.node, c.offset), n.removeAllRanges(), d > u ? (n.addRange(r), n.extend(m.node, m.offset)) : (r.setEnd(m.node, m.offset), n.addRange(r)));
        }
      }
      for (r = [], n = l; n = n.parentNode; ) n.nodeType === 1 && r.push({ element: n, left: n.scrollLeft, top: n.scrollTop });
      for (typeof l.focus == "function" && l.focus(), l = 0; l < r.length; l++) n = r[l], n.element.scrollLeft = n.left, n.element.scrollTop = n.top;
    }
  }
  var fy = xe && "documentMode" in document && 11 >= document.documentMode, mu = null, pd = null, cs = null, vd = !1;
  function hd(n, r, l) {
    var u = l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    vd || mu == null || mu !== jn(u) || (u = mu, "selectionStart" in u && gc(u) ? u = { start: u.selectionStart, end: u.selectionEnd } : (u = (u.ownerDocument && u.ownerDocument.defaultView || window).getSelection(), u = { anchorNode: u.anchorNode, anchorOffset: u.anchorOffset, focusNode: u.focusNode, focusOffset: u.focusOffset }), cs && us(cs, u) || (cs = u, u = ds(pd, "onSelect"), 0 < u.length && (r = new jt("onSelect", "select", null, r, l), n.push({ event: r, listeners: u }), r.target = mu)));
  }
  function Sc(n, r) {
    var l = {};
    return l[n.toLowerCase()] = r.toLowerCase(), l["Webkit" + n] = "webkit" + r, l["Moz" + n] = "moz" + r, l;
  }
  var To = { animationend: Sc("Animation", "AnimationEnd"), animationiteration: Sc("Animation", "AnimationIteration"), animationstart: Sc("Animation", "AnimationStart"), transitionend: Sc("Transition", "TransitionEnd") }, Ar = {}, md = {};
  xe && (md = document.createElement("div").style, "AnimationEvent" in window || (delete To.animationend.animation, delete To.animationiteration.animation, delete To.animationstart.animation), "TransitionEvent" in window || delete To.transitionend.transition);
  function xc(n) {
    if (Ar[n]) return Ar[n];
    if (!To[n]) return n;
    var r = To[n], l;
    for (l in r) if (r.hasOwnProperty(l) && l in md) return Ar[n] = r[l];
    return n;
  }
  var kv = xc("animationend"), Dv = xc("animationiteration"), Nv = xc("animationstart"), Ov = xc("transitionend"), yd = /* @__PURE__ */ new Map(), Cc = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function ai(n, r) {
    yd.set(n, r), X(r, [n]);
  }
  for (var gd = 0; gd < Cc.length; gd++) {
    var Ro = Cc[gd], dy = Ro.toLowerCase(), py = Ro[0].toUpperCase() + Ro.slice(1);
    ai(dy, "on" + py);
  }
  ai(kv, "onAnimationEnd"), ai(Dv, "onAnimationIteration"), ai(Nv, "onAnimationStart"), ai("dblclick", "onDoubleClick"), ai("focusin", "onFocus"), ai("focusout", "onBlur"), ai(Ov, "onTransitionEnd"), g("onMouseEnter", ["mouseout", "mouseover"]), g("onMouseLeave", ["mouseout", "mouseover"]), g("onPointerEnter", ["pointerout", "pointerover"]), g("onPointerLeave", ["pointerout", "pointerover"]), X("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), X("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), X("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), X("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), X("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), X("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var fs = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), Sd = new Set("cancel close invalid load scroll toggle".split(" ").concat(fs));
  function bc(n, r, l) {
    var u = n.type || "unknown-event";
    n.currentTarget = l, Ce(u, r, void 0, n), n.currentTarget = null;
  }
  function wo(n, r) {
    r = (r & 4) !== 0;
    for (var l = 0; l < n.length; l++) {
      var u = n[l], c = u.event;
      u = u.listeners;
      e: {
        var d = void 0;
        if (r) for (var m = u.length - 1; 0 <= m; m--) {
          var _ = u[m], k = _.instance, V = _.currentTarget;
          if (_ = _.listener, k !== d && c.isPropagationStopped()) break e;
          bc(c, _, V), d = k;
        }
        else for (m = 0; m < u.length; m++) {
          if (_ = u[m], k = _.instance, V = _.currentTarget, _ = _.listener, k !== d && c.isPropagationStopped()) break e;
          bc(c, _, V), d = k;
        }
      }
    }
    if (hr) throw n = R, hr = !1, R = null, n;
  }
  function dn(n, r) {
    var l = r[hs];
    l === void 0 && (l = r[hs] = /* @__PURE__ */ new Set());
    var u = n + "__bubble";
    l.has(u) || (jv(r, n, 2, !1), l.add(u));
  }
  function Ec(n, r, l) {
    var u = 0;
    r && (u |= 4), jv(l, n, u, r);
  }
  var _c = "_reactListening" + Math.random().toString(36).slice(2);
  function yu(n) {
    if (!n[_c]) {
      n[_c] = !0, K.forEach(function(l) {
        l !== "selectionchange" && (Sd.has(l) || Ec(l, !1, n), Ec(l, !0, n));
      });
      var r = n.nodeType === 9 ? n : n.ownerDocument;
      r === null || r[_c] || (r[_c] = !0, Ec("selectionchange", !1, r));
    }
  }
  function jv(n, r, l, u) {
    switch (du(r)) {
      case 1:
        var c = su;
        break;
      case 4:
        c = cu;
        break;
      default:
        c = Hl;
    }
    l = c.bind(null, r, l, n), c = void 0, !Rr || r !== "touchstart" && r !== "touchmove" && r !== "wheel" || (c = !0), u ? c !== void 0 ? n.addEventListener(r, l, { capture: !0, passive: c }) : n.addEventListener(r, l, !0) : c !== void 0 ? n.addEventListener(r, l, { passive: c }) : n.addEventListener(r, l, !1);
  }
  function Tc(n, r, l, u, c) {
    var d = u;
    if ((r & 1) === 0 && (r & 2) === 0 && u !== null) e: for (; ; ) {
      if (u === null) return;
      var m = u.tag;
      if (m === 3 || m === 4) {
        var _ = u.stateNode.containerInfo;
        if (_ === c || _.nodeType === 8 && _.parentNode === c) break;
        if (m === 4) for (m = u.return; m !== null; ) {
          var k = m.tag;
          if ((k === 3 || k === 4) && (k = m.stateNode.containerInfo, k === c || k.nodeType === 8 && k.parentNode === c)) return;
          m = m.return;
        }
        for (; _ !== null; ) {
          if (m = Do(_), m === null) return;
          if (k = m.tag, k === 5 || k === 6) {
            u = d = m;
            continue e;
          }
          _ = _.parentNode;
        }
      }
      u = u.return;
    }
    Ci(function() {
      var V = d, ee = cn(l), re = [];
      e: {
        var Z = yd.get(n);
        if (Z !== void 0) {
          var be = jt, ke = n;
          switch (n) {
            case "keypress":
              if (I(l) === 0) break e;
            case "keydown":
            case "keyup":
              be = od;
              break;
            case "focusin":
              ke = "focus", be = Eo;
              break;
            case "focusout":
              ke = "blur", be = Eo;
              break;
            case "beforeblur":
            case "afterblur":
              be = Eo;
              break;
            case "click":
              if (l.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              be = Pl;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              be = dl;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              be = pv;
              break;
            case kv:
            case Dv:
            case Nv:
              be = vc;
              break;
            case Ov:
              be = vl;
              break;
            case "scroll":
              be = wn;
              break;
            case "wheel":
              be = hl;
              break;
            case "copy":
            case "cut":
            case "paste":
              be = sv;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              be = dv;
          }
          var Le = (r & 4) !== 0, er = !Le && n === "scroll", M = Le ? Z !== null ? Z + "Capture" : null : Z;
          Le = [];
          for (var N = V, U; N !== null; ) {
            U = N;
            var te = U.stateNode;
            if (U.tag === 5 && te !== null && (U = te, M !== null && (te = Mr(N, M), te != null && Le.push(gu(N, te, U)))), er) break;
            N = N.return;
          }
          0 < Le.length && (Z = new be(Z, ke, null, l, ee), re.push({ event: Z, listeners: Le }));
        }
      }
      if ((r & 7) === 0) {
        e: {
          if (Z = n === "mouseover" || n === "pointerover", be = n === "mouseout" || n === "pointerout", Z && l !== yn && (ke = l.relatedTarget || l.fromElement) && (Do(ke) || ke[ml])) break e;
          if ((be || Z) && (Z = ee.window === ee ? ee : (Z = ee.ownerDocument) ? Z.defaultView || Z.parentWindow : window, be ? (ke = l.relatedTarget || l.toElement, be = V, ke = ke ? Do(ke) : null, ke !== null && (er = ct(ke), ke !== er || ke.tag !== 5 && ke.tag !== 6) && (ke = null)) : (be = null, ke = V), be !== ke)) {
            if (Le = Pl, te = "onMouseLeave", M = "onMouseEnter", N = "mouse", (n === "pointerout" || n === "pointerover") && (Le = dv, te = "onPointerLeave", M = "onPointerEnter", N = "pointer"), er = be == null ? Z : ki(be), U = ke == null ? Z : ki(ke), Z = new Le(te, N + "leave", be, l, ee), Z.target = er, Z.relatedTarget = U, te = null, Do(ee) === V && (Le = new Le(M, N + "enter", ke, l, ee), Le.target = U, Le.relatedTarget = er, te = Le), er = te, be && ke) t: {
              for (Le = be, M = ke, N = 0, U = Le; U; U = $l(U)) N++;
              for (U = 0, te = M; te; te = $l(te)) U++;
              for (; 0 < N - U; ) Le = $l(Le), N--;
              for (; 0 < U - N; ) M = $l(M), U--;
              for (; N--; ) {
                if (Le === M || M !== null && Le === M.alternate) break t;
                Le = $l(Le), M = $l(M);
              }
              Le = null;
            }
            else Le = null;
            be !== null && Lv(re, Z, be, Le, !1), ke !== null && er !== null && Lv(re, er, ke, Le, !0);
          }
        }
        e: {
          if (Z = V ? ki(V) : window, be = Z.nodeName && Z.nodeName.toLowerCase(), be === "select" || be === "input" && Z.type === "file") var De = oy;
          else if (Sv(Z)) if (Cv) De = Rv;
          else {
            De = Tv;
            var Qe = uy;
          }
          else (be = Z.nodeName) && be.toLowerCase() === "input" && (Z.type === "checkbox" || Z.type === "radio") && (De = sy);
          if (De && (De = De(n, V))) {
            cd(re, De, l, ee);
            break e;
          }
          Qe && Qe(n, Z, V), n === "focusout" && (Qe = Z._wrapperState) && Qe.controlled && Z.type === "number" && jr(Z, "number", Z.value);
        }
        switch (Qe = V ? ki(V) : window, n) {
          case "focusin":
            (Sv(Qe) || Qe.contentEditable === "true") && (mu = Qe, pd = V, cs = null);
            break;
          case "focusout":
            cs = pd = mu = null;
            break;
          case "mousedown":
            vd = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            vd = !1, hd(re, l, ee);
            break;
          case "selectionchange":
            if (fy) break;
          case "keydown":
          case "keyup":
            hd(re, l, ee);
        }
        var Ke;
        if (pu) e: {
          switch (n) {
            case "compositionstart":
              var ut = "onCompositionStart";
              break e;
            case "compositionend":
              ut = "onCompositionEnd";
              break e;
            case "compositionupdate":
              ut = "onCompositionUpdate";
              break e;
          }
          ut = void 0;
        }
        else vu ? mv(n, l) && (ut = "onCompositionEnd") : n === "keydown" && l.keyCode === 229 && (ut = "onCompositionStart");
        ut && (vv && l.locale !== "ko" && (vu || ut !== "onCompositionStart" ? ut === "onCompositionEnd" && vu && (Ke = P()) : (Ri = ee, h = "value" in Ri ? Ri.value : Ri.textContent, vu = !0)), Qe = ds(V, ut), 0 < Qe.length && (ut = new ad(ut, n, null, l, ee), re.push({ event: ut, listeners: Qe }), Ke ? ut.data = Ke : (Ke = yv(l), Ke !== null && (ut.data = Ke)))), (Ke = ls ? gv(n, l) : iy(n, l)) && (V = ds(V, "onBeforeInput"), 0 < V.length && (ee = new ad("onBeforeInput", "beforeinput", null, l, ee), re.push({ event: ee, listeners: V }), ee.data = Ke));
      }
      wo(re, r);
    });
  }
  function gu(n, r, l) {
    return { instance: n, listener: r, currentTarget: l };
  }
  function ds(n, r) {
    for (var l = r + "Capture", u = []; n !== null; ) {
      var c = n, d = c.stateNode;
      c.tag === 5 && d !== null && (c = d, d = Mr(n, l), d != null && u.unshift(gu(n, d, c)), d = Mr(n, r), d != null && u.push(gu(n, d, c))), n = n.return;
    }
    return u;
  }
  function $l(n) {
    if (n === null) return null;
    do
      n = n.return;
    while (n && n.tag !== 5);
    return n || null;
  }
  function Lv(n, r, l, u, c) {
    for (var d = r._reactName, m = []; l !== null && l !== u; ) {
      var _ = l, k = _.alternate, V = _.stateNode;
      if (k !== null && k === u) break;
      _.tag === 5 && V !== null && (_ = V, c ? (k = Mr(l, d), k != null && m.unshift(gu(l, k, _))) : c || (k = Mr(l, d), k != null && m.push(gu(l, k, _)))), l = l.return;
    }
    m.length !== 0 && n.push({ event: r, listeners: m });
  }
  var Mv = /\r\n?/g, vy = /\u0000|\uFFFD/g;
  function zv(n) {
    return (typeof n == "string" ? n : "" + n).replace(Mv, `
`).replace(vy, "");
  }
  function Rc(n, r, l) {
    if (r = zv(r), zv(n) !== r && l) throw Error(E(425));
  }
  function Bl() {
  }
  var ps = null, ko = null;
  function wc(n, r) {
    return n === "textarea" || n === "noscript" || typeof r.children == "string" || typeof r.children == "number" || typeof r.dangerouslySetInnerHTML == "object" && r.dangerouslySetInnerHTML !== null && r.dangerouslySetInnerHTML.__html != null;
  }
  var kc = typeof setTimeout == "function" ? setTimeout : void 0, xd = typeof clearTimeout == "function" ? clearTimeout : void 0, Av = typeof Promise == "function" ? Promise : void 0, Su = typeof queueMicrotask == "function" ? queueMicrotask : typeof Av < "u" ? function(n) {
    return Av.resolve(null).then(n).catch(Dc);
  } : kc;
  function Dc(n) {
    setTimeout(function() {
      throw n;
    });
  }
  function xu(n, r) {
    var l = r, u = 0;
    do {
      var c = l.nextSibling;
      if (n.removeChild(l), c && c.nodeType === 8) if (l = c.data, l === "/$") {
        if (u === 0) {
          n.removeChild(c), Ti(r);
          return;
        }
        u--;
      } else l !== "$" && l !== "$?" && l !== "$!" || u++;
      l = c;
    } while (l);
    Ti(r);
  }
  function $i(n) {
    for (; n != null; n = n.nextSibling) {
      var r = n.nodeType;
      if (r === 1 || r === 3) break;
      if (r === 8) {
        if (r = n.data, r === "$" || r === "$!" || r === "$?") break;
        if (r === "/$") return null;
      }
    }
    return n;
  }
  function Uv(n) {
    n = n.previousSibling;
    for (var r = 0; n; ) {
      if (n.nodeType === 8) {
        var l = n.data;
        if (l === "$" || l === "$!" || l === "$?") {
          if (r === 0) return n;
          r--;
        } else l === "/$" && r++;
      }
      n = n.previousSibling;
    }
    return null;
  }
  var Il = Math.random().toString(36).slice(2), Bi = "__reactFiber$" + Il, vs = "__reactProps$" + Il, ml = "__reactContainer$" + Il, hs = "__reactEvents$" + Il, Cu = "__reactListeners$" + Il, hy = "__reactHandles$" + Il;
  function Do(n) {
    var r = n[Bi];
    if (r) return r;
    for (var l = n.parentNode; l; ) {
      if (r = l[ml] || l[Bi]) {
        if (l = r.alternate, r.child !== null || l !== null && l.child !== null) for (n = Uv(n); n !== null; ) {
          if (l = n[Bi]) return l;
          n = Uv(n);
        }
        return r;
      }
      n = l, l = n.parentNode;
    }
    return null;
  }
  function Pe(n) {
    return n = n[Bi] || n[ml], !n || n.tag !== 5 && n.tag !== 6 && n.tag !== 13 && n.tag !== 3 ? null : n;
  }
  function ki(n) {
    if (n.tag === 5 || n.tag === 6) return n.stateNode;
    throw Error(E(33));
  }
  function Pn(n) {
    return n[vs] || null;
  }
  var Wt = [], ii = -1;
  function li(n) {
    return { current: n };
  }
  function kn(n) {
    0 > ii || (n.current = Wt[ii], Wt[ii] = null, ii--);
  }
  function Fe(n, r) {
    ii++, Wt[ii] = n.current, n.current = r;
  }
  var qr = {}, Wn = li(qr), Sr = li(!1), xa = qr;
  function Ca(n, r) {
    var l = n.type.contextTypes;
    if (!l) return qr;
    var u = n.stateNode;
    if (u && u.__reactInternalMemoizedUnmaskedChildContext === r) return u.__reactInternalMemoizedMaskedChildContext;
    var c = {}, d;
    for (d in l) c[d] = r[d];
    return u && (n = n.stateNode, n.__reactInternalMemoizedUnmaskedChildContext = r, n.__reactInternalMemoizedMaskedChildContext = c), c;
  }
  function or(n) {
    return n = n.childContextTypes, n != null;
  }
  function bu() {
    kn(Sr), kn(Wn);
  }
  function Fv(n, r, l) {
    if (Wn.current !== qr) throw Error(E(168));
    Fe(Wn, r), Fe(Sr, l);
  }
  function ms(n, r, l) {
    var u = n.stateNode;
    if (r = r.childContextTypes, typeof u.getChildContext != "function") return l;
    u = u.getChildContext();
    for (var c in u) if (!(c in r)) throw Error(E(108, rt(n) || "Unknown", c));
    return pe({}, l, u);
  }
  function wr(n) {
    return n = (n = n.stateNode) && n.__reactInternalMemoizedMergedChildContext || qr, xa = Wn.current, Fe(Wn, n), Fe(Sr, Sr.current), !0;
  }
  function Nc(n, r, l) {
    var u = n.stateNode;
    if (!u) throw Error(E(169));
    l ? (n = ms(n, r, xa), u.__reactInternalMemoizedMergedChildContext = n, kn(Sr), kn(Wn), Fe(Wn, n)) : kn(Sr), Fe(Sr, l);
  }
  var Ii = null, Eu = !1, yl = !1;
  function Oc(n) {
    Ii === null ? Ii = [n] : Ii.push(n);
  }
  function Yl(n) {
    Eu = !0, Oc(n);
  }
  function Yi() {
    if (!yl && Ii !== null) {
      yl = !0;
      var n = 0, r = Vt;
      try {
        var l = Ii;
        for (Vt = 1; n < l.length; n++) {
          var u = l[n];
          do
            u = u(!0);
          while (u !== null);
        }
        Ii = null, Eu = !1;
      } catch (c) {
        throw Ii !== null && (Ii = Ii.slice(n + 1)), Yt(ma, Yi), c;
      } finally {
        Vt = r, yl = !1;
      }
    }
    return null;
  }
  var Wl = [], Ql = 0, Gl = null, gl = 0, ur = [], oi = 0, Va = null, Wi = 1, Qi = "";
  function No(n, r) {
    Wl[Ql++] = gl, Wl[Ql++] = Gl, Gl = n, gl = r;
  }
  function Hv(n, r, l) {
    ur[oi++] = Wi, ur[oi++] = Qi, ur[oi++] = Va, Va = n;
    var u = Wi;
    n = Qi;
    var c = 32 - B(u) - 1;
    u &= ~(1 << c), l += 1;
    var d = 32 - B(r) + c;
    if (30 < d) {
      var m = c - c % 5;
      d = (u & (1 << m) - 1).toString(32), u >>= m, c -= m, Wi = 1 << 32 - B(r) + c | l << c | u, Qi = d + n;
    } else Wi = 1 << d | l << c | u, Qi = n;
  }
  function jc(n) {
    n.return !== null && (No(n, 1), Hv(n, 1, 0));
  }
  function Lc(n) {
    for (; n === Gl; ) Gl = Wl[--Ql], Wl[Ql] = null, gl = Wl[--Ql], Wl[Ql] = null;
    for (; n === Va; ) Va = ur[--oi], ur[oi] = null, Qi = ur[--oi], ur[oi] = null, Wi = ur[--oi], ur[oi] = null;
  }
  var ba = null, Ea = null, An = !1, ui = null;
  function Cd(n, r) {
    var l = pi(5, null, null, 0);
    l.elementType = "DELETED", l.stateNode = r, l.return = n, r = n.deletions, r === null ? (n.deletions = [l], n.flags |= 16) : r.push(l);
  }
  function Pv(n, r) {
    switch (n.tag) {
      case 5:
        var l = n.type;
        return r = r.nodeType !== 1 || l.toLowerCase() !== r.nodeName.toLowerCase() ? null : r, r !== null ? (n.stateNode = r, ba = n, Ea = $i(r.firstChild), !0) : !1;
      case 6:
        return r = n.pendingProps === "" || r.nodeType !== 3 ? null : r, r !== null ? (n.stateNode = r, ba = n, Ea = null, !0) : !1;
      case 13:
        return r = r.nodeType !== 8 ? null : r, r !== null ? (l = Va !== null ? { id: Wi, overflow: Qi } : null, n.memoizedState = { dehydrated: r, treeContext: l, retryLane: 1073741824 }, l = pi(18, null, null, 0), l.stateNode = r, l.return = n, n.child = l, ba = n, Ea = null, !0) : !1;
      default:
        return !1;
    }
  }
  function bd(n) {
    return (n.mode & 1) !== 0 && (n.flags & 128) === 0;
  }
  function Ed(n) {
    if (An) {
      var r = Ea;
      if (r) {
        var l = r;
        if (!Pv(n, r)) {
          if (bd(n)) throw Error(E(418));
          r = $i(l.nextSibling);
          var u = ba;
          r && Pv(n, r) ? Cd(u, l) : (n.flags = n.flags & -4097 | 2, An = !1, ba = n);
        }
      } else {
        if (bd(n)) throw Error(E(418));
        n.flags = n.flags & -4097 | 2, An = !1, ba = n;
      }
    }
  }
  function xr(n) {
    for (n = n.return; n !== null && n.tag !== 5 && n.tag !== 3 && n.tag !== 13; ) n = n.return;
    ba = n;
  }
  function Mc(n) {
    if (n !== ba) return !1;
    if (!An) return xr(n), An = !0, !1;
    var r;
    if ((r = n.tag !== 3) && !(r = n.tag !== 5) && (r = n.type, r = r !== "head" && r !== "body" && !wc(n.type, n.memoizedProps)), r && (r = Ea)) {
      if (bd(n)) throw ys(), Error(E(418));
      for (; r; ) Cd(n, r), r = $i(r.nextSibling);
    }
    if (xr(n), n.tag === 13) {
      if (n = n.memoizedState, n = n !== null ? n.dehydrated : null, !n) throw Error(E(317));
      e: {
        for (n = n.nextSibling, r = 0; n; ) {
          if (n.nodeType === 8) {
            var l = n.data;
            if (l === "/$") {
              if (r === 0) {
                Ea = $i(n.nextSibling);
                break e;
              }
              r--;
            } else l !== "$" && l !== "$!" && l !== "$?" || r++;
          }
          n = n.nextSibling;
        }
        Ea = null;
      }
    } else Ea = ba ? $i(n.stateNode.nextSibling) : null;
    return !0;
  }
  function ys() {
    for (var n = Ea; n; ) n = $i(n.nextSibling);
  }
  function ql() {
    Ea = ba = null, An = !1;
  }
  function Sl(n) {
    ui === null ? ui = [n] : ui.push(n);
  }
  var my = Et.ReactCurrentBatchConfig;
  function Oo(n, r, l) {
    if (n = l.ref, n !== null && typeof n != "function" && typeof n != "object") {
      if (l._owner) {
        if (l = l._owner, l) {
          if (l.tag !== 1) throw Error(E(309));
          var u = l.stateNode;
        }
        if (!u) throw Error(E(147, n));
        var c = u, d = "" + n;
        return r !== null && r.ref !== null && typeof r.ref == "function" && r.ref._stringRef === d ? r.ref : (r = function(m) {
          var _ = c.refs;
          m === null ? delete _[d] : _[d] = m;
        }, r._stringRef = d, r);
      }
      if (typeof n != "string") throw Error(E(284));
      if (!l._owner) throw Error(E(290, n));
    }
    return n;
  }
  function zc(n, r) {
    throw n = Object.prototype.toString.call(r), Error(E(31, n === "[object Object]" ? "object with keys {" + Object.keys(r).join(", ") + "}" : n));
  }
  function Vv(n) {
    var r = n._init;
    return r(n._payload);
  }
  function jo(n) {
    function r(M, N) {
      if (n) {
        var U = M.deletions;
        U === null ? (M.deletions = [N], M.flags |= 16) : U.push(N);
      }
    }
    function l(M, N) {
      if (!n) return null;
      for (; N !== null; ) r(M, N), N = N.sibling;
      return null;
    }
    function u(M, N) {
      for (M = /* @__PURE__ */ new Map(); N !== null; ) N.key !== null ? M.set(N.key, N) : M.set(N.index, N), N = N.sibling;
      return M;
    }
    function c(M, N) {
      return M = ro(M, N), M.index = 0, M.sibling = null, M;
    }
    function d(M, N, U) {
      return M.index = U, n ? (U = M.alternate, U !== null ? (U = U.index, U < N ? (M.flags |= 2, N) : U) : (M.flags |= 2, N)) : (M.flags |= 1048576, N);
    }
    function m(M) {
      return n && M.alternate === null && (M.flags |= 2), M;
    }
    function _(M, N, U, te) {
      return N === null || N.tag !== 6 ? (N = ep(U, M.mode, te), N.return = M, N) : (N = c(N, U), N.return = M, N);
    }
    function k(M, N, U, te) {
      var De = U.type;
      return De === $e ? ee(M, N, U.props.children, te, U.key) : N !== null && (N.elementType === De || typeof De == "object" && De !== null && De.$$typeof === Bt && Vv(De) === N.type) ? (te = c(N, U.props), te.ref = Oo(M, N, U), te.return = M, te) : (te = Qs(U.type, U.key, U.props, null, M.mode, te), te.ref = Oo(M, N, U), te.return = M, te);
    }
    function V(M, N, U, te) {
      return N === null || N.tag !== 4 || N.stateNode.containerInfo !== U.containerInfo || N.stateNode.implementation !== U.implementation ? (N = hf(U, M.mode, te), N.return = M, N) : (N = c(N, U.children || []), N.return = M, N);
    }
    function ee(M, N, U, te, De) {
      return N === null || N.tag !== 7 ? (N = Tl(U, M.mode, te, De), N.return = M, N) : (N = c(N, U), N.return = M, N);
    }
    function re(M, N, U) {
      if (typeof N == "string" && N !== "" || typeof N == "number") return N = ep("" + N, M.mode, U), N.return = M, N;
      if (typeof N == "object" && N !== null) {
        switch (N.$$typeof) {
          case ze:
            return U = Qs(N.type, N.key, N.props, null, M.mode, U), U.ref = Oo(M, null, N), U.return = M, U;
          case st:
            return N = hf(N, M.mode, U), N.return = M, N;
          case Bt:
            var te = N._init;
            return re(M, te(N._payload), U);
        }
        if (Qn(N) || Oe(N)) return N = Tl(N, M.mode, U, null), N.return = M, N;
        zc(M, N);
      }
      return null;
    }
    function Z(M, N, U, te) {
      var De = N !== null ? N.key : null;
      if (typeof U == "string" && U !== "" || typeof U == "number") return De !== null ? null : _(M, N, "" + U, te);
      if (typeof U == "object" && U !== null) {
        switch (U.$$typeof) {
          case ze:
            return U.key === De ? k(M, N, U, te) : null;
          case st:
            return U.key === De ? V(M, N, U, te) : null;
          case Bt:
            return De = U._init, Z(
              M,
              N,
              De(U._payload),
              te
            );
        }
        if (Qn(U) || Oe(U)) return De !== null ? null : ee(M, N, U, te, null);
        zc(M, U);
      }
      return null;
    }
    function be(M, N, U, te, De) {
      if (typeof te == "string" && te !== "" || typeof te == "number") return M = M.get(U) || null, _(N, M, "" + te, De);
      if (typeof te == "object" && te !== null) {
        switch (te.$$typeof) {
          case ze:
            return M = M.get(te.key === null ? U : te.key) || null, k(N, M, te, De);
          case st:
            return M = M.get(te.key === null ? U : te.key) || null, V(N, M, te, De);
          case Bt:
            var Qe = te._init;
            return be(M, N, U, Qe(te._payload), De);
        }
        if (Qn(te) || Oe(te)) return M = M.get(U) || null, ee(N, M, te, De, null);
        zc(N, te);
      }
      return null;
    }
    function ke(M, N, U, te) {
      for (var De = null, Qe = null, Ke = N, ut = N = 0, Nr = null; Ke !== null && ut < U.length; ut++) {
        Ke.index > ut ? (Nr = Ke, Ke = null) : Nr = Ke.sibling;
        var tn = Z(M, Ke, U[ut], te);
        if (tn === null) {
          Ke === null && (Ke = Nr);
          break;
        }
        n && Ke && tn.alternate === null && r(M, Ke), N = d(tn, N, ut), Qe === null ? De = tn : Qe.sibling = tn, Qe = tn, Ke = Nr;
      }
      if (ut === U.length) return l(M, Ke), An && No(M, ut), De;
      if (Ke === null) {
        for (; ut < U.length; ut++) Ke = re(M, U[ut], te), Ke !== null && (N = d(Ke, N, ut), Qe === null ? De = Ke : Qe.sibling = Ke, Qe = Ke);
        return An && No(M, ut), De;
      }
      for (Ke = u(M, Ke); ut < U.length; ut++) Nr = be(Ke, M, ut, U[ut], te), Nr !== null && (n && Nr.alternate !== null && Ke.delete(Nr.key === null ? ut : Nr.key), N = d(Nr, N, ut), Qe === null ? De = Nr : Qe.sibling = Nr, Qe = Nr);
      return n && Ke.forEach(function(lo) {
        return r(M, lo);
      }), An && No(M, ut), De;
    }
    function Le(M, N, U, te) {
      var De = Oe(U);
      if (typeof De != "function") throw Error(E(150));
      if (U = De.call(U), U == null) throw Error(E(151));
      for (var Qe = De = null, Ke = N, ut = N = 0, Nr = null, tn = U.next(); Ke !== null && !tn.done; ut++, tn = U.next()) {
        Ke.index > ut ? (Nr = Ke, Ke = null) : Nr = Ke.sibling;
        var lo = Z(M, Ke, tn.value, te);
        if (lo === null) {
          Ke === null && (Ke = Nr);
          break;
        }
        n && Ke && lo.alternate === null && r(M, Ke), N = d(lo, N, ut), Qe === null ? De = lo : Qe.sibling = lo, Qe = lo, Ke = Nr;
      }
      if (tn.done) return l(
        M,
        Ke
      ), An && No(M, ut), De;
      if (Ke === null) {
        for (; !tn.done; ut++, tn = U.next()) tn = re(M, tn.value, te), tn !== null && (N = d(tn, N, ut), Qe === null ? De = tn : Qe.sibling = tn, Qe = tn);
        return An && No(M, ut), De;
      }
      for (Ke = u(M, Ke); !tn.done; ut++, tn = U.next()) tn = be(Ke, M, ut, tn.value, te), tn !== null && (n && tn.alternate !== null && Ke.delete(tn.key === null ? ut : tn.key), N = d(tn, N, ut), Qe === null ? De = tn : Qe.sibling = tn, Qe = tn);
      return n && Ke.forEach(function(Eh) {
        return r(M, Eh);
      }), An && No(M, ut), De;
    }
    function er(M, N, U, te) {
      if (typeof U == "object" && U !== null && U.type === $e && U.key === null && (U = U.props.children), typeof U == "object" && U !== null) {
        switch (U.$$typeof) {
          case ze:
            e: {
              for (var De = U.key, Qe = N; Qe !== null; ) {
                if (Qe.key === De) {
                  if (De = U.type, De === $e) {
                    if (Qe.tag === 7) {
                      l(M, Qe.sibling), N = c(Qe, U.props.children), N.return = M, M = N;
                      break e;
                    }
                  } else if (Qe.elementType === De || typeof De == "object" && De !== null && De.$$typeof === Bt && Vv(De) === Qe.type) {
                    l(M, Qe.sibling), N = c(Qe, U.props), N.ref = Oo(M, Qe, U), N.return = M, M = N;
                    break e;
                  }
                  l(M, Qe);
                  break;
                } else r(M, Qe);
                Qe = Qe.sibling;
              }
              U.type === $e ? (N = Tl(U.props.children, M.mode, te, U.key), N.return = M, M = N) : (te = Qs(U.type, U.key, U.props, null, M.mode, te), te.ref = Oo(M, N, U), te.return = M, M = te);
            }
            return m(M);
          case st:
            e: {
              for (Qe = U.key; N !== null; ) {
                if (N.key === Qe) if (N.tag === 4 && N.stateNode.containerInfo === U.containerInfo && N.stateNode.implementation === U.implementation) {
                  l(M, N.sibling), N = c(N, U.children || []), N.return = M, M = N;
                  break e;
                } else {
                  l(M, N);
                  break;
                }
                else r(M, N);
                N = N.sibling;
              }
              N = hf(U, M.mode, te), N.return = M, M = N;
            }
            return m(M);
          case Bt:
            return Qe = U._init, er(M, N, Qe(U._payload), te);
        }
        if (Qn(U)) return ke(M, N, U, te);
        if (Oe(U)) return Le(M, N, U, te);
        zc(M, U);
      }
      return typeof U == "string" && U !== "" || typeof U == "number" ? (U = "" + U, N !== null && N.tag === 6 ? (l(M, N.sibling), N = c(N, U), N.return = M, M = N) : (l(M, N), N = ep(U, M.mode, te), N.return = M, M = N), m(M)) : l(M, N);
    }
    return er;
  }
  var Kn = jo(!0), me = jo(!1), $a = li(null), _a = null, _u = null, _d = null;
  function Td() {
    _d = _u = _a = null;
  }
  function Rd(n) {
    var r = $a.current;
    kn($a), n._currentValue = r;
  }
  function wd(n, r, l) {
    for (; n !== null; ) {
      var u = n.alternate;
      if ((n.childLanes & r) !== r ? (n.childLanes |= r, u !== null && (u.childLanes |= r)) : u !== null && (u.childLanes & r) !== r && (u.childLanes |= r), n === l) break;
      n = n.return;
    }
  }
  function Vn(n, r) {
    _a = n, _d = _u = null, n = n.dependencies, n !== null && n.firstContext !== null && ((n.lanes & r) !== 0 && (cr = !0), n.firstContext = null);
  }
  function si(n) {
    var r = n._currentValue;
    if (_d !== n) if (n = { context: n, memoizedValue: r, next: null }, _u === null) {
      if (_a === null) throw Error(E(308));
      _u = n, _a.dependencies = { lanes: 0, firstContext: n };
    } else _u = _u.next = n;
    return r;
  }
  var Lo = null;
  function kd(n) {
    Lo === null ? Lo = [n] : Lo.push(n);
  }
  function Dd(n, r, l, u) {
    var c = r.interleaved;
    return c === null ? (l.next = l, kd(r)) : (l.next = c.next, c.next = l), r.interleaved = l, Ba(n, u);
  }
  function Ba(n, r) {
    n.lanes |= r;
    var l = n.alternate;
    for (l !== null && (l.lanes |= r), l = n, n = n.return; n !== null; ) n.childLanes |= r, l = n.alternate, l !== null && (l.childLanes |= r), l = n, n = n.return;
    return l.tag === 3 ? l.stateNode : null;
  }
  var Ia = !1;
  function Nd(n) {
    n.updateQueue = { baseState: n.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function $v(n, r) {
    n = n.updateQueue, r.updateQueue === n && (r.updateQueue = { baseState: n.baseState, firstBaseUpdate: n.firstBaseUpdate, lastBaseUpdate: n.lastBaseUpdate, shared: n.shared, effects: n.effects });
  }
  function xl(n, r) {
    return { eventTime: n, lane: r, tag: 0, payload: null, callback: null, next: null };
  }
  function Kl(n, r, l) {
    var u = n.updateQueue;
    if (u === null) return null;
    if (u = u.shared, (Qt & 2) !== 0) {
      var c = u.pending;
      return c === null ? r.next = r : (r.next = c.next, c.next = r), u.pending = r, Ba(n, l);
    }
    return c = u.interleaved, c === null ? (r.next = r, kd(u)) : (r.next = c.next, c.next = r), u.interleaved = r, Ba(n, l);
  }
  function Ac(n, r, l) {
    if (r = r.updateQueue, r !== null && (r = r.shared, (l & 4194240) !== 0)) {
      var u = r.lanes;
      u &= n.pendingLanes, l |= u, r.lanes = l, ga(n, l);
    }
  }
  function Bv(n, r) {
    var l = n.updateQueue, u = n.alternate;
    if (u !== null && (u = u.updateQueue, l === u)) {
      var c = null, d = null;
      if (l = l.firstBaseUpdate, l !== null) {
        do {
          var m = { eventTime: l.eventTime, lane: l.lane, tag: l.tag, payload: l.payload, callback: l.callback, next: null };
          d === null ? c = d = m : d = d.next = m, l = l.next;
        } while (l !== null);
        d === null ? c = d = r : d = d.next = r;
      } else c = d = r;
      l = { baseState: u.baseState, firstBaseUpdate: c, lastBaseUpdate: d, shared: u.shared, effects: u.effects }, n.updateQueue = l;
      return;
    }
    n = l.lastBaseUpdate, n === null ? l.firstBaseUpdate = r : n.next = r, l.lastBaseUpdate = r;
  }
  function gs(n, r, l, u) {
    var c = n.updateQueue;
    Ia = !1;
    var d = c.firstBaseUpdate, m = c.lastBaseUpdate, _ = c.shared.pending;
    if (_ !== null) {
      c.shared.pending = null;
      var k = _, V = k.next;
      k.next = null, m === null ? d = V : m.next = V, m = k;
      var ee = n.alternate;
      ee !== null && (ee = ee.updateQueue, _ = ee.lastBaseUpdate, _ !== m && (_ === null ? ee.firstBaseUpdate = V : _.next = V, ee.lastBaseUpdate = k));
    }
    if (d !== null) {
      var re = c.baseState;
      m = 0, ee = V = k = null, _ = d;
      do {
        var Z = _.lane, be = _.eventTime;
        if ((u & Z) === Z) {
          ee !== null && (ee = ee.next = {
            eventTime: be,
            lane: 0,
            tag: _.tag,
            payload: _.payload,
            callback: _.callback,
            next: null
          });
          e: {
            var ke = n, Le = _;
            switch (Z = r, be = l, Le.tag) {
              case 1:
                if (ke = Le.payload, typeof ke == "function") {
                  re = ke.call(be, re, Z);
                  break e;
                }
                re = ke;
                break e;
              case 3:
                ke.flags = ke.flags & -65537 | 128;
              case 0:
                if (ke = Le.payload, Z = typeof ke == "function" ? ke.call(be, re, Z) : ke, Z == null) break e;
                re = pe({}, re, Z);
                break e;
              case 2:
                Ia = !0;
            }
          }
          _.callback !== null && _.lane !== 0 && (n.flags |= 64, Z = c.effects, Z === null ? c.effects = [_] : Z.push(_));
        } else be = { eventTime: be, lane: Z, tag: _.tag, payload: _.payload, callback: _.callback, next: null }, ee === null ? (V = ee = be, k = re) : ee = ee.next = be, m |= Z;
        if (_ = _.next, _ === null) {
          if (_ = c.shared.pending, _ === null) break;
          Z = _, _ = Z.next, Z.next = null, c.lastBaseUpdate = Z, c.shared.pending = null;
        }
      } while (!0);
      if (ee === null && (k = re), c.baseState = k, c.firstBaseUpdate = V, c.lastBaseUpdate = ee, r = c.shared.interleaved, r !== null) {
        c = r;
        do
          m |= c.lane, c = c.next;
        while (c !== r);
      } else d === null && (c.shared.lanes = 0);
      Ji |= m, n.lanes = m, n.memoizedState = re;
    }
  }
  function Od(n, r, l) {
    if (n = r.effects, r.effects = null, n !== null) for (r = 0; r < n.length; r++) {
      var u = n[r], c = u.callback;
      if (c !== null) {
        if (u.callback = null, u = l, typeof c != "function") throw Error(E(191, c));
        c.call(u);
      }
    }
  }
  var Ss = {}, Gi = li(Ss), xs = li(Ss), Cs = li(Ss);
  function Mo(n) {
    if (n === Ss) throw Error(E(174));
    return n;
  }
  function jd(n, r) {
    switch (Fe(Cs, r), Fe(xs, n), Fe(Gi, Ss), n = r.nodeType, n) {
      case 9:
      case 11:
        r = (r = r.documentElement) ? r.namespaceURI : Tr(null, "");
        break;
      default:
        n = n === 8 ? r.parentNode : r, r = n.namespaceURI || null, n = n.tagName, r = Tr(r, n);
    }
    kn(Gi), Fe(Gi, r);
  }
  function zo() {
    kn(Gi), kn(xs), kn(Cs);
  }
  function Iv(n) {
    Mo(Cs.current);
    var r = Mo(Gi.current), l = Tr(r, n.type);
    r !== l && (Fe(xs, n), Fe(Gi, l));
  }
  function Uc(n) {
    xs.current === n && (kn(Gi), kn(xs));
  }
  var $n = li(0);
  function Fc(n) {
    for (var r = n; r !== null; ) {
      if (r.tag === 13) {
        var l = r.memoizedState;
        if (l !== null && (l = l.dehydrated, l === null || l.data === "$?" || l.data === "$!")) return r;
      } else if (r.tag === 19 && r.memoizedProps.revealOrder !== void 0) {
        if ((r.flags & 128) !== 0) return r;
      } else if (r.child !== null) {
        r.child.return = r, r = r.child;
        continue;
      }
      if (r === n) break;
      for (; r.sibling === null; ) {
        if (r.return === null || r.return === n) return null;
        r = r.return;
      }
      r.sibling.return = r.return, r = r.sibling;
    }
    return null;
  }
  var bs = [];
  function Ve() {
    for (var n = 0; n < bs.length; n++) bs[n]._workInProgressVersionPrimary = null;
    bs.length = 0;
  }
  var Nt = Et.ReactCurrentDispatcher, Zt = Et.ReactCurrentBatchConfig, bn = 0, en = null, sr = null, kr = null, Hc = !1, Es = !1, Ao = 0, J = 0;
  function Jt() {
    throw Error(E(321));
  }
  function nt(n, r) {
    if (r === null) return !1;
    for (var l = 0; l < r.length && l < n.length; l++) if (!wi(n[l], r[l])) return !1;
    return !0;
  }
  function Xl(n, r, l, u, c, d) {
    if (bn = d, en = r, r.memoizedState = null, r.updateQueue = null, r.lanes = 0, Nt.current = n === null || n.memoizedState === null ? ef : Ds, n = l(u, c), Es) {
      d = 0;
      do {
        if (Es = !1, Ao = 0, 25 <= d) throw Error(E(301));
        d += 1, kr = sr = null, r.updateQueue = null, Nt.current = tf, n = l(u, c);
      } while (Es);
    }
    if (Nt.current = Vo, r = sr !== null && sr.next !== null, bn = 0, kr = sr = en = null, Hc = !1, r) throw Error(E(300));
    return n;
  }
  function Di() {
    var n = Ao !== 0;
    return Ao = 0, n;
  }
  function Kr() {
    var n = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return kr === null ? en.memoizedState = kr = n : kr = kr.next = n, kr;
  }
  function Xn() {
    if (sr === null) {
      var n = en.alternate;
      n = n !== null ? n.memoizedState : null;
    } else n = sr.next;
    var r = kr === null ? en.memoizedState : kr.next;
    if (r !== null) kr = r, sr = n;
    else {
      if (n === null) throw Error(E(310));
      sr = n, n = { memoizedState: sr.memoizedState, baseState: sr.baseState, baseQueue: sr.baseQueue, queue: sr.queue, next: null }, kr === null ? en.memoizedState = kr = n : kr = kr.next = n;
    }
    return kr;
  }
  function Cl(n, r) {
    return typeof r == "function" ? r(n) : r;
  }
  function Jl(n) {
    var r = Xn(), l = r.queue;
    if (l === null) throw Error(E(311));
    l.lastRenderedReducer = n;
    var u = sr, c = u.baseQueue, d = l.pending;
    if (d !== null) {
      if (c !== null) {
        var m = c.next;
        c.next = d.next, d.next = m;
      }
      u.baseQueue = c = d, l.pending = null;
    }
    if (c !== null) {
      d = c.next, u = u.baseState;
      var _ = m = null, k = null, V = d;
      do {
        var ee = V.lane;
        if ((bn & ee) === ee) k !== null && (k = k.next = { lane: 0, action: V.action, hasEagerState: V.hasEagerState, eagerState: V.eagerState, next: null }), u = V.hasEagerState ? V.eagerState : n(u, V.action);
        else {
          var re = {
            lane: ee,
            action: V.action,
            hasEagerState: V.hasEagerState,
            eagerState: V.eagerState,
            next: null
          };
          k === null ? (_ = k = re, m = u) : k = k.next = re, en.lanes |= ee, Ji |= ee;
        }
        V = V.next;
      } while (V !== null && V !== d);
      k === null ? m = u : k.next = _, wi(u, r.memoizedState) || (cr = !0), r.memoizedState = u, r.baseState = m, r.baseQueue = k, l.lastRenderedState = u;
    }
    if (n = l.interleaved, n !== null) {
      c = n;
      do
        d = c.lane, en.lanes |= d, Ji |= d, c = c.next;
      while (c !== n);
    } else c === null && (l.lanes = 0);
    return [r.memoizedState, l.dispatch];
  }
  function Uo(n) {
    var r = Xn(), l = r.queue;
    if (l === null) throw Error(E(311));
    l.lastRenderedReducer = n;
    var u = l.dispatch, c = l.pending, d = r.memoizedState;
    if (c !== null) {
      l.pending = null;
      var m = c = c.next;
      do
        d = n(d, m.action), m = m.next;
      while (m !== c);
      wi(d, r.memoizedState) || (cr = !0), r.memoizedState = d, r.baseQueue === null && (r.baseState = d), l.lastRenderedState = d;
    }
    return [d, u];
  }
  function Pc() {
  }
  function Vc(n, r) {
    var l = en, u = Xn(), c = r(), d = !wi(u.memoizedState, c);
    if (d && (u.memoizedState = c, cr = !0), u = u.queue, _s(Ic.bind(null, l, u, n), [n]), u.getSnapshot !== r || d || kr !== null && kr.memoizedState.tag & 1) {
      if (l.flags |= 2048, Fo(9, Bc.bind(null, l, u, c, r), void 0, null), Cr === null) throw Error(E(349));
      (bn & 30) !== 0 || $c(l, r, c);
    }
    return c;
  }
  function $c(n, r, l) {
    n.flags |= 16384, n = { getSnapshot: r, value: l }, r = en.updateQueue, r === null ? (r = { lastEffect: null, stores: null }, en.updateQueue = r, r.stores = [n]) : (l = r.stores, l === null ? r.stores = [n] : l.push(n));
  }
  function Bc(n, r, l, u) {
    r.value = l, r.getSnapshot = u, Yc(r) && Wc(n);
  }
  function Ic(n, r, l) {
    return l(function() {
      Yc(r) && Wc(n);
    });
  }
  function Yc(n) {
    var r = n.getSnapshot;
    n = n.value;
    try {
      var l = r();
      return !wi(n, l);
    } catch {
      return !0;
    }
  }
  function Wc(n) {
    var r = Ba(n, 1);
    r !== null && ia(r, n, 1, -1);
  }
  function Qc(n) {
    var r = Kr();
    return typeof n == "function" && (n = n()), r.memoizedState = r.baseState = n, n = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Cl, lastRenderedState: n }, r.queue = n, n = n.dispatch = Po.bind(null, en, n), [r.memoizedState, n];
  }
  function Fo(n, r, l, u) {
    return n = { tag: n, create: r, destroy: l, deps: u, next: null }, r = en.updateQueue, r === null ? (r = { lastEffect: null, stores: null }, en.updateQueue = r, r.lastEffect = n.next = n) : (l = r.lastEffect, l === null ? r.lastEffect = n.next = n : (u = l.next, l.next = n, n.next = u, r.lastEffect = n)), n;
  }
  function Gc() {
    return Xn().memoizedState;
  }
  function Tu(n, r, l, u) {
    var c = Kr();
    en.flags |= n, c.memoizedState = Fo(1 | r, l, void 0, u === void 0 ? null : u);
  }
  function Ru(n, r, l, u) {
    var c = Xn();
    u = u === void 0 ? null : u;
    var d = void 0;
    if (sr !== null) {
      var m = sr.memoizedState;
      if (d = m.destroy, u !== null && nt(u, m.deps)) {
        c.memoizedState = Fo(r, l, d, u);
        return;
      }
    }
    en.flags |= n, c.memoizedState = Fo(1 | r, l, d, u);
  }
  function qc(n, r) {
    return Tu(8390656, 8, n, r);
  }
  function _s(n, r) {
    return Ru(2048, 8, n, r);
  }
  function Kc(n, r) {
    return Ru(4, 2, n, r);
  }
  function Ts(n, r) {
    return Ru(4, 4, n, r);
  }
  function Ho(n, r) {
    if (typeof r == "function") return n = n(), r(n), function() {
      r(null);
    };
    if (r != null) return n = n(), r.current = n, function() {
      r.current = null;
    };
  }
  function Xc(n, r, l) {
    return l = l != null ? l.concat([n]) : null, Ru(4, 4, Ho.bind(null, r, n), l);
  }
  function Rs() {
  }
  function Jc(n, r) {
    var l = Xn();
    r = r === void 0 ? null : r;
    var u = l.memoizedState;
    return u !== null && r !== null && nt(r, u[1]) ? u[0] : (l.memoizedState = [n, r], n);
  }
  function Zc(n, r) {
    var l = Xn();
    r = r === void 0 ? null : r;
    var u = l.memoizedState;
    return u !== null && r !== null && nt(r, u[1]) ? u[0] : (n = n(), l.memoizedState = [n, r], n);
  }
  function Ld(n, r, l) {
    return (bn & 21) === 0 ? (n.baseState && (n.baseState = !1, cr = !0), n.memoizedState = l) : (wi(l, r) || (l = Dn(), en.lanes |= l, Ji |= l, n.baseState = !0), r);
  }
  function ws(n, r) {
    var l = Vt;
    Vt = l !== 0 && 4 > l ? l : 4, n(!0);
    var u = Zt.transition;
    Zt.transition = {};
    try {
      n(!1), r();
    } finally {
      Vt = l, Zt.transition = u;
    }
  }
  function Md() {
    return Xn().memoizedState;
  }
  function ks(n, r, l) {
    var u = Zi(n);
    if (l = { lane: u, action: l, hasEagerState: !1, eagerState: null, next: null }, Ta(n)) Yv(r, l);
    else if (l = Dd(n, r, l, u), l !== null) {
      var c = pr();
      ia(l, n, u, c), Tn(l, r, u);
    }
  }
  function Po(n, r, l) {
    var u = Zi(n), c = { lane: u, action: l, hasEagerState: !1, eagerState: null, next: null };
    if (Ta(n)) Yv(r, c);
    else {
      var d = n.alternate;
      if (n.lanes === 0 && (d === null || d.lanes === 0) && (d = r.lastRenderedReducer, d !== null)) try {
        var m = r.lastRenderedState, _ = d(m, l);
        if (c.hasEagerState = !0, c.eagerState = _, wi(_, m)) {
          var k = r.interleaved;
          k === null ? (c.next = c, kd(r)) : (c.next = k.next, k.next = c), r.interleaved = c;
          return;
        }
      } catch {
      } finally {
      }
      l = Dd(n, r, c, u), l !== null && (c = pr(), ia(l, n, u, c), Tn(l, r, u));
    }
  }
  function Ta(n) {
    var r = n.alternate;
    return n === en || r !== null && r === en;
  }
  function Yv(n, r) {
    Es = Hc = !0;
    var l = n.pending;
    l === null ? r.next = r : (r.next = l.next, l.next = r), n.pending = r;
  }
  function Tn(n, r, l) {
    if ((l & 4194240) !== 0) {
      var u = r.lanes;
      u &= n.pendingLanes, l |= u, r.lanes = l, ga(n, l);
    }
  }
  var Vo = { readContext: si, useCallback: Jt, useContext: Jt, useEffect: Jt, useImperativeHandle: Jt, useInsertionEffect: Jt, useLayoutEffect: Jt, useMemo: Jt, useReducer: Jt, useRef: Jt, useState: Jt, useDebugValue: Jt, useDeferredValue: Jt, useTransition: Jt, useMutableSource: Jt, useSyncExternalStore: Jt, useId: Jt, unstable_isNewReconciler: !1 }, ef = { readContext: si, useCallback: function(n, r) {
    return Kr().memoizedState = [n, r === void 0 ? null : r], n;
  }, useContext: si, useEffect: qc, useImperativeHandle: function(n, r, l) {
    return l = l != null ? l.concat([n]) : null, Tu(
      4194308,
      4,
      Ho.bind(null, r, n),
      l
    );
  }, useLayoutEffect: function(n, r) {
    return Tu(4194308, 4, n, r);
  }, useInsertionEffect: function(n, r) {
    return Tu(4, 2, n, r);
  }, useMemo: function(n, r) {
    var l = Kr();
    return r = r === void 0 ? null : r, n = n(), l.memoizedState = [n, r], n;
  }, useReducer: function(n, r, l) {
    var u = Kr();
    return r = l !== void 0 ? l(r) : r, u.memoizedState = u.baseState = r, n = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: n, lastRenderedState: r }, u.queue = n, n = n.dispatch = ks.bind(null, en, n), [u.memoizedState, n];
  }, useRef: function(n) {
    var r = Kr();
    return n = { current: n }, r.memoizedState = n;
  }, useState: Qc, useDebugValue: Rs, useDeferredValue: function(n) {
    return Kr().memoizedState = n;
  }, useTransition: function() {
    var n = Qc(!1), r = n[0];
    return n = ws.bind(null, n[1]), Kr().memoizedState = n, [r, n];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(n, r, l) {
    var u = en, c = Kr();
    if (An) {
      if (l === void 0) throw Error(E(407));
      l = l();
    } else {
      if (l = r(), Cr === null) throw Error(E(349));
      (bn & 30) !== 0 || $c(u, r, l);
    }
    c.memoizedState = l;
    var d = { value: l, getSnapshot: r };
    return c.queue = d, qc(Ic.bind(
      null,
      u,
      d,
      n
    ), [n]), u.flags |= 2048, Fo(9, Bc.bind(null, u, d, l, r), void 0, null), l;
  }, useId: function() {
    var n = Kr(), r = Cr.identifierPrefix;
    if (An) {
      var l = Qi, u = Wi;
      l = (u & ~(1 << 32 - B(u) - 1)).toString(32) + l, r = ":" + r + "R" + l, l = Ao++, 0 < l && (r += "H" + l.toString(32)), r += ":";
    } else l = J++, r = ":" + r + "r" + l.toString(32) + ":";
    return n.memoizedState = r;
  }, unstable_isNewReconciler: !1 }, Ds = {
    readContext: si,
    useCallback: Jc,
    useContext: si,
    useEffect: _s,
    useImperativeHandle: Xc,
    useInsertionEffect: Kc,
    useLayoutEffect: Ts,
    useMemo: Zc,
    useReducer: Jl,
    useRef: Gc,
    useState: function() {
      return Jl(Cl);
    },
    useDebugValue: Rs,
    useDeferredValue: function(n) {
      var r = Xn();
      return Ld(r, sr.memoizedState, n);
    },
    useTransition: function() {
      var n = Jl(Cl)[0], r = Xn().memoizedState;
      return [n, r];
    },
    useMutableSource: Pc,
    useSyncExternalStore: Vc,
    useId: Md,
    unstable_isNewReconciler: !1
  }, tf = { readContext: si, useCallback: Jc, useContext: si, useEffect: _s, useImperativeHandle: Xc, useInsertionEffect: Kc, useLayoutEffect: Ts, useMemo: Zc, useReducer: Uo, useRef: Gc, useState: function() {
    return Uo(Cl);
  }, useDebugValue: Rs, useDeferredValue: function(n) {
    var r = Xn();
    return sr === null ? r.memoizedState = n : Ld(r, sr.memoizedState, n);
  }, useTransition: function() {
    var n = Uo(Cl)[0], r = Xn().memoizedState;
    return [n, r];
  }, useMutableSource: Pc, useSyncExternalStore: Vc, useId: Md, unstable_isNewReconciler: !1 };
  function Ni(n, r) {
    if (n && n.defaultProps) {
      r = pe({}, r), n = n.defaultProps;
      for (var l in n) r[l] === void 0 && (r[l] = n[l]);
      return r;
    }
    return r;
  }
  function zd(n, r, l, u) {
    r = n.memoizedState, l = l(u, r), l = l == null ? r : pe({}, r, l), n.memoizedState = l, n.lanes === 0 && (n.updateQueue.baseState = l);
  }
  var nf = { isMounted: function(n) {
    return (n = n._reactInternals) ? ct(n) === n : !1;
  }, enqueueSetState: function(n, r, l) {
    n = n._reactInternals;
    var u = pr(), c = Zi(n), d = xl(u, c);
    d.payload = r, l != null && (d.callback = l), r = Kl(n, d, c), r !== null && (ia(r, n, c, u), Ac(r, n, c));
  }, enqueueReplaceState: function(n, r, l) {
    n = n._reactInternals;
    var u = pr(), c = Zi(n), d = xl(u, c);
    d.tag = 1, d.payload = r, l != null && (d.callback = l), r = Kl(n, d, c), r !== null && (ia(r, n, c, u), Ac(r, n, c));
  }, enqueueForceUpdate: function(n, r) {
    n = n._reactInternals;
    var l = pr(), u = Zi(n), c = xl(l, u);
    c.tag = 2, r != null && (c.callback = r), r = Kl(n, c, u), r !== null && (ia(r, n, u, l), Ac(r, n, u));
  } };
  function Wv(n, r, l, u, c, d, m) {
    return n = n.stateNode, typeof n.shouldComponentUpdate == "function" ? n.shouldComponentUpdate(u, d, m) : r.prototype && r.prototype.isPureReactComponent ? !us(l, u) || !us(c, d) : !0;
  }
  function rf(n, r, l) {
    var u = !1, c = qr, d = r.contextType;
    return typeof d == "object" && d !== null ? d = si(d) : (c = or(r) ? xa : Wn.current, u = r.contextTypes, d = (u = u != null) ? Ca(n, c) : qr), r = new r(l, d), n.memoizedState = r.state !== null && r.state !== void 0 ? r.state : null, r.updater = nf, n.stateNode = r, r._reactInternals = n, u && (n = n.stateNode, n.__reactInternalMemoizedUnmaskedChildContext = c, n.__reactInternalMemoizedMaskedChildContext = d), r;
  }
  function Qv(n, r, l, u) {
    n = r.state, typeof r.componentWillReceiveProps == "function" && r.componentWillReceiveProps(l, u), typeof r.UNSAFE_componentWillReceiveProps == "function" && r.UNSAFE_componentWillReceiveProps(l, u), r.state !== n && nf.enqueueReplaceState(r, r.state, null);
  }
  function Ns(n, r, l, u) {
    var c = n.stateNode;
    c.props = l, c.state = n.memoizedState, c.refs = {}, Nd(n);
    var d = r.contextType;
    typeof d == "object" && d !== null ? c.context = si(d) : (d = or(r) ? xa : Wn.current, c.context = Ca(n, d)), c.state = n.memoizedState, d = r.getDerivedStateFromProps, typeof d == "function" && (zd(n, r, d, l), c.state = n.memoizedState), typeof r.getDerivedStateFromProps == "function" || typeof c.getSnapshotBeforeUpdate == "function" || typeof c.UNSAFE_componentWillMount != "function" && typeof c.componentWillMount != "function" || (r = c.state, typeof c.componentWillMount == "function" && c.componentWillMount(), typeof c.UNSAFE_componentWillMount == "function" && c.UNSAFE_componentWillMount(), r !== c.state && nf.enqueueReplaceState(c, c.state, null), gs(n, l, c, u), c.state = n.memoizedState), typeof c.componentDidMount == "function" && (n.flags |= 4194308);
  }
  function $o(n, r) {
    try {
      var l = "", u = r;
      do
        l += vt(u), u = u.return;
      while (u);
      var c = l;
    } catch (d) {
      c = `
Error generating stack: ` + d.message + `
` + d.stack;
    }
    return { value: n, source: r, stack: c, digest: null };
  }
  function Ad(n, r, l) {
    return { value: n, source: null, stack: l ?? null, digest: r ?? null };
  }
  function Ud(n, r) {
    try {
      console.error(r.value);
    } catch (l) {
      setTimeout(function() {
        throw l;
      });
    }
  }
  var af = typeof WeakMap == "function" ? WeakMap : Map;
  function Gv(n, r, l) {
    l = xl(-1, l), l.tag = 3, l.payload = { element: null };
    var u = r.value;
    return l.callback = function() {
      ju || (ju = !0, Yo = u), Ud(n, r);
    }, l;
  }
  function Fd(n, r, l) {
    l = xl(-1, l), l.tag = 3;
    var u = n.type.getDerivedStateFromError;
    if (typeof u == "function") {
      var c = r.value;
      l.payload = function() {
        return u(c);
      }, l.callback = function() {
        Ud(n, r);
      };
    }
    var d = n.stateNode;
    return d !== null && typeof d.componentDidCatch == "function" && (l.callback = function() {
      Ud(n, r), typeof u != "function" && (to === null ? to = /* @__PURE__ */ new Set([this]) : to.add(this));
      var m = r.stack;
      this.componentDidCatch(r.value, { componentStack: m !== null ? m : "" });
    }), l;
  }
  function Hd(n, r, l) {
    var u = n.pingCache;
    if (u === null) {
      u = n.pingCache = new af();
      var c = /* @__PURE__ */ new Set();
      u.set(r, c);
    } else c = u.get(r), c === void 0 && (c = /* @__PURE__ */ new Set(), u.set(r, c));
    c.has(l) || (c.add(l), n = Ey.bind(null, n, r, l), r.then(n, n));
  }
  function qv(n) {
    do {
      var r;
      if ((r = n.tag === 13) && (r = n.memoizedState, r = r !== null ? r.dehydrated !== null : !0), r) return n;
      n = n.return;
    } while (n !== null);
    return null;
  }
  function Zl(n, r, l, u, c) {
    return (n.mode & 1) === 0 ? (n === r ? n.flags |= 65536 : (n.flags |= 128, l.flags |= 131072, l.flags &= -52805, l.tag === 1 && (l.alternate === null ? l.tag = 17 : (r = xl(-1, 1), r.tag = 2, Kl(l, r, 1))), l.lanes |= 1), n) : (n.flags |= 65536, n.lanes = c, n);
  }
  var Os = Et.ReactCurrentOwner, cr = !1;
  function Ur(n, r, l, u) {
    r.child = n === null ? me(r, null, l, u) : Kn(r, n.child, l, u);
  }
  function Ra(n, r, l, u, c) {
    l = l.render;
    var d = r.ref;
    return Vn(r, c), u = Xl(n, r, l, u, d, c), l = Di(), n !== null && !cr ? (r.updateQueue = n.updateQueue, r.flags &= -2053, n.lanes &= ~c, fi(n, r, c)) : (An && l && jc(r), r.flags |= 1, Ur(n, r, u, c), r.child);
  }
  function Bo(n, r, l, u, c) {
    if (n === null) {
      var d = l.type;
      return typeof d == "function" && !Zd(d) && d.defaultProps === void 0 && l.compare === null && l.defaultProps === void 0 ? (r.tag = 15, r.type = d, bt(n, r, d, u, c)) : (n = Qs(l.type, null, u, r, r.mode, c), n.ref = r.ref, n.return = r, r.child = n);
    }
    if (d = n.child, (n.lanes & c) === 0) {
      var m = d.memoizedProps;
      if (l = l.compare, l = l !== null ? l : us, l(m, u) && n.ref === r.ref) return fi(n, r, c);
    }
    return r.flags |= 1, n = ro(d, u), n.ref = r.ref, n.return = r, r.child = n;
  }
  function bt(n, r, l, u, c) {
    if (n !== null) {
      var d = n.memoizedProps;
      if (us(d, u) && n.ref === r.ref) if (cr = !1, r.pendingProps = u = d, (n.lanes & c) !== 0) (n.flags & 131072) !== 0 && (cr = !0);
      else return r.lanes = n.lanes, fi(n, r, c);
    }
    return Kv(n, r, l, u, c);
  }
  function js(n, r, l) {
    var u = r.pendingProps, c = u.children, d = n !== null ? n.memoizedState : null;
    if (u.mode === "hidden") if ((r.mode & 1) === 0) r.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, Fe(Du, Ya), Ya |= l;
    else {
      if ((l & 1073741824) === 0) return n = d !== null ? d.baseLanes | l : l, r.lanes = r.childLanes = 1073741824, r.memoizedState = { baseLanes: n, cachePool: null, transitions: null }, r.updateQueue = null, Fe(Du, Ya), Ya |= n, null;
      r.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, u = d !== null ? d.baseLanes : l, Fe(Du, Ya), Ya |= u;
    }
    else d !== null ? (u = d.baseLanes | l, r.memoizedState = null) : u = l, Fe(Du, Ya), Ya |= u;
    return Ur(n, r, c, l), r.child;
  }
  function Pd(n, r) {
    var l = r.ref;
    (n === null && l !== null || n !== null && n.ref !== l) && (r.flags |= 512, r.flags |= 2097152);
  }
  function Kv(n, r, l, u, c) {
    var d = or(l) ? xa : Wn.current;
    return d = Ca(r, d), Vn(r, c), l = Xl(n, r, l, u, d, c), u = Di(), n !== null && !cr ? (r.updateQueue = n.updateQueue, r.flags &= -2053, n.lanes &= ~c, fi(n, r, c)) : (An && u && jc(r), r.flags |= 1, Ur(n, r, l, c), r.child);
  }
  function Xv(n, r, l, u, c) {
    if (or(l)) {
      var d = !0;
      wr(r);
    } else d = !1;
    if (Vn(r, c), r.stateNode === null) ci(n, r), rf(r, l, u), Ns(r, l, u, c), u = !0;
    else if (n === null) {
      var m = r.stateNode, _ = r.memoizedProps;
      m.props = _;
      var k = m.context, V = l.contextType;
      typeof V == "object" && V !== null ? V = si(V) : (V = or(l) ? xa : Wn.current, V = Ca(r, V));
      var ee = l.getDerivedStateFromProps, re = typeof ee == "function" || typeof m.getSnapshotBeforeUpdate == "function";
      re || typeof m.UNSAFE_componentWillReceiveProps != "function" && typeof m.componentWillReceiveProps != "function" || (_ !== u || k !== V) && Qv(r, m, u, V), Ia = !1;
      var Z = r.memoizedState;
      m.state = Z, gs(r, u, m, c), k = r.memoizedState, _ !== u || Z !== k || Sr.current || Ia ? (typeof ee == "function" && (zd(r, l, ee, u), k = r.memoizedState), (_ = Ia || Wv(r, l, _, u, Z, k, V)) ? (re || typeof m.UNSAFE_componentWillMount != "function" && typeof m.componentWillMount != "function" || (typeof m.componentWillMount == "function" && m.componentWillMount(), typeof m.UNSAFE_componentWillMount == "function" && m.UNSAFE_componentWillMount()), typeof m.componentDidMount == "function" && (r.flags |= 4194308)) : (typeof m.componentDidMount == "function" && (r.flags |= 4194308), r.memoizedProps = u, r.memoizedState = k), m.props = u, m.state = k, m.context = V, u = _) : (typeof m.componentDidMount == "function" && (r.flags |= 4194308), u = !1);
    } else {
      m = r.stateNode, $v(n, r), _ = r.memoizedProps, V = r.type === r.elementType ? _ : Ni(r.type, _), m.props = V, re = r.pendingProps, Z = m.context, k = l.contextType, typeof k == "object" && k !== null ? k = si(k) : (k = or(l) ? xa : Wn.current, k = Ca(r, k));
      var be = l.getDerivedStateFromProps;
      (ee = typeof be == "function" || typeof m.getSnapshotBeforeUpdate == "function") || typeof m.UNSAFE_componentWillReceiveProps != "function" && typeof m.componentWillReceiveProps != "function" || (_ !== re || Z !== k) && Qv(r, m, u, k), Ia = !1, Z = r.memoizedState, m.state = Z, gs(r, u, m, c);
      var ke = r.memoizedState;
      _ !== re || Z !== ke || Sr.current || Ia ? (typeof be == "function" && (zd(r, l, be, u), ke = r.memoizedState), (V = Ia || Wv(r, l, V, u, Z, ke, k) || !1) ? (ee || typeof m.UNSAFE_componentWillUpdate != "function" && typeof m.componentWillUpdate != "function" || (typeof m.componentWillUpdate == "function" && m.componentWillUpdate(u, ke, k), typeof m.UNSAFE_componentWillUpdate == "function" && m.UNSAFE_componentWillUpdate(u, ke, k)), typeof m.componentDidUpdate == "function" && (r.flags |= 4), typeof m.getSnapshotBeforeUpdate == "function" && (r.flags |= 1024)) : (typeof m.componentDidUpdate != "function" || _ === n.memoizedProps && Z === n.memoizedState || (r.flags |= 4), typeof m.getSnapshotBeforeUpdate != "function" || _ === n.memoizedProps && Z === n.memoizedState || (r.flags |= 1024), r.memoizedProps = u, r.memoizedState = ke), m.props = u, m.state = ke, m.context = k, u = V) : (typeof m.componentDidUpdate != "function" || _ === n.memoizedProps && Z === n.memoizedState || (r.flags |= 4), typeof m.getSnapshotBeforeUpdate != "function" || _ === n.memoizedProps && Z === n.memoizedState || (r.flags |= 1024), u = !1);
    }
    return Ls(n, r, l, u, d, c);
  }
  function Ls(n, r, l, u, c, d) {
    Pd(n, r);
    var m = (r.flags & 128) !== 0;
    if (!u && !m) return c && Nc(r, l, !1), fi(n, r, d);
    u = r.stateNode, Os.current = r;
    var _ = m && typeof l.getDerivedStateFromError != "function" ? null : u.render();
    return r.flags |= 1, n !== null && m ? (r.child = Kn(r, n.child, null, d), r.child = Kn(r, null, _, d)) : Ur(n, r, _, d), r.memoizedState = u.state, c && Nc(r, l, !0), r.child;
  }
  function wu(n) {
    var r = n.stateNode;
    r.pendingContext ? Fv(n, r.pendingContext, r.pendingContext !== r.context) : r.context && Fv(n, r.context, !1), jd(n, r.containerInfo);
  }
  function Jv(n, r, l, u, c) {
    return ql(), Sl(c), r.flags |= 256, Ur(n, r, l, u), r.child;
  }
  var lf = { dehydrated: null, treeContext: null, retryLane: 0 };
  function Vd(n) {
    return { baseLanes: n, cachePool: null, transitions: null };
  }
  function of(n, r, l) {
    var u = r.pendingProps, c = $n.current, d = !1, m = (r.flags & 128) !== 0, _;
    if ((_ = m) || (_ = n !== null && n.memoizedState === null ? !1 : (c & 2) !== 0), _ ? (d = !0, r.flags &= -129) : (n === null || n.memoizedState !== null) && (c |= 1), Fe($n, c & 1), n === null)
      return Ed(r), n = r.memoizedState, n !== null && (n = n.dehydrated, n !== null) ? ((r.mode & 1) === 0 ? r.lanes = 1 : n.data === "$!" ? r.lanes = 8 : r.lanes = 1073741824, null) : (m = u.children, n = u.fallback, d ? (u = r.mode, d = r.child, m = { mode: "hidden", children: m }, (u & 1) === 0 && d !== null ? (d.childLanes = 0, d.pendingProps = m) : d = ao(m, u, 0, null), n = Tl(n, u, l, null), d.return = r, n.return = r, d.sibling = n, r.child = d, r.child.memoizedState = Vd(l), r.memoizedState = lf, n) : $d(r, m));
    if (c = n.memoizedState, c !== null && (_ = c.dehydrated, _ !== null)) return Zv(n, r, m, u, _, c, l);
    if (d) {
      d = u.fallback, m = r.mode, c = n.child, _ = c.sibling;
      var k = { mode: "hidden", children: u.children };
      return (m & 1) === 0 && r.child !== c ? (u = r.child, u.childLanes = 0, u.pendingProps = k, r.deletions = null) : (u = ro(c, k), u.subtreeFlags = c.subtreeFlags & 14680064), _ !== null ? d = ro(_, d) : (d = Tl(d, m, l, null), d.flags |= 2), d.return = r, u.return = r, u.sibling = d, r.child = u, u = d, d = r.child, m = n.child.memoizedState, m = m === null ? Vd(l) : { baseLanes: m.baseLanes | l, cachePool: null, transitions: m.transitions }, d.memoizedState = m, d.childLanes = n.childLanes & ~l, r.memoizedState = lf, u;
    }
    return d = n.child, n = d.sibling, u = ro(d, { mode: "visible", children: u.children }), (r.mode & 1) === 0 && (u.lanes = l), u.return = r, u.sibling = null, n !== null && (l = r.deletions, l === null ? (r.deletions = [n], r.flags |= 16) : l.push(n)), r.child = u, r.memoizedState = null, u;
  }
  function $d(n, r) {
    return r = ao({ mode: "visible", children: r }, n.mode, 0, null), r.return = n, n.child = r;
  }
  function Ms(n, r, l, u) {
    return u !== null && Sl(u), Kn(r, n.child, null, l), n = $d(r, r.pendingProps.children), n.flags |= 2, r.memoizedState = null, n;
  }
  function Zv(n, r, l, u, c, d, m) {
    if (l)
      return r.flags & 256 ? (r.flags &= -257, u = Ad(Error(E(422))), Ms(n, r, m, u)) : r.memoizedState !== null ? (r.child = n.child, r.flags |= 128, null) : (d = u.fallback, c = r.mode, u = ao({ mode: "visible", children: u.children }, c, 0, null), d = Tl(d, c, m, null), d.flags |= 2, u.return = r, d.return = r, u.sibling = d, r.child = u, (r.mode & 1) !== 0 && Kn(r, n.child, null, m), r.child.memoizedState = Vd(m), r.memoizedState = lf, d);
    if ((r.mode & 1) === 0) return Ms(n, r, m, null);
    if (c.data === "$!") {
      if (u = c.nextSibling && c.nextSibling.dataset, u) var _ = u.dgst;
      return u = _, d = Error(E(419)), u = Ad(d, u, void 0), Ms(n, r, m, u);
    }
    if (_ = (m & n.childLanes) !== 0, cr || _) {
      if (u = Cr, u !== null) {
        switch (m & -m) {
          case 4:
            c = 2;
            break;
          case 16:
            c = 8;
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
            c = 32;
            break;
          case 536870912:
            c = 268435456;
            break;
          default:
            c = 0;
        }
        c = (c & (u.suspendedLanes | m)) !== 0 ? 0 : c, c !== 0 && c !== d.retryLane && (d.retryLane = c, Ba(n, c), ia(u, n, c, -1));
      }
      return Jd(), u = Ad(Error(E(421))), Ms(n, r, m, u);
    }
    return c.data === "$?" ? (r.flags |= 128, r.child = n.child, r = _y.bind(null, n), c._reactRetry = r, null) : (n = d.treeContext, Ea = $i(c.nextSibling), ba = r, An = !0, ui = null, n !== null && (ur[oi++] = Wi, ur[oi++] = Qi, ur[oi++] = Va, Wi = n.id, Qi = n.overflow, Va = r), r = $d(r, u.children), r.flags |= 4096, r);
  }
  function Bd(n, r, l) {
    n.lanes |= r;
    var u = n.alternate;
    u !== null && (u.lanes |= r), wd(n.return, r, l);
  }
  function na(n, r, l, u, c) {
    var d = n.memoizedState;
    d === null ? n.memoizedState = { isBackwards: r, rendering: null, renderingStartTime: 0, last: u, tail: l, tailMode: c } : (d.isBackwards = r, d.rendering = null, d.renderingStartTime = 0, d.last = u, d.tail = l, d.tailMode = c);
  }
  function qi(n, r, l) {
    var u = r.pendingProps, c = u.revealOrder, d = u.tail;
    if (Ur(n, r, u.children, l), u = $n.current, (u & 2) !== 0) u = u & 1 | 2, r.flags |= 128;
    else {
      if (n !== null && (n.flags & 128) !== 0) e: for (n = r.child; n !== null; ) {
        if (n.tag === 13) n.memoizedState !== null && Bd(n, l, r);
        else if (n.tag === 19) Bd(n, l, r);
        else if (n.child !== null) {
          n.child.return = n, n = n.child;
          continue;
        }
        if (n === r) break e;
        for (; n.sibling === null; ) {
          if (n.return === null || n.return === r) break e;
          n = n.return;
        }
        n.sibling.return = n.return, n = n.sibling;
      }
      u &= 1;
    }
    if (Fe($n, u), (r.mode & 1) === 0) r.memoizedState = null;
    else switch (c) {
      case "forwards":
        for (l = r.child, c = null; l !== null; ) n = l.alternate, n !== null && Fc(n) === null && (c = l), l = l.sibling;
        l = c, l === null ? (c = r.child, r.child = null) : (c = l.sibling, l.sibling = null), na(r, !1, c, l, d);
        break;
      case "backwards":
        for (l = null, c = r.child, r.child = null; c !== null; ) {
          if (n = c.alternate, n !== null && Fc(n) === null) {
            r.child = c;
            break;
          }
          n = c.sibling, c.sibling = l, l = c, c = n;
        }
        na(r, !0, l, null, d);
        break;
      case "together":
        na(r, !1, null, null, void 0);
        break;
      default:
        r.memoizedState = null;
    }
    return r.child;
  }
  function ci(n, r) {
    (r.mode & 1) === 0 && n !== null && (n.alternate = null, r.alternate = null, r.flags |= 2);
  }
  function fi(n, r, l) {
    if (n !== null && (r.dependencies = n.dependencies), Ji |= r.lanes, (l & r.childLanes) === 0) return null;
    if (n !== null && r.child !== n.child) throw Error(E(153));
    if (r.child !== null) {
      for (n = r.child, l = ro(n, n.pendingProps), r.child = l, l.return = r; n.sibling !== null; ) n = n.sibling, l = l.sibling = ro(n, n.pendingProps), l.return = r;
      l.sibling = null;
    }
    return r.child;
  }
  function zs(n, r, l) {
    switch (r.tag) {
      case 3:
        wu(r), ql();
        break;
      case 5:
        Iv(r);
        break;
      case 1:
        or(r.type) && wr(r);
        break;
      case 4:
        jd(r, r.stateNode.containerInfo);
        break;
      case 10:
        var u = r.type._context, c = r.memoizedProps.value;
        Fe($a, u._currentValue), u._currentValue = c;
        break;
      case 13:
        if (u = r.memoizedState, u !== null)
          return u.dehydrated !== null ? (Fe($n, $n.current & 1), r.flags |= 128, null) : (l & r.child.childLanes) !== 0 ? of(n, r, l) : (Fe($n, $n.current & 1), n = fi(n, r, l), n !== null ? n.sibling : null);
        Fe($n, $n.current & 1);
        break;
      case 19:
        if (u = (l & r.childLanes) !== 0, (n.flags & 128) !== 0) {
          if (u) return qi(n, r, l);
          r.flags |= 128;
        }
        if (c = r.memoizedState, c !== null && (c.rendering = null, c.tail = null, c.lastEffect = null), Fe($n, $n.current), u) break;
        return null;
      case 22:
      case 23:
        return r.lanes = 0, js(n, r, l);
    }
    return fi(n, r, l);
  }
  var di, fr, eh, th;
  di = function(n, r) {
    for (var l = r.child; l !== null; ) {
      if (l.tag === 5 || l.tag === 6) n.appendChild(l.stateNode);
      else if (l.tag !== 4 && l.child !== null) {
        l.child.return = l, l = l.child;
        continue;
      }
      if (l === r) break;
      for (; l.sibling === null; ) {
        if (l.return === null || l.return === r) return;
        l = l.return;
      }
      l.sibling.return = l.return, l = l.sibling;
    }
  }, fr = function() {
  }, eh = function(n, r, l, u) {
    var c = n.memoizedProps;
    if (c !== u) {
      n = r.stateNode, Mo(Gi.current);
      var d = null;
      switch (l) {
        case "input":
          c = nr(n, c), u = nr(n, u), d = [];
          break;
        case "select":
          c = pe({}, c, { value: void 0 }), u = pe({}, u, { value: void 0 }), d = [];
          break;
        case "textarea":
          c = Gn(n, c), u = Gn(n, u), d = [];
          break;
        default:
          typeof c.onClick != "function" && typeof u.onClick == "function" && (n.onclick = Bl);
      }
      mn(l, u);
      var m;
      l = null;
      for (V in c) if (!u.hasOwnProperty(V) && c.hasOwnProperty(V) && c[V] != null) if (V === "style") {
        var _ = c[V];
        for (m in _) _.hasOwnProperty(m) && (l || (l = {}), l[m] = "");
      } else V !== "dangerouslySetInnerHTML" && V !== "children" && V !== "suppressContentEditableWarning" && V !== "suppressHydrationWarning" && V !== "autoFocus" && (L.hasOwnProperty(V) ? d || (d = []) : (d = d || []).push(V, null));
      for (V in u) {
        var k = u[V];
        if (_ = c != null ? c[V] : void 0, u.hasOwnProperty(V) && k !== _ && (k != null || _ != null)) if (V === "style") if (_) {
          for (m in _) !_.hasOwnProperty(m) || k && k.hasOwnProperty(m) || (l || (l = {}), l[m] = "");
          for (m in k) k.hasOwnProperty(m) && _[m] !== k[m] && (l || (l = {}), l[m] = k[m]);
        } else l || (d || (d = []), d.push(
          V,
          l
        )), l = k;
        else V === "dangerouslySetInnerHTML" ? (k = k ? k.__html : void 0, _ = _ ? _.__html : void 0, k != null && _ !== k && (d = d || []).push(V, k)) : V === "children" ? typeof k != "string" && typeof k != "number" || (d = d || []).push(V, "" + k) : V !== "suppressContentEditableWarning" && V !== "suppressHydrationWarning" && (L.hasOwnProperty(V) ? (k != null && V === "onScroll" && dn("scroll", n), d || _ === k || (d = [])) : (d = d || []).push(V, k));
      }
      l && (d = d || []).push("style", l);
      var V = d;
      (r.updateQueue = V) && (r.flags |= 4);
    }
  }, th = function(n, r, l, u) {
    l !== u && (r.flags |= 4);
  };
  function As(n, r) {
    if (!An) switch (n.tailMode) {
      case "hidden":
        r = n.tail;
        for (var l = null; r !== null; ) r.alternate !== null && (l = r), r = r.sibling;
        l === null ? n.tail = null : l.sibling = null;
        break;
      case "collapsed":
        l = n.tail;
        for (var u = null; l !== null; ) l.alternate !== null && (u = l), l = l.sibling;
        u === null ? r || n.tail === null ? n.tail = null : n.tail.sibling = null : u.sibling = null;
    }
  }
  function Dr(n) {
    var r = n.alternate !== null && n.alternate.child === n.child, l = 0, u = 0;
    if (r) for (var c = n.child; c !== null; ) l |= c.lanes | c.childLanes, u |= c.subtreeFlags & 14680064, u |= c.flags & 14680064, c.return = n, c = c.sibling;
    else for (c = n.child; c !== null; ) l |= c.lanes | c.childLanes, u |= c.subtreeFlags, u |= c.flags, c.return = n, c = c.sibling;
    return n.subtreeFlags |= u, n.childLanes = l, r;
  }
  function nh(n, r, l) {
    var u = r.pendingProps;
    switch (Lc(r), r.tag) {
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
        return Dr(r), null;
      case 1:
        return or(r.type) && bu(), Dr(r), null;
      case 3:
        return u = r.stateNode, zo(), kn(Sr), kn(Wn), Ve(), u.pendingContext && (u.context = u.pendingContext, u.pendingContext = null), (n === null || n.child === null) && (Mc(r) ? r.flags |= 4 : n === null || n.memoizedState.isDehydrated && (r.flags & 256) === 0 || (r.flags |= 1024, ui !== null && (Wo(ui), ui = null))), fr(n, r), Dr(r), null;
      case 5:
        Uc(r);
        var c = Mo(Cs.current);
        if (l = r.type, n !== null && r.stateNode != null) eh(n, r, l, u, c), n.ref !== r.ref && (r.flags |= 512, r.flags |= 2097152);
        else {
          if (!u) {
            if (r.stateNode === null) throw Error(E(166));
            return Dr(r), null;
          }
          if (n = Mo(Gi.current), Mc(r)) {
            u = r.stateNode, l = r.type;
            var d = r.memoizedProps;
            switch (u[Bi] = r, u[vs] = d, n = (r.mode & 1) !== 0, l) {
              case "dialog":
                dn("cancel", u), dn("close", u);
                break;
              case "iframe":
              case "object":
              case "embed":
                dn("load", u);
                break;
              case "video":
              case "audio":
                for (c = 0; c < fs.length; c++) dn(fs[c], u);
                break;
              case "source":
                dn("error", u);
                break;
              case "img":
              case "image":
              case "link":
                dn(
                  "error",
                  u
                ), dn("load", u);
                break;
              case "details":
                dn("toggle", u);
                break;
              case "input":
                Yn(u, d), dn("invalid", u);
                break;
              case "select":
                u._wrapperState = { wasMultiple: !!d.multiple }, dn("invalid", u);
                break;
              case "textarea":
                mt(u, d), dn("invalid", u);
            }
            mn(l, d), c = null;
            for (var m in d) if (d.hasOwnProperty(m)) {
              var _ = d[m];
              m === "children" ? typeof _ == "string" ? u.textContent !== _ && (d.suppressHydrationWarning !== !0 && Rc(u.textContent, _, n), c = ["children", _]) : typeof _ == "number" && u.textContent !== "" + _ && (d.suppressHydrationWarning !== !0 && Rc(
                u.textContent,
                _,
                n
              ), c = ["children", "" + _]) : L.hasOwnProperty(m) && _ != null && m === "onScroll" && dn("scroll", u);
            }
            switch (l) {
              case "input":
                In(u), za(u, d, !0);
                break;
              case "textarea":
                In(u), vn(u);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof d.onClick == "function" && (u.onclick = Bl);
            }
            u = c, r.updateQueue = u, u !== null && (r.flags |= 4);
          } else {
            m = c.nodeType === 9 ? c : c.ownerDocument, n === "http://www.w3.org/1999/xhtml" && (n = _r(l)), n === "http://www.w3.org/1999/xhtml" ? l === "script" ? (n = m.createElement("div"), n.innerHTML = "<script><\/script>", n = n.removeChild(n.firstChild)) : typeof u.is == "string" ? n = m.createElement(l, { is: u.is }) : (n = m.createElement(l), l === "select" && (m = n, u.multiple ? m.multiple = !0 : u.size && (m.size = u.size))) : n = m.createElementNS(n, l), n[Bi] = r, n[vs] = u, di(n, r, !1, !1), r.stateNode = n;
            e: {
              switch (m = rr(l, u), l) {
                case "dialog":
                  dn("cancel", n), dn("close", n), c = u;
                  break;
                case "iframe":
                case "object":
                case "embed":
                  dn("load", n), c = u;
                  break;
                case "video":
                case "audio":
                  for (c = 0; c < fs.length; c++) dn(fs[c], n);
                  c = u;
                  break;
                case "source":
                  dn("error", n), c = u;
                  break;
                case "img":
                case "image":
                case "link":
                  dn(
                    "error",
                    n
                  ), dn("load", n), c = u;
                  break;
                case "details":
                  dn("toggle", n), c = u;
                  break;
                case "input":
                  Yn(n, u), c = nr(n, u), dn("invalid", n);
                  break;
                case "option":
                  c = u;
                  break;
                case "select":
                  n._wrapperState = { wasMultiple: !!u.multiple }, c = pe({}, u, { value: void 0 }), dn("invalid", n);
                  break;
                case "textarea":
                  mt(n, u), c = Gn(n, u), dn("invalid", n);
                  break;
                default:
                  c = u;
              }
              mn(l, c), _ = c;
              for (d in _) if (_.hasOwnProperty(d)) {
                var k = _[d];
                d === "style" ? hn(n, k) : d === "dangerouslySetInnerHTML" ? (k = k ? k.__html : void 0, k != null && Zr(n, k)) : d === "children" ? typeof k == "string" ? (l !== "textarea" || k !== "") && ce(n, k) : typeof k == "number" && ce(n, "" + k) : d !== "suppressContentEditableWarning" && d !== "suppressHydrationWarning" && d !== "autoFocus" && (L.hasOwnProperty(d) ? k != null && d === "onScroll" && dn("scroll", n) : k != null && et(n, d, k, m));
              }
              switch (l) {
                case "input":
                  In(n), za(n, u, !1);
                  break;
                case "textarea":
                  In(n), vn(n);
                  break;
                case "option":
                  u.value != null && n.setAttribute("value", "" + xt(u.value));
                  break;
                case "select":
                  n.multiple = !!u.multiple, d = u.value, d != null ? Ye(n, !!u.multiple, d, !1) : u.defaultValue != null && Ye(
                    n,
                    !!u.multiple,
                    u.defaultValue,
                    !0
                  );
                  break;
                default:
                  typeof c.onClick == "function" && (n.onclick = Bl);
              }
              switch (l) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  u = !!u.autoFocus;
                  break e;
                case "img":
                  u = !0;
                  break e;
                default:
                  u = !1;
              }
            }
            u && (r.flags |= 4);
          }
          r.ref !== null && (r.flags |= 512, r.flags |= 2097152);
        }
        return Dr(r), null;
      case 6:
        if (n && r.stateNode != null) th(n, r, n.memoizedProps, u);
        else {
          if (typeof u != "string" && r.stateNode === null) throw Error(E(166));
          if (l = Mo(Cs.current), Mo(Gi.current), Mc(r)) {
            if (u = r.stateNode, l = r.memoizedProps, u[Bi] = r, (d = u.nodeValue !== l) && (n = ba, n !== null)) switch (n.tag) {
              case 3:
                Rc(u.nodeValue, l, (n.mode & 1) !== 0);
                break;
              case 5:
                n.memoizedProps.suppressHydrationWarning !== !0 && Rc(u.nodeValue, l, (n.mode & 1) !== 0);
            }
            d && (r.flags |= 4);
          } else u = (l.nodeType === 9 ? l : l.ownerDocument).createTextNode(u), u[Bi] = r, r.stateNode = u;
        }
        return Dr(r), null;
      case 13:
        if (kn($n), u = r.memoizedState, n === null || n.memoizedState !== null && n.memoizedState.dehydrated !== null) {
          if (An && Ea !== null && (r.mode & 1) !== 0 && (r.flags & 128) === 0) ys(), ql(), r.flags |= 98560, d = !1;
          else if (d = Mc(r), u !== null && u.dehydrated !== null) {
            if (n === null) {
              if (!d) throw Error(E(318));
              if (d = r.memoizedState, d = d !== null ? d.dehydrated : null, !d) throw Error(E(317));
              d[Bi] = r;
            } else ql(), (r.flags & 128) === 0 && (r.memoizedState = null), r.flags |= 4;
            Dr(r), d = !1;
          } else ui !== null && (Wo(ui), ui = null), d = !0;
          if (!d) return r.flags & 65536 ? r : null;
        }
        return (r.flags & 128) !== 0 ? (r.lanes = l, r) : (u = u !== null, u !== (n !== null && n.memoizedState !== null) && u && (r.child.flags |= 8192, (r.mode & 1) !== 0 && (n === null || ($n.current & 1) !== 0 ? Zn === 0 && (Zn = 3) : Jd())), r.updateQueue !== null && (r.flags |= 4), Dr(r), null);
      case 4:
        return zo(), fr(n, r), n === null && yu(r.stateNode.containerInfo), Dr(r), null;
      case 10:
        return Rd(r.type._context), Dr(r), null;
      case 17:
        return or(r.type) && bu(), Dr(r), null;
      case 19:
        if (kn($n), d = r.memoizedState, d === null) return Dr(r), null;
        if (u = (r.flags & 128) !== 0, m = d.rendering, m === null) if (u) As(d, !1);
        else {
          if (Zn !== 0 || n !== null && (n.flags & 128) !== 0) for (n = r.child; n !== null; ) {
            if (m = Fc(n), m !== null) {
              for (r.flags |= 128, As(d, !1), u = m.updateQueue, u !== null && (r.updateQueue = u, r.flags |= 4), r.subtreeFlags = 0, u = l, l = r.child; l !== null; ) d = l, n = u, d.flags &= 14680066, m = d.alternate, m === null ? (d.childLanes = 0, d.lanes = n, d.child = null, d.subtreeFlags = 0, d.memoizedProps = null, d.memoizedState = null, d.updateQueue = null, d.dependencies = null, d.stateNode = null) : (d.childLanes = m.childLanes, d.lanes = m.lanes, d.child = m.child, d.subtreeFlags = 0, d.deletions = null, d.memoizedProps = m.memoizedProps, d.memoizedState = m.memoizedState, d.updateQueue = m.updateQueue, d.type = m.type, n = m.dependencies, d.dependencies = n === null ? null : { lanes: n.lanes, firstContext: n.firstContext }), l = l.sibling;
              return Fe($n, $n.current & 1 | 2), r.child;
            }
            n = n.sibling;
          }
          d.tail !== null && ft() > Ou && (r.flags |= 128, u = !0, As(d, !1), r.lanes = 4194304);
        }
        else {
          if (!u) if (n = Fc(m), n !== null) {
            if (r.flags |= 128, u = !0, l = n.updateQueue, l !== null && (r.updateQueue = l, r.flags |= 4), As(d, !0), d.tail === null && d.tailMode === "hidden" && !m.alternate && !An) return Dr(r), null;
          } else 2 * ft() - d.renderingStartTime > Ou && l !== 1073741824 && (r.flags |= 128, u = !0, As(d, !1), r.lanes = 4194304);
          d.isBackwards ? (m.sibling = r.child, r.child = m) : (l = d.last, l !== null ? l.sibling = m : r.child = m, d.last = m);
        }
        return d.tail !== null ? (r = d.tail, d.rendering = r, d.tail = r.sibling, d.renderingStartTime = ft(), r.sibling = null, l = $n.current, Fe($n, u ? l & 1 | 2 : l & 1), r) : (Dr(r), null);
      case 22:
      case 23:
        return Xd(), u = r.memoizedState !== null, n !== null && n.memoizedState !== null !== u && (r.flags |= 8192), u && (r.mode & 1) !== 0 ? (Ya & 1073741824) !== 0 && (Dr(r), r.subtreeFlags & 6 && (r.flags |= 8192)) : Dr(r), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(E(156, r.tag));
  }
  function uf(n, r) {
    switch (Lc(r), r.tag) {
      case 1:
        return or(r.type) && bu(), n = r.flags, n & 65536 ? (r.flags = n & -65537 | 128, r) : null;
      case 3:
        return zo(), kn(Sr), kn(Wn), Ve(), n = r.flags, (n & 65536) !== 0 && (n & 128) === 0 ? (r.flags = n & -65537 | 128, r) : null;
      case 5:
        return Uc(r), null;
      case 13:
        if (kn($n), n = r.memoizedState, n !== null && n.dehydrated !== null) {
          if (r.alternate === null) throw Error(E(340));
          ql();
        }
        return n = r.flags, n & 65536 ? (r.flags = n & -65537 | 128, r) : null;
      case 19:
        return kn($n), null;
      case 4:
        return zo(), null;
      case 10:
        return Rd(r.type._context), null;
      case 22:
      case 23:
        return Xd(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var Us = !1, Xr = !1, yy = typeof WeakSet == "function" ? WeakSet : Set, Re = null;
  function ku(n, r) {
    var l = n.ref;
    if (l !== null) if (typeof l == "function") try {
      l(null);
    } catch (u) {
      Un(n, r, u);
    }
    else l.current = null;
  }
  function sf(n, r, l) {
    try {
      l();
    } catch (u) {
      Un(n, r, u);
    }
  }
  var rh = !1;
  function ah(n, r) {
    if (ps = ri, n = ss(), gc(n)) {
      if ("selectionStart" in n) var l = { start: n.selectionStart, end: n.selectionEnd };
      else e: {
        l = (l = n.ownerDocument) && l.defaultView || window;
        var u = l.getSelection && l.getSelection();
        if (u && u.rangeCount !== 0) {
          l = u.anchorNode;
          var c = u.anchorOffset, d = u.focusNode;
          u = u.focusOffset;
          try {
            l.nodeType, d.nodeType;
          } catch {
            l = null;
            break e;
          }
          var m = 0, _ = -1, k = -1, V = 0, ee = 0, re = n, Z = null;
          t: for (; ; ) {
            for (var be; re !== l || c !== 0 && re.nodeType !== 3 || (_ = m + c), re !== d || u !== 0 && re.nodeType !== 3 || (k = m + u), re.nodeType === 3 && (m += re.nodeValue.length), (be = re.firstChild) !== null; )
              Z = re, re = be;
            for (; ; ) {
              if (re === n) break t;
              if (Z === l && ++V === c && (_ = m), Z === d && ++ee === u && (k = m), (be = re.nextSibling) !== null) break;
              re = Z, Z = re.parentNode;
            }
            re = be;
          }
          l = _ === -1 || k === -1 ? null : { start: _, end: k };
        } else l = null;
      }
      l = l || { start: 0, end: 0 };
    } else l = null;
    for (ko = { focusedElem: n, selectionRange: l }, ri = !1, Re = r; Re !== null; ) if (r = Re, n = r.child, (r.subtreeFlags & 1028) !== 0 && n !== null) n.return = r, Re = n;
    else for (; Re !== null; ) {
      r = Re;
      try {
        var ke = r.alternate;
        if ((r.flags & 1024) !== 0) switch (r.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if (ke !== null) {
              var Le = ke.memoizedProps, er = ke.memoizedState, M = r.stateNode, N = M.getSnapshotBeforeUpdate(r.elementType === r.type ? Le : Ni(r.type, Le), er);
              M.__reactInternalSnapshotBeforeUpdate = N;
            }
            break;
          case 3:
            var U = r.stateNode.containerInfo;
            U.nodeType === 1 ? U.textContent = "" : U.nodeType === 9 && U.documentElement && U.removeChild(U.documentElement);
            break;
          case 5:
          case 6:
          case 4:
          case 17:
            break;
          default:
            throw Error(E(163));
        }
      } catch (te) {
        Un(r, r.return, te);
      }
      if (n = r.sibling, n !== null) {
        n.return = r.return, Re = n;
        break;
      }
      Re = r.return;
    }
    return ke = rh, rh = !1, ke;
  }
  function Fs(n, r, l) {
    var u = r.updateQueue;
    if (u = u !== null ? u.lastEffect : null, u !== null) {
      var c = u = u.next;
      do {
        if ((c.tag & n) === n) {
          var d = c.destroy;
          c.destroy = void 0, d !== void 0 && sf(r, l, d);
        }
        c = c.next;
      } while (c !== u);
    }
  }
  function Hs(n, r) {
    if (r = r.updateQueue, r = r !== null ? r.lastEffect : null, r !== null) {
      var l = r = r.next;
      do {
        if ((l.tag & n) === n) {
          var u = l.create;
          l.destroy = u();
        }
        l = l.next;
      } while (l !== r);
    }
  }
  function Id(n) {
    var r = n.ref;
    if (r !== null) {
      var l = n.stateNode;
      switch (n.tag) {
        case 5:
          n = l;
          break;
        default:
          n = l;
      }
      typeof r == "function" ? r(n) : r.current = n;
    }
  }
  function cf(n) {
    var r = n.alternate;
    r !== null && (n.alternate = null, cf(r)), n.child = null, n.deletions = null, n.sibling = null, n.tag === 5 && (r = n.stateNode, r !== null && (delete r[Bi], delete r[vs], delete r[hs], delete r[Cu], delete r[hy])), n.stateNode = null, n.return = null, n.dependencies = null, n.memoizedProps = null, n.memoizedState = null, n.pendingProps = null, n.stateNode = null, n.updateQueue = null;
  }
  function Ps(n) {
    return n.tag === 5 || n.tag === 3 || n.tag === 4;
  }
  function bl(n) {
    e: for (; ; ) {
      for (; n.sibling === null; ) {
        if (n.return === null || Ps(n.return)) return null;
        n = n.return;
      }
      for (n.sibling.return = n.return, n = n.sibling; n.tag !== 5 && n.tag !== 6 && n.tag !== 18; ) {
        if (n.flags & 2 || n.child === null || n.tag === 4) continue e;
        n.child.return = n, n = n.child;
      }
      if (!(n.flags & 2)) return n.stateNode;
    }
  }
  function Ki(n, r, l) {
    var u = n.tag;
    if (u === 5 || u === 6) n = n.stateNode, r ? l.nodeType === 8 ? l.parentNode.insertBefore(n, r) : l.insertBefore(n, r) : (l.nodeType === 8 ? (r = l.parentNode, r.insertBefore(n, l)) : (r = l, r.appendChild(n)), l = l._reactRootContainer, l != null || r.onclick !== null || (r.onclick = Bl));
    else if (u !== 4 && (n = n.child, n !== null)) for (Ki(n, r, l), n = n.sibling; n !== null; ) Ki(n, r, l), n = n.sibling;
  }
  function Xi(n, r, l) {
    var u = n.tag;
    if (u === 5 || u === 6) n = n.stateNode, r ? l.insertBefore(n, r) : l.appendChild(n);
    else if (u !== 4 && (n = n.child, n !== null)) for (Xi(n, r, l), n = n.sibling; n !== null; ) Xi(n, r, l), n = n.sibling;
  }
  var Jn = null, ra = !1;
  function aa(n, r, l) {
    for (l = l.child; l !== null; ) ih(n, r, l), l = l.sibling;
  }
  function ih(n, r, l) {
    if (zr && typeof zr.onCommitFiberUnmount == "function") try {
      zr.onCommitFiberUnmount(Ei, l);
    } catch {
    }
    switch (l.tag) {
      case 5:
        Xr || ku(l, r);
      case 6:
        var u = Jn, c = ra;
        Jn = null, aa(n, r, l), Jn = u, ra = c, Jn !== null && (ra ? (n = Jn, l = l.stateNode, n.nodeType === 8 ? n.parentNode.removeChild(l) : n.removeChild(l)) : Jn.removeChild(l.stateNode));
        break;
      case 18:
        Jn !== null && (ra ? (n = Jn, l = l.stateNode, n.nodeType === 8 ? xu(n.parentNode, l) : n.nodeType === 1 && xu(n, l), Ti(n)) : xu(Jn, l.stateNode));
        break;
      case 4:
        u = Jn, c = ra, Jn = l.stateNode.containerInfo, ra = !0, aa(n, r, l), Jn = u, ra = c;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!Xr && (u = l.updateQueue, u !== null && (u = u.lastEffect, u !== null))) {
          c = u = u.next;
          do {
            var d = c, m = d.destroy;
            d = d.tag, m !== void 0 && ((d & 2) !== 0 || (d & 4) !== 0) && sf(l, r, m), c = c.next;
          } while (c !== u);
        }
        aa(n, r, l);
        break;
      case 1:
        if (!Xr && (ku(l, r), u = l.stateNode, typeof u.componentWillUnmount == "function")) try {
          u.props = l.memoizedProps, u.state = l.memoizedState, u.componentWillUnmount();
        } catch (_) {
          Un(l, r, _);
        }
        aa(n, r, l);
        break;
      case 21:
        aa(n, r, l);
        break;
      case 22:
        l.mode & 1 ? (Xr = (u = Xr) || l.memoizedState !== null, aa(n, r, l), Xr = u) : aa(n, r, l);
        break;
      default:
        aa(n, r, l);
    }
  }
  function lh(n) {
    var r = n.updateQueue;
    if (r !== null) {
      n.updateQueue = null;
      var l = n.stateNode;
      l === null && (l = n.stateNode = new yy()), r.forEach(function(u) {
        var c = hh.bind(null, n, u);
        l.has(u) || (l.add(u), u.then(c, c));
      });
    }
  }
  function Oi(n, r) {
    var l = r.deletions;
    if (l !== null) for (var u = 0; u < l.length; u++) {
      var c = l[u];
      try {
        var d = n, m = r, _ = m;
        e: for (; _ !== null; ) {
          switch (_.tag) {
            case 5:
              Jn = _.stateNode, ra = !1;
              break e;
            case 3:
              Jn = _.stateNode.containerInfo, ra = !0;
              break e;
            case 4:
              Jn = _.stateNode.containerInfo, ra = !0;
              break e;
          }
          _ = _.return;
        }
        if (Jn === null) throw Error(E(160));
        ih(d, m, c), Jn = null, ra = !1;
        var k = c.alternate;
        k !== null && (k.return = null), c.return = null;
      } catch (V) {
        Un(c, r, V);
      }
    }
    if (r.subtreeFlags & 12854) for (r = r.child; r !== null; ) Yd(r, n), r = r.sibling;
  }
  function Yd(n, r) {
    var l = n.alternate, u = n.flags;
    switch (n.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (Oi(r, n), wa(n), u & 4) {
          try {
            Fs(3, n, n.return), Hs(3, n);
          } catch (Le) {
            Un(n, n.return, Le);
          }
          try {
            Fs(5, n, n.return);
          } catch (Le) {
            Un(n, n.return, Le);
          }
        }
        break;
      case 1:
        Oi(r, n), wa(n), u & 512 && l !== null && ku(l, l.return);
        break;
      case 5:
        if (Oi(r, n), wa(n), u & 512 && l !== null && ku(l, l.return), n.flags & 32) {
          var c = n.stateNode;
          try {
            ce(c, "");
          } catch (Le) {
            Un(n, n.return, Le);
          }
        }
        if (u & 4 && (c = n.stateNode, c != null)) {
          var d = n.memoizedProps, m = l !== null ? l.memoizedProps : d, _ = n.type, k = n.updateQueue;
          if (n.updateQueue = null, k !== null) try {
            _ === "input" && d.type === "radio" && d.name != null && Ln(c, d), rr(_, m);
            var V = rr(_, d);
            for (m = 0; m < k.length; m += 2) {
              var ee = k[m], re = k[m + 1];
              ee === "style" ? hn(c, re) : ee === "dangerouslySetInnerHTML" ? Zr(c, re) : ee === "children" ? ce(c, re) : et(c, ee, re, V);
            }
            switch (_) {
              case "input":
                Fn(c, d);
                break;
              case "textarea":
                sn(c, d);
                break;
              case "select":
                var Z = c._wrapperState.wasMultiple;
                c._wrapperState.wasMultiple = !!d.multiple;
                var be = d.value;
                be != null ? Ye(c, !!d.multiple, be, !1) : Z !== !!d.multiple && (d.defaultValue != null ? Ye(
                  c,
                  !!d.multiple,
                  d.defaultValue,
                  !0
                ) : Ye(c, !!d.multiple, d.multiple ? [] : "", !1));
            }
            c[vs] = d;
          } catch (Le) {
            Un(n, n.return, Le);
          }
        }
        break;
      case 6:
        if (Oi(r, n), wa(n), u & 4) {
          if (n.stateNode === null) throw Error(E(162));
          c = n.stateNode, d = n.memoizedProps;
          try {
            c.nodeValue = d;
          } catch (Le) {
            Un(n, n.return, Le);
          }
        }
        break;
      case 3:
        if (Oi(r, n), wa(n), u & 4 && l !== null && l.memoizedState.isDehydrated) try {
          Ti(r.containerInfo);
        } catch (Le) {
          Un(n, n.return, Le);
        }
        break;
      case 4:
        Oi(r, n), wa(n);
        break;
      case 13:
        Oi(r, n), wa(n), c = n.child, c.flags & 8192 && (d = c.memoizedState !== null, c.stateNode.isHidden = d, !d || c.alternate !== null && c.alternate.memoizedState !== null || (Gd = ft())), u & 4 && lh(n);
        break;
      case 22:
        if (ee = l !== null && l.memoizedState !== null, n.mode & 1 ? (Xr = (V = Xr) || ee, Oi(r, n), Xr = V) : Oi(r, n), wa(n), u & 8192) {
          if (V = n.memoizedState !== null, (n.stateNode.isHidden = V) && !ee && (n.mode & 1) !== 0) for (Re = n, ee = n.child; ee !== null; ) {
            for (re = Re = ee; Re !== null; ) {
              switch (Z = Re, be = Z.child, Z.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  Fs(4, Z, Z.return);
                  break;
                case 1:
                  ku(Z, Z.return);
                  var ke = Z.stateNode;
                  if (typeof ke.componentWillUnmount == "function") {
                    u = Z, l = Z.return;
                    try {
                      r = u, ke.props = r.memoizedProps, ke.state = r.memoizedState, ke.componentWillUnmount();
                    } catch (Le) {
                      Un(u, l, Le);
                    }
                  }
                  break;
                case 5:
                  ku(Z, Z.return);
                  break;
                case 22:
                  if (Z.memoizedState !== null) {
                    Vs(re);
                    continue;
                  }
              }
              be !== null ? (be.return = Z, Re = be) : Vs(re);
            }
            ee = ee.sibling;
          }
          e: for (ee = null, re = n; ; ) {
            if (re.tag === 5) {
              if (ee === null) {
                ee = re;
                try {
                  c = re.stateNode, V ? (d = c.style, typeof d.setProperty == "function" ? d.setProperty("display", "none", "important") : d.display = "none") : (_ = re.stateNode, k = re.memoizedProps.style, m = k != null && k.hasOwnProperty("display") ? k.display : null, _.style.display = Pt("display", m));
                } catch (Le) {
                  Un(n, n.return, Le);
                }
              }
            } else if (re.tag === 6) {
              if (ee === null) try {
                re.stateNode.nodeValue = V ? "" : re.memoizedProps;
              } catch (Le) {
                Un(n, n.return, Le);
              }
            } else if ((re.tag !== 22 && re.tag !== 23 || re.memoizedState === null || re === n) && re.child !== null) {
              re.child.return = re, re = re.child;
              continue;
            }
            if (re === n) break e;
            for (; re.sibling === null; ) {
              if (re.return === null || re.return === n) break e;
              ee === re && (ee = null), re = re.return;
            }
            ee === re && (ee = null), re.sibling.return = re.return, re = re.sibling;
          }
        }
        break;
      case 19:
        Oi(r, n), wa(n), u & 4 && lh(n);
        break;
      case 21:
        break;
      default:
        Oi(
          r,
          n
        ), wa(n);
    }
  }
  function wa(n) {
    var r = n.flags;
    if (r & 2) {
      try {
        e: {
          for (var l = n.return; l !== null; ) {
            if (Ps(l)) {
              var u = l;
              break e;
            }
            l = l.return;
          }
          throw Error(E(160));
        }
        switch (u.tag) {
          case 5:
            var c = u.stateNode;
            u.flags & 32 && (ce(c, ""), u.flags &= -33);
            var d = bl(n);
            Xi(n, d, c);
            break;
          case 3:
          case 4:
            var m = u.stateNode.containerInfo, _ = bl(n);
            Ki(n, _, m);
            break;
          default:
            throw Error(E(161));
        }
      } catch (k) {
        Un(n, n.return, k);
      }
      n.flags &= -3;
    }
    r & 4096 && (n.flags &= -4097);
  }
  function gy(n, r, l) {
    Re = n, Wd(n);
  }
  function Wd(n, r, l) {
    for (var u = (n.mode & 1) !== 0; Re !== null; ) {
      var c = Re, d = c.child;
      if (c.tag === 22 && u) {
        var m = c.memoizedState !== null || Us;
        if (!m) {
          var _ = c.alternate, k = _ !== null && _.memoizedState !== null || Xr;
          _ = Us;
          var V = Xr;
          if (Us = m, (Xr = k) && !V) for (Re = c; Re !== null; ) m = Re, k = m.child, m.tag === 22 && m.memoizedState !== null ? Qd(c) : k !== null ? (k.return = m, Re = k) : Qd(c);
          for (; d !== null; ) Re = d, Wd(d), d = d.sibling;
          Re = c, Us = _, Xr = V;
        }
        oh(n);
      } else (c.subtreeFlags & 8772) !== 0 && d !== null ? (d.return = c, Re = d) : oh(n);
    }
  }
  function oh(n) {
    for (; Re !== null; ) {
      var r = Re;
      if ((r.flags & 8772) !== 0) {
        var l = r.alternate;
        try {
          if ((r.flags & 8772) !== 0) switch (r.tag) {
            case 0:
            case 11:
            case 15:
              Xr || Hs(5, r);
              break;
            case 1:
              var u = r.stateNode;
              if (r.flags & 4 && !Xr) if (l === null) u.componentDidMount();
              else {
                var c = r.elementType === r.type ? l.memoizedProps : Ni(r.type, l.memoizedProps);
                u.componentDidUpdate(c, l.memoizedState, u.__reactInternalSnapshotBeforeUpdate);
              }
              var d = r.updateQueue;
              d !== null && Od(r, d, u);
              break;
            case 3:
              var m = r.updateQueue;
              if (m !== null) {
                if (l = null, r.child !== null) switch (r.child.tag) {
                  case 5:
                    l = r.child.stateNode;
                    break;
                  case 1:
                    l = r.child.stateNode;
                }
                Od(r, m, l);
              }
              break;
            case 5:
              var _ = r.stateNode;
              if (l === null && r.flags & 4) {
                l = _;
                var k = r.memoizedProps;
                switch (r.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    k.autoFocus && l.focus();
                    break;
                  case "img":
                    k.src && (l.src = k.src);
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
              if (r.memoizedState === null) {
                var V = r.alternate;
                if (V !== null) {
                  var ee = V.memoizedState;
                  if (ee !== null) {
                    var re = ee.dehydrated;
                    re !== null && Ti(re);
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
              throw Error(E(163));
          }
          Xr || r.flags & 512 && Id(r);
        } catch (Z) {
          Un(r, r.return, Z);
        }
      }
      if (r === n) {
        Re = null;
        break;
      }
      if (l = r.sibling, l !== null) {
        l.return = r.return, Re = l;
        break;
      }
      Re = r.return;
    }
  }
  function Vs(n) {
    for (; Re !== null; ) {
      var r = Re;
      if (r === n) {
        Re = null;
        break;
      }
      var l = r.sibling;
      if (l !== null) {
        l.return = r.return, Re = l;
        break;
      }
      Re = r.return;
    }
  }
  function Qd(n) {
    for (; Re !== null; ) {
      var r = Re;
      try {
        switch (r.tag) {
          case 0:
          case 11:
          case 15:
            var l = r.return;
            try {
              Hs(4, r);
            } catch (k) {
              Un(r, l, k);
            }
            break;
          case 1:
            var u = r.stateNode;
            if (typeof u.componentDidMount == "function") {
              var c = r.return;
              try {
                u.componentDidMount();
              } catch (k) {
                Un(r, c, k);
              }
            }
            var d = r.return;
            try {
              Id(r);
            } catch (k) {
              Un(r, d, k);
            }
            break;
          case 5:
            var m = r.return;
            try {
              Id(r);
            } catch (k) {
              Un(r, m, k);
            }
        }
      } catch (k) {
        Un(r, r.return, k);
      }
      if (r === n) {
        Re = null;
        break;
      }
      var _ = r.sibling;
      if (_ !== null) {
        _.return = r.return, Re = _;
        break;
      }
      Re = r.return;
    }
  }
  var Sy = Math.ceil, eo = Et.ReactCurrentDispatcher, Io = Et.ReactCurrentOwner, Fr = Et.ReactCurrentBatchConfig, Qt = 0, Cr = null, dr = null, Hr = 0, Ya = 0, Du = li(0), Zn = 0, $s = null, Ji = 0, Nu = 0, ff = 0, Bs = null, ka = null, Gd = 0, Ou = 1 / 0, Wa = null, ju = !1, Yo = null, to = null, df = !1, El = null, Is = 0, no = 0, Lu = null, Ys = -1, Jr = 0;
  function pr() {
    return (Qt & 6) !== 0 ? ft() : Ys !== -1 ? Ys : Ys = ft();
  }
  function Zi(n) {
    return (n.mode & 1) === 0 ? 1 : (Qt & 2) !== 0 && Hr !== 0 ? Hr & -Hr : my.transition !== null ? (Jr === 0 && (Jr = Dn()), Jr) : (n = Vt, n !== 0 || (n = window.event, n = n === void 0 ? 16 : du(n.type)), n);
  }
  function ia(n, r, l, u) {
    if (50 < no) throw no = 0, Lu = null, Error(E(185));
    ya(n, l, u), ((Qt & 2) === 0 || n !== Cr) && (n === Cr && ((Qt & 2) === 0 && (Nu |= l), Zn === 4 && ji(n, Hr)), Da(n, u), l === 1 && Qt === 0 && (r.mode & 1) === 0 && (Ou = ft() + 500, Eu && Yi()));
  }
  function Da(n, r) {
    var l = n.callbackNode;
    At(n, r);
    var u = We(n, n === Cr ? Hr : 0);
    if (u === 0) l !== null && ir(l), n.callbackNode = null, n.callbackPriority = 0;
    else if (r = u & -u, n.callbackPriority !== r) {
      if (l != null && ir(l), r === 1) n.tag === 0 ? Yl(qd.bind(null, n)) : Oc(qd.bind(null, n)), Su(function() {
        (Qt & 6) === 0 && Yi();
      }), l = null;
      else {
        switch (_i(u)) {
          case 1:
            l = ma;
            break;
          case 4:
            l = cl;
            break;
          case 16:
            l = Ai;
            break;
          case 536870912:
            l = fl;
            break;
          default:
            l = Ai;
        }
        l = yh(l, pf.bind(null, n));
      }
      n.callbackPriority = r, n.callbackNode = l;
    }
  }
  function pf(n, r) {
    if (Ys = -1, Jr = 0, (Qt & 6) !== 0) throw Error(E(327));
    var l = n.callbackNode;
    if (Mu() && n.callbackNode !== l) return null;
    var u = We(n, n === Cr ? Hr : 0);
    if (u === 0) return null;
    if ((u & 30) !== 0 || (u & n.expiredLanes) !== 0 || r) r = vf(n, u);
    else {
      r = u;
      var c = Qt;
      Qt |= 2;
      var d = sh();
      (Cr !== n || Hr !== r) && (Wa = null, Ou = ft() + 500, _l(n, r));
      do
        try {
          ch();
          break;
        } catch (_) {
          uh(n, _);
        }
      while (!0);
      Td(), eo.current = d, Qt = c, dr !== null ? r = 0 : (Cr = null, Hr = 0, r = Zn);
    }
    if (r !== 0) {
      if (r === 2 && (c = fn(n), c !== 0 && (u = c, r = Ws(n, c))), r === 1) throw l = $s, _l(n, 0), ji(n, u), Da(n, ft()), l;
      if (r === 6) ji(n, u);
      else {
        if (c = n.current.alternate, (u & 30) === 0 && !xy(c) && (r = vf(n, u), r === 2 && (d = fn(n), d !== 0 && (u = d, r = Ws(n, d))), r === 1)) throw l = $s, _l(n, 0), ji(n, u), Da(n, ft()), l;
        switch (n.finishedWork = c, n.finishedLanes = u, r) {
          case 0:
          case 1:
            throw Error(E(345));
          case 2:
            Go(n, ka, Wa);
            break;
          case 3:
            if (ji(n, u), (u & 130023424) === u && (r = Gd + 500 - ft(), 10 < r)) {
              if (We(n, 0) !== 0) break;
              if (c = n.suspendedLanes, (c & u) !== u) {
                pr(), n.pingedLanes |= n.suspendedLanes & c;
                break;
              }
              n.timeoutHandle = kc(Go.bind(null, n, ka, Wa), r);
              break;
            }
            Go(n, ka, Wa);
            break;
          case 4:
            if (ji(n, u), (u & 4194240) === u) break;
            for (r = n.eventTimes, c = -1; 0 < u; ) {
              var m = 31 - B(u);
              d = 1 << m, m = r[m], m > c && (c = m), u &= ~d;
            }
            if (u = c, u = ft() - u, u = (120 > u ? 120 : 480 > u ? 480 : 1080 > u ? 1080 : 1920 > u ? 1920 : 3e3 > u ? 3e3 : 4320 > u ? 4320 : 1960 * Sy(u / 1960)) - u, 10 < u) {
              n.timeoutHandle = kc(Go.bind(null, n, ka, Wa), u);
              break;
            }
            Go(n, ka, Wa);
            break;
          case 5:
            Go(n, ka, Wa);
            break;
          default:
            throw Error(E(329));
        }
      }
    }
    return Da(n, ft()), n.callbackNode === l ? pf.bind(null, n) : null;
  }
  function Ws(n, r) {
    var l = Bs;
    return n.current.memoizedState.isDehydrated && (_l(n, r).flags |= 256), n = vf(n, r), n !== 2 && (r = ka, ka = l, r !== null && Wo(r)), n;
  }
  function Wo(n) {
    ka === null ? ka = n : ka.push.apply(ka, n);
  }
  function xy(n) {
    for (var r = n; ; ) {
      if (r.flags & 16384) {
        var l = r.updateQueue;
        if (l !== null && (l = l.stores, l !== null)) for (var u = 0; u < l.length; u++) {
          var c = l[u], d = c.getSnapshot;
          c = c.value;
          try {
            if (!wi(d(), c)) return !1;
          } catch {
            return !1;
          }
        }
      }
      if (l = r.child, r.subtreeFlags & 16384 && l !== null) l.return = r, r = l;
      else {
        if (r === n) break;
        for (; r.sibling === null; ) {
          if (r.return === null || r.return === n) return !0;
          r = r.return;
        }
        r.sibling.return = r.return, r = r.sibling;
      }
    }
    return !0;
  }
  function ji(n, r) {
    for (r &= ~ff, r &= ~Nu, n.suspendedLanes |= r, n.pingedLanes &= ~r, n = n.expirationTimes; 0 < r; ) {
      var l = 31 - B(r), u = 1 << l;
      n[l] = -1, r &= ~u;
    }
  }
  function qd(n) {
    if ((Qt & 6) !== 0) throw Error(E(327));
    Mu();
    var r = We(n, 0);
    if ((r & 1) === 0) return Da(n, ft()), null;
    var l = vf(n, r);
    if (n.tag !== 0 && l === 2) {
      var u = fn(n);
      u !== 0 && (r = u, l = Ws(n, u));
    }
    if (l === 1) throw l = $s, _l(n, 0), ji(n, r), Da(n, ft()), l;
    if (l === 6) throw Error(E(345));
    return n.finishedWork = n.current.alternate, n.finishedLanes = r, Go(n, ka, Wa), Da(n, ft()), null;
  }
  function Kd(n, r) {
    var l = Qt;
    Qt |= 1;
    try {
      return n(r);
    } finally {
      Qt = l, Qt === 0 && (Ou = ft() + 500, Eu && Yi());
    }
  }
  function Qo(n) {
    El !== null && El.tag === 0 && (Qt & 6) === 0 && Mu();
    var r = Qt;
    Qt |= 1;
    var l = Fr.transition, u = Vt;
    try {
      if (Fr.transition = null, Vt = 1, n) return n();
    } finally {
      Vt = u, Fr.transition = l, Qt = r, (Qt & 6) === 0 && Yi();
    }
  }
  function Xd() {
    Ya = Du.current, kn(Du);
  }
  function _l(n, r) {
    n.finishedWork = null, n.finishedLanes = 0;
    var l = n.timeoutHandle;
    if (l !== -1 && (n.timeoutHandle = -1, xd(l)), dr !== null) for (l = dr.return; l !== null; ) {
      var u = l;
      switch (Lc(u), u.tag) {
        case 1:
          u = u.type.childContextTypes, u != null && bu();
          break;
        case 3:
          zo(), kn(Sr), kn(Wn), Ve();
          break;
        case 5:
          Uc(u);
          break;
        case 4:
          zo();
          break;
        case 13:
          kn($n);
          break;
        case 19:
          kn($n);
          break;
        case 10:
          Rd(u.type._context);
          break;
        case 22:
        case 23:
          Xd();
      }
      l = l.return;
    }
    if (Cr = n, dr = n = ro(n.current, null), Hr = Ya = r, Zn = 0, $s = null, ff = Nu = Ji = 0, ka = Bs = null, Lo !== null) {
      for (r = 0; r < Lo.length; r++) if (l = Lo[r], u = l.interleaved, u !== null) {
        l.interleaved = null;
        var c = u.next, d = l.pending;
        if (d !== null) {
          var m = d.next;
          d.next = c, u.next = m;
        }
        l.pending = u;
      }
      Lo = null;
    }
    return n;
  }
  function uh(n, r) {
    do {
      var l = dr;
      try {
        if (Td(), Nt.current = Vo, Hc) {
          for (var u = en.memoizedState; u !== null; ) {
            var c = u.queue;
            c !== null && (c.pending = null), u = u.next;
          }
          Hc = !1;
        }
        if (bn = 0, kr = sr = en = null, Es = !1, Ao = 0, Io.current = null, l === null || l.return === null) {
          Zn = 1, $s = r, dr = null;
          break;
        }
        e: {
          var d = n, m = l.return, _ = l, k = r;
          if (r = Hr, _.flags |= 32768, k !== null && typeof k == "object" && typeof k.then == "function") {
            var V = k, ee = _, re = ee.tag;
            if ((ee.mode & 1) === 0 && (re === 0 || re === 11 || re === 15)) {
              var Z = ee.alternate;
              Z ? (ee.updateQueue = Z.updateQueue, ee.memoizedState = Z.memoizedState, ee.lanes = Z.lanes) : (ee.updateQueue = null, ee.memoizedState = null);
            }
            var be = qv(m);
            if (be !== null) {
              be.flags &= -257, Zl(be, m, _, d, r), be.mode & 1 && Hd(d, V, r), r = be, k = V;
              var ke = r.updateQueue;
              if (ke === null) {
                var Le = /* @__PURE__ */ new Set();
                Le.add(k), r.updateQueue = Le;
              } else ke.add(k);
              break e;
            } else {
              if ((r & 1) === 0) {
                Hd(d, V, r), Jd();
                break e;
              }
              k = Error(E(426));
            }
          } else if (An && _.mode & 1) {
            var er = qv(m);
            if (er !== null) {
              (er.flags & 65536) === 0 && (er.flags |= 256), Zl(er, m, _, d, r), Sl($o(k, _));
              break e;
            }
          }
          d = k = $o(k, _), Zn !== 4 && (Zn = 2), Bs === null ? Bs = [d] : Bs.push(d), d = m;
          do {
            switch (d.tag) {
              case 3:
                d.flags |= 65536, r &= -r, d.lanes |= r;
                var M = Gv(d, k, r);
                Bv(d, M);
                break e;
              case 1:
                _ = k;
                var N = d.type, U = d.stateNode;
                if ((d.flags & 128) === 0 && (typeof N.getDerivedStateFromError == "function" || U !== null && typeof U.componentDidCatch == "function" && (to === null || !to.has(U)))) {
                  d.flags |= 65536, r &= -r, d.lanes |= r;
                  var te = Fd(d, _, r);
                  Bv(d, te);
                  break e;
                }
            }
            d = d.return;
          } while (d !== null);
        }
        dh(l);
      } catch (De) {
        r = De, dr === l && l !== null && (dr = l = l.return);
        continue;
      }
      break;
    } while (!0);
  }
  function sh() {
    var n = eo.current;
    return eo.current = Vo, n === null ? Vo : n;
  }
  function Jd() {
    (Zn === 0 || Zn === 3 || Zn === 2) && (Zn = 4), Cr === null || (Ji & 268435455) === 0 && (Nu & 268435455) === 0 || ji(Cr, Hr);
  }
  function vf(n, r) {
    var l = Qt;
    Qt |= 2;
    var u = sh();
    (Cr !== n || Hr !== r) && (Wa = null, _l(n, r));
    do
      try {
        Cy();
        break;
      } catch (c) {
        uh(n, c);
      }
    while (!0);
    if (Td(), Qt = l, eo.current = u, dr !== null) throw Error(E(261));
    return Cr = null, Hr = 0, Zn;
  }
  function Cy() {
    for (; dr !== null; ) fh(dr);
  }
  function ch() {
    for (; dr !== null && !Fa(); ) fh(dr);
  }
  function fh(n) {
    var r = mh(n.alternate, n, Ya);
    n.memoizedProps = n.pendingProps, r === null ? dh(n) : dr = r, Io.current = null;
  }
  function dh(n) {
    var r = n;
    do {
      var l = r.alternate;
      if (n = r.return, (r.flags & 32768) === 0) {
        if (l = nh(l, r, Ya), l !== null) {
          dr = l;
          return;
        }
      } else {
        if (l = uf(l, r), l !== null) {
          l.flags &= 32767, dr = l;
          return;
        }
        if (n !== null) n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null;
        else {
          Zn = 6, dr = null;
          return;
        }
      }
      if (r = r.sibling, r !== null) {
        dr = r;
        return;
      }
      dr = r = n;
    } while (r !== null);
    Zn === 0 && (Zn = 5);
  }
  function Go(n, r, l) {
    var u = Vt, c = Fr.transition;
    try {
      Fr.transition = null, Vt = 1, by(n, r, l, u);
    } finally {
      Fr.transition = c, Vt = u;
    }
    return null;
  }
  function by(n, r, l, u) {
    do
      Mu();
    while (El !== null);
    if ((Qt & 6) !== 0) throw Error(E(327));
    l = n.finishedWork;
    var c = n.finishedLanes;
    if (l === null) return null;
    if (n.finishedWork = null, n.finishedLanes = 0, l === n.current) throw Error(E(177));
    n.callbackNode = null, n.callbackPriority = 0;
    var d = l.lanes | l.childLanes;
    if (go(n, d), n === Cr && (dr = Cr = null, Hr = 0), (l.subtreeFlags & 2064) === 0 && (l.flags & 2064) === 0 || df || (df = !0, yh(Ai, function() {
      return Mu(), null;
    })), d = (l.flags & 15990) !== 0, (l.subtreeFlags & 15990) !== 0 || d) {
      d = Fr.transition, Fr.transition = null;
      var m = Vt;
      Vt = 1;
      var _ = Qt;
      Qt |= 4, Io.current = null, ah(n, l), Yd(l, n), hu(ko), ri = !!ps, ko = ps = null, n.current = l, gy(l), Ha(), Qt = _, Vt = m, Fr.transition = d;
    } else n.current = l;
    if (df && (df = !1, El = n, Is = c), d = n.pendingLanes, d === 0 && (to = null), w(l.stateNode), Da(n, ft()), r !== null) for (u = n.onRecoverableError, l = 0; l < r.length; l++) c = r[l], u(c.value, { componentStack: c.stack, digest: c.digest });
    if (ju) throw ju = !1, n = Yo, Yo = null, n;
    return (Is & 1) !== 0 && n.tag !== 0 && Mu(), d = n.pendingLanes, (d & 1) !== 0 ? n === Lu ? no++ : (no = 0, Lu = n) : no = 0, Yi(), null;
  }
  function Mu() {
    if (El !== null) {
      var n = _i(Is), r = Fr.transition, l = Vt;
      try {
        if (Fr.transition = null, Vt = 16 > n ? 16 : n, El === null) var u = !1;
        else {
          if (n = El, El = null, Is = 0, (Qt & 6) !== 0) throw Error(E(331));
          var c = Qt;
          for (Qt |= 4, Re = n.current; Re !== null; ) {
            var d = Re, m = d.child;
            if ((Re.flags & 16) !== 0) {
              var _ = d.deletions;
              if (_ !== null) {
                for (var k = 0; k < _.length; k++) {
                  var V = _[k];
                  for (Re = V; Re !== null; ) {
                    var ee = Re;
                    switch (ee.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Fs(8, ee, d);
                    }
                    var re = ee.child;
                    if (re !== null) re.return = ee, Re = re;
                    else for (; Re !== null; ) {
                      ee = Re;
                      var Z = ee.sibling, be = ee.return;
                      if (cf(ee), ee === V) {
                        Re = null;
                        break;
                      }
                      if (Z !== null) {
                        Z.return = be, Re = Z;
                        break;
                      }
                      Re = be;
                    }
                  }
                }
                var ke = d.alternate;
                if (ke !== null) {
                  var Le = ke.child;
                  if (Le !== null) {
                    ke.child = null;
                    do {
                      var er = Le.sibling;
                      Le.sibling = null, Le = er;
                    } while (Le !== null);
                  }
                }
                Re = d;
              }
            }
            if ((d.subtreeFlags & 2064) !== 0 && m !== null) m.return = d, Re = m;
            else e: for (; Re !== null; ) {
              if (d = Re, (d.flags & 2048) !== 0) switch (d.tag) {
                case 0:
                case 11:
                case 15:
                  Fs(9, d, d.return);
              }
              var M = d.sibling;
              if (M !== null) {
                M.return = d.return, Re = M;
                break e;
              }
              Re = d.return;
            }
          }
          var N = n.current;
          for (Re = N; Re !== null; ) {
            m = Re;
            var U = m.child;
            if ((m.subtreeFlags & 2064) !== 0 && U !== null) U.return = m, Re = U;
            else e: for (m = N; Re !== null; ) {
              if (_ = Re, (_.flags & 2048) !== 0) try {
                switch (_.tag) {
                  case 0:
                  case 11:
                  case 15:
                    Hs(9, _);
                }
              } catch (De) {
                Un(_, _.return, De);
              }
              if (_ === m) {
                Re = null;
                break e;
              }
              var te = _.sibling;
              if (te !== null) {
                te.return = _.return, Re = te;
                break e;
              }
              Re = _.return;
            }
          }
          if (Qt = c, Yi(), zr && typeof zr.onPostCommitFiberRoot == "function") try {
            zr.onPostCommitFiberRoot(Ei, n);
          } catch {
          }
          u = !0;
        }
        return u;
      } finally {
        Vt = l, Fr.transition = r;
      }
    }
    return !1;
  }
  function ph(n, r, l) {
    r = $o(l, r), r = Gv(n, r, 1), n = Kl(n, r, 1), r = pr(), n !== null && (ya(n, 1, r), Da(n, r));
  }
  function Un(n, r, l) {
    if (n.tag === 3) ph(n, n, l);
    else for (; r !== null; ) {
      if (r.tag === 3) {
        ph(r, n, l);
        break;
      } else if (r.tag === 1) {
        var u = r.stateNode;
        if (typeof r.type.getDerivedStateFromError == "function" || typeof u.componentDidCatch == "function" && (to === null || !to.has(u))) {
          n = $o(l, n), n = Fd(r, n, 1), r = Kl(r, n, 1), n = pr(), r !== null && (ya(r, 1, n), Da(r, n));
          break;
        }
      }
      r = r.return;
    }
  }
  function Ey(n, r, l) {
    var u = n.pingCache;
    u !== null && u.delete(r), r = pr(), n.pingedLanes |= n.suspendedLanes & l, Cr === n && (Hr & l) === l && (Zn === 4 || Zn === 3 && (Hr & 130023424) === Hr && 500 > ft() - Gd ? _l(n, 0) : ff |= l), Da(n, r);
  }
  function vh(n, r) {
    r === 0 && ((n.mode & 1) === 0 ? r = 1 : (r = Mt, Mt <<= 1, (Mt & 130023424) === 0 && (Mt = 4194304)));
    var l = pr();
    n = Ba(n, r), n !== null && (ya(n, r, l), Da(n, l));
  }
  function _y(n) {
    var r = n.memoizedState, l = 0;
    r !== null && (l = r.retryLane), vh(n, l);
  }
  function hh(n, r) {
    var l = 0;
    switch (n.tag) {
      case 13:
        var u = n.stateNode, c = n.memoizedState;
        c !== null && (l = c.retryLane);
        break;
      case 19:
        u = n.stateNode;
        break;
      default:
        throw Error(E(314));
    }
    u !== null && u.delete(r), vh(n, l);
  }
  var mh;
  mh = function(n, r, l) {
    if (n !== null) if (n.memoizedProps !== r.pendingProps || Sr.current) cr = !0;
    else {
      if ((n.lanes & l) === 0 && (r.flags & 128) === 0) return cr = !1, zs(n, r, l);
      cr = (n.flags & 131072) !== 0;
    }
    else cr = !1, An && (r.flags & 1048576) !== 0 && Hv(r, gl, r.index);
    switch (r.lanes = 0, r.tag) {
      case 2:
        var u = r.type;
        ci(n, r), n = r.pendingProps;
        var c = Ca(r, Wn.current);
        Vn(r, l), c = Xl(null, r, u, n, c, l);
        var d = Di();
        return r.flags |= 1, typeof c == "object" && c !== null && typeof c.render == "function" && c.$$typeof === void 0 ? (r.tag = 1, r.memoizedState = null, r.updateQueue = null, or(u) ? (d = !0, wr(r)) : d = !1, r.memoizedState = c.state !== null && c.state !== void 0 ? c.state : null, Nd(r), c.updater = nf, r.stateNode = c, c._reactInternals = r, Ns(r, u, n, l), r = Ls(null, r, u, !0, d, l)) : (r.tag = 0, An && d && jc(r), Ur(null, r, c, l), r = r.child), r;
      case 16:
        u = r.elementType;
        e: {
          switch (ci(n, r), n = r.pendingProps, c = u._init, u = c(u._payload), r.type = u, c = r.tag = Ry(u), n = Ni(u, n), c) {
            case 0:
              r = Kv(null, r, u, n, l);
              break e;
            case 1:
              r = Xv(null, r, u, n, l);
              break e;
            case 11:
              r = Ra(null, r, u, n, l);
              break e;
            case 14:
              r = Bo(null, r, u, Ni(u.type, n), l);
              break e;
          }
          throw Error(E(
            306,
            u,
            ""
          ));
        }
        return r;
      case 0:
        return u = r.type, c = r.pendingProps, c = r.elementType === u ? c : Ni(u, c), Kv(n, r, u, c, l);
      case 1:
        return u = r.type, c = r.pendingProps, c = r.elementType === u ? c : Ni(u, c), Xv(n, r, u, c, l);
      case 3:
        e: {
          if (wu(r), n === null) throw Error(E(387));
          u = r.pendingProps, d = r.memoizedState, c = d.element, $v(n, r), gs(r, u, null, l);
          var m = r.memoizedState;
          if (u = m.element, d.isDehydrated) if (d = { element: u, isDehydrated: !1, cache: m.cache, pendingSuspenseBoundaries: m.pendingSuspenseBoundaries, transitions: m.transitions }, r.updateQueue.baseState = d, r.memoizedState = d, r.flags & 256) {
            c = $o(Error(E(423)), r), r = Jv(n, r, u, l, c);
            break e;
          } else if (u !== c) {
            c = $o(Error(E(424)), r), r = Jv(n, r, u, l, c);
            break e;
          } else for (Ea = $i(r.stateNode.containerInfo.firstChild), ba = r, An = !0, ui = null, l = me(r, null, u, l), r.child = l; l; ) l.flags = l.flags & -3 | 4096, l = l.sibling;
          else {
            if (ql(), u === c) {
              r = fi(n, r, l);
              break e;
            }
            Ur(n, r, u, l);
          }
          r = r.child;
        }
        return r;
      case 5:
        return Iv(r), n === null && Ed(r), u = r.type, c = r.pendingProps, d = n !== null ? n.memoizedProps : null, m = c.children, wc(u, c) ? m = null : d !== null && wc(u, d) && (r.flags |= 32), Pd(n, r), Ur(n, r, m, l), r.child;
      case 6:
        return n === null && Ed(r), null;
      case 13:
        return of(n, r, l);
      case 4:
        return jd(r, r.stateNode.containerInfo), u = r.pendingProps, n === null ? r.child = Kn(r, null, u, l) : Ur(n, r, u, l), r.child;
      case 11:
        return u = r.type, c = r.pendingProps, c = r.elementType === u ? c : Ni(u, c), Ra(n, r, u, c, l);
      case 7:
        return Ur(n, r, r.pendingProps, l), r.child;
      case 8:
        return Ur(n, r, r.pendingProps.children, l), r.child;
      case 12:
        return Ur(n, r, r.pendingProps.children, l), r.child;
      case 10:
        e: {
          if (u = r.type._context, c = r.pendingProps, d = r.memoizedProps, m = c.value, Fe($a, u._currentValue), u._currentValue = m, d !== null) if (wi(d.value, m)) {
            if (d.children === c.children && !Sr.current) {
              r = fi(n, r, l);
              break e;
            }
          } else for (d = r.child, d !== null && (d.return = r); d !== null; ) {
            var _ = d.dependencies;
            if (_ !== null) {
              m = d.child;
              for (var k = _.firstContext; k !== null; ) {
                if (k.context === u) {
                  if (d.tag === 1) {
                    k = xl(-1, l & -l), k.tag = 2;
                    var V = d.updateQueue;
                    if (V !== null) {
                      V = V.shared;
                      var ee = V.pending;
                      ee === null ? k.next = k : (k.next = ee.next, ee.next = k), V.pending = k;
                    }
                  }
                  d.lanes |= l, k = d.alternate, k !== null && (k.lanes |= l), wd(
                    d.return,
                    l,
                    r
                  ), _.lanes |= l;
                  break;
                }
                k = k.next;
              }
            } else if (d.tag === 10) m = d.type === r.type ? null : d.child;
            else if (d.tag === 18) {
              if (m = d.return, m === null) throw Error(E(341));
              m.lanes |= l, _ = m.alternate, _ !== null && (_.lanes |= l), wd(m, l, r), m = d.sibling;
            } else m = d.child;
            if (m !== null) m.return = d;
            else for (m = d; m !== null; ) {
              if (m === r) {
                m = null;
                break;
              }
              if (d = m.sibling, d !== null) {
                d.return = m.return, m = d;
                break;
              }
              m = m.return;
            }
            d = m;
          }
          Ur(n, r, c.children, l), r = r.child;
        }
        return r;
      case 9:
        return c = r.type, u = r.pendingProps.children, Vn(r, l), c = si(c), u = u(c), r.flags |= 1, Ur(n, r, u, l), r.child;
      case 14:
        return u = r.type, c = Ni(u, r.pendingProps), c = Ni(u.type, c), Bo(n, r, u, c, l);
      case 15:
        return bt(n, r, r.type, r.pendingProps, l);
      case 17:
        return u = r.type, c = r.pendingProps, c = r.elementType === u ? c : Ni(u, c), ci(n, r), r.tag = 1, or(u) ? (n = !0, wr(r)) : n = !1, Vn(r, l), rf(r, u, c), Ns(r, u, c, l), Ls(null, r, u, !0, n, l);
      case 19:
        return qi(n, r, l);
      case 22:
        return js(n, r, l);
    }
    throw Error(E(156, r.tag));
  };
  function yh(n, r) {
    return Yt(n, r);
  }
  function Ty(n, r, l, u) {
    this.tag = n, this.key = l, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = r, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = u, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function pi(n, r, l, u) {
    return new Ty(n, r, l, u);
  }
  function Zd(n) {
    return n = n.prototype, !(!n || !n.isReactComponent);
  }
  function Ry(n) {
    if (typeof n == "function") return Zd(n) ? 1 : 0;
    if (n != null) {
      if (n = n.$$typeof, n === Ft) return 11;
      if (n === Ht) return 14;
    }
    return 2;
  }
  function ro(n, r) {
    var l = n.alternate;
    return l === null ? (l = pi(n.tag, r, n.key, n.mode), l.elementType = n.elementType, l.type = n.type, l.stateNode = n.stateNode, l.alternate = n, n.alternate = l) : (l.pendingProps = r, l.type = n.type, l.flags = 0, l.subtreeFlags = 0, l.deletions = null), l.flags = n.flags & 14680064, l.childLanes = n.childLanes, l.lanes = n.lanes, l.child = n.child, l.memoizedProps = n.memoizedProps, l.memoizedState = n.memoizedState, l.updateQueue = n.updateQueue, r = n.dependencies, l.dependencies = r === null ? null : { lanes: r.lanes, firstContext: r.firstContext }, l.sibling = n.sibling, l.index = n.index, l.ref = n.ref, l;
  }
  function Qs(n, r, l, u, c, d) {
    var m = 2;
    if (u = n, typeof n == "function") Zd(n) && (m = 1);
    else if (typeof n == "string") m = 5;
    else e: switch (n) {
      case $e:
        return Tl(l.children, c, d, r);
      case _t:
        m = 8, c |= 8;
        break;
      case Xt:
        return n = pi(12, l, r, c | 2), n.elementType = Xt, n.lanes = d, n;
      case de:
        return n = pi(13, l, r, c), n.elementType = de, n.lanes = d, n;
      case Lt:
        return n = pi(19, l, r, c), n.elementType = Lt, n.lanes = d, n;
      case Se:
        return ao(l, c, d, r);
      default:
        if (typeof n == "object" && n !== null) switch (n.$$typeof) {
          case ln:
            m = 10;
            break e;
          case on:
            m = 9;
            break e;
          case Ft:
            m = 11;
            break e;
          case Ht:
            m = 14;
            break e;
          case Bt:
            m = 16, u = null;
            break e;
        }
        throw Error(E(130, n == null ? n : typeof n, ""));
    }
    return r = pi(m, l, r, c), r.elementType = n, r.type = u, r.lanes = d, r;
  }
  function Tl(n, r, l, u) {
    return n = pi(7, n, u, r), n.lanes = l, n;
  }
  function ao(n, r, l, u) {
    return n = pi(22, n, u, r), n.elementType = Se, n.lanes = l, n.stateNode = { isHidden: !1 }, n;
  }
  function ep(n, r, l) {
    return n = pi(6, n, null, r), n.lanes = l, n;
  }
  function hf(n, r, l) {
    return r = pi(4, n.children !== null ? n.children : [], n.key, r), r.lanes = l, r.stateNode = { containerInfo: n.containerInfo, pendingChildren: null, implementation: n.implementation }, r;
  }
  function gh(n, r, l, u, c) {
    this.tag = r, this.containerInfo = n, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Pa(0), this.expirationTimes = Pa(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Pa(0), this.identifierPrefix = u, this.onRecoverableError = c, this.mutableSourceEagerHydrationData = null;
  }
  function mf(n, r, l, u, c, d, m, _, k) {
    return n = new gh(n, r, l, _, k), r === 1 ? (r = 1, d === !0 && (r |= 8)) : r = 0, d = pi(3, null, null, r), n.current = d, d.stateNode = n, d.memoizedState = { element: u, isDehydrated: l, cache: null, transitions: null, pendingSuspenseBoundaries: null }, Nd(d), n;
  }
  function wy(n, r, l) {
    var u = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: st, key: u == null ? null : "" + u, children: n, containerInfo: r, implementation: l };
  }
  function tp(n) {
    if (!n) return qr;
    n = n._reactInternals;
    e: {
      if (ct(n) !== n || n.tag !== 1) throw Error(E(170));
      var r = n;
      do {
        switch (r.tag) {
          case 3:
            r = r.stateNode.context;
            break e;
          case 1:
            if (or(r.type)) {
              r = r.stateNode.__reactInternalMemoizedMergedChildContext;
              break e;
            }
        }
        r = r.return;
      } while (r !== null);
      throw Error(E(171));
    }
    if (n.tag === 1) {
      var l = n.type;
      if (or(l)) return ms(n, l, r);
    }
    return r;
  }
  function Sh(n, r, l, u, c, d, m, _, k) {
    return n = mf(l, u, !0, n, c, d, m, _, k), n.context = tp(null), l = n.current, u = pr(), c = Zi(l), d = xl(u, c), d.callback = r ?? null, Kl(l, d, c), n.current.lanes = c, ya(n, c, u), Da(n, u), n;
  }
  function yf(n, r, l, u) {
    var c = r.current, d = pr(), m = Zi(c);
    return l = tp(l), r.context === null ? r.context = l : r.pendingContext = l, r = xl(d, m), r.payload = { element: n }, u = u === void 0 ? null : u, u !== null && (r.callback = u), n = Kl(c, r, m), n !== null && (ia(n, c, m, d), Ac(n, c, m)), m;
  }
  function gf(n) {
    if (n = n.current, !n.child) return null;
    switch (n.child.tag) {
      case 5:
        return n.child.stateNode;
      default:
        return n.child.stateNode;
    }
  }
  function np(n, r) {
    if (n = n.memoizedState, n !== null && n.dehydrated !== null) {
      var l = n.retryLane;
      n.retryLane = l !== 0 && l < r ? l : r;
    }
  }
  function Sf(n, r) {
    np(n, r), (n = n.alternate) && np(n, r);
  }
  function xh() {
    return null;
  }
  var qo = typeof reportError == "function" ? reportError : function(n) {
    console.error(n);
  };
  function rp(n) {
    this._internalRoot = n;
  }
  xf.prototype.render = rp.prototype.render = function(n) {
    var r = this._internalRoot;
    if (r === null) throw Error(E(409));
    yf(n, r, null, null);
  }, xf.prototype.unmount = rp.prototype.unmount = function() {
    var n = this._internalRoot;
    if (n !== null) {
      this._internalRoot = null;
      var r = n.containerInfo;
      Qo(function() {
        yf(null, n, null, null);
      }), r[ml] = null;
    }
  };
  function xf(n) {
    this._internalRoot = n;
  }
  xf.prototype.unstable_scheduleHydration = function(n) {
    if (n) {
      var r = tt();
      n = { blockedOn: null, target: n, priority: r };
      for (var l = 0; l < gr.length && r !== 0 && r < gr[l].priority; l++) ;
      gr.splice(l, 0, n), l === 0 && ns(n);
    }
  };
  function ap(n) {
    return !(!n || n.nodeType !== 1 && n.nodeType !== 9 && n.nodeType !== 11);
  }
  function Cf(n) {
    return !(!n || n.nodeType !== 1 && n.nodeType !== 9 && n.nodeType !== 11 && (n.nodeType !== 8 || n.nodeValue !== " react-mount-point-unstable "));
  }
  function Ch() {
  }
  function ky(n, r, l, u, c) {
    if (c) {
      if (typeof u == "function") {
        var d = u;
        u = function() {
          var V = gf(m);
          d.call(V);
        };
      }
      var m = Sh(r, u, n, 0, null, !1, !1, "", Ch);
      return n._reactRootContainer = m, n[ml] = m.current, yu(n.nodeType === 8 ? n.parentNode : n), Qo(), m;
    }
    for (; c = n.lastChild; ) n.removeChild(c);
    if (typeof u == "function") {
      var _ = u;
      u = function() {
        var V = gf(k);
        _.call(V);
      };
    }
    var k = mf(n, 0, !1, null, null, !1, !1, "", Ch);
    return n._reactRootContainer = k, n[ml] = k.current, yu(n.nodeType === 8 ? n.parentNode : n), Qo(function() {
      yf(r, k, l, u);
    }), k;
  }
  function Gs(n, r, l, u, c) {
    var d = l._reactRootContainer;
    if (d) {
      var m = d;
      if (typeof c == "function") {
        var _ = c;
        c = function() {
          var k = gf(m);
          _.call(k);
        };
      }
      yf(r, m, n, c);
    } else m = ky(l, r, n, c, u);
    return gf(m);
  }
  zt = function(n) {
    switch (n.tag) {
      case 3:
        var r = n.stateNode;
        if (r.current.memoizedState.isDehydrated) {
          var l = yt(r.pendingLanes);
          l !== 0 && (ga(r, l | 1), Da(r, ft()), (Qt & 6) === 0 && (Ou = ft() + 500, Yi()));
        }
        break;
      case 13:
        Qo(function() {
          var u = Ba(n, 1);
          if (u !== null) {
            var c = pr();
            ia(u, n, 1, c);
          }
        }), Sf(n, 1);
    }
  }, So = function(n) {
    if (n.tag === 13) {
      var r = Ba(n, 134217728);
      if (r !== null) {
        var l = pr();
        ia(r, n, 134217728, l);
      }
      Sf(n, 134217728);
    }
  }, mr = function(n) {
    if (n.tag === 13) {
      var r = Zi(n), l = Ba(n, r);
      if (l !== null) {
        var u = pr();
        ia(l, n, r, u);
      }
      Sf(n, r);
    }
  }, tt = function() {
    return Vt;
  }, Ui = function(n, r) {
    var l = Vt;
    try {
      return Vt = n, r();
    } finally {
      Vt = l;
    }
  }, It = function(n, r, l) {
    switch (r) {
      case "input":
        if (Fn(n, l), r = l.name, l.type === "radio" && r != null) {
          for (l = n; l.parentNode; ) l = l.parentNode;
          for (l = l.querySelectorAll("input[name=" + JSON.stringify("" + r) + '][type="radio"]'), r = 0; r < l.length; r++) {
            var u = l[r];
            if (u !== n && u.form === n.form) {
              var c = Pn(u);
              if (!c) throw Error(E(90));
              Er(u), Fn(u, c);
            }
          }
        }
        break;
      case "textarea":
        sn(n, l);
        break;
      case "select":
        r = l.value, r != null && Ye(n, !!l.multiple, r, !1);
    }
  }, sl = Kd, Aa = Qo;
  var Dy = { usingClientEntryPoint: !1, Events: [Pe, ki, Pn, Za, ul, Kd] }, qs = { findFiberByHostInstance: Do, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, bh = { bundleType: qs.bundleType, version: qs.version, rendererPackageName: qs.rendererPackageName, rendererConfig: qs.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: Et.ReactCurrentDispatcher, findHostInstanceByFiber: function(n) {
    return n = Rt(n), n === null ? null : n.stateNode;
  }, findFiberByHostInstance: qs.findFiberByHostInstance || xh, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var io = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!io.isDisabled && io.supportsFiber) try {
      Ei = io.inject(bh), zr = io;
    } catch {
    }
  }
  return Si.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Dy, Si.createPortal = function(n, r) {
    var l = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!ap(r)) throw Error(E(200));
    return wy(n, r, null, l);
  }, Si.createRoot = function(n, r) {
    if (!ap(n)) throw Error(E(299));
    var l = !1, u = "", c = qo;
    return r != null && (r.unstable_strictMode === !0 && (l = !0), r.identifierPrefix !== void 0 && (u = r.identifierPrefix), r.onRecoverableError !== void 0 && (c = r.onRecoverableError)), r = mf(n, 1, !1, null, null, l, !1, u, c), n[ml] = r.current, yu(n.nodeType === 8 ? n.parentNode : n), new rp(r);
  }, Si.findDOMNode = function(n) {
    if (n == null) return null;
    if (n.nodeType === 1) return n;
    var r = n._reactInternals;
    if (r === void 0)
      throw typeof n.render == "function" ? Error(E(188)) : (n = Object.keys(n).join(","), Error(E(268, n)));
    return n = Rt(r), n = n === null ? null : n.stateNode, n;
  }, Si.flushSync = function(n) {
    return Qo(n);
  }, Si.hydrate = function(n, r, l) {
    if (!Cf(r)) throw Error(E(200));
    return Gs(null, n, r, !0, l);
  }, Si.hydrateRoot = function(n, r, l) {
    if (!ap(n)) throw Error(E(405));
    var u = l != null && l.hydratedSources || null, c = !1, d = "", m = qo;
    if (l != null && (l.unstable_strictMode === !0 && (c = !0), l.identifierPrefix !== void 0 && (d = l.identifierPrefix), l.onRecoverableError !== void 0 && (m = l.onRecoverableError)), r = Sh(r, null, n, 1, l ?? null, c, !1, d, m), n[ml] = r.current, yu(n), u) for (n = 0; n < u.length; n++) l = u[n], c = l._getVersion, c = c(l._source), r.mutableSourceEagerHydrationData == null ? r.mutableSourceEagerHydrationData = [l, c] : r.mutableSourceEagerHydrationData.push(
      l,
      c
    );
    return new xf(r);
  }, Si.render = function(n, r, l) {
    if (!Cf(r)) throw Error(E(200));
    return Gs(null, n, r, !1, l);
  }, Si.unmountComponentAtNode = function(n) {
    if (!Cf(n)) throw Error(E(40));
    return n._reactRootContainer ? (Qo(function() {
      Gs(null, null, n, !1, function() {
        n._reactRootContainer = null, n[ml] = null;
      });
    }), !0) : !1;
  }, Si.unstable_batchedUpdates = Kd, Si.unstable_renderSubtreeIntoContainer = function(n, r, l, u) {
    if (!Cf(l)) throw Error(E(200));
    if (n == null || n._reactInternals === void 0) throw Error(E(38));
    return Gs(n, r, l, !1, u);
  }, Si.version = "18.3.1-next-f1338f8080-20240426", Si;
}
var xi = {};
/**
 * @license React
 * react-dom.development.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var mE;
function Tk() {
  return mE || (mE = 1, process.env.NODE_ENV !== "production" && (function() {
    typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(new Error());
    var b = uv(), C = RE(), E = b.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, K = !1;
    function L(e) {
      K = e;
    }
    function X(e) {
      if (!K) {
        for (var t = arguments.length, a = new Array(t > 1 ? t - 1 : 0), i = 1; i < t; i++)
          a[i - 1] = arguments[i];
        xe("warn", e, a);
      }
    }
    function g(e) {
      if (!K) {
        for (var t = arguments.length, a = new Array(t > 1 ? t - 1 : 0), i = 1; i < t; i++)
          a[i - 1] = arguments[i];
        xe("error", e, a);
      }
    }
    function xe(e, t, a) {
      {
        var i = E.ReactDebugCurrentFrame, o = i.getStackAddendum();
        o !== "" && (t += "%s", a = a.concat([o]));
        var s = a.map(function(f) {
          return String(f);
        });
        s.unshift("Warning: " + t), Function.prototype.apply.call(console[e], console, s);
      }
    }
    var ie = 0, fe = 1, Ge = 2, ne = 3, Te = 4, se = 5, Me = 6, Xe = 7, Ze = 8, lt = 9, gt = 10, et = 11, Et = 12, ze = 13, st = 14, $e = 15, _t = 16, Xt = 17, ln = 18, on = 19, Ft = 21, de = 22, Lt = 23, Ht = 24, Bt = 25, Se = !0, le = !1, Oe = !1, pe = !1, j = !1, Q = !0, Je = !0, Ue = !0, vt = !0, St = /* @__PURE__ */ new Set(), rt = {}, xt = {};
    function at(e, t) {
      un(e, t), un(e + "Capture", t);
    }
    function un(e, t) {
      rt[e] && g("EventRegistry: More than one plugin attempted to publish the same registration name, `%s`.", e), rt[e] = t;
      {
        var a = e.toLowerCase();
        xt[a] = e, e === "onDoubleClick" && (xt.ondblclick = e);
      }
      for (var i = 0; i < t.length; i++)
        St.add(t[i]);
    }
    var In = typeof window < "u" && typeof window.document < "u" && typeof window.document.createElement < "u", Er = Object.prototype.hasOwnProperty;
    function jn(e) {
      {
        var t = typeof Symbol == "function" && Symbol.toStringTag, a = t && e[Symbol.toStringTag] || e.constructor.name || "Object";
        return a;
      }
    }
    function nr(e) {
      try {
        return Yn(e), !1;
      } catch {
        return !0;
      }
    }
    function Yn(e) {
      return "" + e;
    }
    function Ln(e, t) {
      if (nr(e))
        return g("The provided `%s` attribute is an unsupported type %s. This value must be coerced to a string before before using it here.", t, jn(e)), Yn(e);
    }
    function Fn(e) {
      if (nr(e))
        return g("The provided key is an unsupported type %s. This value must be coerced to a string before before using it here.", jn(e)), Yn(e);
    }
    function za(e, t) {
      if (nr(e))
        return g("The provided `%s` prop is an unsupported type %s. This value must be coerced to a string before before using it here.", t, jn(e)), Yn(e);
    }
    function jr(e, t) {
      if (nr(e))
        return g("The provided `%s` CSS property is an unsupported type %s. This value must be coerced to a string before before using it here.", t, jn(e)), Yn(e);
    }
    function Qn(e) {
      if (nr(e))
        return g("The provided HTML markup uses a value of unsupported type %s. This value must be coerced to a string before before using it here.", jn(e)), Yn(e);
    }
    function Ye(e) {
      if (nr(e))
        return g("Form field values (value, checked, defaultValue, or defaultChecked props) must be strings, not %s. This value must be coerced to a string before before using it here.", jn(e)), Yn(e);
    }
    var Gn = 0, mt = 1, sn = 2, vn = 3, _r = 4, Tr = 5, Lr = 6, Zr = ":A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD", ce = Zr + "\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040", je = new RegExp("^[" + Zr + "][" + ce + "]*$"), Ct = {}, Pt = {};
    function hn(e) {
      return Er.call(Pt, e) ? !0 : Er.call(Ct, e) ? !1 : je.test(e) ? (Pt[e] = !0, !0) : (Ct[e] = !0, g("Invalid attribute name: `%s`", e), !1);
    }
    function Rn(e, t, a) {
      return t !== null ? t.type === Gn : a ? !1 : e.length > 2 && (e[0] === "o" || e[0] === "O") && (e[1] === "n" || e[1] === "N");
    }
    function mn(e, t, a, i) {
      if (a !== null && a.type === Gn)
        return !1;
      switch (typeof t) {
        case "function":
        // $FlowIssue symbol is perfectly valid here
        case "symbol":
          return !0;
        case "boolean": {
          if (i)
            return !1;
          if (a !== null)
            return !a.acceptsBooleans;
          var o = e.toLowerCase().slice(0, 5);
          return o !== "data-" && o !== "aria-";
        }
        default:
          return !1;
      }
    }
    function rr(e, t, a, i) {
      if (t === null || typeof t > "u" || mn(e, t, a, i))
        return !0;
      if (i)
        return !1;
      if (a !== null)
        switch (a.type) {
          case vn:
            return !t;
          case _r:
            return t === !1;
          case Tr:
            return isNaN(t);
          case Lr:
            return isNaN(t) || t < 1;
        }
      return !1;
    }
    function yn(e) {
      return It.hasOwnProperty(e) ? It[e] : null;
    }
    function cn(e, t, a, i, o, s, f) {
      this.acceptsBooleans = t === sn || t === vn || t === _r, this.attributeName = i, this.attributeNamespace = o, this.mustUseProperty = a, this.propertyName = e, this.type = t, this.sanitizeURL = s, this.removeEmptyString = f;
    }
    var It = {}, qn = [
      "children",
      "dangerouslySetInnerHTML",
      // TODO: This prevents the assignment of defaultValue to regular
      // elements (not just inputs). Now that ReactDOMInput assigns to the
      // defaultValue property -- do we need this?
      "defaultValue",
      "defaultChecked",
      "innerHTML",
      "suppressContentEditableWarning",
      "suppressHydrationWarning",
      "style"
    ];
    qn.forEach(function(e) {
      It[e] = new cn(
        e,
        Gn,
        !1,
        // mustUseProperty
        e,
        // attributeName
        null,
        // attributeNamespace
        !1,
        // sanitizeURL
        !1
      );
    }), [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
      var t = e[0], a = e[1];
      It[t] = new cn(
        t,
        mt,
        !1,
        // mustUseProperty
        a,
        // attributeName
        null,
        // attributeNamespace
        !1,
        // sanitizeURL
        !1
      );
    }), ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
      It[e] = new cn(
        e,
        sn,
        !1,
        // mustUseProperty
        e.toLowerCase(),
        // attributeName
        null,
        // attributeNamespace
        !1,
        // sanitizeURL
        !1
      );
    }), ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
      It[e] = new cn(
        e,
        sn,
        !1,
        // mustUseProperty
        e,
        // attributeName
        null,
        // attributeNamespace
        !1,
        // sanitizeURL
        !1
      );
    }), [
      "allowFullScreen",
      "async",
      // Note: there is a special case that prevents it from being written to the DOM
      // on the client side because the browsers are inconsistent. Instead we call focus().
      "autoFocus",
      "autoPlay",
      "controls",
      "default",
      "defer",
      "disabled",
      "disablePictureInPicture",
      "disableRemotePlayback",
      "formNoValidate",
      "hidden",
      "loop",
      "noModule",
      "noValidate",
      "open",
      "playsInline",
      "readOnly",
      "required",
      "reversed",
      "scoped",
      "seamless",
      // Microdata
      "itemScope"
    ].forEach(function(e) {
      It[e] = new cn(
        e,
        vn,
        !1,
        // mustUseProperty
        e.toLowerCase(),
        // attributeName
        null,
        // attributeNamespace
        !1,
        // sanitizeURL
        !1
      );
    }), [
      "checked",
      // Note: `option.selected` is not updated if `select.multiple` is
      // disabled with `removeAttribute`. We have special logic for handling this.
      "multiple",
      "muted",
      "selected"
      // NOTE: if you add a camelCased prop to this list,
      // you'll need to set attributeName to name.toLowerCase()
      // instead in the assignment below.
    ].forEach(function(e) {
      It[e] = new cn(
        e,
        vn,
        !0,
        // mustUseProperty
        e,
        // attributeName
        null,
        // attributeNamespace
        !1,
        // sanitizeURL
        !1
      );
    }), [
      "capture",
      "download"
      // NOTE: if you add a camelCased prop to this list,
      // you'll need to set attributeName to name.toLowerCase()
      // instead in the assignment below.
    ].forEach(function(e) {
      It[e] = new cn(
        e,
        _r,
        !1,
        // mustUseProperty
        e,
        // attributeName
        null,
        // attributeNamespace
        !1,
        // sanitizeURL
        !1
      );
    }), [
      "cols",
      "rows",
      "size",
      "span"
      // NOTE: if you add a camelCased prop to this list,
      // you'll need to set attributeName to name.toLowerCase()
      // instead in the assignment below.
    ].forEach(function(e) {
      It[e] = new cn(
        e,
        Lr,
        !1,
        // mustUseProperty
        e,
        // attributeName
        null,
        // attributeNamespace
        !1,
        // sanitizeURL
        !1
      );
    }), ["rowSpan", "start"].forEach(function(e) {
      It[e] = new cn(
        e,
        Tr,
        !1,
        // mustUseProperty
        e.toLowerCase(),
        // attributeName
        null,
        // attributeNamespace
        !1,
        // sanitizeURL
        !1
      );
    });
    var Mn = /[\-\:]([a-z])/g, Gr = function(e) {
      return e[1].toUpperCase();
    };
    [
      "accent-height",
      "alignment-baseline",
      "arabic-form",
      "baseline-shift",
      "cap-height",
      "clip-path",
      "clip-rule",
      "color-interpolation",
      "color-interpolation-filters",
      "color-profile",
      "color-rendering",
      "dominant-baseline",
      "enable-background",
      "fill-opacity",
      "fill-rule",
      "flood-color",
      "flood-opacity",
      "font-family",
      "font-size",
      "font-size-adjust",
      "font-stretch",
      "font-style",
      "font-variant",
      "font-weight",
      "glyph-name",
      "glyph-orientation-horizontal",
      "glyph-orientation-vertical",
      "horiz-adv-x",
      "horiz-origin-x",
      "image-rendering",
      "letter-spacing",
      "lighting-color",
      "marker-end",
      "marker-mid",
      "marker-start",
      "overline-position",
      "overline-thickness",
      "paint-order",
      "panose-1",
      "pointer-events",
      "rendering-intent",
      "shape-rendering",
      "stop-color",
      "stop-opacity",
      "strikethrough-position",
      "strikethrough-thickness",
      "stroke-dasharray",
      "stroke-dashoffset",
      "stroke-linecap",
      "stroke-linejoin",
      "stroke-miterlimit",
      "stroke-opacity",
      "stroke-width",
      "text-anchor",
      "text-decoration",
      "text-rendering",
      "underline-position",
      "underline-thickness",
      "unicode-bidi",
      "unicode-range",
      "units-per-em",
      "v-alphabetic",
      "v-hanging",
      "v-ideographic",
      "v-mathematical",
      "vector-effect",
      "vert-adv-y",
      "vert-origin-x",
      "vert-origin-y",
      "word-spacing",
      "writing-mode",
      "xmlns:xlink",
      "x-height"
      // NOTE: if you add a camelCased prop to this list,
      // you'll need to set attributeName to name.toLowerCase()
      // instead in the assignment below.
    ].forEach(function(e) {
      var t = e.replace(Mn, Gr);
      It[t] = new cn(
        t,
        mt,
        !1,
        // mustUseProperty
        e,
        null,
        // attributeNamespace
        !1,
        // sanitizeURL
        !1
      );
    }), [
      "xlink:actuate",
      "xlink:arcrole",
      "xlink:role",
      "xlink:show",
      "xlink:title",
      "xlink:type"
      // NOTE: if you add a camelCased prop to this list,
      // you'll need to set attributeName to name.toLowerCase()
      // instead in the assignment below.
    ].forEach(function(e) {
      var t = e.replace(Mn, Gr);
      It[t] = new cn(
        t,
        mt,
        !1,
        // mustUseProperty
        e,
        "http://www.w3.org/1999/xlink",
        !1,
        // sanitizeURL
        !1
      );
    }), [
      "xml:base",
      "xml:lang",
      "xml:space"
      // NOTE: if you add a camelCased prop to this list,
      // you'll need to set attributeName to name.toLowerCase()
      // instead in the assignment below.
    ].forEach(function(e) {
      var t = e.replace(Mn, Gr);
      It[t] = new cn(
        t,
        mt,
        !1,
        // mustUseProperty
        e,
        "http://www.w3.org/XML/1998/namespace",
        !1,
        // sanitizeURL
        !1
      );
    }), ["tabIndex", "crossOrigin"].forEach(function(e) {
      It[e] = new cn(
        e,
        mt,
        !1,
        // mustUseProperty
        e.toLowerCase(),
        // attributeName
        null,
        // attributeNamespace
        !1,
        // sanitizeURL
        !1
      );
    });
    var Za = "xlinkHref";
    It[Za] = new cn(
      "xlinkHref",
      mt,
      !1,
      // mustUseProperty
      "xlink:href",
      "http://www.w3.org/1999/xlink",
      !0,
      // sanitizeURL
      !1
    ), ["src", "href", "action", "formAction"].forEach(function(e) {
      It[e] = new cn(
        e,
        mt,
        !1,
        // mustUseProperty
        e.toLowerCase(),
        // attributeName
        null,
        // attributeNamespace
        !0,
        // sanitizeURL
        !0
      );
    });
    var ul = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*\:/i, sl = !1;
    function Aa(e) {
      !sl && ul.test(e) && (sl = !0, g("A future version of React will block javascript: URLs as a security precaution. Use event handlers instead if you can. If you need to generate unsafe HTML try using dangerouslySetInnerHTML instead. React was passed %s.", JSON.stringify(e)));
    }
    function ei(e, t, a, i) {
      if (i.mustUseProperty) {
        var o = i.propertyName;
        return e[o];
      } else {
        Ln(a, t), i.sanitizeURL && Aa("" + a);
        var s = i.attributeName, f = null;
        if (i.type === _r) {
          if (e.hasAttribute(s)) {
            var p = e.getAttribute(s);
            return p === "" ? !0 : rr(t, a, i, !1) ? p : p === "" + a ? a : p;
          }
        } else if (e.hasAttribute(s)) {
          if (rr(t, a, i, !1))
            return e.getAttribute(s);
          if (i.type === vn)
            return a;
          f = e.getAttribute(s);
        }
        return rr(t, a, i, !1) ? f === null ? a : f : f === "" + a ? a : f;
      }
    }
    function Ci(e, t, a, i) {
      {
        if (!hn(t))
          return;
        if (!e.hasAttribute(t))
          return a === void 0 ? void 0 : null;
        var o = e.getAttribute(t);
        return Ln(a, t), o === "" + a ? a : o;
      }
    }
    function Mr(e, t, a, i) {
      var o = yn(t);
      if (!Rn(t, o, i)) {
        if (rr(t, a, o, i) && (a = null), i || o === null) {
          if (hn(t)) {
            var s = t;
            a === null ? e.removeAttribute(s) : (Ln(a, t), e.setAttribute(s, "" + a));
          }
          return;
        }
        var f = o.mustUseProperty;
        if (f) {
          var p = o.propertyName;
          if (a === null) {
            var v = o.type;
            e[p] = v === vn ? !1 : "";
          } else
            e[p] = a;
          return;
        }
        var y = o.attributeName, x = o.attributeNamespace;
        if (a === null)
          e.removeAttribute(y);
        else {
          var O = o.type, D;
          O === vn || O === _r && a === !0 ? D = "" : (Ln(a, y), D = "" + a, o.sanitizeURL && Aa(D.toString())), x ? e.setAttributeNS(x, y, D) : e.setAttribute(y, D);
        }
      }
    }
    var Rr = Symbol.for("react.element"), ar = Symbol.for("react.portal"), ha = Symbol.for("react.fragment"), Ua = Symbol.for("react.strict_mode"), zn = Symbol.for("react.profiler"), hr = Symbol.for("react.provider"), R = Symbol.for("react.context"), G = Symbol.for("react.forward_ref"), oe = Symbol.for("react.suspense"), Ce = Symbol.for("react.suspense_list"), ct = Symbol.for("react.memo"), ot = Symbol.for("react.lazy"), kt = Symbol.for("react.scope"), Tt = Symbol.for("react.debug_trace_mode"), Rt = Symbol.for("react.offscreen"), gn = Symbol.for("react.legacy_hidden"), Yt = Symbol.for("react.cache"), ir = Symbol.for("react.tracing_marker"), Fa = Symbol.iterator, Ha = "@@iterator";
    function ft(e) {
      if (e === null || typeof e != "object")
        return null;
      var t = Fa && e[Fa] || e[Ha];
      return typeof t == "function" ? t : null;
    }
    var dt = Object.assign, ma = 0, cl, Ai, bi, fl, Ei, zr, w;
    function B() {
    }
    B.__reactDisabledLog = !0;
    function F() {
      {
        if (ma === 0) {
          cl = console.log, Ai = console.info, bi = console.warn, fl = console.error, Ei = console.group, zr = console.groupCollapsed, w = console.groupEnd;
          var e = {
            configurable: !0,
            enumerable: !0,
            value: B,
            writable: !0
          };
          Object.defineProperties(console, {
            info: e,
            log: e,
            warn: e,
            error: e,
            group: e,
            groupCollapsed: e,
            groupEnd: e
          });
        }
        ma++;
      }
    }
    function we() {
      {
        if (ma--, ma === 0) {
          var e = {
            configurable: !0,
            enumerable: !0,
            writable: !0
          };
          Object.defineProperties(console, {
            log: dt({}, e, {
              value: cl
            }),
            info: dt({}, e, {
              value: Ai
            }),
            warn: dt({}, e, {
              value: bi
            }),
            error: dt({}, e, {
              value: fl
            }),
            group: dt({}, e, {
              value: Ei
            }),
            groupCollapsed: dt({}, e, {
              value: zr
            }),
            groupEnd: dt({}, e, {
              value: w
            })
          });
        }
        ma < 0 && g("disabledDepth fell below zero. This is a bug in React. Please file an issue.");
      }
    }
    var He = E.ReactCurrentDispatcher, Ot;
    function Mt(e, t, a) {
      {
        if (Ot === void 0)
          try {
            throw Error();
          } catch (o) {
            var i = o.stack.trim().match(/\n( *(at )?)/);
            Ot = i && i[1] || "";
          }
        return `
` + Ot + e;
      }
    }
    var yt = !1, We;
    {
      var wt = typeof WeakMap == "function" ? WeakMap : Map;
      We = new wt();
    }
    function At(e, t) {
      if (!e || yt)
        return "";
      {
        var a = We.get(e);
        if (a !== void 0)
          return a;
      }
      var i;
      yt = !0;
      var o = Error.prepareStackTrace;
      Error.prepareStackTrace = void 0;
      var s;
      s = He.current, He.current = null, F();
      try {
        if (t) {
          var f = function() {
            throw Error();
          };
          if (Object.defineProperty(f.prototype, "props", {
            set: function() {
              throw Error();
            }
          }), typeof Reflect == "object" && Reflect.construct) {
            try {
              Reflect.construct(f, []);
            } catch ($) {
              i = $;
            }
            Reflect.construct(e, [], f);
          } else {
            try {
              f.call();
            } catch ($) {
              i = $;
            }
            e.call(f.prototype);
          }
        } else {
          try {
            throw Error();
          } catch ($) {
            i = $;
          }
          e();
        }
      } catch ($) {
        if ($ && i && typeof $.stack == "string") {
          for (var p = $.stack.split(`
`), v = i.stack.split(`
`), y = p.length - 1, x = v.length - 1; y >= 1 && x >= 0 && p[y] !== v[x]; )
            x--;
          for (; y >= 1 && x >= 0; y--, x--)
            if (p[y] !== v[x]) {
              if (y !== 1 || x !== 1)
                do
                  if (y--, x--, x < 0 || p[y] !== v[x]) {
                    var O = `
` + p[y].replace(" at new ", " at ");
                    return e.displayName && O.includes("<anonymous>") && (O = O.replace("<anonymous>", e.displayName)), typeof e == "function" && We.set(e, O), O;
                  }
                while (y >= 1 && x >= 0);
              break;
            }
        }
      } finally {
        yt = !1, He.current = s, we(), Error.prepareStackTrace = o;
      }
      var D = e ? e.displayName || e.name : "", H = D ? Mt(D) : "";
      return typeof e == "function" && We.set(e, H), H;
    }
    function fn(e, t, a) {
      return At(e, !0);
    }
    function Dn(e, t, a) {
      return At(e, !1);
    }
    function Pa(e) {
      var t = e.prototype;
      return !!(t && t.isReactComponent);
    }
    function ya(e, t, a) {
      if (e == null)
        return "";
      if (typeof e == "function")
        return At(e, Pa(e));
      if (typeof e == "string")
        return Mt(e);
      switch (e) {
        case oe:
          return Mt("Suspense");
        case Ce:
          return Mt("SuspenseList");
      }
      if (typeof e == "object")
        switch (e.$$typeof) {
          case G:
            return Dn(e.render);
          case ct:
            return ya(e.type, t, a);
          case ot: {
            var i = e, o = i._payload, s = i._init;
            try {
              return ya(s(o), t, a);
            } catch {
            }
          }
        }
      return "";
    }
    function go(e) {
      switch (e._debugOwner && e._debugOwner.type, e._debugSource, e.tag) {
        case se:
          return Mt(e.type);
        case _t:
          return Mt("Lazy");
        case ze:
          return Mt("Suspense");
        case on:
          return Mt("SuspenseList");
        case ie:
        case Ge:
        case $e:
          return Dn(e.type);
        case et:
          return Dn(e.type.render);
        case fe:
          return fn(e.type);
        default:
          return "";
      }
    }
    function ga(e) {
      try {
        var t = "", a = e;
        do
          t += go(a), a = a.return;
        while (a);
        return t;
      } catch (i) {
        return `
Error generating stack: ` + i.message + `
` + i.stack;
      }
    }
    function Vt(e, t, a) {
      var i = e.displayName;
      if (i)
        return i;
      var o = t.displayName || t.name || "";
      return o !== "" ? a + "(" + o + ")" : a;
    }
    function _i(e) {
      return e.displayName || "Context";
    }
    function zt(e) {
      if (e == null)
        return null;
      if (typeof e.tag == "number" && g("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."), typeof e == "function")
        return e.displayName || e.name || null;
      if (typeof e == "string")
        return e;
      switch (e) {
        case ha:
          return "Fragment";
        case ar:
          return "Portal";
        case zn:
          return "Profiler";
        case Ua:
          return "StrictMode";
        case oe:
          return "Suspense";
        case Ce:
          return "SuspenseList";
      }
      if (typeof e == "object")
        switch (e.$$typeof) {
          case R:
            var t = e;
            return _i(t) + ".Consumer";
          case hr:
            var a = e;
            return _i(a._context) + ".Provider";
          case G:
            return Vt(e, e.render, "ForwardRef");
          case ct:
            var i = e.displayName || null;
            return i !== null ? i : zt(e.type) || "Memo";
          case ot: {
            var o = e, s = o._payload, f = o._init;
            try {
              return zt(f(s));
            } catch {
              return null;
            }
          }
        }
      return null;
    }
    function So(e, t, a) {
      var i = t.displayName || t.name || "";
      return e.displayName || (i !== "" ? a + "(" + i + ")" : a);
    }
    function mr(e) {
      return e.displayName || "Context";
    }
    function tt(e) {
      var t = e.tag, a = e.type;
      switch (t) {
        case Ht:
          return "Cache";
        case lt:
          var i = a;
          return mr(i) + ".Consumer";
        case gt:
          var o = a;
          return mr(o._context) + ".Provider";
        case ln:
          return "DehydratedFragment";
        case et:
          return So(a, a.render, "ForwardRef");
        case Xe:
          return "Fragment";
        case se:
          return a;
        case Te:
          return "Portal";
        case ne:
          return "Root";
        case Me:
          return "Text";
        case _t:
          return zt(a);
        case Ze:
          return a === Ua ? "StrictMode" : "Mode";
        case de:
          return "Offscreen";
        case Et:
          return "Profiler";
        case Ft:
          return "Scope";
        case ze:
          return "Suspense";
        case on:
          return "SuspenseList";
        case Bt:
          return "TracingMarker";
        // The display name for this tags come from the user-provided type:
        case fe:
        case ie:
        case Xt:
        case Ge:
        case st:
        case $e:
          if (typeof a == "function")
            return a.displayName || a.name || null;
          if (typeof a == "string")
            return a;
          break;
      }
      return null;
    }
    var Ui = E.ReactDebugCurrentFrame, yr = null, Fi = !1;
    function ea() {
      {
        if (yr === null)
          return null;
        var e = yr._debugOwner;
        if (e !== null && typeof e < "u")
          return tt(e);
      }
      return null;
    }
    function Hi() {
      return yr === null ? "" : ga(yr);
    }
    function Nn() {
      Ui.getCurrentStack = null, yr = null, Fi = !1;
    }
    function Sn(e) {
      Ui.getCurrentStack = e === null ? null : Hi, yr = e, Fi = !1;
    }
    function Ul() {
      return yr;
    }
    function gr(e) {
      Fi = e;
    }
    function ta(e) {
      return "" + e;
    }
    function ti(e) {
      switch (typeof e) {
        case "boolean":
        case "number":
        case "string":
        case "undefined":
          return e;
        case "object":
          return Ye(e), e;
        default:
          return "";
      }
    }
    var xo = {
      button: !0,
      checkbox: !0,
      image: !0,
      hidden: !0,
      radio: !0,
      reset: !0,
      submit: !0
    };
    function ts(e, t) {
      xo[t.type] || t.onChange || t.onInput || t.readOnly || t.disabled || t.value == null || g("You provided a `value` prop to a form field without an `onChange` handler. This will render a read-only field. If the field should be mutable use `defaultValue`. Otherwise, set either `onChange` or `readOnly`."), t.onChange || t.readOnly || t.disabled || t.checked == null || g("You provided a `checked` prop to a form field without an `onChange` handler. This will render a read-only field. If the field should be mutable use `defaultChecked`. Otherwise, set either `onChange` or `readOnly`.");
    }
    function ns(e) {
      var t = e.type, a = e.nodeName;
      return a && a.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
    }
    function Fl(e) {
      return e._valueTracker;
    }
    function Co(e) {
      e._valueTracker = null;
    }
    function ed(e) {
      var t = "";
      return e && (ns(e) ? t = e.checked ? "true" : "false" : t = e.value), t;
    }
    function ni(e) {
      var t = ns(e) ? "checked" : "value", a = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
      Ye(e[t]);
      var i = "" + e[t];
      if (!(e.hasOwnProperty(t) || typeof a > "u" || typeof a.get != "function" || typeof a.set != "function")) {
        var o = a.get, s = a.set;
        Object.defineProperty(e, t, {
          configurable: !0,
          get: function() {
            return o.call(this);
          },
          set: function(p) {
            Ye(p), i = "" + p, s.call(this, p);
          }
        }), Object.defineProperty(e, t, {
          enumerable: a.enumerable
        });
        var f = {
          getValue: function() {
            return i;
          },
          setValue: function(p) {
            Ye(p), i = "" + p;
          },
          stopTracking: function() {
            Co(e), delete e[t];
          }
        };
        return f;
      }
    }
    function Ti(e) {
      Fl(e) || (e._valueTracker = ni(e));
    }
    function Pi(e) {
      if (!e)
        return !1;
      var t = Fl(e);
      if (!t)
        return !0;
      var a = t.getValue(), i = ed(e);
      return i !== a ? (t.setValue(i), !0) : !1;
    }
    function ri(e) {
      if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u")
        return null;
      try {
        return e.activeElement || e.body;
      } catch {
        return e.body;
      }
    }
    var su = !1, cu = !1, Hl = !1, bo = !1;
    function fu(e) {
      var t = e.type === "checkbox" || e.type === "radio";
      return t ? e.checked != null : e.value != null;
    }
    function du(e, t) {
      var a = e, i = t.checked, o = dt({}, t, {
        defaultChecked: void 0,
        defaultValue: void 0,
        value: void 0,
        checked: i ?? a._wrapperState.initialChecked
      });
      return o;
    }
    function Ri(e, t) {
      ts("input", t), t.checked !== void 0 && t.defaultChecked !== void 0 && !cu && (g("%s contains an input of type %s with both checked and defaultChecked props. Input elements must be either controlled or uncontrolled (specify either the checked prop, or the defaultChecked prop, but not both). Decide between using a controlled or uncontrolled input element and remove one of these props. More info: https://reactjs.org/link/controlled-components", ea() || "A component", t.type), cu = !0), t.value !== void 0 && t.defaultValue !== void 0 && !su && (g("%s contains an input of type %s with both value and defaultValue props. Input elements must be either controlled or uncontrolled (specify either the value prop, or the defaultValue prop, but not both). Decide between using a controlled or uncontrolled input element and remove one of these props. More info: https://reactjs.org/link/controlled-components", ea() || "A component", t.type), su = !0);
      var a = e, i = t.defaultValue == null ? "" : t.defaultValue;
      a._wrapperState = {
        initialChecked: t.checked != null ? t.checked : t.defaultChecked,
        initialValue: ti(t.value != null ? t.value : i),
        controlled: fu(t)
      };
    }
    function h(e, t) {
      var a = e, i = t.checked;
      i != null && Mr(a, "checked", i, !1);
    }
    function T(e, t) {
      var a = e;
      {
        var i = fu(t);
        !a._wrapperState.controlled && i && !bo && (g("A component is changing an uncontrolled input to be controlled. This is likely caused by the value changing from undefined to a defined value, which should not happen. Decide between using a controlled or uncontrolled input element for the lifetime of the component. More info: https://reactjs.org/link/controlled-components"), bo = !0), a._wrapperState.controlled && !i && !Hl && (g("A component is changing a controlled input to be uncontrolled. This is likely caused by the value changing from a defined to undefined, which should not happen. Decide between using a controlled or uncontrolled input element for the lifetime of the component. More info: https://reactjs.org/link/controlled-components"), Hl = !0);
      }
      h(e, t);
      var o = ti(t.value), s = t.type;
      if (o != null)
        s === "number" ? (o === 0 && a.value === "" || // We explicitly want to coerce to number here if possible.
        // eslint-disable-next-line
        a.value != o) && (a.value = ta(o)) : a.value !== ta(o) && (a.value = ta(o));
      else if (s === "submit" || s === "reset") {
        a.removeAttribute("value");
        return;
      }
      t.hasOwnProperty("value") ? Be(a, t.type, o) : t.hasOwnProperty("defaultValue") && Be(a, t.type, ti(t.defaultValue)), t.checked == null && t.defaultChecked != null && (a.defaultChecked = !!t.defaultChecked);
    }
    function P(e, t, a) {
      var i = e;
      if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
        var o = t.type, s = o === "submit" || o === "reset";
        if (s && (t.value === void 0 || t.value === null))
          return;
        var f = ta(i._wrapperState.initialValue);
        a || f !== i.value && (i.value = f), i.defaultValue = f;
      }
      var p = i.name;
      p !== "" && (i.name = ""), i.defaultChecked = !i.defaultChecked, i.defaultChecked = !!i._wrapperState.initialChecked, p !== "" && (i.name = p);
    }
    function I(e, t) {
      var a = e;
      T(a, t), ue(a, t);
    }
    function ue(e, t) {
      var a = t.name;
      if (t.type === "radio" && a != null) {
        for (var i = e; i.parentNode; )
          i = i.parentNode;
        Ln(a, "name");
        for (var o = i.querySelectorAll("input[name=" + JSON.stringify("" + a) + '][type="radio"]'), s = 0; s < o.length; s++) {
          var f = o[s];
          if (!(f === e || f.form !== e.form)) {
            var p = Ph(f);
            if (!p)
              throw new Error("ReactDOMInput: Mixing React and non-React radio inputs with the same `name` is not supported.");
            Pi(f), T(f, p);
          }
        }
      }
    }
    function Be(e, t, a) {
      // Focused number inputs synchronize on blur. See ChangeEventPlugin.js
      (t !== "number" || ri(e.ownerDocument) !== e) && (a == null ? e.defaultValue = ta(e._wrapperState.initialValue) : e.defaultValue !== ta(a) && (e.defaultValue = ta(a)));
    }
    var he = !1, qe = !1, jt = !1;
    function Kt(e, t) {
      t.value == null && (typeof t.children == "object" && t.children !== null ? b.Children.forEach(t.children, function(a) {
        a != null && (typeof a == "string" || typeof a == "number" || qe || (qe = !0, g("Cannot infer the option value of complex children. Pass a `value` prop or use a plain string as children to <option>.")));
      }) : t.dangerouslySetInnerHTML != null && (jt || (jt = !0, g("Pass a `value` prop if you set dangerouslyInnerHTML so React knows which value should be selected.")))), t.selected != null && !he && (g("Use the `defaultValue` or `value` props on <select> instead of setting `selected` on <option>."), he = !0);
    }
    function wn(e, t) {
      t.value != null && e.setAttribute("value", ta(ti(t.value)));
    }
    var xn = Array.isArray;
    function Dt(e) {
      return xn(e);
    }
    var Cn;
    Cn = !1;
    function Hn() {
      var e = ea();
      return e ? `

Check the render method of \`` + e + "`." : "";
    }
    var Pl = ["value", "defaultValue"];
    function rs(e) {
      {
        ts("select", e);
        for (var t = 0; t < Pl.length; t++) {
          var a = Pl[t];
          if (e[a] != null) {
            var i = Dt(e[a]);
            e.multiple && !i ? g("The `%s` prop supplied to <select> must be an array if `multiple` is true.%s", a, Hn()) : !e.multiple && i && g("The `%s` prop supplied to <select> must be a scalar value if `multiple` is false.%s", a, Hn());
          }
        }
      }
    }
    function dl(e, t, a, i) {
      var o = e.options;
      if (t) {
        for (var s = a, f = {}, p = 0; p < s.length; p++)
          f["$" + s[p]] = !0;
        for (var v = 0; v < o.length; v++) {
          var y = f.hasOwnProperty("$" + o[v].value);
          o[v].selected !== y && (o[v].selected = y), y && i && (o[v].defaultSelected = !0);
        }
      } else {
        for (var x = ta(ti(a)), O = null, D = 0; D < o.length; D++) {
          if (o[D].value === x) {
            o[D].selected = !0, i && (o[D].defaultSelected = !0);
            return;
          }
          O === null && !o[D].disabled && (O = o[D]);
        }
        O !== null && (O.selected = !0);
      }
    }
    function as(e, t) {
      return dt({}, t, {
        value: void 0
      });
    }
    function Eo(e, t) {
      var a = e;
      rs(t), a._wrapperState = {
        wasMultiple: !!t.multiple
      }, t.value !== void 0 && t.defaultValue !== void 0 && !Cn && (g("Select elements must be either controlled or uncontrolled (specify either the value prop, or the defaultValue prop, but not both). Decide between using a controlled or uncontrolled select element and remove one of these props. More info: https://reactjs.org/link/controlled-components"), Cn = !0);
    }
    function td(e, t) {
      var a = e;
      a.multiple = !!t.multiple;
      var i = t.value;
      i != null ? dl(a, !!t.multiple, i, !1) : t.defaultValue != null && dl(a, !!t.multiple, t.defaultValue, !0);
    }
    function vc(e, t) {
      var a = e, i = a._wrapperState.wasMultiple;
      a._wrapperState.wasMultiple = !!t.multiple;
      var o = t.value;
      o != null ? dl(a, !!t.multiple, o, !1) : i !== !!t.multiple && (t.defaultValue != null ? dl(a, !!t.multiple, t.defaultValue, !0) : dl(a, !!t.multiple, t.multiple ? [] : "", !1));
    }
    function nd(e, t) {
      var a = e, i = t.value;
      i != null && dl(a, !!t.multiple, i, !1);
    }
    var sv = !1;
    function rd(e, t) {
      var a = e;
      if (t.dangerouslySetInnerHTML != null)
        throw new Error("`dangerouslySetInnerHTML` does not make sense on <textarea>.");
      var i = dt({}, t, {
        value: void 0,
        defaultValue: void 0,
        children: ta(a._wrapperState.initialValue)
      });
      return i;
    }
    function ad(e, t) {
      var a = e;
      ts("textarea", t), t.value !== void 0 && t.defaultValue !== void 0 && !sv && (g("%s contains a textarea with both value and defaultValue props. Textarea elements must be either controlled or uncontrolled (specify either the value prop, or the defaultValue prop, but not both). Decide between using a controlled or uncontrolled textarea and remove one of these props. More info: https://reactjs.org/link/controlled-components", ea() || "A component"), sv = !0);
      var i = t.value;
      if (i == null) {
        var o = t.children, s = t.defaultValue;
        if (o != null) {
          g("Use the `defaultValue` or `value` props instead of setting children on <textarea>.");
          {
            if (s != null)
              throw new Error("If you supply `defaultValue` on a <textarea>, do not pass children.");
            if (Dt(o)) {
              if (o.length > 1)
                throw new Error("<textarea> can only have at most one child.");
              o = o[0];
            }
            s = o;
          }
        }
        s == null && (s = ""), i = s;
      }
      a._wrapperState = {
        initialValue: ti(i)
      };
    }
    function cv(e, t) {
      var a = e, i = ti(t.value), o = ti(t.defaultValue);
      if (i != null) {
        var s = ta(i);
        s !== a.value && (a.value = s), t.defaultValue == null && a.defaultValue !== s && (a.defaultValue = s);
      }
      o != null && (a.defaultValue = ta(o));
    }
    function fv(e, t) {
      var a = e, i = a.textContent;
      i === a._wrapperState.initialValue && i !== "" && i !== null && (a.value = i);
    }
    function ay(e, t) {
      cv(e, t);
    }
    var pl = "http://www.w3.org/1999/xhtml", id = "http://www.w3.org/1998/Math/MathML", ld = "http://www.w3.org/2000/svg";
    function od(e) {
      switch (e) {
        case "svg":
          return ld;
        case "math":
          return id;
        default:
          return pl;
      }
    }
    function ud(e, t) {
      return e == null || e === pl ? od(t) : e === ld && t === "foreignObject" ? pl : e;
    }
    var dv = function(e) {
      return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, a, i, o) {
        MSApp.execUnsafeLocalFunction(function() {
          return e(t, a, i, o);
        });
      } : e;
    }, hc, pv = dv(function(e, t) {
      if (e.namespaceURI === ld && !("innerHTML" in e)) {
        hc = hc || document.createElement("div"), hc.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>";
        for (var a = hc.firstChild; e.firstChild; )
          e.removeChild(e.firstChild);
        for (; a.firstChild; )
          e.appendChild(a.firstChild);
        return;
      }
      e.innerHTML = t;
    }), Sa = 1, vl = 3, lr = 8, hl = 9, sd = 11, pu = function(e, t) {
      if (t) {
        var a = e.firstChild;
        if (a && a === e.lastChild && a.nodeType === vl) {
          a.nodeValue = t;
          return;
        }
      }
      e.textContent = t;
    }, is = {
      animation: ["animationDelay", "animationDirection", "animationDuration", "animationFillMode", "animationIterationCount", "animationName", "animationPlayState", "animationTimingFunction"],
      background: ["backgroundAttachment", "backgroundClip", "backgroundColor", "backgroundImage", "backgroundOrigin", "backgroundPositionX", "backgroundPositionY", "backgroundRepeat", "backgroundSize"],
      backgroundPosition: ["backgroundPositionX", "backgroundPositionY"],
      border: ["borderBottomColor", "borderBottomStyle", "borderBottomWidth", "borderImageOutset", "borderImageRepeat", "borderImageSlice", "borderImageSource", "borderImageWidth", "borderLeftColor", "borderLeftStyle", "borderLeftWidth", "borderRightColor", "borderRightStyle", "borderRightWidth", "borderTopColor", "borderTopStyle", "borderTopWidth"],
      borderBlockEnd: ["borderBlockEndColor", "borderBlockEndStyle", "borderBlockEndWidth"],
      borderBlockStart: ["borderBlockStartColor", "borderBlockStartStyle", "borderBlockStartWidth"],
      borderBottom: ["borderBottomColor", "borderBottomStyle", "borderBottomWidth"],
      borderColor: ["borderBottomColor", "borderLeftColor", "borderRightColor", "borderTopColor"],
      borderImage: ["borderImageOutset", "borderImageRepeat", "borderImageSlice", "borderImageSource", "borderImageWidth"],
      borderInlineEnd: ["borderInlineEndColor", "borderInlineEndStyle", "borderInlineEndWidth"],
      borderInlineStart: ["borderInlineStartColor", "borderInlineStartStyle", "borderInlineStartWidth"],
      borderLeft: ["borderLeftColor", "borderLeftStyle", "borderLeftWidth"],
      borderRadius: ["borderBottomLeftRadius", "borderBottomRightRadius", "borderTopLeftRadius", "borderTopRightRadius"],
      borderRight: ["borderRightColor", "borderRightStyle", "borderRightWidth"],
      borderStyle: ["borderBottomStyle", "borderLeftStyle", "borderRightStyle", "borderTopStyle"],
      borderTop: ["borderTopColor", "borderTopStyle", "borderTopWidth"],
      borderWidth: ["borderBottomWidth", "borderLeftWidth", "borderRightWidth", "borderTopWidth"],
      columnRule: ["columnRuleColor", "columnRuleStyle", "columnRuleWidth"],
      columns: ["columnCount", "columnWidth"],
      flex: ["flexBasis", "flexGrow", "flexShrink"],
      flexFlow: ["flexDirection", "flexWrap"],
      font: ["fontFamily", "fontFeatureSettings", "fontKerning", "fontLanguageOverride", "fontSize", "fontSizeAdjust", "fontStretch", "fontStyle", "fontVariant", "fontVariantAlternates", "fontVariantCaps", "fontVariantEastAsian", "fontVariantLigatures", "fontVariantNumeric", "fontVariantPosition", "fontWeight", "lineHeight"],
      fontVariant: ["fontVariantAlternates", "fontVariantCaps", "fontVariantEastAsian", "fontVariantLigatures", "fontVariantNumeric", "fontVariantPosition"],
      gap: ["columnGap", "rowGap"],
      grid: ["gridAutoColumns", "gridAutoFlow", "gridAutoRows", "gridTemplateAreas", "gridTemplateColumns", "gridTemplateRows"],
      gridArea: ["gridColumnEnd", "gridColumnStart", "gridRowEnd", "gridRowStart"],
      gridColumn: ["gridColumnEnd", "gridColumnStart"],
      gridColumnGap: ["columnGap"],
      gridGap: ["columnGap", "rowGap"],
      gridRow: ["gridRowEnd", "gridRowStart"],
      gridRowGap: ["rowGap"],
      gridTemplate: ["gridTemplateAreas", "gridTemplateColumns", "gridTemplateRows"],
      listStyle: ["listStyleImage", "listStylePosition", "listStyleType"],
      margin: ["marginBottom", "marginLeft", "marginRight", "marginTop"],
      marker: ["markerEnd", "markerMid", "markerStart"],
      mask: ["maskClip", "maskComposite", "maskImage", "maskMode", "maskOrigin", "maskPositionX", "maskPositionY", "maskRepeat", "maskSize"],
      maskPosition: ["maskPositionX", "maskPositionY"],
      outline: ["outlineColor", "outlineStyle", "outlineWidth"],
      overflow: ["overflowX", "overflowY"],
      padding: ["paddingBottom", "paddingLeft", "paddingRight", "paddingTop"],
      placeContent: ["alignContent", "justifyContent"],
      placeItems: ["alignItems", "justifyItems"],
      placeSelf: ["alignSelf", "justifySelf"],
      textDecoration: ["textDecorationColor", "textDecorationLine", "textDecorationStyle"],
      textEmphasis: ["textEmphasisColor", "textEmphasisStyle"],
      transition: ["transitionDelay", "transitionDuration", "transitionProperty", "transitionTimingFunction"],
      wordWrap: ["overflowWrap"]
    }, ls = {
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
      // SVG-related properties
      fillOpacity: !0,
      floodOpacity: !0,
      stopOpacity: !0,
      strokeDasharray: !0,
      strokeDashoffset: !0,
      strokeMiterlimit: !0,
      strokeOpacity: !0,
      strokeWidth: !0
    };
    function vv(e, t) {
      return e + t.charAt(0).toUpperCase() + t.substring(1);
    }
    var hv = ["Webkit", "ms", "Moz", "O"];
    Object.keys(ls).forEach(function(e) {
      hv.forEach(function(t) {
        ls[vv(t, e)] = ls[e];
      });
    });
    function mc(e, t, a) {
      var i = t == null || typeof t == "boolean" || t === "";
      return i ? "" : !a && typeof t == "number" && t !== 0 && !(ls.hasOwnProperty(e) && ls[e]) ? t + "px" : (jr(t, e), ("" + t).trim());
    }
    var mv = /([A-Z])/g, yv = /^ms-/;
    function vu(e) {
      return e.replace(mv, "-$1").toLowerCase().replace(yv, "-ms-");
    }
    var gv = function() {
    };
    {
      var iy = /^(?:webkit|moz|o)[A-Z]/, ly = /^-ms-/, Sv = /-(.)/g, cd = /;\s*$/, Vi = {}, _o = {}, xv = !1, os = !1, oy = function(e) {
        return e.replace(Sv, function(t, a) {
          return a.toUpperCase();
        });
      }, Cv = function(e) {
        Vi.hasOwnProperty(e) && Vi[e] || (Vi[e] = !0, g(
          "Unsupported style property %s. Did you mean %s?",
          e,
          // As Andi Smith suggests
          // (http://www.andismith.com/blog/2012/02/modernizr-prefixed/), an `-ms` prefix
          // is converted to lowercase `ms`.
          oy(e.replace(ly, "ms-"))
        ));
      }, fd = function(e) {
        Vi.hasOwnProperty(e) && Vi[e] || (Vi[e] = !0, g("Unsupported vendor-prefixed style property %s. Did you mean %s?", e, e.charAt(0).toUpperCase() + e.slice(1)));
      }, dd = function(e, t) {
        _o.hasOwnProperty(t) && _o[t] || (_o[t] = !0, g(`Style property values shouldn't contain a semicolon. Try "%s: %s" instead.`, e, t.replace(cd, "")));
      }, bv = function(e, t) {
        xv || (xv = !0, g("`NaN` is an invalid value for the `%s` css style property.", e));
      }, Ev = function(e, t) {
        os || (os = !0, g("`Infinity` is an invalid value for the `%s` css style property.", e));
      };
      gv = function(e, t) {
        e.indexOf("-") > -1 ? Cv(e) : iy.test(e) ? fd(e) : cd.test(t) && dd(e, t), typeof t == "number" && (isNaN(t) ? bv(e, t) : isFinite(t) || Ev(e, t));
      };
    }
    var _v = gv;
    function uy(e) {
      {
        var t = "", a = "";
        for (var i in e)
          if (e.hasOwnProperty(i)) {
            var o = e[i];
            if (o != null) {
              var s = i.indexOf("--") === 0;
              t += a + (s ? i : vu(i)) + ":", t += mc(i, o, s), a = ";";
            }
          }
        return t || null;
      }
    }
    function Tv(e, t) {
      var a = e.style;
      for (var i in t)
        if (t.hasOwnProperty(i)) {
          var o = i.indexOf("--") === 0;
          o || _v(i, t[i]);
          var s = mc(i, t[i], o);
          i === "float" && (i = "cssFloat"), o ? a.setProperty(i, s) : a[i] = s;
        }
    }
    function sy(e) {
      return e == null || typeof e == "boolean" || e === "";
    }
    function Rv(e) {
      var t = {};
      for (var a in e)
        for (var i = is[a] || [a], o = 0; o < i.length; o++)
          t[i[o]] = a;
      return t;
    }
    function cy(e, t) {
      {
        if (!t)
          return;
        var a = Rv(e), i = Rv(t), o = {};
        for (var s in a) {
          var f = a[s], p = i[s];
          if (p && f !== p) {
            var v = f + "," + p;
            if (o[v])
              continue;
            o[v] = !0, g("%s a style property during rerender (%s) when a conflicting property is set (%s) can lead to styling bugs. To avoid this, don't mix shorthand and non-shorthand properties for the same value; instead, replace the shorthand with separate values.", sy(e[f]) ? "Removing" : "Updating", f, p);
          }
        }
      }
    }
    var wi = {
      area: !0,
      base: !0,
      br: !0,
      col: !0,
      embed: !0,
      hr: !0,
      img: !0,
      input: !0,
      keygen: !0,
      link: !0,
      meta: !0,
      param: !0,
      source: !0,
      track: !0,
      wbr: !0
      // NOTE: menuitem's close tag should be omitted, but that causes problems.
    }, us = dt({
      menuitem: !0
    }, wi), wv = "__html";
    function yc(e, t) {
      if (t) {
        if (us[e] && (t.children != null || t.dangerouslySetInnerHTML != null))
          throw new Error(e + " is a void element tag and must neither have `children` nor use `dangerouslySetInnerHTML`.");
        if (t.dangerouslySetInnerHTML != null) {
          if (t.children != null)
            throw new Error("Can only set one of `children` or `props.dangerouslySetInnerHTML`.");
          if (typeof t.dangerouslySetInnerHTML != "object" || !(wv in t.dangerouslySetInnerHTML))
            throw new Error("`props.dangerouslySetInnerHTML` must be in the form `{__html: ...}`. Please visit https://reactjs.org/link/dangerously-set-inner-html for more information.");
        }
        if (!t.suppressContentEditableWarning && t.contentEditable && t.children != null && g("A component is `contentEditable` and contains `children` managed by React. It is now your responsibility to guarantee that none of those nodes are unexpectedly modified or duplicated. This is probably not intentional."), t.style != null && typeof t.style != "object")
          throw new Error("The `style` prop expects a mapping from style properties to values, not a string. For example, style={{marginRight: spacing + 'em'}} when using JSX.");
      }
    }
    function Vl(e, t) {
      if (e.indexOf("-") === -1)
        return typeof t.is == "string";
      switch (e) {
        // These are reserved SVG and MathML elements.
        // We don't mind this list too much because we expect it to never grow.
        // The alternative is to track the namespace in a few places which is convoluted.
        // https://w3c.github.io/webcomponents/spec/custom/#custom-elements-core-concepts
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
    var ss = {
      // HTML
      accept: "accept",
      acceptcharset: "acceptCharset",
      "accept-charset": "acceptCharset",
      accesskey: "accessKey",
      action: "action",
      allowfullscreen: "allowFullScreen",
      alt: "alt",
      as: "as",
      async: "async",
      autocapitalize: "autoCapitalize",
      autocomplete: "autoComplete",
      autocorrect: "autoCorrect",
      autofocus: "autoFocus",
      autoplay: "autoPlay",
      autosave: "autoSave",
      capture: "capture",
      cellpadding: "cellPadding",
      cellspacing: "cellSpacing",
      challenge: "challenge",
      charset: "charSet",
      checked: "checked",
      children: "children",
      cite: "cite",
      class: "className",
      classid: "classID",
      classname: "className",
      cols: "cols",
      colspan: "colSpan",
      content: "content",
      contenteditable: "contentEditable",
      contextmenu: "contextMenu",
      controls: "controls",
      controlslist: "controlsList",
      coords: "coords",
      crossorigin: "crossOrigin",
      dangerouslysetinnerhtml: "dangerouslySetInnerHTML",
      data: "data",
      datetime: "dateTime",
      default: "default",
      defaultchecked: "defaultChecked",
      defaultvalue: "defaultValue",
      defer: "defer",
      dir: "dir",
      disabled: "disabled",
      disablepictureinpicture: "disablePictureInPicture",
      disableremoteplayback: "disableRemotePlayback",
      download: "download",
      draggable: "draggable",
      enctype: "encType",
      enterkeyhint: "enterKeyHint",
      for: "htmlFor",
      form: "form",
      formmethod: "formMethod",
      formaction: "formAction",
      formenctype: "formEncType",
      formnovalidate: "formNoValidate",
      formtarget: "formTarget",
      frameborder: "frameBorder",
      headers: "headers",
      height: "height",
      hidden: "hidden",
      high: "high",
      href: "href",
      hreflang: "hrefLang",
      htmlfor: "htmlFor",
      httpequiv: "httpEquiv",
      "http-equiv": "httpEquiv",
      icon: "icon",
      id: "id",
      imagesizes: "imageSizes",
      imagesrcset: "imageSrcSet",
      innerhtml: "innerHTML",
      inputmode: "inputMode",
      integrity: "integrity",
      is: "is",
      itemid: "itemID",
      itemprop: "itemProp",
      itemref: "itemRef",
      itemscope: "itemScope",
      itemtype: "itemType",
      keyparams: "keyParams",
      keytype: "keyType",
      kind: "kind",
      label: "label",
      lang: "lang",
      list: "list",
      loop: "loop",
      low: "low",
      manifest: "manifest",
      marginwidth: "marginWidth",
      marginheight: "marginHeight",
      max: "max",
      maxlength: "maxLength",
      media: "media",
      mediagroup: "mediaGroup",
      method: "method",
      min: "min",
      minlength: "minLength",
      multiple: "multiple",
      muted: "muted",
      name: "name",
      nomodule: "noModule",
      nonce: "nonce",
      novalidate: "noValidate",
      open: "open",
      optimum: "optimum",
      pattern: "pattern",
      placeholder: "placeholder",
      playsinline: "playsInline",
      poster: "poster",
      preload: "preload",
      profile: "profile",
      radiogroup: "radioGroup",
      readonly: "readOnly",
      referrerpolicy: "referrerPolicy",
      rel: "rel",
      required: "required",
      reversed: "reversed",
      role: "role",
      rows: "rows",
      rowspan: "rowSpan",
      sandbox: "sandbox",
      scope: "scope",
      scoped: "scoped",
      scrolling: "scrolling",
      seamless: "seamless",
      selected: "selected",
      shape: "shape",
      size: "size",
      sizes: "sizes",
      span: "span",
      spellcheck: "spellCheck",
      src: "src",
      srcdoc: "srcDoc",
      srclang: "srcLang",
      srcset: "srcSet",
      start: "start",
      step: "step",
      style: "style",
      summary: "summary",
      tabindex: "tabIndex",
      target: "target",
      title: "title",
      type: "type",
      usemap: "useMap",
      value: "value",
      width: "width",
      wmode: "wmode",
      wrap: "wrap",
      // SVG
      about: "about",
      accentheight: "accentHeight",
      "accent-height": "accentHeight",
      accumulate: "accumulate",
      additive: "additive",
      alignmentbaseline: "alignmentBaseline",
      "alignment-baseline": "alignmentBaseline",
      allowreorder: "allowReorder",
      alphabetic: "alphabetic",
      amplitude: "amplitude",
      arabicform: "arabicForm",
      "arabic-form": "arabicForm",
      ascent: "ascent",
      attributename: "attributeName",
      attributetype: "attributeType",
      autoreverse: "autoReverse",
      azimuth: "azimuth",
      basefrequency: "baseFrequency",
      baselineshift: "baselineShift",
      "baseline-shift": "baselineShift",
      baseprofile: "baseProfile",
      bbox: "bbox",
      begin: "begin",
      bias: "bias",
      by: "by",
      calcmode: "calcMode",
      capheight: "capHeight",
      "cap-height": "capHeight",
      clip: "clip",
      clippath: "clipPath",
      "clip-path": "clipPath",
      clippathunits: "clipPathUnits",
      cliprule: "clipRule",
      "clip-rule": "clipRule",
      color: "color",
      colorinterpolation: "colorInterpolation",
      "color-interpolation": "colorInterpolation",
      colorinterpolationfilters: "colorInterpolationFilters",
      "color-interpolation-filters": "colorInterpolationFilters",
      colorprofile: "colorProfile",
      "color-profile": "colorProfile",
      colorrendering: "colorRendering",
      "color-rendering": "colorRendering",
      contentscripttype: "contentScriptType",
      contentstyletype: "contentStyleType",
      cursor: "cursor",
      cx: "cx",
      cy: "cy",
      d: "d",
      datatype: "datatype",
      decelerate: "decelerate",
      descent: "descent",
      diffuseconstant: "diffuseConstant",
      direction: "direction",
      display: "display",
      divisor: "divisor",
      dominantbaseline: "dominantBaseline",
      "dominant-baseline": "dominantBaseline",
      dur: "dur",
      dx: "dx",
      dy: "dy",
      edgemode: "edgeMode",
      elevation: "elevation",
      enablebackground: "enableBackground",
      "enable-background": "enableBackground",
      end: "end",
      exponent: "exponent",
      externalresourcesrequired: "externalResourcesRequired",
      fill: "fill",
      fillopacity: "fillOpacity",
      "fill-opacity": "fillOpacity",
      fillrule: "fillRule",
      "fill-rule": "fillRule",
      filter: "filter",
      filterres: "filterRes",
      filterunits: "filterUnits",
      floodopacity: "floodOpacity",
      "flood-opacity": "floodOpacity",
      floodcolor: "floodColor",
      "flood-color": "floodColor",
      focusable: "focusable",
      fontfamily: "fontFamily",
      "font-family": "fontFamily",
      fontsize: "fontSize",
      "font-size": "fontSize",
      fontsizeadjust: "fontSizeAdjust",
      "font-size-adjust": "fontSizeAdjust",
      fontstretch: "fontStretch",
      "font-stretch": "fontStretch",
      fontstyle: "fontStyle",
      "font-style": "fontStyle",
      fontvariant: "fontVariant",
      "font-variant": "fontVariant",
      fontweight: "fontWeight",
      "font-weight": "fontWeight",
      format: "format",
      from: "from",
      fx: "fx",
      fy: "fy",
      g1: "g1",
      g2: "g2",
      glyphname: "glyphName",
      "glyph-name": "glyphName",
      glyphorientationhorizontal: "glyphOrientationHorizontal",
      "glyph-orientation-horizontal": "glyphOrientationHorizontal",
      glyphorientationvertical: "glyphOrientationVertical",
      "glyph-orientation-vertical": "glyphOrientationVertical",
      glyphref: "glyphRef",
      gradienttransform: "gradientTransform",
      gradientunits: "gradientUnits",
      hanging: "hanging",
      horizadvx: "horizAdvX",
      "horiz-adv-x": "horizAdvX",
      horizoriginx: "horizOriginX",
      "horiz-origin-x": "horizOriginX",
      ideographic: "ideographic",
      imagerendering: "imageRendering",
      "image-rendering": "imageRendering",
      in2: "in2",
      in: "in",
      inlist: "inlist",
      intercept: "intercept",
      k1: "k1",
      k2: "k2",
      k3: "k3",
      k4: "k4",
      k: "k",
      kernelmatrix: "kernelMatrix",
      kernelunitlength: "kernelUnitLength",
      kerning: "kerning",
      keypoints: "keyPoints",
      keysplines: "keySplines",
      keytimes: "keyTimes",
      lengthadjust: "lengthAdjust",
      letterspacing: "letterSpacing",
      "letter-spacing": "letterSpacing",
      lightingcolor: "lightingColor",
      "lighting-color": "lightingColor",
      limitingconeangle: "limitingConeAngle",
      local: "local",
      markerend: "markerEnd",
      "marker-end": "markerEnd",
      markerheight: "markerHeight",
      markermid: "markerMid",
      "marker-mid": "markerMid",
      markerstart: "markerStart",
      "marker-start": "markerStart",
      markerunits: "markerUnits",
      markerwidth: "markerWidth",
      mask: "mask",
      maskcontentunits: "maskContentUnits",
      maskunits: "maskUnits",
      mathematical: "mathematical",
      mode: "mode",
      numoctaves: "numOctaves",
      offset: "offset",
      opacity: "opacity",
      operator: "operator",
      order: "order",
      orient: "orient",
      orientation: "orientation",
      origin: "origin",
      overflow: "overflow",
      overlineposition: "overlinePosition",
      "overline-position": "overlinePosition",
      overlinethickness: "overlineThickness",
      "overline-thickness": "overlineThickness",
      paintorder: "paintOrder",
      "paint-order": "paintOrder",
      panose1: "panose1",
      "panose-1": "panose1",
      pathlength: "pathLength",
      patterncontentunits: "patternContentUnits",
      patterntransform: "patternTransform",
      patternunits: "patternUnits",
      pointerevents: "pointerEvents",
      "pointer-events": "pointerEvents",
      points: "points",
      pointsatx: "pointsAtX",
      pointsaty: "pointsAtY",
      pointsatz: "pointsAtZ",
      prefix: "prefix",
      preservealpha: "preserveAlpha",
      preserveaspectratio: "preserveAspectRatio",
      primitiveunits: "primitiveUnits",
      property: "property",
      r: "r",
      radius: "radius",
      refx: "refX",
      refy: "refY",
      renderingintent: "renderingIntent",
      "rendering-intent": "renderingIntent",
      repeatcount: "repeatCount",
      repeatdur: "repeatDur",
      requiredextensions: "requiredExtensions",
      requiredfeatures: "requiredFeatures",
      resource: "resource",
      restart: "restart",
      result: "result",
      results: "results",
      rotate: "rotate",
      rx: "rx",
      ry: "ry",
      scale: "scale",
      security: "security",
      seed: "seed",
      shaperendering: "shapeRendering",
      "shape-rendering": "shapeRendering",
      slope: "slope",
      spacing: "spacing",
      specularconstant: "specularConstant",
      specularexponent: "specularExponent",
      speed: "speed",
      spreadmethod: "spreadMethod",
      startoffset: "startOffset",
      stddeviation: "stdDeviation",
      stemh: "stemh",
      stemv: "stemv",
      stitchtiles: "stitchTiles",
      stopcolor: "stopColor",
      "stop-color": "stopColor",
      stopopacity: "stopOpacity",
      "stop-opacity": "stopOpacity",
      strikethroughposition: "strikethroughPosition",
      "strikethrough-position": "strikethroughPosition",
      strikethroughthickness: "strikethroughThickness",
      "strikethrough-thickness": "strikethroughThickness",
      string: "string",
      stroke: "stroke",
      strokedasharray: "strokeDasharray",
      "stroke-dasharray": "strokeDasharray",
      strokedashoffset: "strokeDashoffset",
      "stroke-dashoffset": "strokeDashoffset",
      strokelinecap: "strokeLinecap",
      "stroke-linecap": "strokeLinecap",
      strokelinejoin: "strokeLinejoin",
      "stroke-linejoin": "strokeLinejoin",
      strokemiterlimit: "strokeMiterlimit",
      "stroke-miterlimit": "strokeMiterlimit",
      strokewidth: "strokeWidth",
      "stroke-width": "strokeWidth",
      strokeopacity: "strokeOpacity",
      "stroke-opacity": "strokeOpacity",
      suppresscontenteditablewarning: "suppressContentEditableWarning",
      suppresshydrationwarning: "suppressHydrationWarning",
      surfacescale: "surfaceScale",
      systemlanguage: "systemLanguage",
      tablevalues: "tableValues",
      targetx: "targetX",
      targety: "targetY",
      textanchor: "textAnchor",
      "text-anchor": "textAnchor",
      textdecoration: "textDecoration",
      "text-decoration": "textDecoration",
      textlength: "textLength",
      textrendering: "textRendering",
      "text-rendering": "textRendering",
      to: "to",
      transform: "transform",
      typeof: "typeof",
      u1: "u1",
      u2: "u2",
      underlineposition: "underlinePosition",
      "underline-position": "underlinePosition",
      underlinethickness: "underlineThickness",
      "underline-thickness": "underlineThickness",
      unicode: "unicode",
      unicodebidi: "unicodeBidi",
      "unicode-bidi": "unicodeBidi",
      unicoderange: "unicodeRange",
      "unicode-range": "unicodeRange",
      unitsperem: "unitsPerEm",
      "units-per-em": "unitsPerEm",
      unselectable: "unselectable",
      valphabetic: "vAlphabetic",
      "v-alphabetic": "vAlphabetic",
      values: "values",
      vectoreffect: "vectorEffect",
      "vector-effect": "vectorEffect",
      version: "version",
      vertadvy: "vertAdvY",
      "vert-adv-y": "vertAdvY",
      vertoriginx: "vertOriginX",
      "vert-origin-x": "vertOriginX",
      vertoriginy: "vertOriginY",
      "vert-origin-y": "vertOriginY",
      vhanging: "vHanging",
      "v-hanging": "vHanging",
      videographic: "vIdeographic",
      "v-ideographic": "vIdeographic",
      viewbox: "viewBox",
      viewtarget: "viewTarget",
      visibility: "visibility",
      vmathematical: "vMathematical",
      "v-mathematical": "vMathematical",
      vocab: "vocab",
      widths: "widths",
      wordspacing: "wordSpacing",
      "word-spacing": "wordSpacing",
      writingmode: "writingMode",
      "writing-mode": "writingMode",
      x1: "x1",
      x2: "x2",
      x: "x",
      xchannelselector: "xChannelSelector",
      xheight: "xHeight",
      "x-height": "xHeight",
      xlinkactuate: "xlinkActuate",
      "xlink:actuate": "xlinkActuate",
      xlinkarcrole: "xlinkArcrole",
      "xlink:arcrole": "xlinkArcrole",
      xlinkhref: "xlinkHref",
      "xlink:href": "xlinkHref",
      xlinkrole: "xlinkRole",
      "xlink:role": "xlinkRole",
      xlinkshow: "xlinkShow",
      "xlink:show": "xlinkShow",
      xlinktitle: "xlinkTitle",
      "xlink:title": "xlinkTitle",
      xlinktype: "xlinkType",
      "xlink:type": "xlinkType",
      xmlbase: "xmlBase",
      "xml:base": "xmlBase",
      xmllang: "xmlLang",
      "xml:lang": "xmlLang",
      xmlns: "xmlns",
      "xml:space": "xmlSpace",
      xmlnsxlink: "xmlnsXlink",
      "xmlns:xlink": "xmlnsXlink",
      xmlspace: "xmlSpace",
      y1: "y1",
      y2: "y2",
      y: "y",
      ychannelselector: "yChannelSelector",
      z: "z",
      zoomandpan: "zoomAndPan"
    }, gc = {
      "aria-current": 0,
      // state
      "aria-description": 0,
      "aria-details": 0,
      "aria-disabled": 0,
      // state
      "aria-hidden": 0,
      // state
      "aria-invalid": 0,
      // state
      "aria-keyshortcuts": 0,
      "aria-label": 0,
      "aria-roledescription": 0,
      // Widget Attributes
      "aria-autocomplete": 0,
      "aria-checked": 0,
      "aria-expanded": 0,
      "aria-haspopup": 0,
      "aria-level": 0,
      "aria-modal": 0,
      "aria-multiline": 0,
      "aria-multiselectable": 0,
      "aria-orientation": 0,
      "aria-placeholder": 0,
      "aria-pressed": 0,
      "aria-readonly": 0,
      "aria-required": 0,
      "aria-selected": 0,
      "aria-sort": 0,
      "aria-valuemax": 0,
      "aria-valuemin": 0,
      "aria-valuenow": 0,
      "aria-valuetext": 0,
      // Live Region Attributes
      "aria-atomic": 0,
      "aria-busy": 0,
      "aria-live": 0,
      "aria-relevant": 0,
      // Drag-and-Drop Attributes
      "aria-dropeffect": 0,
      "aria-grabbed": 0,
      // Relationship Attributes
      "aria-activedescendant": 0,
      "aria-colcount": 0,
      "aria-colindex": 0,
      "aria-colspan": 0,
      "aria-controls": 0,
      "aria-describedby": 0,
      "aria-errormessage": 0,
      "aria-flowto": 0,
      "aria-labelledby": 0,
      "aria-owns": 0,
      "aria-posinset": 0,
      "aria-rowcount": 0,
      "aria-rowindex": 0,
      "aria-rowspan": 0,
      "aria-setsize": 0
    }, hu = {}, fy = new RegExp("^(aria)-[" + ce + "]*$"), mu = new RegExp("^(aria)[A-Z][" + ce + "]*$");
    function pd(e, t) {
      {
        if (Er.call(hu, t) && hu[t])
          return !0;
        if (mu.test(t)) {
          var a = "aria-" + t.slice(4).toLowerCase(), i = gc.hasOwnProperty(a) ? a : null;
          if (i == null)
            return g("Invalid ARIA attribute `%s`. ARIA attributes follow the pattern aria-* and must be lowercase.", t), hu[t] = !0, !0;
          if (t !== i)
            return g("Invalid ARIA attribute `%s`. Did you mean `%s`?", t, i), hu[t] = !0, !0;
        }
        if (fy.test(t)) {
          var o = t.toLowerCase(), s = gc.hasOwnProperty(o) ? o : null;
          if (s == null)
            return hu[t] = !0, !1;
          if (t !== s)
            return g("Unknown ARIA attribute `%s`. Did you mean `%s`?", t, s), hu[t] = !0, !0;
        }
      }
      return !0;
    }
    function cs(e, t) {
      {
        var a = [];
        for (var i in t) {
          var o = pd(e, i);
          o || a.push(i);
        }
        var s = a.map(function(f) {
          return "`" + f + "`";
        }).join(", ");
        a.length === 1 ? g("Invalid aria prop %s on <%s> tag. For details, see https://reactjs.org/link/invalid-aria-props", s, e) : a.length > 1 && g("Invalid aria props %s on <%s> tag. For details, see https://reactjs.org/link/invalid-aria-props", s, e);
      }
    }
    function vd(e, t) {
      Vl(e, t) || cs(e, t);
    }
    var hd = !1;
    function Sc(e, t) {
      {
        if (e !== "input" && e !== "textarea" && e !== "select")
          return;
        t != null && t.value === null && !hd && (hd = !0, e === "select" && t.multiple ? g("`value` prop on `%s` should not be null. Consider using an empty array when `multiple` is set to `true` to clear the component or `undefined` for uncontrolled components.", e) : g("`value` prop on `%s` should not be null. Consider using an empty string to clear the component or `undefined` for uncontrolled components.", e));
      }
    }
    var To = function() {
    };
    {
      var Ar = {}, md = /^on./, xc = /^on[^A-Z]/, kv = new RegExp("^(aria)-[" + ce + "]*$"), Dv = new RegExp("^(aria)[A-Z][" + ce + "]*$");
      To = function(e, t, a, i) {
        if (Er.call(Ar, t) && Ar[t])
          return !0;
        var o = t.toLowerCase();
        if (o === "onfocusin" || o === "onfocusout")
          return g("React uses onFocus and onBlur instead of onFocusIn and onFocusOut. All React events are normalized to bubble, so onFocusIn and onFocusOut are not needed/supported by React."), Ar[t] = !0, !0;
        if (i != null) {
          var s = i.registrationNameDependencies, f = i.possibleRegistrationNames;
          if (s.hasOwnProperty(t))
            return !0;
          var p = f.hasOwnProperty(o) ? f[o] : null;
          if (p != null)
            return g("Invalid event handler property `%s`. Did you mean `%s`?", t, p), Ar[t] = !0, !0;
          if (md.test(t))
            return g("Unknown event handler property `%s`. It will be ignored.", t), Ar[t] = !0, !0;
        } else if (md.test(t))
          return xc.test(t) && g("Invalid event handler property `%s`. React events use the camelCase naming convention, for example `onClick`.", t), Ar[t] = !0, !0;
        if (kv.test(t) || Dv.test(t))
          return !0;
        if (o === "innerhtml")
          return g("Directly setting property `innerHTML` is not permitted. For more information, lookup documentation on `dangerouslySetInnerHTML`."), Ar[t] = !0, !0;
        if (o === "aria")
          return g("The `aria` attribute is reserved for future use in React. Pass individual `aria-` attributes instead."), Ar[t] = !0, !0;
        if (o === "is" && a !== null && a !== void 0 && typeof a != "string")
          return g("Received a `%s` for a string attribute `is`. If this is expected, cast the value to a string.", typeof a), Ar[t] = !0, !0;
        if (typeof a == "number" && isNaN(a))
          return g("Received NaN for the `%s` attribute. If this is expected, cast the value to a string.", t), Ar[t] = !0, !0;
        var v = yn(t), y = v !== null && v.type === Gn;
        if (ss.hasOwnProperty(o)) {
          var x = ss[o];
          if (x !== t)
            return g("Invalid DOM property `%s`. Did you mean `%s`?", t, x), Ar[t] = !0, !0;
        } else if (!y && t !== o)
          return g("React does not recognize the `%s` prop on a DOM element. If you intentionally want it to appear in the DOM as a custom attribute, spell it as lowercase `%s` instead. If you accidentally passed it from a parent component, remove it from the DOM element.", t, o), Ar[t] = !0, !0;
        return typeof a == "boolean" && mn(t, a, v, !1) ? (a ? g('Received `%s` for a non-boolean attribute `%s`.\n\nIf you want to write it to the DOM, pass a string instead: %s="%s" or %s={value.toString()}.', a, t, t, a, t) : g('Received `%s` for a non-boolean attribute `%s`.\n\nIf you want to write it to the DOM, pass a string instead: %s="%s" or %s={value.toString()}.\n\nIf you used to conditionally omit it with %s={condition && value}, pass %s={condition ? value : undefined} instead.', a, t, t, a, t, t, t), Ar[t] = !0, !0) : y ? !0 : mn(t, a, v, !1) ? (Ar[t] = !0, !1) : ((a === "false" || a === "true") && v !== null && v.type === vn && (g("Received the string `%s` for the boolean attribute `%s`. %s Did you mean %s={%s}?", a, t, a === "false" ? "The browser will interpret it as a truthy value." : 'Although this works, it will not work as expected if you pass the string "false".', t, a), Ar[t] = !0), !0);
      };
    }
    var Nv = function(e, t, a) {
      {
        var i = [];
        for (var o in t) {
          var s = To(e, o, t[o], a);
          s || i.push(o);
        }
        var f = i.map(function(p) {
          return "`" + p + "`";
        }).join(", ");
        i.length === 1 ? g("Invalid value for prop %s on <%s> tag. Either remove it from the element, or pass a string or number value to keep it in the DOM. For details, see https://reactjs.org/link/attribute-behavior ", f, e) : i.length > 1 && g("Invalid values for props %s on <%s> tag. Either remove them from the element, or pass a string or number value to keep them in the DOM. For details, see https://reactjs.org/link/attribute-behavior ", f, e);
      }
    };
    function Ov(e, t, a) {
      Vl(e, t) || Nv(e, t, a);
    }
    var yd = 1, Cc = 2, ai = 4, gd = yd | Cc | ai, Ro = null;
    function dy(e) {
      Ro !== null && g("Expected currently replaying event to be null. This error is likely caused by a bug in React. Please file an issue."), Ro = e;
    }
    function py() {
      Ro === null && g("Expected currently replaying event to not be null. This error is likely caused by a bug in React. Please file an issue."), Ro = null;
    }
    function fs(e) {
      return e === Ro;
    }
    function Sd(e) {
      var t = e.target || e.srcElement || window;
      return t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === vl ? t.parentNode : t;
    }
    var bc = null, wo = null, dn = null;
    function Ec(e) {
      var t = Uu(e);
      if (t) {
        if (typeof bc != "function")
          throw new Error("setRestoreImplementation() needs to be called to handle a target for controlled events. This error is likely caused by a bug in React. Please file an issue.");
        var a = t.stateNode;
        if (a) {
          var i = Ph(a);
          bc(t.stateNode, t.type, i);
        }
      }
    }
    function _c(e) {
      bc = e;
    }
    function yu(e) {
      wo ? dn ? dn.push(e) : dn = [e] : wo = e;
    }
    function jv() {
      return wo !== null || dn !== null;
    }
    function Tc() {
      if (wo) {
        var e = wo, t = dn;
        if (wo = null, dn = null, Ec(e), t)
          for (var a = 0; a < t.length; a++)
            Ec(t[a]);
      }
    }
    var gu = function(e, t) {
      return e(t);
    }, ds = function() {
    }, $l = !1;
    function Lv() {
      var e = jv();
      e && (ds(), Tc());
    }
    function Mv(e, t, a) {
      if ($l)
        return e(t, a);
      $l = !0;
      try {
        return gu(e, t, a);
      } finally {
        $l = !1, Lv();
      }
    }
    function vy(e, t, a) {
      gu = e, ds = a;
    }
    function zv(e) {
      return e === "button" || e === "input" || e === "select" || e === "textarea";
    }
    function Rc(e, t, a) {
      switch (e) {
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
          return !!(a.disabled && zv(t));
        default:
          return !1;
      }
    }
    function Bl(e, t) {
      var a = e.stateNode;
      if (a === null)
        return null;
      var i = Ph(a);
      if (i === null)
        return null;
      var o = i[t];
      if (Rc(t, e.type, i))
        return null;
      if (o && typeof o != "function")
        throw new Error("Expected `" + t + "` listener to be a function, instead got a value of `" + typeof o + "` type.");
      return o;
    }
    var ps = !1;
    if (In)
      try {
        var ko = {};
        Object.defineProperty(ko, "passive", {
          get: function() {
            ps = !0;
          }
        }), window.addEventListener("test", ko, ko), window.removeEventListener("test", ko, ko);
      } catch {
        ps = !1;
      }
    function wc(e, t, a, i, o, s, f, p, v) {
      var y = Array.prototype.slice.call(arguments, 3);
      try {
        t.apply(a, y);
      } catch (x) {
        this.onError(x);
      }
    }
    var kc = wc;
    if (typeof window < "u" && typeof window.dispatchEvent == "function" && typeof document < "u" && typeof document.createEvent == "function") {
      var xd = document.createElement("react");
      kc = function(t, a, i, o, s, f, p, v, y) {
        if (typeof document > "u" || document === null)
          throw new Error("The `document` global was defined when React was initialized, but is not defined anymore. This can happen in a test environment if a component schedules an update from an asynchronous callback, but the test has already finished running. To solve this, you can either unmount the component at the end of your test (and ensure that any asynchronous operations get canceled in `componentWillUnmount`), or you can change the test itself to be asynchronous.");
        var x = document.createEvent("Event"), O = !1, D = !0, H = window.event, $ = Object.getOwnPropertyDescriptor(window, "event");
        function Y() {
          xd.removeEventListener(W, Ie, !1), typeof window.event < "u" && window.hasOwnProperty("event") && (window.event = H);
        }
        var ye = Array.prototype.slice.call(arguments, 3);
        function Ie() {
          O = !0, Y(), a.apply(i, ye), D = !1;
        }
        var Ae, qt = !1, Ut = !1;
        function z(A) {
          if (Ae = A.error, qt = !0, Ae === null && A.colno === 0 && A.lineno === 0 && (Ut = !0), A.defaultPrevented && Ae != null && typeof Ae == "object")
            try {
              Ae._suppressLogging = !0;
            } catch {
            }
        }
        var W = "react-" + (t || "invokeguardedcallback");
        if (window.addEventListener("error", z), xd.addEventListener(W, Ie, !1), x.initEvent(W, !1, !1), xd.dispatchEvent(x), $ && Object.defineProperty(window, "event", $), O && D && (qt ? Ut && (Ae = new Error("A cross-origin error was thrown. React doesn't have access to the actual error object in development. See https://reactjs.org/link/crossorigin-error for more information.")) : Ae = new Error(`An error was thrown inside one of your components, but React doesn't know what it was. This is likely due to browser flakiness. React does its best to preserve the "Pause on exceptions" behavior of the DevTools, which requires some DEV-mode only tricks. It's possible that these don't work in your browser. Try triggering the error in production mode, or switching to a modern browser. If you suspect that this is actually an issue with React, please file an issue.`), this.onError(Ae)), window.removeEventListener("error", z), !O)
          return Y(), wc.apply(this, arguments);
      };
    }
    var Av = kc, Su = !1, Dc = null, xu = !1, $i = null, Uv = {
      onError: function(e) {
        Su = !0, Dc = e;
      }
    };
    function Il(e, t, a, i, o, s, f, p, v) {
      Su = !1, Dc = null, Av.apply(Uv, arguments);
    }
    function Bi(e, t, a, i, o, s, f, p, v) {
      if (Il.apply(this, arguments), Su) {
        var y = hs();
        xu || (xu = !0, $i = y);
      }
    }
    function vs() {
      if (xu) {
        var e = $i;
        throw xu = !1, $i = null, e;
      }
    }
    function ml() {
      return Su;
    }
    function hs() {
      if (Su) {
        var e = Dc;
        return Su = !1, Dc = null, e;
      } else
        throw new Error("clearCaughtError was called but no error was captured. This error is likely caused by a bug in React. Please file an issue.");
    }
    function Cu(e) {
      return e._reactInternals;
    }
    function hy(e) {
      return e._reactInternals !== void 0;
    }
    function Do(e, t) {
      e._reactInternals = t;
    }
    var Pe = (
      /*                      */
      0
    ), ki = (
      /*                */
      1
    ), Pn = (
      /*                    */
      2
    ), Wt = (
      /*                       */
      4
    ), ii = (
      /*                */
      16
    ), li = (
      /*                 */
      32
    ), kn = (
      /*                     */
      64
    ), Fe = (
      /*                   */
      128
    ), qr = (
      /*            */
      256
    ), Wn = (
      /*                          */
      512
    ), Sr = (
      /*                     */
      1024
    ), xa = (
      /*                      */
      2048
    ), Ca = (
      /*                    */
      4096
    ), or = (
      /*                   */
      8192
    ), bu = (
      /*             */
      16384
    ), Fv = (
      /*               */
      32767
    ), ms = (
      /*                   */
      32768
    ), wr = (
      /*                */
      65536
    ), Nc = (
      /* */
      131072
    ), Ii = (
      /*                       */
      1048576
    ), Eu = (
      /*                    */
      2097152
    ), yl = (
      /*                 */
      4194304
    ), Oc = (
      /*                */
      8388608
    ), Yl = (
      /*               */
      16777216
    ), Yi = (
      /*              */
      33554432
    ), Wl = (
      // TODO: Remove Update flag from before mutation phase by re-landing Visibility
      // flag logic (see #20043)
      Wt | Sr | 0
    ), Ql = Pn | Wt | ii | li | Wn | Ca | or, Gl = Wt | kn | Wn | or, gl = xa | ii, ur = yl | Oc | Eu, oi = E.ReactCurrentOwner;
    function Va(e) {
      var t = e, a = e;
      if (e.alternate)
        for (; t.return; )
          t = t.return;
      else {
        var i = t;
        do
          t = i, (t.flags & (Pn | Ca)) !== Pe && (a = t.return), i = t.return;
        while (i);
      }
      return t.tag === ne ? a : null;
    }
    function Wi(e) {
      if (e.tag === ze) {
        var t = e.memoizedState;
        if (t === null) {
          var a = e.alternate;
          a !== null && (t = a.memoizedState);
        }
        if (t !== null)
          return t.dehydrated;
      }
      return null;
    }
    function Qi(e) {
      return e.tag === ne ? e.stateNode.containerInfo : null;
    }
    function No(e) {
      return Va(e) === e;
    }
    function Hv(e) {
      {
        var t = oi.current;
        if (t !== null && t.tag === fe) {
          var a = t, i = a.stateNode;
          i._warnedAboutRefsInRender || g("%s is accessing isMounted inside its render() function. render() should be a pure function of props and state. It should never access something that requires stale data from the previous render, such as refs. Move this logic to componentDidMount and componentDidUpdate instead.", tt(a) || "A component"), i._warnedAboutRefsInRender = !0;
        }
      }
      var o = Cu(e);
      return o ? Va(o) === o : !1;
    }
    function jc(e) {
      if (Va(e) !== e)
        throw new Error("Unable to find node on an unmounted component.");
    }
    function Lc(e) {
      var t = e.alternate;
      if (!t) {
        var a = Va(e);
        if (a === null)
          throw new Error("Unable to find node on an unmounted component.");
        return a !== e ? null : e;
      }
      for (var i = e, o = t; ; ) {
        var s = i.return;
        if (s === null)
          break;
        var f = s.alternate;
        if (f === null) {
          var p = s.return;
          if (p !== null) {
            i = o = p;
            continue;
          }
          break;
        }
        if (s.child === f.child) {
          for (var v = s.child; v; ) {
            if (v === i)
              return jc(s), e;
            if (v === o)
              return jc(s), t;
            v = v.sibling;
          }
          throw new Error("Unable to find node on an unmounted component.");
        }
        if (i.return !== o.return)
          i = s, o = f;
        else {
          for (var y = !1, x = s.child; x; ) {
            if (x === i) {
              y = !0, i = s, o = f;
              break;
            }
            if (x === o) {
              y = !0, o = s, i = f;
              break;
            }
            x = x.sibling;
          }
          if (!y) {
            for (x = f.child; x; ) {
              if (x === i) {
                y = !0, i = f, o = s;
                break;
              }
              if (x === o) {
                y = !0, o = f, i = s;
                break;
              }
              x = x.sibling;
            }
            if (!y)
              throw new Error("Child was not found in either parent set. This indicates a bug in React related to the return pointer. Please file an issue.");
          }
        }
        if (i.alternate !== o)
          throw new Error("Return fibers should always be each others' alternates. This error is likely caused by a bug in React. Please file an issue.");
      }
      if (i.tag !== ne)
        throw new Error("Unable to find node on an unmounted component.");
      return i.stateNode.current === i ? e : t;
    }
    function ba(e) {
      var t = Lc(e);
      return t !== null ? Ea(t) : null;
    }
    function Ea(e) {
      if (e.tag === se || e.tag === Me)
        return e;
      for (var t = e.child; t !== null; ) {
        var a = Ea(t);
        if (a !== null)
          return a;
        t = t.sibling;
      }
      return null;
    }
    function An(e) {
      var t = Lc(e);
      return t !== null ? ui(t) : null;
    }
    function ui(e) {
      if (e.tag === se || e.tag === Me)
        return e;
      for (var t = e.child; t !== null; ) {
        if (t.tag !== Te) {
          var a = ui(t);
          if (a !== null)
            return a;
        }
        t = t.sibling;
      }
      return null;
    }
    var Cd = C.unstable_scheduleCallback, Pv = C.unstable_cancelCallback, bd = C.unstable_shouldYield, Ed = C.unstable_requestPaint, xr = C.unstable_now, Mc = C.unstable_getCurrentPriorityLevel, ys = C.unstable_ImmediatePriority, ql = C.unstable_UserBlockingPriority, Sl = C.unstable_NormalPriority, my = C.unstable_LowPriority, Oo = C.unstable_IdlePriority, zc = C.unstable_yieldValue, Vv = C.unstable_setDisableYieldValue, jo = null, Kn = null, me = null, $a = !1, _a = typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u";
    function _u(e) {
      if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u")
        return !1;
      var t = __REACT_DEVTOOLS_GLOBAL_HOOK__;
      if (t.isDisabled)
        return !0;
      if (!t.supportsFiber)
        return g("The installed version of React DevTools is too old and will not work with the current version of React. Please update React DevTools. https://reactjs.org/link/react-devtools"), !0;
      try {
        Je && (e = dt({}, e, {
          getLaneLabelMap: Lo,
          injectProfilingHooks: si
        })), jo = t.inject(e), Kn = t;
      } catch (a) {
        g("React instrumentation encountered an error: %s.", a);
      }
      return !!t.checkDCE;
    }
    function _d(e, t) {
      if (Kn && typeof Kn.onScheduleFiberRoot == "function")
        try {
          Kn.onScheduleFiberRoot(jo, e, t);
        } catch (a) {
          $a || ($a = !0, g("React instrumentation encountered an error: %s", a));
        }
    }
    function Td(e, t) {
      if (Kn && typeof Kn.onCommitFiberRoot == "function")
        try {
          var a = (e.current.flags & Fe) === Fe;
          if (Ue) {
            var i;
            switch (t) {
              case na:
                i = ys;
                break;
              case qi:
                i = ql;
                break;
              case ci:
                i = Sl;
                break;
              case fi:
                i = Oo;
                break;
              default:
                i = Sl;
                break;
            }
            Kn.onCommitFiberRoot(jo, e, i, a);
          }
        } catch (o) {
          $a || ($a = !0, g("React instrumentation encountered an error: %s", o));
        }
    }
    function Rd(e) {
      if (Kn && typeof Kn.onPostCommitFiberRoot == "function")
        try {
          Kn.onPostCommitFiberRoot(jo, e);
        } catch (t) {
          $a || ($a = !0, g("React instrumentation encountered an error: %s", t));
        }
    }
    function wd(e) {
      if (Kn && typeof Kn.onCommitFiberUnmount == "function")
        try {
          Kn.onCommitFiberUnmount(jo, e);
        } catch (t) {
          $a || ($a = !0, g("React instrumentation encountered an error: %s", t));
        }
    }
    function Vn(e) {
      if (typeof zc == "function" && (Vv(e), L(e)), Kn && typeof Kn.setStrictMode == "function")
        try {
          Kn.setStrictMode(jo, e);
        } catch (t) {
          $a || ($a = !0, g("React instrumentation encountered an error: %s", t));
        }
    }
    function si(e) {
      me = e;
    }
    function Lo() {
      {
        for (var e = /* @__PURE__ */ new Map(), t = 1, a = 0; a < Ao; a++) {
          var i = Yv(t);
          e.set(t, i), t *= 2;
        }
        return e;
      }
    }
    function kd(e) {
      me !== null && typeof me.markCommitStarted == "function" && me.markCommitStarted(e);
    }
    function Dd() {
      me !== null && typeof me.markCommitStopped == "function" && me.markCommitStopped();
    }
    function Ba(e) {
      me !== null && typeof me.markComponentRenderStarted == "function" && me.markComponentRenderStarted(e);
    }
    function Ia() {
      me !== null && typeof me.markComponentRenderStopped == "function" && me.markComponentRenderStopped();
    }
    function Nd(e) {
      me !== null && typeof me.markComponentPassiveEffectMountStarted == "function" && me.markComponentPassiveEffectMountStarted(e);
    }
    function $v() {
      me !== null && typeof me.markComponentPassiveEffectMountStopped == "function" && me.markComponentPassiveEffectMountStopped();
    }
    function xl(e) {
      me !== null && typeof me.markComponentPassiveEffectUnmountStarted == "function" && me.markComponentPassiveEffectUnmountStarted(e);
    }
    function Kl() {
      me !== null && typeof me.markComponentPassiveEffectUnmountStopped == "function" && me.markComponentPassiveEffectUnmountStopped();
    }
    function Ac(e) {
      me !== null && typeof me.markComponentLayoutEffectMountStarted == "function" && me.markComponentLayoutEffectMountStarted(e);
    }
    function Bv() {
      me !== null && typeof me.markComponentLayoutEffectMountStopped == "function" && me.markComponentLayoutEffectMountStopped();
    }
    function gs(e) {
      me !== null && typeof me.markComponentLayoutEffectUnmountStarted == "function" && me.markComponentLayoutEffectUnmountStarted(e);
    }
    function Od() {
      me !== null && typeof me.markComponentLayoutEffectUnmountStopped == "function" && me.markComponentLayoutEffectUnmountStopped();
    }
    function Ss(e, t, a) {
      me !== null && typeof me.markComponentErrored == "function" && me.markComponentErrored(e, t, a);
    }
    function Gi(e, t, a) {
      me !== null && typeof me.markComponentSuspended == "function" && me.markComponentSuspended(e, t, a);
    }
    function xs(e) {
      me !== null && typeof me.markLayoutEffectsStarted == "function" && me.markLayoutEffectsStarted(e);
    }
    function Cs() {
      me !== null && typeof me.markLayoutEffectsStopped == "function" && me.markLayoutEffectsStopped();
    }
    function Mo(e) {
      me !== null && typeof me.markPassiveEffectsStarted == "function" && me.markPassiveEffectsStarted(e);
    }
    function jd() {
      me !== null && typeof me.markPassiveEffectsStopped == "function" && me.markPassiveEffectsStopped();
    }
    function zo(e) {
      me !== null && typeof me.markRenderStarted == "function" && me.markRenderStarted(e);
    }
    function Iv() {
      me !== null && typeof me.markRenderYielded == "function" && me.markRenderYielded();
    }
    function Uc() {
      me !== null && typeof me.markRenderStopped == "function" && me.markRenderStopped();
    }
    function $n(e) {
      me !== null && typeof me.markRenderScheduled == "function" && me.markRenderScheduled(e);
    }
    function Fc(e, t) {
      me !== null && typeof me.markForceUpdateScheduled == "function" && me.markForceUpdateScheduled(e, t);
    }
    function bs(e, t) {
      me !== null && typeof me.markStateUpdateScheduled == "function" && me.markStateUpdateScheduled(e, t);
    }
    var Ve = (
      /*                         */
      0
    ), Nt = (
      /*                 */
      1
    ), Zt = (
      /*                    */
      2
    ), bn = (
      /*               */
      8
    ), en = (
      /*              */
      16
    ), sr = Math.clz32 ? Math.clz32 : Es, kr = Math.log, Hc = Math.LN2;
    function Es(e) {
      var t = e >>> 0;
      return t === 0 ? 32 : 31 - (kr(t) / Hc | 0) | 0;
    }
    var Ao = 31, J = (
      /*                        */
      0
    ), Jt = (
      /*                          */
      0
    ), nt = (
      /*                        */
      1
    ), Xl = (
      /*    */
      2
    ), Di = (
      /*             */
      4
    ), Kr = (
      /*            */
      8
    ), Xn = (
      /*                     */
      16
    ), Cl = (
      /*                */
      32
    ), Jl = (
      /*                       */
      4194240
    ), Uo = (
      /*                        */
      64
    ), Pc = (
      /*                        */
      128
    ), Vc = (
      /*                        */
      256
    ), $c = (
      /*                        */
      512
    ), Bc = (
      /*                        */
      1024
    ), Ic = (
      /*                        */
      2048
    ), Yc = (
      /*                        */
      4096
    ), Wc = (
      /*                        */
      8192
    ), Qc = (
      /*                        */
      16384
    ), Fo = (
      /*                       */
      32768
    ), Gc = (
      /*                       */
      65536
    ), Tu = (
      /*                       */
      131072
    ), Ru = (
      /*                       */
      262144
    ), qc = (
      /*                       */
      524288
    ), _s = (
      /*                       */
      1048576
    ), Kc = (
      /*                       */
      2097152
    ), Ts = (
      /*                            */
      130023424
    ), Ho = (
      /*                             */
      4194304
    ), Xc = (
      /*                             */
      8388608
    ), Rs = (
      /*                             */
      16777216
    ), Jc = (
      /*                             */
      33554432
    ), Zc = (
      /*                             */
      67108864
    ), Ld = Ho, ws = (
      /*          */
      134217728
    ), Md = (
      /*                          */
      268435455
    ), ks = (
      /*               */
      268435456
    ), Po = (
      /*                        */
      536870912
    ), Ta = (
      /*                   */
      1073741824
    );
    function Yv(e) {
      {
        if (e & nt)
          return "Sync";
        if (e & Xl)
          return "InputContinuousHydration";
        if (e & Di)
          return "InputContinuous";
        if (e & Kr)
          return "DefaultHydration";
        if (e & Xn)
          return "Default";
        if (e & Cl)
          return "TransitionHydration";
        if (e & Jl)
          return "Transition";
        if (e & Ts)
          return "Retry";
        if (e & ws)
          return "SelectiveHydration";
        if (e & ks)
          return "IdleHydration";
        if (e & Po)
          return "Idle";
        if (e & Ta)
          return "Offscreen";
      }
    }
    var Tn = -1, Vo = Uo, ef = Ho;
    function Ds(e) {
      switch (Zl(e)) {
        case nt:
          return nt;
        case Xl:
          return Xl;
        case Di:
          return Di;
        case Kr:
          return Kr;
        case Xn:
          return Xn;
        case Cl:
          return Cl;
        case Uo:
        case Pc:
        case Vc:
        case $c:
        case Bc:
        case Ic:
        case Yc:
        case Wc:
        case Qc:
        case Fo:
        case Gc:
        case Tu:
        case Ru:
        case qc:
        case _s:
        case Kc:
          return e & Jl;
        case Ho:
        case Xc:
        case Rs:
        case Jc:
        case Zc:
          return e & Ts;
        case ws:
          return ws;
        case ks:
          return ks;
        case Po:
          return Po;
        case Ta:
          return Ta;
        default:
          return g("Should have found matching lanes. This is a bug in React."), e;
      }
    }
    function tf(e, t) {
      var a = e.pendingLanes;
      if (a === J)
        return J;
      var i = J, o = e.suspendedLanes, s = e.pingedLanes, f = a & Md;
      if (f !== J) {
        var p = f & ~o;
        if (p !== J)
          i = Ds(p);
        else {
          var v = f & s;
          v !== J && (i = Ds(v));
        }
      } else {
        var y = a & ~o;
        y !== J ? i = Ds(y) : s !== J && (i = Ds(s));
      }
      if (i === J)
        return J;
      if (t !== J && t !== i && // If we already suspended with a delay, then interrupting is fine. Don't
      // bother waiting until the root is complete.
      (t & o) === J) {
        var x = Zl(i), O = Zl(t);
        if (
          // Tests whether the next lane is equal or lower priority than the wip
          // one. This works because the bits decrease in priority as you go left.
          x >= O || // Default priority updates should not interrupt transition updates. The
          // only difference between default updates and transition updates is that
          // default updates do not support refresh transitions.
          x === Xn && (O & Jl) !== J
        )
          return t;
      }
      (i & Di) !== J && (i |= a & Xn);
      var D = e.entangledLanes;
      if (D !== J)
        for (var H = e.entanglements, $ = i & D; $ > 0; ) {
          var Y = cr($), ye = 1 << Y;
          i |= H[Y], $ &= ~ye;
        }
      return i;
    }
    function Ni(e, t) {
      for (var a = e.eventTimes, i = Tn; t > 0; ) {
        var o = cr(t), s = 1 << o, f = a[o];
        f > i && (i = f), t &= ~s;
      }
      return i;
    }
    function zd(e, t) {
      switch (e) {
        case nt:
        case Xl:
        case Di:
          return t + 250;
        case Kr:
        case Xn:
        case Cl:
        case Uo:
        case Pc:
        case Vc:
        case $c:
        case Bc:
        case Ic:
        case Yc:
        case Wc:
        case Qc:
        case Fo:
        case Gc:
        case Tu:
        case Ru:
        case qc:
        case _s:
        case Kc:
          return t + 5e3;
        case Ho:
        case Xc:
        case Rs:
        case Jc:
        case Zc:
          return Tn;
        case ws:
        case ks:
        case Po:
        case Ta:
          return Tn;
        default:
          return g("Should have found matching lanes. This is a bug in React."), Tn;
      }
    }
    function nf(e, t) {
      for (var a = e.pendingLanes, i = e.suspendedLanes, o = e.pingedLanes, s = e.expirationTimes, f = a; f > 0; ) {
        var p = cr(f), v = 1 << p, y = s[p];
        y === Tn ? ((v & i) === J || (v & o) !== J) && (s[p] = zd(v, t)) : y <= t && (e.expiredLanes |= v), f &= ~v;
      }
    }
    function Wv(e) {
      return Ds(e.pendingLanes);
    }
    function rf(e) {
      var t = e.pendingLanes & ~Ta;
      return t !== J ? t : t & Ta ? Ta : J;
    }
    function Qv(e) {
      return (e & nt) !== J;
    }
    function Ns(e) {
      return (e & Md) !== J;
    }
    function $o(e) {
      return (e & Ts) === e;
    }
    function Ad(e) {
      var t = nt | Di | Xn;
      return (e & t) === J;
    }
    function Ud(e) {
      return (e & Jl) === e;
    }
    function af(e, t) {
      var a = Xl | Di | Kr | Xn;
      return (t & a) !== J;
    }
    function Gv(e, t) {
      return (t & e.expiredLanes) !== J;
    }
    function Fd(e) {
      return (e & Jl) !== J;
    }
    function Hd() {
      var e = Vo;
      return Vo <<= 1, (Vo & Jl) === J && (Vo = Uo), e;
    }
    function qv() {
      var e = ef;
      return ef <<= 1, (ef & Ts) === J && (ef = Ho), e;
    }
    function Zl(e) {
      return e & -e;
    }
    function Os(e) {
      return Zl(e);
    }
    function cr(e) {
      return 31 - sr(e);
    }
    function Ur(e) {
      return cr(e);
    }
    function Ra(e, t) {
      return (e & t) !== J;
    }
    function Bo(e, t) {
      return (e & t) === t;
    }
    function bt(e, t) {
      return e | t;
    }
    function js(e, t) {
      return e & ~t;
    }
    function Pd(e, t) {
      return e & t;
    }
    function Kv(e) {
      return e;
    }
    function Xv(e, t) {
      return e !== Jt && e < t ? e : t;
    }
    function Ls(e) {
      for (var t = [], a = 0; a < Ao; a++)
        t.push(e);
      return t;
    }
    function wu(e, t, a) {
      e.pendingLanes |= t, t !== Po && (e.suspendedLanes = J, e.pingedLanes = J);
      var i = e.eventTimes, o = Ur(t);
      i[o] = a;
    }
    function Jv(e, t) {
      e.suspendedLanes |= t, e.pingedLanes &= ~t;
      for (var a = e.expirationTimes, i = t; i > 0; ) {
        var o = cr(i), s = 1 << o;
        a[o] = Tn, i &= ~s;
      }
    }
    function lf(e, t, a) {
      e.pingedLanes |= e.suspendedLanes & t;
    }
    function Vd(e, t) {
      var a = e.pendingLanes & ~t;
      e.pendingLanes = t, e.suspendedLanes = J, e.pingedLanes = J, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t;
      for (var i = e.entanglements, o = e.eventTimes, s = e.expirationTimes, f = a; f > 0; ) {
        var p = cr(f), v = 1 << p;
        i[p] = J, o[p] = Tn, s[p] = Tn, f &= ~v;
      }
    }
    function of(e, t) {
      for (var a = e.entangledLanes |= t, i = e.entanglements, o = a; o; ) {
        var s = cr(o), f = 1 << s;
        // Is this one of the newly entangled lanes?
        f & t | // Is this lane transitively entangled with the newly entangled lanes?
        i[s] & t && (i[s] |= t), o &= ~f;
      }
    }
    function $d(e, t) {
      var a = Zl(t), i;
      switch (a) {
        case Di:
          i = Xl;
          break;
        case Xn:
          i = Kr;
          break;
        case Uo:
        case Pc:
        case Vc:
        case $c:
        case Bc:
        case Ic:
        case Yc:
        case Wc:
        case Qc:
        case Fo:
        case Gc:
        case Tu:
        case Ru:
        case qc:
        case _s:
        case Kc:
        case Ho:
        case Xc:
        case Rs:
        case Jc:
        case Zc:
          i = Cl;
          break;
        case Po:
          i = ks;
          break;
        default:
          i = Jt;
          break;
      }
      return (i & (e.suspendedLanes | t)) !== Jt ? Jt : i;
    }
    function Ms(e, t, a) {
      if (_a)
        for (var i = e.pendingUpdatersLaneMap; a > 0; ) {
          var o = Ur(a), s = 1 << o, f = i[o];
          f.add(t), a &= ~s;
        }
    }
    function Zv(e, t) {
      if (_a)
        for (var a = e.pendingUpdatersLaneMap, i = e.memoizedUpdaters; t > 0; ) {
          var o = Ur(t), s = 1 << o, f = a[o];
          f.size > 0 && (f.forEach(function(p) {
            var v = p.alternate;
            (v === null || !i.has(v)) && i.add(p);
          }), f.clear()), t &= ~s;
        }
    }
    function Bd(e, t) {
      return null;
    }
    var na = nt, qi = Di, ci = Xn, fi = Po, zs = Jt;
    function di() {
      return zs;
    }
    function fr(e) {
      zs = e;
    }
    function eh(e, t) {
      var a = zs;
      try {
        return zs = e, t();
      } finally {
        zs = a;
      }
    }
    function th(e, t) {
      return e !== 0 && e < t ? e : t;
    }
    function As(e, t) {
      return e > t ? e : t;
    }
    function Dr(e, t) {
      return e !== 0 && e < t;
    }
    function nh(e) {
      var t = Zl(e);
      return Dr(na, t) ? Dr(qi, t) ? Ns(t) ? ci : fi : qi : na;
    }
    function uf(e) {
      var t = e.current.memoizedState;
      return t.isDehydrated;
    }
    var Us;
    function Xr(e) {
      Us = e;
    }
    function yy(e) {
      Us(e);
    }
    var Re;
    function ku(e) {
      Re = e;
    }
    var sf;
    function rh(e) {
      sf = e;
    }
    var ah;
    function Fs(e) {
      ah = e;
    }
    var Hs;
    function Id(e) {
      Hs = e;
    }
    var cf = !1, Ps = [], bl = null, Ki = null, Xi = null, Jn = /* @__PURE__ */ new Map(), ra = /* @__PURE__ */ new Map(), aa = [], ih = [
      "mousedown",
      "mouseup",
      "touchcancel",
      "touchend",
      "touchstart",
      "auxclick",
      "dblclick",
      "pointercancel",
      "pointerdown",
      "pointerup",
      "dragend",
      "dragstart",
      "drop",
      "compositionend",
      "compositionstart",
      "keydown",
      "keypress",
      "keyup",
      "input",
      "textInput",
      // Intentionally camelCase
      "copy",
      "cut",
      "paste",
      "click",
      "change",
      "contextmenu",
      "reset",
      "submit"
    ];
    function lh(e) {
      return ih.indexOf(e) > -1;
    }
    function Oi(e, t, a, i, o) {
      return {
        blockedOn: e,
        domEventName: t,
        eventSystemFlags: a,
        nativeEvent: o,
        targetContainers: [i]
      };
    }
    function Yd(e, t) {
      switch (e) {
        case "focusin":
        case "focusout":
          bl = null;
          break;
        case "dragenter":
        case "dragleave":
          Ki = null;
          break;
        case "mouseover":
        case "mouseout":
          Xi = null;
          break;
        case "pointerover":
        case "pointerout": {
          var a = t.pointerId;
          Jn.delete(a);
          break;
        }
        case "gotpointercapture":
        case "lostpointercapture": {
          var i = t.pointerId;
          ra.delete(i);
          break;
        }
      }
    }
    function wa(e, t, a, i, o, s) {
      if (e === null || e.nativeEvent !== s) {
        var f = Oi(t, a, i, o, s);
        if (t !== null) {
          var p = Uu(t);
          p !== null && Re(p);
        }
        return f;
      }
      e.eventSystemFlags |= i;
      var v = e.targetContainers;
      return o !== null && v.indexOf(o) === -1 && v.push(o), e;
    }
    function gy(e, t, a, i, o) {
      switch (t) {
        case "focusin": {
          var s = o;
          return bl = wa(bl, e, t, a, i, s), !0;
        }
        case "dragenter": {
          var f = o;
          return Ki = wa(Ki, e, t, a, i, f), !0;
        }
        case "mouseover": {
          var p = o;
          return Xi = wa(Xi, e, t, a, i, p), !0;
        }
        case "pointerover": {
          var v = o, y = v.pointerId;
          return Jn.set(y, wa(Jn.get(y) || null, e, t, a, i, v)), !0;
        }
        case "gotpointercapture": {
          var x = o, O = x.pointerId;
          return ra.set(O, wa(ra.get(O) || null, e, t, a, i, x)), !0;
        }
      }
      return !1;
    }
    function Wd(e) {
      var t = Js(e.target);
      if (t !== null) {
        var a = Va(t);
        if (a !== null) {
          var i = a.tag;
          if (i === ze) {
            var o = Wi(a);
            if (o !== null) {
              e.blockedOn = o, Hs(e.priority, function() {
                sf(a);
              });
              return;
            }
          } else if (i === ne) {
            var s = a.stateNode;
            if (uf(s)) {
              e.blockedOn = Qi(a);
              return;
            }
          }
        }
      }
      e.blockedOn = null;
    }
    function oh(e) {
      for (var t = ah(), a = {
        blockedOn: null,
        target: e,
        priority: t
      }, i = 0; i < aa.length && Dr(t, aa[i].priority); i++)
        ;
      aa.splice(i, 0, a), i === 0 && Wd(a);
    }
    function Vs(e) {
      if (e.blockedOn !== null)
        return !1;
      for (var t = e.targetContainers; t.length > 0; ) {
        var a = t[0], i = Nu(e.domEventName, e.eventSystemFlags, a, e.nativeEvent);
        if (i === null) {
          var o = e.nativeEvent, s = new o.constructor(o.type, o);
          dy(s), o.target.dispatchEvent(s), py();
        } else {
          var f = Uu(i);
          return f !== null && Re(f), e.blockedOn = i, !1;
        }
        t.shift();
      }
      return !0;
    }
    function Qd(e, t, a) {
      Vs(e) && a.delete(t);
    }
    function Sy() {
      cf = !1, bl !== null && Vs(bl) && (bl = null), Ki !== null && Vs(Ki) && (Ki = null), Xi !== null && Vs(Xi) && (Xi = null), Jn.forEach(Qd), ra.forEach(Qd);
    }
    function eo(e, t) {
      e.blockedOn === t && (e.blockedOn = null, cf || (cf = !0, C.unstable_scheduleCallback(C.unstable_NormalPriority, Sy)));
    }
    function Io(e) {
      if (Ps.length > 0) {
        eo(Ps[0], e);
        for (var t = 1; t < Ps.length; t++) {
          var a = Ps[t];
          a.blockedOn === e && (a.blockedOn = null);
        }
      }
      bl !== null && eo(bl, e), Ki !== null && eo(Ki, e), Xi !== null && eo(Xi, e);
      var i = function(p) {
        return eo(p, e);
      };
      Jn.forEach(i), ra.forEach(i);
      for (var o = 0; o < aa.length; o++) {
        var s = aa[o];
        s.blockedOn === e && (s.blockedOn = null);
      }
      for (; aa.length > 0; ) {
        var f = aa[0];
        if (f.blockedOn !== null)
          break;
        Wd(f), f.blockedOn === null && aa.shift();
      }
    }
    var Fr = E.ReactCurrentBatchConfig, Qt = !0;
    function Cr(e) {
      Qt = !!e;
    }
    function dr() {
      return Qt;
    }
    function Hr(e, t, a) {
      var i = ff(t), o;
      switch (i) {
        case na:
          o = Ya;
          break;
        case qi:
          o = Du;
          break;
        case ci:
        default:
          o = Zn;
          break;
      }
      return o.bind(null, t, a, e);
    }
    function Ya(e, t, a, i) {
      var o = di(), s = Fr.transition;
      Fr.transition = null;
      try {
        fr(na), Zn(e, t, a, i);
      } finally {
        fr(o), Fr.transition = s;
      }
    }
    function Du(e, t, a, i) {
      var o = di(), s = Fr.transition;
      Fr.transition = null;
      try {
        fr(qi), Zn(e, t, a, i);
      } finally {
        fr(o), Fr.transition = s;
      }
    }
    function Zn(e, t, a, i) {
      Qt && $s(e, t, a, i);
    }
    function $s(e, t, a, i) {
      var o = Nu(e, t, a, i);
      if (o === null) {
        Ay(e, t, i, Ji, a), Yd(e, i);
        return;
      }
      if (gy(o, e, t, a, i)) {
        i.stopPropagation();
        return;
      }
      if (Yd(e, i), t & ai && lh(e)) {
        for (; o !== null; ) {
          var s = Uu(o);
          s !== null && yy(s);
          var f = Nu(e, t, a, i);
          if (f === null && Ay(e, t, i, Ji, a), f === o)
            break;
          o = f;
        }
        o !== null && i.stopPropagation();
        return;
      }
      Ay(e, t, i, null, a);
    }
    var Ji = null;
    function Nu(e, t, a, i) {
      Ji = null;
      var o = Sd(i), s = Js(o);
      if (s !== null) {
        var f = Va(s);
        if (f === null)
          s = null;
        else {
          var p = f.tag;
          if (p === ze) {
            var v = Wi(f);
            if (v !== null)
              return v;
            s = null;
          } else if (p === ne) {
            var y = f.stateNode;
            if (uf(y))
              return Qi(f);
            s = null;
          } else f !== s && (s = null);
        }
      }
      return Ji = s, null;
    }
    function ff(e) {
      switch (e) {
        // Used by SimpleEventPlugin:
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
        // Used by polyfills:
        // eslint-disable-next-line no-fallthrough
        case "change":
        case "selectionchange":
        case "textInput":
        case "compositionstart":
        case "compositionend":
        case "compositionupdate":
        // Only enableCreateEventHandleAPI:
        // eslint-disable-next-line no-fallthrough
        case "beforeblur":
        case "afterblur":
        // Not used by React but could be by user code:
        // eslint-disable-next-line no-fallthrough
        case "beforeinput":
        case "blur":
        case "fullscreenchange":
        case "focus":
        case "hashchange":
        case "popstate":
        case "select":
        case "selectstart":
          return na;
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
        // Not used by React but could be by user code:
        // eslint-disable-next-line no-fallthrough
        case "mouseenter":
        case "mouseleave":
        case "pointerenter":
        case "pointerleave":
          return qi;
        case "message": {
          var t = Mc();
          switch (t) {
            case ys:
              return na;
            case ql:
              return qi;
            case Sl:
            case my:
              return ci;
            case Oo:
              return fi;
            default:
              return ci;
          }
        }
        default:
          return ci;
      }
    }
    function Bs(e, t, a) {
      return e.addEventListener(t, a, !1), a;
    }
    function ka(e, t, a) {
      return e.addEventListener(t, a, !0), a;
    }
    function Gd(e, t, a, i) {
      return e.addEventListener(t, a, {
        capture: !0,
        passive: i
      }), a;
    }
    function Ou(e, t, a, i) {
      return e.addEventListener(t, a, {
        passive: i
      }), a;
    }
    var Wa = null, ju = null, Yo = null;
    function to(e) {
      return Wa = e, ju = Is(), !0;
    }
    function df() {
      Wa = null, ju = null, Yo = null;
    }
    function El() {
      if (Yo)
        return Yo;
      var e, t = ju, a = t.length, i, o = Is(), s = o.length;
      for (e = 0; e < a && t[e] === o[e]; e++)
        ;
      var f = a - e;
      for (i = 1; i <= f && t[a - i] === o[s - i]; i++)
        ;
      var p = i > 1 ? 1 - i : void 0;
      return Yo = o.slice(e, p), Yo;
    }
    function Is() {
      return "value" in Wa ? Wa.value : Wa.textContent;
    }
    function no(e) {
      var t, a = e.keyCode;
      return "charCode" in e ? (t = e.charCode, t === 0 && a === 13 && (t = 13)) : t = a, t === 10 && (t = 13), t >= 32 || t === 13 ? t : 0;
    }
    function Lu() {
      return !0;
    }
    function Ys() {
      return !1;
    }
    function Jr(e) {
      function t(a, i, o, s, f) {
        this._reactName = a, this._targetInst = o, this.type = i, this.nativeEvent = s, this.target = f, this.currentTarget = null;
        for (var p in e)
          if (e.hasOwnProperty(p)) {
            var v = e[p];
            v ? this[p] = v(s) : this[p] = s[p];
          }
        var y = s.defaultPrevented != null ? s.defaultPrevented : s.returnValue === !1;
        return y ? this.isDefaultPrevented = Lu : this.isDefaultPrevented = Ys, this.isPropagationStopped = Ys, this;
      }
      return dt(t.prototype, {
        preventDefault: function() {
          this.defaultPrevented = !0;
          var a = this.nativeEvent;
          a && (a.preventDefault ? a.preventDefault() : typeof a.returnValue != "unknown" && (a.returnValue = !1), this.isDefaultPrevented = Lu);
        },
        stopPropagation: function() {
          var a = this.nativeEvent;
          a && (a.stopPropagation ? a.stopPropagation() : typeof a.cancelBubble != "unknown" && (a.cancelBubble = !0), this.isPropagationStopped = Lu);
        },
        /**
         * We release all dispatched `SyntheticEvent`s after each event loop, adding
         * them back into the pool. This allows a way to hold onto a reference that
         * won't be added back into the pool.
         */
        persist: function() {
        },
        /**
         * Checks if this event should be released back into the pool.
         *
         * @return {boolean} True if this should not be released, false otherwise.
         */
        isPersistent: Lu
      }), t;
    }
    var pr = {
      eventPhase: 0,
      bubbles: 0,
      cancelable: 0,
      timeStamp: function(e) {
        return e.timeStamp || Date.now();
      },
      defaultPrevented: 0,
      isTrusted: 0
    }, Zi = Jr(pr), ia = dt({}, pr, {
      view: 0,
      detail: 0
    }), Da = Jr(ia), pf, Ws, Wo;
    function xy(e) {
      e !== Wo && (Wo && e.type === "mousemove" ? (pf = e.screenX - Wo.screenX, Ws = e.screenY - Wo.screenY) : (pf = 0, Ws = 0), Wo = e);
    }
    var ji = dt({}, ia, {
      screenX: 0,
      screenY: 0,
      clientX: 0,
      clientY: 0,
      pageX: 0,
      pageY: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      getModifierState: Un,
      button: 0,
      buttons: 0,
      relatedTarget: function(e) {
        return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
      },
      movementX: function(e) {
        return "movementX" in e ? e.movementX : (xy(e), pf);
      },
      movementY: function(e) {
        return "movementY" in e ? e.movementY : Ws;
      }
    }), qd = Jr(ji), Kd = dt({}, ji, {
      dataTransfer: 0
    }), Qo = Jr(Kd), Xd = dt({}, ia, {
      relatedTarget: 0
    }), _l = Jr(Xd), uh = dt({}, pr, {
      animationName: 0,
      elapsedTime: 0,
      pseudoElement: 0
    }), sh = Jr(uh), Jd = dt({}, pr, {
      clipboardData: function(e) {
        return "clipboardData" in e ? e.clipboardData : window.clipboardData;
      }
    }), vf = Jr(Jd), Cy = dt({}, pr, {
      data: 0
    }), ch = Jr(Cy), fh = ch, dh = {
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
    }, Go = {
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
    };
    function by(e) {
      if (e.key) {
        var t = dh[e.key] || e.key;
        if (t !== "Unidentified")
          return t;
      }
      if (e.type === "keypress") {
        var a = no(e);
        return a === 13 ? "Enter" : String.fromCharCode(a);
      }
      return e.type === "keydown" || e.type === "keyup" ? Go[e.keyCode] || "Unidentified" : "";
    }
    var Mu = {
      Alt: "altKey",
      Control: "ctrlKey",
      Meta: "metaKey",
      Shift: "shiftKey"
    };
    function ph(e) {
      var t = this, a = t.nativeEvent;
      if (a.getModifierState)
        return a.getModifierState(e);
      var i = Mu[e];
      return i ? !!a[i] : !1;
    }
    function Un(e) {
      return ph;
    }
    var Ey = dt({}, ia, {
      key: by,
      code: 0,
      location: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      repeat: 0,
      locale: 0,
      getModifierState: Un,
      // Legacy Interface
      charCode: function(e) {
        return e.type === "keypress" ? no(e) : 0;
      },
      keyCode: function(e) {
        return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
      },
      which: function(e) {
        return e.type === "keypress" ? no(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
      }
    }), vh = Jr(Ey), _y = dt({}, ji, {
      pointerId: 0,
      width: 0,
      height: 0,
      pressure: 0,
      tangentialPressure: 0,
      tiltX: 0,
      tiltY: 0,
      twist: 0,
      pointerType: 0,
      isPrimary: 0
    }), hh = Jr(_y), mh = dt({}, ia, {
      touches: 0,
      targetTouches: 0,
      changedTouches: 0,
      altKey: 0,
      metaKey: 0,
      ctrlKey: 0,
      shiftKey: 0,
      getModifierState: Un
    }), yh = Jr(mh), Ty = dt({}, pr, {
      propertyName: 0,
      elapsedTime: 0,
      pseudoElement: 0
    }), pi = Jr(Ty), Zd = dt({}, ji, {
      deltaX: function(e) {
        return "deltaX" in e ? e.deltaX : (
          // Fallback to `wheelDeltaX` for Webkit and normalize (right is positive).
          "wheelDeltaX" in e ? -e.wheelDeltaX : 0
        );
      },
      deltaY: function(e) {
        return "deltaY" in e ? e.deltaY : (
          // Fallback to `wheelDeltaY` for Webkit and normalize (down is positive).
          "wheelDeltaY" in e ? -e.wheelDeltaY : (
            // Fallback to `wheelDelta` for IE<9 and normalize (down is positive).
            "wheelDelta" in e ? -e.wheelDelta : 0
          )
        );
      },
      deltaZ: 0,
      // Browsers without "deltaMode" is reporting in raw wheel delta where one
      // notch on the scroll is always +/- 120, roughly equivalent to pixels.
      // A good approximation of DOM_DELTA_LINE (1) is 5% of viewport size or
      // ~40 pixels, for DOM_DELTA_SCREEN (2) it is 87.5% of viewport size.
      deltaMode: 0
    }), Ry = Jr(Zd), ro = [9, 13, 27, 32], Qs = 229, Tl = In && "CompositionEvent" in window, ao = null;
    In && "documentMode" in document && (ao = document.documentMode);
    var ep = In && "TextEvent" in window && !ao, hf = In && (!Tl || ao && ao > 8 && ao <= 11), gh = 32, mf = String.fromCharCode(gh);
    function wy() {
      at("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), at("onCompositionEnd", ["compositionend", "focusout", "keydown", "keypress", "keyup", "mousedown"]), at("onCompositionStart", ["compositionstart", "focusout", "keydown", "keypress", "keyup", "mousedown"]), at("onCompositionUpdate", ["compositionupdate", "focusout", "keydown", "keypress", "keyup", "mousedown"]);
    }
    var tp = !1;
    function Sh(e) {
      return (e.ctrlKey || e.altKey || e.metaKey) && // ctrlKey && altKey is equivalent to AltGr, and is not a command.
      !(e.ctrlKey && e.altKey);
    }
    function yf(e) {
      switch (e) {
        case "compositionstart":
          return "onCompositionStart";
        case "compositionend":
          return "onCompositionEnd";
        case "compositionupdate":
          return "onCompositionUpdate";
      }
    }
    function gf(e, t) {
      return e === "keydown" && t.keyCode === Qs;
    }
    function np(e, t) {
      switch (e) {
        case "keyup":
          return ro.indexOf(t.keyCode) !== -1;
        case "keydown":
          return t.keyCode !== Qs;
        case "keypress":
        case "mousedown":
        case "focusout":
          return !0;
        default:
          return !1;
      }
    }
    function Sf(e) {
      var t = e.detail;
      return typeof t == "object" && "data" in t ? t.data : null;
    }
    function xh(e) {
      return e.locale === "ko";
    }
    var qo = !1;
    function rp(e, t, a, i, o) {
      var s, f;
      if (Tl ? s = yf(t) : qo ? np(t, i) && (s = "onCompositionEnd") : gf(t, i) && (s = "onCompositionStart"), !s)
        return null;
      hf && !xh(i) && (!qo && s === "onCompositionStart" ? qo = to(o) : s === "onCompositionEnd" && qo && (f = El()));
      var p = wh(a, s);
      if (p.length > 0) {
        var v = new ch(s, t, null, i, o);
        if (e.push({
          event: v,
          listeners: p
        }), f)
          v.data = f;
        else {
          var y = Sf(i);
          y !== null && (v.data = y);
        }
      }
    }
    function xf(e, t) {
      switch (e) {
        case "compositionend":
          return Sf(t);
        case "keypress":
          var a = t.which;
          return a !== gh ? null : (tp = !0, mf);
        case "textInput":
          var i = t.data;
          return i === mf && tp ? null : i;
        default:
          return null;
      }
    }
    function ap(e, t) {
      if (qo) {
        if (e === "compositionend" || !Tl && np(e, t)) {
          var a = El();
          return df(), qo = !1, a;
        }
        return null;
      }
      switch (e) {
        case "paste":
          return null;
        case "keypress":
          if (!Sh(t)) {
            if (t.char && t.char.length > 1)
              return t.char;
            if (t.which)
              return String.fromCharCode(t.which);
          }
          return null;
        case "compositionend":
          return hf && !xh(t) ? null : t.data;
        default:
          return null;
      }
    }
    function Cf(e, t, a, i, o) {
      var s;
      if (ep ? s = xf(t, i) : s = ap(t, i), !s)
        return null;
      var f = wh(a, "onBeforeInput");
      if (f.length > 0) {
        var p = new fh("onBeforeInput", "beforeinput", null, i, o);
        e.push({
          event: p,
          listeners: f
        }), p.data = s;
      }
    }
    function Ch(e, t, a, i, o, s, f) {
      rp(e, t, a, i, o), Cf(e, t, a, i, o);
    }
    var ky = {
      color: !0,
      date: !0,
      datetime: !0,
      "datetime-local": !0,
      email: !0,
      month: !0,
      number: !0,
      password: !0,
      range: !0,
      search: !0,
      tel: !0,
      text: !0,
      time: !0,
      url: !0,
      week: !0
    };
    function Gs(e) {
      var t = e && e.nodeName && e.nodeName.toLowerCase();
      return t === "input" ? !!ky[e.type] : t === "textarea";
    }
    /**
     * Checks if an event is supported in the current execution environment.
     *
     * NOTE: This will not work correctly for non-generic events such as `change`,
     * `reset`, `load`, `error`, and `select`.
     *
     * Borrows from Modernizr.
     *
     * @param {string} eventNameSuffix Event name, e.g. "click".
     * @return {boolean} True if the event is supported.
     * @internal
     * @license Modernizr 3.0.0pre (Custom Build) | MIT
     */
    function Dy(e) {
      if (!In)
        return !1;
      var t = "on" + e, a = t in document;
      if (!a) {
        var i = document.createElement("div");
        i.setAttribute(t, "return;"), a = typeof i[t] == "function";
      }
      return a;
    }
    function qs() {
      at("onChange", ["change", "click", "focusin", "focusout", "input", "keydown", "keyup", "selectionchange"]);
    }
    function bh(e, t, a, i) {
      yu(i);
      var o = wh(t, "onChange");
      if (o.length > 0) {
        var s = new Zi("onChange", "change", null, a, i);
        e.push({
          event: s,
          listeners: o
        });
      }
    }
    var io = null, n = null;
    function r(e) {
      var t = e.nodeName && e.nodeName.toLowerCase();
      return t === "select" || t === "input" && e.type === "file";
    }
    function l(e) {
      var t = [];
      bh(t, n, e, Sd(e)), Mv(u, t);
    }
    function u(e) {
      Ux(e, 0);
    }
    function c(e) {
      var t = wf(e);
      if (Pi(t))
        return e;
    }
    function d(e, t) {
      if (e === "change")
        return t;
    }
    var m = !1;
    In && (m = Dy("input") && (!document.documentMode || document.documentMode > 9));
    function _(e, t) {
      io = e, n = t, io.attachEvent("onpropertychange", V);
    }
    function k() {
      io && (io.detachEvent("onpropertychange", V), io = null, n = null);
    }
    function V(e) {
      e.propertyName === "value" && c(n) && l(e);
    }
    function ee(e, t, a) {
      e === "focusin" ? (k(), _(t, a)) : e === "focusout" && k();
    }
    function re(e, t) {
      if (e === "selectionchange" || e === "keyup" || e === "keydown")
        return c(n);
    }
    function Z(e) {
      var t = e.nodeName;
      return t && t.toLowerCase() === "input" && (e.type === "checkbox" || e.type === "radio");
    }
    function be(e, t) {
      if (e === "click")
        return c(t);
    }
    function ke(e, t) {
      if (e === "input" || e === "change")
        return c(t);
    }
    function Le(e) {
      var t = e._wrapperState;
      !t || !t.controlled || e.type !== "number" || Be(e, "number", e.value);
    }
    function er(e, t, a, i, o, s, f) {
      var p = a ? wf(a) : window, v, y;
      if (r(p) ? v = d : Gs(p) ? m ? v = ke : (v = re, y = ee) : Z(p) && (v = be), v) {
        var x = v(t, a);
        if (x) {
          bh(e, x, i, o);
          return;
        }
      }
      y && y(t, p, a), t === "focusout" && Le(p);
    }
    function M() {
      un("onMouseEnter", ["mouseout", "mouseover"]), un("onMouseLeave", ["mouseout", "mouseover"]), un("onPointerEnter", ["pointerout", "pointerover"]), un("onPointerLeave", ["pointerout", "pointerover"]);
    }
    function N(e, t, a, i, o, s, f) {
      var p = t === "mouseover" || t === "pointerover", v = t === "mouseout" || t === "pointerout";
      if (p && !fs(i)) {
        var y = i.relatedTarget || i.fromElement;
        if (y && (Js(y) || gp(y)))
          return;
      }
      if (!(!v && !p)) {
        var x;
        if (o.window === o)
          x = o;
        else {
          var O = o.ownerDocument;
          O ? x = O.defaultView || O.parentWindow : x = window;
        }
        var D, H;
        if (v) {
          var $ = i.relatedTarget || i.toElement;
          if (D = a, H = $ ? Js($) : null, H !== null) {
            var Y = Va(H);
            (H !== Y || H.tag !== se && H.tag !== Me) && (H = null);
          }
        } else
          D = null, H = a;
        if (D !== H) {
          var ye = qd, Ie = "onMouseLeave", Ae = "onMouseEnter", qt = "mouse";
          (t === "pointerout" || t === "pointerover") && (ye = hh, Ie = "onPointerLeave", Ae = "onPointerEnter", qt = "pointer");
          var Ut = D == null ? x : wf(D), z = H == null ? x : wf(H), W = new ye(Ie, qt + "leave", D, i, o);
          W.target = Ut, W.relatedTarget = z;
          var A = null, ae = Js(o);
          if (ae === a) {
            var _e = new ye(Ae, qt + "enter", H, i, o);
            _e.target = z, _e.relatedTarget = Ut, A = _e;
          }
          qE(e, W, A, D, H);
        }
      }
    }
    function U(e, t) {
      return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
    }
    var te = typeof Object.is == "function" ? Object.is : U;
    function De(e, t) {
      if (te(e, t))
        return !0;
      if (typeof e != "object" || e === null || typeof t != "object" || t === null)
        return !1;
      var a = Object.keys(e), i = Object.keys(t);
      if (a.length !== i.length)
        return !1;
      for (var o = 0; o < a.length; o++) {
        var s = a[o];
        if (!Er.call(t, s) || !te(e[s], t[s]))
          return !1;
      }
      return !0;
    }
    function Qe(e) {
      for (; e && e.firstChild; )
        e = e.firstChild;
      return e;
    }
    function Ke(e) {
      for (; e; ) {
        if (e.nextSibling)
          return e.nextSibling;
        e = e.parentNode;
      }
    }
    function ut(e, t) {
      for (var a = Qe(e), i = 0, o = 0; a; ) {
        if (a.nodeType === vl) {
          if (o = i + a.textContent.length, i <= t && o >= t)
            return {
              node: a,
              offset: t - i
            };
          i = o;
        }
        a = Qe(Ke(a));
      }
    }
    function Nr(e) {
      var t = e.ownerDocument, a = t && t.defaultView || window, i = a.getSelection && a.getSelection();
      if (!i || i.rangeCount === 0)
        return null;
      var o = i.anchorNode, s = i.anchorOffset, f = i.focusNode, p = i.focusOffset;
      try {
        o.nodeType, f.nodeType;
      } catch {
        return null;
      }
      return tn(e, o, s, f, p);
    }
    function tn(e, t, a, i, o) {
      var s = 0, f = -1, p = -1, v = 0, y = 0, x = e, O = null;
      e: for (; ; ) {
        for (var D = null; x === t && (a === 0 || x.nodeType === vl) && (f = s + a), x === i && (o === 0 || x.nodeType === vl) && (p = s + o), x.nodeType === vl && (s += x.nodeValue.length), (D = x.firstChild) !== null; )
          O = x, x = D;
        for (; ; ) {
          if (x === e)
            break e;
          if (O === t && ++v === a && (f = s), O === i && ++y === o && (p = s), (D = x.nextSibling) !== null)
            break;
          x = O, O = x.parentNode;
        }
        x = D;
      }
      return f === -1 || p === -1 ? null : {
        start: f,
        end: p
      };
    }
    function lo(e, t) {
      var a = e.ownerDocument || document, i = a && a.defaultView || window;
      if (i.getSelection) {
        var o = i.getSelection(), s = e.textContent.length, f = Math.min(t.start, s), p = t.end === void 0 ? f : Math.min(t.end, s);
        if (!o.extend && f > p) {
          var v = p;
          p = f, f = v;
        }
        var y = ut(e, f), x = ut(e, p);
        if (y && x) {
          if (o.rangeCount === 1 && o.anchorNode === y.node && o.anchorOffset === y.offset && o.focusNode === x.node && o.focusOffset === x.offset)
            return;
          var O = a.createRange();
          O.setStart(y.node, y.offset), o.removeAllRanges(), f > p ? (o.addRange(O), o.extend(x.node, x.offset)) : (O.setEnd(x.node, x.offset), o.addRange(O));
        }
      }
    }
    function Eh(e) {
      return e && e.nodeType === vl;
    }
    function Rx(e, t) {
      return !e || !t ? !1 : e === t ? !0 : Eh(e) ? !1 : Eh(t) ? Rx(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1;
    }
    function OE(e) {
      return e && e.ownerDocument && Rx(e.ownerDocument.documentElement, e);
    }
    function jE(e) {
      try {
        return typeof e.contentWindow.location.href == "string";
      } catch {
        return !1;
      }
    }
    function wx() {
      for (var e = window, t = ri(); t instanceof e.HTMLIFrameElement; ) {
        if (jE(t))
          e = t.contentWindow;
        else
          return t;
        t = ri(e.document);
      }
      return t;
    }
    function Ny(e) {
      var t = e && e.nodeName && e.nodeName.toLowerCase();
      return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
    }
    function LE() {
      var e = wx();
      return {
        focusedElem: e,
        selectionRange: Ny(e) ? zE(e) : null
      };
    }
    function ME(e) {
      var t = wx(), a = e.focusedElem, i = e.selectionRange;
      if (t !== a && OE(a)) {
        i !== null && Ny(a) && AE(a, i);
        for (var o = [], s = a; s = s.parentNode; )
          s.nodeType === Sa && o.push({
            element: s,
            left: s.scrollLeft,
            top: s.scrollTop
          });
        typeof a.focus == "function" && a.focus();
        for (var f = 0; f < o.length; f++) {
          var p = o[f];
          p.element.scrollLeft = p.left, p.element.scrollTop = p.top;
        }
      }
    }
    function zE(e) {
      var t;
      return "selectionStart" in e ? t = {
        start: e.selectionStart,
        end: e.selectionEnd
      } : t = Nr(e), t || {
        start: 0,
        end: 0
      };
    }
    function AE(e, t) {
      var a = t.start, i = t.end;
      i === void 0 && (i = a), "selectionStart" in e ? (e.selectionStart = a, e.selectionEnd = Math.min(i, e.value.length)) : lo(e, t);
    }
    var UE = In && "documentMode" in document && document.documentMode <= 11;
    function FE() {
      at("onSelect", ["focusout", "contextmenu", "dragend", "focusin", "keydown", "keyup", "mousedown", "mouseup", "selectionchange"]);
    }
    var bf = null, Oy = null, ip = null, jy = !1;
    function HE(e) {
      if ("selectionStart" in e && Ny(e))
        return {
          start: e.selectionStart,
          end: e.selectionEnd
        };
      var t = e.ownerDocument && e.ownerDocument.defaultView || window, a = t.getSelection();
      return {
        anchorNode: a.anchorNode,
        anchorOffset: a.anchorOffset,
        focusNode: a.focusNode,
        focusOffset: a.focusOffset
      };
    }
    function PE(e) {
      return e.window === e ? e.document : e.nodeType === hl ? e : e.ownerDocument;
    }
    function kx(e, t, a) {
      var i = PE(a);
      if (!(jy || bf == null || bf !== ri(i))) {
        var o = HE(bf);
        if (!ip || !De(ip, o)) {
          ip = o;
          var s = wh(Oy, "onSelect");
          if (s.length > 0) {
            var f = new Zi("onSelect", "select", null, t, a);
            e.push({
              event: f,
              listeners: s
            }), f.target = bf;
          }
        }
      }
    }
    function VE(e, t, a, i, o, s, f) {
      var p = a ? wf(a) : window;
      switch (t) {
        // Track the input node that has focus.
        case "focusin":
          (Gs(p) || p.contentEditable === "true") && (bf = p, Oy = a, ip = null);
          break;
        case "focusout":
          bf = null, Oy = null, ip = null;
          break;
        // Don't fire the event while the user is dragging. This matches the
        // semantics of the native select event.
        case "mousedown":
          jy = !0;
          break;
        case "contextmenu":
        case "mouseup":
        case "dragend":
          jy = !1, kx(e, i, o);
          break;
        // Chrome and IE fire non-standard event when selection is changed (and
        // sometimes when it hasn't). IE's event fires out of order with respect
        // to key and input events on deletion, so we discard it.
        //
        // Firefox doesn't support selectionchange, so check selection status
        // after each key entry. The selection changes after keydown and before
        // keyup, but we check on keydown as well in the case of holding down a
        // key, when multiple keydown events are fired but only one keyup is.
        // This is also our approach for IE handling, for the reason above.
        case "selectionchange":
          if (UE)
            break;
        // falls through
        case "keydown":
        case "keyup":
          kx(e, i, o);
      }
    }
    function _h(e, t) {
      var a = {};
      return a[e.toLowerCase()] = t.toLowerCase(), a["Webkit" + e] = "webkit" + t, a["Moz" + e] = "moz" + t, a;
    }
    var Ef = {
      animationend: _h("Animation", "AnimationEnd"),
      animationiteration: _h("Animation", "AnimationIteration"),
      animationstart: _h("Animation", "AnimationStart"),
      transitionend: _h("Transition", "TransitionEnd")
    }, Ly = {}, Dx = {};
    In && (Dx = document.createElement("div").style, "AnimationEvent" in window || (delete Ef.animationend.animation, delete Ef.animationiteration.animation, delete Ef.animationstart.animation), "TransitionEvent" in window || delete Ef.transitionend.transition);
    function Th(e) {
      if (Ly[e])
        return Ly[e];
      if (!Ef[e])
        return e;
      var t = Ef[e];
      for (var a in t)
        if (t.hasOwnProperty(a) && a in Dx)
          return Ly[e] = t[a];
      return e;
    }
    var Nx = Th("animationend"), Ox = Th("animationiteration"), jx = Th("animationstart"), Lx = Th("transitionend"), Mx = /* @__PURE__ */ new Map(), zx = ["abort", "auxClick", "cancel", "canPlay", "canPlayThrough", "click", "close", "contextMenu", "copy", "cut", "drag", "dragEnd", "dragEnter", "dragExit", "dragLeave", "dragOver", "dragStart", "drop", "durationChange", "emptied", "encrypted", "ended", "error", "gotPointerCapture", "input", "invalid", "keyDown", "keyPress", "keyUp", "load", "loadedData", "loadedMetadata", "loadStart", "lostPointerCapture", "mouseDown", "mouseMove", "mouseOut", "mouseOver", "mouseUp", "paste", "pause", "play", "playing", "pointerCancel", "pointerDown", "pointerMove", "pointerOut", "pointerOver", "pointerUp", "progress", "rateChange", "reset", "resize", "seeked", "seeking", "stalled", "submit", "suspend", "timeUpdate", "touchCancel", "touchEnd", "touchStart", "volumeChange", "scroll", "toggle", "touchMove", "waiting", "wheel"];
    function zu(e, t) {
      Mx.set(e, t), at(t, [e]);
    }
    function $E() {
      for (var e = 0; e < zx.length; e++) {
        var t = zx[e], a = t.toLowerCase(), i = t[0].toUpperCase() + t.slice(1);
        zu(a, "on" + i);
      }
      zu(Nx, "onAnimationEnd"), zu(Ox, "onAnimationIteration"), zu(jx, "onAnimationStart"), zu("dblclick", "onDoubleClick"), zu("focusin", "onFocus"), zu("focusout", "onBlur"), zu(Lx, "onTransitionEnd");
    }
    function BE(e, t, a, i, o, s, f) {
      var p = Mx.get(t);
      if (p !== void 0) {
        var v = Zi, y = t;
        switch (t) {
          case "keypress":
            if (no(i) === 0)
              return;
          /* falls through */
          case "keydown":
          case "keyup":
            v = vh;
            break;
          case "focusin":
            y = "focus", v = _l;
            break;
          case "focusout":
            y = "blur", v = _l;
            break;
          case "beforeblur":
          case "afterblur":
            v = _l;
            break;
          case "click":
            if (i.button === 2)
              return;
          /* falls through */
          case "auxclick":
          case "dblclick":
          case "mousedown":
          case "mousemove":
          case "mouseup":
          // TODO: Disabled elements should not respond to mouse events
          /* falls through */
          case "mouseout":
          case "mouseover":
          case "contextmenu":
            v = qd;
            break;
          case "drag":
          case "dragend":
          case "dragenter":
          case "dragexit":
          case "dragleave":
          case "dragover":
          case "dragstart":
          case "drop":
            v = Qo;
            break;
          case "touchcancel":
          case "touchend":
          case "touchmove":
          case "touchstart":
            v = yh;
            break;
          case Nx:
          case Ox:
          case jx:
            v = sh;
            break;
          case Lx:
            v = pi;
            break;
          case "scroll":
            v = Da;
            break;
          case "wheel":
            v = Ry;
            break;
          case "copy":
          case "cut":
          case "paste":
            v = vf;
            break;
          case "gotpointercapture":
          case "lostpointercapture":
          case "pointercancel":
          case "pointerdown":
          case "pointermove":
          case "pointerout":
          case "pointerover":
          case "pointerup":
            v = hh;
            break;
        }
        var x = (s & ai) !== 0;
        {
          var O = !x && // TODO: ideally, we'd eventually add all events from
          // nonDelegatedEvents list in DOMPluginEventSystem.
          // Then we can remove this special list.
          // This is a breaking change that can wait until React 18.
          t === "scroll", D = QE(a, p, i.type, x, O);
          if (D.length > 0) {
            var H = new v(p, y, null, i, o);
            e.push({
              event: H,
              listeners: D
            });
          }
        }
      }
    }
    $E(), M(), qs(), FE(), wy();
    function IE(e, t, a, i, o, s, f) {
      BE(e, t, a, i, o, s);
      var p = (s & gd) === 0;
      p && (N(e, t, a, i, o), er(e, t, a, i, o), VE(e, t, a, i, o), Ch(e, t, a, i, o));
    }
    var lp = ["abort", "canplay", "canplaythrough", "durationchange", "emptied", "encrypted", "ended", "error", "loadeddata", "loadedmetadata", "loadstart", "pause", "play", "playing", "progress", "ratechange", "resize", "seeked", "seeking", "stalled", "suspend", "timeupdate", "volumechange", "waiting"], My = new Set(["cancel", "close", "invalid", "load", "scroll", "toggle"].concat(lp));
    function Ax(e, t, a) {
      var i = e.type || "unknown-event";
      e.currentTarget = a, Bi(i, t, void 0, e), e.currentTarget = null;
    }
    function YE(e, t, a) {
      var i;
      if (a)
        for (var o = t.length - 1; o >= 0; o--) {
          var s = t[o], f = s.instance, p = s.currentTarget, v = s.listener;
          if (f !== i && e.isPropagationStopped())
            return;
          Ax(e, v, p), i = f;
        }
      else
        for (var y = 0; y < t.length; y++) {
          var x = t[y], O = x.instance, D = x.currentTarget, H = x.listener;
          if (O !== i && e.isPropagationStopped())
            return;
          Ax(e, H, D), i = O;
        }
    }
    function Ux(e, t) {
      for (var a = (t & ai) !== 0, i = 0; i < e.length; i++) {
        var o = e[i], s = o.event, f = o.listeners;
        YE(s, f, a);
      }
      vs();
    }
    function WE(e, t, a, i, o) {
      var s = Sd(a), f = [];
      IE(f, e, i, a, s, t), Ux(f, t);
    }
    function Bn(e, t) {
      My.has(e) || g('Did not expect a listenToNonDelegatedEvent() call for "%s". This is a bug in React. Please file an issue.', e);
      var a = !1, i = b_(t), o = KE(e);
      i.has(o) || (Fx(t, e, Cc, a), i.add(o));
    }
    function zy(e, t, a) {
      My.has(e) && !t && g('Did not expect a listenToNativeEvent() call for "%s" in the bubble phase. This is a bug in React. Please file an issue.', e);
      var i = 0;
      t && (i |= ai), Fx(a, e, i, t);
    }
    var Rh = "_reactListening" + Math.random().toString(36).slice(2);
    function op(e) {
      if (!e[Rh]) {
        e[Rh] = !0, St.forEach(function(a) {
          a !== "selectionchange" && (My.has(a) || zy(a, !1, e), zy(a, !0, e));
        });
        var t = e.nodeType === hl ? e : e.ownerDocument;
        t !== null && (t[Rh] || (t[Rh] = !0, zy("selectionchange", !1, t)));
      }
    }
    function Fx(e, t, a, i, o) {
      var s = Hr(e, t, a), f = void 0;
      ps && (t === "touchstart" || t === "touchmove" || t === "wheel") && (f = !0), e = e, i ? f !== void 0 ? Gd(e, t, s, f) : ka(e, t, s) : f !== void 0 ? Ou(e, t, s, f) : Bs(e, t, s);
    }
    function Hx(e, t) {
      return e === t || e.nodeType === lr && e.parentNode === t;
    }
    function Ay(e, t, a, i, o) {
      var s = i;
      if ((t & yd) === 0 && (t & Cc) === 0) {
        var f = o;
        if (i !== null) {
          var p = i;
          e: for (; ; ) {
            if (p === null)
              return;
            var v = p.tag;
            if (v === ne || v === Te) {
              var y = p.stateNode.containerInfo;
              if (Hx(y, f))
                break;
              if (v === Te)
                for (var x = p.return; x !== null; ) {
                  var O = x.tag;
                  if (O === ne || O === Te) {
                    var D = x.stateNode.containerInfo;
                    if (Hx(D, f))
                      return;
                  }
                  x = x.return;
                }
              for (; y !== null; ) {
                var H = Js(y);
                if (H === null)
                  return;
                var $ = H.tag;
                if ($ === se || $ === Me) {
                  p = s = H;
                  continue e;
                }
                y = y.parentNode;
              }
            }
            p = p.return;
          }
        }
      }
      Mv(function() {
        return WE(e, t, a, s);
      });
    }
    function up(e, t, a) {
      return {
        instance: e,
        listener: t,
        currentTarget: a
      };
    }
    function QE(e, t, a, i, o, s) {
      for (var f = t !== null ? t + "Capture" : null, p = i ? f : t, v = [], y = e, x = null; y !== null; ) {
        var O = y, D = O.stateNode, H = O.tag;
        if (H === se && D !== null && (x = D, p !== null)) {
          var $ = Bl(y, p);
          $ != null && v.push(up(y, $, x));
        }
        if (o)
          break;
        y = y.return;
      }
      return v;
    }
    function wh(e, t) {
      for (var a = t + "Capture", i = [], o = e; o !== null; ) {
        var s = o, f = s.stateNode, p = s.tag;
        if (p === se && f !== null) {
          var v = f, y = Bl(o, a);
          y != null && i.unshift(up(o, y, v));
          var x = Bl(o, t);
          x != null && i.push(up(o, x, v));
        }
        o = o.return;
      }
      return i;
    }
    function _f(e) {
      if (e === null)
        return null;
      do
        e = e.return;
      while (e && e.tag !== se);
      return e || null;
    }
    function GE(e, t) {
      for (var a = e, i = t, o = 0, s = a; s; s = _f(s))
        o++;
      for (var f = 0, p = i; p; p = _f(p))
        f++;
      for (; o - f > 0; )
        a = _f(a), o--;
      for (; f - o > 0; )
        i = _f(i), f--;
      for (var v = o; v--; ) {
        if (a === i || i !== null && a === i.alternate)
          return a;
        a = _f(a), i = _f(i);
      }
      return null;
    }
    function Px(e, t, a, i, o) {
      for (var s = t._reactName, f = [], p = a; p !== null && p !== i; ) {
        var v = p, y = v.alternate, x = v.stateNode, O = v.tag;
        if (y !== null && y === i)
          break;
        if (O === se && x !== null) {
          var D = x;
          if (o) {
            var H = Bl(p, s);
            H != null && f.unshift(up(p, H, D));
          } else if (!o) {
            var $ = Bl(p, s);
            $ != null && f.push(up(p, $, D));
          }
        }
        p = p.return;
      }
      f.length !== 0 && e.push({
        event: t,
        listeners: f
      });
    }
    function qE(e, t, a, i, o) {
      var s = i && o ? GE(i, o) : null;
      i !== null && Px(e, t, i, s, !1), o !== null && a !== null && Px(e, a, o, s, !0);
    }
    function KE(e, t) {
      return e + "__bubble";
    }
    var vi = !1, sp = "dangerouslySetInnerHTML", kh = "suppressContentEditableWarning", Au = "suppressHydrationWarning", Vx = "autoFocus", Ks = "children", Xs = "style", Dh = "__html", Uy, Nh, cp, $x, Oh, Bx, Ix;
    Uy = {
      // There are working polyfills for <dialog>. Let people use it.
      dialog: !0,
      // Electron ships a custom <webview> tag to display external web content in
      // an isolated frame and process.
      // This tag is not present in non Electron environments such as JSDom which
      // is often used for testing purposes.
      // @see https://electronjs.org/docs/api/webview-tag
      webview: !0
    }, Nh = function(e, t) {
      vd(e, t), Sc(e, t), Ov(e, t, {
        registrationNameDependencies: rt,
        possibleRegistrationNames: xt
      });
    }, Bx = In && !document.documentMode, cp = function(e, t, a) {
      if (!vi) {
        var i = jh(a), o = jh(t);
        o !== i && (vi = !0, g("Prop `%s` did not match. Server: %s Client: %s", e, JSON.stringify(o), JSON.stringify(i)));
      }
    }, $x = function(e) {
      if (!vi) {
        vi = !0;
        var t = [];
        e.forEach(function(a) {
          t.push(a);
        }), g("Extra attributes from the server: %s", t);
      }
    }, Oh = function(e, t) {
      t === !1 ? g("Expected `%s` listener to be a function, instead got `false`.\n\nIf you used to conditionally omit it with %s={condition && value}, pass %s={condition ? value : undefined} instead.", e, e, e) : g("Expected `%s` listener to be a function, instead got a value of `%s` type.", e, typeof t);
    }, Ix = function(e, t) {
      var a = e.namespaceURI === pl ? e.ownerDocument.createElement(e.tagName) : e.ownerDocument.createElementNS(e.namespaceURI, e.tagName);
      return a.innerHTML = t, a.innerHTML;
    };
    var XE = /\r\n?/g, JE = /\u0000|\uFFFD/g;
    function jh(e) {
      Qn(e);
      var t = typeof e == "string" ? e : "" + e;
      return t.replace(XE, `
`).replace(JE, "");
    }
    function Lh(e, t, a, i) {
      var o = jh(t), s = jh(e);
      if (s !== o && (i && (vi || (vi = !0, g('Text content did not match. Server: "%s" Client: "%s"', s, o))), a && Se))
        throw new Error("Text content does not match server-rendered HTML.");
    }
    function Yx(e) {
      return e.nodeType === hl ? e : e.ownerDocument;
    }
    function ZE() {
    }
    function Mh(e) {
      e.onclick = ZE;
    }
    function e1(e, t, a, i, o) {
      for (var s in i)
        if (i.hasOwnProperty(s)) {
          var f = i[s];
          if (s === Xs)
            f && Object.freeze(f), Tv(t, f);
          else if (s === sp) {
            var p = f ? f[Dh] : void 0;
            p != null && pv(t, p);
          } else if (s === Ks)
            if (typeof f == "string") {
              var v = e !== "textarea" || f !== "";
              v && pu(t, f);
            } else typeof f == "number" && pu(t, "" + f);
          else s === kh || s === Au || s === Vx || (rt.hasOwnProperty(s) ? f != null && (typeof f != "function" && Oh(s, f), s === "onScroll" && Bn("scroll", t)) : f != null && Mr(t, s, f, o));
        }
    }
    function t1(e, t, a, i) {
      for (var o = 0; o < t.length; o += 2) {
        var s = t[o], f = t[o + 1];
        s === Xs ? Tv(e, f) : s === sp ? pv(e, f) : s === Ks ? pu(e, f) : Mr(e, s, f, i);
      }
    }
    function n1(e, t, a, i) {
      var o, s = Yx(a), f, p = i;
      if (p === pl && (p = od(e)), p === pl) {
        if (o = Vl(e, t), !o && e !== e.toLowerCase() && g("<%s /> is using incorrect casing. Use PascalCase for React components, or lowercase for HTML elements.", e), e === "script") {
          var v = s.createElement("div");
          v.innerHTML = "<script><\/script>";
          var y = v.firstChild;
          f = v.removeChild(y);
        } else if (typeof t.is == "string")
          f = s.createElement(e, {
            is: t.is
          });
        else if (f = s.createElement(e), e === "select") {
          var x = f;
          t.multiple ? x.multiple = !0 : t.size && (x.size = t.size);
        }
      } else
        f = s.createElementNS(p, e);
      return p === pl && !o && Object.prototype.toString.call(f) === "[object HTMLUnknownElement]" && !Er.call(Uy, e) && (Uy[e] = !0, g("The tag <%s> is unrecognized in this browser. If you meant to render a React component, start its name with an uppercase letter.", e)), f;
    }
    function r1(e, t) {
      return Yx(t).createTextNode(e);
    }
    function a1(e, t, a, i) {
      var o = Vl(t, a);
      Nh(t, a);
      var s;
      switch (t) {
        case "dialog":
          Bn("cancel", e), Bn("close", e), s = a;
          break;
        case "iframe":
        case "object":
        case "embed":
          Bn("load", e), s = a;
          break;
        case "video":
        case "audio":
          for (var f = 0; f < lp.length; f++)
            Bn(lp[f], e);
          s = a;
          break;
        case "source":
          Bn("error", e), s = a;
          break;
        case "img":
        case "image":
        case "link":
          Bn("error", e), Bn("load", e), s = a;
          break;
        case "details":
          Bn("toggle", e), s = a;
          break;
        case "input":
          Ri(e, a), s = du(e, a), Bn("invalid", e);
          break;
        case "option":
          Kt(e, a), s = a;
          break;
        case "select":
          Eo(e, a), s = as(e, a), Bn("invalid", e);
          break;
        case "textarea":
          ad(e, a), s = rd(e, a), Bn("invalid", e);
          break;
        default:
          s = a;
      }
      switch (yc(t, s), e1(t, e, i, s, o), t) {
        case "input":
          Ti(e), P(e, a, !1);
          break;
        case "textarea":
          Ti(e), fv(e);
          break;
        case "option":
          wn(e, a);
          break;
        case "select":
          td(e, a);
          break;
        default:
          typeof s.onClick == "function" && Mh(e);
          break;
      }
    }
    function i1(e, t, a, i, o) {
      Nh(t, i);
      var s = null, f, p;
      switch (t) {
        case "input":
          f = du(e, a), p = du(e, i), s = [];
          break;
        case "select":
          f = as(e, a), p = as(e, i), s = [];
          break;
        case "textarea":
          f = rd(e, a), p = rd(e, i), s = [];
          break;
        default:
          f = a, p = i, typeof f.onClick != "function" && typeof p.onClick == "function" && Mh(e);
          break;
      }
      yc(t, p);
      var v, y, x = null;
      for (v in f)
        if (!(p.hasOwnProperty(v) || !f.hasOwnProperty(v) || f[v] == null))
          if (v === Xs) {
            var O = f[v];
            for (y in O)
              O.hasOwnProperty(y) && (x || (x = {}), x[y] = "");
          } else v === sp || v === Ks || v === kh || v === Au || v === Vx || (rt.hasOwnProperty(v) ? s || (s = []) : (s = s || []).push(v, null));
      for (v in p) {
        var D = p[v], H = f != null ? f[v] : void 0;
        if (!(!p.hasOwnProperty(v) || D === H || D == null && H == null))
          if (v === Xs)
            if (D && Object.freeze(D), H) {
              for (y in H)
                H.hasOwnProperty(y) && (!D || !D.hasOwnProperty(y)) && (x || (x = {}), x[y] = "");
              for (y in D)
                D.hasOwnProperty(y) && H[y] !== D[y] && (x || (x = {}), x[y] = D[y]);
            } else
              x || (s || (s = []), s.push(v, x)), x = D;
          else if (v === sp) {
            var $ = D ? D[Dh] : void 0, Y = H ? H[Dh] : void 0;
            $ != null && Y !== $ && (s = s || []).push(v, $);
          } else v === Ks ? (typeof D == "string" || typeof D == "number") && (s = s || []).push(v, "" + D) : v === kh || v === Au || (rt.hasOwnProperty(v) ? (D != null && (typeof D != "function" && Oh(v, D), v === "onScroll" && Bn("scroll", e)), !s && H !== D && (s = [])) : (s = s || []).push(v, D));
      }
      return x && (cy(x, p[Xs]), (s = s || []).push(Xs, x)), s;
    }
    function l1(e, t, a, i, o) {
      a === "input" && o.type === "radio" && o.name != null && h(e, o);
      var s = Vl(a, i), f = Vl(a, o);
      switch (t1(e, t, s, f), a) {
        case "input":
          T(e, o);
          break;
        case "textarea":
          cv(e, o);
          break;
        case "select":
          vc(e, o);
          break;
      }
    }
    function o1(e) {
      {
        var t = e.toLowerCase();
        return ss.hasOwnProperty(t) && ss[t] || null;
      }
    }
    function u1(e, t, a, i, o, s, f) {
      var p, v;
      switch (p = Vl(t, a), Nh(t, a), t) {
        case "dialog":
          Bn("cancel", e), Bn("close", e);
          break;
        case "iframe":
        case "object":
        case "embed":
          Bn("load", e);
          break;
        case "video":
        case "audio":
          for (var y = 0; y < lp.length; y++)
            Bn(lp[y], e);
          break;
        case "source":
          Bn("error", e);
          break;
        case "img":
        case "image":
        case "link":
          Bn("error", e), Bn("load", e);
          break;
        case "details":
          Bn("toggle", e);
          break;
        case "input":
          Ri(e, a), Bn("invalid", e);
          break;
        case "option":
          Kt(e, a);
          break;
        case "select":
          Eo(e, a), Bn("invalid", e);
          break;
        case "textarea":
          ad(e, a), Bn("invalid", e);
          break;
      }
      yc(t, a);
      {
        v = /* @__PURE__ */ new Set();
        for (var x = e.attributes, O = 0; O < x.length; O++) {
          var D = x[O].name.toLowerCase();
          switch (D) {
            // Controlled attributes are not validated
            // TODO: Only ignore them on controlled tags.
            case "value":
              break;
            case "checked":
              break;
            case "selected":
              break;
            default:
              v.add(x[O].name);
          }
        }
      }
      var H = null;
      for (var $ in a)
        if (a.hasOwnProperty($)) {
          var Y = a[$];
          if ($ === Ks)
            typeof Y == "string" ? e.textContent !== Y && (a[Au] !== !0 && Lh(e.textContent, Y, s, f), H = [Ks, Y]) : typeof Y == "number" && e.textContent !== "" + Y && (a[Au] !== !0 && Lh(e.textContent, Y, s, f), H = [Ks, "" + Y]);
          else if (rt.hasOwnProperty($))
            Y != null && (typeof Y != "function" && Oh($, Y), $ === "onScroll" && Bn("scroll", e));
          else if (f && // Convince Flow we've calculated it (it's DEV-only in this method.)
          typeof p == "boolean") {
            var ye = void 0, Ie = yn($);
            if (a[Au] !== !0) {
              if (!($ === kh || $ === Au || // Controlled attributes are not validated
              // TODO: Only ignore them on controlled tags.
              $ === "value" || $ === "checked" || $ === "selected")) {
                if ($ === sp) {
                  var Ae = e.innerHTML, qt = Y ? Y[Dh] : void 0;
                  if (qt != null) {
                    var Ut = Ix(e, qt);
                    Ut !== Ae && cp($, Ae, Ut);
                  }
                } else if ($ === Xs) {
                  if (v.delete($), Bx) {
                    var z = uy(Y);
                    ye = e.getAttribute("style"), z !== ye && cp($, ye, z);
                  }
                } else if (p && !j)
                  v.delete($.toLowerCase()), ye = Ci(e, $, Y), Y !== ye && cp($, ye, Y);
                else if (!Rn($, Ie, p) && !rr($, Y, Ie, p)) {
                  var W = !1;
                  if (Ie !== null)
                    v.delete(Ie.attributeName), ye = ei(e, $, Y, Ie);
                  else {
                    var A = i;
                    if (A === pl && (A = od(t)), A === pl)
                      v.delete($.toLowerCase());
                    else {
                      var ae = o1($);
                      ae !== null && ae !== $ && (W = !0, v.delete(ae)), v.delete($);
                    }
                    ye = Ci(e, $, Y);
                  }
                  var _e = j;
                  !_e && Y !== ye && !W && cp($, ye, Y);
                }
              }
            }
          }
        }
      switch (f && // $FlowFixMe - Should be inferred as not undefined.
      v.size > 0 && a[Au] !== !0 && $x(v), t) {
        case "input":
          Ti(e), P(e, a, !0);
          break;
        case "textarea":
          Ti(e), fv(e);
          break;
        case "select":
        case "option":
          break;
        default:
          typeof a.onClick == "function" && Mh(e);
          break;
      }
      return H;
    }
    function s1(e, t, a) {
      var i = e.nodeValue !== t;
      return i;
    }
    function Fy(e, t) {
      {
        if (vi)
          return;
        vi = !0, g("Did not expect server HTML to contain a <%s> in <%s>.", t.nodeName.toLowerCase(), e.nodeName.toLowerCase());
      }
    }
    function Hy(e, t) {
      {
        if (vi)
          return;
        vi = !0, g('Did not expect server HTML to contain the text node "%s" in <%s>.', t.nodeValue, e.nodeName.toLowerCase());
      }
    }
    function Py(e, t, a) {
      {
        if (vi)
          return;
        vi = !0, g("Expected server HTML to contain a matching <%s> in <%s>.", t, e.nodeName.toLowerCase());
      }
    }
    function Vy(e, t) {
      {
        if (t === "" || vi)
          return;
        vi = !0, g('Expected server HTML to contain a matching text node for "%s" in <%s>.', t, e.nodeName.toLowerCase());
      }
    }
    function c1(e, t, a) {
      switch (t) {
        case "input":
          I(e, a);
          return;
        case "textarea":
          ay(e, a);
          return;
        case "select":
          nd(e, a);
          return;
      }
    }
    var fp = function() {
    }, dp = function() {
    };
    {
      var f1 = ["address", "applet", "area", "article", "aside", "base", "basefont", "bgsound", "blockquote", "body", "br", "button", "caption", "center", "col", "colgroup", "dd", "details", "dir", "div", "dl", "dt", "embed", "fieldset", "figcaption", "figure", "footer", "form", "frame", "frameset", "h1", "h2", "h3", "h4", "h5", "h6", "head", "header", "hgroup", "hr", "html", "iframe", "img", "input", "isindex", "li", "link", "listing", "main", "marquee", "menu", "menuitem", "meta", "nav", "noembed", "noframes", "noscript", "object", "ol", "p", "param", "plaintext", "pre", "script", "section", "select", "source", "style", "summary", "table", "tbody", "td", "template", "textarea", "tfoot", "th", "thead", "title", "tr", "track", "ul", "wbr", "xmp"], Wx = [
        "applet",
        "caption",
        "html",
        "table",
        "td",
        "th",
        "marquee",
        "object",
        "template",
        // https://html.spec.whatwg.org/multipage/syntax.html#html-integration-point
        // TODO: Distinguish by namespace here -- for <title>, including it here
        // errs on the side of fewer warnings
        "foreignObject",
        "desc",
        "title"
      ], d1 = Wx.concat(["button"]), p1 = ["dd", "dt", "li", "option", "optgroup", "p", "rp", "rt"], Qx = {
        current: null,
        formTag: null,
        aTagInScope: null,
        buttonTagInScope: null,
        nobrTagInScope: null,
        pTagInButtonScope: null,
        listItemTagAutoclosing: null,
        dlItemTagAutoclosing: null
      };
      dp = function(e, t) {
        var a = dt({}, e || Qx), i = {
          tag: t
        };
        return Wx.indexOf(t) !== -1 && (a.aTagInScope = null, a.buttonTagInScope = null, a.nobrTagInScope = null), d1.indexOf(t) !== -1 && (a.pTagInButtonScope = null), f1.indexOf(t) !== -1 && t !== "address" && t !== "div" && t !== "p" && (a.listItemTagAutoclosing = null, a.dlItemTagAutoclosing = null), a.current = i, t === "form" && (a.formTag = i), t === "a" && (a.aTagInScope = i), t === "button" && (a.buttonTagInScope = i), t === "nobr" && (a.nobrTagInScope = i), t === "p" && (a.pTagInButtonScope = i), t === "li" && (a.listItemTagAutoclosing = i), (t === "dd" || t === "dt") && (a.dlItemTagAutoclosing = i), a;
      };
      var v1 = function(e, t) {
        switch (t) {
          // https://html.spec.whatwg.org/multipage/syntax.html#parsing-main-inselect
          case "select":
            return e === "option" || e === "optgroup" || e === "#text";
          case "optgroup":
            return e === "option" || e === "#text";
          // Strictly speaking, seeing an <option> doesn't mean we're in a <select>
          // but
          case "option":
            return e === "#text";
          // https://html.spec.whatwg.org/multipage/syntax.html#parsing-main-intd
          // https://html.spec.whatwg.org/multipage/syntax.html#parsing-main-incaption
          // No special behavior since these rules fall back to "in body" mode for
          // all except special table nodes which cause bad parsing behavior anyway.
          // https://html.spec.whatwg.org/multipage/syntax.html#parsing-main-intr
          case "tr":
            return e === "th" || e === "td" || e === "style" || e === "script" || e === "template";
          // https://html.spec.whatwg.org/multipage/syntax.html#parsing-main-intbody
          case "tbody":
          case "thead":
          case "tfoot":
            return e === "tr" || e === "style" || e === "script" || e === "template";
          // https://html.spec.whatwg.org/multipage/syntax.html#parsing-main-incolgroup
          case "colgroup":
            return e === "col" || e === "template";
          // https://html.spec.whatwg.org/multipage/syntax.html#parsing-main-intable
          case "table":
            return e === "caption" || e === "colgroup" || e === "tbody" || e === "tfoot" || e === "thead" || e === "style" || e === "script" || e === "template";
          // https://html.spec.whatwg.org/multipage/syntax.html#parsing-main-inhead
          case "head":
            return e === "base" || e === "basefont" || e === "bgsound" || e === "link" || e === "meta" || e === "title" || e === "noscript" || e === "noframes" || e === "style" || e === "script" || e === "template";
          // https://html.spec.whatwg.org/multipage/semantics.html#the-html-element
          case "html":
            return e === "head" || e === "body" || e === "frameset";
          case "frameset":
            return e === "frame";
          case "#document":
            return e === "html";
        }
        switch (e) {
          case "h1":
          case "h2":
          case "h3":
          case "h4":
          case "h5":
          case "h6":
            return t !== "h1" && t !== "h2" && t !== "h3" && t !== "h4" && t !== "h5" && t !== "h6";
          case "rp":
          case "rt":
            return p1.indexOf(t) === -1;
          case "body":
          case "caption":
          case "col":
          case "colgroup":
          case "frameset":
          case "frame":
          case "head":
          case "html":
          case "tbody":
          case "td":
          case "tfoot":
          case "th":
          case "thead":
          case "tr":
            return t == null;
        }
        return !0;
      }, h1 = function(e, t) {
        switch (e) {
          case "address":
          case "article":
          case "aside":
          case "blockquote":
          case "center":
          case "details":
          case "dialog":
          case "dir":
          case "div":
          case "dl":
          case "fieldset":
          case "figcaption":
          case "figure":
          case "footer":
          case "header":
          case "hgroup":
          case "main":
          case "menu":
          case "nav":
          case "ol":
          case "p":
          case "section":
          case "summary":
          case "ul":
          case "pre":
          case "listing":
          case "table":
          case "hr":
          case "xmp":
          case "h1":
          case "h2":
          case "h3":
          case "h4":
          case "h5":
          case "h6":
            return t.pTagInButtonScope;
          case "form":
            return t.formTag || t.pTagInButtonScope;
          case "li":
            return t.listItemTagAutoclosing;
          case "dd":
          case "dt":
            return t.dlItemTagAutoclosing;
          case "button":
            return t.buttonTagInScope;
          case "a":
            return t.aTagInScope;
          case "nobr":
            return t.nobrTagInScope;
        }
        return null;
      }, Gx = {};
      fp = function(e, t, a) {
        a = a || Qx;
        var i = a.current, o = i && i.tag;
        t != null && (e != null && g("validateDOMNesting: when childText is passed, childTag should be null"), e = "#text");
        var s = v1(e, o) ? null : i, f = s ? null : h1(e, a), p = s || f;
        if (p) {
          var v = p.tag, y = !!s + "|" + e + "|" + v;
          if (!Gx[y]) {
            Gx[y] = !0;
            var x = e, O = "";
            if (e === "#text" ? /\S/.test(t) ? x = "Text nodes" : (x = "Whitespace text nodes", O = " Make sure you don't have any extra whitespace between tags on each line of your source code.") : x = "<" + e + ">", s) {
              var D = "";
              v === "table" && e === "tr" && (D += " Add a <tbody>, <thead> or <tfoot> to your code to match the DOM tree generated by the browser."), g("validateDOMNesting(...): %s cannot appear as a child of <%s>.%s%s", x, v, O, D);
            } else
              g("validateDOMNesting(...): %s cannot appear as a descendant of <%s>.", x, v);
          }
        }
      };
    }
    var zh = "suppressHydrationWarning", Ah = "$", Uh = "/$", pp = "$?", vp = "$!", m1 = "style", $y = null, By = null;
    function y1(e) {
      var t, a, i = e.nodeType;
      switch (i) {
        case hl:
        case sd: {
          t = i === hl ? "#document" : "#fragment";
          var o = e.documentElement;
          a = o ? o.namespaceURI : ud(null, "");
          break;
        }
        default: {
          var s = i === lr ? e.parentNode : e, f = s.namespaceURI || null;
          t = s.tagName, a = ud(f, t);
          break;
        }
      }
      {
        var p = t.toLowerCase(), v = dp(null, p);
        return {
          namespace: a,
          ancestorInfo: v
        };
      }
    }
    function g1(e, t, a) {
      {
        var i = e, o = ud(i.namespace, t), s = dp(i.ancestorInfo, t);
        return {
          namespace: o,
          ancestorInfo: s
        };
      }
    }
    function qD(e) {
      return e;
    }
    function S1(e) {
      $y = dr(), By = LE();
      var t = null;
      return Cr(!1), t;
    }
    function x1(e) {
      ME(By), Cr($y), $y = null, By = null;
    }
    function C1(e, t, a, i, o) {
      var s;
      {
        var f = i;
        if (fp(e, null, f.ancestorInfo), typeof t.children == "string" || typeof t.children == "number") {
          var p = "" + t.children, v = dp(f.ancestorInfo, e);
          fp(null, p, v);
        }
        s = f.namespace;
      }
      var y = n1(e, t, a, s);
      return yp(o, y), Xy(y, t), y;
    }
    function b1(e, t) {
      e.appendChild(t);
    }
    function E1(e, t, a, i, o) {
      switch (a1(e, t, a, i), t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          return !!a.autoFocus;
        case "img":
          return !0;
        default:
          return !1;
      }
    }
    function _1(e, t, a, i, o, s) {
      {
        var f = s;
        if (typeof i.children != typeof a.children && (typeof i.children == "string" || typeof i.children == "number")) {
          var p = "" + i.children, v = dp(f.ancestorInfo, t);
          fp(null, p, v);
        }
      }
      return i1(e, t, a, i);
    }
    function Iy(e, t) {
      return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
    }
    function T1(e, t, a, i) {
      {
        var o = a;
        fp(null, e, o.ancestorInfo);
      }
      var s = r1(e, t);
      return yp(i, s), s;
    }
    function R1() {
      var e = window.event;
      return e === void 0 ? ci : ff(e.type);
    }
    var Yy = typeof setTimeout == "function" ? setTimeout : void 0, w1 = typeof clearTimeout == "function" ? clearTimeout : void 0, Wy = -1, qx = typeof Promise == "function" ? Promise : void 0, k1 = typeof queueMicrotask == "function" ? queueMicrotask : typeof qx < "u" ? function(e) {
      return qx.resolve(null).then(e).catch(D1);
    } : Yy;
    function D1(e) {
      setTimeout(function() {
        throw e;
      });
    }
    function N1(e, t, a, i) {
      switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          a.autoFocus && e.focus();
          return;
        case "img": {
          a.src && (e.src = a.src);
          return;
        }
      }
    }
    function O1(e, t, a, i, o, s) {
      l1(e, t, a, i, o), Xy(e, o);
    }
    function Kx(e) {
      pu(e, "");
    }
    function j1(e, t, a) {
      e.nodeValue = a;
    }
    function L1(e, t) {
      e.appendChild(t);
    }
    function M1(e, t) {
      var a;
      e.nodeType === lr ? (a = e.parentNode, a.insertBefore(t, e)) : (a = e, a.appendChild(t));
      var i = e._reactRootContainer;
      i == null && a.onclick === null && Mh(a);
    }
    function z1(e, t, a) {
      e.insertBefore(t, a);
    }
    function A1(e, t, a) {
      e.nodeType === lr ? e.parentNode.insertBefore(t, a) : e.insertBefore(t, a);
    }
    function U1(e, t) {
      e.removeChild(t);
    }
    function F1(e, t) {
      e.nodeType === lr ? e.parentNode.removeChild(t) : e.removeChild(t);
    }
    function Qy(e, t) {
      var a = t, i = 0;
      do {
        var o = a.nextSibling;
        if (e.removeChild(a), o && o.nodeType === lr) {
          var s = o.data;
          if (s === Uh)
            if (i === 0) {
              e.removeChild(o), Io(t);
              return;
            } else
              i--;
          else (s === Ah || s === pp || s === vp) && i++;
        }
        a = o;
      } while (a);
      Io(t);
    }
    function H1(e, t) {
      e.nodeType === lr ? Qy(e.parentNode, t) : e.nodeType === Sa && Qy(e, t), Io(e);
    }
    function P1(e) {
      e = e;
      var t = e.style;
      typeof t.setProperty == "function" ? t.setProperty("display", "none", "important") : t.display = "none";
    }
    function V1(e) {
      e.nodeValue = "";
    }
    function $1(e, t) {
      e = e;
      var a = t[m1], i = a != null && a.hasOwnProperty("display") ? a.display : null;
      e.style.display = mc("display", i);
    }
    function B1(e, t) {
      e.nodeValue = t;
    }
    function I1(e) {
      e.nodeType === Sa ? e.textContent = "" : e.nodeType === hl && e.documentElement && e.removeChild(e.documentElement);
    }
    function Y1(e, t, a) {
      return e.nodeType !== Sa || t.toLowerCase() !== e.nodeName.toLowerCase() ? null : e;
    }
    function W1(e, t) {
      return t === "" || e.nodeType !== vl ? null : e;
    }
    function Q1(e) {
      return e.nodeType !== lr ? null : e;
    }
    function Xx(e) {
      return e.data === pp;
    }
    function Gy(e) {
      return e.data === vp;
    }
    function G1(e) {
      var t = e.nextSibling && e.nextSibling.dataset, a, i, o;
      return t && (a = t.dgst, i = t.msg, o = t.stck), {
        message: i,
        digest: a,
        stack: o
      };
    }
    function q1(e, t) {
      e._reactRetry = t;
    }
    function Fh(e) {
      for (; e != null; e = e.nextSibling) {
        var t = e.nodeType;
        if (t === Sa || t === vl)
          break;
        if (t === lr) {
          var a = e.data;
          if (a === Ah || a === vp || a === pp)
            break;
          if (a === Uh)
            return null;
        }
      }
      return e;
    }
    function hp(e) {
      return Fh(e.nextSibling);
    }
    function K1(e) {
      return Fh(e.firstChild);
    }
    function X1(e) {
      return Fh(e.firstChild);
    }
    function J1(e) {
      return Fh(e.nextSibling);
    }
    function Z1(e, t, a, i, o, s, f) {
      yp(s, e), Xy(e, a);
      var p;
      {
        var v = o;
        p = v.namespace;
      }
      var y = (s.mode & Nt) !== Ve;
      return u1(e, t, a, p, i, y, f);
    }
    function e_(e, t, a, i) {
      return yp(a, e), a.mode & Nt, s1(e, t);
    }
    function t_(e, t) {
      yp(t, e);
    }
    function n_(e) {
      for (var t = e.nextSibling, a = 0; t; ) {
        if (t.nodeType === lr) {
          var i = t.data;
          if (i === Uh) {
            if (a === 0)
              return hp(t);
            a--;
          } else (i === Ah || i === vp || i === pp) && a++;
        }
        t = t.nextSibling;
      }
      return null;
    }
    function Jx(e) {
      for (var t = e.previousSibling, a = 0; t; ) {
        if (t.nodeType === lr) {
          var i = t.data;
          if (i === Ah || i === vp || i === pp) {
            if (a === 0)
              return t;
            a--;
          } else i === Uh && a++;
        }
        t = t.previousSibling;
      }
      return null;
    }
    function r_(e) {
      Io(e);
    }
    function a_(e) {
      Io(e);
    }
    function i_(e) {
      return e !== "head" && e !== "body";
    }
    function l_(e, t, a, i) {
      var o = !0;
      Lh(t.nodeValue, a, i, o);
    }
    function o_(e, t, a, i, o, s) {
      if (t[zh] !== !0) {
        var f = !0;
        Lh(i.nodeValue, o, s, f);
      }
    }
    function u_(e, t) {
      t.nodeType === Sa ? Fy(e, t) : t.nodeType === lr || Hy(e, t);
    }
    function s_(e, t) {
      {
        var a = e.parentNode;
        a !== null && (t.nodeType === Sa ? Fy(a, t) : t.nodeType === lr || Hy(a, t));
      }
    }
    function c_(e, t, a, i, o) {
      (o || t[zh] !== !0) && (i.nodeType === Sa ? Fy(a, i) : i.nodeType === lr || Hy(a, i));
    }
    function f_(e, t, a) {
      Py(e, t);
    }
    function d_(e, t) {
      Vy(e, t);
    }
    function p_(e, t, a) {
      {
        var i = e.parentNode;
        i !== null && Py(i, t);
      }
    }
    function v_(e, t) {
      {
        var a = e.parentNode;
        a !== null && Vy(a, t);
      }
    }
    function h_(e, t, a, i, o, s) {
      (s || t[zh] !== !0) && Py(a, i);
    }
    function m_(e, t, a, i, o) {
      (o || t[zh] !== !0) && Vy(a, i);
    }
    function y_(e) {
      g("An error occurred during hydration. The server HTML was replaced with client content in <%s>.", e.nodeName.toLowerCase());
    }
    function g_(e) {
      op(e);
    }
    var Tf = Math.random().toString(36).slice(2), Rf = "__reactFiber$" + Tf, qy = "__reactProps$" + Tf, mp = "__reactContainer$" + Tf, Ky = "__reactEvents$" + Tf, S_ = "__reactListeners$" + Tf, x_ = "__reactHandles$" + Tf;
    function C_(e) {
      delete e[Rf], delete e[qy], delete e[Ky], delete e[S_], delete e[x_];
    }
    function yp(e, t) {
      t[Rf] = e;
    }
    function Hh(e, t) {
      t[mp] = e;
    }
    function Zx(e) {
      e[mp] = null;
    }
    function gp(e) {
      return !!e[mp];
    }
    function Js(e) {
      var t = e[Rf];
      if (t)
        return t;
      for (var a = e.parentNode; a; ) {
        if (t = a[mp] || a[Rf], t) {
          var i = t.alternate;
          if (t.child !== null || i !== null && i.child !== null)
            for (var o = Jx(e); o !== null; ) {
              var s = o[Rf];
              if (s)
                return s;
              o = Jx(o);
            }
          return t;
        }
        e = a, a = e.parentNode;
      }
      return null;
    }
    function Uu(e) {
      var t = e[Rf] || e[mp];
      return t && (t.tag === se || t.tag === Me || t.tag === ze || t.tag === ne) ? t : null;
    }
    function wf(e) {
      if (e.tag === se || e.tag === Me)
        return e.stateNode;
      throw new Error("getNodeFromInstance: Invalid argument.");
    }
    function Ph(e) {
      return e[qy] || null;
    }
    function Xy(e, t) {
      e[qy] = t;
    }
    function b_(e) {
      var t = e[Ky];
      return t === void 0 && (t = e[Ky] = /* @__PURE__ */ new Set()), t;
    }
    var e0 = {}, t0 = E.ReactDebugCurrentFrame;
    function Vh(e) {
      if (e) {
        var t = e._owner, a = ya(e.type, e._source, t ? t.type : null);
        t0.setExtraStackFrame(a);
      } else
        t0.setExtraStackFrame(null);
    }
    function Rl(e, t, a, i, o) {
      {
        var s = Function.call.bind(Er);
        for (var f in e)
          if (s(e, f)) {
            var p = void 0;
            try {
              if (typeof e[f] != "function") {
                var v = Error((i || "React class") + ": " + a + " type `" + f + "` is invalid; it must be a function, usually from the `prop-types` package, but received `" + typeof e[f] + "`.This often happens because of typos such as `PropTypes.function` instead of `PropTypes.func`.");
                throw v.name = "Invariant Violation", v;
              }
              p = e[f](t, f, i, a, null, "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED");
            } catch (y) {
              p = y;
            }
            p && !(p instanceof Error) && (Vh(o), g("%s: type specification of %s `%s` is invalid; the type checker function must return `null` or an `Error` but returned a %s. You may have forgotten to pass an argument to the type checker creator (arrayOf, instanceOf, objectOf, oneOf, oneOfType, and shape all require an argument).", i || "React class", a, f, typeof p), Vh(null)), p instanceof Error && !(p.message in e0) && (e0[p.message] = !0, Vh(o), g("Failed %s type: %s", a, p.message), Vh(null));
          }
      }
    }
    var Jy = [], $h;
    $h = [];
    var Ko = -1;
    function Fu(e) {
      return {
        current: e
      };
    }
    function Na(e, t) {
      if (Ko < 0) {
        g("Unexpected pop.");
        return;
      }
      t !== $h[Ko] && g("Unexpected Fiber popped."), e.current = Jy[Ko], Jy[Ko] = null, $h[Ko] = null, Ko--;
    }
    function Oa(e, t, a) {
      Ko++, Jy[Ko] = e.current, $h[Ko] = a, e.current = t;
    }
    var Zy;
    Zy = {};
    var Li = {};
    Object.freeze(Li);
    var Xo = Fu(Li), oo = Fu(!1), eg = Li;
    function kf(e, t, a) {
      return a && uo(t) ? eg : Xo.current;
    }
    function n0(e, t, a) {
      {
        var i = e.stateNode;
        i.__reactInternalMemoizedUnmaskedChildContext = t, i.__reactInternalMemoizedMaskedChildContext = a;
      }
    }
    function Df(e, t) {
      {
        var a = e.type, i = a.contextTypes;
        if (!i)
          return Li;
        var o = e.stateNode;
        if (o && o.__reactInternalMemoizedUnmaskedChildContext === t)
          return o.__reactInternalMemoizedMaskedChildContext;
        var s = {};
        for (var f in i)
          s[f] = t[f];
        {
          var p = tt(e) || "Unknown";
          Rl(i, s, "context", p);
        }
        return o && n0(e, t, s), s;
      }
    }
    function Bh() {
      return oo.current;
    }
    function uo(e) {
      {
        var t = e.childContextTypes;
        return t != null;
      }
    }
    function Ih(e) {
      Na(oo, e), Na(Xo, e);
    }
    function tg(e) {
      Na(oo, e), Na(Xo, e);
    }
    function r0(e, t, a) {
      {
        if (Xo.current !== Li)
          throw new Error("Unexpected context found on stack. This error is likely caused by a bug in React. Please file an issue.");
        Oa(Xo, t, e), Oa(oo, a, e);
      }
    }
    function a0(e, t, a) {
      {
        var i = e.stateNode, o = t.childContextTypes;
        if (typeof i.getChildContext != "function") {
          {
            var s = tt(e) || "Unknown";
            Zy[s] || (Zy[s] = !0, g("%s.childContextTypes is specified but there is no getChildContext() method on the instance. You can either define getChildContext() on %s or remove childContextTypes from it.", s, s));
          }
          return a;
        }
        var f = i.getChildContext();
        for (var p in f)
          if (!(p in o))
            throw new Error((tt(e) || "Unknown") + '.getChildContext(): key "' + p + '" is not defined in childContextTypes.');
        {
          var v = tt(e) || "Unknown";
          Rl(o, f, "child context", v);
        }
        return dt({}, a, f);
      }
    }
    function Yh(e) {
      {
        var t = e.stateNode, a = t && t.__reactInternalMemoizedMergedChildContext || Li;
        return eg = Xo.current, Oa(Xo, a, e), Oa(oo, oo.current, e), !0;
      }
    }
    function i0(e, t, a) {
      {
        var i = e.stateNode;
        if (!i)
          throw new Error("Expected to have an instance by this point. This error is likely caused by a bug in React. Please file an issue.");
        if (a) {
          var o = a0(e, t, eg);
          i.__reactInternalMemoizedMergedChildContext = o, Na(oo, e), Na(Xo, e), Oa(Xo, o, e), Oa(oo, a, e);
        } else
          Na(oo, e), Oa(oo, a, e);
      }
    }
    function E_(e) {
      {
        if (!No(e) || e.tag !== fe)
          throw new Error("Expected subtree parent to be a mounted class component. This error is likely caused by a bug in React. Please file an issue.");
        var t = e;
        do {
          switch (t.tag) {
            case ne:
              return t.stateNode.context;
            case fe: {
              var a = t.type;
              if (uo(a))
                return t.stateNode.__reactInternalMemoizedMergedChildContext;
              break;
            }
          }
          t = t.return;
        } while (t !== null);
        throw new Error("Found unexpected detached subtree parent. This error is likely caused by a bug in React. Please file an issue.");
      }
    }
    var Hu = 0, Wh = 1, Jo = null, ng = !1, rg = !1;
    function l0(e) {
      Jo === null ? Jo = [e] : Jo.push(e);
    }
    function __(e) {
      ng = !0, l0(e);
    }
    function o0() {
      ng && Pu();
    }
    function Pu() {
      if (!rg && Jo !== null) {
        rg = !0;
        var e = 0, t = di();
        try {
          var a = !0, i = Jo;
          for (fr(na); e < i.length; e++) {
            var o = i[e];
            do
              o = o(a);
            while (o !== null);
          }
          Jo = null, ng = !1;
        } catch (s) {
          throw Jo !== null && (Jo = Jo.slice(e + 1)), Cd(ys, Pu), s;
        } finally {
          fr(t), rg = !1;
        }
      }
      return null;
    }
    var Nf = [], Of = 0, Qh = null, Gh = 0, el = [], tl = 0, Zs = null, Zo = 1, eu = "";
    function T_(e) {
      return tc(), (e.flags & Ii) !== Pe;
    }
    function R_(e) {
      return tc(), Gh;
    }
    function w_() {
      var e = eu, t = Zo, a = t & ~k_(t);
      return a.toString(32) + e;
    }
    function ec(e, t) {
      tc(), Nf[Of++] = Gh, Nf[Of++] = Qh, Qh = e, Gh = t;
    }
    function u0(e, t, a) {
      tc(), el[tl++] = Zo, el[tl++] = eu, el[tl++] = Zs, Zs = e;
      var i = Zo, o = eu, s = qh(i) - 1, f = i & ~(1 << s), p = a + 1, v = qh(t) + s;
      if (v > 30) {
        var y = s - s % 5, x = (1 << y) - 1, O = (f & x).toString(32), D = f >> y, H = s - y, $ = qh(t) + H, Y = p << H, ye = Y | D, Ie = O + o;
        Zo = 1 << $ | ye, eu = Ie;
      } else {
        var Ae = p << s, qt = Ae | f, Ut = o;
        Zo = 1 << v | qt, eu = Ut;
      }
    }
    function ag(e) {
      tc();
      var t = e.return;
      if (t !== null) {
        var a = 1, i = 0;
        ec(e, a), u0(e, a, i);
      }
    }
    function qh(e) {
      return 32 - sr(e);
    }
    function k_(e) {
      return 1 << qh(e) - 1;
    }
    function ig(e) {
      for (; e === Qh; )
        Qh = Nf[--Of], Nf[Of] = null, Gh = Nf[--Of], Nf[Of] = null;
      for (; e === Zs; )
        Zs = el[--tl], el[tl] = null, eu = el[--tl], el[tl] = null, Zo = el[--tl], el[tl] = null;
    }
    function D_() {
      return tc(), Zs !== null ? {
        id: Zo,
        overflow: eu
      } : null;
    }
    function N_(e, t) {
      tc(), el[tl++] = Zo, el[tl++] = eu, el[tl++] = Zs, Zo = t.id, eu = t.overflow, Zs = e;
    }
    function tc() {
      oa() || g("Expected to be hydrating. This is a bug in React. Please file an issue.");
    }
    var la = null, nl = null, wl = !1, nc = !1, Vu = null;
    function O_() {
      wl && g("We should not be hydrating here. This is a bug in React. Please file a bug.");
    }
    function s0() {
      nc = !0;
    }
    function j_() {
      return nc;
    }
    function L_(e) {
      var t = e.stateNode.containerInfo;
      return nl = X1(t), la = e, wl = !0, Vu = null, nc = !1, !0;
    }
    function M_(e, t, a) {
      return nl = J1(t), la = e, wl = !0, Vu = null, nc = !1, a !== null && N_(e, a), !0;
    }
    function c0(e, t) {
      switch (e.tag) {
        case ne: {
          u_(e.stateNode.containerInfo, t);
          break;
        }
        case se: {
          var a = (e.mode & Nt) !== Ve;
          c_(
            e.type,
            e.memoizedProps,
            e.stateNode,
            t,
            // TODO: Delete this argument when we remove the legacy root API.
            a
          );
          break;
        }
        case ze: {
          var i = e.memoizedState;
          i.dehydrated !== null && s_(i.dehydrated, t);
          break;
        }
      }
    }
    function f0(e, t) {
      c0(e, t);
      var a = Fw();
      a.stateNode = t, a.return = e;
      var i = e.deletions;
      i === null ? (e.deletions = [a], e.flags |= ii) : i.push(a);
    }
    function lg(e, t) {
      {
        if (nc)
          return;
        switch (e.tag) {
          case ne: {
            var a = e.stateNode.containerInfo;
            switch (t.tag) {
              case se:
                var i = t.type;
                t.pendingProps, f_(a, i);
                break;
              case Me:
                var o = t.pendingProps;
                d_(a, o);
                break;
            }
            break;
          }
          case se: {
            var s = e.type, f = e.memoizedProps, p = e.stateNode;
            switch (t.tag) {
              case se: {
                var v = t.type, y = t.pendingProps, x = (e.mode & Nt) !== Ve;
                h_(
                  s,
                  f,
                  p,
                  v,
                  y,
                  // TODO: Delete this argument when we remove the legacy root API.
                  x
                );
                break;
              }
              case Me: {
                var O = t.pendingProps, D = (e.mode & Nt) !== Ve;
                m_(
                  s,
                  f,
                  p,
                  O,
                  // TODO: Delete this argument when we remove the legacy root API.
                  D
                );
                break;
              }
            }
            break;
          }
          case ze: {
            var H = e.memoizedState, $ = H.dehydrated;
            if ($ !== null) switch (t.tag) {
              case se:
                var Y = t.type;
                t.pendingProps, p_($, Y);
                break;
              case Me:
                var ye = t.pendingProps;
                v_($, ye);
                break;
            }
            break;
          }
          default:
            return;
        }
      }
    }
    function d0(e, t) {
      t.flags = t.flags & ~Ca | Pn, lg(e, t);
    }
    function p0(e, t) {
      switch (e.tag) {
        case se: {
          var a = e.type;
          e.pendingProps;
          var i = Y1(t, a);
          return i !== null ? (e.stateNode = i, la = e, nl = K1(i), !0) : !1;
        }
        case Me: {
          var o = e.pendingProps, s = W1(t, o);
          return s !== null ? (e.stateNode = s, la = e, nl = null, !0) : !1;
        }
        case ze: {
          var f = Q1(t);
          if (f !== null) {
            var p = {
              dehydrated: f,
              treeContext: D_(),
              retryLane: Ta
            };
            e.memoizedState = p;
            var v = Hw(f);
            return v.return = e, e.child = v, la = e, nl = null, !0;
          }
          return !1;
        }
        default:
          return !1;
      }
    }
    function og(e) {
      return (e.mode & Nt) !== Ve && (e.flags & Fe) === Pe;
    }
    function ug(e) {
      throw new Error("Hydration failed because the initial UI does not match what was rendered on the server.");
    }
    function sg(e) {
      if (wl) {
        var t = nl;
        if (!t) {
          og(e) && (lg(la, e), ug()), d0(la, e), wl = !1, la = e;
          return;
        }
        var a = t;
        if (!p0(e, t)) {
          og(e) && (lg(la, e), ug()), t = hp(a);
          var i = la;
          if (!t || !p0(e, t)) {
            d0(la, e), wl = !1, la = e;
            return;
          }
          f0(i, a);
        }
      }
    }
    function z_(e, t, a) {
      var i = e.stateNode, o = !nc, s = Z1(i, e.type, e.memoizedProps, t, a, e, o);
      return e.updateQueue = s, s !== null;
    }
    function A_(e) {
      var t = e.stateNode, a = e.memoizedProps, i = e_(t, a, e);
      if (i) {
        var o = la;
        if (o !== null)
          switch (o.tag) {
            case ne: {
              var s = o.stateNode.containerInfo, f = (o.mode & Nt) !== Ve;
              l_(
                s,
                t,
                a,
                // TODO: Delete this argument when we remove the legacy root API.
                f
              );
              break;
            }
            case se: {
              var p = o.type, v = o.memoizedProps, y = o.stateNode, x = (o.mode & Nt) !== Ve;
              o_(
                p,
                v,
                y,
                t,
                a,
                // TODO: Delete this argument when we remove the legacy root API.
                x
              );
              break;
            }
          }
      }
      return i;
    }
    function U_(e) {
      var t = e.memoizedState, a = t !== null ? t.dehydrated : null;
      if (!a)
        throw new Error("Expected to have a hydrated suspense instance. This error is likely caused by a bug in React. Please file an issue.");
      t_(a, e);
    }
    function F_(e) {
      var t = e.memoizedState, a = t !== null ? t.dehydrated : null;
      if (!a)
        throw new Error("Expected to have a hydrated suspense instance. This error is likely caused by a bug in React. Please file an issue.");
      return n_(a);
    }
    function v0(e) {
      for (var t = e.return; t !== null && t.tag !== se && t.tag !== ne && t.tag !== ze; )
        t = t.return;
      la = t;
    }
    function Kh(e) {
      if (e !== la)
        return !1;
      if (!wl)
        return v0(e), wl = !0, !1;
      if (e.tag !== ne && (e.tag !== se || i_(e.type) && !Iy(e.type, e.memoizedProps))) {
        var t = nl;
        if (t)
          if (og(e))
            h0(e), ug();
          else
            for (; t; )
              f0(e, t), t = hp(t);
      }
      return v0(e), e.tag === ze ? nl = F_(e) : nl = la ? hp(e.stateNode) : null, !0;
    }
    function H_() {
      return wl && nl !== null;
    }
    function h0(e) {
      for (var t = nl; t; )
        c0(e, t), t = hp(t);
    }
    function jf() {
      la = null, nl = null, wl = !1, nc = !1;
    }
    function m0() {
      Vu !== null && (sb(Vu), Vu = null);
    }
    function oa() {
      return wl;
    }
    function cg(e) {
      Vu === null ? Vu = [e] : Vu.push(e);
    }
    var P_ = E.ReactCurrentBatchConfig, V_ = null;
    function $_() {
      return P_.transition;
    }
    var kl = {
      recordUnsafeLifecycleWarnings: function(e, t) {
      },
      flushPendingUnsafeLifecycleWarnings: function() {
      },
      recordLegacyContextWarning: function(e, t) {
      },
      flushLegacyContextWarning: function() {
      },
      discardPendingWarnings: function() {
      }
    };
    {
      var B_ = function(e) {
        for (var t = null, a = e; a !== null; )
          a.mode & bn && (t = a), a = a.return;
        return t;
      }, rc = function(e) {
        var t = [];
        return e.forEach(function(a) {
          t.push(a);
        }), t.sort().join(", ");
      }, Sp = [], xp = [], Cp = [], bp = [], Ep = [], _p = [], ac = /* @__PURE__ */ new Set();
      kl.recordUnsafeLifecycleWarnings = function(e, t) {
        ac.has(e.type) || (typeof t.componentWillMount == "function" && // Don't warn about react-lifecycles-compat polyfilled components.
        t.componentWillMount.__suppressDeprecationWarning !== !0 && Sp.push(e), e.mode & bn && typeof t.UNSAFE_componentWillMount == "function" && xp.push(e), typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps.__suppressDeprecationWarning !== !0 && Cp.push(e), e.mode & bn && typeof t.UNSAFE_componentWillReceiveProps == "function" && bp.push(e), typeof t.componentWillUpdate == "function" && t.componentWillUpdate.__suppressDeprecationWarning !== !0 && Ep.push(e), e.mode & bn && typeof t.UNSAFE_componentWillUpdate == "function" && _p.push(e));
      }, kl.flushPendingUnsafeLifecycleWarnings = function() {
        var e = /* @__PURE__ */ new Set();
        Sp.length > 0 && (Sp.forEach(function(D) {
          e.add(tt(D) || "Component"), ac.add(D.type);
        }), Sp = []);
        var t = /* @__PURE__ */ new Set();
        xp.length > 0 && (xp.forEach(function(D) {
          t.add(tt(D) || "Component"), ac.add(D.type);
        }), xp = []);
        var a = /* @__PURE__ */ new Set();
        Cp.length > 0 && (Cp.forEach(function(D) {
          a.add(tt(D) || "Component"), ac.add(D.type);
        }), Cp = []);
        var i = /* @__PURE__ */ new Set();
        bp.length > 0 && (bp.forEach(function(D) {
          i.add(tt(D) || "Component"), ac.add(D.type);
        }), bp = []);
        var o = /* @__PURE__ */ new Set();
        Ep.length > 0 && (Ep.forEach(function(D) {
          o.add(tt(D) || "Component"), ac.add(D.type);
        }), Ep = []);
        var s = /* @__PURE__ */ new Set();
        if (_p.length > 0 && (_p.forEach(function(D) {
          s.add(tt(D) || "Component"), ac.add(D.type);
        }), _p = []), t.size > 0) {
          var f = rc(t);
          g(`Using UNSAFE_componentWillMount in strict mode is not recommended and may indicate bugs in your code. See https://reactjs.org/link/unsafe-component-lifecycles for details.

* Move code with side effects to componentDidMount, and set initial state in the constructor.

Please update the following components: %s`, f);
        }
        if (i.size > 0) {
          var p = rc(i);
          g(`Using UNSAFE_componentWillReceiveProps in strict mode is not recommended and may indicate bugs in your code. See https://reactjs.org/link/unsafe-component-lifecycles for details.

* Move data fetching code or side effects to componentDidUpdate.
* If you're updating state whenever props change, refactor your code to use memoization techniques or move it to static getDerivedStateFromProps. Learn more at: https://reactjs.org/link/derived-state

Please update the following components: %s`, p);
        }
        if (s.size > 0) {
          var v = rc(s);
          g(`Using UNSAFE_componentWillUpdate in strict mode is not recommended and may indicate bugs in your code. See https://reactjs.org/link/unsafe-component-lifecycles for details.

* Move data fetching code or side effects to componentDidUpdate.

Please update the following components: %s`, v);
        }
        if (e.size > 0) {
          var y = rc(e);
          X(`componentWillMount has been renamed, and is not recommended for use. See https://reactjs.org/link/unsafe-component-lifecycles for details.

* Move code with side effects to componentDidMount, and set initial state in the constructor.
* Rename componentWillMount to UNSAFE_componentWillMount to suppress this warning in non-strict mode. In React 18.x, only the UNSAFE_ name will work. To rename all deprecated lifecycles to their new names, you can run \`npx react-codemod rename-unsafe-lifecycles\` in your project source folder.

Please update the following components: %s`, y);
        }
        if (a.size > 0) {
          var x = rc(a);
          X(`componentWillReceiveProps has been renamed, and is not recommended for use. See https://reactjs.org/link/unsafe-component-lifecycles for details.

* Move data fetching code or side effects to componentDidUpdate.
* If you're updating state whenever props change, refactor your code to use memoization techniques or move it to static getDerivedStateFromProps. Learn more at: https://reactjs.org/link/derived-state
* Rename componentWillReceiveProps to UNSAFE_componentWillReceiveProps to suppress this warning in non-strict mode. In React 18.x, only the UNSAFE_ name will work. To rename all deprecated lifecycles to their new names, you can run \`npx react-codemod rename-unsafe-lifecycles\` in your project source folder.

Please update the following components: %s`, x);
        }
        if (o.size > 0) {
          var O = rc(o);
          X(`componentWillUpdate has been renamed, and is not recommended for use. See https://reactjs.org/link/unsafe-component-lifecycles for details.

* Move data fetching code or side effects to componentDidUpdate.
* Rename componentWillUpdate to UNSAFE_componentWillUpdate to suppress this warning in non-strict mode. In React 18.x, only the UNSAFE_ name will work. To rename all deprecated lifecycles to their new names, you can run \`npx react-codemod rename-unsafe-lifecycles\` in your project source folder.

Please update the following components: %s`, O);
        }
      };
      var Xh = /* @__PURE__ */ new Map(), y0 = /* @__PURE__ */ new Set();
      kl.recordLegacyContextWarning = function(e, t) {
        var a = B_(e);
        if (a === null) {
          g("Expected to find a StrictMode component in a strict mode tree. This error is likely caused by a bug in React. Please file an issue.");
          return;
        }
        if (!y0.has(e.type)) {
          var i = Xh.get(a);
          (e.type.contextTypes != null || e.type.childContextTypes != null || t !== null && typeof t.getChildContext == "function") && (i === void 0 && (i = [], Xh.set(a, i)), i.push(e));
        }
      }, kl.flushLegacyContextWarning = function() {
        Xh.forEach(function(e, t) {
          if (e.length !== 0) {
            var a = e[0], i = /* @__PURE__ */ new Set();
            e.forEach(function(s) {
              i.add(tt(s) || "Component"), y0.add(s.type);
            });
            var o = rc(i);
            try {
              Sn(a), g(`Legacy context API has been detected within a strict-mode tree.

The old API will be supported in all 16.x releases, but applications using it should migrate to the new version.

Please update the following components: %s

Learn more about this warning here: https://reactjs.org/link/legacy-context`, o);
            } finally {
              Nn();
            }
          }
        });
      }, kl.discardPendingWarnings = function() {
        Sp = [], xp = [], Cp = [], bp = [], Ep = [], _p = [], Xh = /* @__PURE__ */ new Map();
      };
    }
    var fg, dg, pg, vg, hg, g0 = function(e, t) {
    };
    fg = !1, dg = !1, pg = {}, vg = {}, hg = {}, g0 = function(e, t) {
      if (!(e === null || typeof e != "object") && !(!e._store || e._store.validated || e.key != null)) {
        if (typeof e._store != "object")
          throw new Error("React Component in warnForMissingKey should have a _store. This error is likely caused by a bug in React. Please file an issue.");
        e._store.validated = !0;
        var a = tt(t) || "Component";
        vg[a] || (vg[a] = !0, g('Each child in a list should have a unique "key" prop. See https://reactjs.org/link/warning-keys for more information.'));
      }
    };
    function I_(e) {
      return e.prototype && e.prototype.isReactComponent;
    }
    function Tp(e, t, a) {
      var i = a.ref;
      if (i !== null && typeof i != "function" && typeof i != "object") {
        if ((e.mode & bn || Q) && // We warn in ReactElement.js if owner and self are equal for string refs
        // because these cannot be automatically converted to an arrow function
        // using a codemod. Therefore, we don't have to warn about string refs again.
        !(a._owner && a._self && a._owner.stateNode !== a._self) && // Will already throw with "Function components cannot have string refs"
        !(a._owner && a._owner.tag !== fe) && // Will already warn with "Function components cannot be given refs"
        !(typeof a.type == "function" && !I_(a.type)) && // Will already throw with "Element ref was specified as a string (someStringRef) but no owner was set"
        a._owner) {
          var o = tt(e) || "Component";
          pg[o] || (g('Component "%s" contains the string ref "%s". Support for string refs will be removed in a future major release. We recommend using useRef() or createRef() instead. Learn more about using refs safely here: https://reactjs.org/link/strict-mode-string-ref', o, i), pg[o] = !0);
        }
        if (a._owner) {
          var s = a._owner, f;
          if (s) {
            var p = s;
            if (p.tag !== fe)
              throw new Error("Function components cannot have string refs. We recommend using useRef() instead. Learn more about using refs safely here: https://reactjs.org/link/strict-mode-string-ref");
            f = p.stateNode;
          }
          if (!f)
            throw new Error("Missing owner for string ref " + i + ". This error is likely caused by a bug in React. Please file an issue.");
          var v = f;
          za(i, "ref");
          var y = "" + i;
          if (t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === y)
            return t.ref;
          var x = function(O) {
            var D = v.refs;
            O === null ? delete D[y] : D[y] = O;
          };
          return x._stringRef = y, x;
        } else {
          if (typeof i != "string")
            throw new Error("Expected ref to be a function, a string, an object returned by React.createRef(), or null.");
          if (!a._owner)
            throw new Error("Element ref was specified as a string (" + i + `) but no owner was set. This could happen for one of the following reasons:
1. You may be adding a ref to a function component
2. You may be adding a ref to a component that was not created inside a component's render method
3. You have multiple copies of React loaded
See https://reactjs.org/link/refs-must-have-owner for more information.`);
        }
      }
      return i;
    }
    function Jh(e, t) {
      var a = Object.prototype.toString.call(t);
      throw new Error("Objects are not valid as a React child (found: " + (a === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : a) + "). If you meant to render a collection of children, use an array instead.");
    }
    function Zh(e) {
      {
        var t = tt(e) || "Component";
        if (hg[t])
          return;
        hg[t] = !0, g("Functions are not valid as a React child. This may happen if you return a Component instead of <Component /> from render. Or maybe you meant to call this function rather than return it.");
      }
    }
    function S0(e) {
      var t = e._payload, a = e._init;
      return a(t);
    }
    function x0(e) {
      function t(z, W) {
        if (e) {
          var A = z.deletions;
          A === null ? (z.deletions = [W], z.flags |= ii) : A.push(W);
        }
      }
      function a(z, W) {
        if (!e)
          return null;
        for (var A = W; A !== null; )
          t(z, A), A = A.sibling;
        return null;
      }
      function i(z, W) {
        for (var A = /* @__PURE__ */ new Map(), ae = W; ae !== null; )
          ae.key !== null ? A.set(ae.key, ae) : A.set(ae.index, ae), ae = ae.sibling;
        return A;
      }
      function o(z, W) {
        var A = pc(z, W);
        return A.index = 0, A.sibling = null, A;
      }
      function s(z, W, A) {
        if (z.index = A, !e)
          return z.flags |= Ii, W;
        var ae = z.alternate;
        if (ae !== null) {
          var _e = ae.index;
          return _e < W ? (z.flags |= Pn, W) : _e;
        } else
          return z.flags |= Pn, W;
      }
      function f(z) {
        return e && z.alternate === null && (z.flags |= Pn), z;
      }
      function p(z, W, A, ae) {
        if (W === null || W.tag !== Me) {
          var _e = cx(A, z.mode, ae);
          return _e.return = z, _e;
        } else {
          var ge = o(W, A);
          return ge.return = z, ge;
        }
      }
      function v(z, W, A, ae) {
        var _e = A.type;
        if (_e === ha)
          return x(z, W, A.props.children, ae, A.key);
        if (W !== null && (W.elementType === _e || // Keep this check inline so it only runs on the false path:
        Tb(W, A) || // Lazy types should reconcile their resolved type.
        // We need to do this after the Hot Reloading check above,
        // because hot reloading has different semantics than prod because
        // it doesn't resuspend. So we can't let the call below suspend.
        typeof _e == "object" && _e !== null && _e.$$typeof === ot && S0(_e) === W.type)) {
          var ge = o(W, A.props);
          return ge.ref = Tp(z, W, A), ge.return = z, ge._debugSource = A._source, ge._debugOwner = A._owner, ge;
        }
        var it = sx(A, z.mode, ae);
        return it.ref = Tp(z, W, A), it.return = z, it;
      }
      function y(z, W, A, ae) {
        if (W === null || W.tag !== Te || W.stateNode.containerInfo !== A.containerInfo || W.stateNode.implementation !== A.implementation) {
          var _e = fx(A, z.mode, ae);
          return _e.return = z, _e;
        } else {
          var ge = o(W, A.children || []);
          return ge.return = z, ge;
        }
      }
      function x(z, W, A, ae, _e) {
        if (W === null || W.tag !== Xe) {
          var ge = Ju(A, z.mode, ae, _e);
          return ge.return = z, ge;
        } else {
          var it = o(W, A);
          return it.return = z, it;
        }
      }
      function O(z, W, A) {
        if (typeof W == "string" && W !== "" || typeof W == "number") {
          var ae = cx("" + W, z.mode, A);
          return ae.return = z, ae;
        }
        if (typeof W == "object" && W !== null) {
          switch (W.$$typeof) {
            case Rr: {
              var _e = sx(W, z.mode, A);
              return _e.ref = Tp(z, null, W), _e.return = z, _e;
            }
            case ar: {
              var ge = fx(W, z.mode, A);
              return ge.return = z, ge;
            }
            case ot: {
              var it = W._payload, ht = W._init;
              return O(z, ht(it), A);
            }
          }
          if (Dt(W) || ft(W)) {
            var _n = Ju(W, z.mode, A, null);
            return _n.return = z, _n;
          }
          Jh(z, W);
        }
        return typeof W == "function" && Zh(z), null;
      }
      function D(z, W, A, ae) {
        var _e = W !== null ? W.key : null;
        if (typeof A == "string" && A !== "" || typeof A == "number")
          return _e !== null ? null : p(z, W, "" + A, ae);
        if (typeof A == "object" && A !== null) {
          switch (A.$$typeof) {
            case Rr:
              return A.key === _e ? v(z, W, A, ae) : null;
            case ar:
              return A.key === _e ? y(z, W, A, ae) : null;
            case ot: {
              var ge = A._payload, it = A._init;
              return D(z, W, it(ge), ae);
            }
          }
          if (Dt(A) || ft(A))
            return _e !== null ? null : x(z, W, A, ae, null);
          Jh(z, A);
        }
        return typeof A == "function" && Zh(z), null;
      }
      function H(z, W, A, ae, _e) {
        if (typeof ae == "string" && ae !== "" || typeof ae == "number") {
          var ge = z.get(A) || null;
          return p(W, ge, "" + ae, _e);
        }
        if (typeof ae == "object" && ae !== null) {
          switch (ae.$$typeof) {
            case Rr: {
              var it = z.get(ae.key === null ? A : ae.key) || null;
              return v(W, it, ae, _e);
            }
            case ar: {
              var ht = z.get(ae.key === null ? A : ae.key) || null;
              return y(W, ht, ae, _e);
            }
            case ot:
              var _n = ae._payload, nn = ae._init;
              return H(z, W, A, nn(_n), _e);
          }
          if (Dt(ae) || ft(ae)) {
            var br = z.get(A) || null;
            return x(W, br, ae, _e, null);
          }
          Jh(W, ae);
        }
        return typeof ae == "function" && Zh(W), null;
      }
      function $(z, W, A) {
        {
          if (typeof z != "object" || z === null)
            return W;
          switch (z.$$typeof) {
            case Rr:
            case ar:
              g0(z, A);
              var ae = z.key;
              if (typeof ae != "string")
                break;
              if (W === null) {
                W = /* @__PURE__ */ new Set(), W.add(ae);
                break;
              }
              if (!W.has(ae)) {
                W.add(ae);
                break;
              }
              g("Encountered two children with the same key, `%s`. Keys should be unique so that components maintain their identity across updates. Non-unique keys may cause children to be duplicated and/or omitted — the behavior is unsupported and could change in a future version.", ae);
              break;
            case ot:
              var _e = z._payload, ge = z._init;
              $(ge(_e), W, A);
              break;
          }
        }
        return W;
      }
      function Y(z, W, A, ae) {
        for (var _e = null, ge = 0; ge < A.length; ge++) {
          var it = A[ge];
          _e = $(it, _e, z);
        }
        for (var ht = null, _n = null, nn = W, br = 0, rn = 0, vr = null; nn !== null && rn < A.length; rn++) {
          nn.index > rn ? (vr = nn, nn = null) : vr = nn.sibling;
          var La = D(z, nn, A[rn], ae);
          if (La === null) {
            nn === null && (nn = vr);
            break;
          }
          e && nn && La.alternate === null && t(z, nn), br = s(La, br, rn), _n === null ? ht = La : _n.sibling = La, _n = La, nn = vr;
        }
        if (rn === A.length) {
          if (a(z, nn), oa()) {
            var va = rn;
            ec(z, va);
          }
          return ht;
        }
        if (nn === null) {
          for (; rn < A.length; rn++) {
            var zi = O(z, A[rn], ae);
            zi !== null && (br = s(zi, br, rn), _n === null ? ht = zi : _n.sibling = zi, _n = zi);
          }
          if (oa()) {
            var Ka = rn;
            ec(z, Ka);
          }
          return ht;
        }
        for (var Xa = i(z, nn); rn < A.length; rn++) {
          var Ma = H(Xa, z, rn, A[rn], ae);
          Ma !== null && (e && Ma.alternate !== null && Xa.delete(Ma.key === null ? rn : Ma.key), br = s(Ma, br, rn), _n === null ? ht = Ma : _n.sibling = Ma, _n = Ma);
        }
        if (e && Xa.forEach(function(Xf) {
          return t(z, Xf);
        }), oa()) {
          var ou = rn;
          ec(z, ou);
        }
        return ht;
      }
      function ye(z, W, A, ae) {
        var _e = ft(A);
        if (typeof _e != "function")
          throw new Error("An object is not an iterable. This error is likely caused by a bug in React. Please file an issue.");
        {
          typeof Symbol == "function" && // $FlowFixMe Flow doesn't know about toStringTag
          A[Symbol.toStringTag] === "Generator" && (dg || g("Using Generators as children is unsupported and will likely yield unexpected results because enumerating a generator mutates it. You may convert it to an array with `Array.from()` or the `[...spread]` operator before rendering. Keep in mind you might need to polyfill these features for older browsers."), dg = !0), A.entries === _e && (fg || g("Using Maps as children is not supported. Use an array of keyed ReactElements instead."), fg = !0);
          var ge = _e.call(A);
          if (ge)
            for (var it = null, ht = ge.next(); !ht.done; ht = ge.next()) {
              var _n = ht.value;
              it = $(_n, it, z);
            }
        }
        var nn = _e.call(A);
        if (nn == null)
          throw new Error("An iterable object provided no iterator.");
        for (var br = null, rn = null, vr = W, La = 0, va = 0, zi = null, Ka = nn.next(); vr !== null && !Ka.done; va++, Ka = nn.next()) {
          vr.index > va ? (zi = vr, vr = null) : zi = vr.sibling;
          var Xa = D(z, vr, Ka.value, ae);
          if (Xa === null) {
            vr === null && (vr = zi);
            break;
          }
          e && vr && Xa.alternate === null && t(z, vr), La = s(Xa, La, va), rn === null ? br = Xa : rn.sibling = Xa, rn = Xa, vr = zi;
        }
        if (Ka.done) {
          if (a(z, vr), oa()) {
            var Ma = va;
            ec(z, Ma);
          }
          return br;
        }
        if (vr === null) {
          for (; !Ka.done; va++, Ka = nn.next()) {
            var ou = O(z, Ka.value, ae);
            ou !== null && (La = s(ou, La, va), rn === null ? br = ou : rn.sibling = ou, rn = ou);
          }
          if (oa()) {
            var Xf = va;
            ec(z, Xf);
          }
          return br;
        }
        for (var rv = i(z, vr); !Ka.done; va++, Ka = nn.next()) {
          var yo = H(rv, z, va, Ka.value, ae);
          yo !== null && (e && yo.alternate !== null && rv.delete(yo.key === null ? va : yo.key), La = s(yo, La, va), rn === null ? br = yo : rn.sibling = yo, rn = yo);
        }
        if (e && rv.forEach(function(mk) {
          return t(z, mk);
        }), oa()) {
          var hk = va;
          ec(z, hk);
        }
        return br;
      }
      function Ie(z, W, A, ae) {
        if (W !== null && W.tag === Me) {
          a(z, W.sibling);
          var _e = o(W, A);
          return _e.return = z, _e;
        }
        a(z, W);
        var ge = cx(A, z.mode, ae);
        return ge.return = z, ge;
      }
      function Ae(z, W, A, ae) {
        for (var _e = A.key, ge = W; ge !== null; ) {
          if (ge.key === _e) {
            var it = A.type;
            if (it === ha) {
              if (ge.tag === Xe) {
                a(z, ge.sibling);
                var ht = o(ge, A.props.children);
                return ht.return = z, ht._debugSource = A._source, ht._debugOwner = A._owner, ht;
              }
            } else if (ge.elementType === it || // Keep this check inline so it only runs on the false path:
            Tb(ge, A) || // Lazy types should reconcile their resolved type.
            // We need to do this after the Hot Reloading check above,
            // because hot reloading has different semantics than prod because
            // it doesn't resuspend. So we can't let the call below suspend.
            typeof it == "object" && it !== null && it.$$typeof === ot && S0(it) === ge.type) {
              a(z, ge.sibling);
              var _n = o(ge, A.props);
              return _n.ref = Tp(z, ge, A), _n.return = z, _n._debugSource = A._source, _n._debugOwner = A._owner, _n;
            }
            a(z, ge);
            break;
          } else
            t(z, ge);
          ge = ge.sibling;
        }
        if (A.type === ha) {
          var nn = Ju(A.props.children, z.mode, ae, A.key);
          return nn.return = z, nn;
        } else {
          var br = sx(A, z.mode, ae);
          return br.ref = Tp(z, W, A), br.return = z, br;
        }
      }
      function qt(z, W, A, ae) {
        for (var _e = A.key, ge = W; ge !== null; ) {
          if (ge.key === _e)
            if (ge.tag === Te && ge.stateNode.containerInfo === A.containerInfo && ge.stateNode.implementation === A.implementation) {
              a(z, ge.sibling);
              var it = o(ge, A.children || []);
              return it.return = z, it;
            } else {
              a(z, ge);
              break;
            }
          else
            t(z, ge);
          ge = ge.sibling;
        }
        var ht = fx(A, z.mode, ae);
        return ht.return = z, ht;
      }
      function Ut(z, W, A, ae) {
        var _e = typeof A == "object" && A !== null && A.type === ha && A.key === null;
        if (_e && (A = A.props.children), typeof A == "object" && A !== null) {
          switch (A.$$typeof) {
            case Rr:
              return f(Ae(z, W, A, ae));
            case ar:
              return f(qt(z, W, A, ae));
            case ot:
              var ge = A._payload, it = A._init;
              return Ut(z, W, it(ge), ae);
          }
          if (Dt(A))
            return Y(z, W, A, ae);
          if (ft(A))
            return ye(z, W, A, ae);
          Jh(z, A);
        }
        return typeof A == "string" && A !== "" || typeof A == "number" ? f(Ie(z, W, "" + A, ae)) : (typeof A == "function" && Zh(z), a(z, W));
      }
      return Ut;
    }
    var Lf = x0(!0), C0 = x0(!1);
    function Y_(e, t) {
      if (e !== null && t.child !== e.child)
        throw new Error("Resuming work not yet implemented.");
      if (t.child !== null) {
        var a = t.child, i = pc(a, a.pendingProps);
        for (t.child = i, i.return = t; a.sibling !== null; )
          a = a.sibling, i = i.sibling = pc(a, a.pendingProps), i.return = t;
        i.sibling = null;
      }
    }
    function W_(e, t) {
      for (var a = e.child; a !== null; )
        Lw(a, t), a = a.sibling;
    }
    var mg = Fu(null), yg;
    yg = {};
    var em = null, Mf = null, gg = null, tm = !1;
    function nm() {
      em = null, Mf = null, gg = null, tm = !1;
    }
    function b0() {
      tm = !0;
    }
    function E0() {
      tm = !1;
    }
    function _0(e, t, a) {
      Oa(mg, t._currentValue, e), t._currentValue = a, t._currentRenderer !== void 0 && t._currentRenderer !== null && t._currentRenderer !== yg && g("Detected multiple renderers concurrently rendering the same context provider. This is currently unsupported."), t._currentRenderer = yg;
    }
    function Sg(e, t) {
      var a = mg.current;
      Na(mg, t), e._currentValue = a;
    }
    function xg(e, t, a) {
      for (var i = e; i !== null; ) {
        var o = i.alternate;
        if (Bo(i.childLanes, t) ? o !== null && !Bo(o.childLanes, t) && (o.childLanes = bt(o.childLanes, t)) : (i.childLanes = bt(i.childLanes, t), o !== null && (o.childLanes = bt(o.childLanes, t))), i === a)
          break;
        i = i.return;
      }
      i !== a && g("Expected to find the propagation root when scheduling context work. This error is likely caused by a bug in React. Please file an issue.");
    }
    function Q_(e, t, a) {
      G_(e, t, a);
    }
    function G_(e, t, a) {
      var i = e.child;
      for (i !== null && (i.return = e); i !== null; ) {
        var o = void 0, s = i.dependencies;
        if (s !== null) {
          o = i.child;
          for (var f = s.firstContext; f !== null; ) {
            if (f.context === t) {
              if (i.tag === fe) {
                var p = Os(a), v = tu(Tn, p);
                v.tag = am;
                var y = i.updateQueue;
                if (y !== null) {
                  var x = y.shared, O = x.pending;
                  O === null ? v.next = v : (v.next = O.next, O.next = v), x.pending = v;
                }
              }
              i.lanes = bt(i.lanes, a);
              var D = i.alternate;
              D !== null && (D.lanes = bt(D.lanes, a)), xg(i.return, a, e), s.lanes = bt(s.lanes, a);
              break;
            }
            f = f.next;
          }
        } else if (i.tag === gt)
          o = i.type === e.type ? null : i.child;
        else if (i.tag === ln) {
          var H = i.return;
          if (H === null)
            throw new Error("We just came from a parent so we must have had a parent. This is a bug in React.");
          H.lanes = bt(H.lanes, a);
          var $ = H.alternate;
          $ !== null && ($.lanes = bt($.lanes, a)), xg(H, a, e), o = i.sibling;
        } else
          o = i.child;
        if (o !== null)
          o.return = i;
        else
          for (o = i; o !== null; ) {
            if (o === e) {
              o = null;
              break;
            }
            var Y = o.sibling;
            if (Y !== null) {
              Y.return = o.return, o = Y;
              break;
            }
            o = o.return;
          }
        i = o;
      }
    }
    function zf(e, t) {
      em = e, Mf = null, gg = null;
      var a = e.dependencies;
      if (a !== null) {
        var i = a.firstContext;
        i !== null && (Ra(a.lanes, t) && Pp(), a.firstContext = null);
      }
    }
    function Or(e) {
      tm && g("Context can only be read while React is rendering. In classes, you can read it in the render method or getDerivedStateFromProps. In function components, you can read it directly in the function body, but not inside Hooks like useReducer() or useMemo().");
      var t = e._currentValue;
      if (gg !== e) {
        var a = {
          context: e,
          memoizedValue: t,
          next: null
        };
        if (Mf === null) {
          if (em === null)
            throw new Error("Context can only be read while React is rendering. In classes, you can read it in the render method or getDerivedStateFromProps. In function components, you can read it directly in the function body, but not inside Hooks like useReducer() or useMemo().");
          Mf = a, em.dependencies = {
            lanes: J,
            firstContext: a
          };
        } else
          Mf = Mf.next = a;
      }
      return t;
    }
    var ic = null;
    function Cg(e) {
      ic === null ? ic = [e] : ic.push(e);
    }
    function q_() {
      if (ic !== null) {
        for (var e = 0; e < ic.length; e++) {
          var t = ic[e], a = t.interleaved;
          if (a !== null) {
            t.interleaved = null;
            var i = a.next, o = t.pending;
            if (o !== null) {
              var s = o.next;
              o.next = i, a.next = s;
            }
            t.pending = a;
          }
        }
        ic = null;
      }
    }
    function T0(e, t, a, i) {
      var o = t.interleaved;
      return o === null ? (a.next = a, Cg(t)) : (a.next = o.next, o.next = a), t.interleaved = a, rm(e, i);
    }
    function K_(e, t, a, i) {
      var o = t.interleaved;
      o === null ? (a.next = a, Cg(t)) : (a.next = o.next, o.next = a), t.interleaved = a;
    }
    function X_(e, t, a, i) {
      var o = t.interleaved;
      return o === null ? (a.next = a, Cg(t)) : (a.next = o.next, o.next = a), t.interleaved = a, rm(e, i);
    }
    function hi(e, t) {
      return rm(e, t);
    }
    var J_ = rm;
    function rm(e, t) {
      e.lanes = bt(e.lanes, t);
      var a = e.alternate;
      a !== null && (a.lanes = bt(a.lanes, t)), a === null && (e.flags & (Pn | Ca)) !== Pe && Cb(e);
      for (var i = e, o = e.return; o !== null; )
        o.childLanes = bt(o.childLanes, t), a = o.alternate, a !== null ? a.childLanes = bt(a.childLanes, t) : (o.flags & (Pn | Ca)) !== Pe && Cb(e), i = o, o = o.return;
      if (i.tag === ne) {
        var s = i.stateNode;
        return s;
      } else
        return null;
    }
    var R0 = 0, w0 = 1, am = 2, bg = 3, im = !1, Eg, lm;
    Eg = !1, lm = null;
    function _g(e) {
      var t = {
        baseState: e.memoizedState,
        firstBaseUpdate: null,
        lastBaseUpdate: null,
        shared: {
          pending: null,
          interleaved: null,
          lanes: J
        },
        effects: null
      };
      e.updateQueue = t;
    }
    function k0(e, t) {
      var a = t.updateQueue, i = e.updateQueue;
      if (a === i) {
        var o = {
          baseState: i.baseState,
          firstBaseUpdate: i.firstBaseUpdate,
          lastBaseUpdate: i.lastBaseUpdate,
          shared: i.shared,
          effects: i.effects
        };
        t.updateQueue = o;
      }
    }
    function tu(e, t) {
      var a = {
        eventTime: e,
        lane: t,
        tag: R0,
        payload: null,
        callback: null,
        next: null
      };
      return a;
    }
    function $u(e, t, a) {
      var i = e.updateQueue;
      if (i === null)
        return null;
      var o = i.shared;
      if (lm === o && !Eg && (g("An update (setState, replaceState, or forceUpdate) was scheduled from inside an update function. Update functions should be pure, with zero side-effects. Consider using componentDidUpdate or a callback."), Eg = !0), KR()) {
        var s = o.pending;
        return s === null ? t.next = t : (t.next = s.next, s.next = t), o.pending = t, J_(e, a);
      } else
        return X_(e, o, t, a);
    }
    function om(e, t, a) {
      var i = t.updateQueue;
      if (i !== null) {
        var o = i.shared;
        if (Fd(a)) {
          var s = o.lanes;
          s = Pd(s, e.pendingLanes);
          var f = bt(s, a);
          o.lanes = f, of(e, f);
        }
      }
    }
    function Tg(e, t) {
      var a = e.updateQueue, i = e.alternate;
      if (i !== null) {
        var o = i.updateQueue;
        if (a === o) {
          var s = null, f = null, p = a.firstBaseUpdate;
          if (p !== null) {
            var v = p;
            do {
              var y = {
                eventTime: v.eventTime,
                lane: v.lane,
                tag: v.tag,
                payload: v.payload,
                callback: v.callback,
                next: null
              };
              f === null ? s = f = y : (f.next = y, f = y), v = v.next;
            } while (v !== null);
            f === null ? s = f = t : (f.next = t, f = t);
          } else
            s = f = t;
          a = {
            baseState: o.baseState,
            firstBaseUpdate: s,
            lastBaseUpdate: f,
            shared: o.shared,
            effects: o.effects
          }, e.updateQueue = a;
          return;
        }
      }
      var x = a.lastBaseUpdate;
      x === null ? a.firstBaseUpdate = t : x.next = t, a.lastBaseUpdate = t;
    }
    function Z_(e, t, a, i, o, s) {
      switch (a.tag) {
        case w0: {
          var f = a.payload;
          if (typeof f == "function") {
            b0();
            var p = f.call(s, i, o);
            {
              if (e.mode & bn) {
                Vn(!0);
                try {
                  f.call(s, i, o);
                } finally {
                  Vn(!1);
                }
              }
              E0();
            }
            return p;
          }
          return f;
        }
        case bg:
          e.flags = e.flags & ~wr | Fe;
        // Intentional fallthrough
        case R0: {
          var v = a.payload, y;
          if (typeof v == "function") {
            b0(), y = v.call(s, i, o);
            {
              if (e.mode & bn) {
                Vn(!0);
                try {
                  v.call(s, i, o);
                } finally {
                  Vn(!1);
                }
              }
              E0();
            }
          } else
            y = v;
          return y == null ? i : dt({}, i, y);
        }
        case am:
          return im = !0, i;
      }
      return i;
    }
    function um(e, t, a, i) {
      var o = e.updateQueue;
      im = !1, lm = o.shared;
      var s = o.firstBaseUpdate, f = o.lastBaseUpdate, p = o.shared.pending;
      if (p !== null) {
        o.shared.pending = null;
        var v = p, y = v.next;
        v.next = null, f === null ? s = y : f.next = y, f = v;
        var x = e.alternate;
        if (x !== null) {
          var O = x.updateQueue, D = O.lastBaseUpdate;
          D !== f && (D === null ? O.firstBaseUpdate = y : D.next = y, O.lastBaseUpdate = v);
        }
      }
      if (s !== null) {
        var H = o.baseState, $ = J, Y = null, ye = null, Ie = null, Ae = s;
        do {
          var qt = Ae.lane, Ut = Ae.eventTime;
          if (Bo(i, qt)) {
            if (Ie !== null) {
              var W = {
                eventTime: Ut,
                // This update is going to be committed so we never want uncommit
                // it. Using NoLane works because 0 is a subset of all bitmasks, so
                // this will never be skipped by the check above.
                lane: Jt,
                tag: Ae.tag,
                payload: Ae.payload,
                callback: Ae.callback,
                next: null
              };
              Ie = Ie.next = W;
            }
            H = Z_(e, o, Ae, H, t, a);
            var A = Ae.callback;
            if (A !== null && // If the update was already committed, we should not queue its
            // callback again.
            Ae.lane !== Jt) {
              e.flags |= kn;
              var ae = o.effects;
              ae === null ? o.effects = [Ae] : ae.push(Ae);
            }
          } else {
            var z = {
              eventTime: Ut,
              lane: qt,
              tag: Ae.tag,
              payload: Ae.payload,
              callback: Ae.callback,
              next: null
            };
            Ie === null ? (ye = Ie = z, Y = H) : Ie = Ie.next = z, $ = bt($, qt);
          }
          if (Ae = Ae.next, Ae === null) {
            if (p = o.shared.pending, p === null)
              break;
            var _e = p, ge = _e.next;
            _e.next = null, Ae = ge, o.lastBaseUpdate = _e, o.shared.pending = null;
          }
        } while (!0);
        Ie === null && (Y = H), o.baseState = Y, o.firstBaseUpdate = ye, o.lastBaseUpdate = Ie;
        var it = o.shared.interleaved;
        if (it !== null) {
          var ht = it;
          do
            $ = bt($, ht.lane), ht = ht.next;
          while (ht !== it);
        } else s === null && (o.shared.lanes = J);
        Jp($), e.lanes = $, e.memoizedState = H;
      }
      lm = null;
    }
    function eT(e, t) {
      if (typeof e != "function")
        throw new Error("Invalid argument passed as callback. Expected a function. Instead " + ("received: " + e));
      e.call(t);
    }
    function D0() {
      im = !1;
    }
    function sm() {
      return im;
    }
    function N0(e, t, a) {
      var i = t.effects;
      if (t.effects = null, i !== null)
        for (var o = 0; o < i.length; o++) {
          var s = i[o], f = s.callback;
          f !== null && (s.callback = null, eT(f, a));
        }
    }
    var Rp = {}, Bu = Fu(Rp), wp = Fu(Rp), cm = Fu(Rp);
    function fm(e) {
      if (e === Rp)
        throw new Error("Expected host context to exist. This error is likely caused by a bug in React. Please file an issue.");
      return e;
    }
    function O0() {
      var e = fm(cm.current);
      return e;
    }
    function Rg(e, t) {
      Oa(cm, t, e), Oa(wp, e, e), Oa(Bu, Rp, e);
      var a = y1(t);
      Na(Bu, e), Oa(Bu, a, e);
    }
    function Af(e) {
      Na(Bu, e), Na(wp, e), Na(cm, e);
    }
    function wg() {
      var e = fm(Bu.current);
      return e;
    }
    function j0(e) {
      fm(cm.current);
      var t = fm(Bu.current), a = g1(t, e.type);
      t !== a && (Oa(wp, e, e), Oa(Bu, a, e));
    }
    function kg(e) {
      wp.current === e && (Na(Bu, e), Na(wp, e));
    }
    var tT = 0, L0 = 1, M0 = 1, kp = 2, Dl = Fu(tT);
    function Dg(e, t) {
      return (e & t) !== 0;
    }
    function Uf(e) {
      return e & L0;
    }
    function Ng(e, t) {
      return e & L0 | t;
    }
    function nT(e, t) {
      return e | t;
    }
    function Iu(e, t) {
      Oa(Dl, t, e);
    }
    function Ff(e) {
      Na(Dl, e);
    }
    function rT(e, t) {
      var a = e.memoizedState;
      return a !== null ? a.dehydrated !== null : (e.memoizedProps, !0);
    }
    function dm(e) {
      for (var t = e; t !== null; ) {
        if (t.tag === ze) {
          var a = t.memoizedState;
          if (a !== null) {
            var i = a.dehydrated;
            if (i === null || Xx(i) || Gy(i))
              return t;
          }
        } else if (t.tag === on && // revealOrder undefined can't be trusted because it don't
        // keep track of whether it suspended or not.
        t.memoizedProps.revealOrder !== void 0) {
          var o = (t.flags & Fe) !== Pe;
          if (o)
            return t;
        } else if (t.child !== null) {
          t.child.return = t, t = t.child;
          continue;
        }
        if (t === e)
          return null;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e)
            return null;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
      return null;
    }
    var mi = (
      /*   */
      0
    ), Pr = (
      /* */
      1
    ), so = (
      /*  */
      2
    ), Vr = (
      /*    */
      4
    ), ua = (
      /*   */
      8
    ), Og = [];
    function jg() {
      for (var e = 0; e < Og.length; e++) {
        var t = Og[e];
        t._workInProgressVersionPrimary = null;
      }
      Og.length = 0;
    }
    function aT(e, t) {
      var a = t._getVersion, i = a(t._source);
      e.mutableSourceEagerHydrationData == null ? e.mutableSourceEagerHydrationData = [t, i] : e.mutableSourceEagerHydrationData.push(t, i);
    }
    var Ee = E.ReactCurrentDispatcher, Dp = E.ReactCurrentBatchConfig, Lg, Hf;
    Lg = /* @__PURE__ */ new Set();
    var lc = J, En = null, $r = null, Br = null, pm = !1, Np = !1, Op = 0, iT = 0, lT = 25, q = null, rl = null, Yu = -1, Mg = !1;
    function pn() {
      {
        var e = q;
        rl === null ? rl = [e] : rl.push(e);
      }
    }
    function ve() {
      {
        var e = q;
        rl !== null && (Yu++, rl[Yu] !== e && oT(e));
      }
    }
    function Pf(e) {
      e != null && !Dt(e) && g("%s received a final argument that is not an array (instead, received `%s`). When specified, the final argument must be an array.", q, typeof e);
    }
    function oT(e) {
      {
        var t = tt(En);
        if (!Lg.has(t) && (Lg.add(t), rl !== null)) {
          for (var a = "", i = 30, o = 0; o <= Yu; o++) {
            for (var s = rl[o], f = o === Yu ? e : s, p = o + 1 + ". " + s; p.length < i; )
              p += " ";
            p += f + `
`, a += p;
          }
          g(`React has detected a change in the order of Hooks called by %s. This will lead to bugs and errors if not fixed. For more information, read the Rules of Hooks: https://reactjs.org/link/rules-of-hooks

   Previous render            Next render
   ------------------------------------------------------
%s   ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
`, t, a);
        }
      }
    }
    function ja() {
      throw new Error(`Invalid hook call. Hooks can only be called inside of the body of a function component. This could happen for one of the following reasons:
1. You might have mismatching versions of React and the renderer (such as React DOM)
2. You might be breaking the Rules of Hooks
3. You might have more than one copy of React in the same app
See https://reactjs.org/link/invalid-hook-call for tips about how to debug and fix this problem.`);
    }
    function zg(e, t) {
      if (Mg)
        return !1;
      if (t === null)
        return g("%s received a final argument during this render, but not during the previous render. Even though the final argument is optional, its type cannot change between renders.", q), !1;
      e.length !== t.length && g(`The final argument passed to %s changed size between renders. The order and size of this array must remain constant.

Previous: %s
Incoming: %s`, q, "[" + t.join(", ") + "]", "[" + e.join(", ") + "]");
      for (var a = 0; a < t.length && a < e.length; a++)
        if (!te(e[a], t[a]))
          return !1;
      return !0;
    }
    function Vf(e, t, a, i, o, s) {
      lc = s, En = t, rl = e !== null ? e._debugHookTypes : null, Yu = -1, Mg = e !== null && e.type !== t.type, t.memoizedState = null, t.updateQueue = null, t.lanes = J, e !== null && e.memoizedState !== null ? Ee.current = nC : rl !== null ? Ee.current = tC : Ee.current = eC;
      var f = a(i, o);
      if (Np) {
        var p = 0;
        do {
          if (Np = !1, Op = 0, p >= lT)
            throw new Error("Too many re-renders. React limits the number of renders to prevent an infinite loop.");
          p += 1, Mg = !1, $r = null, Br = null, t.updateQueue = null, Yu = -1, Ee.current = rC, f = a(i, o);
        } while (Np);
      }
      Ee.current = Rm, t._debugHookTypes = rl;
      var v = $r !== null && $r.next !== null;
      if (lc = J, En = null, $r = null, Br = null, q = null, rl = null, Yu = -1, e !== null && (e.flags & ur) !== (t.flags & ur) && // Disable this warning in legacy mode, because legacy Suspense is weird
      // and creates false positives. To make this work in legacy mode, we'd
      // need to mark fibers that commit in an incomplete state, somehow. For
      // now I'll disable the warning that most of the bugs that would trigger
      // it are either exclusive to concurrent mode or exist in both.
      (e.mode & Nt) !== Ve && g("Internal React error: Expected static flag was missing. Please notify the React team."), pm = !1, v)
        throw new Error("Rendered fewer hooks than expected. This may be caused by an accidental early return statement.");
      return f;
    }
    function $f() {
      var e = Op !== 0;
      return Op = 0, e;
    }
    function z0(e, t, a) {
      t.updateQueue = e.updateQueue, (t.mode & en) !== Ve ? t.flags &= -50333701 : t.flags &= -2053, e.lanes = js(e.lanes, a);
    }
    function A0() {
      if (Ee.current = Rm, pm) {
        for (var e = En.memoizedState; e !== null; ) {
          var t = e.queue;
          t !== null && (t.pending = null), e = e.next;
        }
        pm = !1;
      }
      lc = J, En = null, $r = null, Br = null, rl = null, Yu = -1, q = null, q0 = !1, Np = !1, Op = 0;
    }
    function co() {
      var e = {
        memoizedState: null,
        baseState: null,
        baseQueue: null,
        queue: null,
        next: null
      };
      return Br === null ? En.memoizedState = Br = e : Br = Br.next = e, Br;
    }
    function al() {
      var e;
      if ($r === null) {
        var t = En.alternate;
        t !== null ? e = t.memoizedState : e = null;
      } else
        e = $r.next;
      var a;
      if (Br === null ? a = En.memoizedState : a = Br.next, a !== null)
        Br = a, a = Br.next, $r = e;
      else {
        if (e === null)
          throw new Error("Rendered more hooks than during the previous render.");
        $r = e;
        var i = {
          memoizedState: $r.memoizedState,
          baseState: $r.baseState,
          baseQueue: $r.baseQueue,
          queue: $r.queue,
          next: null
        };
        Br === null ? En.memoizedState = Br = i : Br = Br.next = i;
      }
      return Br;
    }
    function U0() {
      return {
        lastEffect: null,
        stores: null
      };
    }
    function Ag(e, t) {
      return typeof t == "function" ? t(e) : t;
    }
    function Ug(e, t, a) {
      var i = co(), o;
      a !== void 0 ? o = a(t) : o = t, i.memoizedState = i.baseState = o;
      var s = {
        pending: null,
        interleaved: null,
        lanes: J,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: o
      };
      i.queue = s;
      var f = s.dispatch = fT.bind(null, En, s);
      return [i.memoizedState, f];
    }
    function Fg(e, t, a) {
      var i = al(), o = i.queue;
      if (o === null)
        throw new Error("Should have a queue. This is likely a bug in React. Please file an issue.");
      o.lastRenderedReducer = e;
      var s = $r, f = s.baseQueue, p = o.pending;
      if (p !== null) {
        if (f !== null) {
          var v = f.next, y = p.next;
          f.next = y, p.next = v;
        }
        s.baseQueue !== f && g("Internal error: Expected work-in-progress queue to be a clone. This is a bug in React."), s.baseQueue = f = p, o.pending = null;
      }
      if (f !== null) {
        var x = f.next, O = s.baseState, D = null, H = null, $ = null, Y = x;
        do {
          var ye = Y.lane;
          if (Bo(lc, ye)) {
            if ($ !== null) {
              var Ae = {
                // This update is going to be committed so we never want uncommit
                // it. Using NoLane works because 0 is a subset of all bitmasks, so
                // this will never be skipped by the check above.
                lane: Jt,
                action: Y.action,
                hasEagerState: Y.hasEagerState,
                eagerState: Y.eagerState,
                next: null
              };
              $ = $.next = Ae;
            }
            if (Y.hasEagerState)
              O = Y.eagerState;
            else {
              var qt = Y.action;
              O = e(O, qt);
            }
          } else {
            var Ie = {
              lane: ye,
              action: Y.action,
              hasEagerState: Y.hasEagerState,
              eagerState: Y.eagerState,
              next: null
            };
            $ === null ? (H = $ = Ie, D = O) : $ = $.next = Ie, En.lanes = bt(En.lanes, ye), Jp(ye);
          }
          Y = Y.next;
        } while (Y !== null && Y !== x);
        $ === null ? D = O : $.next = H, te(O, i.memoizedState) || Pp(), i.memoizedState = O, i.baseState = D, i.baseQueue = $, o.lastRenderedState = O;
      }
      var Ut = o.interleaved;
      if (Ut !== null) {
        var z = Ut;
        do {
          var W = z.lane;
          En.lanes = bt(En.lanes, W), Jp(W), z = z.next;
        } while (z !== Ut);
      } else f === null && (o.lanes = J);
      var A = o.dispatch;
      return [i.memoizedState, A];
    }
    function Hg(e, t, a) {
      var i = al(), o = i.queue;
      if (o === null)
        throw new Error("Should have a queue. This is likely a bug in React. Please file an issue.");
      o.lastRenderedReducer = e;
      var s = o.dispatch, f = o.pending, p = i.memoizedState;
      if (f !== null) {
        o.pending = null;
        var v = f.next, y = v;
        do {
          var x = y.action;
          p = e(p, x), y = y.next;
        } while (y !== v);
        te(p, i.memoizedState) || Pp(), i.memoizedState = p, i.baseQueue === null && (i.baseState = p), o.lastRenderedState = p;
      }
      return [p, s];
    }
    function KD(e, t, a) {
    }
    function XD(e, t, a) {
    }
    function Pg(e, t, a) {
      var i = En, o = co(), s, f = oa();
      if (f) {
        if (a === void 0)
          throw new Error("Missing getServerSnapshot, which is required for server-rendered content. Will revert to client rendering.");
        s = a(), Hf || s !== a() && (g("The result of getServerSnapshot should be cached to avoid an infinite loop"), Hf = !0);
      } else {
        if (s = t(), !Hf) {
          var p = t();
          te(s, p) || (g("The result of getSnapshot should be cached to avoid an infinite loop"), Hf = !0);
        }
        var v = Ym();
        if (v === null)
          throw new Error("Expected a work-in-progress root. This is a bug in React. Please file an issue.");
        af(v, lc) || F0(i, t, s);
      }
      o.memoizedState = s;
      var y = {
        value: s,
        getSnapshot: t
      };
      return o.queue = y, gm(P0.bind(null, i, y, e), [e]), i.flags |= xa, jp(Pr | ua, H0.bind(null, i, y, s, t), void 0, null), s;
    }
    function vm(e, t, a) {
      var i = En, o = al(), s = t();
      if (!Hf) {
        var f = t();
        te(s, f) || (g("The result of getSnapshot should be cached to avoid an infinite loop"), Hf = !0);
      }
      var p = o.memoizedState, v = !te(p, s);
      v && (o.memoizedState = s, Pp());
      var y = o.queue;
      if (Mp(P0.bind(null, i, y, e), [e]), y.getSnapshot !== t || v || // Check if the susbcribe function changed. We can save some memory by
      // checking whether we scheduled a subscription effect above.
      Br !== null && Br.memoizedState.tag & Pr) {
        i.flags |= xa, jp(Pr | ua, H0.bind(null, i, y, s, t), void 0, null);
        var x = Ym();
        if (x === null)
          throw new Error("Expected a work-in-progress root. This is a bug in React. Please file an issue.");
        af(x, lc) || F0(i, t, s);
      }
      return s;
    }
    function F0(e, t, a) {
      e.flags |= bu;
      var i = {
        getSnapshot: t,
        value: a
      }, o = En.updateQueue;
      if (o === null)
        o = U0(), En.updateQueue = o, o.stores = [i];
      else {
        var s = o.stores;
        s === null ? o.stores = [i] : s.push(i);
      }
    }
    function H0(e, t, a, i) {
      t.value = a, t.getSnapshot = i, V0(t) && $0(e);
    }
    function P0(e, t, a) {
      var i = function() {
        V0(t) && $0(e);
      };
      return a(i);
    }
    function V0(e) {
      var t = e.getSnapshot, a = e.value;
      try {
        var i = t();
        return !te(a, i);
      } catch {
        return !0;
      }
    }
    function $0(e) {
      var t = hi(e, nt);
      t !== null && Qr(t, e, nt, Tn);
    }
    function hm(e) {
      var t = co();
      typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e;
      var a = {
        pending: null,
        interleaved: null,
        lanes: J,
        dispatch: null,
        lastRenderedReducer: Ag,
        lastRenderedState: e
      };
      t.queue = a;
      var i = a.dispatch = dT.bind(null, En, a);
      return [t.memoizedState, i];
    }
    function Vg(e) {
      return Fg(Ag);
    }
    function $g(e) {
      return Hg(Ag);
    }
    function jp(e, t, a, i) {
      var o = {
        tag: e,
        create: t,
        destroy: a,
        deps: i,
        // Circular
        next: null
      }, s = En.updateQueue;
      if (s === null)
        s = U0(), En.updateQueue = s, s.lastEffect = o.next = o;
      else {
        var f = s.lastEffect;
        if (f === null)
          s.lastEffect = o.next = o;
        else {
          var p = f.next;
          f.next = o, o.next = p, s.lastEffect = o;
        }
      }
      return o;
    }
    function Bg(e) {
      var t = co();
      {
        var a = {
          current: e
        };
        return t.memoizedState = a, a;
      }
    }
    function mm(e) {
      var t = al();
      return t.memoizedState;
    }
    function Lp(e, t, a, i) {
      var o = co(), s = i === void 0 ? null : i;
      En.flags |= e, o.memoizedState = jp(Pr | t, a, void 0, s);
    }
    function ym(e, t, a, i) {
      var o = al(), s = i === void 0 ? null : i, f = void 0;
      if ($r !== null) {
        var p = $r.memoizedState;
        if (f = p.destroy, s !== null) {
          var v = p.deps;
          if (zg(s, v)) {
            o.memoizedState = jp(t, a, f, s);
            return;
          }
        }
      }
      En.flags |= e, o.memoizedState = jp(Pr | t, a, f, s);
    }
    function gm(e, t) {
      return (En.mode & en) !== Ve ? Lp(Yi | xa | Oc, ua, e, t) : Lp(xa | Oc, ua, e, t);
    }
    function Mp(e, t) {
      return ym(xa, ua, e, t);
    }
    function Ig(e, t) {
      return Lp(Wt, so, e, t);
    }
    function Sm(e, t) {
      return ym(Wt, so, e, t);
    }
    function Yg(e, t) {
      var a = Wt;
      return a |= yl, (En.mode & en) !== Ve && (a |= Yl), Lp(a, Vr, e, t);
    }
    function xm(e, t) {
      return ym(Wt, Vr, e, t);
    }
    function B0(e, t) {
      if (typeof t == "function") {
        var a = t, i = e();
        return a(i), function() {
          a(null);
        };
      } else if (t != null) {
        var o = t;
        o.hasOwnProperty("current") || g("Expected useImperativeHandle() first argument to either be a ref callback or React.createRef() object. Instead received: %s.", "an object with keys {" + Object.keys(o).join(", ") + "}");
        var s = e();
        return o.current = s, function() {
          o.current = null;
        };
      }
    }
    function Wg(e, t, a) {
      typeof t != "function" && g("Expected useImperativeHandle() second argument to be a function that creates a handle. Instead received: %s.", t !== null ? typeof t : "null");
      var i = a != null ? a.concat([e]) : null, o = Wt;
      return o |= yl, (En.mode & en) !== Ve && (o |= Yl), Lp(o, Vr, B0.bind(null, t, e), i);
    }
    function Cm(e, t, a) {
      typeof t != "function" && g("Expected useImperativeHandle() second argument to be a function that creates a handle. Instead received: %s.", t !== null ? typeof t : "null");
      var i = a != null ? a.concat([e]) : null;
      return ym(Wt, Vr, B0.bind(null, t, e), i);
    }
    function uT(e, t) {
    }
    var bm = uT;
    function Qg(e, t) {
      var a = co(), i = t === void 0 ? null : t;
      return a.memoizedState = [e, i], e;
    }
    function Em(e, t) {
      var a = al(), i = t === void 0 ? null : t, o = a.memoizedState;
      if (o !== null && i !== null) {
        var s = o[1];
        if (zg(i, s))
          return o[0];
      }
      return a.memoizedState = [e, i], e;
    }
    function Gg(e, t) {
      var a = co(), i = t === void 0 ? null : t, o = e();
      return a.memoizedState = [o, i], o;
    }
    function _m(e, t) {
      var a = al(), i = t === void 0 ? null : t, o = a.memoizedState;
      if (o !== null && i !== null) {
        var s = o[1];
        if (zg(i, s))
          return o[0];
      }
      var f = e();
      return a.memoizedState = [f, i], f;
    }
    function qg(e) {
      var t = co();
      return t.memoizedState = e, e;
    }
    function I0(e) {
      var t = al(), a = $r, i = a.memoizedState;
      return W0(t, i, e);
    }
    function Y0(e) {
      var t = al();
      if ($r === null)
        return t.memoizedState = e, e;
      var a = $r.memoizedState;
      return W0(t, a, e);
    }
    function W0(e, t, a) {
      var i = !Ad(lc);
      if (i) {
        if (!te(a, t)) {
          var o = Hd();
          En.lanes = bt(En.lanes, o), Jp(o), e.baseState = !0;
        }
        return t;
      } else
        return e.baseState && (e.baseState = !1, Pp()), e.memoizedState = a, a;
    }
    function sT(e, t, a) {
      var i = di();
      fr(th(i, qi)), e(!0);
      var o = Dp.transition;
      Dp.transition = {};
      var s = Dp.transition;
      Dp.transition._updatedFibers = /* @__PURE__ */ new Set();
      try {
        e(!1), t();
      } finally {
        if (fr(i), Dp.transition = o, o === null && s._updatedFibers) {
          var f = s._updatedFibers.size;
          f > 10 && X("Detected a large number of updates inside startTransition. If this is due to a subscription please re-write it to use React provided hooks. Otherwise concurrent mode guarantees are off the table."), s._updatedFibers.clear();
        }
      }
    }
    function Kg() {
      var e = hm(!1), t = e[0], a = e[1], i = sT.bind(null, a), o = co();
      return o.memoizedState = i, [t, i];
    }
    function Q0() {
      var e = Vg(), t = e[0], a = al(), i = a.memoizedState;
      return [t, i];
    }
    function G0() {
      var e = $g(), t = e[0], a = al(), i = a.memoizedState;
      return [t, i];
    }
    var q0 = !1;
    function cT() {
      return q0;
    }
    function Xg() {
      var e = co(), t = Ym(), a = t.identifierPrefix, i;
      if (oa()) {
        var o = w_();
        i = ":" + a + "R" + o;
        var s = Op++;
        s > 0 && (i += "H" + s.toString(32)), i += ":";
      } else {
        var f = iT++;
        i = ":" + a + "r" + f.toString(32) + ":";
      }
      return e.memoizedState = i, i;
    }
    function Tm() {
      var e = al(), t = e.memoizedState;
      return t;
    }
    function fT(e, t, a) {
      typeof arguments[3] == "function" && g("State updates from the useState() and useReducer() Hooks don't support the second callback argument. To execute a side effect after rendering, declare it in the component body with useEffect().");
      var i = Ku(e), o = {
        lane: i,
        action: a,
        hasEagerState: !1,
        eagerState: null,
        next: null
      };
      if (K0(e))
        X0(t, o);
      else {
        var s = T0(e, t, o, i);
        if (s !== null) {
          var f = qa();
          Qr(s, e, i, f), J0(s, t, i);
        }
      }
      Z0(e, i);
    }
    function dT(e, t, a) {
      typeof arguments[3] == "function" && g("State updates from the useState() and useReducer() Hooks don't support the second callback argument. To execute a side effect after rendering, declare it in the component body with useEffect().");
      var i = Ku(e), o = {
        lane: i,
        action: a,
        hasEagerState: !1,
        eagerState: null,
        next: null
      };
      if (K0(e))
        X0(t, o);
      else {
        var s = e.alternate;
        if (e.lanes === J && (s === null || s.lanes === J)) {
          var f = t.lastRenderedReducer;
          if (f !== null) {
            var p;
            p = Ee.current, Ee.current = Nl;
            try {
              var v = t.lastRenderedState, y = f(v, a);
              if (o.hasEagerState = !0, o.eagerState = y, te(y, v)) {
                K_(e, t, o, i);
                return;
              }
            } catch {
            } finally {
              Ee.current = p;
            }
          }
        }
        var x = T0(e, t, o, i);
        if (x !== null) {
          var O = qa();
          Qr(x, e, i, O), J0(x, t, i);
        }
      }
      Z0(e, i);
    }
    function K0(e) {
      var t = e.alternate;
      return e === En || t !== null && t === En;
    }
    function X0(e, t) {
      Np = pm = !0;
      var a = e.pending;
      a === null ? t.next = t : (t.next = a.next, a.next = t), e.pending = t;
    }
    function J0(e, t, a) {
      if (Fd(a)) {
        var i = t.lanes;
        i = Pd(i, e.pendingLanes);
        var o = bt(i, a);
        t.lanes = o, of(e, o);
      }
    }
    function Z0(e, t, a) {
      bs(e, t);
    }
    var Rm = {
      readContext: Or,
      useCallback: ja,
      useContext: ja,
      useEffect: ja,
      useImperativeHandle: ja,
      useInsertionEffect: ja,
      useLayoutEffect: ja,
      useMemo: ja,
      useReducer: ja,
      useRef: ja,
      useState: ja,
      useDebugValue: ja,
      useDeferredValue: ja,
      useTransition: ja,
      useMutableSource: ja,
      useSyncExternalStore: ja,
      useId: ja,
      unstable_isNewReconciler: le
    }, eC = null, tC = null, nC = null, rC = null, fo = null, Nl = null, wm = null;
    {
      var Jg = function() {
        g("Context can only be read while React is rendering. In classes, you can read it in the render method or getDerivedStateFromProps. In function components, you can read it directly in the function body, but not inside Hooks like useReducer() or useMemo().");
      }, pt = function() {
        g("Do not call Hooks inside useEffect(...), useMemo(...), or other built-in Hooks. You can only call Hooks at the top level of your React function. For more information, see https://reactjs.org/link/rules-of-hooks");
      };
      eC = {
        readContext: function(e) {
          return Or(e);
        },
        useCallback: function(e, t) {
          return q = "useCallback", pn(), Pf(t), Qg(e, t);
        },
        useContext: function(e) {
          return q = "useContext", pn(), Or(e);
        },
        useEffect: function(e, t) {
          return q = "useEffect", pn(), Pf(t), gm(e, t);
        },
        useImperativeHandle: function(e, t, a) {
          return q = "useImperativeHandle", pn(), Pf(a), Wg(e, t, a);
        },
        useInsertionEffect: function(e, t) {
          return q = "useInsertionEffect", pn(), Pf(t), Ig(e, t);
        },
        useLayoutEffect: function(e, t) {
          return q = "useLayoutEffect", pn(), Pf(t), Yg(e, t);
        },
        useMemo: function(e, t) {
          q = "useMemo", pn(), Pf(t);
          var a = Ee.current;
          Ee.current = fo;
          try {
            return Gg(e, t);
          } finally {
            Ee.current = a;
          }
        },
        useReducer: function(e, t, a) {
          q = "useReducer", pn();
          var i = Ee.current;
          Ee.current = fo;
          try {
            return Ug(e, t, a);
          } finally {
            Ee.current = i;
          }
        },
        useRef: function(e) {
          return q = "useRef", pn(), Bg(e);
        },
        useState: function(e) {
          q = "useState", pn();
          var t = Ee.current;
          Ee.current = fo;
          try {
            return hm(e);
          } finally {
            Ee.current = t;
          }
        },
        useDebugValue: function(e, t) {
          return q = "useDebugValue", pn(), void 0;
        },
        useDeferredValue: function(e) {
          return q = "useDeferredValue", pn(), qg(e);
        },
        useTransition: function() {
          return q = "useTransition", pn(), Kg();
        },
        useMutableSource: function(e, t, a) {
          return q = "useMutableSource", pn(), void 0;
        },
        useSyncExternalStore: function(e, t, a) {
          return q = "useSyncExternalStore", pn(), Pg(e, t, a);
        },
        useId: function() {
          return q = "useId", pn(), Xg();
        },
        unstable_isNewReconciler: le
      }, tC = {
        readContext: function(e) {
          return Or(e);
        },
        useCallback: function(e, t) {
          return q = "useCallback", ve(), Qg(e, t);
        },
        useContext: function(e) {
          return q = "useContext", ve(), Or(e);
        },
        useEffect: function(e, t) {
          return q = "useEffect", ve(), gm(e, t);
        },
        useImperativeHandle: function(e, t, a) {
          return q = "useImperativeHandle", ve(), Wg(e, t, a);
        },
        useInsertionEffect: function(e, t) {
          return q = "useInsertionEffect", ve(), Ig(e, t);
        },
        useLayoutEffect: function(e, t) {
          return q = "useLayoutEffect", ve(), Yg(e, t);
        },
        useMemo: function(e, t) {
          q = "useMemo", ve();
          var a = Ee.current;
          Ee.current = fo;
          try {
            return Gg(e, t);
          } finally {
            Ee.current = a;
          }
        },
        useReducer: function(e, t, a) {
          q = "useReducer", ve();
          var i = Ee.current;
          Ee.current = fo;
          try {
            return Ug(e, t, a);
          } finally {
            Ee.current = i;
          }
        },
        useRef: function(e) {
          return q = "useRef", ve(), Bg(e);
        },
        useState: function(e) {
          q = "useState", ve();
          var t = Ee.current;
          Ee.current = fo;
          try {
            return hm(e);
          } finally {
            Ee.current = t;
          }
        },
        useDebugValue: function(e, t) {
          return q = "useDebugValue", ve(), void 0;
        },
        useDeferredValue: function(e) {
          return q = "useDeferredValue", ve(), qg(e);
        },
        useTransition: function() {
          return q = "useTransition", ve(), Kg();
        },
        useMutableSource: function(e, t, a) {
          return q = "useMutableSource", ve(), void 0;
        },
        useSyncExternalStore: function(e, t, a) {
          return q = "useSyncExternalStore", ve(), Pg(e, t, a);
        },
        useId: function() {
          return q = "useId", ve(), Xg();
        },
        unstable_isNewReconciler: le
      }, nC = {
        readContext: function(e) {
          return Or(e);
        },
        useCallback: function(e, t) {
          return q = "useCallback", ve(), Em(e, t);
        },
        useContext: function(e) {
          return q = "useContext", ve(), Or(e);
        },
        useEffect: function(e, t) {
          return q = "useEffect", ve(), Mp(e, t);
        },
        useImperativeHandle: function(e, t, a) {
          return q = "useImperativeHandle", ve(), Cm(e, t, a);
        },
        useInsertionEffect: function(e, t) {
          return q = "useInsertionEffect", ve(), Sm(e, t);
        },
        useLayoutEffect: function(e, t) {
          return q = "useLayoutEffect", ve(), xm(e, t);
        },
        useMemo: function(e, t) {
          q = "useMemo", ve();
          var a = Ee.current;
          Ee.current = Nl;
          try {
            return _m(e, t);
          } finally {
            Ee.current = a;
          }
        },
        useReducer: function(e, t, a) {
          q = "useReducer", ve();
          var i = Ee.current;
          Ee.current = Nl;
          try {
            return Fg(e, t, a);
          } finally {
            Ee.current = i;
          }
        },
        useRef: function(e) {
          return q = "useRef", ve(), mm();
        },
        useState: function(e) {
          q = "useState", ve();
          var t = Ee.current;
          Ee.current = Nl;
          try {
            return Vg(e);
          } finally {
            Ee.current = t;
          }
        },
        useDebugValue: function(e, t) {
          return q = "useDebugValue", ve(), bm();
        },
        useDeferredValue: function(e) {
          return q = "useDeferredValue", ve(), I0(e);
        },
        useTransition: function() {
          return q = "useTransition", ve(), Q0();
        },
        useMutableSource: function(e, t, a) {
          return q = "useMutableSource", ve(), void 0;
        },
        useSyncExternalStore: function(e, t, a) {
          return q = "useSyncExternalStore", ve(), vm(e, t);
        },
        useId: function() {
          return q = "useId", ve(), Tm();
        },
        unstable_isNewReconciler: le
      }, rC = {
        readContext: function(e) {
          return Or(e);
        },
        useCallback: function(e, t) {
          return q = "useCallback", ve(), Em(e, t);
        },
        useContext: function(e) {
          return q = "useContext", ve(), Or(e);
        },
        useEffect: function(e, t) {
          return q = "useEffect", ve(), Mp(e, t);
        },
        useImperativeHandle: function(e, t, a) {
          return q = "useImperativeHandle", ve(), Cm(e, t, a);
        },
        useInsertionEffect: function(e, t) {
          return q = "useInsertionEffect", ve(), Sm(e, t);
        },
        useLayoutEffect: function(e, t) {
          return q = "useLayoutEffect", ve(), xm(e, t);
        },
        useMemo: function(e, t) {
          q = "useMemo", ve();
          var a = Ee.current;
          Ee.current = wm;
          try {
            return _m(e, t);
          } finally {
            Ee.current = a;
          }
        },
        useReducer: function(e, t, a) {
          q = "useReducer", ve();
          var i = Ee.current;
          Ee.current = wm;
          try {
            return Hg(e, t, a);
          } finally {
            Ee.current = i;
          }
        },
        useRef: function(e) {
          return q = "useRef", ve(), mm();
        },
        useState: function(e) {
          q = "useState", ve();
          var t = Ee.current;
          Ee.current = wm;
          try {
            return $g(e);
          } finally {
            Ee.current = t;
          }
        },
        useDebugValue: function(e, t) {
          return q = "useDebugValue", ve(), bm();
        },
        useDeferredValue: function(e) {
          return q = "useDeferredValue", ve(), Y0(e);
        },
        useTransition: function() {
          return q = "useTransition", ve(), G0();
        },
        useMutableSource: function(e, t, a) {
          return q = "useMutableSource", ve(), void 0;
        },
        useSyncExternalStore: function(e, t, a) {
          return q = "useSyncExternalStore", ve(), vm(e, t);
        },
        useId: function() {
          return q = "useId", ve(), Tm();
        },
        unstable_isNewReconciler: le
      }, fo = {
        readContext: function(e) {
          return Jg(), Or(e);
        },
        useCallback: function(e, t) {
          return q = "useCallback", pt(), pn(), Qg(e, t);
        },
        useContext: function(e) {
          return q = "useContext", pt(), pn(), Or(e);
        },
        useEffect: function(e, t) {
          return q = "useEffect", pt(), pn(), gm(e, t);
        },
        useImperativeHandle: function(e, t, a) {
          return q = "useImperativeHandle", pt(), pn(), Wg(e, t, a);
        },
        useInsertionEffect: function(e, t) {
          return q = "useInsertionEffect", pt(), pn(), Ig(e, t);
        },
        useLayoutEffect: function(e, t) {
          return q = "useLayoutEffect", pt(), pn(), Yg(e, t);
        },
        useMemo: function(e, t) {
          q = "useMemo", pt(), pn();
          var a = Ee.current;
          Ee.current = fo;
          try {
            return Gg(e, t);
          } finally {
            Ee.current = a;
          }
        },
        useReducer: function(e, t, a) {
          q = "useReducer", pt(), pn();
          var i = Ee.current;
          Ee.current = fo;
          try {
            return Ug(e, t, a);
          } finally {
            Ee.current = i;
          }
        },
        useRef: function(e) {
          return q = "useRef", pt(), pn(), Bg(e);
        },
        useState: function(e) {
          q = "useState", pt(), pn();
          var t = Ee.current;
          Ee.current = fo;
          try {
            return hm(e);
          } finally {
            Ee.current = t;
          }
        },
        useDebugValue: function(e, t) {
          return q = "useDebugValue", pt(), pn(), void 0;
        },
        useDeferredValue: function(e) {
          return q = "useDeferredValue", pt(), pn(), qg(e);
        },
        useTransition: function() {
          return q = "useTransition", pt(), pn(), Kg();
        },
        useMutableSource: function(e, t, a) {
          return q = "useMutableSource", pt(), pn(), void 0;
        },
        useSyncExternalStore: function(e, t, a) {
          return q = "useSyncExternalStore", pt(), pn(), Pg(e, t, a);
        },
        useId: function() {
          return q = "useId", pt(), pn(), Xg();
        },
        unstable_isNewReconciler: le
      }, Nl = {
        readContext: function(e) {
          return Jg(), Or(e);
        },
        useCallback: function(e, t) {
          return q = "useCallback", pt(), ve(), Em(e, t);
        },
        useContext: function(e) {
          return q = "useContext", pt(), ve(), Or(e);
        },
        useEffect: function(e, t) {
          return q = "useEffect", pt(), ve(), Mp(e, t);
        },
        useImperativeHandle: function(e, t, a) {
          return q = "useImperativeHandle", pt(), ve(), Cm(e, t, a);
        },
        useInsertionEffect: function(e, t) {
          return q = "useInsertionEffect", pt(), ve(), Sm(e, t);
        },
        useLayoutEffect: function(e, t) {
          return q = "useLayoutEffect", pt(), ve(), xm(e, t);
        },
        useMemo: function(e, t) {
          q = "useMemo", pt(), ve();
          var a = Ee.current;
          Ee.current = Nl;
          try {
            return _m(e, t);
          } finally {
            Ee.current = a;
          }
        },
        useReducer: function(e, t, a) {
          q = "useReducer", pt(), ve();
          var i = Ee.current;
          Ee.current = Nl;
          try {
            return Fg(e, t, a);
          } finally {
            Ee.current = i;
          }
        },
        useRef: function(e) {
          return q = "useRef", pt(), ve(), mm();
        },
        useState: function(e) {
          q = "useState", pt(), ve();
          var t = Ee.current;
          Ee.current = Nl;
          try {
            return Vg(e);
          } finally {
            Ee.current = t;
          }
        },
        useDebugValue: function(e, t) {
          return q = "useDebugValue", pt(), ve(), bm();
        },
        useDeferredValue: function(e) {
          return q = "useDeferredValue", pt(), ve(), I0(e);
        },
        useTransition: function() {
          return q = "useTransition", pt(), ve(), Q0();
        },
        useMutableSource: function(e, t, a) {
          return q = "useMutableSource", pt(), ve(), void 0;
        },
        useSyncExternalStore: function(e, t, a) {
          return q = "useSyncExternalStore", pt(), ve(), vm(e, t);
        },
        useId: function() {
          return q = "useId", pt(), ve(), Tm();
        },
        unstable_isNewReconciler: le
      }, wm = {
        readContext: function(e) {
          return Jg(), Or(e);
        },
        useCallback: function(e, t) {
          return q = "useCallback", pt(), ve(), Em(e, t);
        },
        useContext: function(e) {
          return q = "useContext", pt(), ve(), Or(e);
        },
        useEffect: function(e, t) {
          return q = "useEffect", pt(), ve(), Mp(e, t);
        },
        useImperativeHandle: function(e, t, a) {
          return q = "useImperativeHandle", pt(), ve(), Cm(e, t, a);
        },
        useInsertionEffect: function(e, t) {
          return q = "useInsertionEffect", pt(), ve(), Sm(e, t);
        },
        useLayoutEffect: function(e, t) {
          return q = "useLayoutEffect", pt(), ve(), xm(e, t);
        },
        useMemo: function(e, t) {
          q = "useMemo", pt(), ve();
          var a = Ee.current;
          Ee.current = Nl;
          try {
            return _m(e, t);
          } finally {
            Ee.current = a;
          }
        },
        useReducer: function(e, t, a) {
          q = "useReducer", pt(), ve();
          var i = Ee.current;
          Ee.current = Nl;
          try {
            return Hg(e, t, a);
          } finally {
            Ee.current = i;
          }
        },
        useRef: function(e) {
          return q = "useRef", pt(), ve(), mm();
        },
        useState: function(e) {
          q = "useState", pt(), ve();
          var t = Ee.current;
          Ee.current = Nl;
          try {
            return $g(e);
          } finally {
            Ee.current = t;
          }
        },
        useDebugValue: function(e, t) {
          return q = "useDebugValue", pt(), ve(), bm();
        },
        useDeferredValue: function(e) {
          return q = "useDeferredValue", pt(), ve(), Y0(e);
        },
        useTransition: function() {
          return q = "useTransition", pt(), ve(), G0();
        },
        useMutableSource: function(e, t, a) {
          return q = "useMutableSource", pt(), ve(), void 0;
        },
        useSyncExternalStore: function(e, t, a) {
          return q = "useSyncExternalStore", pt(), ve(), vm(e, t);
        },
        useId: function() {
          return q = "useId", pt(), ve(), Tm();
        },
        unstable_isNewReconciler: le
      };
    }
    var Wu = C.unstable_now, aC = 0, km = -1, zp = -1, Dm = -1, Zg = !1, Nm = !1;
    function iC() {
      return Zg;
    }
    function pT() {
      Nm = !0;
    }
    function vT() {
      Zg = !1, Nm = !1;
    }
    function hT() {
      Zg = Nm, Nm = !1;
    }
    function lC() {
      return aC;
    }
    function oC() {
      aC = Wu();
    }
    function eS(e) {
      zp = Wu(), e.actualStartTime < 0 && (e.actualStartTime = Wu());
    }
    function uC(e) {
      zp = -1;
    }
    function Om(e, t) {
      if (zp >= 0) {
        var a = Wu() - zp;
        e.actualDuration += a, t && (e.selfBaseDuration = a), zp = -1;
      }
    }
    function po(e) {
      if (km >= 0) {
        var t = Wu() - km;
        km = -1;
        for (var a = e.return; a !== null; ) {
          switch (a.tag) {
            case ne:
              var i = a.stateNode;
              i.effectDuration += t;
              return;
            case Et:
              var o = a.stateNode;
              o.effectDuration += t;
              return;
          }
          a = a.return;
        }
      }
    }
    function tS(e) {
      if (Dm >= 0) {
        var t = Wu() - Dm;
        Dm = -1;
        for (var a = e.return; a !== null; ) {
          switch (a.tag) {
            case ne:
              var i = a.stateNode;
              i !== null && (i.passiveEffectDuration += t);
              return;
            case Et:
              var o = a.stateNode;
              o !== null && (o.passiveEffectDuration += t);
              return;
          }
          a = a.return;
        }
      }
    }
    function vo() {
      km = Wu();
    }
    function nS() {
      Dm = Wu();
    }
    function rS(e) {
      for (var t = e.child; t; )
        e.actualDuration += t.actualDuration, t = t.sibling;
    }
    function Ol(e, t) {
      if (e && e.defaultProps) {
        var a = dt({}, t), i = e.defaultProps;
        for (var o in i)
          a[o] === void 0 && (a[o] = i[o]);
        return a;
      }
      return t;
    }
    var aS = {}, iS, lS, oS, uS, sS, sC, jm, cS, fS, dS, Ap;
    {
      iS = /* @__PURE__ */ new Set(), lS = /* @__PURE__ */ new Set(), oS = /* @__PURE__ */ new Set(), uS = /* @__PURE__ */ new Set(), cS = /* @__PURE__ */ new Set(), sS = /* @__PURE__ */ new Set(), fS = /* @__PURE__ */ new Set(), dS = /* @__PURE__ */ new Set(), Ap = /* @__PURE__ */ new Set();
      var cC = /* @__PURE__ */ new Set();
      jm = function(e, t) {
        if (!(e === null || typeof e == "function")) {
          var a = t + "_" + e;
          cC.has(a) || (cC.add(a), g("%s(...): Expected the last optional `callback` argument to be a function. Instead received: %s.", t, e));
        }
      }, sC = function(e, t) {
        if (t === void 0) {
          var a = zt(e) || "Component";
          sS.has(a) || (sS.add(a), g("%s.getDerivedStateFromProps(): A valid state object (or null) must be returned. You have returned undefined.", a));
        }
      }, Object.defineProperty(aS, "_processChildContext", {
        enumerable: !1,
        value: function() {
          throw new Error("_processChildContext is not available in React 16+. This likely means you have multiple copies of React and are attempting to nest a React 15 tree inside a React 16 tree using unstable_renderSubtreeIntoContainer, which isn't supported. Try to make sure you have only one copy of React (and ideally, switch to ReactDOM.createPortal).");
        }
      }), Object.freeze(aS);
    }
    function pS(e, t, a, i) {
      var o = e.memoizedState, s = a(i, o);
      {
        if (e.mode & bn) {
          Vn(!0);
          try {
            s = a(i, o);
          } finally {
            Vn(!1);
          }
        }
        sC(t, s);
      }
      var f = s == null ? o : dt({}, o, s);
      if (e.memoizedState = f, e.lanes === J) {
        var p = e.updateQueue;
        p.baseState = f;
      }
    }
    var vS = {
      isMounted: Hv,
      enqueueSetState: function(e, t, a) {
        var i = Cu(e), o = qa(), s = Ku(i), f = tu(o, s);
        f.payload = t, a != null && (jm(a, "setState"), f.callback = a);
        var p = $u(i, f, s);
        p !== null && (Qr(p, i, s, o), om(p, i, s)), bs(i, s);
      },
      enqueueReplaceState: function(e, t, a) {
        var i = Cu(e), o = qa(), s = Ku(i), f = tu(o, s);
        f.tag = w0, f.payload = t, a != null && (jm(a, "replaceState"), f.callback = a);
        var p = $u(i, f, s);
        p !== null && (Qr(p, i, s, o), om(p, i, s)), bs(i, s);
      },
      enqueueForceUpdate: function(e, t) {
        var a = Cu(e), i = qa(), o = Ku(a), s = tu(i, o);
        s.tag = am, t != null && (jm(t, "forceUpdate"), s.callback = t);
        var f = $u(a, s, o);
        f !== null && (Qr(f, a, o, i), om(f, a, o)), Fc(a, o);
      }
    };
    function fC(e, t, a, i, o, s, f) {
      var p = e.stateNode;
      if (typeof p.shouldComponentUpdate == "function") {
        var v = p.shouldComponentUpdate(i, s, f);
        {
          if (e.mode & bn) {
            Vn(!0);
            try {
              v = p.shouldComponentUpdate(i, s, f);
            } finally {
              Vn(!1);
            }
          }
          v === void 0 && g("%s.shouldComponentUpdate(): Returned undefined instead of a boolean value. Make sure to return true or false.", zt(t) || "Component");
        }
        return v;
      }
      return t.prototype && t.prototype.isPureReactComponent ? !De(a, i) || !De(o, s) : !0;
    }
    function mT(e, t, a) {
      var i = e.stateNode;
      {
        var o = zt(t) || "Component", s = i.render;
        s || (t.prototype && typeof t.prototype.render == "function" ? g("%s(...): No `render` method found on the returned component instance: did you accidentally return an object from the constructor?", o) : g("%s(...): No `render` method found on the returned component instance: you may have forgotten to define `render`.", o)), i.getInitialState && !i.getInitialState.isReactClassApproved && !i.state && g("getInitialState was defined on %s, a plain JavaScript class. This is only supported for classes created using React.createClass. Did you mean to define a state property instead?", o), i.getDefaultProps && !i.getDefaultProps.isReactClassApproved && g("getDefaultProps was defined on %s, a plain JavaScript class. This is only supported for classes created using React.createClass. Use a static property to define defaultProps instead.", o), i.propTypes && g("propTypes was defined as an instance property on %s. Use a static property to define propTypes instead.", o), i.contextType && g("contextType was defined as an instance property on %s. Use a static property to define contextType instead.", o), t.childContextTypes && !Ap.has(t) && // Strict Mode has its own warning for legacy context, so we can skip
        // this one.
        (e.mode & bn) === Ve && (Ap.add(t), g(`%s uses the legacy childContextTypes API which is no longer supported and will be removed in the next major release. Use React.createContext() instead

.Learn more about this warning here: https://reactjs.org/link/legacy-context`, o)), t.contextTypes && !Ap.has(t) && // Strict Mode has its own warning for legacy context, so we can skip
        // this one.
        (e.mode & bn) === Ve && (Ap.add(t), g(`%s uses the legacy contextTypes API which is no longer supported and will be removed in the next major release. Use React.createContext() with static contextType instead.

Learn more about this warning here: https://reactjs.org/link/legacy-context`, o)), i.contextTypes && g("contextTypes was defined as an instance property on %s. Use a static property to define contextTypes instead.", o), t.contextType && t.contextTypes && !fS.has(t) && (fS.add(t), g("%s declares both contextTypes and contextType static properties. The legacy contextTypes property will be ignored.", o)), typeof i.componentShouldUpdate == "function" && g("%s has a method called componentShouldUpdate(). Did you mean shouldComponentUpdate()? The name is phrased as a question because the function is expected to return a value.", o), t.prototype && t.prototype.isPureReactComponent && typeof i.shouldComponentUpdate < "u" && g("%s has a method called shouldComponentUpdate(). shouldComponentUpdate should not be used when extending React.PureComponent. Please extend React.Component if shouldComponentUpdate is used.", zt(t) || "A pure component"), typeof i.componentDidUnmount == "function" && g("%s has a method called componentDidUnmount(). But there is no such lifecycle method. Did you mean componentWillUnmount()?", o), typeof i.componentDidReceiveProps == "function" && g("%s has a method called componentDidReceiveProps(). But there is no such lifecycle method. If you meant to update the state in response to changing props, use componentWillReceiveProps(). If you meant to fetch data or run side-effects or mutations after React has updated the UI, use componentDidUpdate().", o), typeof i.componentWillRecieveProps == "function" && g("%s has a method called componentWillRecieveProps(). Did you mean componentWillReceiveProps()?", o), typeof i.UNSAFE_componentWillRecieveProps == "function" && g("%s has a method called UNSAFE_componentWillRecieveProps(). Did you mean UNSAFE_componentWillReceiveProps()?", o);
        var f = i.props !== a;
        i.props !== void 0 && f && g("%s(...): When calling super() in `%s`, make sure to pass up the same props that your component's constructor was passed.", o, o), i.defaultProps && g("Setting defaultProps as an instance property on %s is not supported and will be ignored. Instead, define defaultProps as a static property on %s.", o, o), typeof i.getSnapshotBeforeUpdate == "function" && typeof i.componentDidUpdate != "function" && !oS.has(t) && (oS.add(t), g("%s: getSnapshotBeforeUpdate() should be used with componentDidUpdate(). This component defines getSnapshotBeforeUpdate() only.", zt(t))), typeof i.getDerivedStateFromProps == "function" && g("%s: getDerivedStateFromProps() is defined as an instance method and will be ignored. Instead, declare it as a static method.", o), typeof i.getDerivedStateFromError == "function" && g("%s: getDerivedStateFromError() is defined as an instance method and will be ignored. Instead, declare it as a static method.", o), typeof t.getSnapshotBeforeUpdate == "function" && g("%s: getSnapshotBeforeUpdate() is defined as a static method and will be ignored. Instead, declare it as an instance method.", o);
        var p = i.state;
        p && (typeof p != "object" || Dt(p)) && g("%s.state: must be set to an object or null", o), typeof i.getChildContext == "function" && typeof t.childContextTypes != "object" && g("%s.getChildContext(): childContextTypes must be defined in order to use getChildContext().", o);
      }
    }
    function dC(e, t) {
      t.updater = vS, e.stateNode = t, Do(t, e), t._reactInternalInstance = aS;
    }
    function pC(e, t, a) {
      var i = !1, o = Li, s = Li, f = t.contextType;
      if ("contextType" in t) {
        var p = (
          // Allow null for conditional declaration
          f === null || f !== void 0 && f.$$typeof === R && f._context === void 0
        );
        if (!p && !dS.has(t)) {
          dS.add(t);
          var v = "";
          f === void 0 ? v = " However, it is set to undefined. This can be caused by a typo or by mixing up named and default imports. This can also happen due to a circular dependency, so try moving the createContext() call to a separate file." : typeof f != "object" ? v = " However, it is set to a " + typeof f + "." : f.$$typeof === hr ? v = " Did you accidentally pass the Context.Provider instead?" : f._context !== void 0 ? v = " Did you accidentally pass the Context.Consumer instead?" : v = " However, it is set to an object with keys {" + Object.keys(f).join(", ") + "}.", g("%s defines an invalid contextType. contextType should point to the Context object returned by React.createContext().%s", zt(t) || "Component", v);
        }
      }
      if (typeof f == "object" && f !== null)
        s = Or(f);
      else {
        o = kf(e, t, !0);
        var y = t.contextTypes;
        i = y != null, s = i ? Df(e, o) : Li;
      }
      var x = new t(a, s);
      if (e.mode & bn) {
        Vn(!0);
        try {
          x = new t(a, s);
        } finally {
          Vn(!1);
        }
      }
      var O = e.memoizedState = x.state !== null && x.state !== void 0 ? x.state : null;
      dC(e, x);
      {
        if (typeof t.getDerivedStateFromProps == "function" && O === null) {
          var D = zt(t) || "Component";
          lS.has(D) || (lS.add(D), g("`%s` uses `getDerivedStateFromProps` but its initial state is %s. This is not recommended. Instead, define the initial state by assigning an object to `this.state` in the constructor of `%s`. This ensures that `getDerivedStateFromProps` arguments have a consistent shape.", D, x.state === null ? "null" : "undefined", D));
        }
        if (typeof t.getDerivedStateFromProps == "function" || typeof x.getSnapshotBeforeUpdate == "function") {
          var H = null, $ = null, Y = null;
          if (typeof x.componentWillMount == "function" && x.componentWillMount.__suppressDeprecationWarning !== !0 ? H = "componentWillMount" : typeof x.UNSAFE_componentWillMount == "function" && (H = "UNSAFE_componentWillMount"), typeof x.componentWillReceiveProps == "function" && x.componentWillReceiveProps.__suppressDeprecationWarning !== !0 ? $ = "componentWillReceiveProps" : typeof x.UNSAFE_componentWillReceiveProps == "function" && ($ = "UNSAFE_componentWillReceiveProps"), typeof x.componentWillUpdate == "function" && x.componentWillUpdate.__suppressDeprecationWarning !== !0 ? Y = "componentWillUpdate" : typeof x.UNSAFE_componentWillUpdate == "function" && (Y = "UNSAFE_componentWillUpdate"), H !== null || $ !== null || Y !== null) {
            var ye = zt(t) || "Component", Ie = typeof t.getDerivedStateFromProps == "function" ? "getDerivedStateFromProps()" : "getSnapshotBeforeUpdate()";
            uS.has(ye) || (uS.add(ye), g(`Unsafe legacy lifecycles will not be called for components using new component APIs.

%s uses %s but also contains the following legacy lifecycles:%s%s%s

The above lifecycles should be removed. Learn more about this warning here:
https://reactjs.org/link/unsafe-component-lifecycles`, ye, Ie, H !== null ? `
  ` + H : "", $ !== null ? `
  ` + $ : "", Y !== null ? `
  ` + Y : ""));
          }
        }
      }
      return i && n0(e, o, s), x;
    }
    function yT(e, t) {
      var a = t.state;
      typeof t.componentWillMount == "function" && t.componentWillMount(), typeof t.UNSAFE_componentWillMount == "function" && t.UNSAFE_componentWillMount(), a !== t.state && (g("%s.componentWillMount(): Assigning directly to this.state is deprecated (except inside a component's constructor). Use setState instead.", tt(e) || "Component"), vS.enqueueReplaceState(t, t.state, null));
    }
    function vC(e, t, a, i) {
      var o = t.state;
      if (typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(a, i), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(a, i), t.state !== o) {
        {
          var s = tt(e) || "Component";
          iS.has(s) || (iS.add(s), g("%s.componentWillReceiveProps(): Assigning directly to this.state is deprecated (except inside a component's constructor). Use setState instead.", s));
        }
        vS.enqueueReplaceState(t, t.state, null);
      }
    }
    function hS(e, t, a, i) {
      mT(e, t, a);
      var o = e.stateNode;
      o.props = a, o.state = e.memoizedState, o.refs = {}, _g(e);
      var s = t.contextType;
      if (typeof s == "object" && s !== null)
        o.context = Or(s);
      else {
        var f = kf(e, t, !0);
        o.context = Df(e, f);
      }
      {
        if (o.state === a) {
          var p = zt(t) || "Component";
          cS.has(p) || (cS.add(p), g("%s: It is not recommended to assign props directly to state because updates to props won't be reflected in state. In most cases, it is better to use props directly.", p));
        }
        e.mode & bn && kl.recordLegacyContextWarning(e, o), kl.recordUnsafeLifecycleWarnings(e, o);
      }
      o.state = e.memoizedState;
      var v = t.getDerivedStateFromProps;
      if (typeof v == "function" && (pS(e, t, v, a), o.state = e.memoizedState), typeof t.getDerivedStateFromProps != "function" && typeof o.getSnapshotBeforeUpdate != "function" && (typeof o.UNSAFE_componentWillMount == "function" || typeof o.componentWillMount == "function") && (yT(e, o), um(e, a, o, i), o.state = e.memoizedState), typeof o.componentDidMount == "function") {
        var y = Wt;
        y |= yl, (e.mode & en) !== Ve && (y |= Yl), e.flags |= y;
      }
    }
    function gT(e, t, a, i) {
      var o = e.stateNode, s = e.memoizedProps;
      o.props = s;
      var f = o.context, p = t.contextType, v = Li;
      if (typeof p == "object" && p !== null)
        v = Or(p);
      else {
        var y = kf(e, t, !0);
        v = Df(e, y);
      }
      var x = t.getDerivedStateFromProps, O = typeof x == "function" || typeof o.getSnapshotBeforeUpdate == "function";
      !O && (typeof o.UNSAFE_componentWillReceiveProps == "function" || typeof o.componentWillReceiveProps == "function") && (s !== a || f !== v) && vC(e, o, a, v), D0();
      var D = e.memoizedState, H = o.state = D;
      if (um(e, a, o, i), H = e.memoizedState, s === a && D === H && !Bh() && !sm()) {
        if (typeof o.componentDidMount == "function") {
          var $ = Wt;
          $ |= yl, (e.mode & en) !== Ve && ($ |= Yl), e.flags |= $;
        }
        return !1;
      }
      typeof x == "function" && (pS(e, t, x, a), H = e.memoizedState);
      var Y = sm() || fC(e, t, s, a, D, H, v);
      if (Y) {
        if (!O && (typeof o.UNSAFE_componentWillMount == "function" || typeof o.componentWillMount == "function") && (typeof o.componentWillMount == "function" && o.componentWillMount(), typeof o.UNSAFE_componentWillMount == "function" && o.UNSAFE_componentWillMount()), typeof o.componentDidMount == "function") {
          var ye = Wt;
          ye |= yl, (e.mode & en) !== Ve && (ye |= Yl), e.flags |= ye;
        }
      } else {
        if (typeof o.componentDidMount == "function") {
          var Ie = Wt;
          Ie |= yl, (e.mode & en) !== Ve && (Ie |= Yl), e.flags |= Ie;
        }
        e.memoizedProps = a, e.memoizedState = H;
      }
      return o.props = a, o.state = H, o.context = v, Y;
    }
    function ST(e, t, a, i, o) {
      var s = t.stateNode;
      k0(e, t);
      var f = t.memoizedProps, p = t.type === t.elementType ? f : Ol(t.type, f);
      s.props = p;
      var v = t.pendingProps, y = s.context, x = a.contextType, O = Li;
      if (typeof x == "object" && x !== null)
        O = Or(x);
      else {
        var D = kf(t, a, !0);
        O = Df(t, D);
      }
      var H = a.getDerivedStateFromProps, $ = typeof H == "function" || typeof s.getSnapshotBeforeUpdate == "function";
      !$ && (typeof s.UNSAFE_componentWillReceiveProps == "function" || typeof s.componentWillReceiveProps == "function") && (f !== v || y !== O) && vC(t, s, i, O), D0();
      var Y = t.memoizedState, ye = s.state = Y;
      if (um(t, i, s, o), ye = t.memoizedState, f === v && Y === ye && !Bh() && !sm() && !Oe)
        return typeof s.componentDidUpdate == "function" && (f !== e.memoizedProps || Y !== e.memoizedState) && (t.flags |= Wt), typeof s.getSnapshotBeforeUpdate == "function" && (f !== e.memoizedProps || Y !== e.memoizedState) && (t.flags |= Sr), !1;
      typeof H == "function" && (pS(t, a, H, i), ye = t.memoizedState);
      var Ie = sm() || fC(t, a, p, i, Y, ye, O) || // TODO: In some cases, we'll end up checking if context has changed twice,
      // both before and after `shouldComponentUpdate` has been called. Not ideal,
      // but I'm loath to refactor this function. This only happens for memoized
      // components so it's not that common.
      Oe;
      return Ie ? (!$ && (typeof s.UNSAFE_componentWillUpdate == "function" || typeof s.componentWillUpdate == "function") && (typeof s.componentWillUpdate == "function" && s.componentWillUpdate(i, ye, O), typeof s.UNSAFE_componentWillUpdate == "function" && s.UNSAFE_componentWillUpdate(i, ye, O)), typeof s.componentDidUpdate == "function" && (t.flags |= Wt), typeof s.getSnapshotBeforeUpdate == "function" && (t.flags |= Sr)) : (typeof s.componentDidUpdate == "function" && (f !== e.memoizedProps || Y !== e.memoizedState) && (t.flags |= Wt), typeof s.getSnapshotBeforeUpdate == "function" && (f !== e.memoizedProps || Y !== e.memoizedState) && (t.flags |= Sr), t.memoizedProps = i, t.memoizedState = ye), s.props = i, s.state = ye, s.context = O, Ie;
    }
    function oc(e, t) {
      return {
        value: e,
        source: t,
        stack: ga(t),
        digest: null
      };
    }
    function mS(e, t, a) {
      return {
        value: e,
        source: null,
        stack: a ?? null,
        digest: t ?? null
      };
    }
    function xT(e, t) {
      return !0;
    }
    function yS(e, t) {
      try {
        var a = xT(e, t);
        if (a === !1)
          return;
        var i = t.value, o = t.source, s = t.stack, f = s !== null ? s : "";
        if (i != null && i._suppressLogging) {
          if (e.tag === fe)
            return;
          console.error(i);
        }
        var p = o ? tt(o) : null, v = p ? "The above error occurred in the <" + p + "> component:" : "The above error occurred in one of your React components:", y;
        if (e.tag === ne)
          y = `Consider adding an error boundary to your tree to customize error handling behavior.
Visit https://reactjs.org/link/error-boundaries to learn more about error boundaries.`;
        else {
          var x = tt(e) || "Anonymous";
          y = "React will try to recreate this component tree from scratch " + ("using the error boundary you provided, " + x + ".");
        }
        var O = v + `
` + f + `

` + ("" + y);
        console.error(O);
      } catch (D) {
        setTimeout(function() {
          throw D;
        });
      }
    }
    var CT = typeof WeakMap == "function" ? WeakMap : Map;
    function hC(e, t, a) {
      var i = tu(Tn, a);
      i.tag = bg, i.payload = {
        element: null
      };
      var o = t.value;
      return i.callback = function() {
        pw(o), yS(e, t);
      }, i;
    }
    function gS(e, t, a) {
      var i = tu(Tn, a);
      i.tag = bg;
      var o = e.type.getDerivedStateFromError;
      if (typeof o == "function") {
        var s = t.value;
        i.payload = function() {
          return o(s);
        }, i.callback = function() {
          Rb(e), yS(e, t);
        };
      }
      var f = e.stateNode;
      return f !== null && typeof f.componentDidCatch == "function" && (i.callback = function() {
        Rb(e), yS(e, t), typeof o != "function" && fw(this);
        var v = t.value, y = t.stack;
        this.componentDidCatch(v, {
          componentStack: y !== null ? y : ""
        }), typeof o != "function" && (Ra(e.lanes, nt) || g("%s: Error boundaries should implement getDerivedStateFromError(). In that method, return a state update to display an error message or fallback UI.", tt(e) || "Unknown"));
      }), i;
    }
    function mC(e, t, a) {
      var i = e.pingCache, o;
      if (i === null ? (i = e.pingCache = new CT(), o = /* @__PURE__ */ new Set(), i.set(t, o)) : (o = i.get(t), o === void 0 && (o = /* @__PURE__ */ new Set(), i.set(t, o))), !o.has(a)) {
        o.add(a);
        var s = vw.bind(null, e, t, a);
        _a && Zp(e, a), t.then(s, s);
      }
    }
    function bT(e, t, a, i) {
      var o = e.updateQueue;
      if (o === null) {
        var s = /* @__PURE__ */ new Set();
        s.add(a), e.updateQueue = s;
      } else
        o.add(a);
    }
    function ET(e, t) {
      var a = e.tag;
      if ((e.mode & Nt) === Ve && (a === ie || a === et || a === $e)) {
        var i = e.alternate;
        i ? (e.updateQueue = i.updateQueue, e.memoizedState = i.memoizedState, e.lanes = i.lanes) : (e.updateQueue = null, e.memoizedState = null);
      }
    }
    function yC(e) {
      var t = e;
      do {
        if (t.tag === ze && rT(t))
          return t;
        t = t.return;
      } while (t !== null);
      return null;
    }
    function gC(e, t, a, i, o) {
      if ((e.mode & Nt) === Ve) {
        if (e === t)
          e.flags |= wr;
        else {
          if (e.flags |= Fe, a.flags |= Nc, a.flags &= -52805, a.tag === fe) {
            var s = a.alternate;
            if (s === null)
              a.tag = Xt;
            else {
              var f = tu(Tn, nt);
              f.tag = am, $u(a, f, nt);
            }
          }
          a.lanes = bt(a.lanes, nt);
        }
        return e;
      }
      return e.flags |= wr, e.lanes = o, e;
    }
    function _T(e, t, a, i, o) {
      if (a.flags |= ms, _a && Zp(e, o), i !== null && typeof i == "object" && typeof i.then == "function") {
        var s = i;
        ET(a), oa() && a.mode & Nt && s0();
        var f = yC(t);
        if (f !== null) {
          f.flags &= ~qr, gC(f, t, a, e, o), f.mode & Nt && mC(e, s, o), bT(f, e, s);
          return;
        } else {
          if (!Qv(o)) {
            mC(e, s, o), XS();
            return;
          }
          var p = new Error("A component suspended while responding to synchronous input. This will cause the UI to be replaced with a loading indicator. To fix, updates that suspend should be wrapped with startTransition.");
          i = p;
        }
      } else if (oa() && a.mode & Nt) {
        s0();
        var v = yC(t);
        if (v !== null) {
          (v.flags & wr) === Pe && (v.flags |= qr), gC(v, t, a, e, o), cg(oc(i, a));
          return;
        }
      }
      i = oc(i, a), rw(i);
      var y = t;
      do {
        switch (y.tag) {
          case ne: {
            var x = i;
            y.flags |= wr;
            var O = Os(o);
            y.lanes = bt(y.lanes, O);
            var D = hC(y, x, O);
            Tg(y, D);
            return;
          }
          case fe:
            var H = i, $ = y.type, Y = y.stateNode;
            if ((y.flags & Fe) === Pe && (typeof $.getDerivedStateFromError == "function" || Y !== null && typeof Y.componentDidCatch == "function" && !yb(Y))) {
              y.flags |= wr;
              var ye = Os(o);
              y.lanes = bt(y.lanes, ye);
              var Ie = gS(y, H, ye);
              Tg(y, Ie);
              return;
            }
            break;
        }
        y = y.return;
      } while (y !== null);
    }
    function TT() {
      return null;
    }
    var Up = E.ReactCurrentOwner, jl = !1, SS, Fp, xS, CS, bS, uc, ES, Lm, Hp;
    SS = {}, Fp = {}, xS = {}, CS = {}, bS = {}, uc = !1, ES = {}, Lm = {}, Hp = {};
    function Qa(e, t, a, i) {
      e === null ? t.child = C0(t, null, a, i) : t.child = Lf(t, e.child, a, i);
    }
    function RT(e, t, a, i) {
      t.child = Lf(t, e.child, null, i), t.child = Lf(t, null, a, i);
    }
    function SC(e, t, a, i, o) {
      if (t.type !== t.elementType) {
        var s = a.propTypes;
        s && Rl(
          s,
          i,
          // Resolved props
          "prop",
          zt(a)
        );
      }
      var f = a.render, p = t.ref, v, y;
      zf(t, o), Ba(t);
      {
        if (Up.current = t, gr(!0), v = Vf(e, t, f, i, p, o), y = $f(), t.mode & bn) {
          Vn(!0);
          try {
            v = Vf(e, t, f, i, p, o), y = $f();
          } finally {
            Vn(!1);
          }
        }
        gr(!1);
      }
      return Ia(), e !== null && !jl ? (z0(e, t, o), nu(e, t, o)) : (oa() && y && ag(t), t.flags |= ki, Qa(e, t, v, o), t.child);
    }
    function xC(e, t, a, i, o) {
      if (e === null) {
        var s = a.type;
        if (Ow(s) && a.compare === null && // SimpleMemoComponent codepath doesn't resolve outer props either.
        a.defaultProps === void 0) {
          var f = s;
          return f = Kf(s), t.tag = $e, t.type = f, RS(t, s), CC(e, t, f, i, o);
        }
        {
          var p = s.propTypes;
          if (p && Rl(
            p,
            i,
            // Resolved props
            "prop",
            zt(s)
          ), a.defaultProps !== void 0) {
            var v = zt(s) || "Unknown";
            Hp[v] || (g("%s: Support for defaultProps will be removed from memo components in a future major release. Use JavaScript default parameters instead.", v), Hp[v] = !0);
          }
        }
        var y = ux(a.type, null, i, t, t.mode, o);
        return y.ref = t.ref, y.return = t, t.child = y, y;
      }
      {
        var x = a.type, O = x.propTypes;
        O && Rl(
          O,
          i,
          // Resolved props
          "prop",
          zt(x)
        );
      }
      var D = e.child, H = jS(e, o);
      if (!H) {
        var $ = D.memoizedProps, Y = a.compare;
        if (Y = Y !== null ? Y : De, Y($, i) && e.ref === t.ref)
          return nu(e, t, o);
      }
      t.flags |= ki;
      var ye = pc(D, i);
      return ye.ref = t.ref, ye.return = t, t.child = ye, ye;
    }
    function CC(e, t, a, i, o) {
      if (t.type !== t.elementType) {
        var s = t.elementType;
        if (s.$$typeof === ot) {
          var f = s, p = f._payload, v = f._init;
          try {
            s = v(p);
          } catch {
            s = null;
          }
          var y = s && s.propTypes;
          y && Rl(
            y,
            i,
            // Resolved (SimpleMemoComponent has no defaultProps)
            "prop",
            zt(s)
          );
        }
      }
      if (e !== null) {
        var x = e.memoizedProps;
        if (De(x, i) && e.ref === t.ref && // Prevent bailout if the implementation changed due to hot reload.
        t.type === e.type)
          if (jl = !1, t.pendingProps = i = x, jS(e, o))
            (e.flags & Nc) !== Pe && (jl = !0);
          else return t.lanes = e.lanes, nu(e, t, o);
      }
      return _S(e, t, a, i, o);
    }
    function bC(e, t, a) {
      var i = t.pendingProps, o = i.children, s = e !== null ? e.memoizedState : null;
      if (i.mode === "hidden" || pe)
        if ((t.mode & Nt) === Ve) {
          var f = {
            baseLanes: J,
            cachePool: null,
            transitions: null
          };
          t.memoizedState = f, Wm(t, a);
        } else if (Ra(a, Ta)) {
          var O = {
            baseLanes: J,
            cachePool: null,
            transitions: null
          };
          t.memoizedState = O;
          var D = s !== null ? s.baseLanes : a;
          Wm(t, D);
        } else {
          var p = null, v;
          if (s !== null) {
            var y = s.baseLanes;
            v = bt(y, a);
          } else
            v = a;
          t.lanes = t.childLanes = Ta;
          var x = {
            baseLanes: v,
            cachePool: p,
            transitions: null
          };
          return t.memoizedState = x, t.updateQueue = null, Wm(t, v), null;
        }
      else {
        var H;
        s !== null ? (H = bt(s.baseLanes, a), t.memoizedState = null) : H = a, Wm(t, H);
      }
      return Qa(e, t, o, a), t.child;
    }
    function wT(e, t, a) {
      var i = t.pendingProps;
      return Qa(e, t, i, a), t.child;
    }
    function kT(e, t, a) {
      var i = t.pendingProps.children;
      return Qa(e, t, i, a), t.child;
    }
    function DT(e, t, a) {
      {
        t.flags |= Wt;
        {
          var i = t.stateNode;
          i.effectDuration = 0, i.passiveEffectDuration = 0;
        }
      }
      var o = t.pendingProps, s = o.children;
      return Qa(e, t, s, a), t.child;
    }
    function EC(e, t) {
      var a = t.ref;
      (e === null && a !== null || e !== null && e.ref !== a) && (t.flags |= Wn, t.flags |= Eu);
    }
    function _S(e, t, a, i, o) {
      if (t.type !== t.elementType) {
        var s = a.propTypes;
        s && Rl(
          s,
          i,
          // Resolved props
          "prop",
          zt(a)
        );
      }
      var f;
      {
        var p = kf(t, a, !0);
        f = Df(t, p);
      }
      var v, y;
      zf(t, o), Ba(t);
      {
        if (Up.current = t, gr(!0), v = Vf(e, t, a, i, f, o), y = $f(), t.mode & bn) {
          Vn(!0);
          try {
            v = Vf(e, t, a, i, f, o), y = $f();
          } finally {
            Vn(!1);
          }
        }
        gr(!1);
      }
      return Ia(), e !== null && !jl ? (z0(e, t, o), nu(e, t, o)) : (oa() && y && ag(t), t.flags |= ki, Qa(e, t, v, o), t.child);
    }
    function _C(e, t, a, i, o) {
      {
        switch (Ww(t)) {
          case !1: {
            var s = t.stateNode, f = t.type, p = new f(t.memoizedProps, s.context), v = p.state;
            s.updater.enqueueSetState(s, v, null);
            break;
          }
          case !0: {
            t.flags |= Fe, t.flags |= wr;
            var y = new Error("Simulated error coming from DevTools"), x = Os(o);
            t.lanes = bt(t.lanes, x);
            var O = gS(t, oc(y, t), x);
            Tg(t, O);
            break;
          }
        }
        if (t.type !== t.elementType) {
          var D = a.propTypes;
          D && Rl(
            D,
            i,
            // Resolved props
            "prop",
            zt(a)
          );
        }
      }
      var H;
      uo(a) ? (H = !0, Yh(t)) : H = !1, zf(t, o);
      var $ = t.stateNode, Y;
      $ === null ? (zm(e, t), pC(t, a, i), hS(t, a, i, o), Y = !0) : e === null ? Y = gT(t, a, i, o) : Y = ST(e, t, a, i, o);
      var ye = TS(e, t, a, Y, H, o);
      {
        var Ie = t.stateNode;
        Y && Ie.props !== i && (uc || g("It looks like %s is reassigning its own `this.props` while rendering. This is not supported and can lead to confusing bugs.", tt(t) || "a component"), uc = !0);
      }
      return ye;
    }
    function TS(e, t, a, i, o, s) {
      EC(e, t);
      var f = (t.flags & Fe) !== Pe;
      if (!i && !f)
        return o && i0(t, a, !1), nu(e, t, s);
      var p = t.stateNode;
      Up.current = t;
      var v;
      if (f && typeof a.getDerivedStateFromError != "function")
        v = null, uC();
      else {
        Ba(t);
        {
          if (gr(!0), v = p.render(), t.mode & bn) {
            Vn(!0);
            try {
              p.render();
            } finally {
              Vn(!1);
            }
          }
          gr(!1);
        }
        Ia();
      }
      return t.flags |= ki, e !== null && f ? RT(e, t, v, s) : Qa(e, t, v, s), t.memoizedState = p.state, o && i0(t, a, !0), t.child;
    }
    function TC(e) {
      var t = e.stateNode;
      t.pendingContext ? r0(e, t.pendingContext, t.pendingContext !== t.context) : t.context && r0(e, t.context, !1), Rg(e, t.containerInfo);
    }
    function NT(e, t, a) {
      if (TC(t), e === null)
        throw new Error("Should have a current fiber. This is a bug in React.");
      var i = t.pendingProps, o = t.memoizedState, s = o.element;
      k0(e, t), um(t, i, null, a);
      var f = t.memoizedState;
      t.stateNode;
      var p = f.element;
      if (o.isDehydrated) {
        var v = {
          element: p,
          isDehydrated: !1,
          cache: f.cache,
          pendingSuspenseBoundaries: f.pendingSuspenseBoundaries,
          transitions: f.transitions
        }, y = t.updateQueue;
        if (y.baseState = v, t.memoizedState = v, t.flags & qr) {
          var x = oc(new Error("There was an error while hydrating. Because the error happened outside of a Suspense boundary, the entire root will switch to client rendering."), t);
          return RC(e, t, p, a, x);
        } else if (p !== s) {
          var O = oc(new Error("This root received an early update, before anything was able hydrate. Switched the entire root to client rendering."), t);
          return RC(e, t, p, a, O);
        } else {
          L_(t);
          var D = C0(t, null, p, a);
          t.child = D;
          for (var H = D; H; )
            H.flags = H.flags & ~Pn | Ca, H = H.sibling;
        }
      } else {
        if (jf(), p === s)
          return nu(e, t, a);
        Qa(e, t, p, a);
      }
      return t.child;
    }
    function RC(e, t, a, i, o) {
      return jf(), cg(o), t.flags |= qr, Qa(e, t, a, i), t.child;
    }
    function OT(e, t, a) {
      j0(t), e === null && sg(t);
      var i = t.type, o = t.pendingProps, s = e !== null ? e.memoizedProps : null, f = o.children, p = Iy(i, o);
      return p ? f = null : s !== null && Iy(i, s) && (t.flags |= li), EC(e, t), Qa(e, t, f, a), t.child;
    }
    function jT(e, t) {
      return e === null && sg(t), null;
    }
    function LT(e, t, a, i) {
      zm(e, t);
      var o = t.pendingProps, s = a, f = s._payload, p = s._init, v = p(f);
      t.type = v;
      var y = t.tag = jw(v), x = Ol(v, o), O;
      switch (y) {
        case ie:
          return RS(t, v), t.type = v = Kf(v), O = _S(null, t, v, x, i), O;
        case fe:
          return t.type = v = nx(v), O = _C(null, t, v, x, i), O;
        case et:
          return t.type = v = rx(v), O = SC(null, t, v, x, i), O;
        case st: {
          if (t.type !== t.elementType) {
            var D = v.propTypes;
            D && Rl(
              D,
              x,
              // Resolved for outer only
              "prop",
              zt(v)
            );
          }
          return O = xC(
            null,
            t,
            v,
            Ol(v.type, x),
            // The inner type can have defaults too
            i
          ), O;
        }
      }
      var H = "";
      throw v !== null && typeof v == "object" && v.$$typeof === ot && (H = " Did you wrap a component in React.lazy() more than once?"), new Error("Element type is invalid. Received a promise that resolves to: " + v + ". " + ("Lazy element type must resolve to a class or function." + H));
    }
    function MT(e, t, a, i, o) {
      zm(e, t), t.tag = fe;
      var s;
      return uo(a) ? (s = !0, Yh(t)) : s = !1, zf(t, o), pC(t, a, i), hS(t, a, i, o), TS(null, t, a, !0, s, o);
    }
    function zT(e, t, a, i) {
      zm(e, t);
      var o = t.pendingProps, s;
      {
        var f = kf(t, a, !1);
        s = Df(t, f);
      }
      zf(t, i);
      var p, v;
      Ba(t);
      {
        if (a.prototype && typeof a.prototype.render == "function") {
          var y = zt(a) || "Unknown";
          SS[y] || (g("The <%s /> component appears to have a render method, but doesn't extend React.Component. This is likely to cause errors. Change %s to extend React.Component instead.", y, y), SS[y] = !0);
        }
        t.mode & bn && kl.recordLegacyContextWarning(t, null), gr(!0), Up.current = t, p = Vf(null, t, a, o, s, i), v = $f(), gr(!1);
      }
      if (Ia(), t.flags |= ki, typeof p == "object" && p !== null && typeof p.render == "function" && p.$$typeof === void 0) {
        var x = zt(a) || "Unknown";
        Fp[x] || (g("The <%s /> component appears to be a function component that returns a class instance. Change %s to a class that extends React.Component instead. If you can't use a class try assigning the prototype on the function as a workaround. `%s.prototype = React.Component.prototype`. Don't use an arrow function since it cannot be called with `new` by React.", x, x, x), Fp[x] = !0);
      }
      if (
        // Run these checks in production only if the flag is off.
        // Eventually we'll delete this branch altogether.
        typeof p == "object" && p !== null && typeof p.render == "function" && p.$$typeof === void 0
      ) {
        {
          var O = zt(a) || "Unknown";
          Fp[O] || (g("The <%s /> component appears to be a function component that returns a class instance. Change %s to a class that extends React.Component instead. If you can't use a class try assigning the prototype on the function as a workaround. `%s.prototype = React.Component.prototype`. Don't use an arrow function since it cannot be called with `new` by React.", O, O, O), Fp[O] = !0);
        }
        t.tag = fe, t.memoizedState = null, t.updateQueue = null;
        var D = !1;
        return uo(a) ? (D = !0, Yh(t)) : D = !1, t.memoizedState = p.state !== null && p.state !== void 0 ? p.state : null, _g(t), dC(t, p), hS(t, a, o, i), TS(null, t, a, !0, D, i);
      } else {
        if (t.tag = ie, t.mode & bn) {
          Vn(!0);
          try {
            p = Vf(null, t, a, o, s, i), v = $f();
          } finally {
            Vn(!1);
          }
        }
        return oa() && v && ag(t), Qa(null, t, p, i), RS(t, a), t.child;
      }
    }
    function RS(e, t) {
      {
        if (t && t.childContextTypes && g("%s(...): childContextTypes cannot be defined on a function component.", t.displayName || t.name || "Component"), e.ref !== null) {
          var a = "", i = ea();
          i && (a += `

Check the render method of \`` + i + "`.");
          var o = i || "", s = e._debugSource;
          s && (o = s.fileName + ":" + s.lineNumber), bS[o] || (bS[o] = !0, g("Function components cannot be given refs. Attempts to access this ref will fail. Did you mean to use React.forwardRef()?%s", a));
        }
        if (t.defaultProps !== void 0) {
          var f = zt(t) || "Unknown";
          Hp[f] || (g("%s: Support for defaultProps will be removed from function components in a future major release. Use JavaScript default parameters instead.", f), Hp[f] = !0);
        }
        if (typeof t.getDerivedStateFromProps == "function") {
          var p = zt(t) || "Unknown";
          CS[p] || (g("%s: Function components do not support getDerivedStateFromProps.", p), CS[p] = !0);
        }
        if (typeof t.contextType == "object" && t.contextType !== null) {
          var v = zt(t) || "Unknown";
          xS[v] || (g("%s: Function components do not support contextType.", v), xS[v] = !0);
        }
      }
    }
    var wS = {
      dehydrated: null,
      treeContext: null,
      retryLane: Jt
    };
    function kS(e) {
      return {
        baseLanes: e,
        cachePool: TT(),
        transitions: null
      };
    }
    function AT(e, t) {
      var a = null;
      return {
        baseLanes: bt(e.baseLanes, t),
        cachePool: a,
        transitions: e.transitions
      };
    }
    function UT(e, t, a, i) {
      if (t !== null) {
        var o = t.memoizedState;
        if (o === null)
          return !1;
      }
      return Dg(e, kp);
    }
    function FT(e, t) {
      return js(e.childLanes, t);
    }
    function wC(e, t, a) {
      var i = t.pendingProps;
      Qw(t) && (t.flags |= Fe);
      var o = Dl.current, s = !1, f = (t.flags & Fe) !== Pe;
      if (f || UT(o, e) ? (s = !0, t.flags &= ~Fe) : (e === null || e.memoizedState !== null) && (o = nT(o, M0)), o = Uf(o), Iu(t, o), e === null) {
        sg(t);
        var p = t.memoizedState;
        if (p !== null) {
          var v = p.dehydrated;
          if (v !== null)
            return BT(t, v);
        }
        var y = i.children, x = i.fallback;
        if (s) {
          var O = HT(t, y, x, a), D = t.child;
          return D.memoizedState = kS(a), t.memoizedState = wS, O;
        } else
          return DS(t, y);
      } else {
        var H = e.memoizedState;
        if (H !== null) {
          var $ = H.dehydrated;
          if ($ !== null)
            return IT(e, t, f, i, $, H, a);
        }
        if (s) {
          var Y = i.fallback, ye = i.children, Ie = VT(e, t, ye, Y, a), Ae = t.child, qt = e.child.memoizedState;
          return Ae.memoizedState = qt === null ? kS(a) : AT(qt, a), Ae.childLanes = FT(e, a), t.memoizedState = wS, Ie;
        } else {
          var Ut = i.children, z = PT(e, t, Ut, a);
          return t.memoizedState = null, z;
        }
      }
    }
    function DS(e, t, a) {
      var i = e.mode, o = {
        mode: "visible",
        children: t
      }, s = NS(o, i);
      return s.return = e, e.child = s, s;
    }
    function HT(e, t, a, i) {
      var o = e.mode, s = e.child, f = {
        mode: "hidden",
        children: t
      }, p, v;
      return (o & Nt) === Ve && s !== null ? (p = s, p.childLanes = J, p.pendingProps = f, e.mode & Zt && (p.actualDuration = 0, p.actualStartTime = -1, p.selfBaseDuration = 0, p.treeBaseDuration = 0), v = Ju(a, o, i, null)) : (p = NS(f, o), v = Ju(a, o, i, null)), p.return = e, v.return = e, p.sibling = v, e.child = p, v;
    }
    function NS(e, t, a) {
      return kb(e, t, J, null);
    }
    function kC(e, t) {
      return pc(e, t);
    }
    function PT(e, t, a, i) {
      var o = e.child, s = o.sibling, f = kC(o, {
        mode: "visible",
        children: a
      });
      if ((t.mode & Nt) === Ve && (f.lanes = i), f.return = t, f.sibling = null, s !== null) {
        var p = t.deletions;
        p === null ? (t.deletions = [s], t.flags |= ii) : p.push(s);
      }
      return t.child = f, f;
    }
    function VT(e, t, a, i, o) {
      var s = t.mode, f = e.child, p = f.sibling, v = {
        mode: "hidden",
        children: a
      }, y;
      if (
        // In legacy mode, we commit the primary tree as if it successfully
        // completed, even though it's in an inconsistent state.
        (s & Nt) === Ve && // Make sure we're on the second pass, i.e. the primary child fragment was
        // already cloned. In legacy mode, the only case where this isn't true is
        // when DevTools forces us to display a fallback; we skip the first render
        // pass entirely and go straight to rendering the fallback. (In Concurrent
        // Mode, SuspenseList can also trigger this scenario, but this is a legacy-
        // only codepath.)
        t.child !== f
      ) {
        var x = t.child;
        y = x, y.childLanes = J, y.pendingProps = v, t.mode & Zt && (y.actualDuration = 0, y.actualStartTime = -1, y.selfBaseDuration = f.selfBaseDuration, y.treeBaseDuration = f.treeBaseDuration), t.deletions = null;
      } else
        y = kC(f, v), y.subtreeFlags = f.subtreeFlags & ur;
      var O;
      return p !== null ? O = pc(p, i) : (O = Ju(i, s, o, null), O.flags |= Pn), O.return = t, y.return = t, y.sibling = O, t.child = y, O;
    }
    function Mm(e, t, a, i) {
      i !== null && cg(i), Lf(t, e.child, null, a);
      var o = t.pendingProps, s = o.children, f = DS(t, s);
      return f.flags |= Pn, t.memoizedState = null, f;
    }
    function $T(e, t, a, i, o) {
      var s = t.mode, f = {
        mode: "visible",
        children: a
      }, p = NS(f, s), v = Ju(i, s, o, null);
      return v.flags |= Pn, p.return = t, v.return = t, p.sibling = v, t.child = p, (t.mode & Nt) !== Ve && Lf(t, e.child, null, o), v;
    }
    function BT(e, t, a) {
      return (e.mode & Nt) === Ve ? (g("Cannot hydrate Suspense in legacy mode. Switch from ReactDOM.hydrate(element, container) to ReactDOMClient.hydrateRoot(container, <App />).render(element) or remove the Suspense components from the server rendered components."), e.lanes = nt) : Gy(t) ? e.lanes = Kr : e.lanes = Ta, null;
    }
    function IT(e, t, a, i, o, s, f) {
      if (a)
        if (t.flags & qr) {
          t.flags &= ~qr;
          var z = mS(new Error("There was an error while hydrating this Suspense boundary. Switched to client rendering."));
          return Mm(e, t, f, z);
        } else {
          if (t.memoizedState !== null)
            return t.child = e.child, t.flags |= Fe, null;
          var W = i.children, A = i.fallback, ae = $T(e, t, W, A, f), _e = t.child;
          return _e.memoizedState = kS(f), t.memoizedState = wS, ae;
        }
      else {
        if (O_(), (t.mode & Nt) === Ve)
          return Mm(
            e,
            t,
            f,
            // TODO: When we delete legacy mode, we should make this error argument
            // required — every concurrent mode path that causes hydration to
            // de-opt to client rendering should have an error message.
            null
          );
        if (Gy(o)) {
          var p, v, y;
          {
            var x = G1(o);
            p = x.digest, v = x.message, y = x.stack;
          }
          var O;
          v ? O = new Error(v) : O = new Error("The server could not finish this Suspense boundary, likely due to an error during server rendering. Switched to client rendering.");
          var D = mS(O, p, y);
          return Mm(e, t, f, D);
        }
        var H = Ra(f, e.childLanes);
        if (jl || H) {
          var $ = Ym();
          if ($ !== null) {
            var Y = $d($, f);
            if (Y !== Jt && Y !== s.retryLane) {
              s.retryLane = Y;
              var ye = Tn;
              hi(e, Y), Qr($, e, Y, ye);
            }
          }
          XS();
          var Ie = mS(new Error("This Suspense boundary received an update before it finished hydrating. This caused the boundary to switch to client rendering. The usual way to fix this is to wrap the original update in startTransition."));
          return Mm(e, t, f, Ie);
        } else if (Xx(o)) {
          t.flags |= Fe, t.child = e.child;
          var Ae = hw.bind(null, e);
          return q1(o, Ae), null;
        } else {
          M_(t, o, s.treeContext);
          var qt = i.children, Ut = DS(t, qt);
          return Ut.flags |= Ca, Ut;
        }
      }
    }
    function DC(e, t, a) {
      e.lanes = bt(e.lanes, t);
      var i = e.alternate;
      i !== null && (i.lanes = bt(i.lanes, t)), xg(e.return, t, a);
    }
    function YT(e, t, a) {
      for (var i = t; i !== null; ) {
        if (i.tag === ze) {
          var o = i.memoizedState;
          o !== null && DC(i, a, e);
        } else if (i.tag === on)
          DC(i, a, e);
        else if (i.child !== null) {
          i.child.return = i, i = i.child;
          continue;
        }
        if (i === e)
          return;
        for (; i.sibling === null; ) {
          if (i.return === null || i.return === e)
            return;
          i = i.return;
        }
        i.sibling.return = i.return, i = i.sibling;
      }
    }
    function WT(e) {
      for (var t = e, a = null; t !== null; ) {
        var i = t.alternate;
        i !== null && dm(i) === null && (a = t), t = t.sibling;
      }
      return a;
    }
    function QT(e) {
      if (e !== void 0 && e !== "forwards" && e !== "backwards" && e !== "together" && !ES[e])
        if (ES[e] = !0, typeof e == "string")
          switch (e.toLowerCase()) {
            case "together":
            case "forwards":
            case "backwards": {
              g('"%s" is not a valid value for revealOrder on <SuspenseList />. Use lowercase "%s" instead.', e, e.toLowerCase());
              break;
            }
            case "forward":
            case "backward": {
              g('"%s" is not a valid value for revealOrder on <SuspenseList />. React uses the -s suffix in the spelling. Use "%ss" instead.', e, e.toLowerCase());
              break;
            }
            default:
              g('"%s" is not a supported revealOrder on <SuspenseList />. Did you mean "together", "forwards" or "backwards"?', e);
              break;
          }
        else
          g('%s is not a supported value for revealOrder on <SuspenseList />. Did you mean "together", "forwards" or "backwards"?', e);
    }
    function GT(e, t) {
      e !== void 0 && !Lm[e] && (e !== "collapsed" && e !== "hidden" ? (Lm[e] = !0, g('"%s" is not a supported value for tail on <SuspenseList />. Did you mean "collapsed" or "hidden"?', e)) : t !== "forwards" && t !== "backwards" && (Lm[e] = !0, g('<SuspenseList tail="%s" /> is only valid if revealOrder is "forwards" or "backwards". Did you mean to specify revealOrder="forwards"?', e)));
    }
    function NC(e, t) {
      {
        var a = Dt(e), i = !a && typeof ft(e) == "function";
        if (a || i) {
          var o = a ? "array" : "iterable";
          return g("A nested %s was passed to row #%s in <SuspenseList />. Wrap it in an additional SuspenseList to configure its revealOrder: <SuspenseList revealOrder=...> ... <SuspenseList revealOrder=...>{%s}</SuspenseList> ... </SuspenseList>", o, t, o), !1;
        }
      }
      return !0;
    }
    function qT(e, t) {
      if ((t === "forwards" || t === "backwards") && e !== void 0 && e !== null && e !== !1)
        if (Dt(e)) {
          for (var a = 0; a < e.length; a++)
            if (!NC(e[a], a))
              return;
        } else {
          var i = ft(e);
          if (typeof i == "function") {
            var o = i.call(e);
            if (o)
              for (var s = o.next(), f = 0; !s.done; s = o.next()) {
                if (!NC(s.value, f))
                  return;
                f++;
              }
          } else
            g('A single row was passed to a <SuspenseList revealOrder="%s" />. This is not useful since it needs multiple rows. Did you mean to pass multiple children or an array?', t);
        }
    }
    function OS(e, t, a, i, o) {
      var s = e.memoizedState;
      s === null ? e.memoizedState = {
        isBackwards: t,
        rendering: null,
        renderingStartTime: 0,
        last: i,
        tail: a,
        tailMode: o
      } : (s.isBackwards = t, s.rendering = null, s.renderingStartTime = 0, s.last = i, s.tail = a, s.tailMode = o);
    }
    function OC(e, t, a) {
      var i = t.pendingProps, o = i.revealOrder, s = i.tail, f = i.children;
      QT(o), GT(s, o), qT(f, o), Qa(e, t, f, a);
      var p = Dl.current, v = Dg(p, kp);
      if (v)
        p = Ng(p, kp), t.flags |= Fe;
      else {
        var y = e !== null && (e.flags & Fe) !== Pe;
        y && YT(t, t.child, a), p = Uf(p);
      }
      if (Iu(t, p), (t.mode & Nt) === Ve)
        t.memoizedState = null;
      else
        switch (o) {
          case "forwards": {
            var x = WT(t.child), O;
            x === null ? (O = t.child, t.child = null) : (O = x.sibling, x.sibling = null), OS(
              t,
              !1,
              // isBackwards
              O,
              x,
              s
            );
            break;
          }
          case "backwards": {
            var D = null, H = t.child;
            for (t.child = null; H !== null; ) {
              var $ = H.alternate;
              if ($ !== null && dm($) === null) {
                t.child = H;
                break;
              }
              var Y = H.sibling;
              H.sibling = D, D = H, H = Y;
            }
            OS(
              t,
              !0,
              // isBackwards
              D,
              null,
              // last
              s
            );
            break;
          }
          case "together": {
            OS(
              t,
              !1,
              // isBackwards
              null,
              // tail
              null,
              // last
              void 0
            );
            break;
          }
          default:
            t.memoizedState = null;
        }
      return t.child;
    }
    function KT(e, t, a) {
      Rg(t, t.stateNode.containerInfo);
      var i = t.pendingProps;
      return e === null ? t.child = Lf(t, null, i, a) : Qa(e, t, i, a), t.child;
    }
    var jC = !1;
    function XT(e, t, a) {
      var i = t.type, o = i._context, s = t.pendingProps, f = t.memoizedProps, p = s.value;
      {
        "value" in s || jC || (jC = !0, g("The `value` prop is required for the `<Context.Provider>`. Did you misspell it or forget to pass it?"));
        var v = t.type.propTypes;
        v && Rl(v, s, "prop", "Context.Provider");
      }
      if (_0(t, o, p), f !== null) {
        var y = f.value;
        if (te(y, p)) {
          if (f.children === s.children && !Bh())
            return nu(e, t, a);
        } else
          Q_(t, o, a);
      }
      var x = s.children;
      return Qa(e, t, x, a), t.child;
    }
    var LC = !1;
    function JT(e, t, a) {
      var i = t.type;
      i._context === void 0 ? i !== i.Consumer && (LC || (LC = !0, g("Rendering <Context> directly is not supported and will be removed in a future major release. Did you mean to render <Context.Consumer> instead?"))) : i = i._context;
      var o = t.pendingProps, s = o.children;
      typeof s != "function" && g("A context consumer was rendered with multiple children, or a child that isn't a function. A context consumer expects a single child that is a function. If you did pass a function, make sure there is no trailing or leading whitespace around it."), zf(t, a);
      var f = Or(i);
      Ba(t);
      var p;
      return Up.current = t, gr(!0), p = s(f), gr(!1), Ia(), t.flags |= ki, Qa(e, t, p, a), t.child;
    }
    function Pp() {
      jl = !0;
    }
    function zm(e, t) {
      (t.mode & Nt) === Ve && e !== null && (e.alternate = null, t.alternate = null, t.flags |= Pn);
    }
    function nu(e, t, a) {
      return e !== null && (t.dependencies = e.dependencies), uC(), Jp(t.lanes), Ra(a, t.childLanes) ? (Y_(e, t), t.child) : null;
    }
    function ZT(e, t, a) {
      {
        var i = t.return;
        if (i === null)
          throw new Error("Cannot swap the root fiber.");
        if (e.alternate = null, t.alternate = null, a.index = t.index, a.sibling = t.sibling, a.return = t.return, a.ref = t.ref, t === i.child)
          i.child = a;
        else {
          var o = i.child;
          if (o === null)
            throw new Error("Expected parent to have a child.");
          for (; o.sibling !== t; )
            if (o = o.sibling, o === null)
              throw new Error("Expected to find the previous sibling.");
          o.sibling = a;
        }
        var s = i.deletions;
        return s === null ? (i.deletions = [e], i.flags |= ii) : s.push(e), a.flags |= Pn, a;
      }
    }
    function jS(e, t) {
      var a = e.lanes;
      return !!Ra(a, t);
    }
    function eR(e, t, a) {
      switch (t.tag) {
        case ne:
          TC(t), t.stateNode, jf();
          break;
        case se:
          j0(t);
          break;
        case fe: {
          var i = t.type;
          uo(i) && Yh(t);
          break;
        }
        case Te:
          Rg(t, t.stateNode.containerInfo);
          break;
        case gt: {
          var o = t.memoizedProps.value, s = t.type._context;
          _0(t, s, o);
          break;
        }
        case Et:
          {
            var f = Ra(a, t.childLanes);
            f && (t.flags |= Wt);
            {
              var p = t.stateNode;
              p.effectDuration = 0, p.passiveEffectDuration = 0;
            }
          }
          break;
        case ze: {
          var v = t.memoizedState;
          if (v !== null) {
            if (v.dehydrated !== null)
              return Iu(t, Uf(Dl.current)), t.flags |= Fe, null;
            var y = t.child, x = y.childLanes;
            if (Ra(a, x))
              return wC(e, t, a);
            Iu(t, Uf(Dl.current));
            var O = nu(e, t, a);
            return O !== null ? O.sibling : null;
          } else
            Iu(t, Uf(Dl.current));
          break;
        }
        case on: {
          var D = (e.flags & Fe) !== Pe, H = Ra(a, t.childLanes);
          if (D) {
            if (H)
              return OC(e, t, a);
            t.flags |= Fe;
          }
          var $ = t.memoizedState;
          if ($ !== null && ($.rendering = null, $.tail = null, $.lastEffect = null), Iu(t, Dl.current), H)
            break;
          return null;
        }
        case de:
        case Lt:
          return t.lanes = J, bC(e, t, a);
      }
      return nu(e, t, a);
    }
    function MC(e, t, a) {
      if (t._debugNeedsRemount && e !== null)
        return ZT(e, t, ux(t.type, t.key, t.pendingProps, t._debugOwner || null, t.mode, t.lanes));
      if (e !== null) {
        var i = e.memoizedProps, o = t.pendingProps;
        if (i !== o || Bh() || // Force a re-render if the implementation changed due to hot reload:
        t.type !== e.type)
          jl = !0;
        else {
          var s = jS(e, a);
          if (!s && // If this is the second pass of an error or suspense boundary, there
          // may not be work scheduled on `current`, so we check for this flag.
          (t.flags & Fe) === Pe)
            return jl = !1, eR(e, t, a);
          (e.flags & Nc) !== Pe ? jl = !0 : jl = !1;
        }
      } else if (jl = !1, oa() && T_(t)) {
        var f = t.index, p = R_();
        u0(t, p, f);
      }
      switch (t.lanes = J, t.tag) {
        case Ge:
          return zT(e, t, t.type, a);
        case _t: {
          var v = t.elementType;
          return LT(e, t, v, a);
        }
        case ie: {
          var y = t.type, x = t.pendingProps, O = t.elementType === y ? x : Ol(y, x);
          return _S(e, t, y, O, a);
        }
        case fe: {
          var D = t.type, H = t.pendingProps, $ = t.elementType === D ? H : Ol(D, H);
          return _C(e, t, D, $, a);
        }
        case ne:
          return NT(e, t, a);
        case se:
          return OT(e, t, a);
        case Me:
          return jT(e, t);
        case ze:
          return wC(e, t, a);
        case Te:
          return KT(e, t, a);
        case et: {
          var Y = t.type, ye = t.pendingProps, Ie = t.elementType === Y ? ye : Ol(Y, ye);
          return SC(e, t, Y, Ie, a);
        }
        case Xe:
          return wT(e, t, a);
        case Ze:
          return kT(e, t, a);
        case Et:
          return DT(e, t, a);
        case gt:
          return XT(e, t, a);
        case lt:
          return JT(e, t, a);
        case st: {
          var Ae = t.type, qt = t.pendingProps, Ut = Ol(Ae, qt);
          if (t.type !== t.elementType) {
            var z = Ae.propTypes;
            z && Rl(
              z,
              Ut,
              // Resolved for outer only
              "prop",
              zt(Ae)
            );
          }
          return Ut = Ol(Ae.type, Ut), xC(e, t, Ae, Ut, a);
        }
        case $e:
          return CC(e, t, t.type, t.pendingProps, a);
        case Xt: {
          var W = t.type, A = t.pendingProps, ae = t.elementType === W ? A : Ol(W, A);
          return MT(e, t, W, ae, a);
        }
        case on:
          return OC(e, t, a);
        case Ft:
          break;
        case de:
          return bC(e, t, a);
      }
      throw new Error("Unknown unit of work tag (" + t.tag + "). This error is likely caused by a bug in React. Please file an issue.");
    }
    function Bf(e) {
      e.flags |= Wt;
    }
    function zC(e) {
      e.flags |= Wn, e.flags |= Eu;
    }
    var AC, LS, UC, FC;
    AC = function(e, t, a, i) {
      for (var o = t.child; o !== null; ) {
        if (o.tag === se || o.tag === Me)
          b1(e, o.stateNode);
        else if (o.tag !== Te) {
          if (o.child !== null) {
            o.child.return = o, o = o.child;
            continue;
          }
        }
        if (o === t)
          return;
        for (; o.sibling === null; ) {
          if (o.return === null || o.return === t)
            return;
          o = o.return;
        }
        o.sibling.return = o.return, o = o.sibling;
      }
    }, LS = function(e, t) {
    }, UC = function(e, t, a, i, o) {
      var s = e.memoizedProps;
      if (s !== i) {
        var f = t.stateNode, p = wg(), v = _1(f, a, s, i, o, p);
        t.updateQueue = v, v && Bf(t);
      }
    }, FC = function(e, t, a, i) {
      a !== i && Bf(t);
    };
    function Vp(e, t) {
      if (!oa())
        switch (e.tailMode) {
          case "hidden": {
            for (var a = e.tail, i = null; a !== null; )
              a.alternate !== null && (i = a), a = a.sibling;
            i === null ? e.tail = null : i.sibling = null;
            break;
          }
          case "collapsed": {
            for (var o = e.tail, s = null; o !== null; )
              o.alternate !== null && (s = o), o = o.sibling;
            s === null ? !t && e.tail !== null ? e.tail.sibling = null : e.tail = null : s.sibling = null;
            break;
          }
        }
    }
    function sa(e) {
      var t = e.alternate !== null && e.alternate.child === e.child, a = J, i = Pe;
      if (t) {
        if ((e.mode & Zt) !== Ve) {
          for (var v = e.selfBaseDuration, y = e.child; y !== null; )
            a = bt(a, bt(y.lanes, y.childLanes)), i |= y.subtreeFlags & ur, i |= y.flags & ur, v += y.treeBaseDuration, y = y.sibling;
          e.treeBaseDuration = v;
        } else
          for (var x = e.child; x !== null; )
            a = bt(a, bt(x.lanes, x.childLanes)), i |= x.subtreeFlags & ur, i |= x.flags & ur, x.return = e, x = x.sibling;
        e.subtreeFlags |= i;
      } else {
        if ((e.mode & Zt) !== Ve) {
          for (var o = e.actualDuration, s = e.selfBaseDuration, f = e.child; f !== null; )
            a = bt(a, bt(f.lanes, f.childLanes)), i |= f.subtreeFlags, i |= f.flags, o += f.actualDuration, s += f.treeBaseDuration, f = f.sibling;
          e.actualDuration = o, e.treeBaseDuration = s;
        } else
          for (var p = e.child; p !== null; )
            a = bt(a, bt(p.lanes, p.childLanes)), i |= p.subtreeFlags, i |= p.flags, p.return = e, p = p.sibling;
        e.subtreeFlags |= i;
      }
      return e.childLanes = a, t;
    }
    function tR(e, t, a) {
      if (H_() && (t.mode & Nt) !== Ve && (t.flags & Fe) === Pe)
        return h0(t), jf(), t.flags |= qr | ms | wr, !1;
      var i = Kh(t);
      if (a !== null && a.dehydrated !== null)
        if (e === null) {
          if (!i)
            throw new Error("A dehydrated suspense component was completed without a hydrated node. This is probably a bug in React.");
          if (U_(t), sa(t), (t.mode & Zt) !== Ve) {
            var o = a !== null;
            if (o) {
              var s = t.child;
              s !== null && (t.treeBaseDuration -= s.treeBaseDuration);
            }
          }
          return !1;
        } else {
          if (jf(), (t.flags & Fe) === Pe && (t.memoizedState = null), t.flags |= Wt, sa(t), (t.mode & Zt) !== Ve) {
            var f = a !== null;
            if (f) {
              var p = t.child;
              p !== null && (t.treeBaseDuration -= p.treeBaseDuration);
            }
          }
          return !1;
        }
      else
        return m0(), !0;
    }
    function HC(e, t, a) {
      var i = t.pendingProps;
      switch (ig(t), t.tag) {
        case Ge:
        case _t:
        case $e:
        case ie:
        case et:
        case Xe:
        case Ze:
        case Et:
        case lt:
        case st:
          return sa(t), null;
        case fe: {
          var o = t.type;
          return uo(o) && Ih(t), sa(t), null;
        }
        case ne: {
          var s = t.stateNode;
          if (Af(t), tg(t), jg(), s.pendingContext && (s.context = s.pendingContext, s.pendingContext = null), e === null || e.child === null) {
            var f = Kh(t);
            if (f)
              Bf(t);
            else if (e !== null) {
              var p = e.memoizedState;
              // Check if this is a client root
              (!p.isDehydrated || // Check if we reverted to client rendering (e.g. due to an error)
              (t.flags & qr) !== Pe) && (t.flags |= Sr, m0());
            }
          }
          return LS(e, t), sa(t), null;
        }
        case se: {
          kg(t);
          var v = O0(), y = t.type;
          if (e !== null && t.stateNode != null)
            UC(e, t, y, i, v), e.ref !== t.ref && zC(t);
          else {
            if (!i) {
              if (t.stateNode === null)
                throw new Error("We must have new props for new mounts. This error is likely caused by a bug in React. Please file an issue.");
              return sa(t), null;
            }
            var x = wg(), O = Kh(t);
            if (O)
              z_(t, v, x) && Bf(t);
            else {
              var D = C1(y, i, v, x, t);
              AC(D, t, !1, !1), t.stateNode = D, E1(D, y, i, v) && Bf(t);
            }
            t.ref !== null && zC(t);
          }
          return sa(t), null;
        }
        case Me: {
          var H = i;
          if (e && t.stateNode != null) {
            var $ = e.memoizedProps;
            FC(e, t, $, H);
          } else {
            if (typeof H != "string" && t.stateNode === null)
              throw new Error("We must have new props for new mounts. This error is likely caused by a bug in React. Please file an issue.");
            var Y = O0(), ye = wg(), Ie = Kh(t);
            Ie ? A_(t) && Bf(t) : t.stateNode = T1(H, Y, ye, t);
          }
          return sa(t), null;
        }
        case ze: {
          Ff(t);
          var Ae = t.memoizedState;
          if (e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
            var qt = tR(e, t, Ae);
            if (!qt)
              return t.flags & wr ? t : null;
          }
          if ((t.flags & Fe) !== Pe)
            return t.lanes = a, (t.mode & Zt) !== Ve && rS(t), t;
          var Ut = Ae !== null, z = e !== null && e.memoizedState !== null;
          if (Ut !== z && Ut) {
            var W = t.child;
            if (W.flags |= or, (t.mode & Nt) !== Ve) {
              var A = e === null && (t.memoizedProps.unstable_avoidThisFallback !== !0 || !0);
              A || Dg(Dl.current, M0) ? nw() : XS();
            }
          }
          var ae = t.updateQueue;
          if (ae !== null && (t.flags |= Wt), sa(t), (t.mode & Zt) !== Ve && Ut) {
            var _e = t.child;
            _e !== null && (t.treeBaseDuration -= _e.treeBaseDuration);
          }
          return null;
        }
        case Te:
          return Af(t), LS(e, t), e === null && g_(t.stateNode.containerInfo), sa(t), null;
        case gt:
          var ge = t.type._context;
          return Sg(ge, t), sa(t), null;
        case Xt: {
          var it = t.type;
          return uo(it) && Ih(t), sa(t), null;
        }
        case on: {
          Ff(t);
          var ht = t.memoizedState;
          if (ht === null)
            return sa(t), null;
          var _n = (t.flags & Fe) !== Pe, nn = ht.rendering;
          if (nn === null)
            if (_n)
              Vp(ht, !1);
            else {
              var br = aw() && (e === null || (e.flags & Fe) === Pe);
              if (!br)
                for (var rn = t.child; rn !== null; ) {
                  var vr = dm(rn);
                  if (vr !== null) {
                    _n = !0, t.flags |= Fe, Vp(ht, !1);
                    var La = vr.updateQueue;
                    return La !== null && (t.updateQueue = La, t.flags |= Wt), t.subtreeFlags = Pe, W_(t, a), Iu(t, Ng(Dl.current, kp)), t.child;
                  }
                  rn = rn.sibling;
                }
              ht.tail !== null && xr() > lb() && (t.flags |= Fe, _n = !0, Vp(ht, !1), t.lanes = Ld);
            }
          else {
            if (!_n) {
              var va = dm(nn);
              if (va !== null) {
                t.flags |= Fe, _n = !0;
                var zi = va.updateQueue;
                if (zi !== null && (t.updateQueue = zi, t.flags |= Wt), Vp(ht, !0), ht.tail === null && ht.tailMode === "hidden" && !nn.alternate && !oa())
                  return sa(t), null;
              } else // The time it took to render last row is greater than the remaining
              // time we have to render. So rendering one more row would likely
              // exceed it.
              xr() * 2 - ht.renderingStartTime > lb() && a !== Ta && (t.flags |= Fe, _n = !0, Vp(ht, !1), t.lanes = Ld);
            }
            if (ht.isBackwards)
              nn.sibling = t.child, t.child = nn;
            else {
              var Ka = ht.last;
              Ka !== null ? Ka.sibling = nn : t.child = nn, ht.last = nn;
            }
          }
          if (ht.tail !== null) {
            var Xa = ht.tail;
            ht.rendering = Xa, ht.tail = Xa.sibling, ht.renderingStartTime = xr(), Xa.sibling = null;
            var Ma = Dl.current;
            return _n ? Ma = Ng(Ma, kp) : Ma = Uf(Ma), Iu(t, Ma), Xa;
          }
          return sa(t), null;
        }
        case Ft:
          break;
        case de:
        case Lt: {
          KS(t);
          var ou = t.memoizedState, Xf = ou !== null;
          if (e !== null) {
            var rv = e.memoizedState, yo = rv !== null;
            yo !== Xf && // LegacyHidden doesn't do any hiding — it only pre-renders.
            !pe && (t.flags |= or);
          }
          return !Xf || (t.mode & Nt) === Ve ? sa(t) : Ra(mo, Ta) && (sa(t), t.subtreeFlags & (Pn | Wt) && (t.flags |= or)), null;
        }
        case Ht:
          return null;
        case Bt:
          return null;
      }
      throw new Error("Unknown unit of work tag (" + t.tag + "). This error is likely caused by a bug in React. Please file an issue.");
    }
    function nR(e, t, a) {
      switch (ig(t), t.tag) {
        case fe: {
          var i = t.type;
          uo(i) && Ih(t);
          var o = t.flags;
          return o & wr ? (t.flags = o & ~wr | Fe, (t.mode & Zt) !== Ve && rS(t), t) : null;
        }
        case ne: {
          t.stateNode, Af(t), tg(t), jg();
          var s = t.flags;
          return (s & wr) !== Pe && (s & Fe) === Pe ? (t.flags = s & ~wr | Fe, t) : null;
        }
        case se:
          return kg(t), null;
        case ze: {
          Ff(t);
          var f = t.memoizedState;
          if (f !== null && f.dehydrated !== null) {
            if (t.alternate === null)
              throw new Error("Threw in newly mounted dehydrated component. This is likely a bug in React. Please file an issue.");
            jf();
          }
          var p = t.flags;
          return p & wr ? (t.flags = p & ~wr | Fe, (t.mode & Zt) !== Ve && rS(t), t) : null;
        }
        case on:
          return Ff(t), null;
        case Te:
          return Af(t), null;
        case gt:
          var v = t.type._context;
          return Sg(v, t), null;
        case de:
        case Lt:
          return KS(t), null;
        case Ht:
          return null;
        default:
          return null;
      }
    }
    function PC(e, t, a) {
      switch (ig(t), t.tag) {
        case fe: {
          var i = t.type.childContextTypes;
          i != null && Ih(t);
          break;
        }
        case ne: {
          t.stateNode, Af(t), tg(t), jg();
          break;
        }
        case se: {
          kg(t);
          break;
        }
        case Te:
          Af(t);
          break;
        case ze:
          Ff(t);
          break;
        case on:
          Ff(t);
          break;
        case gt:
          var o = t.type._context;
          Sg(o, t);
          break;
        case de:
        case Lt:
          KS(t);
          break;
      }
    }
    var VC = null;
    VC = /* @__PURE__ */ new Set();
    var Am = !1, ca = !1, rR = typeof WeakSet == "function" ? WeakSet : Set, Ne = null, If = null, Yf = null;
    function aR(e) {
      Il(null, function() {
        throw e;
      }), hs();
    }
    var iR = function(e, t) {
      if (t.props = e.memoizedProps, t.state = e.memoizedState, e.mode & Zt)
        try {
          vo(), t.componentWillUnmount();
        } finally {
          po(e);
        }
      else
        t.componentWillUnmount();
    };
    function $C(e, t) {
      try {
        Qu(Vr, e);
      } catch (a) {
        On(e, t, a);
      }
    }
    function MS(e, t, a) {
      try {
        iR(e, a);
      } catch (i) {
        On(e, t, i);
      }
    }
    function lR(e, t, a) {
      try {
        a.componentDidMount();
      } catch (i) {
        On(e, t, i);
      }
    }
    function BC(e, t) {
      try {
        YC(e);
      } catch (a) {
        On(e, t, a);
      }
    }
    function Wf(e, t) {
      var a = e.ref;
      if (a !== null)
        if (typeof a == "function") {
          var i;
          try {
            if (Ue && vt && e.mode & Zt)
              try {
                vo(), i = a(null);
              } finally {
                po(e);
              }
            else
              i = a(null);
          } catch (o) {
            On(e, t, o);
          }
          typeof i == "function" && g("Unexpected return value from a callback ref in %s. A callback ref should not return a function.", tt(e));
        } else
          a.current = null;
    }
    function Um(e, t, a) {
      try {
        a();
      } catch (i) {
        On(e, t, i);
      }
    }
    var IC = !1;
    function oR(e, t) {
      S1(e.containerInfo), Ne = t, uR();
      var a = IC;
      return IC = !1, a;
    }
    function uR() {
      for (; Ne !== null; ) {
        var e = Ne, t = e.child;
        (e.subtreeFlags & Wl) !== Pe && t !== null ? (t.return = e, Ne = t) : sR();
      }
    }
    function sR() {
      for (; Ne !== null; ) {
        var e = Ne;
        Sn(e);
        try {
          cR(e);
        } catch (a) {
          On(e, e.return, a);
        }
        Nn();
        var t = e.sibling;
        if (t !== null) {
          t.return = e.return, Ne = t;
          return;
        }
        Ne = e.return;
      }
    }
    function cR(e) {
      var t = e.alternate, a = e.flags;
      if ((a & Sr) !== Pe) {
        switch (Sn(e), e.tag) {
          case ie:
          case et:
          case $e:
            break;
          case fe: {
            if (t !== null) {
              var i = t.memoizedProps, o = t.memoizedState, s = e.stateNode;
              e.type === e.elementType && !uc && (s.props !== e.memoizedProps && g("Expected %s props to match memoized props before getSnapshotBeforeUpdate. This might either be because of a bug in React, or because a component reassigns its own `this.props`. Please file an issue.", tt(e) || "instance"), s.state !== e.memoizedState && g("Expected %s state to match memoized state before getSnapshotBeforeUpdate. This might either be because of a bug in React, or because a component reassigns its own `this.state`. Please file an issue.", tt(e) || "instance"));
              var f = s.getSnapshotBeforeUpdate(e.elementType === e.type ? i : Ol(e.type, i), o);
              {
                var p = VC;
                f === void 0 && !p.has(e.type) && (p.add(e.type), g("%s.getSnapshotBeforeUpdate(): A snapshot value (or null) must be returned. You have returned undefined.", tt(e)));
              }
              s.__reactInternalSnapshotBeforeUpdate = f;
            }
            break;
          }
          case ne: {
            {
              var v = e.stateNode;
              I1(v.containerInfo);
            }
            break;
          }
          case se:
          case Me:
          case Te:
          case Xt:
            break;
          default:
            throw new Error("This unit of work tag should not have side-effects. This error is likely caused by a bug in React. Please file an issue.");
        }
        Nn();
      }
    }
    function Ll(e, t, a) {
      var i = t.updateQueue, o = i !== null ? i.lastEffect : null;
      if (o !== null) {
        var s = o.next, f = s;
        do {
          if ((f.tag & e) === e) {
            var p = f.destroy;
            f.destroy = void 0, p !== void 0 && ((e & ua) !== mi ? xl(t) : (e & Vr) !== mi && gs(t), (e & so) !== mi && ev(!0), Um(t, a, p), (e & so) !== mi && ev(!1), (e & ua) !== mi ? Kl() : (e & Vr) !== mi && Od());
          }
          f = f.next;
        } while (f !== s);
      }
    }
    function Qu(e, t) {
      var a = t.updateQueue, i = a !== null ? a.lastEffect : null;
      if (i !== null) {
        var o = i.next, s = o;
        do {
          if ((s.tag & e) === e) {
            (e & ua) !== mi ? Nd(t) : (e & Vr) !== mi && Ac(t);
            var f = s.create;
            (e & so) !== mi && ev(!0), s.destroy = f(), (e & so) !== mi && ev(!1), (e & ua) !== mi ? $v() : (e & Vr) !== mi && Bv();
            {
              var p = s.destroy;
              if (p !== void 0 && typeof p != "function") {
                var v = void 0;
                (s.tag & Vr) !== Pe ? v = "useLayoutEffect" : (s.tag & so) !== Pe ? v = "useInsertionEffect" : v = "useEffect";
                var y = void 0;
                p === null ? y = " You returned null. If your effect does not require clean up, return undefined (or nothing)." : typeof p.then == "function" ? y = `

It looks like you wrote ` + v + `(async () => ...) or returned a Promise. Instead, write the async function inside your effect and call it immediately:

` + v + `(() => {
  async function fetchData() {
    // You can await here
    const response = await MyAPI.getData(someId);
    // ...
  }
  fetchData();
}, [someId]); // Or [] if effect doesn't need props or state

Learn more about data fetching with Hooks: https://reactjs.org/link/hooks-data-fetching` : y = " You returned: " + p, g("%s must not return anything besides a function, which is used for clean-up.%s", v, y);
              }
            }
          }
          s = s.next;
        } while (s !== o);
      }
    }
    function fR(e, t) {
      if ((t.flags & Wt) !== Pe)
        switch (t.tag) {
          case Et: {
            var a = t.stateNode.passiveEffectDuration, i = t.memoizedProps, o = i.id, s = i.onPostCommit, f = lC(), p = t.alternate === null ? "mount" : "update";
            iC() && (p = "nested-update"), typeof s == "function" && s(o, p, a, f);
            var v = t.return;
            e: for (; v !== null; ) {
              switch (v.tag) {
                case ne:
                  var y = v.stateNode;
                  y.passiveEffectDuration += a;
                  break e;
                case Et:
                  var x = v.stateNode;
                  x.passiveEffectDuration += a;
                  break e;
              }
              v = v.return;
            }
            break;
          }
        }
    }
    function dR(e, t, a, i) {
      if ((a.flags & Gl) !== Pe)
        switch (a.tag) {
          case ie:
          case et:
          case $e: {
            if (!ca)
              if (a.mode & Zt)
                try {
                  vo(), Qu(Vr | Pr, a);
                } finally {
                  po(a);
                }
              else
                Qu(Vr | Pr, a);
            break;
          }
          case fe: {
            var o = a.stateNode;
            if (a.flags & Wt && !ca)
              if (t === null)
                if (a.type === a.elementType && !uc && (o.props !== a.memoizedProps && g("Expected %s props to match memoized props before componentDidMount. This might either be because of a bug in React, or because a component reassigns its own `this.props`. Please file an issue.", tt(a) || "instance"), o.state !== a.memoizedState && g("Expected %s state to match memoized state before componentDidMount. This might either be because of a bug in React, or because a component reassigns its own `this.state`. Please file an issue.", tt(a) || "instance")), a.mode & Zt)
                  try {
                    vo(), o.componentDidMount();
                  } finally {
                    po(a);
                  }
                else
                  o.componentDidMount();
              else {
                var s = a.elementType === a.type ? t.memoizedProps : Ol(a.type, t.memoizedProps), f = t.memoizedState;
                if (a.type === a.elementType && !uc && (o.props !== a.memoizedProps && g("Expected %s props to match memoized props before componentDidUpdate. This might either be because of a bug in React, or because a component reassigns its own `this.props`. Please file an issue.", tt(a) || "instance"), o.state !== a.memoizedState && g("Expected %s state to match memoized state before componentDidUpdate. This might either be because of a bug in React, or because a component reassigns its own `this.state`. Please file an issue.", tt(a) || "instance")), a.mode & Zt)
                  try {
                    vo(), o.componentDidUpdate(s, f, o.__reactInternalSnapshotBeforeUpdate);
                  } finally {
                    po(a);
                  }
                else
                  o.componentDidUpdate(s, f, o.__reactInternalSnapshotBeforeUpdate);
              }
            var p = a.updateQueue;
            p !== null && (a.type === a.elementType && !uc && (o.props !== a.memoizedProps && g("Expected %s props to match memoized props before processing the update queue. This might either be because of a bug in React, or because a component reassigns its own `this.props`. Please file an issue.", tt(a) || "instance"), o.state !== a.memoizedState && g("Expected %s state to match memoized state before processing the update queue. This might either be because of a bug in React, or because a component reassigns its own `this.state`. Please file an issue.", tt(a) || "instance")), N0(a, p, o));
            break;
          }
          case ne: {
            var v = a.updateQueue;
            if (v !== null) {
              var y = null;
              if (a.child !== null)
                switch (a.child.tag) {
                  case se:
                    y = a.child.stateNode;
                    break;
                  case fe:
                    y = a.child.stateNode;
                    break;
                }
              N0(a, v, y);
            }
            break;
          }
          case se: {
            var x = a.stateNode;
            if (t === null && a.flags & Wt) {
              var O = a.type, D = a.memoizedProps;
              N1(x, O, D);
            }
            break;
          }
          case Me:
            break;
          case Te:
            break;
          case Et: {
            {
              var H = a.memoizedProps, $ = H.onCommit, Y = H.onRender, ye = a.stateNode.effectDuration, Ie = lC(), Ae = t === null ? "mount" : "update";
              iC() && (Ae = "nested-update"), typeof Y == "function" && Y(a.memoizedProps.id, Ae, a.actualDuration, a.treeBaseDuration, a.actualStartTime, Ie);
              {
                typeof $ == "function" && $(a.memoizedProps.id, Ae, ye, Ie), sw(a);
                var qt = a.return;
                e: for (; qt !== null; ) {
                  switch (qt.tag) {
                    case ne:
                      var Ut = qt.stateNode;
                      Ut.effectDuration += ye;
                      break e;
                    case Et:
                      var z = qt.stateNode;
                      z.effectDuration += ye;
                      break e;
                  }
                  qt = qt.return;
                }
              }
            }
            break;
          }
          case ze: {
            xR(e, a);
            break;
          }
          case on:
          case Xt:
          case Ft:
          case de:
          case Lt:
          case Bt:
            break;
          default:
            throw new Error("This unit of work tag should not have side-effects. This error is likely caused by a bug in React. Please file an issue.");
        }
      ca || a.flags & Wn && YC(a);
    }
    function pR(e) {
      switch (e.tag) {
        case ie:
        case et:
        case $e: {
          if (e.mode & Zt)
            try {
              vo(), $C(e, e.return);
            } finally {
              po(e);
            }
          else
            $C(e, e.return);
          break;
        }
        case fe: {
          var t = e.stateNode;
          typeof t.componentDidMount == "function" && lR(e, e.return, t), BC(e, e.return);
          break;
        }
        case se: {
          BC(e, e.return);
          break;
        }
      }
    }
    function vR(e, t) {
      for (var a = null, i = e; ; ) {
        if (i.tag === se) {
          if (a === null) {
            a = i;
            try {
              var o = i.stateNode;
              t ? P1(o) : $1(i.stateNode, i.memoizedProps);
            } catch (f) {
              On(e, e.return, f);
            }
          }
        } else if (i.tag === Me) {
          if (a === null)
            try {
              var s = i.stateNode;
              t ? V1(s) : B1(s, i.memoizedProps);
            } catch (f) {
              On(e, e.return, f);
            }
        } else if (!((i.tag === de || i.tag === Lt) && i.memoizedState !== null && i !== e)) {
          if (i.child !== null) {
            i.child.return = i, i = i.child;
            continue;
          }
        }
        if (i === e)
          return;
        for (; i.sibling === null; ) {
          if (i.return === null || i.return === e)
            return;
          a === i && (a = null), i = i.return;
        }
        a === i && (a = null), i.sibling.return = i.return, i = i.sibling;
      }
    }
    function YC(e) {
      var t = e.ref;
      if (t !== null) {
        var a = e.stateNode, i;
        switch (e.tag) {
          case se:
            i = a;
            break;
          default:
            i = a;
        }
        if (typeof t == "function") {
          var o;
          if (e.mode & Zt)
            try {
              vo(), o = t(i);
            } finally {
              po(e);
            }
          else
            o = t(i);
          typeof o == "function" && g("Unexpected return value from a callback ref in %s. A callback ref should not return a function.", tt(e));
        } else
          t.hasOwnProperty("current") || g("Unexpected ref object provided for %s. Use either a ref-setter function or React.createRef().", tt(e)), t.current = i;
      }
    }
    function hR(e) {
      var t = e.alternate;
      t !== null && (t.return = null), e.return = null;
    }
    function WC(e) {
      var t = e.alternate;
      t !== null && (e.alternate = null, WC(t));
      {
        if (e.child = null, e.deletions = null, e.sibling = null, e.tag === se) {
          var a = e.stateNode;
          a !== null && C_(a);
        }
        e.stateNode = null, e._debugOwner = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
      }
    }
    function mR(e) {
      for (var t = e.return; t !== null; ) {
        if (QC(t))
          return t;
        t = t.return;
      }
      throw new Error("Expected to find a host parent. This error is likely caused by a bug in React. Please file an issue.");
    }
    function QC(e) {
      return e.tag === se || e.tag === ne || e.tag === Te;
    }
    function GC(e) {
      var t = e;
      e: for (; ; ) {
        for (; t.sibling === null; ) {
          if (t.return === null || QC(t.return))
            return null;
          t = t.return;
        }
        for (t.sibling.return = t.return, t = t.sibling; t.tag !== se && t.tag !== Me && t.tag !== ln; ) {
          if (t.flags & Pn || t.child === null || t.tag === Te)
            continue e;
          t.child.return = t, t = t.child;
        }
        if (!(t.flags & Pn))
          return t.stateNode;
      }
    }
    function yR(e) {
      var t = mR(e);
      switch (t.tag) {
        case se: {
          var a = t.stateNode;
          t.flags & li && (Kx(a), t.flags &= ~li);
          var i = GC(e);
          AS(e, i, a);
          break;
        }
        case ne:
        case Te: {
          var o = t.stateNode.containerInfo, s = GC(e);
          zS(e, s, o);
          break;
        }
        // eslint-disable-next-line-no-fallthrough
        default:
          throw new Error("Invalid host parent fiber. This error is likely caused by a bug in React. Please file an issue.");
      }
    }
    function zS(e, t, a) {
      var i = e.tag, o = i === se || i === Me;
      if (o) {
        var s = e.stateNode;
        t ? A1(a, s, t) : M1(a, s);
      } else if (i !== Te) {
        var f = e.child;
        if (f !== null) {
          zS(f, t, a);
          for (var p = f.sibling; p !== null; )
            zS(p, t, a), p = p.sibling;
        }
      }
    }
    function AS(e, t, a) {
      var i = e.tag, o = i === se || i === Me;
      if (o) {
        var s = e.stateNode;
        t ? z1(a, s, t) : L1(a, s);
      } else if (i !== Te) {
        var f = e.child;
        if (f !== null) {
          AS(f, t, a);
          for (var p = f.sibling; p !== null; )
            AS(p, t, a), p = p.sibling;
        }
      }
    }
    var fa = null, Ml = !1;
    function gR(e, t, a) {
      {
        var i = t;
        e: for (; i !== null; ) {
          switch (i.tag) {
            case se: {
              fa = i.stateNode, Ml = !1;
              break e;
            }
            case ne: {
              fa = i.stateNode.containerInfo, Ml = !0;
              break e;
            }
            case Te: {
              fa = i.stateNode.containerInfo, Ml = !0;
              break e;
            }
          }
          i = i.return;
        }
        if (fa === null)
          throw new Error("Expected to find a host parent. This error is likely caused by a bug in React. Please file an issue.");
        qC(e, t, a), fa = null, Ml = !1;
      }
      hR(a);
    }
    function Gu(e, t, a) {
      for (var i = a.child; i !== null; )
        qC(e, t, i), i = i.sibling;
    }
    function qC(e, t, a) {
      switch (wd(a), a.tag) {
        case se:
          ca || Wf(a, t);
        // eslint-disable-next-line-no-fallthrough
        case Me: {
          {
            var i = fa, o = Ml;
            fa = null, Gu(e, t, a), fa = i, Ml = o, fa !== null && (Ml ? F1(fa, a.stateNode) : U1(fa, a.stateNode));
          }
          return;
        }
        case ln: {
          fa !== null && (Ml ? H1(fa, a.stateNode) : Qy(fa, a.stateNode));
          return;
        }
        case Te: {
          {
            var s = fa, f = Ml;
            fa = a.stateNode.containerInfo, Ml = !0, Gu(e, t, a), fa = s, Ml = f;
          }
          return;
        }
        case ie:
        case et:
        case st:
        case $e: {
          if (!ca) {
            var p = a.updateQueue;
            if (p !== null) {
              var v = p.lastEffect;
              if (v !== null) {
                var y = v.next, x = y;
                do {
                  var O = x, D = O.destroy, H = O.tag;
                  D !== void 0 && ((H & so) !== mi ? Um(a, t, D) : (H & Vr) !== mi && (gs(a), a.mode & Zt ? (vo(), Um(a, t, D), po(a)) : Um(a, t, D), Od())), x = x.next;
                } while (x !== y);
              }
            }
          }
          Gu(e, t, a);
          return;
        }
        case fe: {
          if (!ca) {
            Wf(a, t);
            var $ = a.stateNode;
            typeof $.componentWillUnmount == "function" && MS(a, t, $);
          }
          Gu(e, t, a);
          return;
        }
        case Ft: {
          Gu(e, t, a);
          return;
        }
        case de: {
          if (
            // TODO: Remove this dead flag
            a.mode & Nt
          ) {
            var Y = ca;
            ca = Y || a.memoizedState !== null, Gu(e, t, a), ca = Y;
          } else
            Gu(e, t, a);
          break;
        }
        default: {
          Gu(e, t, a);
          return;
        }
      }
    }
    function SR(e) {
      e.memoizedState;
    }
    function xR(e, t) {
      var a = t.memoizedState;
      if (a === null) {
        var i = t.alternate;
        if (i !== null) {
          var o = i.memoizedState;
          if (o !== null) {
            var s = o.dehydrated;
            s !== null && a_(s);
          }
        }
      }
    }
    function KC(e) {
      var t = e.updateQueue;
      if (t !== null) {
        e.updateQueue = null;
        var a = e.stateNode;
        a === null && (a = e.stateNode = new rR()), t.forEach(function(i) {
          var o = mw.bind(null, e, i);
          if (!a.has(i)) {
            if (a.add(i), _a)
              if (If !== null && Yf !== null)
                Zp(Yf, If);
              else
                throw Error("Expected finished root and lanes to be set. This is a bug in React.");
            i.then(o, o);
          }
        });
      }
    }
    function CR(e, t, a) {
      If = a, Yf = e, Sn(t), XC(t, e), Sn(t), If = null, Yf = null;
    }
    function zl(e, t, a) {
      var i = t.deletions;
      if (i !== null)
        for (var o = 0; o < i.length; o++) {
          var s = i[o];
          try {
            gR(e, t, s);
          } catch (v) {
            On(s, t, v);
          }
        }
      var f = Ul();
      if (t.subtreeFlags & Ql)
        for (var p = t.child; p !== null; )
          Sn(p), XC(p, e), p = p.sibling;
      Sn(f);
    }
    function XC(e, t, a) {
      var i = e.alternate, o = e.flags;
      switch (e.tag) {
        case ie:
        case et:
        case st:
        case $e: {
          if (zl(t, e), ho(e), o & Wt) {
            try {
              Ll(so | Pr, e, e.return), Qu(so | Pr, e);
            } catch (it) {
              On(e, e.return, it);
            }
            if (e.mode & Zt) {
              try {
                vo(), Ll(Vr | Pr, e, e.return);
              } catch (it) {
                On(e, e.return, it);
              }
              po(e);
            } else
              try {
                Ll(Vr | Pr, e, e.return);
              } catch (it) {
                On(e, e.return, it);
              }
          }
          return;
        }
        case fe: {
          zl(t, e), ho(e), o & Wn && i !== null && Wf(i, i.return);
          return;
        }
        case se: {
          zl(t, e), ho(e), o & Wn && i !== null && Wf(i, i.return);
          {
            if (e.flags & li) {
              var s = e.stateNode;
              try {
                Kx(s);
              } catch (it) {
                On(e, e.return, it);
              }
            }
            if (o & Wt) {
              var f = e.stateNode;
              if (f != null) {
                var p = e.memoizedProps, v = i !== null ? i.memoizedProps : p, y = e.type, x = e.updateQueue;
                if (e.updateQueue = null, x !== null)
                  try {
                    O1(f, x, y, v, p, e);
                  } catch (it) {
                    On(e, e.return, it);
                  }
              }
            }
          }
          return;
        }
        case Me: {
          if (zl(t, e), ho(e), o & Wt) {
            if (e.stateNode === null)
              throw new Error("This should have a text node initialized. This error is likely caused by a bug in React. Please file an issue.");
            var O = e.stateNode, D = e.memoizedProps, H = i !== null ? i.memoizedProps : D;
            try {
              j1(O, H, D);
            } catch (it) {
              On(e, e.return, it);
            }
          }
          return;
        }
        case ne: {
          if (zl(t, e), ho(e), o & Wt && i !== null) {
            var $ = i.memoizedState;
            if ($.isDehydrated)
              try {
                r_(t.containerInfo);
              } catch (it) {
                On(e, e.return, it);
              }
          }
          return;
        }
        case Te: {
          zl(t, e), ho(e);
          return;
        }
        case ze: {
          zl(t, e), ho(e);
          var Y = e.child;
          if (Y.flags & or) {
            var ye = Y.stateNode, Ie = Y.memoizedState, Ae = Ie !== null;
            if (ye.isHidden = Ae, Ae) {
              var qt = Y.alternate !== null && Y.alternate.memoizedState !== null;
              qt || tw();
            }
          }
          if (o & Wt) {
            try {
              SR(e);
            } catch (it) {
              On(e, e.return, it);
            }
            KC(e);
          }
          return;
        }
        case de: {
          var Ut = i !== null && i.memoizedState !== null;
          if (
            // TODO: Remove this dead flag
            e.mode & Nt
          ) {
            var z = ca;
            ca = z || Ut, zl(t, e), ca = z;
          } else
            zl(t, e);
          if (ho(e), o & or) {
            var W = e.stateNode, A = e.memoizedState, ae = A !== null, _e = e;
            if (W.isHidden = ae, ae && !Ut && (_e.mode & Nt) !== Ve) {
              Ne = _e;
              for (var ge = _e.child; ge !== null; )
                Ne = ge, ER(ge), ge = ge.sibling;
            }
            vR(_e, ae);
          }
          return;
        }
        case on: {
          zl(t, e), ho(e), o & Wt && KC(e);
          return;
        }
        case Ft:
          return;
        default: {
          zl(t, e), ho(e);
          return;
        }
      }
    }
    function ho(e) {
      var t = e.flags;
      if (t & Pn) {
        try {
          yR(e);
        } catch (a) {
          On(e, e.return, a);
        }
        e.flags &= ~Pn;
      }
      t & Ca && (e.flags &= ~Ca);
    }
    function bR(e, t, a) {
      If = a, Yf = t, Ne = e, JC(e, t, a), If = null, Yf = null;
    }
    function JC(e, t, a) {
      for (var i = (e.mode & Nt) !== Ve; Ne !== null; ) {
        var o = Ne, s = o.child;
        if (o.tag === de && i) {
          var f = o.memoizedState !== null, p = f || Am;
          if (p) {
            US(e, t, a);
            continue;
          } else {
            var v = o.alternate, y = v !== null && v.memoizedState !== null, x = y || ca, O = Am, D = ca;
            Am = p, ca = x, ca && !D && (Ne = o, _R(o));
            for (var H = s; H !== null; )
              Ne = H, JC(
                H,
                // New root; bubble back up to here and stop.
                t,
                a
              ), H = H.sibling;
            Ne = o, Am = O, ca = D, US(e, t, a);
            continue;
          }
        }
        (o.subtreeFlags & Gl) !== Pe && s !== null ? (s.return = o, Ne = s) : US(e, t, a);
      }
    }
    function US(e, t, a) {
      for (; Ne !== null; ) {
        var i = Ne;
        if ((i.flags & Gl) !== Pe) {
          var o = i.alternate;
          Sn(i);
          try {
            dR(t, o, i, a);
          } catch (f) {
            On(i, i.return, f);
          }
          Nn();
        }
        if (i === e) {
          Ne = null;
          return;
        }
        var s = i.sibling;
        if (s !== null) {
          s.return = i.return, Ne = s;
          return;
        }
        Ne = i.return;
      }
    }
    function ER(e) {
      for (; Ne !== null; ) {
        var t = Ne, a = t.child;
        switch (t.tag) {
          case ie:
          case et:
          case st:
          case $e: {
            if (t.mode & Zt)
              try {
                vo(), Ll(Vr, t, t.return);
              } finally {
                po(t);
              }
            else
              Ll(Vr, t, t.return);
            break;
          }
          case fe: {
            Wf(t, t.return);
            var i = t.stateNode;
            typeof i.componentWillUnmount == "function" && MS(t, t.return, i);
            break;
          }
          case se: {
            Wf(t, t.return);
            break;
          }
          case de: {
            var o = t.memoizedState !== null;
            if (o) {
              ZC(e);
              continue;
            }
            break;
          }
        }
        a !== null ? (a.return = t, Ne = a) : ZC(e);
      }
    }
    function ZC(e) {
      for (; Ne !== null; ) {
        var t = Ne;
        if (t === e) {
          Ne = null;
          return;
        }
        var a = t.sibling;
        if (a !== null) {
          a.return = t.return, Ne = a;
          return;
        }
        Ne = t.return;
      }
    }
    function _R(e) {
      for (; Ne !== null; ) {
        var t = Ne, a = t.child;
        if (t.tag === de) {
          var i = t.memoizedState !== null;
          if (i) {
            eb(e);
            continue;
          }
        }
        a !== null ? (a.return = t, Ne = a) : eb(e);
      }
    }
    function eb(e) {
      for (; Ne !== null; ) {
        var t = Ne;
        Sn(t);
        try {
          pR(t);
        } catch (i) {
          On(t, t.return, i);
        }
        if (Nn(), t === e) {
          Ne = null;
          return;
        }
        var a = t.sibling;
        if (a !== null) {
          a.return = t.return, Ne = a;
          return;
        }
        Ne = t.return;
      }
    }
    function TR(e, t, a, i) {
      Ne = t, RR(t, e, a, i);
    }
    function RR(e, t, a, i) {
      for (; Ne !== null; ) {
        var o = Ne, s = o.child;
        (o.subtreeFlags & gl) !== Pe && s !== null ? (s.return = o, Ne = s) : wR(e, t, a, i);
      }
    }
    function wR(e, t, a, i) {
      for (; Ne !== null; ) {
        var o = Ne;
        if ((o.flags & xa) !== Pe) {
          Sn(o);
          try {
            kR(t, o, a, i);
          } catch (f) {
            On(o, o.return, f);
          }
          Nn();
        }
        if (o === e) {
          Ne = null;
          return;
        }
        var s = o.sibling;
        if (s !== null) {
          s.return = o.return, Ne = s;
          return;
        }
        Ne = o.return;
      }
    }
    function kR(e, t, a, i) {
      switch (t.tag) {
        case ie:
        case et:
        case $e: {
          if (t.mode & Zt) {
            nS();
            try {
              Qu(ua | Pr, t);
            } finally {
              tS(t);
            }
          } else
            Qu(ua | Pr, t);
          break;
        }
      }
    }
    function DR(e) {
      Ne = e, NR();
    }
    function NR() {
      for (; Ne !== null; ) {
        var e = Ne, t = e.child;
        if ((Ne.flags & ii) !== Pe) {
          var a = e.deletions;
          if (a !== null) {
            for (var i = 0; i < a.length; i++) {
              var o = a[i];
              Ne = o, LR(o, e);
            }
            {
              var s = e.alternate;
              if (s !== null) {
                var f = s.child;
                if (f !== null) {
                  s.child = null;
                  do {
                    var p = f.sibling;
                    f.sibling = null, f = p;
                  } while (f !== null);
                }
              }
            }
            Ne = e;
          }
        }
        (e.subtreeFlags & gl) !== Pe && t !== null ? (t.return = e, Ne = t) : OR();
      }
    }
    function OR() {
      for (; Ne !== null; ) {
        var e = Ne;
        (e.flags & xa) !== Pe && (Sn(e), jR(e), Nn());
        var t = e.sibling;
        if (t !== null) {
          t.return = e.return, Ne = t;
          return;
        }
        Ne = e.return;
      }
    }
    function jR(e) {
      switch (e.tag) {
        case ie:
        case et:
        case $e: {
          e.mode & Zt ? (nS(), Ll(ua | Pr, e, e.return), tS(e)) : Ll(ua | Pr, e, e.return);
          break;
        }
      }
    }
    function LR(e, t) {
      for (; Ne !== null; ) {
        var a = Ne;
        Sn(a), zR(a, t), Nn();
        var i = a.child;
        i !== null ? (i.return = a, Ne = i) : MR(e);
      }
    }
    function MR(e) {
      for (; Ne !== null; ) {
        var t = Ne, a = t.sibling, i = t.return;
        if (WC(t), t === e) {
          Ne = null;
          return;
        }
        if (a !== null) {
          a.return = i, Ne = a;
          return;
        }
        Ne = i;
      }
    }
    function zR(e, t) {
      switch (e.tag) {
        case ie:
        case et:
        case $e: {
          e.mode & Zt ? (nS(), Ll(ua, e, t), tS(e)) : Ll(ua, e, t);
          break;
        }
      }
    }
    function AR(e) {
      switch (e.tag) {
        case ie:
        case et:
        case $e: {
          try {
            Qu(Vr | Pr, e);
          } catch (a) {
            On(e, e.return, a);
          }
          break;
        }
        case fe: {
          var t = e.stateNode;
          try {
            t.componentDidMount();
          } catch (a) {
            On(e, e.return, a);
          }
          break;
        }
      }
    }
    function UR(e) {
      switch (e.tag) {
        case ie:
        case et:
        case $e: {
          try {
            Qu(ua | Pr, e);
          } catch (t) {
            On(e, e.return, t);
          }
          break;
        }
      }
    }
    function FR(e) {
      switch (e.tag) {
        case ie:
        case et:
        case $e: {
          try {
            Ll(Vr | Pr, e, e.return);
          } catch (a) {
            On(e, e.return, a);
          }
          break;
        }
        case fe: {
          var t = e.stateNode;
          typeof t.componentWillUnmount == "function" && MS(e, e.return, t);
          break;
        }
      }
    }
    function HR(e) {
      switch (e.tag) {
        case ie:
        case et:
        case $e:
          try {
            Ll(ua | Pr, e, e.return);
          } catch (t) {
            On(e, e.return, t);
          }
      }
    }
    if (typeof Symbol == "function" && Symbol.for) {
      var $p = Symbol.for;
      $p("selector.component"), $p("selector.has_pseudo_class"), $p("selector.role"), $p("selector.test_id"), $p("selector.text");
    }
    var PR = [];
    function VR() {
      PR.forEach(function(e) {
        return e();
      });
    }
    var $R = E.ReactCurrentActQueue;
    function BR(e) {
      {
        var t = (
          // $FlowExpectedError – Flow doesn't know about IS_REACT_ACT_ENVIRONMENT global
          typeof IS_REACT_ACT_ENVIRONMENT < "u" ? IS_REACT_ACT_ENVIRONMENT : void 0
        ), a = typeof jest < "u";
        return a && t !== !1;
      }
    }
    function tb() {
      {
        var e = (
          // $FlowExpectedError – Flow doesn't know about IS_REACT_ACT_ENVIRONMENT global
          typeof IS_REACT_ACT_ENVIRONMENT < "u" ? IS_REACT_ACT_ENVIRONMENT : void 0
        );
        return !e && $R.current !== null && g("The current testing environment is not configured to support act(...)"), e;
      }
    }
    var IR = Math.ceil, FS = E.ReactCurrentDispatcher, HS = E.ReactCurrentOwner, da = E.ReactCurrentBatchConfig, Al = E.ReactCurrentActQueue, Ir = (
      /*             */
      0
    ), nb = (
      /*               */
      1
    ), pa = (
      /*                */
      2
    ), il = (
      /*                */
      4
    ), ru = 0, Bp = 1, sc = 2, Fm = 3, Ip = 4, rb = 5, PS = 6, Gt = Ir, Ga = null, tr = null, Yr = J, mo = J, VS = Fu(J), Wr = ru, Yp = null, Hm = J, Wp = J, Pm = J, Qp = null, yi = null, $S = 0, ab = 500, ib = 1 / 0, YR = 500, au = null;
    function Gp() {
      ib = xr() + YR;
    }
    function lb() {
      return ib;
    }
    var Vm = !1, BS = null, Qf = null, cc = !1, qu = null, qp = J, IS = [], YS = null, WR = 50, Kp = 0, WS = null, QS = !1, $m = !1, QR = 50, Gf = 0, Bm = null, Xp = Tn, Im = J, ob = !1;
    function Ym() {
      return Ga;
    }
    function qa() {
      return (Gt & (pa | il)) !== Ir ? xr() : (Xp !== Tn || (Xp = xr()), Xp);
    }
    function Ku(e) {
      var t = e.mode;
      if ((t & Nt) === Ve)
        return nt;
      if ((Gt & pa) !== Ir && Yr !== J)
        return Os(Yr);
      var a = $_() !== V_;
      if (a) {
        if (da.transition !== null) {
          var i = da.transition;
          i._updatedFibers || (i._updatedFibers = /* @__PURE__ */ new Set()), i._updatedFibers.add(e);
        }
        return Im === Jt && (Im = Hd()), Im;
      }
      var o = di();
      if (o !== Jt)
        return o;
      var s = R1();
      return s;
    }
    function GR(e) {
      var t = e.mode;
      return (t & Nt) === Ve ? nt : qv();
    }
    function Qr(e, t, a, i) {
      gw(), ob && g("useInsertionEffect must not schedule updates."), QS && ($m = !0), wu(e, a, i), (Gt & pa) !== J && e === Ga ? Cw(t) : (_a && Ms(e, t, a), bw(t), e === Ga && ((Gt & pa) === Ir && (Wp = bt(Wp, a)), Wr === Ip && Xu(e, Yr)), gi(e, i), a === nt && Gt === Ir && (t.mode & Nt) === Ve && // Treat `act` as if it's inside `batchedUpdates`, even in legacy mode.
      !Al.isBatchingLegacy && (Gp(), o0()));
    }
    function qR(e, t, a) {
      var i = e.current;
      i.lanes = t, wu(e, t, a), gi(e, a);
    }
    function KR(e) {
      return (
        // TODO: Remove outdated deferRenderPhaseUpdateToNextBatch experiment. We
        // decided not to enable it.
        (Gt & pa) !== Ir
      );
    }
    function gi(e, t) {
      var a = e.callbackNode;
      nf(e, t);
      var i = tf(e, e === Ga ? Yr : J);
      if (i === J) {
        a !== null && Eb(a), e.callbackNode = null, e.callbackPriority = Jt;
        return;
      }
      var o = Zl(i), s = e.callbackPriority;
      if (s === o && // Special case related to `act`. If the currently scheduled task is a
      // Scheduler task, rather than an `act` task, cancel it and re-scheduled
      // on the `act` queue.
      !(Al.current !== null && a !== ex)) {
        a == null && s !== nt && g("Expected scheduled callback to exist. This error is likely caused by a bug in React. Please file an issue.");
        return;
      }
      a != null && Eb(a);
      var f;
      if (o === nt)
        e.tag === Hu ? (Al.isBatchingLegacy !== null && (Al.didScheduleLegacyUpdate = !0), __(cb.bind(null, e))) : l0(cb.bind(null, e)), Al.current !== null ? Al.current.push(Pu) : k1(function() {
          (Gt & (pa | il)) === Ir && Pu();
        }), f = null;
      else {
        var p;
        switch (nh(i)) {
          case na:
            p = ys;
            break;
          case qi:
            p = ql;
            break;
          case ci:
            p = Sl;
            break;
          case fi:
            p = Oo;
            break;
          default:
            p = Sl;
            break;
        }
        f = tx(p, ub.bind(null, e));
      }
      e.callbackPriority = o, e.callbackNode = f;
    }
    function ub(e, t) {
      if (vT(), Xp = Tn, Im = J, (Gt & (pa | il)) !== Ir)
        throw new Error("Should not already be working.");
      var a = e.callbackNode, i = lu();
      if (i && e.callbackNode !== a)
        return null;
      var o = tf(e, e === Ga ? Yr : J);
      if (o === J)
        return null;
      var s = !af(e, o) && !Gv(e, o) && !t, f = s ? lw(e, o) : Qm(e, o);
      if (f !== ru) {
        if (f === sc) {
          var p = rf(e);
          p !== J && (o = p, f = GS(e, p));
        }
        if (f === Bp) {
          var v = Yp;
          throw fc(e, J), Xu(e, o), gi(e, xr()), v;
        }
        if (f === PS)
          Xu(e, o);
        else {
          var y = !af(e, o), x = e.current.alternate;
          if (y && !JR(x)) {
            if (f = Qm(e, o), f === sc) {
              var O = rf(e);
              O !== J && (o = O, f = GS(e, O));
            }
            if (f === Bp) {
              var D = Yp;
              throw fc(e, J), Xu(e, o), gi(e, xr()), D;
            }
          }
          e.finishedWork = x, e.finishedLanes = o, XR(e, f, o);
        }
      }
      return gi(e, xr()), e.callbackNode === a ? ub.bind(null, e) : null;
    }
    function GS(e, t) {
      var a = Qp;
      if (uf(e)) {
        var i = fc(e, t);
        i.flags |= qr, y_(e.containerInfo);
      }
      var o = Qm(e, t);
      if (o !== sc) {
        var s = yi;
        yi = a, s !== null && sb(s);
      }
      return o;
    }
    function sb(e) {
      yi === null ? yi = e : yi.push.apply(yi, e);
    }
    function XR(e, t, a) {
      switch (t) {
        case ru:
        case Bp:
          throw new Error("Root did not complete. This is a bug in React.");
        // Flow knows about invariant, so it complains if I add a break
        // statement, but eslint doesn't know about invariant, so it complains
        // if I do. eslint-disable-next-line no-fallthrough
        case sc: {
          dc(e, yi, au);
          break;
        }
        case Fm: {
          if (Xu(e, a), $o(a) && // do not delay if we're inside an act() scope
          !_b()) {
            var i = $S + ab - xr();
            if (i > 10) {
              var o = tf(e, J);
              if (o !== J)
                break;
              var s = e.suspendedLanes;
              if (!Bo(s, a)) {
                qa(), lf(e, s);
                break;
              }
              e.timeoutHandle = Yy(dc.bind(null, e, yi, au), i);
              break;
            }
          }
          dc(e, yi, au);
          break;
        }
        case Ip: {
          if (Xu(e, a), Ud(a))
            break;
          if (!_b()) {
            var f = Ni(e, a), p = f, v = xr() - p, y = yw(v) - v;
            if (y > 10) {
              e.timeoutHandle = Yy(dc.bind(null, e, yi, au), y);
              break;
            }
          }
          dc(e, yi, au);
          break;
        }
        case rb: {
          dc(e, yi, au);
          break;
        }
        default:
          throw new Error("Unknown root exit status.");
      }
    }
    function JR(e) {
      for (var t = e; ; ) {
        if (t.flags & bu) {
          var a = t.updateQueue;
          if (a !== null) {
            var i = a.stores;
            if (i !== null)
              for (var o = 0; o < i.length; o++) {
                var s = i[o], f = s.getSnapshot, p = s.value;
                try {
                  if (!te(f(), p))
                    return !1;
                } catch {
                  return !1;
                }
              }
          }
        }
        var v = t.child;
        if (t.subtreeFlags & bu && v !== null) {
          v.return = t, t = v;
          continue;
        }
        if (t === e)
          return !0;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e)
            return !0;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
      return !0;
    }
    function Xu(e, t) {
      t = js(t, Pm), t = js(t, Wp), Jv(e, t);
    }
    function cb(e) {
      if (hT(), (Gt & (pa | il)) !== Ir)
        throw new Error("Should not already be working.");
      lu();
      var t = tf(e, J);
      if (!Ra(t, nt))
        return gi(e, xr()), null;
      var a = Qm(e, t);
      if (e.tag !== Hu && a === sc) {
        var i = rf(e);
        i !== J && (t = i, a = GS(e, i));
      }
      if (a === Bp) {
        var o = Yp;
        throw fc(e, J), Xu(e, t), gi(e, xr()), o;
      }
      if (a === PS)
        throw new Error("Root did not complete. This is a bug in React.");
      var s = e.current.alternate;
      return e.finishedWork = s, e.finishedLanes = t, dc(e, yi, au), gi(e, xr()), null;
    }
    function ZR(e, t) {
      t !== J && (of(e, bt(t, nt)), gi(e, xr()), (Gt & (pa | il)) === Ir && (Gp(), Pu()));
    }
    function qS(e, t) {
      var a = Gt;
      Gt |= nb;
      try {
        return e(t);
      } finally {
        Gt = a, Gt === Ir && // Treat `act` as if it's inside `batchedUpdates`, even in legacy mode.
        !Al.isBatchingLegacy && (Gp(), o0());
      }
    }
    function ew(e, t, a, i, o) {
      var s = di(), f = da.transition;
      try {
        return da.transition = null, fr(na), e(t, a, i, o);
      } finally {
        fr(s), da.transition = f, Gt === Ir && Gp();
      }
    }
    function iu(e) {
      qu !== null && qu.tag === Hu && (Gt & (pa | il)) === Ir && lu();
      var t = Gt;
      Gt |= nb;
      var a = da.transition, i = di();
      try {
        return da.transition = null, fr(na), e ? e() : void 0;
      } finally {
        fr(i), da.transition = a, Gt = t, (Gt & (pa | il)) === Ir && Pu();
      }
    }
    function fb() {
      return (Gt & (pa | il)) !== Ir;
    }
    function Wm(e, t) {
      Oa(VS, mo, e), mo = bt(mo, t);
    }
    function KS(e) {
      mo = VS.current, Na(VS, e);
    }
    function fc(e, t) {
      e.finishedWork = null, e.finishedLanes = J;
      var a = e.timeoutHandle;
      if (a !== Wy && (e.timeoutHandle = Wy, w1(a)), tr !== null)
        for (var i = tr.return; i !== null; ) {
          var o = i.alternate;
          PC(o, i), i = i.return;
        }
      Ga = e;
      var s = pc(e.current, null);
      return tr = s, Yr = mo = t, Wr = ru, Yp = null, Hm = J, Wp = J, Pm = J, Qp = null, yi = null, q_(), kl.discardPendingWarnings(), s;
    }
    function db(e, t) {
      do {
        var a = tr;
        try {
          if (nm(), A0(), Nn(), HS.current = null, a === null || a.return === null) {
            Wr = Bp, Yp = t, tr = null;
            return;
          }
          if (Ue && a.mode & Zt && Om(a, !0), Je)
            if (Ia(), t !== null && typeof t == "object" && typeof t.then == "function") {
              var i = t;
              Gi(a, i, Yr);
            } else
              Ss(a, t, Yr);
          _T(e, a.return, a, t, Yr), mb(a);
        } catch (o) {
          t = o, tr === a && a !== null ? (a = a.return, tr = a) : a = tr;
          continue;
        }
        return;
      } while (!0);
    }
    function pb() {
      var e = FS.current;
      return FS.current = Rm, e === null ? Rm : e;
    }
    function vb(e) {
      FS.current = e;
    }
    function tw() {
      $S = xr();
    }
    function Jp(e) {
      Hm = bt(e, Hm);
    }
    function nw() {
      Wr === ru && (Wr = Fm);
    }
    function XS() {
      (Wr === ru || Wr === Fm || Wr === sc) && (Wr = Ip), Ga !== null && (Ns(Hm) || Ns(Wp)) && Xu(Ga, Yr);
    }
    function rw(e) {
      Wr !== Ip && (Wr = sc), Qp === null ? Qp = [e] : Qp.push(e);
    }
    function aw() {
      return Wr === ru;
    }
    function Qm(e, t) {
      var a = Gt;
      Gt |= pa;
      var i = pb();
      if (Ga !== e || Yr !== t) {
        if (_a) {
          var o = e.memoizedUpdaters;
          o.size > 0 && (Zp(e, Yr), o.clear()), Zv(e, t);
        }
        au = Bd(), fc(e, t);
      }
      zo(t);
      do
        try {
          iw();
          break;
        } catch (s) {
          db(e, s);
        }
      while (!0);
      if (nm(), Gt = a, vb(i), tr !== null)
        throw new Error("Cannot commit an incomplete root. This error is likely caused by a bug in React. Please file an issue.");
      return Uc(), Ga = null, Yr = J, Wr;
    }
    function iw() {
      for (; tr !== null; )
        hb(tr);
    }
    function lw(e, t) {
      var a = Gt;
      Gt |= pa;
      var i = pb();
      if (Ga !== e || Yr !== t) {
        if (_a) {
          var o = e.memoizedUpdaters;
          o.size > 0 && (Zp(e, Yr), o.clear()), Zv(e, t);
        }
        au = Bd(), Gp(), fc(e, t);
      }
      zo(t);
      do
        try {
          ow();
          break;
        } catch (s) {
          db(e, s);
        }
      while (!0);
      return nm(), vb(i), Gt = a, tr !== null ? (Iv(), ru) : (Uc(), Ga = null, Yr = J, Wr);
    }
    function ow() {
      for (; tr !== null && !bd(); )
        hb(tr);
    }
    function hb(e) {
      var t = e.alternate;
      Sn(e);
      var a;
      (e.mode & Zt) !== Ve ? (eS(e), a = JS(t, e, mo), Om(e, !0)) : a = JS(t, e, mo), Nn(), e.memoizedProps = e.pendingProps, a === null ? mb(e) : tr = a, HS.current = null;
    }
    function mb(e) {
      var t = e;
      do {
        var a = t.alternate, i = t.return;
        if ((t.flags & ms) === Pe) {
          Sn(t);
          var o = void 0;
          if ((t.mode & Zt) === Ve ? o = HC(a, t, mo) : (eS(t), o = HC(a, t, mo), Om(t, !1)), Nn(), o !== null) {
            tr = o;
            return;
          }
        } else {
          var s = nR(a, t);
          if (s !== null) {
            s.flags &= Fv, tr = s;
            return;
          }
          if ((t.mode & Zt) !== Ve) {
            Om(t, !1);
            for (var f = t.actualDuration, p = t.child; p !== null; )
              f += p.actualDuration, p = p.sibling;
            t.actualDuration = f;
          }
          if (i !== null)
            i.flags |= ms, i.subtreeFlags = Pe, i.deletions = null;
          else {
            Wr = PS, tr = null;
            return;
          }
        }
        var v = t.sibling;
        if (v !== null) {
          tr = v;
          return;
        }
        t = i, tr = t;
      } while (t !== null);
      Wr === ru && (Wr = rb);
    }
    function dc(e, t, a) {
      var i = di(), o = da.transition;
      try {
        da.transition = null, fr(na), uw(e, t, a, i);
      } finally {
        da.transition = o, fr(i);
      }
      return null;
    }
    function uw(e, t, a, i) {
      do
        lu();
      while (qu !== null);
      if (Sw(), (Gt & (pa | il)) !== Ir)
        throw new Error("Should not already be working.");
      var o = e.finishedWork, s = e.finishedLanes;
      if (kd(s), o === null)
        return Dd(), null;
      if (s === J && g("root.finishedLanes should not be empty during a commit. This is a bug in React."), e.finishedWork = null, e.finishedLanes = J, o === e.current)
        throw new Error("Cannot commit the same tree as before. This error is likely caused by a bug in React. Please file an issue.");
      e.callbackNode = null, e.callbackPriority = Jt;
      var f = bt(o.lanes, o.childLanes);
      Vd(e, f), e === Ga && (Ga = null, tr = null, Yr = J), ((o.subtreeFlags & gl) !== Pe || (o.flags & gl) !== Pe) && (cc || (cc = !0, YS = a, tx(Sl, function() {
        return lu(), null;
      })));
      var p = (o.subtreeFlags & (Wl | Ql | Gl | gl)) !== Pe, v = (o.flags & (Wl | Ql | Gl | gl)) !== Pe;
      if (p || v) {
        var y = da.transition;
        da.transition = null;
        var x = di();
        fr(na);
        var O = Gt;
        Gt |= il, HS.current = null, oR(e, o), oC(), CR(e, o, s), x1(e.containerInfo), e.current = o, xs(s), bR(o, e, s), Cs(), Ed(), Gt = O, fr(x), da.transition = y;
      } else
        e.current = o, oC();
      var D = cc;
      if (cc ? (cc = !1, qu = e, qp = s) : (Gf = 0, Bm = null), f = e.pendingLanes, f === J && (Qf = null), D || xb(e.current, !1), Td(o.stateNode, i), _a && e.memoizedUpdaters.clear(), VR(), gi(e, xr()), t !== null)
        for (var H = e.onRecoverableError, $ = 0; $ < t.length; $++) {
          var Y = t[$], ye = Y.stack, Ie = Y.digest;
          H(Y.value, {
            componentStack: ye,
            digest: Ie
          });
        }
      if (Vm) {
        Vm = !1;
        var Ae = BS;
        throw BS = null, Ae;
      }
      return Ra(qp, nt) && e.tag !== Hu && lu(), f = e.pendingLanes, Ra(f, nt) ? (pT(), e === WS ? Kp++ : (Kp = 0, WS = e)) : Kp = 0, Pu(), Dd(), null;
    }
    function lu() {
      if (qu !== null) {
        var e = nh(qp), t = As(ci, e), a = da.transition, i = di();
        try {
          return da.transition = null, fr(t), cw();
        } finally {
          fr(i), da.transition = a;
        }
      }
      return !1;
    }
    function sw(e) {
      IS.push(e), cc || (cc = !0, tx(Sl, function() {
        return lu(), null;
      }));
    }
    function cw() {
      if (qu === null)
        return !1;
      var e = YS;
      YS = null;
      var t = qu, a = qp;
      if (qu = null, qp = J, (Gt & (pa | il)) !== Ir)
        throw new Error("Cannot flush passive effects while already rendering.");
      QS = !0, $m = !1, Mo(a);
      var i = Gt;
      Gt |= il, DR(t.current), TR(t, t.current, a, e);
      {
        var o = IS;
        IS = [];
        for (var s = 0; s < o.length; s++) {
          var f = o[s];
          fR(t, f);
        }
      }
      jd(), xb(t.current, !0), Gt = i, Pu(), $m ? t === Bm ? Gf++ : (Gf = 0, Bm = t) : Gf = 0, QS = !1, $m = !1, Rd(t);
      {
        var p = t.current.stateNode;
        p.effectDuration = 0, p.passiveEffectDuration = 0;
      }
      return !0;
    }
    function yb(e) {
      return Qf !== null && Qf.has(e);
    }
    function fw(e) {
      Qf === null ? Qf = /* @__PURE__ */ new Set([e]) : Qf.add(e);
    }
    function dw(e) {
      Vm || (Vm = !0, BS = e);
    }
    var pw = dw;
    function gb(e, t, a) {
      var i = oc(a, t), o = hC(e, i, nt), s = $u(e, o, nt), f = qa();
      s !== null && (wu(s, nt, f), gi(s, f));
    }
    function On(e, t, a) {
      if (aR(a), ev(!1), e.tag === ne) {
        gb(e, e, a);
        return;
      }
      var i = null;
      for (i = t; i !== null; ) {
        if (i.tag === ne) {
          gb(i, e, a);
          return;
        } else if (i.tag === fe) {
          var o = i.type, s = i.stateNode;
          if (typeof o.getDerivedStateFromError == "function" || typeof s.componentDidCatch == "function" && !yb(s)) {
            var f = oc(a, e), p = gS(i, f, nt), v = $u(i, p, nt), y = qa();
            v !== null && (wu(v, nt, y), gi(v, y));
            return;
          }
        }
        i = i.return;
      }
      g(`Internal React error: Attempted to capture a commit phase error inside a detached tree. This indicates a bug in React. Likely causes include deleting the same fiber more than once, committing an already-finished tree, or an inconsistent return pointer.

Error message:

%s`, a);
    }
    function vw(e, t, a) {
      var i = e.pingCache;
      i !== null && i.delete(t);
      var o = qa();
      lf(e, a), Ew(e), Ga === e && Bo(Yr, a) && (Wr === Ip || Wr === Fm && $o(Yr) && xr() - $S < ab ? fc(e, J) : Pm = bt(Pm, a)), gi(e, o);
    }
    function Sb(e, t) {
      t === Jt && (t = GR(e));
      var a = qa(), i = hi(e, t);
      i !== null && (wu(i, t, a), gi(i, a));
    }
    function hw(e) {
      var t = e.memoizedState, a = Jt;
      t !== null && (a = t.retryLane), Sb(e, a);
    }
    function mw(e, t) {
      var a = Jt, i;
      switch (e.tag) {
        case ze:
          i = e.stateNode;
          var o = e.memoizedState;
          o !== null && (a = o.retryLane);
          break;
        case on:
          i = e.stateNode;
          break;
        default:
          throw new Error("Pinged unknown suspense boundary type. This is probably a bug in React.");
      }
      i !== null && i.delete(t), Sb(e, a);
    }
    function yw(e) {
      return e < 120 ? 120 : e < 480 ? 480 : e < 1080 ? 1080 : e < 1920 ? 1920 : e < 3e3 ? 3e3 : e < 4320 ? 4320 : IR(e / 1960) * 1960;
    }
    function gw() {
      if (Kp > WR)
        throw Kp = 0, WS = null, new Error("Maximum update depth exceeded. This can happen when a component repeatedly calls setState inside componentWillUpdate or componentDidUpdate. React limits the number of nested updates to prevent infinite loops.");
      Gf > QR && (Gf = 0, Bm = null, g("Maximum update depth exceeded. This can happen when a component calls setState inside useEffect, but useEffect either doesn't have a dependency array, or one of the dependencies changes on every render."));
    }
    function Sw() {
      kl.flushLegacyContextWarning(), kl.flushPendingUnsafeLifecycleWarnings();
    }
    function xb(e, t) {
      Sn(e), Gm(e, Yl, FR), t && Gm(e, Yi, HR), Gm(e, Yl, AR), t && Gm(e, Yi, UR), Nn();
    }
    function Gm(e, t, a) {
      for (var i = e, o = null; i !== null; ) {
        var s = i.subtreeFlags & t;
        i !== o && i.child !== null && s !== Pe ? i = i.child : ((i.flags & t) !== Pe && a(i), i.sibling !== null ? i = i.sibling : i = o = i.return);
      }
    }
    var qm = null;
    function Cb(e) {
      {
        if ((Gt & pa) !== Ir || !(e.mode & Nt))
          return;
        var t = e.tag;
        if (t !== Ge && t !== ne && t !== fe && t !== ie && t !== et && t !== st && t !== $e)
          return;
        var a = tt(e) || "ReactComponent";
        if (qm !== null) {
          if (qm.has(a))
            return;
          qm.add(a);
        } else
          qm = /* @__PURE__ */ new Set([a]);
        var i = yr;
        try {
          Sn(e), g("Can't perform a React state update on a component that hasn't mounted yet. This indicates that you have a side-effect in your render function that asynchronously later calls tries to update the component. Move this work to useEffect instead.");
        } finally {
          i ? Sn(e) : Nn();
        }
      }
    }
    var JS;
    {
      var xw = null;
      JS = function(e, t, a) {
        var i = Db(xw, t);
        try {
          return MC(e, t, a);
        } catch (s) {
          if (j_() || s !== null && typeof s == "object" && typeof s.then == "function")
            throw s;
          if (nm(), A0(), PC(e, t), Db(t, i), t.mode & Zt && eS(t), Il(null, MC, null, e, t, a), ml()) {
            var o = hs();
            typeof o == "object" && o !== null && o._suppressLogging && typeof s == "object" && s !== null && !s._suppressLogging && (s._suppressLogging = !0);
          }
          throw s;
        }
      };
    }
    var bb = !1, ZS;
    ZS = /* @__PURE__ */ new Set();
    function Cw(e) {
      if (Fi && !cT())
        switch (e.tag) {
          case ie:
          case et:
          case $e: {
            var t = tr && tt(tr) || "Unknown", a = t;
            if (!ZS.has(a)) {
              ZS.add(a);
              var i = tt(e) || "Unknown";
              g("Cannot update a component (`%s`) while rendering a different component (`%s`). To locate the bad setState() call inside `%s`, follow the stack trace as described in https://reactjs.org/link/setstate-in-render", i, t, t);
            }
            break;
          }
          case fe: {
            bb || (g("Cannot update during an existing state transition (such as within `render`). Render methods should be a pure function of props and state."), bb = !0);
            break;
          }
        }
    }
    function Zp(e, t) {
      if (_a) {
        var a = e.memoizedUpdaters;
        a.forEach(function(i) {
          Ms(e, i, t);
        });
      }
    }
    var ex = {};
    function tx(e, t) {
      {
        var a = Al.current;
        return a !== null ? (a.push(t), ex) : Cd(e, t);
      }
    }
    function Eb(e) {
      if (e !== ex)
        return Pv(e);
    }
    function _b() {
      return Al.current !== null;
    }
    function bw(e) {
      {
        if (e.mode & Nt) {
          if (!tb())
            return;
        } else if (!BR() || Gt !== Ir || e.tag !== ie && e.tag !== et && e.tag !== $e)
          return;
        if (Al.current === null) {
          var t = yr;
          try {
            Sn(e), g(`An update to %s inside a test was not wrapped in act(...).

When testing, code that causes React state updates should be wrapped into act(...):

act(() => {
  /* fire events that update state */
});
/* assert on the output */

This ensures that you're testing the behavior the user would see in the browser. Learn more at https://reactjs.org/link/wrap-tests-with-act`, tt(e));
          } finally {
            t ? Sn(e) : Nn();
          }
        }
      }
    }
    function Ew(e) {
      e.tag !== Hu && tb() && Al.current === null && g(`A suspended resource finished loading inside a test, but the event was not wrapped in act(...).

When testing, code that resolves suspended data should be wrapped into act(...):

act(() => {
  /* finish loading suspended data */
});
/* assert on the output */

This ensures that you're testing the behavior the user would see in the browser. Learn more at https://reactjs.org/link/wrap-tests-with-act`);
    }
    function ev(e) {
      ob = e;
    }
    var ll = null, qf = null, _w = function(e) {
      ll = e;
    };
    function Kf(e) {
      {
        if (ll === null)
          return e;
        var t = ll(e);
        return t === void 0 ? e : t.current;
      }
    }
    function nx(e) {
      return Kf(e);
    }
    function rx(e) {
      {
        if (ll === null)
          return e;
        var t = ll(e);
        if (t === void 0) {
          if (e != null && typeof e.render == "function") {
            var a = Kf(e.render);
            if (e.render !== a) {
              var i = {
                $$typeof: G,
                render: a
              };
              return e.displayName !== void 0 && (i.displayName = e.displayName), i;
            }
          }
          return e;
        }
        return t.current;
      }
    }
    function Tb(e, t) {
      {
        if (ll === null)
          return !1;
        var a = e.elementType, i = t.type, o = !1, s = typeof i == "object" && i !== null ? i.$$typeof : null;
        switch (e.tag) {
          case fe: {
            typeof i == "function" && (o = !0);
            break;
          }
          case ie: {
            (typeof i == "function" || s === ot) && (o = !0);
            break;
          }
          case et: {
            (s === G || s === ot) && (o = !0);
            break;
          }
          case st:
          case $e: {
            (s === ct || s === ot) && (o = !0);
            break;
          }
          default:
            return !1;
        }
        if (o) {
          var f = ll(a);
          if (f !== void 0 && f === ll(i))
            return !0;
        }
        return !1;
      }
    }
    function Rb(e) {
      {
        if (ll === null || typeof WeakSet != "function")
          return;
        qf === null && (qf = /* @__PURE__ */ new WeakSet()), qf.add(e);
      }
    }
    var Tw = function(e, t) {
      {
        if (ll === null)
          return;
        var a = t.staleFamilies, i = t.updatedFamilies;
        lu(), iu(function() {
          ax(e.current, i, a);
        });
      }
    }, Rw = function(e, t) {
      {
        if (e.context !== Li)
          return;
        lu(), iu(function() {
          tv(t, e, null, null);
        });
      }
    };
    function ax(e, t, a) {
      {
        var i = e.alternate, o = e.child, s = e.sibling, f = e.tag, p = e.type, v = null;
        switch (f) {
          case ie:
          case $e:
          case fe:
            v = p;
            break;
          case et:
            v = p.render;
            break;
        }
        if (ll === null)
          throw new Error("Expected resolveFamily to be set during hot reload.");
        var y = !1, x = !1;
        if (v !== null) {
          var O = ll(v);
          O !== void 0 && (a.has(O) ? x = !0 : t.has(O) && (f === fe ? x = !0 : y = !0));
        }
        if (qf !== null && (qf.has(e) || i !== null && qf.has(i)) && (x = !0), x && (e._debugNeedsRemount = !0), x || y) {
          var D = hi(e, nt);
          D !== null && Qr(D, e, nt, Tn);
        }
        o !== null && !x && ax(o, t, a), s !== null && ax(s, t, a);
      }
    }
    var ww = function(e, t) {
      {
        var a = /* @__PURE__ */ new Set(), i = new Set(t.map(function(o) {
          return o.current;
        }));
        return ix(e.current, i, a), a;
      }
    };
    function ix(e, t, a) {
      {
        var i = e.child, o = e.sibling, s = e.tag, f = e.type, p = null;
        switch (s) {
          case ie:
          case $e:
          case fe:
            p = f;
            break;
          case et:
            p = f.render;
            break;
        }
        var v = !1;
        p !== null && t.has(p) && (v = !0), v ? kw(e, a) : i !== null && ix(i, t, a), o !== null && ix(o, t, a);
      }
    }
    function kw(e, t) {
      {
        var a = Dw(e, t);
        if (a)
          return;
        for (var i = e; ; ) {
          switch (i.tag) {
            case se:
              t.add(i.stateNode);
              return;
            case Te:
              t.add(i.stateNode.containerInfo);
              return;
            case ne:
              t.add(i.stateNode.containerInfo);
              return;
          }
          if (i.return === null)
            throw new Error("Expected to reach root first.");
          i = i.return;
        }
      }
    }
    function Dw(e, t) {
      for (var a = e, i = !1; ; ) {
        if (a.tag === se)
          i = !0, t.add(a.stateNode);
        else if (a.child !== null) {
          a.child.return = a, a = a.child;
          continue;
        }
        if (a === e)
          return i;
        for (; a.sibling === null; ) {
          if (a.return === null || a.return === e)
            return i;
          a = a.return;
        }
        a.sibling.return = a.return, a = a.sibling;
      }
      return !1;
    }
    var lx;
    {
      lx = !1;
      try {
        var wb = Object.preventExtensions({});
      } catch {
        lx = !0;
      }
    }
    function Nw(e, t, a, i) {
      this.tag = e, this.key = a, this.elementType = null, this.type = null, this.stateNode = null, this.return = null, this.child = null, this.sibling = null, this.index = 0, this.ref = null, this.pendingProps = t, this.memoizedProps = null, this.updateQueue = null, this.memoizedState = null, this.dependencies = null, this.mode = i, this.flags = Pe, this.subtreeFlags = Pe, this.deletions = null, this.lanes = J, this.childLanes = J, this.alternate = null, this.actualDuration = Number.NaN, this.actualStartTime = Number.NaN, this.selfBaseDuration = Number.NaN, this.treeBaseDuration = Number.NaN, this.actualDuration = 0, this.actualStartTime = -1, this.selfBaseDuration = 0, this.treeBaseDuration = 0, this._debugSource = null, this._debugOwner = null, this._debugNeedsRemount = !1, this._debugHookTypes = null, !lx && typeof Object.preventExtensions == "function" && Object.preventExtensions(this);
    }
    var Mi = function(e, t, a, i) {
      return new Nw(e, t, a, i);
    };
    function ox(e) {
      var t = e.prototype;
      return !!(t && t.isReactComponent);
    }
    function Ow(e) {
      return typeof e == "function" && !ox(e) && e.defaultProps === void 0;
    }
    function jw(e) {
      if (typeof e == "function")
        return ox(e) ? fe : ie;
      if (e != null) {
        var t = e.$$typeof;
        if (t === G)
          return et;
        if (t === ct)
          return st;
      }
      return Ge;
    }
    function pc(e, t) {
      var a = e.alternate;
      a === null ? (a = Mi(e.tag, t, e.key, e.mode), a.elementType = e.elementType, a.type = e.type, a.stateNode = e.stateNode, a._debugSource = e._debugSource, a._debugOwner = e._debugOwner, a._debugHookTypes = e._debugHookTypes, a.alternate = e, e.alternate = a) : (a.pendingProps = t, a.type = e.type, a.flags = Pe, a.subtreeFlags = Pe, a.deletions = null, a.actualDuration = 0, a.actualStartTime = -1), a.flags = e.flags & ur, a.childLanes = e.childLanes, a.lanes = e.lanes, a.child = e.child, a.memoizedProps = e.memoizedProps, a.memoizedState = e.memoizedState, a.updateQueue = e.updateQueue;
      var i = e.dependencies;
      switch (a.dependencies = i === null ? null : {
        lanes: i.lanes,
        firstContext: i.firstContext
      }, a.sibling = e.sibling, a.index = e.index, a.ref = e.ref, a.selfBaseDuration = e.selfBaseDuration, a.treeBaseDuration = e.treeBaseDuration, a._debugNeedsRemount = e._debugNeedsRemount, a.tag) {
        case Ge:
        case ie:
        case $e:
          a.type = Kf(e.type);
          break;
        case fe:
          a.type = nx(e.type);
          break;
        case et:
          a.type = rx(e.type);
          break;
      }
      return a;
    }
    function Lw(e, t) {
      e.flags &= ur | Pn;
      var a = e.alternate;
      if (a === null)
        e.childLanes = J, e.lanes = t, e.child = null, e.subtreeFlags = Pe, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null, e.selfBaseDuration = 0, e.treeBaseDuration = 0;
      else {
        e.childLanes = a.childLanes, e.lanes = a.lanes, e.child = a.child, e.subtreeFlags = Pe, e.deletions = null, e.memoizedProps = a.memoizedProps, e.memoizedState = a.memoizedState, e.updateQueue = a.updateQueue, e.type = a.type;
        var i = a.dependencies;
        e.dependencies = i === null ? null : {
          lanes: i.lanes,
          firstContext: i.firstContext
        }, e.selfBaseDuration = a.selfBaseDuration, e.treeBaseDuration = a.treeBaseDuration;
      }
      return e;
    }
    function Mw(e, t, a) {
      var i;
      return e === Wh ? (i = Nt, t === !0 && (i |= bn, i |= en)) : i = Ve, _a && (i |= Zt), Mi(ne, null, null, i);
    }
    function ux(e, t, a, i, o, s) {
      var f = Ge, p = e;
      if (typeof e == "function")
        ox(e) ? (f = fe, p = nx(p)) : p = Kf(p);
      else if (typeof e == "string")
        f = se;
      else
        e: switch (e) {
          case ha:
            return Ju(a.children, o, s, t);
          case Ua:
            f = Ze, o |= bn, (o & Nt) !== Ve && (o |= en);
            break;
          case zn:
            return zw(a, o, s, t);
          case oe:
            return Aw(a, o, s, t);
          case Ce:
            return Uw(a, o, s, t);
          case Rt:
            return kb(a, o, s, t);
          case gn:
          // eslint-disable-next-line no-fallthrough
          case kt:
          // eslint-disable-next-line no-fallthrough
          case Yt:
          // eslint-disable-next-line no-fallthrough
          case ir:
          // eslint-disable-next-line no-fallthrough
          case Tt:
          // eslint-disable-next-line no-fallthrough
          default: {
            if (typeof e == "object" && e !== null)
              switch (e.$$typeof) {
                case hr:
                  f = gt;
                  break e;
                case R:
                  f = lt;
                  break e;
                case G:
                  f = et, p = rx(p);
                  break e;
                case ct:
                  f = st;
                  break e;
                case ot:
                  f = _t, p = null;
                  break e;
              }
            var v = "";
            {
              (e === void 0 || typeof e == "object" && e !== null && Object.keys(e).length === 0) && (v += " You likely forgot to export your component from the file it's defined in, or you might have mixed up default and named imports.");
              var y = i ? tt(i) : null;
              y && (v += `

Check the render method of \`` + y + "`.");
            }
            throw new Error("Element type is invalid: expected a string (for built-in components) or a class/function (for composite components) " + ("but got: " + (e == null ? e : typeof e) + "." + v));
          }
        }
      var x = Mi(f, a, t, o);
      return x.elementType = e, x.type = p, x.lanes = s, x._debugOwner = i, x;
    }
    function sx(e, t, a) {
      var i = null;
      i = e._owner;
      var o = e.type, s = e.key, f = e.props, p = ux(o, s, f, i, t, a);
      return p._debugSource = e._source, p._debugOwner = e._owner, p;
    }
    function Ju(e, t, a, i) {
      var o = Mi(Xe, e, i, t);
      return o.lanes = a, o;
    }
    function zw(e, t, a, i) {
      typeof e.id != "string" && g('Profiler must specify an "id" of type `string` as a prop. Received the type `%s` instead.', typeof e.id);
      var o = Mi(Et, e, i, t | Zt);
      return o.elementType = zn, o.lanes = a, o.stateNode = {
        effectDuration: 0,
        passiveEffectDuration: 0
      }, o;
    }
    function Aw(e, t, a, i) {
      var o = Mi(ze, e, i, t);
      return o.elementType = oe, o.lanes = a, o;
    }
    function Uw(e, t, a, i) {
      var o = Mi(on, e, i, t);
      return o.elementType = Ce, o.lanes = a, o;
    }
    function kb(e, t, a, i) {
      var o = Mi(de, e, i, t);
      o.elementType = Rt, o.lanes = a;
      var s = {
        isHidden: !1
      };
      return o.stateNode = s, o;
    }
    function cx(e, t, a) {
      var i = Mi(Me, e, null, t);
      return i.lanes = a, i;
    }
    function Fw() {
      var e = Mi(se, null, null, Ve);
      return e.elementType = "DELETED", e;
    }
    function Hw(e) {
      var t = Mi(ln, null, null, Ve);
      return t.stateNode = e, t;
    }
    function fx(e, t, a) {
      var i = e.children !== null ? e.children : [], o = Mi(Te, i, e.key, t);
      return o.lanes = a, o.stateNode = {
        containerInfo: e.containerInfo,
        pendingChildren: null,
        // Used by persistent updates
        implementation: e.implementation
      }, o;
    }
    function Db(e, t) {
      return e === null && (e = Mi(Ge, null, null, Ve)), e.tag = t.tag, e.key = t.key, e.elementType = t.elementType, e.type = t.type, e.stateNode = t.stateNode, e.return = t.return, e.child = t.child, e.sibling = t.sibling, e.index = t.index, e.ref = t.ref, e.pendingProps = t.pendingProps, e.memoizedProps = t.memoizedProps, e.updateQueue = t.updateQueue, e.memoizedState = t.memoizedState, e.dependencies = t.dependencies, e.mode = t.mode, e.flags = t.flags, e.subtreeFlags = t.subtreeFlags, e.deletions = t.deletions, e.lanes = t.lanes, e.childLanes = t.childLanes, e.alternate = t.alternate, e.actualDuration = t.actualDuration, e.actualStartTime = t.actualStartTime, e.selfBaseDuration = t.selfBaseDuration, e.treeBaseDuration = t.treeBaseDuration, e._debugSource = t._debugSource, e._debugOwner = t._debugOwner, e._debugNeedsRemount = t._debugNeedsRemount, e._debugHookTypes = t._debugHookTypes, e;
    }
    function Pw(e, t, a, i, o) {
      this.tag = t, this.containerInfo = e, this.pendingChildren = null, this.current = null, this.pingCache = null, this.finishedWork = null, this.timeoutHandle = Wy, this.context = null, this.pendingContext = null, this.callbackNode = null, this.callbackPriority = Jt, this.eventTimes = Ls(J), this.expirationTimes = Ls(Tn), this.pendingLanes = J, this.suspendedLanes = J, this.pingedLanes = J, this.expiredLanes = J, this.mutableReadLanes = J, this.finishedLanes = J, this.entangledLanes = J, this.entanglements = Ls(J), this.identifierPrefix = i, this.onRecoverableError = o, this.mutableSourceEagerHydrationData = null, this.effectDuration = 0, this.passiveEffectDuration = 0;
      {
        this.memoizedUpdaters = /* @__PURE__ */ new Set();
        for (var s = this.pendingUpdatersLaneMap = [], f = 0; f < Ao; f++)
          s.push(/* @__PURE__ */ new Set());
      }
      switch (t) {
        case Wh:
          this._debugRootType = a ? "hydrateRoot()" : "createRoot()";
          break;
        case Hu:
          this._debugRootType = a ? "hydrate()" : "render()";
          break;
      }
    }
    function Nb(e, t, a, i, o, s, f, p, v, y) {
      var x = new Pw(e, t, a, p, v), O = Mw(t, s);
      x.current = O, O.stateNode = x;
      {
        var D = {
          element: i,
          isDehydrated: a,
          cache: null,
          // not enabled yet
          transitions: null,
          pendingSuspenseBoundaries: null
        };
        O.memoizedState = D;
      }
      return _g(O), x;
    }
    var dx = "18.3.1";
    function Vw(e, t, a) {
      var i = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : null;
      return Fn(i), {
        // This tag allow us to uniquely identify this as a React Portal
        $$typeof: ar,
        key: i == null ? null : "" + i,
        children: e,
        containerInfo: t,
        implementation: a
      };
    }
    var px, vx;
    px = !1, vx = {};
    function Ob(e) {
      if (!e)
        return Li;
      var t = Cu(e), a = E_(t);
      if (t.tag === fe) {
        var i = t.type;
        if (uo(i))
          return a0(t, i, a);
      }
      return a;
    }
    function $w(e, t) {
      {
        var a = Cu(e);
        if (a === void 0) {
          if (typeof e.render == "function")
            throw new Error("Unable to find node on an unmounted component.");
          var i = Object.keys(e).join(",");
          throw new Error("Argument appears to not be a ReactComponent. Keys: " + i);
        }
        var o = ba(a);
        if (o === null)
          return null;
        if (o.mode & bn) {
          var s = tt(a) || "Component";
          if (!vx[s]) {
            vx[s] = !0;
            var f = yr;
            try {
              Sn(o), a.mode & bn ? g("%s is deprecated in StrictMode. %s was passed an instance of %s which is inside StrictMode. Instead, add a ref directly to the element you want to reference. Learn more about using refs safely here: https://reactjs.org/link/strict-mode-find-node", t, t, s) : g("%s is deprecated in StrictMode. %s was passed an instance of %s which renders StrictMode children. Instead, add a ref directly to the element you want to reference. Learn more about using refs safely here: https://reactjs.org/link/strict-mode-find-node", t, t, s);
            } finally {
              f ? Sn(f) : Nn();
            }
          }
        }
        return o.stateNode;
      }
    }
    function jb(e, t, a, i, o, s, f, p) {
      var v = !1, y = null;
      return Nb(e, t, v, y, a, i, o, s, f);
    }
    function Lb(e, t, a, i, o, s, f, p, v, y) {
      var x = !0, O = Nb(a, i, x, e, o, s, f, p, v);
      O.context = Ob(null);
      var D = O.current, H = qa(), $ = Ku(D), Y = tu(H, $);
      return Y.callback = t ?? null, $u(D, Y, $), qR(O, $, H), O;
    }
    function tv(e, t, a, i) {
      _d(t, e);
      var o = t.current, s = qa(), f = Ku(o);
      $n(f);
      var p = Ob(a);
      t.context === null ? t.context = p : t.pendingContext = p, Fi && yr !== null && !px && (px = !0, g(`Render methods should be a pure function of props and state; triggering nested component updates from render is not allowed. If necessary, trigger nested updates in componentDidUpdate.

Check the render method of %s.`, tt(yr) || "Unknown"));
      var v = tu(s, f);
      v.payload = {
        element: e
      }, i = i === void 0 ? null : i, i !== null && (typeof i != "function" && g("render(...): Expected the last optional `callback` argument to be a function. Instead received: %s.", i), v.callback = i);
      var y = $u(o, v, f);
      return y !== null && (Qr(y, o, f, s), om(y, o, f)), f;
    }
    function Km(e) {
      var t = e.current;
      if (!t.child)
        return null;
      switch (t.child.tag) {
        case se:
          return t.child.stateNode;
        default:
          return t.child.stateNode;
      }
    }
    function Bw(e) {
      switch (e.tag) {
        case ne: {
          var t = e.stateNode;
          if (uf(t)) {
            var a = Wv(t);
            ZR(t, a);
          }
          break;
        }
        case ze: {
          iu(function() {
            var o = hi(e, nt);
            if (o !== null) {
              var s = qa();
              Qr(o, e, nt, s);
            }
          });
          var i = nt;
          hx(e, i);
          break;
        }
      }
    }
    function Mb(e, t) {
      var a = e.memoizedState;
      a !== null && a.dehydrated !== null && (a.retryLane = Xv(a.retryLane, t));
    }
    function hx(e, t) {
      Mb(e, t);
      var a = e.alternate;
      a && Mb(a, t);
    }
    function Iw(e) {
      if (e.tag === ze) {
        var t = ws, a = hi(e, t);
        if (a !== null) {
          var i = qa();
          Qr(a, e, t, i);
        }
        hx(e, t);
      }
    }
    function Yw(e) {
      if (e.tag === ze) {
        var t = Ku(e), a = hi(e, t);
        if (a !== null) {
          var i = qa();
          Qr(a, e, t, i);
        }
        hx(e, t);
      }
    }
    function zb(e) {
      var t = An(e);
      return t === null ? null : t.stateNode;
    }
    var Ab = function(e) {
      return null;
    };
    function Ww(e) {
      return Ab(e);
    }
    var Ub = function(e) {
      return !1;
    };
    function Qw(e) {
      return Ub(e);
    }
    var Fb = null, Hb = null, Pb = null, Vb = null, $b = null, Bb = null, Ib = null, Yb = null, Wb = null;
    {
      var Qb = function(e, t, a) {
        var i = t[a], o = Dt(e) ? e.slice() : dt({}, e);
        return a + 1 === t.length ? (Dt(o) ? o.splice(i, 1) : delete o[i], o) : (o[i] = Qb(e[i], t, a + 1), o);
      }, Gb = function(e, t) {
        return Qb(e, t, 0);
      }, qb = function(e, t, a, i) {
        var o = t[i], s = Dt(e) ? e.slice() : dt({}, e);
        if (i + 1 === t.length) {
          var f = a[i];
          s[f] = s[o], Dt(s) ? s.splice(o, 1) : delete s[o];
        } else
          s[o] = qb(
            // $FlowFixMe number or string is fine here
            e[o],
            t,
            a,
            i + 1
          );
        return s;
      }, Kb = function(e, t, a) {
        if (t.length !== a.length) {
          X("copyWithRename() expects paths of the same length");
          return;
        } else
          for (var i = 0; i < a.length - 1; i++)
            if (t[i] !== a[i]) {
              X("copyWithRename() expects paths to be the same except for the deepest key");
              return;
            }
        return qb(e, t, a, 0);
      }, Xb = function(e, t, a, i) {
        if (a >= t.length)
          return i;
        var o = t[a], s = Dt(e) ? e.slice() : dt({}, e);
        return s[o] = Xb(e[o], t, a + 1, i), s;
      }, Jb = function(e, t, a) {
        return Xb(e, t, 0, a);
      }, mx = function(e, t) {
        for (var a = e.memoizedState; a !== null && t > 0; )
          a = a.next, t--;
        return a;
      };
      Fb = function(e, t, a, i) {
        var o = mx(e, t);
        if (o !== null) {
          var s = Jb(o.memoizedState, a, i);
          o.memoizedState = s, o.baseState = s, e.memoizedProps = dt({}, e.memoizedProps);
          var f = hi(e, nt);
          f !== null && Qr(f, e, nt, Tn);
        }
      }, Hb = function(e, t, a) {
        var i = mx(e, t);
        if (i !== null) {
          var o = Gb(i.memoizedState, a);
          i.memoizedState = o, i.baseState = o, e.memoizedProps = dt({}, e.memoizedProps);
          var s = hi(e, nt);
          s !== null && Qr(s, e, nt, Tn);
        }
      }, Pb = function(e, t, a, i) {
        var o = mx(e, t);
        if (o !== null) {
          var s = Kb(o.memoizedState, a, i);
          o.memoizedState = s, o.baseState = s, e.memoizedProps = dt({}, e.memoizedProps);
          var f = hi(e, nt);
          f !== null && Qr(f, e, nt, Tn);
        }
      }, Vb = function(e, t, a) {
        e.pendingProps = Jb(e.memoizedProps, t, a), e.alternate && (e.alternate.pendingProps = e.pendingProps);
        var i = hi(e, nt);
        i !== null && Qr(i, e, nt, Tn);
      }, $b = function(e, t) {
        e.pendingProps = Gb(e.memoizedProps, t), e.alternate && (e.alternate.pendingProps = e.pendingProps);
        var a = hi(e, nt);
        a !== null && Qr(a, e, nt, Tn);
      }, Bb = function(e, t, a) {
        e.pendingProps = Kb(e.memoizedProps, t, a), e.alternate && (e.alternate.pendingProps = e.pendingProps);
        var i = hi(e, nt);
        i !== null && Qr(i, e, nt, Tn);
      }, Ib = function(e) {
        var t = hi(e, nt);
        t !== null && Qr(t, e, nt, Tn);
      }, Yb = function(e) {
        Ab = e;
      }, Wb = function(e) {
        Ub = e;
      };
    }
    function Gw(e) {
      var t = ba(e);
      return t === null ? null : t.stateNode;
    }
    function qw(e) {
      return null;
    }
    function Kw() {
      return yr;
    }
    function Xw(e) {
      var t = e.findFiberByHostInstance, a = E.ReactCurrentDispatcher;
      return _u({
        bundleType: e.bundleType,
        version: e.version,
        rendererPackageName: e.rendererPackageName,
        rendererConfig: e.rendererConfig,
        overrideHookState: Fb,
        overrideHookStateDeletePath: Hb,
        overrideHookStateRenamePath: Pb,
        overrideProps: Vb,
        overridePropsDeletePath: $b,
        overridePropsRenamePath: Bb,
        setErrorHandler: Yb,
        setSuspenseHandler: Wb,
        scheduleUpdate: Ib,
        currentDispatcherRef: a,
        findHostInstanceByFiber: Gw,
        findFiberByHostInstance: t || qw,
        // React Refresh
        findHostInstancesForRefresh: ww,
        scheduleRefresh: Tw,
        scheduleRoot: Rw,
        setRefreshHandler: _w,
        // Enables DevTools to append owner stacks to error messages in DEV mode.
        getCurrentFiber: Kw,
        // Enables DevTools to detect reconciler version rather than renderer version
        // which may not match for third party renderers.
        reconcilerVersion: dx
      });
    }
    var Zb = typeof reportError == "function" ? (
      // In modern browsers, reportError will dispatch an error event,
      // emulating an uncaught JavaScript error.
      reportError
    ) : function(e) {
      console.error(e);
    };
    function yx(e) {
      this._internalRoot = e;
    }
    Xm.prototype.render = yx.prototype.render = function(e) {
      var t = this._internalRoot;
      if (t === null)
        throw new Error("Cannot update an unmounted root.");
      {
        typeof arguments[1] == "function" ? g("render(...): does not support the second callback argument. To execute a side effect after rendering, declare it in a component body with useEffect().") : Jm(arguments[1]) ? g("You passed a container to the second argument of root.render(...). You don't need to pass it again since you already passed it to create the root.") : typeof arguments[1] < "u" && g("You passed a second argument to root.render(...) but it only accepts one argument.");
        var a = t.containerInfo;
        if (a.nodeType !== lr) {
          var i = zb(t.current);
          i && i.parentNode !== a && g("render(...): It looks like the React-rendered content of the root container was removed without using React. This is not supported and will cause errors. Instead, call root.unmount() to empty a root's container.");
        }
      }
      tv(e, t, null, null);
    }, Xm.prototype.unmount = yx.prototype.unmount = function() {
      typeof arguments[0] == "function" && g("unmount(...): does not support a callback argument. To execute a side effect after rendering, declare it in a component body with useEffect().");
      var e = this._internalRoot;
      if (e !== null) {
        this._internalRoot = null;
        var t = e.containerInfo;
        fb() && g("Attempted to synchronously unmount a root while React was already rendering. React cannot finish unmounting the root until the current render has completed, which may lead to a race condition."), iu(function() {
          tv(null, e, null, null);
        }), Zx(t);
      }
    };
    function Jw(e, t) {
      if (!Jm(e))
        throw new Error("createRoot(...): Target container is not a DOM element.");
      eE(e);
      var a = !1, i = !1, o = "", s = Zb;
      t != null && (t.hydrate ? X("hydrate through createRoot is deprecated. Use ReactDOMClient.hydrateRoot(container, <App />) instead.") : typeof t == "object" && t !== null && t.$$typeof === Rr && g(`You passed a JSX element to createRoot. You probably meant to call root.render instead. Example usage:

  let root = createRoot(domContainer);
  root.render(<App />);`), t.unstable_strictMode === !0 && (a = !0), t.identifierPrefix !== void 0 && (o = t.identifierPrefix), t.onRecoverableError !== void 0 && (s = t.onRecoverableError), t.transitionCallbacks !== void 0 && t.transitionCallbacks);
      var f = jb(e, Wh, null, a, i, o, s);
      Hh(f.current, e);
      var p = e.nodeType === lr ? e.parentNode : e;
      return op(p), new yx(f);
    }
    function Xm(e) {
      this._internalRoot = e;
    }
    function Zw(e) {
      e && oh(e);
    }
    Xm.prototype.unstable_scheduleHydration = Zw;
    function ek(e, t, a) {
      if (!Jm(e))
        throw new Error("hydrateRoot(...): Target container is not a DOM element.");
      eE(e), t === void 0 && g("Must provide initial children as second argument to hydrateRoot. Example usage: hydrateRoot(domContainer, <App />)");
      var i = a ?? null, o = a != null && a.hydratedSources || null, s = !1, f = !1, p = "", v = Zb;
      a != null && (a.unstable_strictMode === !0 && (s = !0), a.identifierPrefix !== void 0 && (p = a.identifierPrefix), a.onRecoverableError !== void 0 && (v = a.onRecoverableError));
      var y = Lb(t, null, e, Wh, i, s, f, p, v);
      if (Hh(y.current, e), op(e), o)
        for (var x = 0; x < o.length; x++) {
          var O = o[x];
          aT(y, O);
        }
      return new Xm(y);
    }
    function Jm(e) {
      return !!(e && (e.nodeType === Sa || e.nodeType === hl || e.nodeType === sd));
    }
    function nv(e) {
      return !!(e && (e.nodeType === Sa || e.nodeType === hl || e.nodeType === sd || e.nodeType === lr && e.nodeValue === " react-mount-point-unstable "));
    }
    function eE(e) {
      e.nodeType === Sa && e.tagName && e.tagName.toUpperCase() === "BODY" && g("createRoot(): Creating roots directly with document.body is discouraged, since its children are often manipulated by third-party scripts and browser extensions. This may lead to subtle reconciliation issues. Try using a container element created for your app."), gp(e) && (e._reactRootContainer ? g("You are calling ReactDOMClient.createRoot() on a container that was previously passed to ReactDOM.render(). This is not supported.") : g("You are calling ReactDOMClient.createRoot() on a container that has already been passed to createRoot() before. Instead, call root.render() on the existing root instead if you want to update it."));
    }
    var tk = E.ReactCurrentOwner, tE;
    tE = function(e) {
      if (e._reactRootContainer && e.nodeType !== lr) {
        var t = zb(e._reactRootContainer.current);
        t && t.parentNode !== e && g("render(...): It looks like the React-rendered content of this container was removed without using React. This is not supported and will cause errors. Instead, call ReactDOM.unmountComponentAtNode to empty a container.");
      }
      var a = !!e._reactRootContainer, i = gx(e), o = !!(i && Uu(i));
      o && !a && g("render(...): Replacing React-rendered children with a new root component. If you intended to update the children of this node, you should instead have the existing children update their state and render the new components instead of calling ReactDOM.render."), e.nodeType === Sa && e.tagName && e.tagName.toUpperCase() === "BODY" && g("render(): Rendering components directly into document.body is discouraged, since its children are often manipulated by third-party scripts and browser extensions. This may lead to subtle reconciliation issues. Try rendering into a container element created for your app.");
    };
    function gx(e) {
      return e ? e.nodeType === hl ? e.documentElement : e.firstChild : null;
    }
    function nE() {
    }
    function nk(e, t, a, i, o) {
      if (o) {
        if (typeof i == "function") {
          var s = i;
          i = function() {
            var D = Km(f);
            s.call(D);
          };
        }
        var f = Lb(
          t,
          i,
          e,
          Hu,
          null,
          // hydrationCallbacks
          !1,
          // isStrictMode
          !1,
          // concurrentUpdatesByDefaultOverride,
          "",
          // identifierPrefix
          nE
        );
        e._reactRootContainer = f, Hh(f.current, e);
        var p = e.nodeType === lr ? e.parentNode : e;
        return op(p), iu(), f;
      } else {
        for (var v; v = e.lastChild; )
          e.removeChild(v);
        if (typeof i == "function") {
          var y = i;
          i = function() {
            var D = Km(x);
            y.call(D);
          };
        }
        var x = jb(
          e,
          Hu,
          null,
          // hydrationCallbacks
          !1,
          // isStrictMode
          !1,
          // concurrentUpdatesByDefaultOverride,
          "",
          // identifierPrefix
          nE
        );
        e._reactRootContainer = x, Hh(x.current, e);
        var O = e.nodeType === lr ? e.parentNode : e;
        return op(O), iu(function() {
          tv(t, x, a, i);
        }), x;
      }
    }
    function rk(e, t) {
      e !== null && typeof e != "function" && g("%s(...): Expected the last optional `callback` argument to be a function. Instead received: %s.", t, e);
    }
    function Zm(e, t, a, i, o) {
      tE(a), rk(o === void 0 ? null : o, "render");
      var s = a._reactRootContainer, f;
      if (!s)
        f = nk(a, t, e, o, i);
      else {
        if (f = s, typeof o == "function") {
          var p = o;
          o = function() {
            var v = Km(f);
            p.call(v);
          };
        }
        tv(t, f, e, o);
      }
      return Km(f);
    }
    var rE = !1;
    function ak(e) {
      {
        rE || (rE = !0, g("findDOMNode is deprecated and will be removed in the next major release. Instead, add a ref directly to the element you want to reference. Learn more about using refs safely here: https://reactjs.org/link/strict-mode-find-node"));
        var t = tk.current;
        if (t !== null && t.stateNode !== null) {
          var a = t.stateNode._warnedAboutRefsInRender;
          a || g("%s is accessing findDOMNode inside its render(). render() should be a pure function of props and state. It should never access something that requires stale data from the previous render, such as refs. Move this logic to componentDidMount and componentDidUpdate instead.", zt(t.type) || "A component"), t.stateNode._warnedAboutRefsInRender = !0;
        }
      }
      return e == null ? null : e.nodeType === Sa ? e : $w(e, "findDOMNode");
    }
    function ik(e, t, a) {
      if (g("ReactDOM.hydrate is no longer supported in React 18. Use hydrateRoot instead. Until you switch to the new API, your app will behave as if it's running React 17. Learn more: https://reactjs.org/link/switch-to-createroot"), !nv(t))
        throw new Error("Target container is not a DOM element.");
      {
        var i = gp(t) && t._reactRootContainer === void 0;
        i && g("You are calling ReactDOM.hydrate() on a container that was previously passed to ReactDOMClient.createRoot(). This is not supported. Did you mean to call hydrateRoot(container, element)?");
      }
      return Zm(null, e, t, !0, a);
    }
    function lk(e, t, a) {
      if (g("ReactDOM.render is no longer supported in React 18. Use createRoot instead. Until you switch to the new API, your app will behave as if it's running React 17. Learn more: https://reactjs.org/link/switch-to-createroot"), !nv(t))
        throw new Error("Target container is not a DOM element.");
      {
        var i = gp(t) && t._reactRootContainer === void 0;
        i && g("You are calling ReactDOM.render() on a container that was previously passed to ReactDOMClient.createRoot(). This is not supported. Did you mean to call root.render(element)?");
      }
      return Zm(null, e, t, !1, a);
    }
    function ok(e, t, a, i) {
      if (g("ReactDOM.unstable_renderSubtreeIntoContainer() is no longer supported in React 18. Consider using a portal instead. Until you switch to the createRoot API, your app will behave as if it's running React 17. Learn more: https://reactjs.org/link/switch-to-createroot"), !nv(a))
        throw new Error("Target container is not a DOM element.");
      if (e == null || !hy(e))
        throw new Error("parentComponent must be a valid React Component");
      return Zm(e, t, a, !1, i);
    }
    var aE = !1;
    function uk(e) {
      if (aE || (aE = !0, g("unmountComponentAtNode is deprecated and will be removed in the next major release. Switch to the createRoot API. Learn more: https://reactjs.org/link/switch-to-createroot")), !nv(e))
        throw new Error("unmountComponentAtNode(...): Target container is not a DOM element.");
      {
        var t = gp(e) && e._reactRootContainer === void 0;
        t && g("You are calling ReactDOM.unmountComponentAtNode() on a container that was previously passed to ReactDOMClient.createRoot(). This is not supported. Did you mean to call root.unmount()?");
      }
      if (e._reactRootContainer) {
        {
          var a = gx(e), i = a && !Uu(a);
          i && g("unmountComponentAtNode(): The node you're attempting to unmount was rendered by another copy of React.");
        }
        return iu(function() {
          Zm(null, null, e, !1, function() {
            e._reactRootContainer = null, Zx(e);
          });
        }), !0;
      } else {
        {
          var o = gx(e), s = !!(o && Uu(o)), f = e.nodeType === Sa && nv(e.parentNode) && !!e.parentNode._reactRootContainer;
          s && g("unmountComponentAtNode(): The node you're attempting to unmount was rendered by React and is not a top-level container. %s", f ? "You may have accidentally passed in a React root node instead of its container." : "Instead, have the parent component update its state and rerender in order to remove this component.");
        }
        return !1;
      }
    }
    Xr(Bw), ku(Iw), rh(Yw), Fs(di), Id(eh), (typeof Map != "function" || // $FlowIssue Flow incorrectly thinks Map has no prototype
    Map.prototype == null || typeof Map.prototype.forEach != "function" || typeof Set != "function" || // $FlowIssue Flow incorrectly thinks Set has no prototype
    Set.prototype == null || typeof Set.prototype.clear != "function" || typeof Set.prototype.forEach != "function") && g("React depends on Map and Set built-in types. Make sure that you load a polyfill in older browsers. https://reactjs.org/link/react-polyfills"), _c(c1), vy(qS, ew, iu);
    function sk(e, t) {
      var a = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : null;
      if (!Jm(t))
        throw new Error("Target container is not a DOM element.");
      return Vw(e, t, null, a);
    }
    function ck(e, t, a, i) {
      return ok(e, t, a, i);
    }
    var Sx = {
      usingClientEntryPoint: !1,
      // Keep in sync with ReactTestUtils.js.
      // This is an array for better minification.
      Events: [Uu, wf, Ph, yu, Tc, qS]
    };
    function fk(e, t) {
      return Sx.usingClientEntryPoint || g('You are importing createRoot from "react-dom" which is not supported. You should instead import it from "react-dom/client".'), Jw(e, t);
    }
    function dk(e, t, a) {
      return Sx.usingClientEntryPoint || g('You are importing hydrateRoot from "react-dom" which is not supported. You should instead import it from "react-dom/client".'), ek(e, t, a);
    }
    function pk(e) {
      return fb() && g("flushSync was called from inside a lifecycle method. React cannot flush when React is already rendering. Consider moving this call to a scheduler task or micro task."), iu(e);
    }
    var vk = Xw({
      findFiberByHostInstance: Js,
      bundleType: 1,
      version: dx,
      rendererPackageName: "react-dom"
    });
    if (!vk && In && window.top === window.self && (navigator.userAgent.indexOf("Chrome") > -1 && navigator.userAgent.indexOf("Edge") === -1 || navigator.userAgent.indexOf("Firefox") > -1)) {
      var iE = window.location.protocol;
      /^(https?|file):$/.test(iE) && console.info("%cDownload the React DevTools for a better development experience: https://reactjs.org/link/react-devtools" + (iE === "file:" ? `
You might need to use a local HTTP server (instead of file://): https://reactjs.org/link/react-devtools-faq` : ""), "font-weight:bold");
    }
    xi.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Sx, xi.createPortal = sk, xi.createRoot = fk, xi.findDOMNode = ak, xi.flushSync = pk, xi.hydrate = ik, xi.hydrateRoot = dk, xi.render = lk, xi.unmountComponentAtNode = uk, xi.unstable_batchedUpdates = qS, xi.unstable_renderSubtreeIntoContainer = ck, xi.version = dx, typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(new Error());
  })()), xi;
}
var yE;
function Rk() {
  if (yE) return ny.exports;
  yE = 1;
  function b() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function")) {
      if (process.env.NODE_ENV !== "production")
        throw new Error("^_^");
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(b);
      } catch (C) {
        console.error(C);
      }
    }
  }
  return process.env.NODE_ENV === "production" ? (b(), ny.exports = _k()) : ny.exports = Tk(), ny.exports;
}
var gE;
function wk() {
  if (gE) return Jf;
  gE = 1;
  var b = Rk();
  if (process.env.NODE_ENV === "production")
    Jf.createRoot = b.createRoot, Jf.hydrateRoot = b.hydrateRoot;
  else {
    var C = b.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
    Jf.createRoot = function(E, K) {
      C.usingClientEntryPoint = !0;
      try {
        return b.createRoot(E, K);
      } finally {
        C.usingClientEntryPoint = !1;
      }
    }, Jf.hydrateRoot = function(E, K, L) {
      C.usingClientEntryPoint = !0;
      try {
        return b.hydrateRoot(E, K, L);
      } finally {
        C.usingClientEntryPoint = !1;
      }
    };
  }
  return Jf;
}
var kk = wk(), an = uv();
const Ex = {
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
}, Dk = {
  signed: { label: "签到成功", tone: "ok" },
  already: { label: "今日已签", tone: "info" },
  logged_in: { label: "保活有效", tone: "info" },
  visited: { label: "访问保活", tone: "info" },
  captcha_required: { label: "需验证码", tone: "warn" },
  cookie_expired: { label: "Cookie 失效", tone: "err" },
  cloudflare: { label: "CF 质询", tone: "warn" },
  failed: { label: "执行失败", tone: "err" },
  skipped: { label: "已跳过", tone: "neutral" }
}, Nk = [
  { label: "每日 08:00", value: "0 8 * * *" },
  { label: "每日 00:15", value: "15 0 * * *" },
  { label: "早晚 8/20 点", value: "0 8,20 * * *" }
], Ok = [
  { value: "", label: "自动（默认）" },
  { value: "application/x-www-form-urlencoded", label: "Form 表单 (x-www-form-urlencoded)" },
  { value: "application/json", label: "JSON (application/json)" }
], SE = {
  gridTemplateColumns: "minmax(0, 1.35fr) 68px minmax(0, 1fr) 28px"
};
function bx(b) {
  return String(b || "").split(/[,，]/).map((C) => C.trim()).filter(Boolean);
}
function jk(b) {
  return !b || typeof b != "object" ? "" : Object.entries(b).filter(([C, E]) => C.trim() && String(E || "").trim()).map(([C, E]) => `${C.trim()}: ${String(E).trim()}`).join(`
`);
}
function Lk(b) {
  const C = {};
  for (const E of String(b || "").split(/\r?\n/)) {
    const K = E.trim();
    if (!K) continue;
    const L = K.indexOf(":");
    if (L <= 0) continue;
    const X = K.slice(0, L).trim(), g = K.slice(L + 1).trim();
    X && g && (C[X] = g);
  }
  return Object.keys(C).length > 0 ? C : void 0;
}
function xE(b) {
  return (b || []).map((C, E) => {
    var K, L, X, g, xe, ie;
    return {
      uid: `rule-${E}-${C.site_id || C.domain || "new"}`,
      site_id: C.site_id && C.site_id > 0 ? C.site_id : void 0,
      domain: C.domain || "",
      method: C.method || "GET",
      path: C.path || "/attendance.php",
      step_mode: C.step_mode === "form" ? "form" : "direct",
      body: C.body || "",
      content_type: C.content_type || "",
      headers_text: jk(C.headers),
      success_text: (C.success_keywords || []).join(", "),
      already_text: (C.already_keywords || []).join(", "),
      fail_text: (C.fail_keywords || []).join(", "),
      ocr_flow_enabled: !!C.ocr_flow,
      ocr_code_path: ((K = C.ocr_flow) == null ? void 0 : K.code_path) || "",
      ocr_code_body: ((L = C.ocr_flow) == null ? void 0 : L.code_body) || "",
      ocr_code_field: ((X = C.ocr_flow) == null ? void 0 : X.code_field) || "",
      ocr_image_path: ((g = C.ocr_flow) == null ? void 0 : g.image_path) || "",
      ocr_submit_path: ((xe = C.ocr_flow) == null ? void 0 : xe.submit_path) || "",
      ocr_submit_body: ((ie = C.ocr_flow) == null ? void 0 : ie.submit_body) || ""
    };
  });
}
function wE(b) {
  return Array.isArray(b) ? b.map((C) => {
    const E = {
      method: (C.method || "GET").toUpperCase(),
      path: (C.path || "").trim(),
      step_mode: C.step_mode === "form" ? "form" : "direct"
    };
    if (C.site_id && C.site_id > 0 && (E.site_id = C.site_id), (C.domain || "").trim() && (E.domain = (C.domain || "").trim().toLowerCase()), (C.body || "").trim() && (E.body = C.body), (C.content_type || "").trim() && (E.content_type = (C.content_type || "").trim()), C.headers && typeof C.headers == "object") {
      const g = Object.keys(C.headers).map((xe) => xe.trim()).filter((xe) => xe && String(C.headers[xe] || "").trim()).sort();
      if (g.length > 0) {
        const xe = {};
        for (const ie of g)
          xe[ie] = String(C.headers[ie]).trim();
        E.headers = xe;
      }
    }
    const K = Array.isArray(C.success_keywords) ? C.success_keywords.map((g) => g.trim()).filter(Boolean) : [];
    K.length > 0 && (E.success_keywords = K);
    const L = Array.isArray(C.already_keywords) ? C.already_keywords.map((g) => g.trim()).filter(Boolean) : [];
    L.length > 0 && (E.already_keywords = L);
    const X = Array.isArray(C.fail_keywords) ? C.fail_keywords.map((g) => g.trim()).filter(Boolean) : [];
    if (X.length > 0 && (E.fail_keywords = X), C.ocr_flow && typeof C.ocr_flow == "object") {
      const g = C.ocr_flow, xe = {
        code_path: (g.code_path || "").trim(),
        image_path: (g.image_path || "").trim()
      };
      (g.code_body || "").trim() && (xe.code_body = g.code_body.trim()), (g.code_field || "").trim() && (xe.code_field = g.code_field.trim()), (g.submit_path || "").trim() && (xe.submit_path = g.submit_path.trim()), (g.submit_body || "").trim() && (xe.submit_body = g.submit_body.trim()), (xe.code_path || xe.image_path) && (E.ocr_flow = xe);
    }
    return E;
  }) : [];
}
function Mk(b) {
  return wE(
    b.map((C) => ({
      site_id: C.site_id && C.site_id > 0 ? C.site_id : void 0,
      domain: C.domain,
      method: C.method || "GET",
      path: C.path,
      step_mode: C.step_mode === "form" ? "form" : "direct",
      body: C.body,
      content_type: C.content_type,
      headers: Lk(C.headers_text),
      success_keywords: bx(C.success_text),
      already_keywords: bx(C.already_text),
      fail_keywords: bx(C.fail_text),
      ocr_flow: C.ocr_flow_enabled ? {
        code_path: C.ocr_code_path.trim(),
        code_body: C.ocr_code_body.trim(),
        code_field: C.ocr_code_field.trim(),
        image_path: C.ocr_image_path.trim(),
        submit_path: C.ocr_submit_path.trim(),
        submit_body: C.ocr_submit_body.trim()
      } : void 0
    }))
  );
}
function CE(b) {
  const C = {};
  if (b != null && b.site_policies && typeof b.site_policies == "object")
    for (const [E, K] of Object.entries(b.site_policies))
      K && typeof K == "object" && (C[E] = {
        signin: !!K.signin,
        login: !!K.login
      });
  return {
    ...Ex,
    ...b || {},
    ocr_enabled: !!(b != null && b.ocr_enabled),
    ocr_host: String((b == null ? void 0 : b.ocr_host) || ""),
    selected_sites: Array.isArray(b == null ? void 0 : b.selected_sites) ? [...b.selected_sites] : [],
    site_policies: C,
    custom_rules: wE(b == null ? void 0 : b.custom_rules)
  };
}
function Zu(b, C) {
  const E = String(b);
  if (C.site_policies && Object.prototype.hasOwnProperty.call(C.site_policies, E))
    return C.site_policies[E];
  const K = C.selected_sites.includes(b);
  return C.site_mode === "include" ? { signin: K, login: !1 } : C.site_mode === "exclude" ? { signin: !K, login: !1 } : { signin: !0, login: !1 };
}
function es(b) {
  return b === "signed" || b === "already" || b === "logged_in" || b === "visited";
}
function Zf(b) {
  return b === "cookie_expired" || b === "cloudflare" || b === "captcha_required" || b === "failed";
}
function zk(b) {
  return b ? b.action === "login" || b.action === "signin" ? b.action : b.status === "logged_in" || b.status === "visited" ? "login" : "signin" : "signin";
}
function Ak(b) {
  if (!b) return "—";
  const C = new Date(b);
  return Number.isNaN(C.getTime()) ? b : C.toLocaleString("zh-CN", { hour12: !1 });
}
function uu(b) {
  if (!b) return "";
  const C = new Date(b);
  return Number.isNaN(C.getTime()) ? "" : C.toLocaleTimeString("zh-CN", { hour12: !1, hour: "2-digit", minute: "2-digit" });
}
function Uk(b) {
  return b === "signin" ? "仅签到" : b === "login" ? "仅模拟登录" : "按策略全部";
}
function Fk(b) {
  return String(b || "").trim().replace(/^https?:\/\//i, "").replace(/^www\./i, "").replace(/\/.*$/, "");
}
function Hk(b) {
  const C = String(b || "").trim();
  if (!C) return "";
  const E = C.match(/([0-9]+(?:\.[0-9]+)?)/);
  return E ? `+${E[1]}` : C.startsWith("+") ? C : `+${C}`;
}
function _x(b) {
  var E;
  const C = (E = b == null ? void 0 : b.schema) == null ? void 0 : E.toLowerCase();
  return C === "sunnypt" || C === "mtorrent";
}
function Tx(b, C) {
  return C != null && C.strategy ? C.strategy.startsWith("api:") : _x(b);
}
function kE(b, C) {
  var K;
  const E = Tx(C, b);
  return b.status === "cookie_expired" && E ? {
    label: (K = b.strategy) != null && K.endsWith(":missing_key") ? "缺少 API Key" : "API Key 失效",
    tone: "err"
  } : b.status === "cookie_expired" && b.strategy === "web:missing_cookie" ? { label: "缺少 Cookie", tone: "err" } : b.status === "logged_in" && E ? { label: "API 有效", tone: "info" } : Dk[b.status] || { label: b.status, tone: "neutral" };
}
function bE(b, C, E) {
  var g;
  const K = b.site_today || C, L = b.latest_signin && b.latest_signin.signed_date === K ? b.latest_signin : void 0, X = b.latest_login && b.latest_login.signed_date === K ? b.latest_login : void 0;
  return Zf(L == null ? void 0 : L.status) || Zf(X == null ? void 0 : X.status) ? !0 : !!(((g = b.latest_signin) == null ? void 0 : g.status) === "captcha_required" && E.signin);
}
function Pk(b, C, E, K) {
  const L = b.site_today || C, X = b.latest_signin, g = b.latest_login, xe = !!(X && X.signed_date === L), ie = !!(g && g.signed_date === L), fe = [];
  X ? fe.push(`签到(${X.signed_date} ${uu(X.updated_at)}): ${X.message}`) : fe.push(`签到: ${E.signin ? "待今日执行" : "未启用"}`);
  const Ge = _x(b) ? "API 校验" : "模拟登录";
  g ? fe.push(`${Ge}(${g.signed_date} ${uu(g.updated_at)}): ${g.message}`) : fe.push(`${Ge}: ${E.login ? "待今日执行" : "未启用"}`);
  const ne = fe.join(`
`), Te = !!((X == null ? void 0 : X.status) === "captcha_required" && (xe || E.signin));
  if (b.enabled && Te) {
    if (E.signin || !E.login)
      return {
        mode: "captcha_action",
        text: "需验证 · 切保活",
        tone: "warn",
        dot: "warn",
        tooltip: ne
      };
    if (K)
      return {
        mode: "text",
        text: "已切保活 · 待保存",
        tone: "info",
        dot: "info",
        tooltip: ne
      };
  }
  const se = xe && Zf(X == null ? void 0 : X.status) && X || ie && Zf(g == null ? void 0 : g.status) && g || null;
  if (se) {
    const Me = uu(se.updated_at), Xe = kE(se, b).label, Ze = se.status === "cloudflare" || se.status === "captcha_required";
    return {
      mode: "text",
      text: Me ? `${Xe} · ${Me}` : Xe,
      tone: Ze ? "warn" : "err",
      dot: b.enabled ? Ze ? "warn" : "err" : "idle",
      tooltip: ne
    };
  }
  if (xe && es(X == null ? void 0 : X.status)) {
    const Me = uu(X == null ? void 0 : X.updated_at), Xe = Hk(X == null ? void 0 : X.bonus_text);
    let Ze;
    if (X != null && X.streak_days && X.streak_days > 0) {
      const lt = Xe || Me;
      Ze = lt ? `连签 ${X.streak_days} 天 · ${lt}` : `连签 ${X.streak_days} 天`;
    } else Xe ? Ze = `已签 · ${Xe}` : Me ? Ze = `已签 · ${Me}` : Ze = "今日已签";
    return {
      mode: "text",
      text: Ze,
      tone: "ok",
      dot: b.enabled ? "ok" : "idle",
      tooltip: ne
    };
  }
  if (ie && es(g == null ? void 0 : g.status)) {
    const Me = uu(g == null ? void 0 : g.updated_at), Xe = Tx(b, g) ? "API 有效" : "保活有效";
    return {
      mode: "text",
      text: Me ? `${Xe} · ${Me}` : Xe,
      tone: "info",
      dot: b.enabled ? "info" : "idle",
      tooltip: ne
    };
  }
  return b.enabled ? !E.signin && !E.login ? { mode: "text", text: "未启用", tone: "muted", dot: "idle", tooltip: ne } : X != null && X.streak_days && X.streak_days > 0 ? { mode: "text", text: `连签 ${X.streak_days} 天 · 待签`, tone: "muted", dot: "idle", tooltip: ne } : { mode: "text", text: "待今日执行", tone: "muted", dot: "idle", tooltip: ne } : { mode: "text", text: "站点已禁用", tone: "muted", dot: "idle", tooltip: ne };
}
function Vk({
  title: b,
  description: C,
  actions: E,
  className: K = ""
}) {
  return /* @__PURE__ */ S.jsxs("div", { className: `flex flex-wrap items-center justify-between gap-3 ${K}`, children: [
    /* @__PURE__ */ S.jsxs("div", { className: "min-w-0", children: [
      /* @__PURE__ */ S.jsx("h2", { className: "text-[13.5px] font-semibold tracking-[-0.01em] text-[var(--fg-primary)] leading-5", children: b }),
      C && /* @__PURE__ */ S.jsx("p", { className: "mt-0.5 text-xs text-[var(--fg-muted)] truncate", children: C })
    ] }),
    E && /* @__PURE__ */ S.jsx("div", { className: "flex flex-wrap items-center gap-2 shrink-0", children: E })
  ] });
}
function $k({
  padding: b = "sm",
  selected: C = !1,
  className: E = "",
  style: K,
  children: L
}) {
  const X = b === "none" ? "p-0" : b === "xs" ? "p-2.5" : b === "md" ? "p-4" : "p-3", g = C ? "is-selected" : "";
  return /* @__PURE__ */ S.jsx("div", { style: K, className: `mp-well rounded-[10px] bg-[var(--surface-recessed)] ${X} ${g} ${E}`, children: L });
}
function Bk({
  status: b,
  className: C = ""
}) {
  const E = b === "ok" ? "bg-[var(--status-ok)]" : b === "warn" ? "bg-[var(--status-warn)]" : b === "err" ? "bg-[var(--status-err)]" : b === "accent" ? "bg-[var(--accent-primary)]" : "bg-[var(--fg-muted)]";
  return /* @__PURE__ */ S.jsx("span", { className: `inline-block h-1.5 w-1.5 rounded-full shrink-0 ${E} ${C}` });
}
function Ik({
  title: b,
  description: C,
  control: E,
  disabled: K = !1,
  className: L = ""
}) {
  return /* @__PURE__ */ S.jsxs(
    "div",
    {
      className: `mp-well flex items-center justify-between gap-3 rounded-[10px] bg-[var(--surface-recessed)] px-4 py-3 min-h-[44px] ${K ? "opacity-60" : ""} ${L}`,
      children: [
        /* @__PURE__ */ S.jsxs("div", { className: "min-w-0 flex-1", children: [
          /* @__PURE__ */ S.jsx("div", { className: "text-[13px] font-medium text-[var(--fg-primary)] leading-5", children: b }),
          C && /* @__PURE__ */ S.jsx("div", { className: "mt-0.5 text-xs text-[var(--fg-muted)] leading-4", children: C })
        ] }),
        /* @__PURE__ */ S.jsx("div", { className: "shrink-0 flex items-center gap-2", children: E })
      ]
    }
  );
}
function Yk({
  selected: b = !1,
  size: C = "md",
  className: E = "",
  children: K,
  onClick: L,
  disabled: X
}) {
  const g = C === "sm" ? "h-7 px-2.5" : "h-8 px-3", xe = b ? "bg-[var(--accent-soft)] text-[var(--accent-text)] border-[var(--accent-primary)]" : "bg-[var(--tile-bg)] text-[var(--fg-secondary)] border-transparent hover:bg-[var(--tile-hover-bg)] hover:text-[var(--fg-primary)]";
  return /* @__PURE__ */ S.jsx(
    "button",
    {
      type: "button",
      "aria-pressed": b,
      disabled: X,
      onClick: L,
      className: `inline-flex items-center justify-center gap-1.5 rounded-lg border text-xs font-medium whitespace-nowrap transition-colors cursor-pointer disabled:pointer-events-none disabled:opacity-50 ${g} ${xe} ${E}`,
      children: K
    }
  );
}
function Wk({
  options: b,
  value: C,
  onValueChange: E
}) {
  return /* @__PURE__ */ S.jsx("div", { className: "mp-tab-groove inline-flex items-center gap-0.5 p-0.5 rounded-[9px] bg-[var(--surface-recessed)]", children: b.map((K) => {
    const L = K.value === C;
    return /* @__PURE__ */ S.jsxs(
      "button",
      {
        type: "button",
        onClick: () => E(K.value),
        className: `inline-flex items-center gap-1.5 h-7 px-2.5 rounded-md text-xs transition-colors cursor-pointer ${L ? "bg-[var(--bg-surface)] text-[var(--fg-primary)] font-semibold" : "text-[var(--fg-secondary)] font-medium hover:text-[var(--fg-primary)]"}`,
        children: [
          /* @__PURE__ */ S.jsx("span", { children: K.label }),
          K.badge !== void 0 && /* @__PURE__ */ S.jsx("span", { className: "mp-text-ui text-[var(--fg-muted)] tabular-nums", children: K.badge })
        ]
      },
      K.value
    );
  }) });
}
function Qk({
  visible: b,
  count: C,
  saving: E = !1,
  onSave: K,
  onDiscard: L,
  saveText: X = "保存配置",
  discardText: g = "还原"
}) {
  return b ? /* @__PURE__ */ S.jsxs("div", { className: "sticky bottom-4 z-20 mt-4 flex items-center justify-between gap-3 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-3", children: [
    /* @__PURE__ */ S.jsxs("div", { className: "flex items-center gap-2 text-[13px] font-medium text-[var(--fg-primary)]", children: [
      /* @__PURE__ */ S.jsx("span", { className: "h-1.5 w-1.5 rounded-full bg-[var(--status-warn)]" }),
      /* @__PURE__ */ S.jsx("span", { className: "tabular-nums", children: C && C > 0 ? `有 ${C} 项未保存更改` : "有未保存的策略更改" })
    ] }),
    /* @__PURE__ */ S.jsxs("div", { className: "flex items-center gap-2 shrink-0", children: [
      /* @__PURE__ */ S.jsx(
        "button",
        {
          type: "button",
          disabled: E,
          onClick: L,
          className: "h-8 px-2.5 rounded-lg text-xs font-medium text-[var(--fg-secondary)] hover:text-[var(--fg-primary)] hover:bg-[var(--tile-bg)] cursor-pointer",
          children: g
        }
      ),
      /* @__PURE__ */ S.jsx(
        "button",
        {
          type: "button",
          disabled: E,
          onClick: () => void K(),
          className: "h-8 px-2.5 rounded-lg text-xs font-medium bg-[var(--accent-primary)] text-[var(--accent-fg)] cursor-pointer",
          children: E ? "保存中..." : X
        }
      )
    ] })
  ] }) : null;
}
function EE({
  ui: b,
  label: C,
  icon: E,
  chevronIcon: K,
  variant: L = "secondary",
  size: X = "sm",
  disabled: g = !1,
  loading: xe = !1,
  items: ie
}) {
  const { Button: fe, DropdownMenu: Ge, DropdownMenuTrigger: ne, DropdownMenuContent: Te, DropdownMenuItem: se } = b, [Me, Xe] = an.useState(!1);
  return Ge && ne && Te && se ? /* @__PURE__ */ S.jsxs(Ge, { children: [
    /* @__PURE__ */ S.jsx(ne, { asChild: !0, children: /* @__PURE__ */ S.jsxs(fe, { variant: L, size: X, loading: xe, disabled: g, children: [
      E,
      /* @__PURE__ */ S.jsx("span", { children: C }),
      K
    ] }) }),
    /* @__PURE__ */ S.jsx(Te, { align: "end", children: ie.map((lt) => /* @__PURE__ */ S.jsx(
      se,
      {
        disabled: lt.disabled,
        onSelect: () => lt.onSelect(),
        className: lt.danger ? "text-[var(--status-err)]" : void 0,
        children: /* @__PURE__ */ S.jsxs("div", { className: "flex items-center gap-2 min-w-0", children: [
          lt.icon,
          /* @__PURE__ */ S.jsxs("div", { className: "min-w-0", children: [
            /* @__PURE__ */ S.jsx("div", { className: "text-xs font-medium leading-4", children: lt.label }),
            lt.hint && /* @__PURE__ */ S.jsx("div", { className: "text-[11px] text-[var(--fg-muted)] leading-4", children: lt.hint })
          ] })
        ] })
      },
      lt.key
    )) })
  ] }) : /* @__PURE__ */ S.jsxs("div", { className: "relative inline-flex", children: [
    /* @__PURE__ */ S.jsxs(
      fe,
      {
        variant: L,
        size: X,
        loading: xe,
        disabled: g,
        "aria-expanded": Me,
        onClick: () => Xe((lt) => !lt),
        children: [
          E,
          /* @__PURE__ */ S.jsx("span", { children: C }),
          K
        ]
      }
    ),
    Me && /* @__PURE__ */ S.jsx("div", { className: "absolute right-0 top-full mt-1 z-20 min-w-[180px] rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-1 space-y-0.5", children: ie.map((lt) => /* @__PURE__ */ S.jsxs(
      "button",
      {
        type: "button",
        disabled: lt.disabled,
        onClick: () => {
          Xe(!1), lt.onSelect();
        },
        className: `w-full flex items-center gap-2 rounded-md px-2.5 py-1.5 text-left text-xs transition-colors hover:bg-[var(--tile-hover-bg)] cursor-pointer disabled:opacity-50 ${lt.danger ? "text-[var(--status-err)]" : "text-[var(--fg-primary)]"}`,
        children: [
          lt.icon,
          /* @__PURE__ */ S.jsx("span", { className: "truncate", children: lt.label })
        ]
      },
      lt.key
    )) })
  ] });
}
function Gk({
  useUnsavedGuardHook: b,
  isDirty: C,
  count: E
}) {
  const { guardDialog: K } = b(C, { count: E });
  return K || null;
}
function qk({ pluginId: b = "AutoSignIn", sdk: C }) {
  var bi, fl, Ei, zr;
  const { ui: E, api: K, toast: L } = C, X = (C == null ? void 0 : C.lucide) || {}, {
    Check: g,
    KeyRound: xe,
    ChevronDown: ie,
    ChevronRight: fe,
    RefreshCw: Ge,
    Play: ne,
    ShieldAlert: Te,
    AlertTriangle: se,
    CheckCircle2: Me,
    XCircle: Xe,
    Settings: Ze,
    Plus: lt,
    Trash2: gt,
    Clock: et,
    RotateCcw: Et
  } = X, {
    Surface: ze,
    Button: st,
    Badge: $e,
    Input: _t,
    SearchInput: Xt,
    NumberInput: ln,
    Select: on,
    Textarea: Ft,
    Label: de,
    Switch: Lt,
    InlineNote: Ht,
    EmptyState: Bt,
    Skeleton: Se,
    ConfirmDialog: le,
    DangerConfirmDialog: Oe
  } = E, pe = E.SegmentedControl || Wk, j = E.SectionHeader || Vk, Q = E.Well || $k, Je = E.StatusDot || Bk, Ue = E.SettingRow || Ik, vt = E.ChoiceChip || Yk, St = E.UnsavedChangesBar || Qk, [rt, xt] = an.useState("board"), [at, un] = an.useState(!0), [In, Er] = an.useState(!1), [jn, nr] = an.useState(!1), [Yn, Ln] = an.useState(!1), [Fn, za] = an.useState(null), [jr, Qn] = an.useState(null), [Ye, Gn] = an.useState(null), [mt, sn] = an.useState(Ex), [vn, _r] = an.useState(Ex), [Tr, Lr] = an.useState([]), [Zr, ce] = an.useState(""), [je, Ct] = an.useState("all"), [Pt, hn] = an.useState("all"), [Rn, mn] = an.useState(null), [rr, yn] = an.useState(null), cn = an.useRef(null), It = `plugin/${b}/action`, qn = an.useCallback(async () => {
    var w;
    try {
      const B = await K.get(`${It}/overview`), F = B == null ? void 0 : B.data;
      if (F) {
        Gn(F);
        const we = CE(F.config);
        sn(we), _r(we), Lr(xE(we.custom_rules));
      }
    } catch (B) {
      (w = L == null ? void 0 : L.error) == null || w.call(L, (B == null ? void 0 : B.message) || "加载站点签到状态失败");
    } finally {
      un(!1);
    }
  }, [It, K, L]);
  an.useEffect(() => {
    qn();
  }, [qn]), an.useEffect(() => {
    if (typeof window > "u" || rt !== "board") return;
    const w = (B) => {
      var Ot, Mt;
      if (B.key !== "/" || B.metaKey || B.ctrlKey || B.altKey) return;
      const F = B.target, we = (Ot = F == null ? void 0 : F.tagName) == null ? void 0 : Ot.toLowerCase();
      if (we === "input" || we === "textarea" || we === "select" || F != null && F.isContentEditable) return;
      const He = (Mt = cn.current) == null ? void 0 : Mt.querySelector("input");
      He && (B.preventDefault(), He.focus());
    };
    return window.addEventListener("keydown", w), () => window.removeEventListener("keydown", w);
  }, [rt]);
  const Mn = an.useMemo(
    () => ({
      ...mt,
      custom_rules: Mk(Tr)
    }),
    [mt, Tr]
  ), Gr = an.useMemo(() => {
    let w = 0;
    const B = [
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
    for (const we of B)
      Mn[we] !== vn[we] && w++;
    JSON.stringify(Mn.selected_sites) !== JSON.stringify(vn.selected_sites) && w++;
    const F = /* @__PURE__ */ new Set([
      ...Object.keys(Mn.site_policies || {}),
      ...Object.keys(vn.site_policies || {})
    ]);
    for (const we of F) {
      const He = Number(we);
      if (!Number.isFinite(He) || He <= 0) continue;
      const Ot = Zu(He, Mn), Mt = Zu(He, vn);
      (Ot.signin !== Mt.signin || Ot.login !== Mt.login) && w++;
    }
    return JSON.stringify(Mn.custom_rules) !== JSON.stringify(vn.custom_rules) && w++, w;
  }, [Mn, vn]), Za = Gr > 0, ul = async () => {
    var w, B, F;
    Er(!0);
    try {
      const we = await K.post(`${It}/config`, Mn);
      if ((we == null ? void 0 : we.success) === !1) {
        (w = L == null ? void 0 : L.error) == null || w.call(L, (we == null ? void 0 : we.message) || "保存失败");
        return;
      }
      (B = L == null ? void 0 : L.success) == null || B.call(L, (we == null ? void 0 : we.message) || "配置已保存"), await qn();
    } catch (we) {
      (F = L == null ? void 0 : L.error) == null || F.call(L, (we == null ? void 0 : we.message) || "保存配置失败");
    } finally {
      Er(!1);
    }
  }, sl = () => {
    const w = CE(vn);
    sn(w), Lr(xE(w.custom_rules));
  }, Aa = async (w, B) => {
    var we, He, Ot, Mt, yt;
    za(B ? "force" : w);
    try {
      const We = await K.post(`${It}/run`, { mode: w, force: B });
      if ((We == null ? void 0 : We.success) === !1) {
        (we = L == null ? void 0 : L.error) == null || we.call(L, (We == null ? void 0 : We.message) || "批量任务执行失败");
        return;
      }
      const wt = We == null ? void 0 : We.data;
      if (wt) {
        const At = (wt.signed_count || 0) + (wt.already_count || 0) + (wt.logged_in_count || 0) + (wt.visited_count || 0), fn = (wt.failed_count || 0) + (wt.expired_count || 0) + (wt.captcha_count || 0), Dn = w === "signin" ? "批量签到" : w === "login" ? "批量模拟登录" : "批量任务";
        if ((wt.total_sites || 0) === 0)
          (He = L == null ? void 0 : L.info) == null || He.call(L, `${Dn}：当前没有符合条件的已启用站点`);
        else {
          const Pa = (wt.captcha_count || 0) > 0 ? `，需验证码 ${wt.captcha_count} 项` : "";
          (Ot = L == null ? void 0 : L.success) == null || Ot.call(L, `${Dn}完成：正常 ${At} 项，跳过 ${wt.skipped_count || 0} 项${Pa}，需关注 ${fn} 项`);
        }
      } else
        (Mt = L == null ? void 0 : L.success) == null || Mt.call(L, "任务已完成");
      await qn();
    } catch (We) {
      (yt = L == null ? void 0 : L.error) == null || yt.call(L, (We == null ? void 0 : We.message) || "执行批量任务失败");
    } finally {
      za(null);
    }
  }, ei = async (w, B, F) => {
    var Ot, Mt, yt, We, wt;
    const we = `${w}:${F}`;
    Qn(we);
    const He = F === "login" ? "模拟登录" : "签到";
    try {
      const At = await K.post(`${It}/site/sign`, { site_id: w, mode: F });
      if ((At == null ? void 0 : At.success) === !1) {
        (Ot = L == null ? void 0 : L.error) == null || Ot.call(L, (At == null ? void 0 : At.message) || `${B} ${He}失败`);
        return;
      }
      const fn = At == null ? void 0 : At.data;
      fn && es(fn.status) ? (Mt = L == null ? void 0 : L.success) == null || Mt.call(L, `${B}（${He}）：${fn.message}`) : fn && fn.status === "captcha_required" ? (yt = L == null ? void 0 : L.warning) == null || yt.call(L, `${B}：检测到图形验证码，建议改用「模拟登录」保活`) : (We = L == null ? void 0 : L.error) == null || We.call(L, `${B}（${He}）：${(fn == null ? void 0 : fn.message) || `${He}未成功`}`), await qn();
    } catch (At) {
      (wt = L == null ? void 0 : L.error) == null || wt.call(L, (At == null ? void 0 : At.message) || `${B} ${He}请求失败`);
    } finally {
      Qn(null);
    }
  }, Ci = async () => {
    var w, B;
    nr(!0);
    try {
      await K.post(`${It}/history/clear`, {}), (w = L == null ? void 0 : L.success) == null || w.call(L, "已清空执行历史记录"), Ln(!1), mn(null), await qn();
    } catch (F) {
      (B = L == null ? void 0 : L.error) == null || B.call(L, (F == null ? void 0 : F.message) || "清空历史失败");
    } finally {
      nr(!1);
    }
  }, Mr = (w, B) => {
    sn((F) => ({
      ...F,
      site_policies: {
        ...F.site_policies,
        [String(w)]: B
      }
    }));
  }, Rr = (w, B) => {
    sn((F) => {
      const we = Zu(w, F);
      return {
        ...F,
        site_policies: {
          ...F.site_policies,
          [String(w)]: {
            ...we,
            [B]: !we[B]
          }
        }
      };
    });
  }, ar = (w, B) => {
    var F;
    Mr(w, { signin: !1, login: !0 }), (F = L == null ? void 0 : L.info) == null || F.call(L, `已将「${B}」切换为模拟登录草稿，点击底部「保存配置」生效`);
  }, ha = (w, B) => {
    const F = w.filter((we) => we.enabled);
    F.length !== 0 && sn((we) => {
      const He = { ...we.site_policies };
      for (const Ot of F) {
        const Mt = Zu(Ot.id, we);
        He[String(Ot.id)] = B(Mt);
      }
      return { ...we, site_policies: He };
    });
  }, Ua = (w) => {
    sn((B) => {
      const F = B.selected_sites.includes(w);
      return {
        ...B,
        selected_sites: F ? B.selected_sites.filter((we) => we !== w) : [...B.selected_sites, w]
      };
    });
  }, zn = (Ye == null ? void 0 : Ye.sites) || [], hr = (Ye == null ? void 0 : Ye.today) || "", R = an.useMemo(() => {
    const w = /* @__PURE__ */ new Map();
    for (const B of zn)
      w.set(B.id, B);
    return w;
  }, [zn]), G = an.useMemo(() => {
    var Mt;
    let w = 0, B = 0, F = 0, we = 0, He = 0, Ot = 0;
    for (const yt of zn) {
      const We = Zu(yt.id, mt);
      yt.enabled && (We.signin && w++, We.login && B++);
      const wt = yt.site_today || hr, At = yt.latest_signin && yt.latest_signin.signed_date === wt ? yt.latest_signin : void 0, fn = yt.latest_login && yt.latest_login.signed_date === wt ? yt.latest_login : void 0, Dn = bE(yt, hr, We), Pa = !Dn && (es(At == null ? void 0 : At.status) || es(fn == null ? void 0 : fn.status));
      ((At == null ? void 0 : At.status) === "captcha_required" || ((Mt = yt.latest_signin) == null ? void 0 : Mt.status) === "captcha_required" && We.signin) && Ot++, Dn && F++, Pa && we++, (!yt.enabled || !We.signin && !We.login) && He++;
    }
    return {
      signinEnabled: w,
      loginEnabled: B,
      countAll: zn.length,
      countFail: F,
      countOK: we,
      countOff: He,
      countCaptcha: Ot
    };
  }, [zn, mt, hr]), oe = an.useMemo(() => {
    const w = Zr.trim().toLowerCase();
    return zn.filter((B) => {
      if (w && !B.name.toLowerCase().includes(w) && !B.domain.toLowerCase().includes(w))
        return !1;
      const F = Zu(B.id, mt), we = B.site_today || hr, He = B.latest_signin && B.latest_signin.signed_date === we ? B.latest_signin : void 0, Ot = B.latest_login && B.latest_login.signed_date === we ? B.latest_login : void 0, Mt = bE(B, hr, F), yt = !Mt && (es(He == null ? void 0 : He.status) || es(Ot == null ? void 0 : Ot.status));
      switch (je) {
        case "fail":
          return Mt;
        case "ok":
          return yt;
        case "signin":
          return B.enabled && F.signin;
        case "login":
          return B.enabled && F.login;
        case "off":
          return !B.enabled || !F.signin && !F.login;
        default:
          return !0;
      }
    });
  }, [zn, mt, je, Zr, hr]), Ce = an.useMemo(() => {
    const w = (Ye == null ? void 0 : Ye.history) || [];
    return Pt === "all" ? w : w.filter((B) => (B.failed_count || 0) + (B.expired_count || 0) + (B.captcha_count || 0) > 0);
  }, [Ye == null ? void 0 : Ye.history, Pt]), ct = an.useMemo(
    () => {
      var w;
      return [
        { value: "board", label: "签到看板" },
        { value: "config", label: "策略与规则" },
        { value: "history", label: "执行历史", badge: ((w = Ye == null ? void 0 : Ye.history) == null ? void 0 : w.length) || 0 }
      ];
    },
    [(bi = Ye == null ? void 0 : Ye.history) == null ? void 0 : bi.length]
  ), ot = [
    { value: "all", label: "全部", count: G.countAll, numTone: "default" },
    {
      value: "fail",
      label: "需关注",
      count: G.countFail,
      numTone: G.countFail > 0 ? G.countFail > G.countCaptcha ? "err" : "warn" : "default",
      title: G.countFail > 0 && G.countCaptcha > 0 ? `含需验证码 ${G.countCaptcha} 项（点击筛选）` : "筛选失败、失效或需验证码的站点"
    },
    { value: "ok", label: "今日正常", count: G.countOK, numTone: "ok" },
    { value: "signin", label: "签到", count: G.signinEnabled, numTone: "ok" },
    { value: "login", label: "模拟登录", count: G.loginEnabled, numTone: "info" },
    { value: "off", label: "未启用", count: G.countOff, numTone: "default" }
  ], kt = an.useMemo(
    () => [
      { value: "", label: "按域名手动匹配" },
      ...zn.map((w) => ({
        value: String(w.id),
        label: `${w.name} (${w.domain})`
      }))
    ],
    [zn]
  ), Tt = () => {
    Lr((w) => [
      ...w,
      {
        uid: `rule-new-${Date.now()}-${w.length}`,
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
  }, Rt = (w, B) => {
    Lr((F) => F.map((we) => we.uid === w ? { ...we, ...B } : we));
  }, gn = (w) => {
    Lr((B) => B.filter((F) => F.uid !== w));
  }, Yt = Fn !== null, ir = (w, B) => w ? w.status === "captcha_required" ? Te ? /* @__PURE__ */ S.jsx(Te, { className: "h-3.5 w-3.5 shrink-0 text-[var(--status-warn)]" }) : null : B && w.status === "cloudflare" ? se ? /* @__PURE__ */ S.jsx(se, { className: "h-3.5 w-3.5 shrink-0 text-[var(--status-warn)]" }) : null : B && Zf(w.status) ? Xe ? /* @__PURE__ */ S.jsx(Xe, { className: "h-3.5 w-3.5 shrink-0 text-[var(--status-err)]" }) : null : B && es(w.status) ? Me ? /* @__PURE__ */ S.jsx(Me, { className: "h-3.5 w-3.5 shrink-0 text-[var(--status-ok)]" }) : null : et ? /* @__PURE__ */ S.jsx(et, { className: "h-3.5 w-3.5 shrink-0 text-[var(--fg-muted)]" }) : null : et ? /* @__PURE__ */ S.jsx(et, { className: "h-3.5 w-3.5 shrink-0 text-[var(--fg-muted)]" }) : null, Fa = (w) => w === "info" ? /* @__PURE__ */ S.jsx("span", { className: "inline-block h-1.5 w-1.5 rounded-full shrink-0 bg-[var(--status-info)]" }) : /* @__PURE__ */ S.jsx(Je, { status: w }), Ha = [
    {
      key: "signin",
      label: "仅执行全部签到",
      hint: `覆盖 ${G.signinEnabled} 个已启用签到站点`,
      icon: g ? /* @__PURE__ */ S.jsx(g, { className: "h-3.5 w-3.5 text-[var(--status-ok)]" }) : null,
      disabled: at || Yt,
      onSelect: () => void Aa("signin", !1)
    },
    {
      key: "login",
      label: "仅执行全部模拟登录",
      hint: `覆盖 ${G.loginEnabled} 个已启用保活站点`,
      icon: xe ? /* @__PURE__ */ S.jsx(xe, { className: "h-3.5 w-3.5 text-[var(--status-info)]" }) : null,
      disabled: at || Yt,
      onSelect: () => void Aa("login", !1)
    },
    {
      key: "force",
      label: "强制重跑全部",
      hint: "忽略今日已完成状态，重新执行全部策略",
      icon: Et ? /* @__PURE__ */ S.jsx(Et, { className: "h-3.5 w-3.5 text-[var(--status-warn)]" }) : null,
      disabled: at || Yt,
      onSelect: () => void Aa("auto", !0)
    }
  ], ft = [
    {
      key: "select-signin",
      label: "当前筛选全选签到",
      hint: `对当前 ${oe.filter((w) => w.enabled).length} 个启用站开启自动签到`,
      icon: g ? /* @__PURE__ */ S.jsx(g, { className: "h-3.5 w-3.5 text-[var(--status-ok)]" }) : null,
      disabled: oe.length === 0,
      onSelect: () => ha(oe, (w) => ({ ...w, signin: !0 }))
    },
    {
      key: "select-login",
      label: "当前筛选全选模拟登录",
      hint: "开启模拟登录刷新活跃度，不触碰签到接口",
      icon: xe ? /* @__PURE__ */ S.jsx(xe, { className: "h-3.5 w-3.5 text-[var(--status-info)]" }) : null,
      disabled: oe.length === 0,
      onSelect: () => ha(oe, (w) => ({ ...w, login: !0 }))
    },
    {
      key: "clear-policy",
      label: "清空当前筛选策略",
      hint: "关闭签到与模拟登录定时策略（可还原恢复）",
      icon: gt ? /* @__PURE__ */ S.jsx(gt, { className: "h-3.5 w-3.5" }) : null,
      danger: !0,
      disabled: oe.length === 0,
      onSelect: () => ha(oe, () => ({ signin: !1, login: !1 }))
    }
  ], dt = (w, B) => /* @__PURE__ */ S.jsxs(
    "div",
    {
      className: "rounded-[10px] bg-[var(--bg-surface)] border border-[var(--border-subtle)] overflow-hidden min-w-0",
      children: [
        /* @__PURE__ */ S.jsxs(
          "div",
          {
            className: "grid items-center gap-1.5 px-2.5 py-1.5 bg-[var(--surface-recessed)] border-b border-[var(--border-subtle)] text-[11px] font-medium text-[var(--fg-muted)]",
            style: SE,
            children: [
              /* @__PURE__ */ S.jsx("span", { children: "站点" }),
              /* @__PURE__ */ S.jsx("span", { children: "策略" }),
              /* @__PURE__ */ S.jsx("span", { className: "text-right", children: "今日状态" }),
              /* @__PURE__ */ S.jsx("span", { className: "sr-only", children: "执行" })
            ]
          }
        ),
        /* @__PURE__ */ S.jsx("div", { children: w.map((F, we) => {
          const He = Zu(F.id, mt), Ot = Zu(F.id, vn), Mt = He.signin !== Ot.signin || He.login !== Ot.login, yt = F.site_today || hr, We = F.latest_signin, wt = F.latest_login, At = !!(We && We.signed_date === yt), fn = !!(wt && wt.signed_date === yt), Dn = Pk(F, hr, He, Mt), Pa = Fk(F.domain), ya = jr === `${F.id}:signin`, go = jr === `${F.id}:login`, ga = ya || go, Vt = jr !== null && !ga, _i = He.signin ? "signin" : He.login ? "login" : "signin", zt = _i === "login" ? wt : We, So = _i === "login" ? fn : At, mr = _x(F), tt = _i === "login" ? mr ? "API 校验" : "模拟登录" : "签到", Ui = rr === F.id, yr = Dn.tone === "ok" ? "text-[var(--status-ok)]" : Dn.tone === "info" ? "text-[var(--status-info)]" : Dn.tone === "warn" ? "text-[var(--status-warn)]" : Dn.tone === "err" ? "text-[var(--status-err)]" : "text-[var(--fg-muted)]";
          return /* @__PURE__ */ S.jsxs(
            "div",
            {
              className: we > 0 ? "border-t border-[var(--border-subtle)]" : void 0,
              children: [
                /* @__PURE__ */ S.jsxs(
                  "div",
                  {
                    className: `group grid items-center gap-1.5 px-2.5 min-h-[36px] py-1 transition-colors hover:bg-[var(--tile-bg)] ${F.enabled ? "" : "opacity-50"} ${Mt ? "bg-[var(--accent-soft)]" : ""}`,
                    style: SE,
                    children: [
                      /* @__PURE__ */ S.jsxs("div", { className: "flex items-center gap-1.5 min-w-0", children: [
                        Fa(Dn.dot),
                        /* @__PURE__ */ S.jsxs("div", { className: "flex items-baseline gap-1.5 min-w-0 flex-1", children: [
                          /* @__PURE__ */ S.jsx(
                            "span",
                            {
                              className: "text-[13px] font-medium text-[var(--fg-primary)] truncate mp-privacy shrink-0",
                              style: { maxWidth: "62%" },
                              title: F.name,
                              children: F.name
                            }
                          ),
                          Pa && /* @__PURE__ */ S.jsx(
                            "span",
                            {
                              className: "font-mono text-[11px] text-[var(--fg-muted)] truncate mp-privacy min-w-0",
                              title: F.domain,
                              children: Pa
                            }
                          )
                        ] })
                      ] }),
                      /* @__PURE__ */ S.jsxs("div", { className: "inline-flex items-center gap-1 shrink-0", children: [
                        /* @__PURE__ */ S.jsx(
                          "button",
                          {
                            type: "button",
                            disabled: !F.enabled,
                            "aria-pressed": He.signin,
                            "aria-label": `切换 ${F.name} 自动签到策略`,
                            title: He.signin ? "每日自动签到：已开启（点击关闭）" : "每日自动签到：未开启（点击开启）",
                            onClick: () => Rr(F.id, "signin"),
                            style: He.signin ? { borderColor: "color-mix(in srgb, var(--status-ok) 38%, transparent)" } : void 0,
                            className: `h-6 px-2 rounded-md border text-[11px] leading-none transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${He.signin ? "bg-[var(--status-ok-soft)] text-[var(--status-ok)] font-medium" : "bg-transparent text-[var(--fg-muted)] border-[var(--border-hairline)] hover:text-[var(--fg-primary)] hover:border-[var(--border-strong)]"}`,
                            children: "签"
                          }
                        ),
                        /* @__PURE__ */ S.jsx(
                          "button",
                          {
                            type: "button",
                            disabled: !F.enabled,
                            "aria-pressed": He.login,
                            "aria-label": mr ? `切换 ${F.name} API 连通校验策略` : `切换 ${F.name} 模拟登录策略`,
                            title: mr ? He.login ? `每日 API 连通校验（${(F.schema || "").trim().toLowerCase() === "mtorrent" ? "POST /member/profile" : "GET /profile"}，仅用 API Key）：已开启（点击关闭）` : `每日 API 连通校验（${(F.schema || "").trim().toLowerCase() === "mtorrent" ? "POST /member/profile" : "GET /profile"}，仅用 API Key）：未开启（点击开启）` : He.login ? "每日模拟登录：已开启（点击关闭）" : "每日模拟登录：未开启（点击开启）",
                            onClick: () => Rr(F.id, "login"),
                            style: He.login ? { borderColor: "color-mix(in srgb, var(--status-info) 38%, transparent)" } : void 0,
                            className: `h-6 px-2 rounded-md border text-[11px] leading-none transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${He.login ? "bg-[var(--status-info-soft)] text-[var(--status-info)] font-medium" : "bg-transparent text-[var(--fg-muted)] border-[var(--border-hairline)] hover:text-[var(--fg-primary)] hover:border-[var(--border-strong)]"}`,
                            children: "登"
                          }
                        )
                      ] }),
                      /* @__PURE__ */ S.jsx("div", { className: "flex items-center justify-end min-w-0", children: Dn.mode === "captcha_action" ? /* @__PURE__ */ S.jsx(
                        "button",
                        {
                          type: "button",
                          disabled: !F.enabled,
                          title: `${Dn.tooltip}
点击切换为「仅模拟登录保活」草稿`,
                          "aria-label": `将 ${F.name} 从签到切换为模拟登录保活`,
                          onClick: () => ar(F.id, F.name),
                          style: { borderColor: "color-mix(in srgb, var(--status-warn) 38%, transparent)" },
                          className: "h-6 px-2 rounded-md border bg-[var(--status-warn-soft)] text-[var(--status-warn)] text-[11px] font-medium leading-none whitespace-nowrap transition-colors hover:bg-[var(--tile-hover-bg)] cursor-pointer disabled:opacity-40",
                          children: Dn.text
                        }
                      ) : /* @__PURE__ */ S.jsx(
                        "button",
                        {
                          type: "button",
                          "aria-expanded": Ui,
                          title: `${Dn.tooltip}
点击展开/收起详情与分项执行`,
                          onClick: () => yn(Ui ? null : F.id),
                          className: `max-w-full text-right text-[11px] leading-4 tabular-nums truncate rounded-md px-1 py-0.5 transition-colors hover:bg-[var(--tile-hover-bg)] cursor-pointer focus-visible:outline-none ${yr}`,
                          children: Dn.text
                        }
                      ) }),
                      /* @__PURE__ */ S.jsx("div", { className: "flex items-center justify-end", children: /* @__PURE__ */ S.jsx(
                        "button",
                        {
                          type: "button",
                          disabled: !F.enabled || Yt || Vt || ga,
                          "aria-label": `立即执行 ${F.name} ${tt}`,
                          title: `立即执行 ${F.name}（${tt}）；点击状态文字可展开「仅签 / 仅登」`,
                          onClick: () => void ei(F.id, F.name, _i),
                          className: `mp-touch-target w-6 h-6 rounded-md inline-flex items-center justify-center text-[var(--fg-muted)] hover:bg-[var(--tile-hover-bg)] hover:text-[var(--fg-primary)] transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${ga ? "opacity-100" : "opacity-40 group-hover:opacity-100 group-focus-within:opacity-100 focus-visible:opacity-100"}`,
                          children: ga ? Ge && /* @__PURE__ */ S.jsx(Ge, { className: "h-3 w-3 animate-spin" }) : So && Zf(zt == null ? void 0 : zt.status) ? Et && /* @__PURE__ */ S.jsx(Et, { className: "h-3 w-3" }) : ne && /* @__PURE__ */ S.jsx(ne, { className: "h-3 w-3" })
                        }
                      ) })
                    ]
                  }
                ),
                Ui && /* @__PURE__ */ S.jsxs("div", { className: "bg-[var(--surface-recessed)] border-t border-[var(--border-subtle)] px-2.5 py-2 space-y-1.5", children: [
                  /* @__PURE__ */ S.jsxs("div", { className: "flex items-start gap-1.5 min-w-0 text-[11px] leading-4", children: [
                    /* @__PURE__ */ S.jsx("span", { className: "mt-0.5 shrink-0", children: ir(We, At) }),
                    /* @__PURE__ */ S.jsx("span", { className: "text-[var(--fg-muted)] shrink-0", children: "签到" }),
                    /* @__PURE__ */ S.jsx("span", { className: "text-[var(--fg-secondary)] break-words min-w-0 flex-1", children: We ? We.message : He.signin ? "待今日执行" : "未启用定时" }),
                    (We == null ? void 0 : We.updated_at) && /* @__PURE__ */ S.jsx("span", { className: "font-mono tabular-nums text-[var(--fg-muted)] shrink-0", children: At ? uu(We.updated_at) : `${We.signed_date} ${uu(We.updated_at)}` })
                  ] }),
                  /* @__PURE__ */ S.jsxs("div", { className: "flex items-start gap-1.5 min-w-0 text-[11px] leading-4", children: [
                    /* @__PURE__ */ S.jsx("span", { className: "mt-0.5 shrink-0", children: ir(wt, fn) }),
                    /* @__PURE__ */ S.jsx("span", { className: "text-[var(--fg-muted)] shrink-0", children: mr ? "校验" : "保活" }),
                    /* @__PURE__ */ S.jsx("span", { className: "text-[var(--fg-secondary)] break-words min-w-0 flex-1", children: wt ? wt.message : He.login ? "待今日执行" : "未启用定时" }),
                    (wt == null ? void 0 : wt.updated_at) && /* @__PURE__ */ S.jsx("span", { className: "font-mono tabular-nums text-[var(--fg-muted)] shrink-0", children: fn ? uu(wt.updated_at) : `${wt.signed_date} ${uu(wt.updated_at)}` })
                  ] }),
                  /* @__PURE__ */ S.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-[var(--border-subtle)]", children: [
                    /* @__PURE__ */ S.jsx("span", { className: "text-[11px] font-mono text-[var(--fg-muted)] truncate mp-privacy", children: F.domain }),
                    /* @__PURE__ */ S.jsxs("div", { className: "flex items-center gap-1.5 shrink-0", children: [
                      (We == null ? void 0 : We.status) === "captcha_required" && (He.signin || !He.login) && /* @__PURE__ */ S.jsx(
                        "button",
                        {
                          type: "button",
                          disabled: !F.enabled,
                          onClick: () => ar(F.id, F.name),
                          className: "h-6 px-2 rounded-md bg-[var(--status-warn-soft)] text-[var(--status-warn)] text-[11px] font-medium hover:bg-[var(--tile-hover-bg)] transition-colors cursor-pointer disabled:opacity-40",
                          children: "切保活"
                        }
                      ),
                      /* @__PURE__ */ S.jsxs(
                        "button",
                        {
                          type: "button",
                          disabled: !F.enabled || Yt || Vt || ya,
                          "aria-label": `立即执行 ${F.name} 单站签到`,
                          onClick: () => void ei(F.id, F.name, "signin"),
                          className: "inline-flex items-center gap-1 h-6 px-2 rounded-md bg-[var(--tile-bg)] text-[var(--fg-secondary)] text-[11px] font-medium hover:bg-[var(--tile-hover-bg)] hover:text-[var(--fg-primary)] transition-colors cursor-pointer disabled:opacity-40",
                          children: [
                            ne && /* @__PURE__ */ S.jsx(ne, { className: "h-3 w-3 shrink-0" }),
                            /* @__PURE__ */ S.jsx("span", { children: ya ? "签到中..." : "仅签" })
                          ]
                        }
                      ),
                      /* @__PURE__ */ S.jsxs(
                        "button",
                        {
                          type: "button",
                          disabled: !F.enabled || Yt || Vt || go,
                          "aria-label": mr ? `立即执行 ${F.name} API 连通校验` : `立即执行 ${F.name} 模拟登录`,
                          title: mr ? `立即执行只读 API 连通性校验（${(F.schema || "").trim().toLowerCase() === "mtorrent" ? "POST /member/profile" : "GET /profile"}）` : void 0,
                          onClick: () => void ei(F.id, F.name, "login"),
                          className: "inline-flex items-center gap-1 h-6 px-2 rounded-md bg-[var(--tile-bg)] text-[var(--fg-secondary)] text-[11px] font-medium hover:bg-[var(--tile-hover-bg)] hover:text-[var(--fg-primary)] transition-colors cursor-pointer disabled:opacity-40",
                          children: [
                            xe && /* @__PURE__ */ S.jsx(xe, { className: "h-3 w-3 shrink-0" }),
                            /* @__PURE__ */ S.jsx("span", { children: go ? mr ? "校验中..." : "保活中..." : mr ? "校验" : "仅登" })
                          ]
                        }
                      )
                    ] })
                  ] })
                ] })
              ]
            },
            F.id
          );
        }) })
      ]
    },
    `ops-panel-${B}`
  ), ma = Math.ceil(oe.length / 2), cl = oe.slice(0, ma), Ai = oe.slice(ma);
  return /* @__PURE__ */ S.jsxs("div", { className: "space-y-3", children: [
    /* @__PURE__ */ S.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-2", children: [
      /* @__PURE__ */ S.jsx(pe, { value: rt, onValueChange: xt, options: ct, size: "sm" }),
      /* @__PURE__ */ S.jsxs("div", { className: "flex items-center gap-1.5 shrink-0", children: [
        /* @__PURE__ */ S.jsxs(st, { variant: "secondary", size: "sm", onClick: () => void qn(), disabled: at || Yt, children: [
          Ge && /* @__PURE__ */ S.jsx(Ge, { className: "h-3.5 w-3.5" }),
          "刷新"
        ] }),
        /* @__PURE__ */ S.jsxs(
          st,
          {
            variant: "primary",
            size: "sm",
            loading: Fn === "auto",
            disabled: at || Yt && Fn !== "auto",
            onClick: () => void Aa("auto", !1),
            children: [
              ne && /* @__PURE__ */ S.jsx(ne, { className: "h-3.5 w-3.5" }),
              Fn === "auto" ? "执行中..." : "执行全部"
            ]
          }
        ),
        /* @__PURE__ */ S.jsx(
          EE,
          {
            ui: E,
            label: Fn && Fn !== "auto" ? "执行中..." : "分项",
            chevronIcon: ie ? /* @__PURE__ */ S.jsx(ie, { className: "h-3.5 w-3.5 text-[var(--fg-muted)]" }) : null,
            variant: "secondary",
            size: "sm",
            loading: Fn !== null && Fn !== "auto",
            disabled: at || Yt,
            items: Ha
          }
        )
      ] })
    ] }),
    (Ye == null ? void 0 : Ye.sites_error) && /* @__PURE__ */ S.jsxs(Ht, { tone: "warn", children: [
      "读取宿主站点列表失败（请确认已授予「读取站点脱敏列表」与「代表站点发起受控请求」权限）：",
      Ye.sites_error
    ] }),
    rt === "board" && /* @__PURE__ */ S.jsxs("div", { className: "space-y-3", children: [
      /* @__PURE__ */ S.jsx("div", { className: "flex flex-wrap items-center justify-between gap-2", children: at ? Se ? /* @__PURE__ */ S.jsx(Se, { className: "h-7 w-full" }) : /* @__PURE__ */ S.jsx("div", { className: "h-7 flex items-center text-xs text-[var(--fg-muted)]", children: "加载概览中..." }) : /* @__PURE__ */ S.jsxs(S.Fragment, { children: [
        /* @__PURE__ */ S.jsx("div", { className: "flex flex-wrap items-center gap-1 min-w-0", children: ot.map((w) => {
          const B = je === w.value, F = w.numTone === "ok" ? "text-[var(--status-ok)]" : w.numTone === "info" ? "text-[var(--status-info)]" : w.numTone === "warn" ? "text-[var(--status-warn)]" : w.numTone === "err" ? "text-[var(--status-err)]" : "text-[var(--fg-primary)]";
          return /* @__PURE__ */ S.jsxs(
            "button",
            {
              type: "button",
              title: w.title,
              "aria-pressed": B,
              onClick: () => Ct(
                w.value === "all" || B ? "all" : w.value
              ),
              className: `inline-flex items-center gap-1.5 h-7 px-2 rounded-md border text-[11px] whitespace-nowrap transition-colors cursor-pointer ${B ? "bg-[var(--tile-hover-bg)] border-[var(--border-strong)] text-[var(--fg-primary)] font-medium" : "bg-[var(--bg-surface)] border-transparent text-[var(--fg-secondary)] hover:bg-[var(--tile-bg)] hover:text-[var(--fg-primary)]"}`,
              children: [
                /* @__PURE__ */ S.jsx("span", { children: w.label }),
                /* @__PURE__ */ S.jsx("span", { className: `font-semibold tabular-nums ${F}`, children: w.count })
              ]
            },
            w.value
          );
        }) }),
        /* @__PURE__ */ S.jsxs("div", { className: "flex items-center gap-1.5 shrink-0 w-full sm:w-auto justify-end", children: [
          /* @__PURE__ */ S.jsx("div", { ref: cn, className: "flex-1 sm:w-60", children: Xt ? /* @__PURE__ */ S.jsx(
            Xt,
            {
              size: "sm",
              value: Zr,
              onValueChange: ce,
              placeholder: "搜索站名或域名 (/)"
            }
          ) : /* @__PURE__ */ S.jsx(
            _t,
            {
              value: Zr,
              onChange: (w) => ce(w.target.value),
              placeholder: "搜索站名或域名 (/)"
            }
          ) }),
          oe.length > 0 && /* @__PURE__ */ S.jsx(
            EE,
            {
              ui: E,
              label: "批量策略",
              icon: Ze ? /* @__PURE__ */ S.jsx(Ze, { className: "h-3.5 w-3.5" }) : null,
              chevronIcon: ie ? /* @__PURE__ */ S.jsx(ie, { className: "h-3.5 w-3.5 text-[var(--fg-muted)]" }) : null,
              variant: "secondary",
              size: "sm",
              items: ft
            }
          )
        ] })
      ] }) }),
      at ? /* @__PURE__ */ S.jsx("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-3", children: [0, 1].map((w) => /* @__PURE__ */ S.jsx(
        "div",
        {
          className: "rounded-[10px] bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-2.5 space-y-2",
          children: Se ? /* @__PURE__ */ S.jsxs(S.Fragment, { children: [
            /* @__PURE__ */ S.jsx(Se, { className: "h-6 w-full" }),
            /* @__PURE__ */ S.jsx(Se, { className: "h-7 w-full" }),
            /* @__PURE__ */ S.jsx(Se, { className: "h-7 w-full" }),
            /* @__PURE__ */ S.jsx(Se, { className: "h-7 w-full" }),
            /* @__PURE__ */ S.jsx(Se, { className: "h-7 w-full" }),
            /* @__PURE__ */ S.jsx(Se, { className: "h-7 w-full" })
          ] }) : /* @__PURE__ */ S.jsx("div", { className: "py-6 text-center text-xs text-[var(--fg-muted)]", children: "加载站点中..." })
        },
        `skel-col-${w}`
      )) }) : oe.length === 0 ? /* @__PURE__ */ S.jsx(ze, { padding: "md", children: /* @__PURE__ */ S.jsx(
        Bt,
        {
          title: zn.length === 0 ? "暂无私站可管理" : "没有符合筛选条件的站点",
          description: zn.length === 0 ? "请先在「站点管理」中添加并启用 PT 站点，并确保为本插件授予 site:read 与 site:fetch 权限。" : "可清空搜索词或点击上方「全部」胶囊恢复完整列表。"
        }
      ) }) : oe.length === 1 ? /* @__PURE__ */ S.jsx("div", { className: "grid grid-cols-1 gap-3", children: dt(oe, 0) }) : /* @__PURE__ */ S.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-3 items-start", children: [
        dt(cl, 0),
        Ai.length > 0 && dt(Ai, 1)
      ] })
    ] }),
    rt === "config" && /* @__PURE__ */ S.jsxs("div", { className: "space-y-3", children: [
      /* @__PURE__ */ S.jsxs(ze, { padding: "none", className: "p-3 space-y-3", children: [
        /* @__PURE__ */ S.jsx(
          j,
          {
            title: "调度与执行策略",
            description: "配置每日定时、通知与请求参数；单站「签 / 登」策略可在「签到看板」直接切换",
            actions: /* @__PURE__ */ S.jsx($e, { tone: mt.enabled ? "ok" : "neutral", children: mt.enabled ? `定时开启 · ${mt.cron}` : "定时未启用" })
          }
        ),
        /* @__PURE__ */ S.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-2", children: [
          /* @__PURE__ */ S.jsx(
            Ue,
            {
              title: "启用每日定时任务",
              description: "按下方 5 段 Cron 自动执行已勾选的签到与模拟登录",
              control: /* @__PURE__ */ S.jsx(
                Lt,
                {
                  checked: mt.enabled,
                  onCheckedChange: (w) => sn((B) => ({ ...B, enabled: w }))
                }
              )
            }
          ),
          /* @__PURE__ */ S.jsx(
            Ue,
            {
              title: "跳过今日已完成动作",
              description: "同一天内已成功签到或已模拟登录的对应动作自动跳过",
              control: /* @__PURE__ */ S.jsx(
                Lt,
                {
                  checked: mt.skip_signed_today,
                  onCheckedChange: (w) => sn((B) => ({ ...B, skip_signed_today: w }))
                }
              )
            }
          ),
          /* @__PURE__ */ S.jsx(
            Ue,
            {
              title: "推送执行汇总通知",
              description: "批量任务完成后推送签到、验证码提醒与模拟登录汇总",
              control: /* @__PURE__ */ S.jsx(
                Lt,
                {
                  checked: mt.notify,
                  onCheckedChange: (w) => sn((B) => ({ ...B, notify: w }))
                }
              )
            }
          ),
          /* @__PURE__ */ S.jsx(
            Ue,
            {
              title: "仅异常/失效时通知",
              description: "全部正常时静默，仅失败、Cookie / API Key 失效或需验证码时告警",
              control: /* @__PURE__ */ S.jsx(
                Lt,
                {
                  checked: mt.notify_on_failure_only,
                  onCheckedChange: (w) => sn((B) => ({ ...B, notify_on_failure_only: w }))
                }
              )
            }
          )
        ] }),
        /* @__PURE__ */ S.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-3", children: [
          /* @__PURE__ */ S.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ S.jsxs("div", { children: [
              /* @__PURE__ */ S.jsx(de, { children: "定时 Cron（5 段）" }),
              /* @__PURE__ */ S.jsx(
                _t,
                {
                  value: mt.cron,
                  onChange: (w) => sn((B) => ({ ...B, cron: w.target.value })),
                  placeholder: "0 8 * * *",
                  className: "font-mono"
                }
              )
            ] }),
            /* @__PURE__ */ S.jsx("div", { className: "flex flex-wrap gap-1", children: Nk.map((w) => /* @__PURE__ */ S.jsx(
              vt,
              {
                size: "sm",
                selected: mt.cron === w.value,
                onClick: () => sn((B) => ({ ...B, cron: w.value })),
                children: w.label
              },
              w.value
            )) })
          ] }),
          /* @__PURE__ */ S.jsxs("div", { children: [
            /* @__PURE__ */ S.jsx(de, { children: "未单独配置站点的默认策略" }),
            /* @__PURE__ */ S.jsx(
              on,
              {
                value: mt.site_mode,
                onValueChange: (w) => sn((B) => ({ ...B, site_mode: w })),
                options: [
                  { value: "all", label: "新站点默认启用签到" },
                  { value: "include", label: "仅下方选中站点默认签到" },
                  { value: "exclude", label: "排除下方选中站点" }
                ]
              }
            )
          ] }),
          /* @__PURE__ */ S.jsxs("div", { children: [
            /* @__PURE__ */ S.jsx(de, { children: "并发数（1–4）" }),
            /* @__PURE__ */ S.jsx(
              ln,
              {
                value: mt.concurrency,
                min: 1,
                max: 4,
                onValueChange: (w) => sn((B) => ({ ...B, concurrency: w }))
              }
            )
          ] }),
          /* @__PURE__ */ S.jsxs("div", { children: [
            /* @__PURE__ */ S.jsx(de, { children: "失败重试次数（0–3）" }),
            /* @__PURE__ */ S.jsx(
              ln,
              {
                value: mt.retry_count,
                min: 0,
                max: 3,
                onValueChange: (w) => sn((B) => ({ ...B, retry_count: w }))
              }
            )
          ] }),
          /* @__PURE__ */ S.jsxs("div", { children: [
            /* @__PURE__ */ S.jsx(de, { children: "站间最小延迟（秒）" }),
            /* @__PURE__ */ S.jsx(
              ln,
              {
                value: mt.delay_min_sec,
                min: 0,
                max: 30,
                onValueChange: (w) => sn((B) => ({ ...B, delay_min_sec: w }))
              }
            )
          ] }),
          /* @__PURE__ */ S.jsxs("div", { children: [
            /* @__PURE__ */ S.jsx(de, { children: "单站超时（5–30 秒）" }),
            /* @__PURE__ */ S.jsx(
              ln,
              {
                value: mt.timeout_sec,
                min: 5,
                max: 30,
                onValueChange: (w) => sn((B) => ({ ...B, timeout_sec: w }))
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ S.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-3 items-center", children: [
          /* @__PURE__ */ S.jsx(
            Ue,
            {
              title: "启用图形验证码 OCR",
              description: "带「OCR 验证码流程」的自定义规则遇到图形验证码时，调用 OCR 服务识别后提交",
              control: /* @__PURE__ */ S.jsx(
                Lt,
                {
                  checked: mt.ocr_enabled,
                  onCheckedChange: (w) => sn((B) => ({ ...B, ocr_enabled: w }))
                }
              )
            }
          ),
          /* @__PURE__ */ S.jsxs("div", { children: [
            /* @__PURE__ */ S.jsx(de, { children: "OCR 服务地址（moviepilot-ocr）" }),
            /* @__PURE__ */ S.jsx(
              _t,
              {
                value: mt.ocr_host,
                onChange: (w) => sn((B) => ({ ...B, ocr_host: w.target.value })),
                placeholder: "http://127.0.0.1:39899",
                className: "font-mono"
              }
            )
          ] })
        ] }),
        mt.site_mode !== "all" && /* @__PURE__ */ S.jsxs(Q, { padding: "xs", className: "space-y-1.5", children: [
          /* @__PURE__ */ S.jsxs(de, { className: "mb-0", children: [
            mt.site_mode === "include" ? "默认参与签到的站点" : "默认排除签到的站点",
            "（已选",
            " ",
            /* @__PURE__ */ S.jsx("span", { className: "tabular-nums", children: mt.selected_sites.length }),
            " 个；看板中单独切换的策略优先）"
          ] }),
          /* @__PURE__ */ S.jsx("div", { className: "flex flex-wrap gap-1.5", children: zn.map((w) => {
            const B = mt.selected_sites.includes(w.id);
            return /* @__PURE__ */ S.jsx(vt, { size: "sm", selected: B, onClick: () => Ua(w.id), children: /* @__PURE__ */ S.jsx("span", { className: "mp-privacy", children: w.name }) }, w.id);
          }) })
        ] })
      ] }),
      /* @__PURE__ */ S.jsxs(ze, { padding: "none", className: "p-3 space-y-3", children: [
        /* @__PURE__ */ S.jsx(
          j,
          {
            title: "自定义站点签到规则（可选）",
            description: "默认自动适配标准直签、两步表单、首页发现、JSON 响应与 GBK/Big5 编码；非标准端点按站补充",
            actions: /* @__PURE__ */ S.jsxs(st, { variant: "secondary", size: "sm", onClick: Tt, children: [
              lt && /* @__PURE__ */ S.jsx(lt, { className: "h-3.5 w-3.5" }),
              "新增规则"
            ] })
          }
        ),
        Tr.length === 0 ? /* @__PURE__ */ S.jsx(Ht, { tone: "neutral", children: "当前未配置自定义规则；带图形验证码或无签到入口的站点可在「签到看板」关闭「签」并开启「登」保活。" }) : /* @__PURE__ */ S.jsx("div", { className: "space-y-2", children: Tr.map((w, B) => /* @__PURE__ */ S.jsxs(Q, { padding: "xs", className: "space-y-2", children: [
          /* @__PURE__ */ S.jsxs("div", { className: "flex items-center justify-between gap-2", children: [
            /* @__PURE__ */ S.jsxs("span", { className: "text-xs font-medium text-[var(--fg-secondary)] tabular-nums", children: [
              "规则 #",
              B + 1
            ] }),
            /* @__PURE__ */ S.jsx(
              st,
              {
                variant: "ghost",
                size: "icon-xs",
                className: "mp-touch-target text-[var(--fg-muted)] hover:text-[var(--status-err)]",
                "aria-label": `删除自定义规则 #${B + 1}`,
                onClick: () => gn(w.uid),
                children: gt && /* @__PURE__ */ S.jsx(gt, { className: "h-3.5 w-3.5" })
              }
            )
          ] }),
          /* @__PURE__ */ S.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-4 gap-2", children: [
            /* @__PURE__ */ S.jsxs("div", { children: [
              /* @__PURE__ */ S.jsx(de, { children: "绑定站点" }),
              /* @__PURE__ */ S.jsx(
                on,
                {
                  value: w.site_id ? String(w.site_id) : "",
                  onValueChange: (F) => {
                    if (!F) {
                      Rt(w.uid, { site_id: void 0 });
                      return;
                    }
                    const we = Number(F), He = zn.find((Ot) => Ot.id === we);
                    Rt(w.uid, {
                      site_id: we,
                      domain: He ? He.domain : w.domain
                    });
                  },
                  options: kt
                }
              )
            ] }),
            /* @__PURE__ */ S.jsxs("div", { children: [
              /* @__PURE__ */ S.jsx(de, { children: "匹配域名" }),
              /* @__PURE__ */ S.jsx(
                _t,
                {
                  value: w.domain,
                  onChange: (F) => Rt(w.uid, { domain: F.target.value }),
                  placeholder: "site.example.com",
                  className: "font-mono mp-privacy"
                }
              )
            ] }),
            /* @__PURE__ */ S.jsxs("div", { children: [
              /* @__PURE__ */ S.jsx(de, { children: "请求模式" }),
              /* @__PURE__ */ S.jsx(
                on,
                {
                  value: w.step_mode,
                  onValueChange: (F) => Rt(w.uid, { step_mode: F === "form" ? "form" : "direct" }),
                  options: [
                    { value: "direct", label: "直接请求（GET / POST）" },
                    { value: "form", label: "两步表单（先 GET 再提交）" }
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ S.jsxs("div", { children: [
              /* @__PURE__ */ S.jsx(de, { children: "HTTP 方法" }),
              /* @__PURE__ */ S.jsx(
                on,
                {
                  value: w.method,
                  onValueChange: (F) => Rt(w.uid, { method: F }),
                  options: [
                    { value: "GET", label: "GET" },
                    { value: "POST", label: "POST" }
                  ]
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ S.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-2", children: [
            /* @__PURE__ */ S.jsxs("div", { children: [
              /* @__PURE__ */ S.jsx(de, { children: "相对签到路径（须以 / 开头）" }),
              /* @__PURE__ */ S.jsx(
                _t,
                {
                  value: w.path,
                  onChange: (F) => Rt(w.uid, { path: F.target.value }),
                  placeholder: "/attendance.php 或 /api/signin",
                  className: "font-mono"
                }
              )
            ] }),
            /* @__PURE__ */ S.jsxs("div", { children: [
              /* @__PURE__ */ S.jsx(de, { children: "Content-Type（可选）" }),
              /* @__PURE__ */ S.jsx(
                on,
                {
                  value: w.content_type,
                  onValueChange: (F) => Rt(w.uid, { content_type: F }),
                  options: Ok
                }
              )
            ] }),
            /* @__PURE__ */ S.jsxs("div", { children: [
              /* @__PURE__ */ S.jsx(de, { children: "POST Body（可选）" }),
              /* @__PURE__ */ S.jsx(
                _t,
                {
                  value: w.body,
                  onChange: (F) => Rt(w.uid, { body: F.target.value }),
                  placeholder: 'action=sign 或 {"ok":true}',
                  className: "font-mono"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ S.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-2", children: [
            /* @__PURE__ */ S.jsxs("div", { children: [
              /* @__PURE__ */ S.jsx(de, { children: "成功关键字（逗号分隔）" }),
              /* @__PURE__ */ S.jsx(
                _t,
                {
                  value: w.success_text,
                  onChange: (F) => Rt(w.uid, { success_text: F.target.value }),
                  placeholder: "签到成功, success"
                }
              )
            ] }),
            /* @__PURE__ */ S.jsxs("div", { children: [
              /* @__PURE__ */ S.jsx(de, { children: "已签关键字（逗号分隔）" }),
              /* @__PURE__ */ S.jsx(
                _t,
                {
                  value: w.already_text,
                  onChange: (F) => Rt(w.uid, { already_text: F.target.value }),
                  placeholder: "已经签到, already"
                }
              )
            ] }),
            /* @__PURE__ */ S.jsxs("div", { children: [
              /* @__PURE__ */ S.jsx(de, { children: "失败关键字（逗号分隔）" }),
              /* @__PURE__ */ S.jsx(
                _t,
                {
                  value: w.fail_text,
                  onChange: (F) => Rt(w.uid, { fail_text: F.target.value }),
                  placeholder: "签到失败, error"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ S.jsxs("div", { children: [
            /* @__PURE__ */ S.jsx(de, { children: "自定义非敏感请求头（可选，每行一条 Key: Value，自动过滤 Cookie/UA/Host/Authorization/X-API-Key）" }),
            Ft ? /* @__PURE__ */ S.jsx(
              Ft,
              {
                rows: 2,
                value: w.headers_text,
                onChange: (F) => Rt(w.uid, { headers_text: F.target.value }),
                placeholder: "X-Requested-With: XMLHttpRequest",
                className: "font-mono text-xs"
              }
            ) : /* @__PURE__ */ S.jsx(
              _t,
              {
                value: w.headers_text,
                onChange: (F) => Rt(w.uid, { headers_text: F.target.value }),
                placeholder: "X-Requested-With: XMLHttpRequest",
                className: "font-mono"
              }
            )
          ] }),
          /* @__PURE__ */ S.jsxs("div", { className: "space-y-2 border-t border-[var(--border-subtle)] pt-2", children: [
            /* @__PURE__ */ S.jsx(
              Ue,
              {
                title: "图形验证码 OCR 流程（可选）",
                description: "启用后按「取 imagehash → 下载验证码图 → OCR → 按模板提交」执行；需在上方开启「启用图形验证码 OCR」",
                control: /* @__PURE__ */ S.jsx(
                  Lt,
                  {
                    checked: w.ocr_flow_enabled,
                    onCheckedChange: (F) => Rt(w.uid, { ocr_flow_enabled: F })
                  }
                )
              }
            ),
            w.ocr_flow_enabled && /* @__PURE__ */ S.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-2", children: [
              /* @__PURE__ */ S.jsxs("div", { children: [
                /* @__PURE__ */ S.jsx(de, { children: "取 imagehash 路径（须以 / 开头）" }),
                /* @__PURE__ */ S.jsx(
                  _t,
                  {
                    value: w.ocr_code_path,
                    onChange: (F) => Rt(w.uid, { ocr_code_path: F.target.value }),
                    placeholder: "/image_code_ajax.php",
                    className: "font-mono"
                  }
                )
              ] }),
              /* @__PURE__ */ S.jsxs("div", { children: [
                /* @__PURE__ */ S.jsx(de, { children: "取 imagehash Body（可选）" }),
                /* @__PURE__ */ S.jsx(
                  _t,
                  {
                    value: w.ocr_code_body,
                    onChange: (F) => Rt(w.uid, { ocr_code_body: F.target.value }),
                    placeholder: "action=new",
                    className: "font-mono"
                  }
                )
              ] }),
              /* @__PURE__ */ S.jsxs("div", { children: [
                /* @__PURE__ */ S.jsx(de, { children: "imagehash 字段名（默认 code）" }),
                /* @__PURE__ */ S.jsx(
                  _t,
                  {
                    value: w.ocr_code_field,
                    onChange: (F) => Rt(w.uid, { ocr_code_field: F.target.value }),
                    placeholder: "code",
                    className: "font-mono"
                  }
                )
              ] }),
              /* @__PURE__ */ S.jsxs("div", { children: [
                /* @__PURE__ */ S.jsxs(de, { children: [
                  "验证码图片路径（可含 ",
                  "{imagehash}",
                  "）"
                ] }),
                /* @__PURE__ */ S.jsx(
                  _t,
                  {
                    value: w.ocr_image_path,
                    onChange: (F) => Rt(w.uid, { ocr_image_path: F.target.value }),
                    placeholder: "/image.php?action=regimage&imagehash={imagehash}",
                    className: "font-mono"
                  }
                )
              ] }),
              /* @__PURE__ */ S.jsxs("div", { children: [
                /* @__PURE__ */ S.jsx(de, { children: "提交路径（留空用上方签到路径）" }),
                /* @__PURE__ */ S.jsx(
                  _t,
                  {
                    value: w.ocr_submit_path,
                    onChange: (F) => Rt(w.uid, { ocr_submit_path: F.target.value }),
                    placeholder: "/showup.php",
                    className: "font-mono"
                  }
                )
              ] }),
              /* @__PURE__ */ S.jsxs("div", { children: [
                /* @__PURE__ */ S.jsxs(de, { children: [
                  "提交 Body 模板（可含 ",
                  "{imagehash}",
                  " / ",
                  "{imagestring}",
                  "）"
                ] }),
                /* @__PURE__ */ S.jsx(
                  _t,
                  {
                    value: w.ocr_submit_body,
                    onChange: (F) => Rt(w.uid, { ocr_submit_body: F.target.value }),
                    placeholder: "action=showup&imagehash={imagehash}&imagestring={imagestring}",
                    className: "font-mono"
                  }
                )
              ] })
            ] })
          ] })
        ] }, w.uid)) })
      ] })
    ] }),
    rt === "history" && /* @__PURE__ */ S.jsxs(ze, { padding: "none", className: "p-3 space-y-3", children: [
      /* @__PURE__ */ S.jsx(
        j,
        {
          title: "最近执行记录",
          description: "区分展示「签到」「模拟登录」与「需验证码」状态及单站耗时明细",
          actions: /* @__PURE__ */ S.jsxs("div", { className: "flex flex-wrap items-center gap-1.5", children: [
            /* @__PURE__ */ S.jsxs("div", { className: "flex items-center gap-1", children: [
              /* @__PURE__ */ S.jsx(
                vt,
                {
                  size: "sm",
                  selected: Pt === "all",
                  onClick: () => hn("all"),
                  children: "全部记录"
                }
              ),
              /* @__PURE__ */ S.jsx(
                vt,
                {
                  size: "sm",
                  selected: Pt === "attention",
                  onClick: () => hn("attention"),
                  children: "仅需关注"
                }
              )
            ] }),
            (((fl = Ye == null ? void 0 : Ye.history) == null ? void 0 : fl.length) || 0) > 0 && /* @__PURE__ */ S.jsx(
              st,
              {
                variant: "ghost",
                size: "sm",
                onClick: () => {
                  Oe || le ? Ln(!0) : Ci();
                },
                children: "清空记录"
              }
            )
          ] })
        }
      ),
      Ce.length ? /* @__PURE__ */ S.jsx("div", { className: "space-y-1.5", children: Ce.map((w, B) => {
        const F = Rn ? Rn === w.run_id : B === 0, we = w.results || [], He = (w.logged_in_count || 0) + (w.visited_count || 0), Ot = w.captcha_count || 0, Mt = (w.failed_count || 0) + (w.expired_count || 0) + Ot > 0;
        return /* @__PURE__ */ S.jsxs(Q, { padding: "xs", className: "space-y-1.5", children: [
          /* @__PURE__ */ S.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-2", children: [
            /* @__PURE__ */ S.jsxs("div", { className: "flex flex-wrap items-center gap-1.5", children: [
              we.length > 0 && /* @__PURE__ */ S.jsx(
                st,
                {
                  variant: "ghost",
                  size: "icon-xs",
                  className: "mp-touch-target",
                  "aria-label": F ? "收起明细" : "展开明细",
                  onClick: () => mn(F ? "__none__" : w.run_id),
                  children: F ? ie && /* @__PURE__ */ S.jsx(ie, { className: "h-3.5 w-3.5" }) : fe && /* @__PURE__ */ S.jsx(fe, { className: "h-3.5 w-3.5" })
                }
              ),
              /* @__PURE__ */ S.jsx($e, { tone: Mt ? "warn" : "ok", children: w.trigger === "cron" ? "定时任务" : w.trigger === "single" ? "单站执行" : "手动批量" }),
              /* @__PURE__ */ S.jsx($e, { tone: w.mode === "login" ? "info" : w.mode === "signin" ? "accent" : "neutral", children: Uk(w.mode) }),
              /* @__PURE__ */ S.jsx("span", { className: "text-xs font-mono text-[var(--fg-muted)] tabular-nums", children: Ak(w.started_at) }),
              /* @__PURE__ */ S.jsxs("span", { className: "text-[11px] text-[var(--fg-muted)] tabular-nums", children: [
                "耗时 ",
                w.duration_ms,
                "ms"
              ] })
            ] }),
            /* @__PURE__ */ S.jsxs("div", { className: "text-xs text-[var(--fg-secondary)] tabular-nums", children: [
              w.total_sites,
              " 站 · 新签 ",
              w.signed_count,
              " · 已签 ",
              w.already_count,
              " · 保活 ",
              He,
              Ot > 0 ? ` · 需验证码 ${Ot}` : "",
              " · 跳过 ",
              w.skipped_count,
              " · 失效",
              " ",
              w.expired_count,
              " · 失败 ",
              w.failed_count
            ] })
          ] }),
          F && we.length > 0 && /* @__PURE__ */ S.jsx("div", { className: "border-t border-[var(--border-subtle)] pt-1.5 space-y-1", children: we.map((yt, We) => {
            const wt = zk(yt), At = R.get(yt.site_id), fn = kE(yt, At), Dn = wt === "login" ? Tx(At, yt) ? "API 校验" : "模拟登录" : "签到";
            return /* @__PURE__ */ S.jsxs(
              "div",
              {
                className: "flex flex-wrap items-center justify-between gap-2 text-xs py-0.5",
                children: [
                  /* @__PURE__ */ S.jsxs("div", { className: "flex flex-wrap items-center gap-1.5 min-w-0 flex-1", children: [
                    /* @__PURE__ */ S.jsx($e, { tone: wt === "login" ? "info" : "accent", children: Dn }),
                    /* @__PURE__ */ S.jsx("span", { className: "font-medium text-[var(--fg-primary)] truncate mp-privacy", children: yt.site_name }),
                    /* @__PURE__ */ S.jsx($e, { tone: fn.tone, children: fn.label }),
                    /* @__PURE__ */ S.jsx("span", { className: "text-[var(--fg-muted)] truncate", children: yt.message })
                  ] }),
                  /* @__PURE__ */ S.jsxs("span", { className: "text-[11px] font-mono text-[var(--fg-muted)] tabular-nums shrink-0", children: [
                    yt.duration_ms,
                    "ms"
                  ] })
                ]
              },
              `${w.run_id}-${yt.site_id}-${wt}-${We}`
            );
          }) })
        ] }, w.run_id);
      }) }) : /* @__PURE__ */ S.jsx(
        Bt,
        {
          title: (Ei = Ye == null ? void 0 : Ye.history) != null && Ei.length ? "没有包含异常或验证码的历史记录" : "暂无执行历史",
          description: (zr = Ye == null ? void 0 : Ye.history) != null && zr.length ? "可切回「全部记录」查看正常执行流水。" : "点击上方「执行全部」或等待每日定时任务执行后即可在此查看明细。"
        }
      )
    ] }),
    /* @__PURE__ */ S.jsx(
      St,
      {
        visible: Za,
        count: Gr,
        saving: In,
        saveText: "保存配置",
        discardText: "还原",
        onSave: ul,
        onDiscard: sl
      }
    ),
    typeof E.useUnsavedGuard == "function" && /* @__PURE__ */ S.jsx(Gk, { useUnsavedGuardHook: E.useUnsavedGuard, isDirty: Za, count: Gr }),
    Oe ? /* @__PURE__ */ S.jsx(
      Oe,
      {
        open: Yn,
        onOpenChange: Ln,
        title: "清空全部执行历史？",
        description: "将清除插件保存的所有签到与模拟登录历史记录，不影响已配置策略与规则。",
        confirmText: "清空记录",
        loading: jn,
        onConfirm: Ci
      }
    ) : le ? /* @__PURE__ */ S.jsx(
      le,
      {
        open: Yn,
        onOpenChange: Ln,
        title: "清空全部执行历史？",
        description: "将清除插件保存的所有签到与模拟登录历史记录，不影响已配置策略与规则。",
        confirmText: "清空记录",
        tone: "danger",
        loading: jn,
        onConfirm: Ci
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
const Kk = (b) => b.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), DE = (...b) => b.filter((C, E, K) => !!C && C.trim() !== "" && K.indexOf(C) === E).join(" ").trim();
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var Xk = {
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
const Jk = an.forwardRef(
  ({
    color: b = "currentColor",
    size: C = 24,
    strokeWidth: E = 2,
    absoluteStrokeWidth: K,
    className: L = "",
    children: X,
    iconNode: g,
    ...xe
  }, ie) => an.createElement(
    "svg",
    {
      ref: ie,
      ...Xk,
      width: C,
      height: C,
      stroke: b,
      strokeWidth: K ? Number(E) * 24 / Number(C) : E,
      className: DE("lucide", L),
      ...xe
    },
    [
      ...g.map(([fe, Ge]) => an.createElement(fe, Ge)),
      ...Array.isArray(X) ? X : [X]
    ]
  )
);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ja = (b, C) => {
  const E = an.forwardRef(
    ({ className: K, ...L }, X) => an.createElement(Jk, {
      ref: X,
      iconNode: C,
      className: DE(`lucide-${Kk(b)}`, K),
      ...L
    })
  );
  return E.displayName = `${b}`, E;
};
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Zk = [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]], eD = Ja("Check", Zk);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const tD = [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]], nD = Ja("ChevronDown", tD);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const rD = [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]], aD = Ja("ChevronRight", rD);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const iD = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
], lD = Ja("CircleCheck", iD);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const oD = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
  ["path", { d: "m9 9 6 6", key: "z0biqf" }]
], uD = Ja("CircleX", oD);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const sD = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["polyline", { points: "12 6 12 12 16 14", key: "68esgv" }]
], cD = Ja("Clock", sD);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const fD = [
  [
    "path",
    {
      d: "M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z",
      key: "1s6t7t"
    }
  ],
  ["circle", { cx: "16.5", cy: "7.5", r: ".5", fill: "currentColor", key: "w0ekpg" }]
], dD = Ja("KeyRound", fD);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const pD = [["polygon", { points: "6 3 20 12 6 21 6 3", key: "1oa8hb" }]], vD = Ja("Play", pD);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const hD = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
], mD = Ja("Plus", hD);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const yD = [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
], gD = Ja("RefreshCw", yD);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const SD = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
], xD = Ja("RotateCcw", SD);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const CD = [
  [
    "path",
    {
      d: "M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z",
      key: "1qme2f"
    }
  ],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
], bD = Ja("Settings", CD);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ED = [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ],
  ["path", { d: "M12 8v4", key: "1got3b" }],
  ["path", { d: "M12 16h.01", key: "1drbdi" }]
], _D = Ja("ShieldAlert", ED);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const TD = [
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6", key: "4alrt4" }],
  ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2", key: "v07s0e" }],
  ["line", { x1: "10", x2: "10", y1: "11", y2: "17", key: "1uufr5" }],
  ["line", { x1: "14", x2: "14", y1: "11", y2: "17", key: "xtxkd" }]
], RD = Ja("Trash2", TD);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const wD = [
  [
    "path",
    {
      d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
      key: "wmoenq"
    }
  ],
  ["path", { d: "M12 9v4", key: "juzpu7" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }]
], kD = Ja("TriangleAlert", wD), ol = (...b) => b.filter(Boolean).join(" ");
function DD({ padding: b = "md", className: C = "", children: E, ...K }) {
  const L = b === "none" ? "" : b === "sm" ? "p-2" : "p-3";
  return /* @__PURE__ */ S.jsx("div", { className: ol("rounded-xl bg-[var(--bg-surface)] border border-[var(--border-hairline)] [box-shadow:var(--card-shadow)]", L, C), ...K, children: E });
}
function ND({ variant: b = "secondary", size: C = "sm", loading: E, className: K = "", children: L, disabled: X, ...g }) {
  const xe = b === "primary" ? "bg-[var(--accent-primary)] text-white border-transparent" : b === "ghost" ? "bg-transparent border-transparent" : b === "outline" ? "bg-transparent border-[var(--border-strong)]" : "bg-[var(--bg-elevated)] border-[var(--border-subtle)]", ie = C === "icon-xs" ? "h-6 w-6" : C === "xs" ? "h-6 px-2" : "h-7 px-2";
  return /* @__PURE__ */ S.jsx("button", { type: "button", disabled: X || E, className: ol("inline-flex items-center justify-center gap-1 rounded-lg border text-xs cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed", xe, ie, K), ...g, children: E ? "…" : L });
}
function OD({ tone: b = "neutral", children: C, className: E = "" }) {
  return /* @__PURE__ */ S.jsx("span", { className: ol("inline-flex items-center rounded-md border border-transparent px-1.5 py-0.5 text-[11px]", E), children: C });
}
function jD({ className: b = "", ...C }) {
  return /* @__PURE__ */ S.jsx("input", { className: ol("h-8 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2 text-xs text-[var(--fg-primary)] outline-none", b), ...C });
}
function LD({ value: b, onValueChange: C, placeholder: E, className: K = "" }) {
  return /* @__PURE__ */ S.jsx("input", { value: b || "", placeholder: E, onChange: (L) => C && C(L.target.value), className: ol("h-8 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2 text-xs text-[var(--fg-primary)] outline-none", K) });
}
function MD({ value: b, min: C = 0, max: E = 9999, onValueChange: K, className: L = "" }) {
  const X = (g) => K && K(Math.max(C, Math.min(E, g)));
  return /* @__PURE__ */ S.jsxs("div", { className: ol("flex items-center gap-1", L), children: [
    /* @__PURE__ */ S.jsx("button", { type: "button", onClick: () => X(Number(b) - 1), className: "h-7 w-6 rounded border border-[var(--border-subtle)]", children: "-" }),
    /* @__PURE__ */ S.jsx("input", { value: b, onChange: (g) => {
      const xe = Number(g.target.value);
      Number.isNaN(xe) || X(xe);
    }, className: "h-7 w-14 rounded border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-1 text-xs" }),
    /* @__PURE__ */ S.jsx("button", { type: "button", onClick: () => X(Number(b) + 1), className: "h-7 w-6 rounded border border-[var(--border-subtle)]", children: "+" })
  ] });
}
function zD({ value: b, onValueChange: C, options: E = [], className: K = "", placeholder: L }) {
  return /* @__PURE__ */ S.jsxs("select", { value: b ?? "", onChange: (X) => C && C(X.target.value), className: ol("h-8 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2 text-xs text-[var(--fg-primary)] outline-none", K), children: [
    L != null && /* @__PURE__ */ S.jsx("option", { value: "", children: L }),
    E.map((X) => /* @__PURE__ */ S.jsx("option", { value: X.value, children: X.label }, String(X.value)))
  ] });
}
function AD({ className: b = "", ...C }) {
  return /* @__PURE__ */ S.jsx("textarea", { className: ol("w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2 py-1 text-xs text-[var(--fg-primary)] outline-none", b), ...C });
}
function UD({ children: b, className: C = "", ...E }) {
  return /* @__PURE__ */ S.jsx("label", { className: ol("block text-xs text-[var(--fg-secondary)] mb-1", C), ...E, children: b });
}
function FD({ checked: b, onCheckedChange: C, disabled: E }) {
  return /* @__PURE__ */ S.jsx(
    "button",
    {
      type: "button",
      role: "switch",
      "aria-checked": !!b,
      disabled: E,
      onClick: () => C && C(!b),
      className: ol("relative inline-flex h-5 w-9 shrink-0 items-center rounded-full border transition-colors cursor-pointer disabled:opacity-50", b ? "bg-[var(--accent-primary)] border-transparent" : "bg-[var(--bg-elevated)] border-[var(--border-strong)]"),
      children: /* @__PURE__ */ S.jsx("span", { className: ol("inline-block h-4 w-4 rounded-full bg-white transition-transform", b ? "translate-x-4" : "translate-x-0.5") })
    }
  );
}
function HD({ tone: b = "neutral", icon: C, children: E }) {
  return /* @__PURE__ */ S.jsxs("div", { className: "flex items-start gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-2 text-xs", children: [
    C,
    E
  ] });
}
function PD({ title: b, description: C }) {
  return /* @__PURE__ */ S.jsxs("div", { className: "p-6 text-center", children: [
    /* @__PURE__ */ S.jsx("div", { className: "text-sm", children: b }),
    /* @__PURE__ */ S.jsx("div", { className: "text-xs text-[var(--fg-muted)] mt-1", children: C })
  ] });
}
function VD({ className: b = "" }) {
  return /* @__PURE__ */ S.jsx("div", { className: ol("animate-pulse rounded bg-[var(--bg-elevated)]", b) });
}
function NE({ open: b, onOpenChange: C, title: E, description: K, confirmText: L = "确认", loading: X, onConfirm: g }) {
  return b ? /* @__PURE__ */ S.jsx("div", { style: { position: "fixed", inset: 0, zIndex: 50, display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(0,0,0,.45)", padding: 16 }, children: /* @__PURE__ */ S.jsxs("div", { style: { width: 360, background: "var(--bg-elevated, #1c1f27)", border: "1px solid var(--border-strong, #404556)", borderRadius: 12, padding: 16 }, children: [
    /* @__PURE__ */ S.jsx("div", { style: { fontWeight: 600, marginBottom: 6 }, children: E }),
    /* @__PURE__ */ S.jsx("div", { style: { fontSize: 12, color: "var(--fg-secondary, #9096a4)", marginBottom: 12 }, children: K }),
    /* @__PURE__ */ S.jsxs("div", { style: { display: "flex", justifyContent: "flex-end", gap: 8 }, children: [
      /* @__PURE__ */ S.jsx("button", { type: "button", onClick: () => C && C(!1), children: "取消" }),
      /* @__PURE__ */ S.jsx("button", { type: "button", disabled: X, onClick: () => g && g(), children: L })
    ] })
  ] }) }) : null;
}
const $D = NE, BD = { Surface: DD, Button: ND, Badge: OD, Input: jD, SearchInput: LD, NumberInput: MD, Select: zD, Textarea: AD, Label: UD, Switch: FD, InlineNote: HD, EmptyState: PD, Skeleton: VD, ConfirmDialog: NE, DangerConfirmDialog: $D }, ID = { Check: eD, KeyRound: dD, ChevronDown: nD, ChevronRight: aD, RefreshCw: gD, Play: vD, ShieldAlert: _D, AlertTriangle: kD, CheckCircle2: lD, XCircle: uD, Settings: bD, Plus: mD, Trash2: RD, Clock: cD, RotateCcw: xD }, ov = window.mpPluginBridge;
function YD(b) {
  const C = String(b || ""), E = "/action/", K = C.indexOf(E);
  return K >= 0 ? "/" + C.slice(K + E.length) : C.startsWith("/") ? C : "/" + C;
}
async function _E(b, C = "GET", E) {
  const K = { method: C };
  E !== void 0 && (K.headers = { "Content-Type": "application/json" }, K.body = JSON.stringify(E));
  const X = await (await ov.fetch(YD(b), K)).text();
  try {
    return JSON.parse(X);
  } catch {
    return { success: !1, message: X };
  }
}
const WD = {
  get: (b) => _E(b, "GET"),
  post: (b, C) => _E(b, "POST", C)
}, QD = {
  success: (b, C) => ov.toast.success(b, C),
  info: (b, C) => ov.toast.info(b, C),
  warning: (b, C) => ov.toast.warning(b, C),
  error: (b, C) => ov.toast.error(b, C)
}, GD = { ui: BD, api: WD, toast: QD, lucide: ID }, TE = document.getElementById("app");
TE && kk.createRoot(TE).render(/* @__PURE__ */ S.jsx(qk, { pluginId: "AutoSignIn", sdk: GD }));
