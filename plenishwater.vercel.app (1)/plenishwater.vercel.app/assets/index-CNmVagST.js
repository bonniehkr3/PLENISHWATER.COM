(function() {
    const t = document.createElement("link").relList;
    if (t && t.supports && t.supports("modulepreload")) return;
    for (const l of document.querySelectorAll('link[rel="modulepreload"]')) r(l);
    new MutationObserver(l => {
        for (const o of l)
            if (o.type === "childList")
                for (const i of o.addedNodes) i.tagName === "LINK" && i.rel === "modulepreload" && r(i)
    }).observe(document, {
        childList: !0,
        subtree: !0
    });

    function n(l) {
        const o = {};
        return l.integrity && (o.integrity = l.integrity), l.referrerPolicy && (o.referrerPolicy = l.referrerPolicy), l.crossOrigin === "use-credentials" ? o.credentials = "include" : l.crossOrigin === "anonymous" ? o.credentials = "omit" : o.credentials = "same-origin", o
    }

    function r(l) {
        if (l.ep) return;
        l.ep = !0;
        const o = n(l);
        fetch(l.href, o)
    }
})();
var Ts = {
        exports: {}
    },
    Sl = {},
    As = {
        exports: {}
    },
    L = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var cr = Symbol.for("react.element"),
    md = Symbol.for("react.portal"),
    gd = Symbol.for("react.fragment"),
    yd = Symbol.for("react.strict_mode"),
    vd = Symbol.for("react.profiler"),
    xd = Symbol.for("react.provider"),
    wd = Symbol.for("react.context"),
    kd = Symbol.for("react.forward_ref"),
    Nd = Symbol.for("react.suspense"),
    Sd = Symbol.for("react.memo"),
    jd = Symbol.for("react.lazy"),
    wa = Symbol.iterator;

function Cd(e) {
    return e === null || typeof e != "object" ? null : (e = wa && e[wa] || e["@@iterator"], typeof e == "function" ? e : null)
}
var Os = {
        isMounted: function() {
            return !1
        },
        enqueueForceUpdate: function() {},
        enqueueReplaceState: function() {},
        enqueueSetState: function() {}
    },
    Bs = Object.assign,
    Is = {};

function mn(e, t, n) {
    this.props = e, this.context = t, this.refs = Is, this.updater = n || Os
}
mn.prototype.isReactComponent = {};
mn.prototype.setState = function(e, t) {
    if (typeof e != "object" && typeof e != "function" && e != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, e, t, "setState")
};
mn.prototype.forceUpdate = function(e) {
    this.updater.enqueueForceUpdate(this, e, "forceUpdate")
};

function $s() {}
$s.prototype = mn.prototype;

function xi(e, t, n) {
    this.props = e, this.context = t, this.refs = Is, this.updater = n || Os
}
var wi = xi.prototype = new $s;
wi.constructor = xi;
Bs(wi, mn.prototype);
wi.isPureReactComponent = !0;
var ka = Array.isArray,
    Ws = Object.prototype.hasOwnProperty,
    ki = {
        current: null
    },
    Us = {
        key: !0,
        ref: !0,
        __self: !0,
        __source: !0
    };

function Hs(e, t, n) {
    var r, l = {},
        o = null,
        i = null;
    if (t != null)
        for (r in t.ref !== void 0 && (i = t.ref), t.key !== void 0 && (o = "" + t.key), t) Ws.call(t, r) && !Us.hasOwnProperty(r) && (l[r] = t[r]);
    var s = arguments.length - 2;
    if (s === 1) l.children = n;
    else if (1 < s) {
        for (var u = Array(s), c = 0; c < s; c++) u[c] = arguments[c + 2];
        l.children = u
    }
    if (e && e.defaultProps)
        for (r in s = e.defaultProps, s) l[r] === void 0 && (l[r] = s[r]);
    return {
        $$typeof: cr,
        type: e,
        key: o,
        ref: i,
        props: l,
        _owner: ki.current
    }
}

function Ed(e, t) {
    return {
        $$typeof: cr,
        type: e.type,
        key: t,
        ref: e.ref,
        props: e.props,
        _owner: e._owner
    }
}

function Ni(e) {
    return typeof e == "object" && e !== null && e.$$typeof === cr
}

function bd(e) {
    var t = {
        "=": "=0",
        ":": "=2"
    };
    return "$" + e.replace(/[=:]/g, function(n) {
        return t[n]
    })
}
var Na = /\/+/g;

function Vl(e, t) {
    return typeof e == "object" && e !== null && e.key != null ? bd("" + e.key) : t.toString(36)
}

function Or(e, t, n, r, l) {
    var o = typeof e;
    (o === "undefined" || o === "boolean") && (e = null);
    var i = !1;
    if (e === null) i = !0;
    else switch (o) {
        case "string":
        case "number":
            i = !0;
            break;
        case "object":
            switch (e.$$typeof) {
                case cr:
                case md:
                    i = !0
            }
    }
    if (i) return i = e, l = l(i), e = r === "" ? "." + Vl(i, 0) : r, ka(l) ? (n = "", e != null && (n = e.replace(Na, "$&/") + "/"), Or(l, t, n, "", function(c) {
        return c
    })) : l != null && (Ni(l) && (l = Ed(l, n + (!l.key || i && i.key === l.key ? "" : ("" + l.key).replace(Na, "$&/") + "/") + e)), t.push(l)), 1;
    if (i = 0, r = r === "" ? "." : r + ":", ka(e))
        for (var s = 0; s < e.length; s++) {
            o = e[s];
            var u = r + Vl(o, s);
            i += Or(o, t, n, u, l)
        } else if (u = Cd(e), typeof u == "function")
            for (e = u.call(e), s = 0; !(o = e.next()).done;) o = o.value, u = r + Vl(o, s++), i += Or(o, t, n, u, l);
        else if (o === "object") throw t = String(e), Error("Objects are not valid as a React child (found: " + (t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t) + "). If you meant to render a collection of children, use an array instead.");
    return i
}

function wr(e, t, n) {
    if (e == null) return e;
    var r = [],
        l = 0;
    return Or(e, r, "", "", function(o) {
        return t.call(n, o, l++)
    }), r
}

function Pd(e) {
    if (e._status === -1) {
        var t = e._result;
        t = t(), t.then(function(n) {
            (e._status === 0 || e._status === -1) && (e._status = 1, e._result = n)
        }, function(n) {
            (e._status === 0 || e._status === -1) && (e._status = 2, e._result = n)
        }), e._status === -1 && (e._status = 0, e._result = t)
    }
    if (e._status === 1) return e._result.default;
    throw e._result
}
var ce = {
        current: null
    },
    Br = {
        transition: null
    },
    Dd = {
        ReactCurrentDispatcher: ce,
        ReactCurrentBatchConfig: Br,
        ReactCurrentOwner: ki
    };

function Vs() {
    throw Error("act(...) is not supported in production builds of React.")
}
L.Children = {
    map: wr,
    forEach: function(e, t, n) {
        wr(e, function() {
            t.apply(this, arguments)
        }, n)
    },
    count: function(e) {
        var t = 0;
        return wr(e, function() {
            t++
        }), t
    },
    toArray: function(e) {
        return wr(e, function(t) {
            return t
        }) || []
    },
    only: function(e) {
        if (!Ni(e)) throw Error("React.Children.only expected to receive a single React element child.");
        return e
    }
};
L.Component = mn;
L.Fragment = gd;
L.Profiler = vd;
L.PureComponent = xi;
L.StrictMode = yd;
L.Suspense = Nd;
L.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Dd;
L.act = Vs;
L.cloneElement = function(e, t, n) {
    if (e == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + e + ".");
    var r = Bs({}, e.props),
        l = e.key,
        o = e.ref,
        i = e._owner;
    if (t != null) {
        if (t.ref !== void 0 && (o = t.ref, i = ki.current), t.key !== void 0 && (l = "" + t.key), e.type && e.type.defaultProps) var s = e.type.defaultProps;
        for (u in t) Ws.call(t, u) && !Us.hasOwnProperty(u) && (r[u] = t[u] === void 0 && s !== void 0 ? s[u] : t[u])
    }
    var u = arguments.length - 2;
    if (u === 1) r.children = n;
    else if (1 < u) {
        s = Array(u);
        for (var c = 0; c < u; c++) s[c] = arguments[c + 2];
        r.children = s
    }
    return {
        $$typeof: cr,
        type: e.type,
        key: l,
        ref: o,
        props: r,
        _owner: i
    }
};
L.createContext = function(e) {
    return e = {
        $$typeof: wd,
        _currentValue: e,
        _currentValue2: e,
        _threadCount: 0,
        Provider: null,
        Consumer: null,
        _defaultValue: null,
        _globalName: null
    }, e.Provider = {
        $$typeof: xd,
        _context: e
    }, e.Consumer = e
};
L.createElement = Hs;
L.createFactory = function(e) {
    var t = Hs.bind(null, e);
    return t.type = e, t
};
L.createRef = function() {
    return {
        current: null
    }
};
L.forwardRef = function(e) {
    return {
        $$typeof: kd,
        render: e
    }
};
L.isValidElement = Ni;
L.lazy = function(e) {
    return {
        $$typeof: jd,
        _payload: {
            _status: -1,
            _result: e
        },
        _init: Pd
    }
};
L.memo = function(e, t) {
    return {
        $$typeof: Sd,
        type: e,
        compare: t === void 0 ? null : t
    }
};
L.startTransition = function(e) {
    var t = Br.transition;
    Br.transition = {};
    try {
        e()
    } finally {
        Br.transition = t
    }
};
L.unstable_act = Vs;
L.useCallback = function(e, t) {
    return ce.current.useCallback(e, t)
};
L.useContext = function(e) {
    return ce.current.useContext(e)
};
L.useDebugValue = function() {};
L.useDeferredValue = function(e) {
    return ce.current.useDeferredValue(e)
};
L.useEffect = function(e, t) {
    return ce.current.useEffect(e, t)
};
L.useId = function() {
    return ce.current.useId()
};
L.useImperativeHandle = function(e, t, n) {
    return ce.current.useImperativeHandle(e, t, n)
};
L.useInsertionEffect = function(e, t) {
    return ce.current.useInsertionEffect(e, t)
};
L.useLayoutEffect = function(e, t) {
    return ce.current.useLayoutEffect(e, t)
};
L.useMemo = function(e, t) {
    return ce.current.useMemo(e, t)
};
L.useReducer = function(e, t, n) {
    return ce.current.useReducer(e, t, n)
};
L.useRef = function(e) {
    return ce.current.useRef(e)
};
L.useState = function(e) {
    return ce.current.useState(e)
};
L.useSyncExternalStore = function(e, t, n) {
    return ce.current.useSyncExternalStore(e, t, n)
};
L.useTransition = function() {
    return ce.current.useTransition()
};
L.version = "18.3.1";
As.exports = L;
var y = As.exports;
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Fd = y,
    _d = Symbol.for("react.element"),
    Rd = Symbol.for("react.fragment"),
    Ld = Object.prototype.hasOwnProperty,
    zd = Fd.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,
    Md = {
        key: !0,
        ref: !0,
        __self: !0,
        __source: !0
    };

function Qs(e, t, n) {
    var r, l = {},
        o = null,
        i = null;
    n !== void 0 && (o = "" + n), t.key !== void 0 && (o = "" + t.key), t.ref !== void 0 && (i = t.ref);
    for (r in t) Ld.call(t, r) && !Md.hasOwnProperty(r) && (l[r] = t[r]);
    if (e && e.defaultProps)
        for (r in t = e.defaultProps, t) l[r] === void 0 && (l[r] = t[r]);
    return {
        $$typeof: _d,
        type: e,
        key: o,
        ref: i,
        props: l,
        _owner: zd.current
    }
}
Sl.Fragment = Rd;
Sl.jsx = Qs;
Sl.jsxs = Qs;
Ts.exports = Sl;
var a = Ts.exports,
    Ks = {
        exports: {}
    },
    Ne = {},
    Ys = {
        exports: {}
    },
    Gs = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
(function(e) {
    function t(E, _) {
        var R = E.length;
        E.push(_);
        e: for (; 0 < R;) {
            var K = R - 1 >>> 1,
                Z = E[K];
            if (0 < l(Z, _)) E[K] = _, E[R] = Z, R = K;
            else break e
        }
    }

    function n(E) {
        return E.length === 0 ? null : E[0]
    }

    function r(E) {
        if (E.length === 0) return null;
        var _ = E[0],
            R = E.pop();
        if (R !== _) {
            E[0] = R;
            e: for (var K = 0, Z = E.length, vr = Z >>> 1; K < vr;) {
                var St = 2 * (K + 1) - 1,
                    Hl = E[St],
                    jt = St + 1,
                    xr = E[jt];
                if (0 > l(Hl, R)) jt < Z && 0 > l(xr, Hl) ? (E[K] = xr, E[jt] = R, K = jt) : (E[K] = Hl, E[St] = R, K = St);
                else if (jt < Z && 0 > l(xr, R)) E[K] = xr, E[jt] = R, K = jt;
                else break e
            }
        }
        return _
    }

    function l(E, _) {
        var R = E.sortIndex - _.sortIndex;
        return R !== 0 ? R : E.id - _.id
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
        var o = performance;
        e.unstable_now = function() {
            return o.now()
        }
    } else {
        var i = Date,
            s = i.now();
        e.unstable_now = function() {
            return i.now() - s
        }
    }
    var u = [],
        c = [],
        m = 1,
        g = null,
        h = 3,
        k = !1,
        v = !1,
        x = !1,
        C = typeof setTimeout == "function" ? setTimeout : null,
        f = typeof clearTimeout == "function" ? clearTimeout : null,
        d = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);

    function p(E) {
        for (var _ = n(c); _ !== null;) {
            if (_.callback === null) r(c);
            else if (_.startTime <= E) r(c), _.sortIndex = _.expirationTime, t(u, _);
            else break;
            _ = n(c)
        }
    }

    function w(E) {
        if (x = !1, p(E), !v)
            if (n(u) !== null) v = !0, Wl(S);
            else {
                var _ = n(c);
                _ !== null && Ul(w, _.startTime - E)
            }
    }

    function S(E, _) {
        v = !1, x && (x = !1, f(D), D = -1), k = !0;
        var R = h;
        try {
            for (p(_), g = n(u); g !== null && (!(g.expirationTime > _) || E && !fe());) {
                var K = g.callback;
                if (typeof K == "function") {
                    g.callback = null, h = g.priorityLevel;
                    var Z = K(g.expirationTime <= _);
                    _ = e.unstable_now(), typeof Z == "function" ? g.callback = Z : g === n(u) && r(u), p(_)
                } else r(u);
                g = n(u)
            }
            if (g !== null) var vr = !0;
            else {
                var St = n(c);
                St !== null && Ul(w, St.startTime - _), vr = !1
            }
            return vr
        } finally {
            g = null, h = R, k = !1
        }
    }
    var P = !1,
        b = null,
        D = -1,
        z = 5,
        F = -1;

    function fe() {
        return !(e.unstable_now() - F < z)
    }

    function wn() {
        if (b !== null) {
            var E = e.unstable_now();
            F = E;
            var _ = !0;
            try {
                _ = b(!0, E)
            } finally {
                _ ? kn() : (P = !1, b = null)
            }
        } else P = !1
    }
    var kn;
    if (typeof d == "function") kn = function() {
        d(wn)
    };
    else if (typeof MessageChannel < "u") {
        var xa = new MessageChannel,
            hd = xa.port2;
        xa.port1.onmessage = wn, kn = function() {
            hd.postMessage(null)
        }
    } else kn = function() {
        C(wn, 0)
    };

    function Wl(E) {
        b = E, P || (P = !0, kn())
    }

    function Ul(E, _) {
        D = C(function() {
            E(e.unstable_now())
        }, _)
    }
    e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(E) {
        E.callback = null
    }, e.unstable_continueExecution = function() {
        v || k || (v = !0, Wl(S))
    }, e.unstable_forceFrameRate = function(E) {
        0 > E || 125 < E ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : z = 0 < E ? Math.floor(1e3 / E) : 5
    }, e.unstable_getCurrentPriorityLevel = function() {
        return h
    }, e.unstable_getFirstCallbackNode = function() {
        return n(u)
    }, e.unstable_next = function(E) {
        switch (h) {
            case 1:
            case 2:
            case 3:
                var _ = 3;
                break;
            default:
                _ = h
        }
        var R = h;
        h = _;
        try {
            return E()
        } finally {
            h = R
        }
    }, e.unstable_pauseExecution = function() {}, e.unstable_requestPaint = function() {}, e.unstable_runWithPriority = function(E, _) {
        switch (E) {
            case 1:
            case 2:
            case 3:
            case 4:
            case 5:
                break;
            default:
                E = 3
        }
        var R = h;
        h = E;
        try {
            return _()
        } finally {
            h = R
        }
    }, e.unstable_scheduleCallback = function(E, _, R) {
        var K = e.unstable_now();
        switch (typeof R == "object" && R !== null ? (R = R.delay, R = typeof R == "number" && 0 < R ? K + R : K) : R = K, E) {
            case 1:
                var Z = -1;
                break;
            case 2:
                Z = 250;
                break;
            case 5:
                Z = 1073741823;
                break;
            case 4:
                Z = 1e4;
                break;
            default:
                Z = 5e3
        }
        return Z = R + Z, E = {
            id: m++,
            callback: _,
            priorityLevel: E,
            startTime: R,
            expirationTime: Z,
            sortIndex: -1
        }, R > K ? (E.sortIndex = R, t(c, E), n(u) === null && E === n(c) && (x ? (f(D), D = -1) : x = !0, Ul(w, R - K))) : (E.sortIndex = Z, t(u, E), v || k || (v = !0, Wl(S))), E
    }, e.unstable_shouldYield = fe, e.unstable_wrapCallback = function(E) {
        var _ = h;
        return function() {
            var R = h;
            h = _;
            try {
                return E.apply(this, arguments)
            } finally {
                h = R
            }
        }
    }
})(Gs);
Ys.exports = Gs;
var Td = Ys.exports;
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Ad = y,
    ke = Td;

function N(e) {
    for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
}
var Xs = new Set,
    Qn = {};

function At(e, t) {
    sn(e, t), sn(e + "Capture", t)
}

function sn(e, t) {
    for (Qn[e] = t, e = 0; e < t.length; e++) Xs.add(t[e])
}
var Xe = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"),
    ko = Object.prototype.hasOwnProperty,
    Od = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,
    Sa = {},
    ja = {};

function Bd(e) {
    return ko.call(ja, e) ? !0 : ko.call(Sa, e) ? !1 : Od.test(e) ? ja[e] = !0 : (Sa[e] = !0, !1)
}

function Id(e, t, n, r) {
    if (n !== null && n.type === 0) return !1;
    switch (typeof t) {
        case "function":
        case "symbol":
            return !0;
        case "boolean":
            return r ? !1 : n !== null ? !n.acceptsBooleans : (e = e.toLowerCase().slice(0, 5), e !== "data-" && e !== "aria-");
        default:
            return !1
    }
}

function $d(e, t, n, r) {
    if (t === null || typeof t > "u" || Id(e, t, n, r)) return !0;
    if (r) return !1;
    if (n !== null) switch (n.type) {
        case 3:
            return !t;
        case 4:
            return t === !1;
        case 5:
            return isNaN(t);
        case 6:
            return isNaN(t) || 1 > t
    }
    return !1
}

function de(e, t, n, r, l, o, i) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = r, this.attributeNamespace = l, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = o, this.removeEmptyString = i
}
var re = {};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
    re[e] = new de(e, 0, !1, e, null, !1, !1)
});
[
    ["acceptCharset", "accept-charset"],
    ["className", "class"],
    ["htmlFor", "for"],
    ["httpEquiv", "http-equiv"]
].forEach(function(e) {
    var t = e[0];
    re[t] = new de(t, 1, !1, e[1], null, !1, !1)
});
["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
    re[e] = new de(e, 2, !1, e.toLowerCase(), null, !1, !1)
});
["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
    re[e] = new de(e, 2, !1, e, null, !1, !1)
});
"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
    re[e] = new de(e, 3, !1, e.toLowerCase(), null, !1, !1)
});
["checked", "multiple", "muted", "selected"].forEach(function(e) {
    re[e] = new de(e, 3, !0, e, null, !1, !1)
});
["capture", "download"].forEach(function(e) {
    re[e] = new de(e, 4, !1, e, null, !1, !1)
});
["cols", "rows", "size", "span"].forEach(function(e) {
    re[e] = new de(e, 6, !1, e, null, !1, !1)
});
["rowSpan", "start"].forEach(function(e) {
    re[e] = new de(e, 5, !1, e.toLowerCase(), null, !1, !1)
});
var Si = /[\-:]([a-z])/g;

function ji(e) {
    return e[1].toUpperCase()
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var t = e.replace(Si, ji);
    re[t] = new de(t, 1, !1, e, null, !1, !1)
});
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace(Si, ji);
    re[t] = new de(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1)
});
["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace(Si, ji);
    re[t] = new de(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1)
});
["tabIndex", "crossOrigin"].forEach(function(e) {
    re[e] = new de(e, 1, !1, e.toLowerCase(), null, !1, !1)
});
re.xlinkHref = new de("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1);
["src", "href", "action", "formAction"].forEach(function(e) {
    re[e] = new de(e, 1, !1, e.toLowerCase(), null, !0, !0)
});

function Ci(e, t, n, r) {
    var l = re.hasOwnProperty(t) ? re[t] : null;
    (l !== null ? l.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && ($d(t, n, l, r) && (n = null), r || l === null ? Bd(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : l.mustUseProperty ? e[l.propertyName] = n === null ? l.type === 3 ? !1 : "" : n : (t = l.attributeName, r = l.attributeNamespace, n === null ? e.removeAttribute(t) : (l = l.type, n = l === 3 || l === 4 && n === !0 ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))))
}
var tt = Ad.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,
    kr = Symbol.for("react.element"),
    Wt = Symbol.for("react.portal"),
    Ut = Symbol.for("react.fragment"),
    Ei = Symbol.for("react.strict_mode"),
    No = Symbol.for("react.profiler"),
    qs = Symbol.for("react.provider"),
    Zs = Symbol.for("react.context"),
    bi = Symbol.for("react.forward_ref"),
    So = Symbol.for("react.suspense"),
    jo = Symbol.for("react.suspense_list"),
    Pi = Symbol.for("react.memo"),
    lt = Symbol.for("react.lazy"),
    Js = Symbol.for("react.offscreen"),
    Ca = Symbol.iterator;

function Nn(e) {
    return e === null || typeof e != "object" ? null : (e = Ca && e[Ca] || e["@@iterator"], typeof e == "function" ? e : null)
}
var V = Object.assign,
    Ql;

function _n(e) {
    if (Ql === void 0) try {
        throw Error()
    } catch (n) {
        var t = n.stack.trim().match(/\n( *(at )?)/);
        Ql = t && t[1] || ""
    }
    return `
` + Ql + e
}
var Kl = !1;

function Yl(e, t) {
    if (!e || Kl) return "";
    Kl = !0;
    var n = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
        if (t)
            if (t = function() {
                    throw Error()
                }, Object.defineProperty(t.prototype, "props", {
                    set: function() {
                        throw Error()
                    }
                }), typeof Reflect == "object" && Reflect.construct) {
                try {
                    Reflect.construct(t, [])
                } catch (c) {
                    var r = c
                }
                Reflect.construct(e, [], t)
            } else {
                try {
                    t.call()
                } catch (c) {
                    r = c
                }
                e.call(t.prototype)
            }
        else {
            try {
                throw Error()
            } catch (c) {
                r = c
            }
            e()
        }
    } catch (c) {
        if (c && r && typeof c.stack == "string") {
            for (var l = c.stack.split(`
`), o = r.stack.split(`
`), i = l.length - 1, s = o.length - 1; 1 <= i && 0 <= s && l[i] !== o[s];) s--;
            for (; 1 <= i && 0 <= s; i--, s--)
                if (l[i] !== o[s]) {
                    if (i !== 1 || s !== 1)
                        do
                            if (i--, s--, 0 > s || l[i] !== o[s]) {
                                var u = `
` + l[i].replace(" at new ", " at ");
                                return e.displayName && u.includes("<anonymous>") && (u = u.replace("<anonymous>", e.displayName)), u
                            }
                    while (1 <= i && 0 <= s);
                    break
                }
        }
    } finally {
        Kl = !1, Error.prepareStackTrace = n
    }
    return (e = e ? e.displayName || e.name : "") ? _n(e) : ""
}

function Wd(e) {
    switch (e.tag) {
        case 5:
            return _n(e.type);
        case 16:
            return _n("Lazy");
        case 13:
            return _n("Suspense");
        case 19:
            return _n("SuspenseList");
        case 0:
        case 2:
        case 15:
            return e = Yl(e.type, !1), e;
        case 11:
            return e = Yl(e.type.render, !1), e;
        case 1:
            return e = Yl(e.type, !0), e;
        default:
            return ""
    }
}

function Co(e) {
    if (e == null) return null;
    if (typeof e == "function") return e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
        case Ut:
            return "Fragment";
        case Wt:
            return "Portal";
        case No:
            return "Profiler";
        case Ei:
            return "StrictMode";
        case So:
            return "Suspense";
        case jo:
            return "SuspenseList"
    }
    if (typeof e == "object") switch (e.$$typeof) {
        case Zs:
            return (e.displayName || "Context") + ".Consumer";
        case qs:
            return (e._context.displayName || "Context") + ".Provider";
        case bi:
            var t = e.render;
            return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case Pi:
            return t = e.displayName || null, t !== null ? t : Co(e.type) || "Memo";
        case lt:
            t = e._payload, e = e._init;
            try {
                return Co(e(t))
            } catch {}
    }
    return null
}

function Ud(e) {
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
            return Co(t);
        case 8:
            return t === Ei ? "StrictMode" : "Mode";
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
            if (typeof t == "string") return t
    }
    return null
}

function vt(e) {
    switch (typeof e) {
        case "boolean":
        case "number":
        case "string":
        case "undefined":
            return e;
        case "object":
            return e;
        default:
            return ""
    }
}

function eu(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio")
}

function Hd(e) {
    var t = eu(e) ? "checked" : "value",
        n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t),
        r = "" + e[t];
    if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
        var l = n.get,
            o = n.set;
        return Object.defineProperty(e, t, {
            configurable: !0,
            get: function() {
                return l.call(this)
            },
            set: function(i) {
                r = "" + i, o.call(this, i)
            }
        }), Object.defineProperty(e, t, {
            enumerable: n.enumerable
        }), {
            getValue: function() {
                return r
            },
            setValue: function(i) {
                r = "" + i
            },
            stopTracking: function() {
                e._valueTracker = null, delete e[t]
            }
        }
    }
}

function Nr(e) {
    e._valueTracker || (e._valueTracker = Hd(e))
}

function tu(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(),
        r = "";
    return e && (r = eu(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n ? (t.setValue(e), !0) : !1
}

function Zr(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
        return e.activeElement || e.body
    } catch {
        return e.body
    }
}

function Eo(e, t) {
    var n = t.checked;
    return V({}, t, {
        defaultChecked: void 0,
        defaultValue: void 0,
        value: void 0,
        checked: n ? ? e._wrapperState.initialChecked
    })
}

function Ea(e, t) {
    var n = t.defaultValue == null ? "" : t.defaultValue,
        r = t.checked != null ? t.checked : t.defaultChecked;
    n = vt(t.value != null ? t.value : n), e._wrapperState = {
        initialChecked: r,
        initialValue: n,
        controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null
    }
}

function nu(e, t) {
    t = t.checked, t != null && Ci(e, "checked", t, !1)
}

function bo(e, t) {
    nu(e, t);
    var n = vt(t.value),
        r = t.type;
    if (n != null) r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
    else if (r === "submit" || r === "reset") {
        e.removeAttribute("value");
        return
    }
    t.hasOwnProperty("value") ? Po(e, t.type, n) : t.hasOwnProperty("defaultValue") && Po(e, t.type, vt(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked)
}

function ba(e, t, n) {
    if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
        var r = t.type;
        if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null)) return;
        t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t
    }
    n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n)
}

function Po(e, t, n) {
    (t !== "number" || Zr(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n))
}
var Rn = Array.isArray;

function tn(e, t, n, r) {
    if (e = e.options, t) {
        t = {};
        for (var l = 0; l < n.length; l++) t["$" + n[l]] = !0;
        for (n = 0; n < e.length; n++) l = t.hasOwnProperty("$" + e[n].value), e[n].selected !== l && (e[n].selected = l), l && r && (e[n].defaultSelected = !0)
    } else {
        for (n = "" + vt(n), t = null, l = 0; l < e.length; l++) {
            if (e[l].value === n) {
                e[l].selected = !0, r && (e[l].defaultSelected = !0);
                return
            }
            t !== null || e[l].disabled || (t = e[l])
        }
        t !== null && (t.selected = !0)
    }
}

function Do(e, t) {
    if (t.dangerouslySetInnerHTML != null) throw Error(N(91));
    return V({}, t, {
        value: void 0,
        defaultValue: void 0,
        children: "" + e._wrapperState.initialValue
    })
}

function Pa(e, t) {
    var n = t.value;
    if (n == null) {
        if (n = t.children, t = t.defaultValue, n != null) {
            if (t != null) throw Error(N(92));
            if (Rn(n)) {
                if (1 < n.length) throw Error(N(93));
                n = n[0]
            }
            t = n
        }
        t == null && (t = ""), n = t
    }
    e._wrapperState = {
        initialValue: vt(n)
    }
}

function ru(e, t) {
    var n = vt(t.value),
        r = vt(t.defaultValue);
    n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), r != null && (e.defaultValue = "" + r)
}

function Da(e) {
    var t = e.textContent;
    t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t)
}

function lu(e) {
    switch (e) {
        case "svg":
            return "http://www.w3.org/2000/svg";
        case "math":
            return "http://www.w3.org/1998/Math/MathML";
        default:
            return "http://www.w3.org/1999/xhtml"
    }
}

function Fo(e, t) {
    return e == null || e === "http://www.w3.org/1999/xhtml" ? lu(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e
}
var Sr, ou = function(e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, r, l) {
        MSApp.execUnsafeLocalFunction(function() {
            return e(t, n, r, l)
        })
    } : e
}(function(e, t) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
    else {
        for (Sr = Sr || document.createElement("div"), Sr.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = Sr.firstChild; e.firstChild;) e.removeChild(e.firstChild);
        for (; t.firstChild;) e.appendChild(t.firstChild)
    }
});

function Kn(e, t) {
    if (t) {
        var n = e.firstChild;
        if (n && n === e.lastChild && n.nodeType === 3) {
            n.nodeValue = t;
            return
        }
    }
    e.textContent = t
}
var Mn = {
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
    },
    Vd = ["Webkit", "ms", "Moz", "O"];
Object.keys(Mn).forEach(function(e) {
    Vd.forEach(function(t) {
        t = t + e.charAt(0).toUpperCase() + e.substring(1), Mn[t] = Mn[e]
    })
});

function iu(e, t, n) {
    return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || Mn.hasOwnProperty(e) && Mn[e] ? ("" + t).trim() : t + "px"
}

function au(e, t) {
    e = e.style;
    for (var n in t)
        if (t.hasOwnProperty(n)) {
            var r = n.indexOf("--") === 0,
                l = iu(n, t[n], r);
            n === "float" && (n = "cssFloat"), r ? e.setProperty(n, l) : e[n] = l
        }
}
var Qd = V({
    menuitem: !0
}, {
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
});

function _o(e, t) {
    if (t) {
        if (Qd[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(N(137, e));
        if (t.dangerouslySetInnerHTML != null) {
            if (t.children != null) throw Error(N(60));
            if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(N(61))
        }
        if (t.style != null && typeof t.style != "object") throw Error(N(62))
    }
}

function Ro(e, t) {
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
            return !0
    }
}
var Lo = null;

function Di(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e
}
var zo = null,
    nn = null,
    rn = null;

function Fa(e) {
    if (e = pr(e)) {
        if (typeof zo != "function") throw Error(N(280));
        var t = e.stateNode;
        t && (t = Pl(t), zo(e.stateNode, e.type, t))
    }
}

function su(e) {
    nn ? rn ? rn.push(e) : rn = [e] : nn = e
}

function uu() {
    if (nn) {
        var e = nn,
            t = rn;
        if (rn = nn = null, Fa(e), t)
            for (e = 0; e < t.length; e++) Fa(t[e])
    }
}

function cu(e, t) {
    return e(t)
}

function du() {}
var Gl = !1;

function fu(e, t, n) {
    if (Gl) return e(t, n);
    Gl = !0;
    try {
        return cu(e, t, n)
    } finally {
        Gl = !1, (nn !== null || rn !== null) && (du(), uu())
    }
}

function Yn(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var r = Pl(n);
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
            e = !1
    }
    if (e) return null;
    if (n && typeof n != "function") throw Error(N(231, t, typeof n));
    return n
}
var Mo = !1;
if (Xe) try {
    var Sn = {};
    Object.defineProperty(Sn, "passive", {
        get: function() {
            Mo = !0
        }
    }), window.addEventListener("test", Sn, Sn), window.removeEventListener("test", Sn, Sn)
} catch {
    Mo = !1
}

function Kd(e, t, n, r, l, o, i, s, u) {
    var c = Array.prototype.slice.call(arguments, 3);
    try {
        t.apply(n, c)
    } catch (m) {
        this.onError(m)
    }
}
var Tn = !1,
    Jr = null,
    el = !1,
    To = null,
    Yd = {
        onError: function(e) {
            Tn = !0, Jr = e
        }
    };

function Gd(e, t, n, r, l, o, i, s, u) {
    Tn = !1, Jr = null, Kd.apply(Yd, arguments)
}

function Xd(e, t, n, r, l, o, i, s, u) {
    if (Gd.apply(this, arguments), Tn) {
        if (Tn) {
            var c = Jr;
            Tn = !1, Jr = null
        } else throw Error(N(198));
        el || (el = !0, To = c)
    }
}

function Ot(e) {
    var t = e,
        n = e;
    if (e.alternate)
        for (; t.return;) t = t.return;
    else {
        e = t;
        do t = e, t.flags & 4098 && (n = t.return), e = t.return; while (e)
    }
    return t.tag === 3 ? n : null
}

function pu(e) {
    if (e.tag === 13) {
        var t = e.memoizedState;
        if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated
    }
    return null
}

function _a(e) {
    if (Ot(e) !== e) throw Error(N(188))
}

function qd(e) {
    var t = e.alternate;
    if (!t) {
        if (t = Ot(e), t === null) throw Error(N(188));
        return t !== e ? null : e
    }
    for (var n = e, r = t;;) {
        var l = n.return;
        if (l === null) break;
        var o = l.alternate;
        if (o === null) {
            if (r = l.return, r !== null) {
                n = r;
                continue
            }
            break
        }
        if (l.child === o.child) {
            for (o = l.child; o;) {
                if (o === n) return _a(l), e;
                if (o === r) return _a(l), t;
                o = o.sibling
            }
            throw Error(N(188))
        }
        if (n.return !== r.return) n = l, r = o;
        else {
            for (var i = !1, s = l.child; s;) {
                if (s === n) {
                    i = !0, n = l, r = o;
                    break
                }
                if (s === r) {
                    i = !0, r = l, n = o;
                    break
                }
                s = s.sibling
            }
            if (!i) {
                for (s = o.child; s;) {
                    if (s === n) {
                        i = !0, n = o, r = l;
                        break
                    }
                    if (s === r) {
                        i = !0, r = o, n = l;
                        break
                    }
                    s = s.sibling
                }
                if (!i) throw Error(N(189))
            }
        }
        if (n.alternate !== r) throw Error(N(190))
    }
    if (n.tag !== 3) throw Error(N(188));
    return n.stateNode.current === n ? e : t
}

function hu(e) {
    return e = qd(e), e !== null ? mu(e) : null
}

function mu(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null;) {
        var t = mu(e);
        if (t !== null) return t;
        e = e.sibling
    }
    return null
}
var gu = ke.unstable_scheduleCallback,
    Ra = ke.unstable_cancelCallback,
    Zd = ke.unstable_shouldYield,
    Jd = ke.unstable_requestPaint,
    Y = ke.unstable_now,
    ef = ke.unstable_getCurrentPriorityLevel,
    Fi = ke.unstable_ImmediatePriority,
    yu = ke.unstable_UserBlockingPriority,
    tl = ke.unstable_NormalPriority,
    tf = ke.unstable_LowPriority,
    vu = ke.unstable_IdlePriority,
    jl = null,
    Ie = null;

function nf(e) {
    if (Ie && typeof Ie.onCommitFiberRoot == "function") try {
        Ie.onCommitFiberRoot(jl, e, void 0, (e.current.flags & 128) === 128)
    } catch {}
}
var ze = Math.clz32 ? Math.clz32 : of ,
    rf = Math.log,
    lf = Math.LN2;

function of (e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (rf(e) / lf | 0) | 0
}
var jr = 64,
    Cr = 4194304;

function Ln(e) {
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
            return e
    }
}

function nl(e, t) {
    var n = e.pendingLanes;
    if (n === 0) return 0;
    var r = 0,
        l = e.suspendedLanes,
        o = e.pingedLanes,
        i = n & 268435455;
    if (i !== 0) {
        var s = i & ~l;
        s !== 0 ? r = Ln(s) : (o &= i, o !== 0 && (r = Ln(o)))
    } else i = n & ~l, i !== 0 ? r = Ln(i) : o !== 0 && (r = Ln(o));
    if (r === 0) return 0;
    if (t !== 0 && t !== r && !(t & l) && (l = r & -r, o = t & -t, l >= o || l === 16 && (o & 4194240) !== 0)) return t;
    if (r & 4 && (r |= n & 16), t = e.entangledLanes, t !== 0)
        for (e = e.entanglements, t &= r; 0 < t;) n = 31 - ze(t), l = 1 << n, r |= e[n], t &= ~l;
    return r
}

function af(e, t) {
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
            return -1
    }
}

function sf(e, t) {
    for (var n = e.suspendedLanes, r = e.pingedLanes, l = e.expirationTimes, o = e.pendingLanes; 0 < o;) {
        var i = 31 - ze(o),
            s = 1 << i,
            u = l[i];
        u === -1 ? (!(s & n) || s & r) && (l[i] = af(s, t)) : u <= t && (e.expiredLanes |= s), o &= ~s
    }
}

function Ao(e) {
    return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0
}

function xu() {
    var e = jr;
    return jr <<= 1, !(jr & 4194240) && (jr = 64), e
}

function Xl(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t
}

function dr(e, t, n) {
    e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - ze(t), e[t] = n
}

function uf(e, t) {
    var n = e.pendingLanes & ~t;
    e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
    var r = e.eventTimes;
    for (e = e.expirationTimes; 0 < n;) {
        var l = 31 - ze(n),
            o = 1 << l;
        t[l] = 0, r[l] = -1, e[l] = -1, n &= ~o
    }
}

function _i(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n;) {
        var r = 31 - ze(n),
            l = 1 << r;
        l & t | e[r] & t && (e[r] |= t), n &= ~l
    }
}
var T = 0;

function wu(e) {
    return e &= -e, 1 < e ? 4 < e ? e & 268435455 ? 16 : 536870912 : 4 : 1
}
var ku, Ri, Nu, Su, ju, Oo = !1,
    Er = [],
    ct = null,
    dt = null,
    ft = null,
    Gn = new Map,
    Xn = new Map,
    it = [],
    cf = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");

function La(e, t) {
    switch (e) {
        case "focusin":
        case "focusout":
            ct = null;
            break;
        case "dragenter":
        case "dragleave":
            dt = null;
            break;
        case "mouseover":
        case "mouseout":
            ft = null;
            break;
        case "pointerover":
        case "pointerout":
            Gn.delete(t.pointerId);
            break;
        case "gotpointercapture":
        case "lostpointercapture":
            Xn.delete(t.pointerId)
    }
}

function jn(e, t, n, r, l, o) {
    return e === null || e.nativeEvent !== o ? (e = {
        blockedOn: t,
        domEventName: n,
        eventSystemFlags: r,
        nativeEvent: o,
        targetContainers: [l]
    }, t !== null && (t = pr(t), t !== null && Ri(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, l !== null && t.indexOf(l) === -1 && t.push(l), e)
}

function df(e, t, n, r, l) {
    switch (t) {
        case "focusin":
            return ct = jn(ct, e, t, n, r, l), !0;
        case "dragenter":
            return dt = jn(dt, e, t, n, r, l), !0;
        case "mouseover":
            return ft = jn(ft, e, t, n, r, l), !0;
        case "pointerover":
            var o = l.pointerId;
            return Gn.set(o, jn(Gn.get(o) || null, e, t, n, r, l)), !0;
        case "gotpointercapture":
            return o = l.pointerId, Xn.set(o, jn(Xn.get(o) || null, e, t, n, r, l)), !0
    }
    return !1
}

function Cu(e) {
    var t = bt(e.target);
    if (t !== null) {
        var n = Ot(t);
        if (n !== null) {
            if (t = n.tag, t === 13) {
                if (t = pu(n), t !== null) {
                    e.blockedOn = t, ju(e.priority, function() {
                        Nu(n)
                    });
                    return
                }
            } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
                e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
                return
            }
        }
    }
    e.blockedOn = null
}

function Ir(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length;) {
        var n = Bo(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
        if (n === null) {
            n = e.nativeEvent;
            var r = new n.constructor(n.type, n);
            Lo = r, n.target.dispatchEvent(r), Lo = null
        } else return t = pr(n), t !== null && Ri(t), e.blockedOn = n, !1;
        t.shift()
    }
    return !0
}

function za(e, t, n) {
    Ir(e) && n.delete(t)
}

function ff() {
    Oo = !1, ct !== null && Ir(ct) && (ct = null), dt !== null && Ir(dt) && (dt = null), ft !== null && Ir(ft) && (ft = null), Gn.forEach(za), Xn.forEach(za)
}

function Cn(e, t) {
    e.blockedOn === t && (e.blockedOn = null, Oo || (Oo = !0, ke.unstable_scheduleCallback(ke.unstable_NormalPriority, ff)))
}

function qn(e) {
    function t(l) {
        return Cn(l, e)
    }
    if (0 < Er.length) {
        Cn(Er[0], e);
        for (var n = 1; n < Er.length; n++) {
            var r = Er[n];
            r.blockedOn === e && (r.blockedOn = null)
        }
    }
    for (ct !== null && Cn(ct, e), dt !== null && Cn(dt, e), ft !== null && Cn(ft, e), Gn.forEach(t), Xn.forEach(t), n = 0; n < it.length; n++) r = it[n], r.blockedOn === e && (r.blockedOn = null);
    for (; 0 < it.length && (n = it[0], n.blockedOn === null);) Cu(n), n.blockedOn === null && it.shift()
}
var ln = tt.ReactCurrentBatchConfig,
    rl = !0;

function pf(e, t, n, r) {
    var l = T,
        o = ln.transition;
    ln.transition = null;
    try {
        T = 1, Li(e, t, n, r)
    } finally {
        T = l, ln.transition = o
    }
}

function hf(e, t, n, r) {
    var l = T,
        o = ln.transition;
    ln.transition = null;
    try {
        T = 4, Li(e, t, n, r)
    } finally {
        T = l, ln.transition = o
    }
}

function Li(e, t, n, r) {
    if (rl) {
        var l = Bo(e, t, n, r);
        if (l === null) io(e, t, r, ll, n), La(e, r);
        else if (df(l, e, t, n, r)) r.stopPropagation();
        else if (La(e, r), t & 4 && -1 < cf.indexOf(e)) {
            for (; l !== null;) {
                var o = pr(l);
                if (o !== null && ku(o), o = Bo(e, t, n, r), o === null && io(e, t, r, ll, n), o === l) break;
                l = o
            }
            l !== null && r.stopPropagation()
        } else io(e, t, r, null, n)
    }
}
var ll = null;

function Bo(e, t, n, r) {
    if (ll = null, e = Di(r), e = bt(e), e !== null)
        if (t = Ot(e), t === null) e = null;
        else if (n = t.tag, n === 13) {
        if (e = pu(t), e !== null) return e;
        e = null
    } else if (n === 3) {
        if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
        e = null
    } else t !== e && (e = null);
    return ll = e, null
}

function Eu(e) {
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
            switch (ef()) {
                case Fi:
                    return 1;
                case yu:
                    return 4;
                case tl:
                case tf:
                    return 16;
                case vu:
                    return 536870912;
                default:
                    return 16
            }
        default:
            return 16
    }
}
var st = null,
    zi = null,
    $r = null;

function bu() {
    if ($r) return $r;
    var e, t = zi,
        n = t.length,
        r, l = "value" in st ? st.value : st.textContent,
        o = l.length;
    for (e = 0; e < n && t[e] === l[e]; e++);
    var i = n - e;
    for (r = 1; r <= i && t[n - r] === l[o - r]; r++);
    return $r = l.slice(e, 1 < r ? 1 - r : void 0)
}

function Wr(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0
}

function br() {
    return !0
}

function Ma() {
    return !1
}

function Se(e) {
    function t(n, r, l, o, i) {
        this._reactName = n, this._targetInst = l, this.type = r, this.nativeEvent = o, this.target = i, this.currentTarget = null;
        for (var s in e) e.hasOwnProperty(s) && (n = e[s], this[s] = n ? n(o) : o[s]);
        return this.isDefaultPrevented = (o.defaultPrevented != null ? o.defaultPrevented : o.returnValue === !1) ? br : Ma, this.isPropagationStopped = Ma, this
    }
    return V(t.prototype, {
        preventDefault: function() {
            this.defaultPrevented = !0;
            var n = this.nativeEvent;
            n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = br)
        },
        stopPropagation: function() {
            var n = this.nativeEvent;
            n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = br)
        },
        persist: function() {},
        isPersistent: br
    }), t
}
var gn = {
        eventPhase: 0,
        bubbles: 0,
        cancelable: 0,
        timeStamp: function(e) {
            return e.timeStamp || Date.now()
        },
        defaultPrevented: 0,
        isTrusted: 0
    },
    Mi = Se(gn),
    fr = V({}, gn, {
        view: 0,
        detail: 0
    }),
    mf = Se(fr),
    ql, Zl, En, Cl = V({}, fr, {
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
        getModifierState: Ti,
        button: 0,
        buttons: 0,
        relatedTarget: function(e) {
            return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget
        },
        movementX: function(e) {
            return "movementX" in e ? e.movementX : (e !== En && (En && e.type === "mousemove" ? (ql = e.screenX - En.screenX, Zl = e.screenY - En.screenY) : Zl = ql = 0, En = e), ql)
        },
        movementY: function(e) {
            return "movementY" in e ? e.movementY : Zl
        }
    }),
    Ta = Se(Cl),
    gf = V({}, Cl, {
        dataTransfer: 0
    }),
    yf = Se(gf),
    vf = V({}, fr, {
        relatedTarget: 0
    }),
    Jl = Se(vf),
    xf = V({}, gn, {
        animationName: 0,
        elapsedTime: 0,
        pseudoElement: 0
    }),
    wf = Se(xf),
    kf = V({}, gn, {
        clipboardData: function(e) {
            return "clipboardData" in e ? e.clipboardData : window.clipboardData
        }
    }),
    Nf = Se(kf),
    Sf = V({}, gn, {
        data: 0
    }),
    Aa = Se(Sf),
    jf = {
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
    },
    Cf = {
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
    },
    Ef = {
        Alt: "altKey",
        Control: "ctrlKey",
        Meta: "metaKey",
        Shift: "shiftKey"
    };

function bf(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = Ef[e]) ? !!t[e] : !1
}

function Ti() {
    return bf
}
var Pf = V({}, fr, {
        key: function(e) {
            if (e.key) {
                var t = jf[e.key] || e.key;
                if (t !== "Unidentified") return t
            }
            return e.type === "keypress" ? (e = Wr(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Cf[e.keyCode] || "Unidentified" : ""
        },
        code: 0,
        location: 0,
        ctrlKey: 0,
        shiftKey: 0,
        altKey: 0,
        metaKey: 0,
        repeat: 0,
        locale: 0,
        getModifierState: Ti,
        charCode: function(e) {
            return e.type === "keypress" ? Wr(e) : 0
        },
        keyCode: function(e) {
            return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0
        },
        which: function(e) {
            return e.type === "keypress" ? Wr(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0
        }
    }),
    Df = Se(Pf),
    Ff = V({}, Cl, {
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
    }),
    Oa = Se(Ff),
    _f = V({}, fr, {
        touches: 0,
        targetTouches: 0,
        changedTouches: 0,
        altKey: 0,
        metaKey: 0,
        ctrlKey: 0,
        shiftKey: 0,
        getModifierState: Ti
    }),
    Rf = Se(_f),
    Lf = V({}, gn, {
        propertyName: 0,
        elapsedTime: 0,
        pseudoElement: 0
    }),
    zf = Se(Lf),
    Mf = V({}, Cl, {
        deltaX: function(e) {
            return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0
        },
        deltaY: function(e) {
            return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0
        },
        deltaZ: 0,
        deltaMode: 0
    }),
    Tf = Se(Mf),
    Af = [9, 13, 27, 32],
    Ai = Xe && "CompositionEvent" in window,
    An = null;
Xe && "documentMode" in document && (An = document.documentMode);
var Of = Xe && "TextEvent" in window && !An,
    Pu = Xe && (!Ai || An && 8 < An && 11 >= An),
    Ba = " ",
    Ia = !1;

function Du(e, t) {
    switch (e) {
        case "keyup":
            return Af.indexOf(t.keyCode) !== -1;
        case "keydown":
            return t.keyCode !== 229;
        case "keypress":
        case "mousedown":
        case "focusout":
            return !0;
        default:
            return !1
    }
}

function Fu(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null
}
var Ht = !1;

function Bf(e, t) {
    switch (e) {
        case "compositionend":
            return Fu(t);
        case "keypress":
            return t.which !== 32 ? null : (Ia = !0, Ba);
        case "textInput":
            return e = t.data, e === Ba && Ia ? null : e;
        default:
            return null
    }
}

function If(e, t) {
    if (Ht) return e === "compositionend" || !Ai && Du(e, t) ? (e = bu(), $r = zi = st = null, Ht = !1, e) : null;
    switch (e) {
        case "paste":
            return null;
        case "keypress":
            if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
                if (t.char && 1 < t.char.length) return t.char;
                if (t.which) return String.fromCharCode(t.which)
            }
            return null;
        case "compositionend":
            return Pu && t.locale !== "ko" ? null : t.data;
        default:
            return null
    }
}
var $f = {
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

function $a(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!$f[e.type] : t === "textarea"
}

function _u(e, t, n, r) {
    su(r), t = ol(t, "onChange"), 0 < t.length && (n = new Mi("onChange", "change", null, n, r), e.push({
        event: n,
        listeners: t
    }))
}
var On = null,
    Zn = null;

function Wf(e) {
    Wu(e, 0)
}

function El(e) {
    var t = Kt(e);
    if (tu(t)) return e
}

function Uf(e, t) {
    if (e === "change") return t
}
var Ru = !1;
if (Xe) {
    var eo;
    if (Xe) {
        var to = "oninput" in document;
        if (!to) {
            var Wa = document.createElement("div");
            Wa.setAttribute("oninput", "return;"), to = typeof Wa.oninput == "function"
        }
        eo = to
    } else eo = !1;
    Ru = eo && (!document.documentMode || 9 < document.documentMode)
}

function Ua() {
    On && (On.detachEvent("onpropertychange", Lu), Zn = On = null)
}

function Lu(e) {
    if (e.propertyName === "value" && El(Zn)) {
        var t = [];
        _u(t, Zn, e, Di(e)), fu(Wf, t)
    }
}

function Hf(e, t, n) {
    e === "focusin" ? (Ua(), On = t, Zn = n, On.attachEvent("onpropertychange", Lu)) : e === "focusout" && Ua()
}

function Vf(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return El(Zn)
}

function Qf(e, t) {
    if (e === "click") return El(t)
}

function Kf(e, t) {
    if (e === "input" || e === "change") return El(t)
}

function Yf(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t
}
var Te = typeof Object.is == "function" ? Object.is : Yf;

function Jn(e, t) {
    if (Te(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
    var n = Object.keys(e),
        r = Object.keys(t);
    if (n.length !== r.length) return !1;
    for (r = 0; r < n.length; r++) {
        var l = n[r];
        if (!ko.call(t, l) || !Te(e[l], t[l])) return !1
    }
    return !0
}

function Ha(e) {
    for (; e && e.firstChild;) e = e.firstChild;
    return e
}

function Va(e, t) {
    var n = Ha(e);
    e = 0;
    for (var r; n;) {
        if (n.nodeType === 3) {
            if (r = e + n.textContent.length, e <= t && r >= t) return {
                node: n,
                offset: t - e
            };
            e = r
        }
        e: {
            for (; n;) {
                if (n.nextSibling) {
                    n = n.nextSibling;
                    break e
                }
                n = n.parentNode
            }
            n = void 0
        }
        n = Ha(n)
    }
}

function zu(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? zu(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1
}

function Mu() {
    for (var e = window, t = Zr(); t instanceof e.HTMLIFrameElement;) {
        try {
            var n = typeof t.contentWindow.location.href == "string"
        } catch {
            n = !1
        }
        if (n) e = t.contentWindow;
        else break;
        t = Zr(e.document)
    }
    return t
}

function Oi(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true")
}

function Gf(e) {
    var t = Mu(),
        n = e.focusedElem,
        r = e.selectionRange;
    if (t !== n && n && n.ownerDocument && zu(n.ownerDocument.documentElement, n)) {
        if (r !== null && Oi(n)) {
            if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
            else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
                e = e.getSelection();
                var l = n.textContent.length,
                    o = Math.min(r.start, l);
                r = r.end === void 0 ? o : Math.min(r.end, l), !e.extend && o > r && (l = r, r = o, o = l), l = Va(n, o);
                var i = Va(n, r);
                l && i && (e.rangeCount !== 1 || e.anchorNode !== l.node || e.anchorOffset !== l.offset || e.focusNode !== i.node || e.focusOffset !== i.offset) && (t = t.createRange(), t.setStart(l.node, l.offset), e.removeAllRanges(), o > r ? (e.addRange(t), e.extend(i.node, i.offset)) : (t.setEnd(i.node, i.offset), e.addRange(t)))
            }
        }
        for (t = [], e = n; e = e.parentNode;) e.nodeType === 1 && t.push({
            element: e,
            left: e.scrollLeft,
            top: e.scrollTop
        });
        for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++) e = t[n], e.element.scrollLeft = e.left, e.element.scrollTop = e.top
    }
}
var Xf = Xe && "documentMode" in document && 11 >= document.documentMode,
    Vt = null,
    Io = null,
    Bn = null,
    $o = !1;

function Qa(e, t, n) {
    var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    $o || Vt == null || Vt !== Zr(r) || (r = Vt, "selectionStart" in r && Oi(r) ? r = {
        start: r.selectionStart,
        end: r.selectionEnd
    } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = {
        anchorNode: r.anchorNode,
        anchorOffset: r.anchorOffset,
        focusNode: r.focusNode,
        focusOffset: r.focusOffset
    }), Bn && Jn(Bn, r) || (Bn = r, r = ol(Io, "onSelect"), 0 < r.length && (t = new Mi("onSelect", "select", null, t, n), e.push({
        event: t,
        listeners: r
    }), t.target = Vt)))
}

function Pr(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n
}
var Qt = {
        animationend: Pr("Animation", "AnimationEnd"),
        animationiteration: Pr("Animation", "AnimationIteration"),
        animationstart: Pr("Animation", "AnimationStart"),
        transitionend: Pr("Transition", "TransitionEnd")
    },
    no = {},
    Tu = {};
Xe && (Tu = document.createElement("div").style, "AnimationEvent" in window || (delete Qt.animationend.animation, delete Qt.animationiteration.animation, delete Qt.animationstart.animation), "TransitionEvent" in window || delete Qt.transitionend.transition);

function bl(e) {
    if (no[e]) return no[e];
    if (!Qt[e]) return e;
    var t = Qt[e],
        n;
    for (n in t)
        if (t.hasOwnProperty(n) && n in Tu) return no[e] = t[n];
    return e
}
var Au = bl("animationend"),
    Ou = bl("animationiteration"),
    Bu = bl("animationstart"),
    Iu = bl("transitionend"),
    $u = new Map,
    Ka = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");

function wt(e, t) {
    $u.set(e, t), At(t, [e])
}
for (var ro = 0; ro < Ka.length; ro++) {
    var lo = Ka[ro],
        qf = lo.toLowerCase(),
        Zf = lo[0].toUpperCase() + lo.slice(1);
    wt(qf, "on" + Zf)
}
wt(Au, "onAnimationEnd");
wt(Ou, "onAnimationIteration");
wt(Bu, "onAnimationStart");
wt("dblclick", "onDoubleClick");
wt("focusin", "onFocus");
wt("focusout", "onBlur");
wt(Iu, "onTransitionEnd");
sn("onMouseEnter", ["mouseout", "mouseover"]);
sn("onMouseLeave", ["mouseout", "mouseover"]);
sn("onPointerEnter", ["pointerout", "pointerover"]);
sn("onPointerLeave", ["pointerout", "pointerover"]);
At("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
At("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
At("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
At("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
At("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
At("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
var zn = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),
    Jf = new Set("cancel close invalid load scroll toggle".split(" ").concat(zn));

function Ya(e, t, n) {
    var r = e.type || "unknown-event";
    e.currentTarget = n, Xd(r, t, void 0, e), e.currentTarget = null
}

function Wu(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
        var r = e[n],
            l = r.event;
        r = r.listeners;
        e: {
            var o = void 0;
            if (t)
                for (var i = r.length - 1; 0 <= i; i--) {
                    var s = r[i],
                        u = s.instance,
                        c = s.currentTarget;
                    if (s = s.listener, u !== o && l.isPropagationStopped()) break e;
                    Ya(l, s, c), o = u
                } else
                    for (i = 0; i < r.length; i++) {
                        if (s = r[i], u = s.instance, c = s.currentTarget, s = s.listener, u !== o && l.isPropagationStopped()) break e;
                        Ya(l, s, c), o = u
                    }
        }
    }
    if (el) throw e = To, el = !1, To = null, e
}

function O(e, t) {
    var n = t[Qo];
    n === void 0 && (n = t[Qo] = new Set);
    var r = e + "__bubble";
    n.has(r) || (Uu(t, e, 2, !1), n.add(r))
}

function oo(e, t, n) {
    var r = 0;
    t && (r |= 4), Uu(n, e, r, t)
}
var Dr = "_reactListening" + Math.random().toString(36).slice(2);

function er(e) {
    if (!e[Dr]) {
        e[Dr] = !0, Xs.forEach(function(n) {
            n !== "selectionchange" && (Jf.has(n) || oo(n, !1, e), oo(n, !0, e))
        });
        var t = e.nodeType === 9 ? e : e.ownerDocument;
        t === null || t[Dr] || (t[Dr] = !0, oo("selectionchange", !1, t))
    }
}

function Uu(e, t, n, r) {
    switch (Eu(t)) {
        case 1:
            var l = pf;
            break;
        case 4:
            l = hf;
            break;
        default:
            l = Li
    }
    n = l.bind(null, t, n, e), l = void 0, !Mo || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (l = !0), r ? l !== void 0 ? e.addEventListener(t, n, {
        capture: !0,
        passive: l
    }) : e.addEventListener(t, n, !0) : l !== void 0 ? e.addEventListener(t, n, {
        passive: l
    }) : e.addEventListener(t, n, !1)
}

function io(e, t, n, r, l) {
    var o = r;
    if (!(t & 1) && !(t & 2) && r !== null) e: for (;;) {
        if (r === null) return;
        var i = r.tag;
        if (i === 3 || i === 4) {
            var s = r.stateNode.containerInfo;
            if (s === l || s.nodeType === 8 && s.parentNode === l) break;
            if (i === 4)
                for (i = r.return; i !== null;) {
                    var u = i.tag;
                    if ((u === 3 || u === 4) && (u = i.stateNode.containerInfo, u === l || u.nodeType === 8 && u.parentNode === l)) return;
                    i = i.return
                }
            for (; s !== null;) {
                if (i = bt(s), i === null) return;
                if (u = i.tag, u === 5 || u === 6) {
                    r = o = i;
                    continue e
                }
                s = s.parentNode
            }
        }
        r = r.return
    }
    fu(function() {
        var c = o,
            m = Di(n),
            g = [];
        e: {
            var h = $u.get(e);
            if (h !== void 0) {
                var k = Mi,
                    v = e;
                switch (e) {
                    case "keypress":
                        if (Wr(n) === 0) break e;
                    case "keydown":
                    case "keyup":
                        k = Df;
                        break;
                    case "focusin":
                        v = "focus", k = Jl;
                        break;
                    case "focusout":
                        v = "blur", k = Jl;
                        break;
                    case "beforeblur":
                    case "afterblur":
                        k = Jl;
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
                        k = Ta;
                        break;
                    case "drag":
                    case "dragend":
                    case "dragenter":
                    case "dragexit":
                    case "dragleave":
                    case "dragover":
                    case "dragstart":
                    case "drop":
                        k = yf;
                        break;
                    case "touchcancel":
                    case "touchend":
                    case "touchmove":
                    case "touchstart":
                        k = Rf;
                        break;
                    case Au:
                    case Ou:
                    case Bu:
                        k = wf;
                        break;
                    case Iu:
                        k = zf;
                        break;
                    case "scroll":
                        k = mf;
                        break;
                    case "wheel":
                        k = Tf;
                        break;
                    case "copy":
                    case "cut":
                    case "paste":
                        k = Nf;
                        break;
                    case "gotpointercapture":
                    case "lostpointercapture":
                    case "pointercancel":
                    case "pointerdown":
                    case "pointermove":
                    case "pointerout":
                    case "pointerover":
                    case "pointerup":
                        k = Oa
                }
                var x = (t & 4) !== 0,
                    C = !x && e === "scroll",
                    f = x ? h !== null ? h + "Capture" : null : h;
                x = [];
                for (var d = c, p; d !== null;) {
                    p = d;
                    var w = p.stateNode;
                    if (p.tag === 5 && w !== null && (p = w, f !== null && (w = Yn(d, f), w != null && x.push(tr(d, w, p)))), C) break;
                    d = d.return
                }
                0 < x.length && (h = new k(h, v, null, n, m), g.push({
                    event: h,
                    listeners: x
                }))
            }
        }
        if (!(t & 7)) {
            e: {
                if (h = e === "mouseover" || e === "pointerover", k = e === "mouseout" || e === "pointerout", h && n !== Lo && (v = n.relatedTarget || n.fromElement) && (bt(v) || v[qe])) break e;
                if ((k || h) && (h = m.window === m ? m : (h = m.ownerDocument) ? h.defaultView || h.parentWindow : window, k ? (v = n.relatedTarget || n.toElement, k = c, v = v ? bt(v) : null, v !== null && (C = Ot(v), v !== C || v.tag !== 5 && v.tag !== 6) && (v = null)) : (k = null, v = c), k !== v)) {
                    if (x = Ta, w = "onMouseLeave", f = "onMouseEnter", d = "mouse", (e === "pointerout" || e === "pointerover") && (x = Oa, w = "onPointerLeave", f = "onPointerEnter", d = "pointer"), C = k == null ? h : Kt(k), p = v == null ? h : Kt(v), h = new x(w, d + "leave", k, n, m), h.target = C, h.relatedTarget = p, w = null, bt(m) === c && (x = new x(f, d + "enter", v, n, m), x.target = p, x.relatedTarget = C, w = x), C = w, k && v) t: {
                        for (x = k, f = v, d = 0, p = x; p; p = It(p)) d++;
                        for (p = 0, w = f; w; w = It(w)) p++;
                        for (; 0 < d - p;) x = It(x),
                        d--;
                        for (; 0 < p - d;) f = It(f),
                        p--;
                        for (; d--;) {
                            if (x === f || f !== null && x === f.alternate) break t;
                            x = It(x), f = It(f)
                        }
                        x = null
                    }
                    else x = null;
                    k !== null && Ga(g, h, k, x, !1), v !== null && C !== null && Ga(g, C, v, x, !0)
                }
            }
            e: {
                if (h = c ? Kt(c) : window, k = h.nodeName && h.nodeName.toLowerCase(), k === "select" || k === "input" && h.type === "file") var S = Uf;
                else if ($a(h))
                    if (Ru) S = Kf;
                    else {
                        S = Vf;
                        var P = Hf
                    }
                else(k = h.nodeName) && k.toLowerCase() === "input" && (h.type === "checkbox" || h.type === "radio") && (S = Qf);
                if (S && (S = S(e, c))) {
                    _u(g, S, n, m);
                    break e
                }
                P && P(e, h, c),
                e === "focusout" && (P = h._wrapperState) && P.controlled && h.type === "number" && Po(h, "number", h.value)
            }
            switch (P = c ? Kt(c) : window, e) {
                case "focusin":
                    ($a(P) || P.contentEditable === "true") && (Vt = P, Io = c, Bn = null);
                    break;
                case "focusout":
                    Bn = Io = Vt = null;
                    break;
                case "mousedown":
                    $o = !0;
                    break;
                case "contextmenu":
                case "mouseup":
                case "dragend":
                    $o = !1, Qa(g, n, m);
                    break;
                case "selectionchange":
                    if (Xf) break;
                case "keydown":
                case "keyup":
                    Qa(g, n, m)
            }
            var b;
            if (Ai) e: {
                switch (e) {
                    case "compositionstart":
                        var D = "onCompositionStart";
                        break e;
                    case "compositionend":
                        D = "onCompositionEnd";
                        break e;
                    case "compositionupdate":
                        D = "onCompositionUpdate";
                        break e
                }
                D = void 0
            }
            else Ht ? Du(e, n) && (D = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (D = "onCompositionStart");D && (Pu && n.locale !== "ko" && (Ht || D !== "onCompositionStart" ? D === "onCompositionEnd" && Ht && (b = bu()) : (st = m, zi = "value" in st ? st.value : st.textContent, Ht = !0)), P = ol(c, D), 0 < P.length && (D = new Aa(D, e, null, n, m), g.push({
                event: D,
                listeners: P
            }), b ? D.data = b : (b = Fu(n), b !== null && (D.data = b)))),
            (b = Of ? Bf(e, n) : If(e, n)) && (c = ol(c, "onBeforeInput"), 0 < c.length && (m = new Aa("onBeforeInput", "beforeinput", null, n, m), g.push({
                event: m,
                listeners: c
            }), m.data = b))
        }
        Wu(g, t)
    })
}

function tr(e, t, n) {
    return {
        instance: e,
        listener: t,
        currentTarget: n
    }
}

function ol(e, t) {
    for (var n = t + "Capture", r = []; e !== null;) {
        var l = e,
            o = l.stateNode;
        l.tag === 5 && o !== null && (l = o, o = Yn(e, n), o != null && r.unshift(tr(e, o, l)), o = Yn(e, t), o != null && r.push(tr(e, o, l))), e = e.return
    }
    return r
}

function It(e) {
    if (e === null) return null;
    do e = e.return; while (e && e.tag !== 5);
    return e || null
}

function Ga(e, t, n, r, l) {
    for (var o = t._reactName, i = []; n !== null && n !== r;) {
        var s = n,
            u = s.alternate,
            c = s.stateNode;
        if (u !== null && u === r) break;
        s.tag === 5 && c !== null && (s = c, l ? (u = Yn(n, o), u != null && i.unshift(tr(n, u, s))) : l || (u = Yn(n, o), u != null && i.push(tr(n, u, s)))), n = n.return
    }
    i.length !== 0 && e.push({
        event: t,
        listeners: i
    })
}
var ep = /\r\n?/g,
    tp = /\u0000|\uFFFD/g;

function Xa(e) {
    return (typeof e == "string" ? e : "" + e).replace(ep, `
`).replace(tp, "")
}

function Fr(e, t, n) {
    if (t = Xa(t), Xa(e) !== t && n) throw Error(N(425))
}

function il() {}
var Wo = null,
    Uo = null;

function Ho(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null
}
var Vo = typeof setTimeout == "function" ? setTimeout : void 0,
    np = typeof clearTimeout == "function" ? clearTimeout : void 0,
    qa = typeof Promise == "function" ? Promise : void 0,
    rp = typeof queueMicrotask == "function" ? queueMicrotask : typeof qa < "u" ? function(e) {
        return qa.resolve(null).then(e).catch(lp)
    } : Vo;

function lp(e) {
    setTimeout(function() {
        throw e
    })
}

function ao(e, t) {
    var n = t,
        r = 0;
    do {
        var l = n.nextSibling;
        if (e.removeChild(n), l && l.nodeType === 8)
            if (n = l.data, n === "/$") {
                if (r === 0) {
                    e.removeChild(l), qn(t);
                    return
                }
                r--
            } else n !== "$" && n !== "$?" && n !== "$!" || r++;
        n = l
    } while (n);
    qn(t)
}

function pt(e) {
    for (; e != null; e = e.nextSibling) {
        var t = e.nodeType;
        if (t === 1 || t === 3) break;
        if (t === 8) {
            if (t = e.data, t === "$" || t === "$!" || t === "$?") break;
            if (t === "/$") return null
        }
    }
    return e
}

function Za(e) {
    e = e.previousSibling;
    for (var t = 0; e;) {
        if (e.nodeType === 8) {
            var n = e.data;
            if (n === "$" || n === "$!" || n === "$?") {
                if (t === 0) return e;
                t--
            } else n === "/$" && t++
        }
        e = e.previousSibling
    }
    return null
}
var yn = Math.random().toString(36).slice(2),
    Be = "__reactFiber$" + yn,
    nr = "__reactProps$" + yn,
    qe = "__reactContainer$" + yn,
    Qo = "__reactEvents$" + yn,
    op = "__reactListeners$" + yn,
    ip = "__reactHandles$" + yn;

function bt(e) {
    var t = e[Be];
    if (t) return t;
    for (var n = e.parentNode; n;) {
        if (t = n[qe] || n[Be]) {
            if (n = t.alternate, t.child !== null || n !== null && n.child !== null)
                for (e = Za(e); e !== null;) {
                    if (n = e[Be]) return n;
                    e = Za(e)
                }
            return t
        }
        e = n, n = e.parentNode
    }
    return null
}

function pr(e) {
    return e = e[Be] || e[qe], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e
}

function Kt(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(N(33))
}

function Pl(e) {
    return e[nr] || null
}
var Ko = [],
    Yt = -1;

function kt(e) {
    return {
        current: e
    }
}

function B(e) {
    0 > Yt || (e.current = Ko[Yt], Ko[Yt] = null, Yt--)
}

function A(e, t) {
    Yt++, Ko[Yt] = e.current, e.current = t
}
var xt = {},
    ae = kt(xt),
    me = kt(!1),
    Rt = xt;

function un(e, t) {
    var n = e.type.contextTypes;
    if (!n) return xt;
    var r = e.stateNode;
    if (r && r.__reactInternalMemoizedUnmaskedChildContext === t) return r.__reactInternalMemoizedMaskedChildContext;
    var l = {},
        o;
    for (o in n) l[o] = t[o];
    return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = l), l
}

function ge(e) {
    return e = e.childContextTypes, e != null
}

function al() {
    B(me), B(ae)
}

function Ja(e, t, n) {
    if (ae.current !== xt) throw Error(N(168));
    A(ae, t), A(me, n)
}

function Hu(e, t, n) {
    var r = e.stateNode;
    if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
    r = r.getChildContext();
    for (var l in r)
        if (!(l in t)) throw Error(N(108, Ud(e) || "Unknown", l));
    return V({}, n, r)
}

function sl(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || xt, Rt = ae.current, A(ae, e), A(me, me.current), !0
}

function es(e, t, n) {
    var r = e.stateNode;
    if (!r) throw Error(N(169));
    n ? (e = Hu(e, t, Rt), r.__reactInternalMemoizedMergedChildContext = e, B(me), B(ae), A(ae, e)) : B(me), A(me, n)
}
var Ve = null,
    Dl = !1,
    so = !1;

function Vu(e) {
    Ve === null ? Ve = [e] : Ve.push(e)
}

function ap(e) {
    Dl = !0, Vu(e)
}

function Nt() {
    if (!so && Ve !== null) {
        so = !0;
        var e = 0,
            t = T;
        try {
            var n = Ve;
            for (T = 1; e < n.length; e++) {
                var r = n[e];
                do r = r(!0); while (r !== null)
            }
            Ve = null, Dl = !1
        } catch (l) {
            throw Ve !== null && (Ve = Ve.slice(e + 1)), gu(Fi, Nt), l
        } finally {
            T = t, so = !1
        }
    }
    return null
}
var Gt = [],
    Xt = 0,
    ul = null,
    cl = 0,
    je = [],
    Ce = 0,
    Lt = null,
    Qe = 1,
    Ke = "";

function Ct(e, t) {
    Gt[Xt++] = cl, Gt[Xt++] = ul, ul = e, cl = t
}

function Qu(e, t, n) {
    je[Ce++] = Qe, je[Ce++] = Ke, je[Ce++] = Lt, Lt = e;
    var r = Qe;
    e = Ke;
    var l = 32 - ze(r) - 1;
    r &= ~(1 << l), n += 1;
    var o = 32 - ze(t) + l;
    if (30 < o) {
        var i = l - l % 5;
        o = (r & (1 << i) - 1).toString(32), r >>= i, l -= i, Qe = 1 << 32 - ze(t) + l | n << l | r, Ke = o + e
    } else Qe = 1 << o | n << l | r, Ke = e
}

function Bi(e) {
    e.return !== null && (Ct(e, 1), Qu(e, 1, 0))
}

function Ii(e) {
    for (; e === ul;) ul = Gt[--Xt], Gt[Xt] = null, cl = Gt[--Xt], Gt[Xt] = null;
    for (; e === Lt;) Lt = je[--Ce], je[Ce] = null, Ke = je[--Ce], je[Ce] = null, Qe = je[--Ce], je[Ce] = null
}
var we = null,
    xe = null,
    I = !1,
    Le = null;

function Ku(e, t) {
    var n = Ee(5, null, null, 0);
    n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n)
}

function ts(e, t) {
    switch (e.tag) {
        case 5:
            var n = e.type;
            return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, we = e, xe = pt(t.firstChild), !0) : !1;
        case 6:
            return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, we = e, xe = null, !0) : !1;
        case 13:
            return t = t.nodeType !== 8 ? null : t, t !== null ? (n = Lt !== null ? {
                id: Qe,
                overflow: Ke
            } : null, e.memoizedState = {
                dehydrated: t,
                treeContext: n,
                retryLane: 1073741824
            }, n = Ee(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, we = e, xe = null, !0) : !1;
        default:
            return !1
    }
}

function Yo(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0
}

function Go(e) {
    if (I) {
        var t = xe;
        if (t) {
            var n = t;
            if (!ts(e, t)) {
                if (Yo(e)) throw Error(N(418));
                t = pt(n.nextSibling);
                var r = we;
                t && ts(e, t) ? Ku(r, n) : (e.flags = e.flags & -4097 | 2, I = !1, we = e)
            }
        } else {
            if (Yo(e)) throw Error(N(418));
            e.flags = e.flags & -4097 | 2, I = !1, we = e
        }
    }
}

function ns(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13;) e = e.return;
    we = e
}

function _r(e) {
    if (e !== we) return !1;
    if (!I) return ns(e), I = !0, !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !Ho(e.type, e.memoizedProps)), t && (t = xe)) {
        if (Yo(e)) throw Yu(), Error(N(418));
        for (; t;) Ku(e, t), t = pt(t.nextSibling)
    }
    if (ns(e), e.tag === 13) {
        if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(N(317));
        e: {
            for (e = e.nextSibling, t = 0; e;) {
                if (e.nodeType === 8) {
                    var n = e.data;
                    if (n === "/$") {
                        if (t === 0) {
                            xe = pt(e.nextSibling);
                            break e
                        }
                        t--
                    } else n !== "$" && n !== "$!" && n !== "$?" || t++
                }
                e = e.nextSibling
            }
            xe = null
        }
    } else xe = we ? pt(e.stateNode.nextSibling) : null;
    return !0
}

function Yu() {
    for (var e = xe; e;) e = pt(e.nextSibling)
}

function cn() {
    xe = we = null, I = !1
}

function $i(e) {
    Le === null ? Le = [e] : Le.push(e)
}
var sp = tt.ReactCurrentBatchConfig;

function bn(e, t, n) {
    if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
        if (n._owner) {
            if (n = n._owner, n) {
                if (n.tag !== 1) throw Error(N(309));
                var r = n.stateNode
            }
            if (!r) throw Error(N(147, e));
            var l = r,
                o = "" + e;
            return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === o ? t.ref : (t = function(i) {
                var s = l.refs;
                i === null ? delete s[o] : s[o] = i
            }, t._stringRef = o, t)
        }
        if (typeof e != "string") throw Error(N(284));
        if (!n._owner) throw Error(N(290, e))
    }
    return e
}

function Rr(e, t) {
    throw e = Object.prototype.toString.call(t), Error(N(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e))
}

function rs(e) {
    var t = e._init;
    return t(e._payload)
}

function Gu(e) {
    function t(f, d) {
        if (e) {
            var p = f.deletions;
            p === null ? (f.deletions = [d], f.flags |= 16) : p.push(d)
        }
    }

    function n(f, d) {
        if (!e) return null;
        for (; d !== null;) t(f, d), d = d.sibling;
        return null
    }

    function r(f, d) {
        for (f = new Map; d !== null;) d.key !== null ? f.set(d.key, d) : f.set(d.index, d), d = d.sibling;
        return f
    }

    function l(f, d) {
        return f = yt(f, d), f.index = 0, f.sibling = null, f
    }

    function o(f, d, p) {
        return f.index = p, e ? (p = f.alternate, p !== null ? (p = p.index, p < d ? (f.flags |= 2, d) : p) : (f.flags |= 2, d)) : (f.flags |= 1048576, d)
    }

    function i(f) {
        return e && f.alternate === null && (f.flags |= 2), f
    }

    function s(f, d, p, w) {
        return d === null || d.tag !== 6 ? (d = go(p, f.mode, w), d.return = f, d) : (d = l(d, p), d.return = f, d)
    }

    function u(f, d, p, w) {
        var S = p.type;
        return S === Ut ? m(f, d, p.props.children, w, p.key) : d !== null && (d.elementType === S || typeof S == "object" && S !== null && S.$$typeof === lt && rs(S) === d.type) ? (w = l(d, p.props), w.ref = bn(f, d, p), w.return = f, w) : (w = Gr(p.type, p.key, p.props, null, f.mode, w), w.ref = bn(f, d, p), w.return = f, w)
    }

    function c(f, d, p, w) {
        return d === null || d.tag !== 4 || d.stateNode.containerInfo !== p.containerInfo || d.stateNode.implementation !== p.implementation ? (d = yo(p, f.mode, w), d.return = f, d) : (d = l(d, p.children || []), d.return = f, d)
    }

    function m(f, d, p, w, S) {
        return d === null || d.tag !== 7 ? (d = _t(p, f.mode, w, S), d.return = f, d) : (d = l(d, p), d.return = f, d)
    }

    function g(f, d, p) {
        if (typeof d == "string" && d !== "" || typeof d == "number") return d = go("" + d, f.mode, p), d.return = f, d;
        if (typeof d == "object" && d !== null) {
            switch (d.$$typeof) {
                case kr:
                    return p = Gr(d.type, d.key, d.props, null, f.mode, p), p.ref = bn(f, null, d), p.return = f, p;
                case Wt:
                    return d = yo(d, f.mode, p), d.return = f, d;
                case lt:
                    var w = d._init;
                    return g(f, w(d._payload), p)
            }
            if (Rn(d) || Nn(d)) return d = _t(d, f.mode, p, null), d.return = f, d;
            Rr(f, d)
        }
        return null
    }

    function h(f, d, p, w) {
        var S = d !== null ? d.key : null;
        if (typeof p == "string" && p !== "" || typeof p == "number") return S !== null ? null : s(f, d, "" + p, w);
        if (typeof p == "object" && p !== null) {
            switch (p.$$typeof) {
                case kr:
                    return p.key === S ? u(f, d, p, w) : null;
                case Wt:
                    return p.key === S ? c(f, d, p, w) : null;
                case lt:
                    return S = p._init, h(f, d, S(p._payload), w)
            }
            if (Rn(p) || Nn(p)) return S !== null ? null : m(f, d, p, w, null);
            Rr(f, p)
        }
        return null
    }

    function k(f, d, p, w, S) {
        if (typeof w == "string" && w !== "" || typeof w == "number") return f = f.get(p) || null, s(d, f, "" + w, S);
        if (typeof w == "object" && w !== null) {
            switch (w.$$typeof) {
                case kr:
                    return f = f.get(w.key === null ? p : w.key) || null, u(d, f, w, S);
                case Wt:
                    return f = f.get(w.key === null ? p : w.key) || null, c(d, f, w, S);
                case lt:
                    var P = w._init;
                    return k(f, d, p, P(w._payload), S)
            }
            if (Rn(w) || Nn(w)) return f = f.get(p) || null, m(d, f, w, S, null);
            Rr(d, w)
        }
        return null
    }

    function v(f, d, p, w) {
        for (var S = null, P = null, b = d, D = d = 0, z = null; b !== null && D < p.length; D++) {
            b.index > D ? (z = b, b = null) : z = b.sibling;
            var F = h(f, b, p[D], w);
            if (F === null) {
                b === null && (b = z);
                break
            }
            e && b && F.alternate === null && t(f, b), d = o(F, d, D), P === null ? S = F : P.sibling = F, P = F, b = z
        }
        if (D === p.length) return n(f, b), I && Ct(f, D), S;
        if (b === null) {
            for (; D < p.length; D++) b = g(f, p[D], w), b !== null && (d = o(b, d, D), P === null ? S = b : P.sibling = b, P = b);
            return I && Ct(f, D), S
        }
        for (b = r(f, b); D < p.length; D++) z = k(b, f, D, p[D], w), z !== null && (e && z.alternate !== null && b.delete(z.key === null ? D : z.key), d = o(z, d, D), P === null ? S = z : P.sibling = z, P = z);
        return e && b.forEach(function(fe) {
            return t(f, fe)
        }), I && Ct(f, D), S
    }

    function x(f, d, p, w) {
        var S = Nn(p);
        if (typeof S != "function") throw Error(N(150));
        if (p = S.call(p), p == null) throw Error(N(151));
        for (var P = S = null, b = d, D = d = 0, z = null, F = p.next(); b !== null && !F.done; D++, F = p.next()) {
            b.index > D ? (z = b, b = null) : z = b.sibling;
            var fe = h(f, b, F.value, w);
            if (fe === null) {
                b === null && (b = z);
                break
            }
            e && b && fe.alternate === null && t(f, b), d = o(fe, d, D), P === null ? S = fe : P.sibling = fe, P = fe, b = z
        }
        if (F.done) return n(f, b), I && Ct(f, D), S;
        if (b === null) {
            for (; !F.done; D++, F = p.next()) F = g(f, F.value, w), F !== null && (d = o(F, d, D), P === null ? S = F : P.sibling = F, P = F);
            return I && Ct(f, D), S
        }
        for (b = r(f, b); !F.done; D++, F = p.next()) F = k(b, f, D, F.value, w), F !== null && (e && F.alternate !== null && b.delete(F.key === null ? D : F.key), d = o(F, d, D), P === null ? S = F : P.sibling = F, P = F);
        return e && b.forEach(function(wn) {
            return t(f, wn)
        }), I && Ct(f, D), S
    }

    function C(f, d, p, w) {
        if (typeof p == "object" && p !== null && p.type === Ut && p.key === null && (p = p.props.children), typeof p == "object" && p !== null) {
            switch (p.$$typeof) {
                case kr:
                    e: {
                        for (var S = p.key, P = d; P !== null;) {
                            if (P.key === S) {
                                if (S = p.type, S === Ut) {
                                    if (P.tag === 7) {
                                        n(f, P.sibling), d = l(P, p.props.children), d.return = f, f = d;
                                        break e
                                    }
                                } else if (P.elementType === S || typeof S == "object" && S !== null && S.$$typeof === lt && rs(S) === P.type) {
                                    n(f, P.sibling), d = l(P, p.props), d.ref = bn(f, P, p), d.return = f, f = d;
                                    break e
                                }
                                n(f, P);
                                break
                            } else t(f, P);
                            P = P.sibling
                        }
                        p.type === Ut ? (d = _t(p.props.children, f.mode, w, p.key), d.return = f, f = d) : (w = Gr(p.type, p.key, p.props, null, f.mode, w), w.ref = bn(f, d, p), w.return = f, f = w)
                    }
                    return i(f);
                case Wt:
                    e: {
                        for (P = p.key; d !== null;) {
                            if (d.key === P)
                                if (d.tag === 4 && d.stateNode.containerInfo === p.containerInfo && d.stateNode.implementation === p.implementation) {
                                    n(f, d.sibling), d = l(d, p.children || []), d.return = f, f = d;
                                    break e
                                } else {
                                    n(f, d);
                                    break
                                }
                            else t(f, d);
                            d = d.sibling
                        }
                        d = yo(p, f.mode, w),
                        d.return = f,
                        f = d
                    }
                    return i(f);
                case lt:
                    return P = p._init, C(f, d, P(p._payload), w)
            }
            if (Rn(p)) return v(f, d, p, w);
            if (Nn(p)) return x(f, d, p, w);
            Rr(f, p)
        }
        return typeof p == "string" && p !== "" || typeof p == "number" ? (p = "" + p, d !== null && d.tag === 6 ? (n(f, d.sibling), d = l(d, p), d.return = f, f = d) : (n(f, d), d = go(p, f.mode, w), d.return = f, f = d), i(f)) : n(f, d)
    }
    return C
}
var dn = Gu(!0),
    Xu = Gu(!1),
    dl = kt(null),
    fl = null,
    qt = null,
    Wi = null;

function Ui() {
    Wi = qt = fl = null
}

function Hi(e) {
    var t = dl.current;
    B(dl), e._currentValue = t
}

function Xo(e, t, n) {
    for (; e !== null;) {
        var r = e.alternate;
        if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === n) break;
        e = e.return
    }
}

function on(e, t) {
    fl = e, Wi = qt = null, e = e.dependencies, e !== null && e.firstContext !== null && (e.lanes & t && (he = !0), e.firstContext = null)
}

function Pe(e) {
    var t = e._currentValue;
    if (Wi !== e)
        if (e = {
                context: e,
                memoizedValue: t,
                next: null
            }, qt === null) {
            if (fl === null) throw Error(N(308));
            qt = e, fl.dependencies = {
                lanes: 0,
                firstContext: e
            }
        } else qt = qt.next = e;
    return t
}
var Pt = null;

function Vi(e) {
    Pt === null ? Pt = [e] : Pt.push(e)
}

function qu(e, t, n, r) {
    var l = t.interleaved;
    return l === null ? (n.next = n, Vi(t)) : (n.next = l.next, l.next = n), t.interleaved = n, Ze(e, r)
}

function Ze(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null;) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
    return n.tag === 3 ? n.stateNode : null
}
var ot = !1;

function Qi(e) {
    e.updateQueue = {
        baseState: e.memoizedState,
        firstBaseUpdate: null,
        lastBaseUpdate: null,
        shared: {
            pending: null,
            interleaved: null,
            lanes: 0
        },
        effects: null
    }
}

function Zu(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
        baseState: e.baseState,
        firstBaseUpdate: e.firstBaseUpdate,
        lastBaseUpdate: e.lastBaseUpdate,
        shared: e.shared,
        effects: e.effects
    })
}

function Ye(e, t) {
    return {
        eventTime: e,
        lane: t,
        tag: 0,
        payload: null,
        callback: null,
        next: null
    }
}

function ht(e, t, n) {
    var r = e.updateQueue;
    if (r === null) return null;
    if (r = r.shared, M & 2) {
        var l = r.pending;
        return l === null ? t.next = t : (t.next = l.next, l.next = t), r.pending = t, Ze(e, n)
    }
    return l = r.interleaved, l === null ? (t.next = t, Vi(r)) : (t.next = l.next, l.next = t), r.interleaved = t, Ze(e, n)
}

function Ur(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
        var r = t.lanes;
        r &= e.pendingLanes, n |= r, t.lanes = n, _i(e, n)
    }
}

function ls(e, t) {
    var n = e.updateQueue,
        r = e.alternate;
    if (r !== null && (r = r.updateQueue, n === r)) {
        var l = null,
            o = null;
        if (n = n.firstBaseUpdate, n !== null) {
            do {
                var i = {
                    eventTime: n.eventTime,
                    lane: n.lane,
                    tag: n.tag,
                    payload: n.payload,
                    callback: n.callback,
                    next: null
                };
                o === null ? l = o = i : o = o.next = i, n = n.next
            } while (n !== null);
            o === null ? l = o = t : o = o.next = t
        } else l = o = t;
        n = {
            baseState: r.baseState,
            firstBaseUpdate: l,
            lastBaseUpdate: o,
            shared: r.shared,
            effects: r.effects
        }, e.updateQueue = n;
        return
    }
    e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t
}

function pl(e, t, n, r) {
    var l = e.updateQueue;
    ot = !1;
    var o = l.firstBaseUpdate,
        i = l.lastBaseUpdate,
        s = l.shared.pending;
    if (s !== null) {
        l.shared.pending = null;
        var u = s,
            c = u.next;
        u.next = null, i === null ? o = c : i.next = c, i = u;
        var m = e.alternate;
        m !== null && (m = m.updateQueue, s = m.lastBaseUpdate, s !== i && (s === null ? m.firstBaseUpdate = c : s.next = c, m.lastBaseUpdate = u))
    }
    if (o !== null) {
        var g = l.baseState;
        i = 0, m = c = u = null, s = o;
        do {
            var h = s.lane,
                k = s.eventTime;
            if ((r & h) === h) {
                m !== null && (m = m.next = {
                    eventTime: k,
                    lane: 0,
                    tag: s.tag,
                    payload: s.payload,
                    callback: s.callback,
                    next: null
                });
                e: {
                    var v = e,
                        x = s;
                    switch (h = t, k = n, x.tag) {
                        case 1:
                            if (v = x.payload, typeof v == "function") {
                                g = v.call(k, g, h);
                                break e
                            }
                            g = v;
                            break e;
                        case 3:
                            v.flags = v.flags & -65537 | 128;
                        case 0:
                            if (v = x.payload, h = typeof v == "function" ? v.call(k, g, h) : v, h == null) break e;
                            g = V({}, g, h);
                            break e;
                        case 2:
                            ot = !0
                    }
                }
                s.callback !== null && s.lane !== 0 && (e.flags |= 64, h = l.effects, h === null ? l.effects = [s] : h.push(s))
            } else k = {
                eventTime: k,
                lane: h,
                tag: s.tag,
                payload: s.payload,
                callback: s.callback,
                next: null
            }, m === null ? (c = m = k, u = g) : m = m.next = k, i |= h;
            if (s = s.next, s === null) {
                if (s = l.shared.pending, s === null) break;
                h = s, s = h.next, h.next = null, l.lastBaseUpdate = h, l.shared.pending = null
            }
        } while (!0);
        if (m === null && (u = g), l.baseState = u, l.firstBaseUpdate = c, l.lastBaseUpdate = m, t = l.shared.interleaved, t !== null) {
            l = t;
            do i |= l.lane, l = l.next; while (l !== t)
        } else o === null && (l.shared.lanes = 0);
        Mt |= i, e.lanes = i, e.memoizedState = g
    }
}

function os(e, t, n) {
    if (e = t.effects, t.effects = null, e !== null)
        for (t = 0; t < e.length; t++) {
            var r = e[t],
                l = r.callback;
            if (l !== null) {
                if (r.callback = null, r = n, typeof l != "function") throw Error(N(191, l));
                l.call(r)
            }
        }
}
var hr = {},
    $e = kt(hr),
    rr = kt(hr),
    lr = kt(hr);

function Dt(e) {
    if (e === hr) throw Error(N(174));
    return e
}

function Ki(e, t) {
    switch (A(lr, t), A(rr, e), A($e, hr), e = t.nodeType, e) {
        case 9:
        case 11:
            t = (t = t.documentElement) ? t.namespaceURI : Fo(null, "");
            break;
        default:
            e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = Fo(t, e)
    }
    B($e), A($e, t)
}

function fn() {
    B($e), B(rr), B(lr)
}

function Ju(e) {
    Dt(lr.current);
    var t = Dt($e.current),
        n = Fo(t, e.type);
    t !== n && (A(rr, e), A($e, n))
}

function Yi(e) {
    rr.current === e && (B($e), B(rr))
}
var W = kt(0);

function hl(e) {
    for (var t = e; t !== null;) {
        if (t.tag === 13) {
            var n = t.memoizedState;
            if (n !== null && (n = n.dehydrated, n === null || n.data === "$?" || n.data === "$!")) return t
        } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
            if (t.flags & 128) return t
        } else if (t.child !== null) {
            t.child.return = t, t = t.child;
            continue
        }
        if (t === e) break;
        for (; t.sibling === null;) {
            if (t.return === null || t.return === e) return null;
            t = t.return
        }
        t.sibling.return = t.return, t = t.sibling
    }
    return null
}
var uo = [];

function Gi() {
    for (var e = 0; e < uo.length; e++) uo[e]._workInProgressVersionPrimary = null;
    uo.length = 0
}
var Hr = tt.ReactCurrentDispatcher,
    co = tt.ReactCurrentBatchConfig,
    zt = 0,
    U = null,
    X = null,
    J = null,
    ml = !1,
    In = !1,
    or = 0,
    up = 0;

function le() {
    throw Error(N(321))
}

function Xi(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++)
        if (!Te(e[n], t[n])) return !1;
    return !0
}

function qi(e, t, n, r, l, o) {
    if (zt = o, U = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, Hr.current = e === null || e.memoizedState === null ? pp : hp, e = n(r, l), In) {
        o = 0;
        do {
            if (In = !1, or = 0, 25 <= o) throw Error(N(301));
            o += 1, J = X = null, t.updateQueue = null, Hr.current = mp, e = n(r, l)
        } while (In)
    }
    if (Hr.current = gl, t = X !== null && X.next !== null, zt = 0, J = X = U = null, ml = !1, t) throw Error(N(300));
    return e
}

function Zi() {
    var e = or !== 0;
    return or = 0, e
}

function Oe() {
    var e = {
        memoizedState: null,
        baseState: null,
        baseQueue: null,
        queue: null,
        next: null
    };
    return J === null ? U.memoizedState = J = e : J = J.next = e, J
}

function De() {
    if (X === null) {
        var e = U.alternate;
        e = e !== null ? e.memoizedState : null
    } else e = X.next;
    var t = J === null ? U.memoizedState : J.next;
    if (t !== null) J = t, X = e;
    else {
        if (e === null) throw Error(N(310));
        X = e, e = {
            memoizedState: X.memoizedState,
            baseState: X.baseState,
            baseQueue: X.baseQueue,
            queue: X.queue,
            next: null
        }, J === null ? U.memoizedState = J = e : J = J.next = e
    }
    return J
}

function ir(e, t) {
    return typeof t == "function" ? t(e) : t
}

function fo(e) {
    var t = De(),
        n = t.queue;
    if (n === null) throw Error(N(311));
    n.lastRenderedReducer = e;
    var r = X,
        l = r.baseQueue,
        o = n.pending;
    if (o !== null) {
        if (l !== null) {
            var i = l.next;
            l.next = o.next, o.next = i
        }
        r.baseQueue = l = o, n.pending = null
    }
    if (l !== null) {
        o = l.next, r = r.baseState;
        var s = i = null,
            u = null,
            c = o;
        do {
            var m = c.lane;
            if ((zt & m) === m) u !== null && (u = u.next = {
                lane: 0,
                action: c.action,
                hasEagerState: c.hasEagerState,
                eagerState: c.eagerState,
                next: null
            }), r = c.hasEagerState ? c.eagerState : e(r, c.action);
            else {
                var g = {
                    lane: m,
                    action: c.action,
                    hasEagerState: c.hasEagerState,
                    eagerState: c.eagerState,
                    next: null
                };
                u === null ? (s = u = g, i = r) : u = u.next = g, U.lanes |= m, Mt |= m
            }
            c = c.next
        } while (c !== null && c !== o);
        u === null ? i = r : u.next = s, Te(r, t.memoizedState) || (he = !0), t.memoizedState = r, t.baseState = i, t.baseQueue = u, n.lastRenderedState = r
    }
    if (e = n.interleaved, e !== null) {
        l = e;
        do o = l.lane, U.lanes |= o, Mt |= o, l = l.next; while (l !== e)
    } else l === null && (n.lanes = 0);
    return [t.memoizedState, n.dispatch]
}

function po(e) {
    var t = De(),
        n = t.queue;
    if (n === null) throw Error(N(311));
    n.lastRenderedReducer = e;
    var r = n.dispatch,
        l = n.pending,
        o = t.memoizedState;
    if (l !== null) {
        n.pending = null;
        var i = l = l.next;
        do o = e(o, i.action), i = i.next; while (i !== l);
        Te(o, t.memoizedState) || (he = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o
    }
    return [o, r]
}

function ec() {}

function tc(e, t) {
    var n = U,
        r = De(),
        l = t(),
        o = !Te(r.memoizedState, l);
    if (o && (r.memoizedState = l, he = !0), r = r.queue, Ji(lc.bind(null, n, r, e), [e]), r.getSnapshot !== t || o || J !== null && J.memoizedState.tag & 1) {
        if (n.flags |= 2048, ar(9, rc.bind(null, n, r, l, t), void 0, null), ee === null) throw Error(N(349));
        zt & 30 || nc(n, t, l)
    }
    return l
}

function nc(e, t, n) {
    e.flags |= 16384, e = {
        getSnapshot: t,
        value: n
    }, t = U.updateQueue, t === null ? (t = {
        lastEffect: null,
        stores: null
    }, U.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e))
}

function rc(e, t, n, r) {
    t.value = n, t.getSnapshot = r, oc(t) && ic(e)
}

function lc(e, t, n) {
    return n(function() {
        oc(t) && ic(e)
    })
}

function oc(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
        var n = t();
        return !Te(e, n)
    } catch {
        return !0
    }
}

function ic(e) {
    var t = Ze(e, 1);
    t !== null && Me(t, e, 1, -1)
}

function is(e) {
    var t = Oe();
    return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = {
        pending: null,
        interleaved: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: ir,
        lastRenderedState: e
    }, t.queue = e, e = e.dispatch = fp.bind(null, U, e), [t.memoizedState, e]
}

function ar(e, t, n, r) {
    return e = {
        tag: e,
        create: t,
        destroy: n,
        deps: r,
        next: null
    }, t = U.updateQueue, t === null ? (t = {
        lastEffect: null,
        stores: null
    }, U.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e
}

function ac() {
    return De().memoizedState
}

function Vr(e, t, n, r) {
    var l = Oe();
    U.flags |= e, l.memoizedState = ar(1 | t, n, void 0, r === void 0 ? null : r)
}

function Fl(e, t, n, r) {
    var l = De();
    r = r === void 0 ? null : r;
    var o = void 0;
    if (X !== null) {
        var i = X.memoizedState;
        if (o = i.destroy, r !== null && Xi(r, i.deps)) {
            l.memoizedState = ar(t, n, o, r);
            return
        }
    }
    U.flags |= e, l.memoizedState = ar(1 | t, n, o, r)
}

function as(e, t) {
    return Vr(8390656, 8, e, t)
}

function Ji(e, t) {
    return Fl(2048, 8, e, t)
}

function sc(e, t) {
    return Fl(4, 2, e, t)
}

function uc(e, t) {
    return Fl(4, 4, e, t)
}

function cc(e, t) {
    if (typeof t == "function") return e = e(), t(e),
        function() {
            t(null)
        };
    if (t != null) return e = e(), t.current = e,
        function() {
            t.current = null
        }
}

function dc(e, t, n) {
    return n = n != null ? n.concat([e]) : null, Fl(4, 4, cc.bind(null, t, e), n)
}

function ea() {}

function fc(e, t) {
    var n = De();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && Xi(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e)
}

function pc(e, t) {
    var n = De();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && Xi(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e)
}

function hc(e, t, n) {
    return zt & 21 ? (Te(n, t) || (n = xu(), U.lanes |= n, Mt |= n, e.baseState = !0), t) : (e.baseState && (e.baseState = !1, he = !0), e.memoizedState = n)
}

function cp(e, t) {
    var n = T;
    T = n !== 0 && 4 > n ? n : 4, e(!0);
    var r = co.transition;
    co.transition = {};
    try {
        e(!1), t()
    } finally {
        T = n, co.transition = r
    }
}

function mc() {
    return De().memoizedState
}

function dp(e, t, n) {
    var r = gt(e);
    if (n = {
            lane: r,
            action: n,
            hasEagerState: !1,
            eagerState: null,
            next: null
        }, gc(e)) yc(t, n);
    else if (n = qu(e, t, n, r), n !== null) {
        var l = ue();
        Me(n, e, r, l), vc(n, t, r)
    }
}

function fp(e, t, n) {
    var r = gt(e),
        l = {
            lane: r,
            action: n,
            hasEagerState: !1,
            eagerState: null,
            next: null
        };
    if (gc(e)) yc(t, l);
    else {
        var o = e.alternate;
        if (e.lanes === 0 && (o === null || o.lanes === 0) && (o = t.lastRenderedReducer, o !== null)) try {
            var i = t.lastRenderedState,
                s = o(i, n);
            if (l.hasEagerState = !0, l.eagerState = s, Te(s, i)) {
                var u = t.interleaved;
                u === null ? (l.next = l, Vi(t)) : (l.next = u.next, u.next = l), t.interleaved = l;
                return
            }
        } catch {} finally {}
        n = qu(e, t, l, r), n !== null && (l = ue(), Me(n, e, r, l), vc(n, t, r))
    }
}

function gc(e) {
    var t = e.alternate;
    return e === U || t !== null && t === U
}

function yc(e, t) {
    In = ml = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t
}

function vc(e, t, n) {
    if (n & 4194240) {
        var r = t.lanes;
        r &= e.pendingLanes, n |= r, t.lanes = n, _i(e, n)
    }
}
var gl = {
        readContext: Pe,
        useCallback: le,
        useContext: le,
        useEffect: le,
        useImperativeHandle: le,
        useInsertionEffect: le,
        useLayoutEffect: le,
        useMemo: le,
        useReducer: le,
        useRef: le,
        useState: le,
        useDebugValue: le,
        useDeferredValue: le,
        useTransition: le,
        useMutableSource: le,
        useSyncExternalStore: le,
        useId: le,
        unstable_isNewReconciler: !1
    },
    pp = {
        readContext: Pe,
        useCallback: function(e, t) {
            return Oe().memoizedState = [e, t === void 0 ? null : t], e
        },
        useContext: Pe,
        useEffect: as,
        useImperativeHandle: function(e, t, n) {
            return n = n != null ? n.concat([e]) : null, Vr(4194308, 4, cc.bind(null, t, e), n)
        },
        useLayoutEffect: function(e, t) {
            return Vr(4194308, 4, e, t)
        },
        useInsertionEffect: function(e, t) {
            return Vr(4, 2, e, t)
        },
        useMemo: function(e, t) {
            var n = Oe();
            return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e
        },
        useReducer: function(e, t, n) {
            var r = Oe();
            return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = {
                pending: null,
                interleaved: null,
                lanes: 0,
                dispatch: null,
                lastRenderedReducer: e,
                lastRenderedState: t
            }, r.queue = e, e = e.dispatch = dp.bind(null, U, e), [r.memoizedState, e]
        },
        useRef: function(e) {
            var t = Oe();
            return e = {
                current: e
            }, t.memoizedState = e
        },
        useState: is,
        useDebugValue: ea,
        useDeferredValue: function(e) {
            return Oe().memoizedState = e
        },
        useTransition: function() {
            var e = is(!1),
                t = e[0];
            return e = cp.bind(null, e[1]), Oe().memoizedState = e, [t, e]
        },
        useMutableSource: function() {},
        useSyncExternalStore: function(e, t, n) {
            var r = U,
                l = Oe();
            if (I) {
                if (n === void 0) throw Error(N(407));
                n = n()
            } else {
                if (n = t(), ee === null) throw Error(N(349));
                zt & 30 || nc(r, t, n)
            }
            l.memoizedState = n;
            var o = {
                value: n,
                getSnapshot: t
            };
            return l.queue = o, as(lc.bind(null, r, o, e), [e]), r.flags |= 2048, ar(9, rc.bind(null, r, o, n, t), void 0, null), n
        },
        useId: function() {
            var e = Oe(),
                t = ee.identifierPrefix;
            if (I) {
                var n = Ke,
                    r = Qe;
                n = (r & ~(1 << 32 - ze(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = or++, 0 < n && (t += "H" + n.toString(32)), t += ":"
            } else n = up++, t = ":" + t + "r" + n.toString(32) + ":";
            return e.memoizedState = t
        },
        unstable_isNewReconciler: !1
    },
    hp = {
        readContext: Pe,
        useCallback: fc,
        useContext: Pe,
        useEffect: Ji,
        useImperativeHandle: dc,
        useInsertionEffect: sc,
        useLayoutEffect: uc,
        useMemo: pc,
        useReducer: fo,
        useRef: ac,
        useState: function() {
            return fo(ir)
        },
        useDebugValue: ea,
        useDeferredValue: function(e) {
            var t = De();
            return hc(t, X.memoizedState, e)
        },
        useTransition: function() {
            var e = fo(ir)[0],
                t = De().memoizedState;
            return [e, t]
        },
        useMutableSource: ec,
        useSyncExternalStore: tc,
        useId: mc,
        unstable_isNewReconciler: !1
    },
    mp = {
        readContext: Pe,
        useCallback: fc,
        useContext: Pe,
        useEffect: Ji,
        useImperativeHandle: dc,
        useInsertionEffect: sc,
        useLayoutEffect: uc,
        useMemo: pc,
        useReducer: po,
        useRef: ac,
        useState: function() {
            return po(ir)
        },
        useDebugValue: ea,
        useDeferredValue: function(e) {
            var t = De();
            return X === null ? t.memoizedState = e : hc(t, X.memoizedState, e)
        },
        useTransition: function() {
            var e = po(ir)[0],
                t = De().memoizedState;
            return [e, t]
        },
        useMutableSource: ec,
        useSyncExternalStore: tc,
        useId: mc,
        unstable_isNewReconciler: !1
    };

function _e(e, t) {
    if (e && e.defaultProps) {
        t = V({}, t), e = e.defaultProps;
        for (var n in e) t[n] === void 0 && (t[n] = e[n]);
        return t
    }
    return t
}

function qo(e, t, n, r) {
    t = e.memoizedState, n = n(r, t), n = n == null ? t : V({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n)
}
var _l = {
    isMounted: function(e) {
        return (e = e._reactInternals) ? Ot(e) === e : !1
    },
    enqueueSetState: function(e, t, n) {
        e = e._reactInternals;
        var r = ue(),
            l = gt(e),
            o = Ye(r, l);
        o.payload = t, n != null && (o.callback = n), t = ht(e, o, l), t !== null && (Me(t, e, l, r), Ur(t, e, l))
    },
    enqueueReplaceState: function(e, t, n) {
        e = e._reactInternals;
        var r = ue(),
            l = gt(e),
            o = Ye(r, l);
        o.tag = 1, o.payload = t, n != null && (o.callback = n), t = ht(e, o, l), t !== null && (Me(t, e, l, r), Ur(t, e, l))
    },
    enqueueForceUpdate: function(e, t) {
        e = e._reactInternals;
        var n = ue(),
            r = gt(e),
            l = Ye(n, r);
        l.tag = 2, t != null && (l.callback = t), t = ht(e, l, r), t !== null && (Me(t, e, r, n), Ur(t, e, r))
    }
};

function ss(e, t, n, r, l, o, i) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, o, i) : t.prototype && t.prototype.isPureReactComponent ? !Jn(n, r) || !Jn(l, o) : !0
}

function xc(e, t, n) {
    var r = !1,
        l = xt,
        o = t.contextType;
    return typeof o == "object" && o !== null ? o = Pe(o) : (l = ge(t) ? Rt : ae.current, r = t.contextTypes, o = (r = r != null) ? un(e, l) : xt), t = new t(n, o), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = _l, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = l, e.__reactInternalMemoizedMaskedChildContext = o), t
}

function us(e, t, n, r) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && _l.enqueueReplaceState(t, t.state, null)
}

function Zo(e, t, n, r) {
    var l = e.stateNode;
    l.props = n, l.state = e.memoizedState, l.refs = {}, Qi(e);
    var o = t.contextType;
    typeof o == "object" && o !== null ? l.context = Pe(o) : (o = ge(t) ? Rt : ae.current, l.context = un(e, o)), l.state = e.memoizedState, o = t.getDerivedStateFromProps, typeof o == "function" && (qo(e, t, o, n), l.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof l.getSnapshotBeforeUpdate == "function" || typeof l.UNSAFE_componentWillMount != "function" && typeof l.componentWillMount != "function" || (t = l.state, typeof l.componentWillMount == "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount == "function" && l.UNSAFE_componentWillMount(), t !== l.state && _l.enqueueReplaceState(l, l.state, null), pl(e, n, l, r), l.state = e.memoizedState), typeof l.componentDidMount == "function" && (e.flags |= 4194308)
}

function pn(e, t) {
    try {
        var n = "",
            r = t;
        do n += Wd(r), r = r.return; while (r);
        var l = n
    } catch (o) {
        l = `
Error generating stack: ` + o.message + `
` + o.stack
    }
    return {
        value: e,
        source: t,
        stack: l,
        digest: null
    }
}

function ho(e, t, n) {
    return {
        value: e,
        source: null,
        stack: n ? ? null,
        digest: t ? ? null
    }
}

function Jo(e, t) {
    try {
        console.error(t.value)
    } catch (n) {
        setTimeout(function() {
            throw n
        })
    }
}
var gp = typeof WeakMap == "function" ? WeakMap : Map;

function wc(e, t, n) {
    n = Ye(-1, n), n.tag = 3, n.payload = {
        element: null
    };
    var r = t.value;
    return n.callback = function() {
        vl || (vl = !0, ui = r), Jo(e, t)
    }, n
}

function kc(e, t, n) {
    n = Ye(-1, n), n.tag = 3;
    var r = e.type.getDerivedStateFromError;
    if (typeof r == "function") {
        var l = t.value;
        n.payload = function() {
            return r(l)
        }, n.callback = function() {
            Jo(e, t)
        }
    }
    var o = e.stateNode;
    return o !== null && typeof o.componentDidCatch == "function" && (n.callback = function() {
        Jo(e, t), typeof r != "function" && (mt === null ? mt = new Set([this]) : mt.add(this));
        var i = t.stack;
        this.componentDidCatch(t.value, {
            componentStack: i !== null ? i : ""
        })
    }), n
}

function cs(e, t, n) {
    var r = e.pingCache;
    if (r === null) {
        r = e.pingCache = new gp;
        var l = new Set;
        r.set(t, l)
    } else l = r.get(t), l === void 0 && (l = new Set, r.set(t, l));
    l.has(n) || (l.add(n), e = Fp.bind(null, e, t, n), t.then(e, e))
}

function ds(e) {
    do {
        var t;
        if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
        e = e.return
    } while (e !== null);
    return null
}

function fs(e, t, n, r, l) {
    return e.mode & 1 ? (e.flags |= 65536, e.lanes = l, e) : (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = Ye(-1, 1), t.tag = 2, ht(n, t, 1))), n.lanes |= 1), e)
}
var yp = tt.ReactCurrentOwner,
    he = !1;

function se(e, t, n, r) {
    t.child = e === null ? Xu(t, null, n, r) : dn(t, e.child, n, r)
}

function ps(e, t, n, r, l) {
    n = n.render;
    var o = t.ref;
    return on(t, l), r = qi(e, t, n, r, o, l), n = Zi(), e !== null && !he ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, Je(e, t, l)) : (I && n && Bi(t), t.flags |= 1, se(e, t, r, l), t.child)
}

function hs(e, t, n, r, l) {
    if (e === null) {
        var o = n.type;
        return typeof o == "function" && !sa(o) && o.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = o, Nc(e, t, o, r, l)) : (e = Gr(n.type, null, r, t, t.mode, l), e.ref = t.ref, e.return = t, t.child = e)
    }
    if (o = e.child, !(e.lanes & l)) {
        var i = o.memoizedProps;
        if (n = n.compare, n = n !== null ? n : Jn, n(i, r) && e.ref === t.ref) return Je(e, t, l)
    }
    return t.flags |= 1, e = yt(o, r), e.ref = t.ref, e.return = t, t.child = e
}

function Nc(e, t, n, r, l) {
    if (e !== null) {
        var o = e.memoizedProps;
        if (Jn(o, r) && e.ref === t.ref)
            if (he = !1, t.pendingProps = r = o, (e.lanes & l) !== 0) e.flags & 131072 && (he = !0);
            else return t.lanes = e.lanes, Je(e, t, l)
    }
    return ei(e, t, n, r, l)
}

function Sc(e, t, n) {
    var r = t.pendingProps,
        l = r.children,
        o = e !== null ? e.memoizedState : null;
    if (r.mode === "hidden")
        if (!(t.mode & 1)) t.memoizedState = {
            baseLanes: 0,
            cachePool: null,
            transitions: null
        }, A(Jt, ve), ve |= n;
        else {
            if (!(n & 1073741824)) return e = o !== null ? o.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = {
                baseLanes: e,
                cachePool: null,
                transitions: null
            }, t.updateQueue = null, A(Jt, ve), ve |= e, null;
            t.memoizedState = {
                baseLanes: 0,
                cachePool: null,
                transitions: null
            }, r = o !== null ? o.baseLanes : n, A(Jt, ve), ve |= r
        }
    else o !== null ? (r = o.baseLanes | n, t.memoizedState = null) : r = n, A(Jt, ve), ve |= r;
    return se(e, t, l, n), t.child
}

function jc(e, t) {
    var n = t.ref;
    (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152)
}

function ei(e, t, n, r, l) {
    var o = ge(n) ? Rt : ae.current;
    return o = un(t, o), on(t, l), n = qi(e, t, n, r, o, l), r = Zi(), e !== null && !he ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, Je(e, t, l)) : (I && r && Bi(t), t.flags |= 1, se(e, t, n, l), t.child)
}

function ms(e, t, n, r, l) {
    if (ge(n)) {
        var o = !0;
        sl(t)
    } else o = !1;
    if (on(t, l), t.stateNode === null) Qr(e, t), xc(t, n, r), Zo(t, n, r, l), r = !0;
    else if (e === null) {
        var i = t.stateNode,
            s = t.memoizedProps;
        i.props = s;
        var u = i.context,
            c = n.contextType;
        typeof c == "object" && c !== null ? c = Pe(c) : (c = ge(n) ? Rt : ae.current, c = un(t, c));
        var m = n.getDerivedStateFromProps,
            g = typeof m == "function" || typeof i.getSnapshotBeforeUpdate == "function";
        g || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (s !== r || u !== c) && us(t, i, r, c), ot = !1;
        var h = t.memoizedState;
        i.state = h, pl(t, r, i, l), u = t.memoizedState, s !== r || h !== u || me.current || ot ? (typeof m == "function" && (qo(t, n, m, r), u = t.memoizedState), (s = ot || ss(t, n, s, r, h, u, c)) ? (g || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount()), typeof i.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = u), i.props = r, i.state = u, i.context = c, r = s) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308), r = !1)
    } else {
        i = t.stateNode, Zu(e, t), s = t.memoizedProps, c = t.type === t.elementType ? s : _e(t.type, s), i.props = c, g = t.pendingProps, h = i.context, u = n.contextType, typeof u == "object" && u !== null ? u = Pe(u) : (u = ge(n) ? Rt : ae.current, u = un(t, u));
        var k = n.getDerivedStateFromProps;
        (m = typeof k == "function" || typeof i.getSnapshotBeforeUpdate == "function") || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (s !== g || h !== u) && us(t, i, r, u), ot = !1, h = t.memoizedState, i.state = h, pl(t, r, i, l);
        var v = t.memoizedState;
        s !== g || h !== v || me.current || ot ? (typeof k == "function" && (qo(t, n, k, r), v = t.memoizedState), (c = ot || ss(t, n, c, r, h, v, u) || !1) ? (m || typeof i.UNSAFE_componentWillUpdate != "function" && typeof i.componentWillUpdate != "function" || (typeof i.componentWillUpdate == "function" && i.componentWillUpdate(r, v, u), typeof i.UNSAFE_componentWillUpdate == "function" && i.UNSAFE_componentWillUpdate(r, v, u)), typeof i.componentDidUpdate == "function" && (t.flags |= 4), typeof i.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof i.componentDidUpdate != "function" || s === e.memoizedProps && h === e.memoizedState || (t.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || s === e.memoizedProps && h === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = v), i.props = r, i.state = v, i.context = u, r = c) : (typeof i.componentDidUpdate != "function" || s === e.memoizedProps && h === e.memoizedState || (t.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || s === e.memoizedProps && h === e.memoizedState || (t.flags |= 1024), r = !1)
    }
    return ti(e, t, n, r, o, l)
}

function ti(e, t, n, r, l, o) {
    jc(e, t);
    var i = (t.flags & 128) !== 0;
    if (!r && !i) return l && es(t, n, !1), Je(e, t, o);
    r = t.stateNode, yp.current = t;
    var s = i && typeof n.getDerivedStateFromError != "function" ? null : r.render();
    return t.flags |= 1, e !== null && i ? (t.child = dn(t, e.child, null, o), t.child = dn(t, null, s, o)) : se(e, t, s, o), t.memoizedState = r.state, l && es(t, n, !0), t.child
}

function Cc(e) {
    var t = e.stateNode;
    t.pendingContext ? Ja(e, t.pendingContext, t.pendingContext !== t.context) : t.context && Ja(e, t.context, !1), Ki(e, t.containerInfo)
}

function gs(e, t, n, r, l) {
    return cn(), $i(l), t.flags |= 256, se(e, t, n, r), t.child
}
var ni = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0
};

function ri(e) {
    return {
        baseLanes: e,
        cachePool: null,
        transitions: null
    }
}

function Ec(e, t, n) {
    var r = t.pendingProps,
        l = W.current,
        o = !1,
        i = (t.flags & 128) !== 0,
        s;
    if ((s = i) || (s = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0), s ? (o = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (l |= 1), A(W, l & 1), e === null) return Go(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? (t.mode & 1 ? e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824 : t.lanes = 1, null) : (i = r.children, e = r.fallback, o ? (r = t.mode, o = t.child, i = {
        mode: "hidden",
        children: i
    }, !(r & 1) && o !== null ? (o.childLanes = 0, o.pendingProps = i) : o = zl(i, r, 0, null), e = _t(e, r, n, null), o.return = t, e.return = t, o.sibling = e, t.child = o, t.child.memoizedState = ri(n), t.memoizedState = ni, e) : ta(t, i));
    if (l = e.memoizedState, l !== null && (s = l.dehydrated, s !== null)) return vp(e, t, i, r, s, l, n);
    if (o) {
        o = r.fallback, i = t.mode, l = e.child, s = l.sibling;
        var u = {
            mode: "hidden",
            children: r.children
        };
        return !(i & 1) && t.child !== l ? (r = t.child, r.childLanes = 0, r.pendingProps = u, t.deletions = null) : (r = yt(l, u), r.subtreeFlags = l.subtreeFlags & 14680064), s !== null ? o = yt(s, o) : (o = _t(o, i, n, null), o.flags |= 2), o.return = t, r.return = t, r.sibling = o, t.child = r, r = o, o = t.child, i = e.child.memoizedState, i = i === null ? ri(n) : {
            baseLanes: i.baseLanes | n,
            cachePool: null,
            transitions: i.transitions
        }, o.memoizedState = i, o.childLanes = e.childLanes & ~n, t.memoizedState = ni, r
    }
    return o = e.child, e = o.sibling, r = yt(o, {
        mode: "visible",
        children: r.children
    }), !(t.mode & 1) && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r
}

function ta(e, t) {
    return t = zl({
        mode: "visible",
        children: t
    }, e.mode, 0, null), t.return = e, e.child = t
}

function Lr(e, t, n, r) {
    return r !== null && $i(r), dn(t, e.child, null, n), e = ta(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e
}

function vp(e, t, n, r, l, o, i) {
    if (n) return t.flags & 256 ? (t.flags &= -257, r = ho(Error(N(422))), Lr(e, t, i, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (o = r.fallback, l = t.mode, r = zl({
        mode: "visible",
        children: r.children
    }, l, 0, null), o = _t(o, l, i, null), o.flags |= 2, r.return = t, o.return = t, r.sibling = o, t.child = r, t.mode & 1 && dn(t, e.child, null, i), t.child.memoizedState = ri(i), t.memoizedState = ni, o);
    if (!(t.mode & 1)) return Lr(e, t, i, null);
    if (l.data === "$!") {
        if (r = l.nextSibling && l.nextSibling.dataset, r) var s = r.dgst;
        return r = s, o = Error(N(419)), r = ho(o, r, void 0), Lr(e, t, i, r)
    }
    if (s = (i & e.childLanes) !== 0, he || s) {
        if (r = ee, r !== null) {
            switch (i & -i) {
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
                    l = 0
            }
            l = l & (r.suspendedLanes | i) ? 0 : l, l !== 0 && l !== o.retryLane && (o.retryLane = l, Ze(e, l), Me(r, e, l, -1))
        }
        return aa(), r = ho(Error(N(421))), Lr(e, t, i, r)
    }
    return l.data === "$?" ? (t.flags |= 128, t.child = e.child, t = _p.bind(null, e), l._reactRetry = t, null) : (e = o.treeContext, xe = pt(l.nextSibling), we = t, I = !0, Le = null, e !== null && (je[Ce++] = Qe, je[Ce++] = Ke, je[Ce++] = Lt, Qe = e.id, Ke = e.overflow, Lt = t), t = ta(t, r.children), t.flags |= 4096, t)
}

function ys(e, t, n) {
    e.lanes |= t;
    var r = e.alternate;
    r !== null && (r.lanes |= t), Xo(e.return, t, n)
}

function mo(e, t, n, r, l) {
    var o = e.memoizedState;
    o === null ? e.memoizedState = {
        isBackwards: t,
        rendering: null,
        renderingStartTime: 0,
        last: r,
        tail: n,
        tailMode: l
    } : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = r, o.tail = n, o.tailMode = l)
}

function bc(e, t, n) {
    var r = t.pendingProps,
        l = r.revealOrder,
        o = r.tail;
    if (se(e, t, r.children, n), r = W.current, r & 2) r = r & 1 | 2, t.flags |= 128;
    else {
        if (e !== null && e.flags & 128) e: for (e = t.child; e !== null;) {
            if (e.tag === 13) e.memoizedState !== null && ys(e, n, t);
            else if (e.tag === 19) ys(e, n, t);
            else if (e.child !== null) {
                e.child.return = e, e = e.child;
                continue
            }
            if (e === t) break e;
            for (; e.sibling === null;) {
                if (e.return === null || e.return === t) break e;
                e = e.return
            }
            e.sibling.return = e.return, e = e.sibling
        }
        r &= 1
    }
    if (A(W, r), !(t.mode & 1)) t.memoizedState = null;
    else switch (l) {
        case "forwards":
            for (n = t.child, l = null; n !== null;) e = n.alternate, e !== null && hl(e) === null && (l = n), n = n.sibling;
            n = l, n === null ? (l = t.child, t.child = null) : (l = n.sibling, n.sibling = null), mo(t, !1, l, n, o);
            break;
        case "backwards":
            for (n = null, l = t.child, t.child = null; l !== null;) {
                if (e = l.alternate, e !== null && hl(e) === null) {
                    t.child = l;
                    break
                }
                e = l.sibling, l.sibling = n, n = l, l = e
            }
            mo(t, !0, n, null, o);
            break;
        case "together":
            mo(t, !1, null, null, void 0);
            break;
        default:
            t.memoizedState = null
    }
    return t.child
}

function Qr(e, t) {
    !(t.mode & 1) && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2)
}

function Je(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies), Mt |= t.lanes, !(n & t.childLanes)) return null;
    if (e !== null && t.child !== e.child) throw Error(N(153));
    if (t.child !== null) {
        for (e = t.child, n = yt(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null;) e = e.sibling, n = n.sibling = yt(e, e.pendingProps), n.return = t;
        n.sibling = null
    }
    return t.child
}

function xp(e, t, n) {
    switch (t.tag) {
        case 3:
            Cc(t), cn();
            break;
        case 5:
            Ju(t);
            break;
        case 1:
            ge(t.type) && sl(t);
            break;
        case 4:
            Ki(t, t.stateNode.containerInfo);
            break;
        case 10:
            var r = t.type._context,
                l = t.memoizedProps.value;
            A(dl, r._currentValue), r._currentValue = l;
            break;
        case 13:
            if (r = t.memoizedState, r !== null) return r.dehydrated !== null ? (A(W, W.current & 1), t.flags |= 128, null) : n & t.child.childLanes ? Ec(e, t, n) : (A(W, W.current & 1), e = Je(e, t, n), e !== null ? e.sibling : null);
            A(W, W.current & 1);
            break;
        case 19:
            if (r = (n & t.childLanes) !== 0, e.flags & 128) {
                if (r) return bc(e, t, n);
                t.flags |= 128
            }
            if (l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null, l.lastEffect = null), A(W, W.current), r) break;
            return null;
        case 22:
        case 23:
            return t.lanes = 0, Sc(e, t, n)
    }
    return Je(e, t, n)
}
var Pc, li, Dc, Fc;
Pc = function(e, t) {
    for (var n = t.child; n !== null;) {
        if (n.tag === 5 || n.tag === 6) e.appendChild(n.stateNode);
        else if (n.tag !== 4 && n.child !== null) {
            n.child.return = n, n = n.child;
            continue
        }
        if (n === t) break;
        for (; n.sibling === null;) {
            if (n.return === null || n.return === t) return;
            n = n.return
        }
        n.sibling.return = n.return, n = n.sibling
    }
};
li = function() {};
Dc = function(e, t, n, r) {
    var l = e.memoizedProps;
    if (l !== r) {
        e = t.stateNode, Dt($e.current);
        var o = null;
        switch (n) {
            case "input":
                l = Eo(e, l), r = Eo(e, r), o = [];
                break;
            case "select":
                l = V({}, l, {
                    value: void 0
                }), r = V({}, r, {
                    value: void 0
                }), o = [];
                break;
            case "textarea":
                l = Do(e, l), r = Do(e, r), o = [];
                break;
            default:
                typeof l.onClick != "function" && typeof r.onClick == "function" && (e.onclick = il)
        }
        _o(n, r);
        var i;
        n = null;
        for (c in l)
            if (!r.hasOwnProperty(c) && l.hasOwnProperty(c) && l[c] != null)
                if (c === "style") {
                    var s = l[c];
                    for (i in s) s.hasOwnProperty(i) && (n || (n = {}), n[i] = "")
                } else c !== "dangerouslySetInnerHTML" && c !== "children" && c !== "suppressContentEditableWarning" && c !== "suppressHydrationWarning" && c !== "autoFocus" && (Qn.hasOwnProperty(c) ? o || (o = []) : (o = o || []).push(c, null));
        for (c in r) {
            var u = r[c];
            if (s = l != null ? l[c] : void 0, r.hasOwnProperty(c) && u !== s && (u != null || s != null))
                if (c === "style")
                    if (s) {
                        for (i in s) !s.hasOwnProperty(i) || u && u.hasOwnProperty(i) || (n || (n = {}), n[i] = "");
                        for (i in u) u.hasOwnProperty(i) && s[i] !== u[i] && (n || (n = {}), n[i] = u[i])
                    } else n || (o || (o = []), o.push(c, n)), n = u;
            else c === "dangerouslySetInnerHTML" ? (u = u ? u.__html : void 0, s = s ? s.__html : void 0, u != null && s !== u && (o = o || []).push(c, u)) : c === "children" ? typeof u != "string" && typeof u != "number" || (o = o || []).push(c, "" + u) : c !== "suppressContentEditableWarning" && c !== "suppressHydrationWarning" && (Qn.hasOwnProperty(c) ? (u != null && c === "onScroll" && O("scroll", e), o || s === u || (o = [])) : (o = o || []).push(c, u))
        }
        n && (o = o || []).push("style", n);
        var c = o;
        (t.updateQueue = c) && (t.flags |= 4)
    }
};
Fc = function(e, t, n, r) {
    n !== r && (t.flags |= 4)
};

function Pn(e, t) {
    if (!I) switch (e.tailMode) {
        case "hidden":
            t = e.tail;
            for (var n = null; t !== null;) t.alternate !== null && (n = t), t = t.sibling;
            n === null ? e.tail = null : n.sibling = null;
            break;
        case "collapsed":
            n = e.tail;
            for (var r = null; n !== null;) n.alternate !== null && (r = n), n = n.sibling;
            r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null
    }
}

function oe(e) {
    var t = e.alternate !== null && e.alternate.child === e.child,
        n = 0,
        r = 0;
    if (t)
        for (var l = e.child; l !== null;) n |= l.lanes | l.childLanes, r |= l.subtreeFlags & 14680064, r |= l.flags & 14680064, l.return = e, l = l.sibling;
    else
        for (l = e.child; l !== null;) n |= l.lanes | l.childLanes, r |= l.subtreeFlags, r |= l.flags, l.return = e, l = l.sibling;
    return e.subtreeFlags |= r, e.childLanes = n, t
}

function wp(e, t, n) {
    var r = t.pendingProps;
    switch (Ii(t), t.tag) {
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
            return oe(t), null;
        case 1:
            return ge(t.type) && al(), oe(t), null;
        case 3:
            return r = t.stateNode, fn(), B(me), B(ae), Gi(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (_r(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, Le !== null && (fi(Le), Le = null))), li(e, t), oe(t), null;
        case 5:
            Yi(t);
            var l = Dt(lr.current);
            if (n = t.type, e !== null && t.stateNode != null) Dc(e, t, n, r, l), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
            else {
                if (!r) {
                    if (t.stateNode === null) throw Error(N(166));
                    return oe(t), null
                }
                if (e = Dt($e.current), _r(t)) {
                    r = t.stateNode, n = t.type;
                    var o = t.memoizedProps;
                    switch (r[Be] = t, r[nr] = o, e = (t.mode & 1) !== 0, n) {
                        case "dialog":
                            O("cancel", r), O("close", r);
                            break;
                        case "iframe":
                        case "object":
                        case "embed":
                            O("load", r);
                            break;
                        case "video":
                        case "audio":
                            for (l = 0; l < zn.length; l++) O(zn[l], r);
                            break;
                        case "source":
                            O("error", r);
                            break;
                        case "img":
                        case "image":
                        case "link":
                            O("error", r), O("load", r);
                            break;
                        case "details":
                            O("toggle", r);
                            break;
                        case "input":
                            Ea(r, o), O("invalid", r);
                            break;
                        case "select":
                            r._wrapperState = {
                                wasMultiple: !!o.multiple
                            }, O("invalid", r);
                            break;
                        case "textarea":
                            Pa(r, o), O("invalid", r)
                    }
                    _o(n, o), l = null;
                    for (var i in o)
                        if (o.hasOwnProperty(i)) {
                            var s = o[i];
                            i === "children" ? typeof s == "string" ? r.textContent !== s && (o.suppressHydrationWarning !== !0 && Fr(r.textContent, s, e), l = ["children", s]) : typeof s == "number" && r.textContent !== "" + s && (o.suppressHydrationWarning !== !0 && Fr(r.textContent, s, e), l = ["children", "" + s]) : Qn.hasOwnProperty(i) && s != null && i === "onScroll" && O("scroll", r)
                        }
                    switch (n) {
                        case "input":
                            Nr(r), ba(r, o, !0);
                            break;
                        case "textarea":
                            Nr(r), Da(r);
                            break;
                        case "select":
                        case "option":
                            break;
                        default:
                            typeof o.onClick == "function" && (r.onclick = il)
                    }
                    r = l, t.updateQueue = r, r !== null && (t.flags |= 4)
                } else {
                    i = l.nodeType === 9 ? l : l.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = lu(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = i.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = i.createElement(n, {
                        is: r.is
                    }) : (e = i.createElement(n), n === "select" && (i = e, r.multiple ? i.multiple = !0 : r.size && (i.size = r.size))) : e = i.createElementNS(e, n), e[Be] = t, e[nr] = r, Pc(e, t, !1, !1), t.stateNode = e;
                    e: {
                        switch (i = Ro(n, r), n) {
                            case "dialog":
                                O("cancel", e), O("close", e), l = r;
                                break;
                            case "iframe":
                            case "object":
                            case "embed":
                                O("load", e), l = r;
                                break;
                            case "video":
                            case "audio":
                                for (l = 0; l < zn.length; l++) O(zn[l], e);
                                l = r;
                                break;
                            case "source":
                                O("error", e), l = r;
                                break;
                            case "img":
                            case "image":
                            case "link":
                                O("error", e), O("load", e), l = r;
                                break;
                            case "details":
                                O("toggle", e), l = r;
                                break;
                            case "input":
                                Ea(e, r), l = Eo(e, r), O("invalid", e);
                                break;
                            case "option":
                                l = r;
                                break;
                            case "select":
                                e._wrapperState = {
                                    wasMultiple: !!r.multiple
                                }, l = V({}, r, {
                                    value: void 0
                                }), O("invalid", e);
                                break;
                            case "textarea":
                                Pa(e, r), l = Do(e, r), O("invalid", e);
                                break;
                            default:
                                l = r
                        }
                        _o(n, l),
                        s = l;
                        for (o in s)
                            if (s.hasOwnProperty(o)) {
                                var u = s[o];
                                o === "style" ? au(e, u) : o === "dangerouslySetInnerHTML" ? (u = u ? u.__html : void 0, u != null && ou(e, u)) : o === "children" ? typeof u == "string" ? (n !== "textarea" || u !== "") && Kn(e, u) : typeof u == "number" && Kn(e, "" + u) : o !== "suppressContentEditableWarning" && o !== "suppressHydrationWarning" && o !== "autoFocus" && (Qn.hasOwnProperty(o) ? u != null && o === "onScroll" && O("scroll", e) : u != null && Ci(e, o, u, i))
                            }
                        switch (n) {
                            case "input":
                                Nr(e), ba(e, r, !1);
                                break;
                            case "textarea":
                                Nr(e), Da(e);
                                break;
                            case "option":
                                r.value != null && e.setAttribute("value", "" + vt(r.value));
                                break;
                            case "select":
                                e.multiple = !!r.multiple, o = r.value, o != null ? tn(e, !!r.multiple, o, !1) : r.defaultValue != null && tn(e, !!r.multiple, r.defaultValue, !0);
                                break;
                            default:
                                typeof l.onClick == "function" && (e.onclick = il)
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
                                r = !1
                        }
                    }
                    r && (t.flags |= 4)
                }
                t.ref !== null && (t.flags |= 512, t.flags |= 2097152)
            }
            return oe(t), null;
        case 6:
            if (e && t.stateNode != null) Fc(e, t, e.memoizedProps, r);
            else {
                if (typeof r != "string" && t.stateNode === null) throw Error(N(166));
                if (n = Dt(lr.current), Dt($e.current), _r(t)) {
                    if (r = t.stateNode, n = t.memoizedProps, r[Be] = t, (o = r.nodeValue !== n) && (e = we, e !== null)) switch (e.tag) {
                        case 3:
                            Fr(r.nodeValue, n, (e.mode & 1) !== 0);
                            break;
                        case 5:
                            e.memoizedProps.suppressHydrationWarning !== !0 && Fr(r.nodeValue, n, (e.mode & 1) !== 0)
                    }
                    o && (t.flags |= 4)
                } else r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r), r[Be] = t, t.stateNode = r
            }
            return oe(t), null;
        case 13:
            if (B(W), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
                if (I && xe !== null && t.mode & 1 && !(t.flags & 128)) Yu(), cn(), t.flags |= 98560, o = !1;
                else if (o = _r(t), r !== null && r.dehydrated !== null) {
                    if (e === null) {
                        if (!o) throw Error(N(318));
                        if (o = t.memoizedState, o = o !== null ? o.dehydrated : null, !o) throw Error(N(317));
                        o[Be] = t
                    } else cn(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
                    oe(t), o = !1
                } else Le !== null && (fi(Le), Le = null), o = !0;
                if (!o) return t.flags & 65536 ? t : null
            }
            return t.flags & 128 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, t.mode & 1 && (e === null || W.current & 1 ? q === 0 && (q = 3) : aa())), t.updateQueue !== null && (t.flags |= 4), oe(t), null);
        case 4:
            return fn(), li(e, t), e === null && er(t.stateNode.containerInfo), oe(t), null;
        case 10:
            return Hi(t.type._context), oe(t), null;
        case 17:
            return ge(t.type) && al(), oe(t), null;
        case 19:
            if (B(W), o = t.memoizedState, o === null) return oe(t), null;
            if (r = (t.flags & 128) !== 0, i = o.rendering, i === null)
                if (r) Pn(o, !1);
                else {
                    if (q !== 0 || e !== null && e.flags & 128)
                        for (e = t.child; e !== null;) {
                            if (i = hl(e), i !== null) {
                                for (t.flags |= 128, Pn(o, !1), r = i.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; n !== null;) o = n, e = r, o.flags &= 14680066, i = o.alternate, i === null ? (o.childLanes = 0, o.lanes = e, o.child = null, o.subtreeFlags = 0, o.memoizedProps = null, o.memoizedState = null, o.updateQueue = null, o.dependencies = null, o.stateNode = null) : (o.childLanes = i.childLanes, o.lanes = i.lanes, o.child = i.child, o.subtreeFlags = 0, o.deletions = null, o.memoizedProps = i.memoizedProps, o.memoizedState = i.memoizedState, o.updateQueue = i.updateQueue, o.type = i.type, e = i.dependencies, o.dependencies = e === null ? null : {
                                    lanes: e.lanes,
                                    firstContext: e.firstContext
                                }), n = n.sibling;
                                return A(W, W.current & 1 | 2), t.child
                            }
                            e = e.sibling
                        }
                    o.tail !== null && Y() > hn && (t.flags |= 128, r = !0, Pn(o, !1), t.lanes = 4194304)
                }
            else {
                if (!r)
                    if (e = hl(i), e !== null) {
                        if (t.flags |= 128, r = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), Pn(o, !0), o.tail === null && o.tailMode === "hidden" && !i.alternate && !I) return oe(t), null
                    } else 2 * Y() - o.renderingStartTime > hn && n !== 1073741824 && (t.flags |= 128, r = !0, Pn(o, !1), t.lanes = 4194304);
                o.isBackwards ? (i.sibling = t.child, t.child = i) : (n = o.last, n !== null ? n.sibling = i : t.child = i, o.last = i)
            }
            return o.tail !== null ? (t = o.tail, o.rendering = t, o.tail = t.sibling, o.renderingStartTime = Y(), t.sibling = null, n = W.current, A(W, r ? n & 1 | 2 : n & 1), t) : (oe(t), null);
        case 22:
        case 23:
            return ia(), r = t.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (t.flags |= 8192), r && t.mode & 1 ? ve & 1073741824 && (oe(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : oe(t), null;
        case 24:
            return null;
        case 25:
            return null
    }
    throw Error(N(156, t.tag))
}

function kp(e, t) {
    switch (Ii(t), t.tag) {
        case 1:
            return ge(t.type) && al(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
        case 3:
            return fn(), B(me), B(ae), Gi(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
        case 5:
            return Yi(t), null;
        case 13:
            if (B(W), e = t.memoizedState, e !== null && e.dehydrated !== null) {
                if (t.alternate === null) throw Error(N(340));
                cn()
            }
            return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
        case 19:
            return B(W), null;
        case 4:
            return fn(), null;
        case 10:
            return Hi(t.type._context), null;
        case 22:
        case 23:
            return ia(), null;
        case 24:
            return null;
        default:
            return null
    }
}
var zr = !1,
    ie = !1,
    Np = typeof WeakSet == "function" ? WeakSet : Set,
    j = null;

function Zt(e, t) {
    var n = e.ref;
    if (n !== null)
        if (typeof n == "function") try {
            n(null)
        } catch (r) {
            Q(e, t, r)
        } else n.current = null
}

function oi(e, t, n) {
    try {
        n()
    } catch (r) {
        Q(e, t, r)
    }
}
var vs = !1;

function Sp(e, t) {
    if (Wo = rl, e = Mu(), Oi(e)) {
        if ("selectionStart" in e) var n = {
            start: e.selectionStart,
            end: e.selectionEnd
        };
        else e: {
            n = (n = e.ownerDocument) && n.defaultView || window;
            var r = n.getSelection && n.getSelection();
            if (r && r.rangeCount !== 0) {
                n = r.anchorNode;
                var l = r.anchorOffset,
                    o = r.focusNode;
                r = r.focusOffset;
                try {
                    n.nodeType, o.nodeType
                } catch {
                    n = null;
                    break e
                }
                var i = 0,
                    s = -1,
                    u = -1,
                    c = 0,
                    m = 0,
                    g = e,
                    h = null;
                t: for (;;) {
                    for (var k; g !== n || l !== 0 && g.nodeType !== 3 || (s = i + l), g !== o || r !== 0 && g.nodeType !== 3 || (u = i + r), g.nodeType === 3 && (i += g.nodeValue.length), (k = g.firstChild) !== null;) h = g, g = k;
                    for (;;) {
                        if (g === e) break t;
                        if (h === n && ++c === l && (s = i), h === o && ++m === r && (u = i), (k = g.nextSibling) !== null) break;
                        g = h, h = g.parentNode
                    }
                    g = k
                }
                n = s === -1 || u === -1 ? null : {
                    start: s,
                    end: u
                }
            } else n = null
        }
        n = n || {
            start: 0,
            end: 0
        }
    } else n = null;
    for (Uo = {
            focusedElem: e,
            selectionRange: n
        }, rl = !1, j = t; j !== null;)
        if (t = j, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, j = e;
        else
            for (; j !== null;) {
                t = j;
                try {
                    var v = t.alternate;
                    if (t.flags & 1024) switch (t.tag) {
                        case 0:
                        case 11:
                        case 15:
                            break;
                        case 1:
                            if (v !== null) {
                                var x = v.memoizedProps,
                                    C = v.memoizedState,
                                    f = t.stateNode,
                                    d = f.getSnapshotBeforeUpdate(t.elementType === t.type ? x : _e(t.type, x), C);
                                f.__reactInternalSnapshotBeforeUpdate = d
                            }
                            break;
                        case 3:
                            var p = t.stateNode.containerInfo;
                            p.nodeType === 1 ? p.textContent = "" : p.nodeType === 9 && p.documentElement && p.removeChild(p.documentElement);
                            break;
                        case 5:
                        case 6:
                        case 4:
                        case 17:
                            break;
                        default:
                            throw Error(N(163))
                    }
                } catch (w) {
                    Q(t, t.return, w)
                }
                if (e = t.sibling, e !== null) {
                    e.return = t.return, j = e;
                    break
                }
                j = t.return
            }
    return v = vs, vs = !1, v
}

function $n(e, t, n) {
    var r = t.updateQueue;
    if (r = r !== null ? r.lastEffect : null, r !== null) {
        var l = r = r.next;
        do {
            if ((l.tag & e) === e) {
                var o = l.destroy;
                l.destroy = void 0, o !== void 0 && oi(t, n, o)
            }
            l = l.next
        } while (l !== r)
    }
}

function Rl(e, t) {
    if (t = t.updateQueue, t = t !== null ? t.lastEffect : null, t !== null) {
        var n = t = t.next;
        do {
            if ((n.tag & e) === e) {
                var r = n.create;
                n.destroy = r()
            }
            n = n.next
        } while (n !== t)
    }
}

function ii(e) {
    var t = e.ref;
    if (t !== null) {
        var n = e.stateNode;
        switch (e.tag) {
            case 5:
                e = n;
                break;
            default:
                e = n
        }
        typeof t == "function" ? t(e) : t.current = e
    }
}

function _c(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, _c(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[Be], delete t[nr], delete t[Qo], delete t[op], delete t[ip])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null
}

function Rc(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4
}

function xs(e) {
    e: for (;;) {
        for (; e.sibling === null;) {
            if (e.return === null || Rc(e.return)) return null;
            e = e.return
        }
        for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
            if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
            e.child.return = e, e = e.child
        }
        if (!(e.flags & 2)) return e.stateNode
    }
}

function ai(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = il));
    else if (r !== 4 && (e = e.child, e !== null))
        for (ai(e, t, n), e = e.sibling; e !== null;) ai(e, t, n), e = e.sibling
}

function si(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (r !== 4 && (e = e.child, e !== null))
        for (si(e, t, n), e = e.sibling; e !== null;) si(e, t, n), e = e.sibling
}
var te = null,
    Re = !1;

function rt(e, t, n) {
    for (n = n.child; n !== null;) Lc(e, t, n), n = n.sibling
}

function Lc(e, t, n) {
    if (Ie && typeof Ie.onCommitFiberUnmount == "function") try {
        Ie.onCommitFiberUnmount(jl, n)
    } catch {}
    switch (n.tag) {
        case 5:
            ie || Zt(n, t);
        case 6:
            var r = te,
                l = Re;
            te = null, rt(e, t, n), te = r, Re = l, te !== null && (Re ? (e = te, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : te.removeChild(n.stateNode));
            break;
        case 18:
            te !== null && (Re ? (e = te, n = n.stateNode, e.nodeType === 8 ? ao(e.parentNode, n) : e.nodeType === 1 && ao(e, n), qn(e)) : ao(te, n.stateNode));
            break;
        case 4:
            r = te, l = Re, te = n.stateNode.containerInfo, Re = !0, rt(e, t, n), te = r, Re = l;
            break;
        case 0:
        case 11:
        case 14:
        case 15:
            if (!ie && (r = n.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
                l = r = r.next;
                do {
                    var o = l,
                        i = o.destroy;
                    o = o.tag, i !== void 0 && (o & 2 || o & 4) && oi(n, t, i), l = l.next
                } while (l !== r)
            }
            rt(e, t, n);
            break;
        case 1:
            if (!ie && (Zt(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function")) try {
                r.props = n.memoizedProps, r.state = n.memoizedState, r.componentWillUnmount()
            } catch (s) {
                Q(n, t, s)
            }
            rt(e, t, n);
            break;
        case 21:
            rt(e, t, n);
            break;
        case 22:
            n.mode & 1 ? (ie = (r = ie) || n.memoizedState !== null, rt(e, t, n), ie = r) : rt(e, t, n);
            break;
        default:
            rt(e, t, n)
    }
}

function ws(e) {
    var t = e.updateQueue;
    if (t !== null) {
        e.updateQueue = null;
        var n = e.stateNode;
        n === null && (n = e.stateNode = new Np), t.forEach(function(r) {
            var l = Rp.bind(null, e, r);
            n.has(r) || (n.add(r), r.then(l, l))
        })
    }
}

function Fe(e, t) {
    var n = t.deletions;
    if (n !== null)
        for (var r = 0; r < n.length; r++) {
            var l = n[r];
            try {
                var o = e,
                    i = t,
                    s = i;
                e: for (; s !== null;) {
                    switch (s.tag) {
                        case 5:
                            te = s.stateNode, Re = !1;
                            break e;
                        case 3:
                            te = s.stateNode.containerInfo, Re = !0;
                            break e;
                        case 4:
                            te = s.stateNode.containerInfo, Re = !0;
                            break e
                    }
                    s = s.return
                }
                if (te === null) throw Error(N(160));
                Lc(o, i, l), te = null, Re = !1;
                var u = l.alternate;
                u !== null && (u.return = null), l.return = null
            } catch (c) {
                Q(l, t, c)
            }
        }
    if (t.subtreeFlags & 12854)
        for (t = t.child; t !== null;) zc(t, e), t = t.sibling
}

function zc(e, t) {
    var n = e.alternate,
        r = e.flags;
    switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
            if (Fe(t, e), Ae(e), r & 4) {
                try {
                    $n(3, e, e.return), Rl(3, e)
                } catch (x) {
                    Q(e, e.return, x)
                }
                try {
                    $n(5, e, e.return)
                } catch (x) {
                    Q(e, e.return, x)
                }
            }
            break;
        case 1:
            Fe(t, e), Ae(e), r & 512 && n !== null && Zt(n, n.return);
            break;
        case 5:
            if (Fe(t, e), Ae(e), r & 512 && n !== null && Zt(n, n.return), e.flags & 32) {
                var l = e.stateNode;
                try {
                    Kn(l, "")
                } catch (x) {
                    Q(e, e.return, x)
                }
            }
            if (r & 4 && (l = e.stateNode, l != null)) {
                var o = e.memoizedProps,
                    i = n !== null ? n.memoizedProps : o,
                    s = e.type,
                    u = e.updateQueue;
                if (e.updateQueue = null, u !== null) try {
                    s === "input" && o.type === "radio" && o.name != null && nu(l, o), Ro(s, i);
                    var c = Ro(s, o);
                    for (i = 0; i < u.length; i += 2) {
                        var m = u[i],
                            g = u[i + 1];
                        m === "style" ? au(l, g) : m === "dangerouslySetInnerHTML" ? ou(l, g) : m === "children" ? Kn(l, g) : Ci(l, m, g, c)
                    }
                    switch (s) {
                        case "input":
                            bo(l, o);
                            break;
                        case "textarea":
                            ru(l, o);
                            break;
                        case "select":
                            var h = l._wrapperState.wasMultiple;
                            l._wrapperState.wasMultiple = !!o.multiple;
                            var k = o.value;
                            k != null ? tn(l, !!o.multiple, k, !1) : h !== !!o.multiple && (o.defaultValue != null ? tn(l, !!o.multiple, o.defaultValue, !0) : tn(l, !!o.multiple, o.multiple ? [] : "", !1))
                    }
                    l[nr] = o
                } catch (x) {
                    Q(e, e.return, x)
                }
            }
            break;
        case 6:
            if (Fe(t, e), Ae(e), r & 4) {
                if (e.stateNode === null) throw Error(N(162));
                l = e.stateNode, o = e.memoizedProps;
                try {
                    l.nodeValue = o
                } catch (x) {
                    Q(e, e.return, x)
                }
            }
            break;
        case 3:
            if (Fe(t, e), Ae(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
                qn(t.containerInfo)
            } catch (x) {
                Q(e, e.return, x)
            }
            break;
        case 4:
            Fe(t, e), Ae(e);
            break;
        case 13:
            Fe(t, e), Ae(e), l = e.child, l.flags & 8192 && (o = l.memoizedState !== null, l.stateNode.isHidden = o, !o || l.alternate !== null && l.alternate.memoizedState !== null || (la = Y())), r & 4 && ws(e);
            break;
        case 22:
            if (m = n !== null && n.memoizedState !== null, e.mode & 1 ? (ie = (c = ie) || m, Fe(t, e), ie = c) : Fe(t, e), Ae(e), r & 8192) {
                if (c = e.memoizedState !== null, (e.stateNode.isHidden = c) && !m && e.mode & 1)
                    for (j = e, m = e.child; m !== null;) {
                        for (g = j = m; j !== null;) {
                            switch (h = j, k = h.child, h.tag) {
                                case 0:
                                case 11:
                                case 14:
                                case 15:
                                    $n(4, h, h.return);
                                    break;
                                case 1:
                                    Zt(h, h.return);
                                    var v = h.stateNode;
                                    if (typeof v.componentWillUnmount == "function") {
                                        r = h, n = h.return;
                                        try {
                                            t = r, v.props = t.memoizedProps, v.state = t.memoizedState, v.componentWillUnmount()
                                        } catch (x) {
                                            Q(r, n, x)
                                        }
                                    }
                                    break;
                                case 5:
                                    Zt(h, h.return);
                                    break;
                                case 22:
                                    if (h.memoizedState !== null) {
                                        Ns(g);
                                        continue
                                    }
                            }
                            k !== null ? (k.return = h, j = k) : Ns(g)
                        }
                        m = m.sibling
                    }
                e: for (m = null, g = e;;) {
                    if (g.tag === 5) {
                        if (m === null) {
                            m = g;
                            try {
                                l = g.stateNode, c ? (o = l.style, typeof o.setProperty == "function" ? o.setProperty("display", "none", "important") : o.display = "none") : (s = g.stateNode, u = g.memoizedProps.style, i = u != null && u.hasOwnProperty("display") ? u.display : null, s.style.display = iu("display", i))
                            } catch (x) {
                                Q(e, e.return, x)
                            }
                        }
                    } else if (g.tag === 6) {
                        if (m === null) try {
                            g.stateNode.nodeValue = c ? "" : g.memoizedProps
                        } catch (x) {
                            Q(e, e.return, x)
                        }
                    } else if ((g.tag !== 22 && g.tag !== 23 || g.memoizedState === null || g === e) && g.child !== null) {
                        g.child.return = g, g = g.child;
                        continue
                    }
                    if (g === e) break e;
                    for (; g.sibling === null;) {
                        if (g.return === null || g.return === e) break e;
                        m === g && (m = null), g = g.return
                    }
                    m === g && (m = null), g.sibling.return = g.return, g = g.sibling
                }
            }
            break;
        case 19:
            Fe(t, e), Ae(e), r & 4 && ws(e);
            break;
        case 21:
            break;
        default:
            Fe(t, e), Ae(e)
    }
}

function Ae(e) {
    var t = e.flags;
    if (t & 2) {
        try {
            e: {
                for (var n = e.return; n !== null;) {
                    if (Rc(n)) {
                        var r = n;
                        break e
                    }
                    n = n.return
                }
                throw Error(N(160))
            }
            switch (r.tag) {
                case 5:
                    var l = r.stateNode;
                    r.flags & 32 && (Kn(l, ""), r.flags &= -33);
                    var o = xs(e);
                    si(e, o, l);
                    break;
                case 3:
                case 4:
                    var i = r.stateNode.containerInfo,
                        s = xs(e);
                    ai(e, s, i);
                    break;
                default:
                    throw Error(N(161))
            }
        }
        catch (u) {
            Q(e, e.return, u)
        }
        e.flags &= -3
    }
    t & 4096 && (e.flags &= -4097)
}

function jp(e, t, n) {
    j = e, Mc(e)
}

function Mc(e, t, n) {
    for (var r = (e.mode & 1) !== 0; j !== null;) {
        var l = j,
            o = l.child;
        if (l.tag === 22 && r) {
            var i = l.memoizedState !== null || zr;
            if (!i) {
                var s = l.alternate,
                    u = s !== null && s.memoizedState !== null || ie;
                s = zr;
                var c = ie;
                if (zr = i, (ie = u) && !c)
                    for (j = l; j !== null;) i = j, u = i.child, i.tag === 22 && i.memoizedState !== null ? Ss(l) : u !== null ? (u.return = i, j = u) : Ss(l);
                for (; o !== null;) j = o, Mc(o), o = o.sibling;
                j = l, zr = s, ie = c
            }
            ks(e)
        } else l.subtreeFlags & 8772 && o !== null ? (o.return = l, j = o) : ks(e)
    }
}

function ks(e) {
    for (; j !== null;) {
        var t = j;
        if (t.flags & 8772) {
            var n = t.alternate;
            try {
                if (t.flags & 8772) switch (t.tag) {
                    case 0:
                    case 11:
                    case 15:
                        ie || Rl(5, t);
                        break;
                    case 1:
                        var r = t.stateNode;
                        if (t.flags & 4 && !ie)
                            if (n === null) r.componentDidMount();
                            else {
                                var l = t.elementType === t.type ? n.memoizedProps : _e(t.type, n.memoizedProps);
                                r.componentDidUpdate(l, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate)
                            }
                        var o = t.updateQueue;
                        o !== null && os(t, o, r);
                        break;
                    case 3:
                        var i = t.updateQueue;
                        if (i !== null) {
                            if (n = null, t.child !== null) switch (t.child.tag) {
                                case 5:
                                    n = t.child.stateNode;
                                    break;
                                case 1:
                                    n = t.child.stateNode
                            }
                            os(t, i, n)
                        }
                        break;
                    case 5:
                        var s = t.stateNode;
                        if (n === null && t.flags & 4) {
                            n = s;
                            var u = t.memoizedProps;
                            switch (t.type) {
                                case "button":
                                case "input":
                                case "select":
                                case "textarea":
                                    u.autoFocus && n.focus();
                                    break;
                                case "img":
                                    u.src && (n.src = u.src)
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
                            var c = t.alternate;
                            if (c !== null) {
                                var m = c.memoizedState;
                                if (m !== null) {
                                    var g = m.dehydrated;
                                    g !== null && qn(g)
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
                        throw Error(N(163))
                }
                ie || t.flags & 512 && ii(t)
            } catch (h) {
                Q(t, t.return, h)
            }
        }
        if (t === e) {
            j = null;
            break
        }
        if (n = t.sibling, n !== null) {
            n.return = t.return, j = n;
            break
        }
        j = t.return
    }
}

function Ns(e) {
    for (; j !== null;) {
        var t = j;
        if (t === e) {
            j = null;
            break
        }
        var n = t.sibling;
        if (n !== null) {
            n.return = t.return, j = n;
            break
        }
        j = t.return
    }
}

function Ss(e) {
    for (; j !== null;) {
        var t = j;
        try {
            switch (t.tag) {
                case 0:
                case 11:
                case 15:
                    var n = t.return;
                    try {
                        Rl(4, t)
                    } catch (u) {
                        Q(t, n, u)
                    }
                    break;
                case 1:
                    var r = t.stateNode;
                    if (typeof r.componentDidMount == "function") {
                        var l = t.return;
                        try {
                            r.componentDidMount()
                        } catch (u) {
                            Q(t, l, u)
                        }
                    }
                    var o = t.return;
                    try {
                        ii(t)
                    } catch (u) {
                        Q(t, o, u)
                    }
                    break;
                case 5:
                    var i = t.return;
                    try {
                        ii(t)
                    } catch (u) {
                        Q(t, i, u)
                    }
            }
        } catch (u) {
            Q(t, t.return, u)
        }
        if (t === e) {
            j = null;
            break
        }
        var s = t.sibling;
        if (s !== null) {
            s.return = t.return, j = s;
            break
        }
        j = t.return
    }
}
var Cp = Math.ceil,
    yl = tt.ReactCurrentDispatcher,
    na = tt.ReactCurrentOwner,
    be = tt.ReactCurrentBatchConfig,
    M = 0,
    ee = null,
    G = null,
    ne = 0,
    ve = 0,
    Jt = kt(0),
    q = 0,
    sr = null,
    Mt = 0,
    Ll = 0,
    ra = 0,
    Wn = null,
    pe = null,
    la = 0,
    hn = 1 / 0,
    He = null,
    vl = !1,
    ui = null,
    mt = null,
    Mr = !1,
    ut = null,
    xl = 0,
    Un = 0,
    ci = null,
    Kr = -1,
    Yr = 0;

function ue() {
    return M & 6 ? Y() : Kr !== -1 ? Kr : Kr = Y()
}

function gt(e) {
    return e.mode & 1 ? M & 2 && ne !== 0 ? ne & -ne : sp.transition !== null ? (Yr === 0 && (Yr = xu()), Yr) : (e = T, e !== 0 || (e = window.event, e = e === void 0 ? 16 : Eu(e.type)), e) : 1
}

function Me(e, t, n, r) {
    if (50 < Un) throw Un = 0, ci = null, Error(N(185));
    dr(e, n, r), (!(M & 2) || e !== ee) && (e === ee && (!(M & 2) && (Ll |= n), q === 4 && at(e, ne)), ye(e, r), n === 1 && M === 0 && !(t.mode & 1) && (hn = Y() + 500, Dl && Nt()))
}

function ye(e, t) {
    var n = e.callbackNode;
    sf(e, t);
    var r = nl(e, e === ee ? ne : 0);
    if (r === 0) n !== null && Ra(n), e.callbackNode = null, e.callbackPriority = 0;
    else if (t = r & -r, e.callbackPriority !== t) {
        if (n != null && Ra(n), t === 1) e.tag === 0 ? ap(js.bind(null, e)) : Vu(js.bind(null, e)), rp(function() {
            !(M & 6) && Nt()
        }), n = null;
        else {
            switch (wu(r)) {
                case 1:
                    n = Fi;
                    break;
                case 4:
                    n = yu;
                    break;
                case 16:
                    n = tl;
                    break;
                case 536870912:
                    n = vu;
                    break;
                default:
                    n = tl
            }
            n = Uc(n, Tc.bind(null, e))
        }
        e.callbackPriority = t, e.callbackNode = n
    }
}

function Tc(e, t) {
    if (Kr = -1, Yr = 0, M & 6) throw Error(N(327));
    var n = e.callbackNode;
    if (an() && e.callbackNode !== n) return null;
    var r = nl(e, e === ee ? ne : 0);
    if (r === 0) return null;
    if (r & 30 || r & e.expiredLanes || t) t = wl(e, r);
    else {
        t = r;
        var l = M;
        M |= 2;
        var o = Oc();
        (ee !== e || ne !== t) && (He = null, hn = Y() + 500, Ft(e, t));
        do try {
            Pp();
            break
        } catch (s) {
            Ac(e, s)
        }
        while (!0);
        Ui(), yl.current = o, M = l, G !== null ? t = 0 : (ee = null, ne = 0, t = q)
    }
    if (t !== 0) {
        if (t === 2 && (l = Ao(e), l !== 0 && (r = l, t = di(e, l))), t === 1) throw n = sr, Ft(e, 0), at(e, r), ye(e, Y()), n;
        if (t === 6) at(e, r);
        else {
            if (l = e.current.alternate, !(r & 30) && !Ep(l) && (t = wl(e, r), t === 2 && (o = Ao(e), o !== 0 && (r = o, t = di(e, o))), t === 1)) throw n = sr, Ft(e, 0), at(e, r), ye(e, Y()), n;
            switch (e.finishedWork = l, e.finishedLanes = r, t) {
                case 0:
                case 1:
                    throw Error(N(345));
                case 2:
                    Et(e, pe, He);
                    break;
                case 3:
                    if (at(e, r), (r & 130023424) === r && (t = la + 500 - Y(), 10 < t)) {
                        if (nl(e, 0) !== 0) break;
                        if (l = e.suspendedLanes, (l & r) !== r) {
                            ue(), e.pingedLanes |= e.suspendedLanes & l;
                            break
                        }
                        e.timeoutHandle = Vo(Et.bind(null, e, pe, He), t);
                        break
                    }
                    Et(e, pe, He);
                    break;
                case 4:
                    if (at(e, r), (r & 4194240) === r) break;
                    for (t = e.eventTimes, l = -1; 0 < r;) {
                        var i = 31 - ze(r);
                        o = 1 << i, i = t[i], i > l && (l = i), r &= ~o
                    }
                    if (r = l, r = Y() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * Cp(r / 1960)) - r, 10 < r) {
                        e.timeoutHandle = Vo(Et.bind(null, e, pe, He), r);
                        break
                    }
                    Et(e, pe, He);
                    break;
                case 5:
                    Et(e, pe, He);
                    break;
                default:
                    throw Error(N(329))
            }
        }
    }
    return ye(e, Y()), e.callbackNode === n ? Tc.bind(null, e) : null
}

function di(e, t) {
    var n = Wn;
    return e.current.memoizedState.isDehydrated && (Ft(e, t).flags |= 256), e = wl(e, t), e !== 2 && (t = pe, pe = n, t !== null && fi(t)), e
}

function fi(e) {
    pe === null ? pe = e : pe.push.apply(pe, e)
}

function Ep(e) {
    for (var t = e;;) {
        if (t.flags & 16384) {
            var n = t.updateQueue;
            if (n !== null && (n = n.stores, n !== null))
                for (var r = 0; r < n.length; r++) {
                    var l = n[r],
                        o = l.getSnapshot;
                    l = l.value;
                    try {
                        if (!Te(o(), l)) return !1
                    } catch {
                        return !1
                    }
                }
        }
        if (n = t.child, t.subtreeFlags & 16384 && n !== null) n.return = t, t = n;
        else {
            if (t === e) break;
            for (; t.sibling === null;) {
                if (t.return === null || t.return === e) return !0;
                t = t.return
            }
            t.sibling.return = t.return, t = t.sibling
        }
    }
    return !0
}

function at(e, t) {
    for (t &= ~ra, t &= ~Ll, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t;) {
        var n = 31 - ze(t),
            r = 1 << n;
        e[n] = -1, t &= ~r
    }
}

function js(e) {
    if (M & 6) throw Error(N(327));
    an();
    var t = nl(e, 0);
    if (!(t & 1)) return ye(e, Y()), null;
    var n = wl(e, t);
    if (e.tag !== 0 && n === 2) {
        var r = Ao(e);
        r !== 0 && (t = r, n = di(e, r))
    }
    if (n === 1) throw n = sr, Ft(e, 0), at(e, t), ye(e, Y()), n;
    if (n === 6) throw Error(N(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = t, Et(e, pe, He), ye(e, Y()), null
}

function oa(e, t) {
    var n = M;
    M |= 1;
    try {
        return e(t)
    } finally {
        M = n, M === 0 && (hn = Y() + 500, Dl && Nt())
    }
}

function Tt(e) {
    ut !== null && ut.tag === 0 && !(M & 6) && an();
    var t = M;
    M |= 1;
    var n = be.transition,
        r = T;
    try {
        if (be.transition = null, T = 1, e) return e()
    } finally {
        T = r, be.transition = n, M = t, !(M & 6) && Nt()
    }
}

function ia() {
    ve = Jt.current, B(Jt)
}

function Ft(e, t) {
    e.finishedWork = null, e.finishedLanes = 0;
    var n = e.timeoutHandle;
    if (n !== -1 && (e.timeoutHandle = -1, np(n)), G !== null)
        for (n = G.return; n !== null;) {
            var r = n;
            switch (Ii(r), r.tag) {
                case 1:
                    r = r.type.childContextTypes, r != null && al();
                    break;
                case 3:
                    fn(), B(me), B(ae), Gi();
                    break;
                case 5:
                    Yi(r);
                    break;
                case 4:
                    fn();
                    break;
                case 13:
                    B(W);
                    break;
                case 19:
                    B(W);
                    break;
                case 10:
                    Hi(r.type._context);
                    break;
                case 22:
                case 23:
                    ia()
            }
            n = n.return
        }
    if (ee = e, G = e = yt(e.current, null), ne = ve = t, q = 0, sr = null, ra = Ll = Mt = 0, pe = Wn = null, Pt !== null) {
        for (t = 0; t < Pt.length; t++)
            if (n = Pt[t], r = n.interleaved, r !== null) {
                n.interleaved = null;
                var l = r.next,
                    o = n.pending;
                if (o !== null) {
                    var i = o.next;
                    o.next = l, r.next = i
                }
                n.pending = r
            }
        Pt = null
    }
    return e
}

function Ac(e, t) {
    do {
        var n = G;
        try {
            if (Ui(), Hr.current = gl, ml) {
                for (var r = U.memoizedState; r !== null;) {
                    var l = r.queue;
                    l !== null && (l.pending = null), r = r.next
                }
                ml = !1
            }
            if (zt = 0, J = X = U = null, In = !1, or = 0, na.current = null, n === null || n.return === null) {
                q = 1, sr = t, G = null;
                break
            }
            e: {
                var o = e,
                    i = n.return,
                    s = n,
                    u = t;
                if (t = ne, s.flags |= 32768, u !== null && typeof u == "object" && typeof u.then == "function") {
                    var c = u,
                        m = s,
                        g = m.tag;
                    if (!(m.mode & 1) && (g === 0 || g === 11 || g === 15)) {
                        var h = m.alternate;
                        h ? (m.updateQueue = h.updateQueue, m.memoizedState = h.memoizedState, m.lanes = h.lanes) : (m.updateQueue = null, m.memoizedState = null)
                    }
                    var k = ds(i);
                    if (k !== null) {
                        k.flags &= -257, fs(k, i, s, o, t), k.mode & 1 && cs(o, c, t), t = k, u = c;
                        var v = t.updateQueue;
                        if (v === null) {
                            var x = new Set;
                            x.add(u), t.updateQueue = x
                        } else v.add(u);
                        break e
                    } else {
                        if (!(t & 1)) {
                            cs(o, c, t), aa();
                            break e
                        }
                        u = Error(N(426))
                    }
                } else if (I && s.mode & 1) {
                    var C = ds(i);
                    if (C !== null) {
                        !(C.flags & 65536) && (C.flags |= 256), fs(C, i, s, o, t), $i(pn(u, s));
                        break e
                    }
                }
                o = u = pn(u, s),
                q !== 4 && (q = 2),
                Wn === null ? Wn = [o] : Wn.push(o),
                o = i;do {
                    switch (o.tag) {
                        case 3:
                            o.flags |= 65536, t &= -t, o.lanes |= t;
                            var f = wc(o, u, t);
                            ls(o, f);
                            break e;
                        case 1:
                            s = u;
                            var d = o.type,
                                p = o.stateNode;
                            if (!(o.flags & 128) && (typeof d.getDerivedStateFromError == "function" || p !== null && typeof p.componentDidCatch == "function" && (mt === null || !mt.has(p)))) {
                                o.flags |= 65536, t &= -t, o.lanes |= t;
                                var w = kc(o, s, t);
                                ls(o, w);
                                break e
                            }
                    }
                    o = o.return
                } while (o !== null)
            }
            Ic(n)
        } catch (S) {
            t = S, G === n && n !== null && (G = n = n.return);
            continue
        }
        break
    } while (!0)
}

function Oc() {
    var e = yl.current;
    return yl.current = gl, e === null ? gl : e
}

function aa() {
    (q === 0 || q === 3 || q === 2) && (q = 4), ee === null || !(Mt & 268435455) && !(Ll & 268435455) || at(ee, ne)
}

function wl(e, t) {
    var n = M;
    M |= 2;
    var r = Oc();
    (ee !== e || ne !== t) && (He = null, Ft(e, t));
    do try {
        bp();
        break
    } catch (l) {
        Ac(e, l)
    }
    while (!0);
    if (Ui(), M = n, yl.current = r, G !== null) throw Error(N(261));
    return ee = null, ne = 0, q
}

function bp() {
    for (; G !== null;) Bc(G)
}

function Pp() {
    for (; G !== null && !Zd();) Bc(G)
}

function Bc(e) {
    var t = Wc(e.alternate, e, ve);
    e.memoizedProps = e.pendingProps, t === null ? Ic(e) : G = t, na.current = null
}

function Ic(e) {
    var t = e;
    do {
        var n = t.alternate;
        if (e = t.return, t.flags & 32768) {
            if (n = kp(n, t), n !== null) {
                n.flags &= 32767, G = n;
                return
            }
            if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
            else {
                q = 6, G = null;
                return
            }
        } else if (n = wp(n, t, ve), n !== null) {
            G = n;
            return
        }
        if (t = t.sibling, t !== null) {
            G = t;
            return
        }
        G = t = e
    } while (t !== null);
    q === 0 && (q = 5)
}

function Et(e, t, n) {
    var r = T,
        l = be.transition;
    try {
        be.transition = null, T = 1, Dp(e, t, n, r)
    } finally {
        be.transition = l, T = r
    }
    return null
}

function Dp(e, t, n, r) {
    do an(); while (ut !== null);
    if (M & 6) throw Error(N(327));
    n = e.finishedWork;
    var l = e.finishedLanes;
    if (n === null) return null;
    if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(N(177));
    e.callbackNode = null, e.callbackPriority = 0;
    var o = n.lanes | n.childLanes;
    if (uf(e, o), e === ee && (G = ee = null, ne = 0), !(n.subtreeFlags & 2064) && !(n.flags & 2064) || Mr || (Mr = !0, Uc(tl, function() {
            return an(), null
        })), o = (n.flags & 15990) !== 0, n.subtreeFlags & 15990 || o) {
        o = be.transition, be.transition = null;
        var i = T;
        T = 1;
        var s = M;
        M |= 4, na.current = null, Sp(e, n), zc(n, e), Gf(Uo), rl = !!Wo, Uo = Wo = null, e.current = n, jp(n), Jd(), M = s, T = i, be.transition = o
    } else e.current = n;
    if (Mr && (Mr = !1, ut = e, xl = l), o = e.pendingLanes, o === 0 && (mt = null), nf(n.stateNode), ye(e, Y()), t !== null)
        for (r = e.onRecoverableError, n = 0; n < t.length; n++) l = t[n], r(l.value, {
            componentStack: l.stack,
            digest: l.digest
        });
    if (vl) throw vl = !1, e = ui, ui = null, e;
    return xl & 1 && e.tag !== 0 && an(), o = e.pendingLanes, o & 1 ? e === ci ? Un++ : (Un = 0, ci = e) : Un = 0, Nt(), null
}

function an() {
    if (ut !== null) {
        var e = wu(xl),
            t = be.transition,
            n = T;
        try {
            if (be.transition = null, T = 16 > e ? 16 : e, ut === null) var r = !1;
            else {
                if (e = ut, ut = null, xl = 0, M & 6) throw Error(N(331));
                var l = M;
                for (M |= 4, j = e.current; j !== null;) {
                    var o = j,
                        i = o.child;
                    if (j.flags & 16) {
                        var s = o.deletions;
                        if (s !== null) {
                            for (var u = 0; u < s.length; u++) {
                                var c = s[u];
                                for (j = c; j !== null;) {
                                    var m = j;
                                    switch (m.tag) {
                                        case 0:
                                        case 11:
                                        case 15:
                                            $n(8, m, o)
                                    }
                                    var g = m.child;
                                    if (g !== null) g.return = m, j = g;
                                    else
                                        for (; j !== null;) {
                                            m = j;
                                            var h = m.sibling,
                                                k = m.return;
                                            if (_c(m), m === c) {
                                                j = null;
                                                break
                                            }
                                            if (h !== null) {
                                                h.return = k, j = h;
                                                break
                                            }
                                            j = k
                                        }
                                }
                            }
                            var v = o.alternate;
                            if (v !== null) {
                                var x = v.child;
                                if (x !== null) {
                                    v.child = null;
                                    do {
                                        var C = x.sibling;
                                        x.sibling = null, x = C
                                    } while (x !== null)
                                }
                            }
                            j = o
                        }
                    }
                    if (o.subtreeFlags & 2064 && i !== null) i.return = o, j = i;
                    else e: for (; j !== null;) {
                        if (o = j, o.flags & 2048) switch (o.tag) {
                            case 0:
                            case 11:
                            case 15:
                                $n(9, o, o.return)
                        }
                        var f = o.sibling;
                        if (f !== null) {
                            f.return = o.return, j = f;
                            break e
                        }
                        j = o.return
                    }
                }
                var d = e.current;
                for (j = d; j !== null;) {
                    i = j;
                    var p = i.child;
                    if (i.subtreeFlags & 2064 && p !== null) p.return = i, j = p;
                    else e: for (i = d; j !== null;) {
                        if (s = j, s.flags & 2048) try {
                            switch (s.tag) {
                                case 0:
                                case 11:
                                case 15:
                                    Rl(9, s)
                            }
                        } catch (S) {
                            Q(s, s.return, S)
                        }
                        if (s === i) {
                            j = null;
                            break e
                        }
                        var w = s.sibling;
                        if (w !== null) {
                            w.return = s.return, j = w;
                            break e
                        }
                        j = s.return
                    }
                }
                if (M = l, Nt(), Ie && typeof Ie.onPostCommitFiberRoot == "function") try {
                    Ie.onPostCommitFiberRoot(jl, e)
                } catch {}
                r = !0
            }
            return r
        } finally {
            T = n, be.transition = t
        }
    }
    return !1
}

function Cs(e, t, n) {
    t = pn(n, t), t = wc(e, t, 1), e = ht(e, t, 1), t = ue(), e !== null && (dr(e, 1, t), ye(e, t))
}

function Q(e, t, n) {
    if (e.tag === 3) Cs(e, e, n);
    else
        for (; t !== null;) {
            if (t.tag === 3) {
                Cs(t, e, n);
                break
            } else if (t.tag === 1) {
                var r = t.stateNode;
                if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (mt === null || !mt.has(r))) {
                    e = pn(n, e), e = kc(t, e, 1), t = ht(t, e, 1), e = ue(), t !== null && (dr(t, 1, e), ye(t, e));
                    break
                }
            }
            t = t.return
        }
}

function Fp(e, t, n) {
    var r = e.pingCache;
    r !== null && r.delete(t), t = ue(), e.pingedLanes |= e.suspendedLanes & n, ee === e && (ne & n) === n && (q === 4 || q === 3 && (ne & 130023424) === ne && 500 > Y() - la ? Ft(e, 0) : ra |= n), ye(e, t)
}

function $c(e, t) {
    t === 0 && (e.mode & 1 ? (t = Cr, Cr <<= 1, !(Cr & 130023424) && (Cr = 4194304)) : t = 1);
    var n = ue();
    e = Ze(e, t), e !== null && (dr(e, t, n), ye(e, n))
}

function _p(e) {
    var t = e.memoizedState,
        n = 0;
    t !== null && (n = t.retryLane), $c(e, n)
}

function Rp(e, t) {
    var n = 0;
    switch (e.tag) {
        case 13:
            var r = e.stateNode,
                l = e.memoizedState;
            l !== null && (n = l.retryLane);
            break;
        case 19:
            r = e.stateNode;
            break;
        default:
            throw Error(N(314))
    }
    r !== null && r.delete(t), $c(e, n)
}
var Wc;
Wc = function(e, t, n) {
    if (e !== null)
        if (e.memoizedProps !== t.pendingProps || me.current) he = !0;
        else {
            if (!(e.lanes & n) && !(t.flags & 128)) return he = !1, xp(e, t, n);
            he = !!(e.flags & 131072)
        }
    else he = !1, I && t.flags & 1048576 && Qu(t, cl, t.index);
    switch (t.lanes = 0, t.tag) {
        case 2:
            var r = t.type;
            Qr(e, t), e = t.pendingProps;
            var l = un(t, ae.current);
            on(t, n), l = qi(null, t, r, e, l, n);
            var o = Zi();
            return t.flags |= 1, typeof l == "object" && l !== null && typeof l.render == "function" && l.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, ge(r) ? (o = !0, sl(t)) : o = !1, t.memoizedState = l.state !== null && l.state !== void 0 ? l.state : null, Qi(t), l.updater = _l, t.stateNode = l, l._reactInternals = t, Zo(t, r, e, n), t = ti(null, t, r, !0, o, n)) : (t.tag = 0, I && o && Bi(t), se(null, t, l, n), t = t.child), t;
        case 16:
            r = t.elementType;
            e: {
                switch (Qr(e, t), e = t.pendingProps, l = r._init, r = l(r._payload), t.type = r, l = t.tag = zp(r), e = _e(r, e), l) {
                    case 0:
                        t = ei(null, t, r, e, n);
                        break e;
                    case 1:
                        t = ms(null, t, r, e, n);
                        break e;
                    case 11:
                        t = ps(null, t, r, e, n);
                        break e;
                    case 14:
                        t = hs(null, t, r, _e(r.type, e), n);
                        break e
                }
                throw Error(N(306, r, ""))
            }
            return t;
        case 0:
            return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : _e(r, l), ei(e, t, r, l, n);
        case 1:
            return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : _e(r, l), ms(e, t, r, l, n);
        case 3:
            e: {
                if (Cc(t), e === null) throw Error(N(387));r = t.pendingProps,
                o = t.memoizedState,
                l = o.element,
                Zu(e, t),
                pl(t, r, null, n);
                var i = t.memoizedState;
                if (r = i.element, o.isDehydrated)
                    if (o = {
                            element: r,
                            isDehydrated: !1,
                            cache: i.cache,
                            pendingSuspenseBoundaries: i.pendingSuspenseBoundaries,
                            transitions: i.transitions
                        }, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
                        l = pn(Error(N(423)), t), t = gs(e, t, r, n, l);
                        break e
                    } else if (r !== l) {
                    l = pn(Error(N(424)), t), t = gs(e, t, r, n, l);
                    break e
                } else
                    for (xe = pt(t.stateNode.containerInfo.firstChild), we = t, I = !0, Le = null, n = Xu(t, null, r, n), t.child = n; n;) n.flags = n.flags & -3 | 4096, n = n.sibling;
                else {
                    if (cn(), r === l) {
                        t = Je(e, t, n);
                        break e
                    }
                    se(e, t, r, n)
                }
                t = t.child
            }
            return t;
        case 5:
            return Ju(t), e === null && Go(t), r = t.type, l = t.pendingProps, o = e !== null ? e.memoizedProps : null, i = l.children, Ho(r, l) ? i = null : o !== null && Ho(r, o) && (t.flags |= 32), jc(e, t), se(e, t, i, n), t.child;
        case 6:
            return e === null && Go(t), null;
        case 13:
            return Ec(e, t, n);
        case 4:
            return Ki(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = dn(t, null, r, n) : se(e, t, r, n), t.child;
        case 11:
            return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : _e(r, l), ps(e, t, r, l, n);
        case 7:
            return se(e, t, t.pendingProps, n), t.child;
        case 8:
            return se(e, t, t.pendingProps.children, n), t.child;
        case 12:
            return se(e, t, t.pendingProps.children, n), t.child;
        case 10:
            e: {
                if (r = t.type._context, l = t.pendingProps, o = t.memoizedProps, i = l.value, A(dl, r._currentValue), r._currentValue = i, o !== null)
                    if (Te(o.value, i)) {
                        if (o.children === l.children && !me.current) {
                            t = Je(e, t, n);
                            break e
                        }
                    } else
                        for (o = t.child, o !== null && (o.return = t); o !== null;) {
                            var s = o.dependencies;
                            if (s !== null) {
                                i = o.child;
                                for (var u = s.firstContext; u !== null;) {
                                    if (u.context === r) {
                                        if (o.tag === 1) {
                                            u = Ye(-1, n & -n), u.tag = 2;
                                            var c = o.updateQueue;
                                            if (c !== null) {
                                                c = c.shared;
                                                var m = c.pending;
                                                m === null ? u.next = u : (u.next = m.next, m.next = u), c.pending = u
                                            }
                                        }
                                        o.lanes |= n, u = o.alternate, u !== null && (u.lanes |= n), Xo(o.return, n, t), s.lanes |= n;
                                        break
                                    }
                                    u = u.next
                                }
                            } else if (o.tag === 10) i = o.type === t.type ? null : o.child;
                            else if (o.tag === 18) {
                                if (i = o.return, i === null) throw Error(N(341));
                                i.lanes |= n, s = i.alternate, s !== null && (s.lanes |= n), Xo(i, n, t), i = o.sibling
                            } else i = o.child;
                            if (i !== null) i.return = o;
                            else
                                for (i = o; i !== null;) {
                                    if (i === t) {
                                        i = null;
                                        break
                                    }
                                    if (o = i.sibling, o !== null) {
                                        o.return = i.return, i = o;
                                        break
                                    }
                                    i = i.return
                                }
                            o = i
                        }
                se(e, t, l.children, n),
                t = t.child
            }
            return t;
        case 9:
            return l = t.type, r = t.pendingProps.children, on(t, n), l = Pe(l), r = r(l), t.flags |= 1, se(e, t, r, n), t.child;
        case 14:
            return r = t.type, l = _e(r, t.pendingProps), l = _e(r.type, l), hs(e, t, r, l, n);
        case 15:
            return Nc(e, t, t.type, t.pendingProps, n);
        case 17:
            return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : _e(r, l), Qr(e, t), t.tag = 1, ge(r) ? (e = !0, sl(t)) : e = !1, on(t, n), xc(t, r, l), Zo(t, r, l, n), ti(null, t, r, !0, e, n);
        case 19:
            return bc(e, t, n);
        case 22:
            return Sc(e, t, n)
    }
    throw Error(N(156, t.tag))
};

function Uc(e, t) {
    return gu(e, t)
}

function Lp(e, t, n, r) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null
}

function Ee(e, t, n, r) {
    return new Lp(e, t, n, r)
}

function sa(e) {
    return e = e.prototype, !(!e || !e.isReactComponent)
}

function zp(e) {
    if (typeof e == "function") return sa(e) ? 1 : 0;
    if (e != null) {
        if (e = e.$$typeof, e === bi) return 11;
        if (e === Pi) return 14
    }
    return 2
}

function yt(e, t) {
    var n = e.alternate;
    return n === null ? (n = Ee(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : {
        lanes: t.lanes,
        firstContext: t.firstContext
    }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n
}

function Gr(e, t, n, r, l, o) {
    var i = 2;
    if (r = e, typeof e == "function") sa(e) && (i = 1);
    else if (typeof e == "string") i = 5;
    else e: switch (e) {
        case Ut:
            return _t(n.children, l, o, t);
        case Ei:
            i = 8, l |= 8;
            break;
        case No:
            return e = Ee(12, n, t, l | 2), e.elementType = No, e.lanes = o, e;
        case So:
            return e = Ee(13, n, t, l), e.elementType = So, e.lanes = o, e;
        case jo:
            return e = Ee(19, n, t, l), e.elementType = jo, e.lanes = o, e;
        case Js:
            return zl(n, l, o, t);
        default:
            if (typeof e == "object" && e !== null) switch (e.$$typeof) {
                case qs:
                    i = 10;
                    break e;
                case Zs:
                    i = 9;
                    break e;
                case bi:
                    i = 11;
                    break e;
                case Pi:
                    i = 14;
                    break e;
                case lt:
                    i = 16, r = null;
                    break e
            }
            throw Error(N(130, e == null ? e : typeof e, ""))
    }
    return t = Ee(i, n, t, l), t.elementType = e, t.type = r, t.lanes = o, t
}

function _t(e, t, n, r) {
    return e = Ee(7, e, r, t), e.lanes = n, e
}

function zl(e, t, n, r) {
    return e = Ee(22, e, r, t), e.elementType = Js, e.lanes = n, e.stateNode = {
        isHidden: !1
    }, e
}

function go(e, t, n) {
    return e = Ee(6, e, null, t), e.lanes = n, e
}

function yo(e, t, n) {
    return t = Ee(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = {
        containerInfo: e.containerInfo,
        pendingChildren: null,
        implementation: e.implementation
    }, t
}

function Mp(e, t, n, r, l) {
    this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Xl(0), this.expirationTimes = Xl(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Xl(0), this.identifierPrefix = r, this.onRecoverableError = l, this.mutableSourceEagerHydrationData = null
}

function ua(e, t, n, r, l, o, i, s, u) {
    return e = new Mp(e, t, n, s, u), t === 1 ? (t = 1, o === !0 && (t |= 8)) : t = 0, o = Ee(3, null, null, t), e.current = o, o.stateNode = e, o.memoizedState = {
        element: r,
        isDehydrated: n,
        cache: null,
        transitions: null,
        pendingSuspenseBoundaries: null
    }, Qi(o), e
}

function Tp(e, t, n) {
    var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
        $$typeof: Wt,
        key: r == null ? null : "" + r,
        children: e,
        containerInfo: t,
        implementation: n
    }
}

function Hc(e) {
    if (!e) return xt;
    e = e._reactInternals;
    e: {
        if (Ot(e) !== e || e.tag !== 1) throw Error(N(170));
        var t = e;do {
            switch (t.tag) {
                case 3:
                    t = t.stateNode.context;
                    break e;
                case 1:
                    if (ge(t.type)) {
                        t = t.stateNode.__reactInternalMemoizedMergedChildContext;
                        break e
                    }
            }
            t = t.return
        } while (t !== null);
        throw Error(N(171))
    }
    if (e.tag === 1) {
        var n = e.type;
        if (ge(n)) return Hu(e, n, t)
    }
    return t
}

function Vc(e, t, n, r, l, o, i, s, u) {
    return e = ua(n, r, !0, e, l, o, i, s, u), e.context = Hc(null), n = e.current, r = ue(), l = gt(n), o = Ye(r, l), o.callback = t ? ? null, ht(n, o, l), e.current.lanes = l, dr(e, l, r), ye(e, r), e
}

function Ml(e, t, n, r) {
    var l = t.current,
        o = ue(),
        i = gt(l);
    return n = Hc(n), t.context === null ? t.context = n : t.pendingContext = n, t = Ye(o, i), t.payload = {
        element: e
    }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = ht(l, t, i), e !== null && (Me(e, l, i, o), Ur(e, l, i)), i
}

function kl(e) {
    if (e = e.current, !e.child) return null;
    switch (e.child.tag) {
        case 5:
            return e.child.stateNode;
        default:
            return e.child.stateNode
    }
}

function Es(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
        var n = e.retryLane;
        e.retryLane = n !== 0 && n < t ? n : t
    }
}

function ca(e, t) {
    Es(e, t), (e = e.alternate) && Es(e, t)
}

function Ap() {
    return null
}
var Qc = typeof reportError == "function" ? reportError : function(e) {
    console.error(e)
};

function da(e) {
    this._internalRoot = e
}
Tl.prototype.render = da.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(N(409));
    Ml(e, t, null, null)
};
Tl.prototype.unmount = da.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
        this._internalRoot = null;
        var t = e.containerInfo;
        Tt(function() {
            Ml(null, e, null, null)
        }), t[qe] = null
    }
};

function Tl(e) {
    this._internalRoot = e
}
Tl.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
        var t = Su();
        e = {
            blockedOn: null,
            target: e,
            priority: t
        };
        for (var n = 0; n < it.length && t !== 0 && t < it[n].priority; n++);
        it.splice(n, 0, e), n === 0 && Cu(e)
    }
};

function fa(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11)
}

function Al(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "))
}

function bs() {}

function Op(e, t, n, r, l) {
    if (l) {
        if (typeof r == "function") {
            var o = r;
            r = function() {
                var c = kl(i);
                o.call(c)
            }
        }
        var i = Vc(t, r, e, 0, null, !1, !1, "", bs);
        return e._reactRootContainer = i, e[qe] = i.current, er(e.nodeType === 8 ? e.parentNode : e), Tt(), i
    }
    for (; l = e.lastChild;) e.removeChild(l);
    if (typeof r == "function") {
        var s = r;
        r = function() {
            var c = kl(u);
            s.call(c)
        }
    }
    var u = ua(e, 0, !1, null, null, !1, !1, "", bs);
    return e._reactRootContainer = u, e[qe] = u.current, er(e.nodeType === 8 ? e.parentNode : e), Tt(function() {
        Ml(t, u, n, r)
    }), u
}

function Ol(e, t, n, r, l) {
    var o = n._reactRootContainer;
    if (o) {
        var i = o;
        if (typeof l == "function") {
            var s = l;
            l = function() {
                var u = kl(i);
                s.call(u)
            }
        }
        Ml(t, i, e, l)
    } else i = Op(n, t, e, l, r);
    return kl(i)
}
ku = function(e) {
    switch (e.tag) {
        case 3:
            var t = e.stateNode;
            if (t.current.memoizedState.isDehydrated) {
                var n = Ln(t.pendingLanes);
                n !== 0 && (_i(t, n | 1), ye(t, Y()), !(M & 6) && (hn = Y() + 500, Nt()))
            }
            break;
        case 13:
            Tt(function() {
                var r = Ze(e, 1);
                if (r !== null) {
                    var l = ue();
                    Me(r, e, 1, l)
                }
            }), ca(e, 1)
    }
};
Ri = function(e) {
    if (e.tag === 13) {
        var t = Ze(e, 134217728);
        if (t !== null) {
            var n = ue();
            Me(t, e, 134217728, n)
        }
        ca(e, 134217728)
    }
};
Nu = function(e) {
    if (e.tag === 13) {
        var t = gt(e),
            n = Ze(e, t);
        if (n !== null) {
            var r = ue();
            Me(n, e, t, r)
        }
        ca(e, t)
    }
};
Su = function() {
    return T
};
ju = function(e, t) {
    var n = T;
    try {
        return T = e, t()
    } finally {
        T = n
    }
};
zo = function(e, t, n) {
    switch (t) {
        case "input":
            if (bo(e, n), t = n.name, n.type === "radio" && t != null) {
                for (n = e; n.parentNode;) n = n.parentNode;
                for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
                    var r = n[t];
                    if (r !== e && r.form === e.form) {
                        var l = Pl(r);
                        if (!l) throw Error(N(90));
                        tu(r), bo(r, l)
                    }
                }
            }
            break;
        case "textarea":
            ru(e, n);
            break;
        case "select":
            t = n.value, t != null && tn(e, !!n.multiple, t, !1)
    }
};
cu = oa;
du = Tt;
var Bp = {
        usingClientEntryPoint: !1,
        Events: [pr, Kt, Pl, su, uu, oa]
    },
    Dn = {
        findFiberByHostInstance: bt,
        bundleType: 0,
        version: "18.3.1",
        rendererPackageName: "react-dom"
    },
    Ip = {
        bundleType: Dn.bundleType,
        version: Dn.version,
        rendererPackageName: Dn.rendererPackageName,
        rendererConfig: Dn.rendererConfig,
        overrideHookState: null,
        overrideHookStateDeletePath: null,
        overrideHookStateRenamePath: null,
        overrideProps: null,
        overridePropsDeletePath: null,
        overridePropsRenamePath: null,
        setErrorHandler: null,
        setSuspenseHandler: null,
        scheduleUpdate: null,
        currentDispatcherRef: tt.ReactCurrentDispatcher,
        findHostInstanceByFiber: function(e) {
            return e = hu(e), e === null ? null : e.stateNode
        },
        findFiberByHostInstance: Dn.findFiberByHostInstance || Ap,
        findHostInstancesForRefresh: null,
        scheduleRefresh: null,
        scheduleRoot: null,
        setRefreshHandler: null,
        getCurrentFiber: null,
        reconcilerVersion: "18.3.1-next-f1338f8080-20240426"
    };
if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Tr = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Tr.isDisabled && Tr.supportsFiber) try {
        jl = Tr.inject(Ip), Ie = Tr
    } catch {}
}
Ne.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Bp;
Ne.createPortal = function(e, t) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!fa(t)) throw Error(N(200));
    return Tp(e, t, null, n)
};
Ne.createRoot = function(e, t) {
    if (!fa(e)) throw Error(N(299));
    var n = !1,
        r = "",
        l = Qc;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (l = t.onRecoverableError)), t = ua(e, 1, !1, null, null, n, !1, r, l), e[qe] = t.current, er(e.nodeType === 8 ? e.parentNode : e), new da(t)
};
Ne.findDOMNode = function(e) {
    if (e == null) return null;
    if (e.nodeType === 1) return e;
    var t = e._reactInternals;
    if (t === void 0) throw typeof e.render == "function" ? Error(N(188)) : (e = Object.keys(e).join(","), Error(N(268, e)));
    return e = hu(t), e = e === null ? null : e.stateNode, e
};
Ne.flushSync = function(e) {
    return Tt(e)
};
Ne.hydrate = function(e, t, n) {
    if (!Al(t)) throw Error(N(200));
    return Ol(null, e, t, !0, n)
};
Ne.hydrateRoot = function(e, t, n) {
    if (!fa(e)) throw Error(N(405));
    var r = n != null && n.hydratedSources || null,
        l = !1,
        o = "",
        i = Qc;
    if (n != null && (n.unstable_strictMode === !0 && (l = !0), n.identifierPrefix !== void 0 && (o = n.identifierPrefix), n.onRecoverableError !== void 0 && (i = n.onRecoverableError)), t = Vc(t, null, e, 1, n ? ? null, l, !1, o, i), e[qe] = t.current, er(e), r)
        for (e = 0; e < r.length; e++) n = r[e], l = n._getVersion, l = l(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, l] : t.mutableSourceEagerHydrationData.push(n, l);
    return new Tl(t)
};
Ne.render = function(e, t, n) {
    if (!Al(t)) throw Error(N(200));
    return Ol(null, e, t, !1, n)
};
Ne.unmountComponentAtNode = function(e) {
    if (!Al(e)) throw Error(N(40));
    return e._reactRootContainer ? (Tt(function() {
        Ol(null, null, e, !1, function() {
            e._reactRootContainer = null, e[qe] = null
        })
    }), !0) : !1
};
Ne.unstable_batchedUpdates = oa;
Ne.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
    if (!Al(n)) throw Error(N(200));
    if (e == null || e._reactInternals === void 0) throw Error(N(38));
    return Ol(e, t, n, !1, r)
};
Ne.version = "18.3.1-next-f1338f8080-20240426";

function Kc() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function")) try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Kc)
    } catch (e) {
        console.error(e)
    }
}
Kc(), Ks.exports = Ne;
var $p = Ks.exports,
    Yc, Ps = $p;
Yc = Ps.createRoot, Ps.hydrateRoot;
/**
 * react-router v7.7.1
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */
var Ds = "popstate";

function Wp(e = {}) {
    function t(r, l) {
        let {
            pathname: o,
            search: i,
            hash: s
        } = r.location;
        return pi("", {
            pathname: o,
            search: i,
            hash: s
        }, l.state && l.state.usr || null, l.state && l.state.key || "default")
    }

    function n(r, l) {
        return typeof l == "string" ? l : ur(l)
    }
    return Hp(t, n, null, e)
}

function H(e, t) {
    if (e === !1 || e === null || typeof e > "u") throw new Error(t)
}

function We(e, t) {
    if (!e) {
        typeof console < "u" && console.warn(t);
        try {
            throw new Error(t)
        } catch {}
    }
}

function Up() {
    return Math.random().toString(36).substring(2, 10)
}

function Fs(e, t) {
    return {
        usr: e.state,
        key: e.key,
        idx: t
    }
}

function pi(e, t, n = null, r) {
    return {
        pathname: typeof e == "string" ? e : e.pathname,
        search: "",
        hash: "",
        ...typeof t == "string" ? vn(t) : t,
        state: n,
        key: t && t.key || r || Up()
    }
}

function ur({
    pathname: e = "/",
    search: t = "",
    hash: n = ""
}) {
    return t && t !== "?" && (e += t.charAt(0) === "?" ? t : "?" + t), n && n !== "#" && (e += n.charAt(0) === "#" ? n : "#" + n), e
}

function vn(e) {
    let t = {};
    if (e) {
        let n = e.indexOf("#");
        n >= 0 && (t.hash = e.substring(n), e = e.substring(0, n));
        let r = e.indexOf("?");
        r >= 0 && (t.search = e.substring(r), e = e.substring(0, r)), e && (t.pathname = e)
    }
    return t
}

function Hp(e, t, n, r = {}) {
    let {
        window: l = document.defaultView,
        v5Compat: o = !1
    } = r, i = l.history, s = "POP", u = null, c = m();
    c == null && (c = 0, i.replaceState({ ...i.state,
        idx: c
    }, ""));

    function m() {
        return (i.state || {
            idx: null
        }).idx
    }

    function g() {
        s = "POP";
        let C = m(),
            f = C == null ? null : C - c;
        c = C, u && u({
            action: s,
            location: x.location,
            delta: f
        })
    }

    function h(C, f) {
        s = "PUSH";
        let d = pi(x.location, C, f);
        c = m() + 1;
        let p = Fs(d, c),
            w = x.createHref(d);
        try {
            i.pushState(p, "", w)
        } catch (S) {
            if (S instanceof DOMException && S.name === "DataCloneError") throw S;
            l.location.assign(w)
        }
        o && u && u({
            action: s,
            location: x.location,
            delta: 1
        })
    }

    function k(C, f) {
        s = "REPLACE";
        let d = pi(x.location, C, f);
        c = m();
        let p = Fs(d, c),
            w = x.createHref(d);
        i.replaceState(p, "", w), o && u && u({
            action: s,
            location: x.location,
            delta: 0
        })
    }

    function v(C) {
        return Vp(C)
    }
    let x = {
        get action() {
            return s
        },
        get location() {
            return e(l, i)
        },
        listen(C) {
            if (u) throw new Error("A history only accepts one active listener");
            return l.addEventListener(Ds, g), u = C, () => {
                l.removeEventListener(Ds, g), u = null
            }
        },
        createHref(C) {
            return t(l, C)
        },
        createURL: v,
        encodeLocation(C) {
            let f = v(C);
            return {
                pathname: f.pathname,
                search: f.search,
                hash: f.hash
            }
        },
        push: h,
        replace: k,
        go(C) {
            return i.go(C)
        }
    };
    return x
}

function Vp(e, t = !1) {
    let n = "http://localhost";
    typeof window < "u" && (n = window.location.origin !== "null" ? window.location.origin : window.location.href), H(n, "No window.location.(origin|href) available to create URL");
    let r = typeof e == "string" ? e : ur(e);
    return r = r.replace(/ $/, "%20"), !t && r.startsWith("//") && (r = n + r), new URL(r, n)
}

function Gc(e, t, n = "/") {
    return Qp(e, t, n, !1)
}

function Qp(e, t, n, r) {
    let l = typeof t == "string" ? vn(t) : t,
        o = et(l.pathname || "/", n);
    if (o == null) return null;
    let i = Xc(e);
    Kp(i);
    let s = null;
    for (let u = 0; s == null && u < i.length; ++u) {
        let c = lh(o);
        s = nh(i[u], c, r)
    }
    return s
}

function Xc(e, t = [], n = [], r = "") {
    let l = (o, i, s) => {
        let u = {
            relativePath: s === void 0 ? o.path || "" : s,
            caseSensitive: o.caseSensitive === !0,
            childrenIndex: i,
            route: o
        };
        u.relativePath.startsWith("/") && (H(u.relativePath.startsWith(r), `Absolute route path "${u.relativePath}" nested under path "${r}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`), u.relativePath = u.relativePath.slice(r.length));
        let c = Ge([r, u.relativePath]),
            m = n.concat(u);
        o.children && o.children.length > 0 && (H(o.index !== !0, `Index routes must not have child routes. Please remove all child routes from route path "${c}".`), Xc(o.children, t, m, c)), !(o.path == null && !o.index) && t.push({
            path: c,
            score: eh(c, o.index),
            routesMeta: m
        })
    };
    return e.forEach((o, i) => {
        var s;
        if (o.path === "" || !((s = o.path) != null && s.includes("?"))) l(o, i);
        else
            for (let u of qc(o.path)) l(o, i, u)
    }), t
}

function qc(e) {
    let t = e.split("/");
    if (t.length === 0) return [];
    let [n, ...r] = t, l = n.endsWith("?"), o = n.replace(/\?$/, "");
    if (r.length === 0) return l ? [o, ""] : [o];
    let i = qc(r.join("/")),
        s = [];
    return s.push(...i.map(u => u === "" ? o : [o, u].join("/"))), l && s.push(...i), s.map(u => e.startsWith("/") && u === "" ? "/" : u)
}

function Kp(e) {
    e.sort((t, n) => t.score !== n.score ? n.score - t.score : th(t.routesMeta.map(r => r.childrenIndex), n.routesMeta.map(r => r.childrenIndex)))
}
var Yp = /^:[\w-]+$/,
    Gp = 3,
    Xp = 2,
    qp = 1,
    Zp = 10,
    Jp = -2,
    _s = e => e === "*";

function eh(e, t) {
    let n = e.split("/"),
        r = n.length;
    return n.some(_s) && (r += Jp), t && (r += Xp), n.filter(l => !_s(l)).reduce((l, o) => l + (Yp.test(o) ? Gp : o === "" ? qp : Zp), r)
}

function th(e, t) {
    return e.length === t.length && e.slice(0, -1).every((r, l) => r === t[l]) ? e[e.length - 1] - t[t.length - 1] : 0
}

function nh(e, t, n = !1) {
    let {
        routesMeta: r
    } = e, l = {}, o = "/", i = [];
    for (let s = 0; s < r.length; ++s) {
        let u = r[s],
            c = s === r.length - 1,
            m = o === "/" ? t : t.slice(o.length) || "/",
            g = Nl({
                path: u.relativePath,
                caseSensitive: u.caseSensitive,
                end: c
            }, m),
            h = u.route;
        if (!g && c && n && !r[r.length - 1].route.index && (g = Nl({
                path: u.relativePath,
                caseSensitive: u.caseSensitive,
                end: !1
            }, m)), !g) return null;
        Object.assign(l, g.params), i.push({
            params: l,
            pathname: Ge([o, g.pathname]),
            pathnameBase: sh(Ge([o, g.pathnameBase])),
            route: h
        }), g.pathnameBase !== "/" && (o = Ge([o, g.pathnameBase]))
    }
    return i
}

function Nl(e, t) {
    typeof e == "string" && (e = {
        path: e,
        caseSensitive: !1,
        end: !0
    });
    let [n, r] = rh(e.path, e.caseSensitive, e.end), l = t.match(n);
    if (!l) return null;
    let o = l[0],
        i = o.replace(/(.)\/+$/, "$1"),
        s = l.slice(1);
    return {
        params: r.reduce((c, {
            paramName: m,
            isOptional: g
        }, h) => {
            if (m === "*") {
                let v = s[h] || "";
                i = o.slice(0, o.length - v.length).replace(/(.)\/+$/, "$1")
            }
            const k = s[h];
            return g && !k ? c[m] = void 0 : c[m] = (k || "").replace(/%2F/g, "/"), c
        }, {}),
        pathname: o,
        pathnameBase: i,
        pattern: e
    }
}

function rh(e, t = !1, n = !0) {
    We(e === "*" || !e.endsWith("*") || e.endsWith("/*"), `Route path "${e}" will be treated as if it were "${e.replace(/\*$/,"/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${e.replace(/\*$/,"/*")}".`);
    let r = [],
        l = "^" + e.replace(/\/*\*?$/, "").replace(/^\/*/, "/").replace(/[\\.*+^${}|()[\]]/g, "\\$&").replace(/\/:([\w-]+)(\?)?/g, (i, s, u) => (r.push({
            paramName: s,
            isOptional: u != null
        }), u ? "/?([^\\/]+)?" : "/([^\\/]+)"));
    return e.endsWith("*") ? (r.push({
        paramName: "*"
    }), l += e === "*" || e === "/*" ? "(.*)$" : "(?:\\/(.+)|\\/*)$") : n ? l += "\\/*$" : e !== "" && e !== "/" && (l += "(?:(?=\\/|$))"), [new RegExp(l, t ? void 0 : "i"), r]
}

function lh(e) {
    try {
        return e.split("/").map(t => decodeURIComponent(t).replace(/\//g, "%2F")).join("/")
    } catch (t) {
        return We(!1, `The URL path "${e}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${t}).`), e
    }
}

function et(e, t) {
    if (t === "/") return e;
    if (!e.toLowerCase().startsWith(t.toLowerCase())) return null;
    let n = t.endsWith("/") ? t.length - 1 : t.length,
        r = e.charAt(n);
    return r && r !== "/" ? null : e.slice(n) || "/"
}

function oh(e, t = "/") {
    let {
        pathname: n,
        search: r = "",
        hash: l = ""
    } = typeof e == "string" ? vn(e) : e;
    return {
        pathname: n ? n.startsWith("/") ? n : ih(n, t) : t,
        search: uh(r),
        hash: ch(l)
    }
}

function ih(e, t) {
    let n = t.replace(/\/+$/, "").split("/");
    return e.split("/").forEach(l => {
        l === ".." ? n.length > 1 && n.pop() : l !== "." && n.push(l)
    }), n.length > 1 ? n.join("/") : "/"
}

function vo(e, t, n, r) {
    return `Cannot include a '${e}' character in a manually specified \`to.${t}\` field [${JSON.stringify(r)}].  Please separate it out to the \`to.${n}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`
}

function ah(e) {
    return e.filter((t, n) => n === 0 || t.route.path && t.route.path.length > 0)
}

function Zc(e) {
    let t = ah(e);
    return t.map((n, r) => r === t.length - 1 ? n.pathname : n.pathnameBase)
}

function Jc(e, t, n, r = !1) {
    let l;
    typeof e == "string" ? l = vn(e) : (l = { ...e
    }, H(!l.pathname || !l.pathname.includes("?"), vo("?", "pathname", "search", l)), H(!l.pathname || !l.pathname.includes("#"), vo("#", "pathname", "hash", l)), H(!l.search || !l.search.includes("#"), vo("#", "search", "hash", l)));
    let o = e === "" || l.pathname === "",
        i = o ? "/" : l.pathname,
        s;
    if (i == null) s = n;
    else {
        let g = t.length - 1;
        if (!r && i.startsWith("..")) {
            let h = i.split("/");
            for (; h[0] === "..";) h.shift(), g -= 1;
            l.pathname = h.join("/")
        }
        s = g >= 0 ? t[g] : "/"
    }
    let u = oh(l, s),
        c = i && i !== "/" && i.endsWith("/"),
        m = (o || i === ".") && n.endsWith("/");
    return !u.pathname.endsWith("/") && (c || m) && (u.pathname += "/"), u
}
var Ge = e => e.join("/").replace(/\/\/+/g, "/"),
    sh = e => e.replace(/\/+$/, "").replace(/^\/*/, "/"),
    uh = e => !e || e === "?" ? "" : e.startsWith("?") ? e : "?" + e,
    ch = e => !e || e === "#" ? "" : e.startsWith("#") ? e : "#" + e;

function dh(e) {
    return e != null && typeof e.status == "number" && typeof e.statusText == "string" && typeof e.internal == "boolean" && "data" in e
}
var ed = ["POST", "PUT", "PATCH", "DELETE"];
new Set(ed);
var fh = ["GET", ...ed];
new Set(fh);
var xn = y.createContext(null);
xn.displayName = "DataRouter";
var Bl = y.createContext(null);
Bl.displayName = "DataRouterState";
y.createContext(!1);
var td = y.createContext({
    isTransitioning: !1
});
td.displayName = "ViewTransition";
var ph = y.createContext(new Map);
ph.displayName = "Fetchers";
var hh = y.createContext(null);
hh.displayName = "Await";
var Ue = y.createContext(null);
Ue.displayName = "Navigation";
var mr = y.createContext(null);
mr.displayName = "Location";
var nt = y.createContext({
    outlet: null,
    matches: [],
    isDataRoute: !1
});
nt.displayName = "Route";
var pa = y.createContext(null);
pa.displayName = "RouteError";

function mh(e, {
    relative: t
} = {}) {
    H(gr(), "useHref() may be used only in the context of a <Router> component.");
    let {
        basename: n,
        navigator: r
    } = y.useContext(Ue), {
        hash: l,
        pathname: o,
        search: i
    } = yr(e, {
        relative: t
    }), s = o;
    return n !== "/" && (s = o === "/" ? n : Ge([n, o])), r.createHref({
        pathname: s,
        search: i,
        hash: l
    })
}

function gr() {
    return y.useContext(mr) != null
}

function Bt() {
    return H(gr(), "useLocation() may be used only in the context of a <Router> component."), y.useContext(mr).location
}
var nd = "You should call navigate() in a React.useEffect(), not when your component is first rendered.";

function rd(e) {
    y.useContext(Ue).static || y.useLayoutEffect(e)
}

function Il() {
    let {
        isDataRoute: e
    } = y.useContext(nt);
    return e ? Ph() : gh()
}

function gh() {
    H(gr(), "useNavigate() may be used only in the context of a <Router> component.");
    let e = y.useContext(xn),
        {
            basename: t,
            navigator: n
        } = y.useContext(Ue),
        {
            matches: r
        } = y.useContext(nt),
        {
            pathname: l
        } = Bt(),
        o = JSON.stringify(Zc(r)),
        i = y.useRef(!1);
    return rd(() => {
        i.current = !0
    }), y.useCallback((u, c = {}) => {
        if (We(i.current, nd), !i.current) return;
        if (typeof u == "number") {
            n.go(u);
            return
        }
        let m = Jc(u, JSON.parse(o), l, c.relative === "path");
        e == null && t !== "/" && (m.pathname = m.pathname === "/" ? t : Ge([t, m.pathname])), (c.replace ? n.replace : n.push)(m, c.state, c)
    }, [t, n, o, l, e])
}
y.createContext(null);

function yr(e, {
    relative: t
} = {}) {
    let {
        matches: n
    } = y.useContext(nt), {
        pathname: r
    } = Bt(), l = JSON.stringify(Zc(n));
    return y.useMemo(() => Jc(e, JSON.parse(l), r, t === "path"), [e, l, r, t])
}

function yh(e, t) {
    return ld(e, t)
}

function ld(e, t, n, r) {
    var f;
    H(gr(), "useRoutes() may be used only in the context of a <Router> component.");
    let {
        navigator: l
    } = y.useContext(Ue), {
        matches: o
    } = y.useContext(nt), i = o[o.length - 1], s = i ? i.params : {}, u = i ? i.pathname : "/", c = i ? i.pathnameBase : "/", m = i && i.route; {
        let d = m && m.path || "";
        od(u, !m || d.endsWith("*") || d.endsWith("*?"), `You rendered descendant <Routes> (or called \`useRoutes()\`) at "${u}" (under <Route path="${d}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${d}"> to <Route path="${d==="/"?"*":`${d}/*`}">.`)
    }
    let g = Bt(),
        h;
    if (t) {
        let d = typeof t == "string" ? vn(t) : t;
        H(c === "/" || ((f = d.pathname) == null ? void 0 : f.startsWith(c)), `When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${c}" but pathname "${d.pathname}" was given in the \`location\` prop.`), h = d
    } else h = g;
    let k = h.pathname || "/",
        v = k;
    if (c !== "/") {
        let d = c.replace(/^\//, "").split("/");
        v = "/" + k.replace(/^\//, "").split("/").slice(d.length).join("/")
    }
    let x = Gc(e, {
        pathname: v
    });
    We(m || x != null, `No routes matched location "${h.pathname}${h.search}${h.hash}" `), We(x == null || x[x.length - 1].route.element !== void 0 || x[x.length - 1].route.Component !== void 0 || x[x.length - 1].route.lazy !== void 0, `Matched leaf route at location "${h.pathname}${h.search}${h.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);
    let C = Nh(x && x.map(d => Object.assign({}, d, {
        params: Object.assign({}, s, d.params),
        pathname: Ge([c, l.encodeLocation ? l.encodeLocation(d.pathname).pathname : d.pathname]),
        pathnameBase: d.pathnameBase === "/" ? c : Ge([c, l.encodeLocation ? l.encodeLocation(d.pathnameBase).pathname : d.pathnameBase])
    })), o, n, r);
    return t && C ? y.createElement(mr.Provider, {
        value: {
            location: {
                pathname: "/",
                search: "",
                hash: "",
                state: null,
                key: "default",
                ...h
            },
            navigationType: "POP"
        }
    }, C) : C
}

function vh() {
    let e = bh(),
        t = dh(e) ? `${e.status} ${e.statusText}` : e instanceof Error ? e.message : JSON.stringify(e),
        n = e instanceof Error ? e.stack : null,
        r = "rgba(200,200,200, 0.5)",
        l = {
            padding: "0.5rem",
            backgroundColor: r
        },
        o = {
            padding: "2px 4px",
            backgroundColor: r
        },
        i = null;
    return console.error("Error handled by React Router default ErrorBoundary:", e), i = y.createElement(y.Fragment, null, y.createElement("p", null, "💿 Hey developer 👋"), y.createElement("p", null, "You can provide a way better UX than this when your app throws errors by providing your own ", y.createElement("code", {
        style: o
    }, "ErrorBoundary"), " or", " ", y.createElement("code", {
        style: o
    }, "errorElement"), " prop on your route.")), y.createElement(y.Fragment, null, y.createElement("h2", null, "Unexpected Application Error!"), y.createElement("h3", {
        style: {
            fontStyle: "italic"
        }
    }, t), n ? y.createElement("pre", {
        style: l
    }, n) : null, i)
}
var xh = y.createElement(vh, null),
    wh = class extends y.Component {
        constructor(e) {
            super(e), this.state = {
                location: e.location,
                revalidation: e.revalidation,
                error: e.error
            }
        }
        static getDerivedStateFromError(e) {
            return {
                error: e
            }
        }
        static getDerivedStateFromProps(e, t) {
            return t.location !== e.location || t.revalidation !== "idle" && e.revalidation === "idle" ? {
                error: e.error,
                location: e.location,
                revalidation: e.revalidation
            } : {
                error: e.error !== void 0 ? e.error : t.error,
                location: t.location,
                revalidation: e.revalidation || t.revalidation
            }
        }
        componentDidCatch(e, t) {
            console.error("React Router caught the following error during render", e, t)
        }
        render() {
            return this.state.error !== void 0 ? y.createElement(nt.Provider, {
                value: this.props.routeContext
            }, y.createElement(pa.Provider, {
                value: this.state.error,
                children: this.props.component
            })) : this.props.children
        }
    };

function kh({
    routeContext: e,
    match: t,
    children: n
}) {
    let r = y.useContext(xn);
    return r && r.static && r.staticContext && (t.route.errorElement || t.route.ErrorBoundary) && (r.staticContext._deepestRenderedBoundaryId = t.route.id), y.createElement(nt.Provider, {
        value: e
    }, n)
}

function Nh(e, t = [], n = null, r = null) {
    if (e == null) {
        if (!n) return null;
        if (n.errors) e = n.matches;
        else if (t.length === 0 && !n.initialized && n.matches.length > 0) e = n.matches;
        else return null
    }
    let l = e,
        o = n == null ? void 0 : n.errors;
    if (o != null) {
        let u = l.findIndex(c => c.route.id && (o == null ? void 0 : o[c.route.id]) !== void 0);
        H(u >= 0, `Could not find a matching route for errors on route IDs: ${Object.keys(o).join(",")}`), l = l.slice(0, Math.min(l.length, u + 1))
    }
    let i = !1,
        s = -1;
    if (n)
        for (let u = 0; u < l.length; u++) {
            let c = l[u];
            if ((c.route.HydrateFallback || c.route.hydrateFallbackElement) && (s = u), c.route.id) {
                let {
                    loaderData: m,
                    errors: g
                } = n, h = c.route.loader && !m.hasOwnProperty(c.route.id) && (!g || g[c.route.id] === void 0);
                if (c.route.lazy || h) {
                    i = !0, s >= 0 ? l = l.slice(0, s + 1) : l = [l[0]];
                    break
                }
            }
        }
    return l.reduceRight((u, c, m) => {
        let g, h = !1,
            k = null,
            v = null;
        n && (g = o && c.route.id ? o[c.route.id] : void 0, k = c.route.errorElement || xh, i && (s < 0 && m === 0 ? (od("route-fallback", !1, "No `HydrateFallback` element provided to render during initial hydration"), h = !0, v = null) : s === m && (h = !0, v = c.route.hydrateFallbackElement || null)));
        let x = t.concat(l.slice(0, m + 1)),
            C = () => {
                let f;
                return g ? f = k : h ? f = v : c.route.Component ? f = y.createElement(c.route.Component, null) : c.route.element ? f = c.route.element : f = u, y.createElement(kh, {
                    match: c,
                    routeContext: {
                        outlet: u,
                        matches: x,
                        isDataRoute: n != null
                    },
                    children: f
                })
            };
        return n && (c.route.ErrorBoundary || c.route.errorElement || m === 0) ? y.createElement(wh, {
            location: n.location,
            revalidation: n.revalidation,
            component: k,
            error: g,
            children: C(),
            routeContext: {
                outlet: null,
                matches: x,
                isDataRoute: !0
            }
        }) : C()
    }, null)
}

function ha(e) {
    return `${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`
}

function Sh(e) {
    let t = y.useContext(xn);
    return H(t, ha(e)), t
}

function jh(e) {
    let t = y.useContext(Bl);
    return H(t, ha(e)), t
}

function Ch(e) {
    let t = y.useContext(nt);
    return H(t, ha(e)), t
}

function ma(e) {
    let t = Ch(e),
        n = t.matches[t.matches.length - 1];
    return H(n.route.id, `${e} can only be used on routes that contain a unique "id"`), n.route.id
}

function Eh() {
    return ma("useRouteId")
}

function bh() {
    var r;
    let e = y.useContext(pa),
        t = jh("useRouteError"),
        n = ma("useRouteError");
    return e !== void 0 ? e : (r = t.errors) == null ? void 0 : r[n]
}

function Ph() {
    let {
        router: e
    } = Sh("useNavigate"), t = ma("useNavigate"), n = y.useRef(!1);
    return rd(() => {
        n.current = !0
    }), y.useCallback(async (l, o = {}) => {
        We(n.current, nd), n.current && (typeof l == "number" ? e.navigate(l) : await e.navigate(l, {
            fromRouteId: t,
            ...o
        }))
    }, [e, t])
}
var Rs = {};

function od(e, t, n) {
    !t && !Rs[e] && (Rs[e] = !0, We(!1, n))
}
y.memo(Dh);

function Dh({
    routes: e,
    future: t,
    state: n
}) {
    return ld(e, void 0, n, t)
}

function $t(e) {
    H(!1, "A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.")
}

function Fh({
    basename: e = "/",
    children: t = null,
    location: n,
    navigationType: r = "POP",
    navigator: l,
    static: o = !1
}) {
    H(!gr(), "You cannot render a <Router> inside another <Router>. You should never have more than one in your app.");
    let i = e.replace(/^\/*/, "/"),
        s = y.useMemo(() => ({
            basename: i,
            navigator: l,
            static: o,
            future: {}
        }), [i, l, o]);
    typeof n == "string" && (n = vn(n));
    let {
        pathname: u = "/",
        search: c = "",
        hash: m = "",
        state: g = null,
        key: h = "default"
    } = n, k = y.useMemo(() => {
        let v = et(u, i);
        return v == null ? null : {
            location: {
                pathname: v,
                search: c,
                hash: m,
                state: g,
                key: h
            },
            navigationType: r
        }
    }, [i, u, c, m, g, h, r]);
    return We(k != null, `<Router basename="${i}"> is not able to match the URL "${u}${c}${m}" because it does not start with the basename, so the <Router> won't render anything.`), k == null ? null : y.createElement(Ue.Provider, {
        value: s
    }, y.createElement(mr.Provider, {
        children: t,
        value: k
    }))
}

function _h({
    children: e,
    location: t
}) {
    return yh(hi(e), t)
}

function hi(e, t = []) {
    let n = [];
    return y.Children.forEach(e, (r, l) => {
        if (!y.isValidElement(r)) return;
        let o = [...t, l];
        if (r.type === y.Fragment) {
            n.push.apply(n, hi(r.props.children, o));
            return
        }
        H(r.type === $t, `[${typeof r.type=="string"?r.type:r.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`), H(!r.props.index || !r.props.children, "An index route cannot have child routes.");
        let i = {
            id: r.props.id || o.join("-"),
            caseSensitive: r.props.caseSensitive,
            element: r.props.element,
            Component: r.props.Component,
            index: r.props.index,
            path: r.props.path,
            loader: r.props.loader,
            action: r.props.action,
            hydrateFallbackElement: r.props.hydrateFallbackElement,
            HydrateFallback: r.props.HydrateFallback,
            errorElement: r.props.errorElement,
            ErrorBoundary: r.props.ErrorBoundary,
            hasErrorBoundary: r.props.hasErrorBoundary === !0 || r.props.ErrorBoundary != null || r.props.errorElement != null,
            shouldRevalidate: r.props.shouldRevalidate,
            handle: r.props.handle,
            lazy: r.props.lazy
        };
        r.props.children && (i.children = hi(r.props.children, o)), n.push(i)
    }), n
}
var Xr = "get",
    qr = "application/x-www-form-urlencoded";

function $l(e) {
    return e != null && typeof e.tagName == "string"
}

function Rh(e) {
    return $l(e) && e.tagName.toLowerCase() === "button"
}

function Lh(e) {
    return $l(e) && e.tagName.toLowerCase() === "form"
}

function zh(e) {
    return $l(e) && e.tagName.toLowerCase() === "input"
}

function Mh(e) {
    return !!(e.metaKey || e.altKey || e.ctrlKey || e.shiftKey)
}

function Th(e, t) {
    return e.button === 0 && (!t || t === "_self") && !Mh(e)
}
var Ar = null;

function Ah() {
    if (Ar === null) try {
        new FormData(document.createElement("form"), 0), Ar = !1
    } catch {
        Ar = !0
    }
    return Ar
}
var Oh = new Set(["application/x-www-form-urlencoded", "multipart/form-data", "text/plain"]);

function xo(e) {
    return e != null && !Oh.has(e) ? (We(!1, `"${e}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${qr}"`), null) : e
}

function Bh(e, t) {
    let n, r, l, o, i;
    if (Lh(e)) {
        let s = e.getAttribute("action");
        r = s ? et(s, t) : null, n = e.getAttribute("method") || Xr, l = xo(e.getAttribute("enctype")) || qr, o = new FormData(e)
    } else if (Rh(e) || zh(e) && (e.type === "submit" || e.type === "image")) {
        let s = e.form;
        if (s == null) throw new Error('Cannot submit a <button> or <input type="submit"> without a <form>');
        let u = e.getAttribute("formaction") || s.getAttribute("action");
        if (r = u ? et(u, t) : null, n = e.getAttribute("formmethod") || s.getAttribute("method") || Xr, l = xo(e.getAttribute("formenctype")) || xo(s.getAttribute("enctype")) || qr, o = new FormData(s, e), !Ah()) {
            let {
                name: c,
                type: m,
                value: g
            } = e;
            if (m === "image") {
                let h = c ? `${c}.` : "";
                o.append(`${h}x`, "0"), o.append(`${h}y`, "0")
            } else c && o.append(c, g)
        }
    } else {
        if ($l(e)) throw new Error('Cannot submit element that is not <form>, <button>, or <input type="submit|image">');
        n = Xr, r = null, l = qr, i = e
    }
    return o && l === "text/plain" && (i = o, o = void 0), {
        action: r,
        method: n.toLowerCase(),
        encType: l,
        formData: o,
        body: i
    }
}
Object.getOwnPropertyNames(Object.prototype).sort().join("\0");

function ga(e, t) {
    if (e === !1 || e === null || typeof e > "u") throw new Error(t)
}

function Ih(e, t, n) {
    let r = typeof e == "string" ? new URL(e, typeof window > "u" ? "server://singlefetch/" : window.location.origin) : e;
    return r.pathname === "/" ? r.pathname = `_root.${n}` : t && et(r.pathname, t) === "/" ? r.pathname = `${t.replace(/\/$/,"")}/_root.${n}` : r.pathname = `${r.pathname.replace(/\/$/,"")}.${n}`, r
}
async function $h(e, t) {
    if (e.id in t) return t[e.id];
    try {
        let n = await
        import (e.module);
        return t[e.id] = n, n
    } catch (n) {
        return console.error(`Error loading route module \`${e.module}\`, reloading page...`), console.error(n), window.__reactRouterContext && window.__reactRouterContext.isSpaMode, window.location.reload(), new Promise(() => {})
    }
}

function Wh(e) {
    return e == null ? !1 : e.href == null ? e.rel === "preload" && typeof e.imageSrcSet == "string" && typeof e.imageSizes == "string" : typeof e.rel == "string" && typeof e.href == "string"
}
async function Uh(e, t, n) {
    let r = await Promise.all(e.map(async l => {
        let o = t.routes[l.route.id];
        if (o) {
            let i = await $h(o, n);
            return i.links ? i.links() : []
        }
        return []
    }));
    return Kh(r.flat(1).filter(Wh).filter(l => l.rel === "stylesheet" || l.rel === "preload").map(l => l.rel === "stylesheet" ? { ...l,
        rel: "prefetch",
        as: "style"
    } : { ...l,
        rel: "prefetch"
    }))
}

function Ls(e, t, n, r, l, o) {
    let i = (u, c) => n[c] ? u.route.id !== n[c].route.id : !0,
        s = (u, c) => {
            var m;
            return n[c].pathname !== u.pathname || ((m = n[c].route.path) == null ? void 0 : m.endsWith("*")) && n[c].params["*"] !== u.params["*"]
        };
    return o === "assets" ? t.filter((u, c) => i(u, c) || s(u, c)) : o === "data" ? t.filter((u, c) => {
        var g;
        let m = r.routes[u.route.id];
        if (!m || !m.hasLoader) return !1;
        if (i(u, c) || s(u, c)) return !0;
        if (u.route.shouldRevalidate) {
            let h = u.route.shouldRevalidate({
                currentUrl: new URL(l.pathname + l.search + l.hash, window.origin),
                currentParams: ((g = n[0]) == null ? void 0 : g.params) || {},
                nextUrl: new URL(e, window.origin),
                nextParams: u.params,
                defaultShouldRevalidate: !0
            });
            if (typeof h == "boolean") return h
        }
        return !0
    }) : []
}

function Hh(e, t, {
    includeHydrateFallback: n
} = {}) {
    return Vh(e.map(r => {
        let l = t.routes[r.route.id];
        if (!l) return [];
        let o = [l.module];
        return l.clientActionModule && (o = o.concat(l.clientActionModule)), l.clientLoaderModule && (o = o.concat(l.clientLoaderModule)), n && l.hydrateFallbackModule && (o = o.concat(l.hydrateFallbackModule)), l.imports && (o = o.concat(l.imports)), o
    }).flat(1))
}

function Vh(e) {
    return [...new Set(e)]
}

function Qh(e) {
    let t = {},
        n = Object.keys(e).sort();
    for (let r of n) t[r] = e[r];
    return t
}

function Kh(e, t) {
    let n = new Set;
    return new Set(t), e.reduce((r, l) => {
        let o = JSON.stringify(Qh(l));
        return n.has(o) || (n.add(o), r.push({
            key: o,
            link: l
        })), r
    }, [])
}

function id() {
    let e = y.useContext(xn);
    return ga(e, "You must render this element inside a <DataRouterContext.Provider> element"), e
}

function Yh() {
    let e = y.useContext(Bl);
    return ga(e, "You must render this element inside a <DataRouterStateContext.Provider> element"), e
}
var ya = y.createContext(void 0);
ya.displayName = "FrameworkContext";

function ad() {
    let e = y.useContext(ya);
    return ga(e, "You must render this element inside a <HydratedRouter> element"), e
}

function Gh(e, t) {
    let n = y.useContext(ya),
        [r, l] = y.useState(!1),
        [o, i] = y.useState(!1),
        {
            onFocus: s,
            onBlur: u,
            onMouseEnter: c,
            onMouseLeave: m,
            onTouchStart: g
        } = t,
        h = y.useRef(null);
    y.useEffect(() => {
        if (e === "render" && i(!0), e === "viewport") {
            let x = f => {
                    f.forEach(d => {
                        i(d.isIntersecting)
                    })
                },
                C = new IntersectionObserver(x, {
                    threshold: .5
                });
            return h.current && C.observe(h.current), () => {
                C.disconnect()
            }
        }
    }, [e]), y.useEffect(() => {
        if (r) {
            let x = setTimeout(() => {
                i(!0)
            }, 100);
            return () => {
                clearTimeout(x)
            }
        }
    }, [r]);
    let k = () => {
            l(!0)
        },
        v = () => {
            l(!1), i(!1)
        };
    return n ? e !== "intent" ? [o, h, {}] : [o, h, {
        onFocus: Fn(s, k),
        onBlur: Fn(u, v),
        onMouseEnter: Fn(c, k),
        onMouseLeave: Fn(m, v),
        onTouchStart: Fn(g, k)
    }] : [!1, h, {}]
}

function Fn(e, t) {
    return n => {
        e && e(n), n.defaultPrevented || t(n)
    }
}

function Xh({
    page: e,
    ...t
}) {
    let {
        router: n
    } = id(), r = y.useMemo(() => Gc(n.routes, e, n.basename), [n.routes, e, n.basename]);
    return r ? y.createElement(Zh, {
        page: e,
        matches: r,
        ...t
    }) : null
}

function qh(e) {
    let {
        manifest: t,
        routeModules: n
    } = ad(), [r, l] = y.useState([]);
    return y.useEffect(() => {
        let o = !1;
        return Uh(e, t, n).then(i => {
            o || l(i)
        }), () => {
            o = !0
        }
    }, [e, t, n]), r
}

function Zh({
    page: e,
    matches: t,
    ...n
}) {
    let r = Bt(),
        {
            manifest: l,
            routeModules: o
        } = ad(),
        {
            basename: i
        } = id(),
        {
            loaderData: s,
            matches: u
        } = Yh(),
        c = y.useMemo(() => Ls(e, t, u, l, r, "data"), [e, t, u, l, r]),
        m = y.useMemo(() => Ls(e, t, u, l, r, "assets"), [e, t, u, l, r]),
        g = y.useMemo(() => {
            if (e === r.pathname + r.search + r.hash) return [];
            let v = new Set,
                x = !1;
            if (t.forEach(f => {
                    var p;
                    let d = l.routes[f.route.id];
                    !d || !d.hasLoader || (!c.some(w => w.route.id === f.route.id) && f.route.id in s && ((p = o[f.route.id]) != null && p.shouldRevalidate) || d.hasClientLoader ? x = !0 : v.add(f.route.id))
                }), v.size === 0) return [];
            let C = Ih(e, i, "data");
            return x && v.size > 0 && C.searchParams.set("_routes", t.filter(f => v.has(f.route.id)).map(f => f.route.id).join(",")), [C.pathname + C.search]
        }, [i, s, r, l, c, t, e, o]),
        h = y.useMemo(() => Hh(m, l), [m, l]),
        k = qh(m);
    return y.createElement(y.Fragment, null, g.map(v => y.createElement("link", {
        key: v,
        rel: "prefetch",
        as: "fetch",
        href: v,
        ...n
    })), h.map(v => y.createElement("link", {
        key: v,
        rel: "modulepreload",
        href: v,
        ...n
    })), k.map(({
        key: v,
        link: x
    }) => y.createElement("link", {
        key: v,
        ...x
    })))
}

function Jh(...e) {
    return t => {
        e.forEach(n => {
            typeof n == "function" ? n(t) : n != null && (n.current = t)
        })
    }
}
var sd = typeof window < "u" && typeof window.document < "u" && typeof window.document.createElement < "u";
try {
    sd && (window.__reactRouterVersion = "7.7.1")
} catch {}

function em({
    basename: e,
    children: t,
    window: n
}) {
    let r = y.useRef();
    r.current == null && (r.current = Wp({
        window: n,
        v5Compat: !0
    }));
    let l = r.current,
        [o, i] = y.useState({
            action: l.action,
            location: l.location
        }),
        s = y.useCallback(u => {
            y.startTransition(() => i(u))
        }, [i]);
    return y.useLayoutEffect(() => l.listen(s), [l, s]), y.createElement(Fh, {
        basename: e,
        children: t,
        location: o.location,
        navigationType: o.action,
        navigator: l
    })
}
var ud = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,
    cd = y.forwardRef(function({
        onClick: t,
        discover: n = "render",
        prefetch: r = "none",
        relative: l,
        reloadDocument: o,
        replace: i,
        state: s,
        target: u,
        to: c,
        preventScrollReset: m,
        viewTransition: g,
        ...h
    }, k) {
        let {
            basename: v
        } = y.useContext(Ue), x = typeof c == "string" && ud.test(c), C, f = !1;
        if (typeof c == "string" && x && (C = c, sd)) try {
            let z = new URL(window.location.href),
                F = c.startsWith("//") ? new URL(z.protocol + c) : new URL(c),
                fe = et(F.pathname, v);
            F.origin === z.origin && fe != null ? c = fe + F.search + F.hash : f = !0
        } catch {
            We(!1, `<Link to="${c}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)
        }
        let d = mh(c, {
                relative: l
            }),
            [p, w, S] = Gh(r, h),
            P = lm(c, {
                replace: i,
                state: s,
                target: u,
                preventScrollReset: m,
                relative: l,
                viewTransition: g
            });

        function b(z) {
            t && t(z), z.defaultPrevented || P(z)
        }
        let D = y.createElement("a", { ...h,
            ...S,
            href: C || d,
            onClick: f || o ? t : b,
            ref: Jh(k, w),
            target: u,
            "data-discover": !x && n === "render" ? "true" : void 0
        });
        return p && !x ? y.createElement(y.Fragment, null, D, y.createElement(Xh, {
            page: d
        })) : D
    });
cd.displayName = "Link";
var tm = y.forwardRef(function({
    "aria-current": t = "page",
    caseSensitive: n = !1,
    className: r = "",
    end: l = !1,
    style: o,
    to: i,
    viewTransition: s,
    children: u,
    ...c
}, m) {
    let g = yr(i, {
            relative: c.relative
        }),
        h = Bt(),
        k = y.useContext(Bl),
        {
            navigator: v,
            basename: x
        } = y.useContext(Ue),
        C = k != null && um(g) && s === !0,
        f = v.encodeLocation ? v.encodeLocation(g).pathname : g.pathname,
        d = h.pathname,
        p = k && k.navigation && k.navigation.location ? k.navigation.location.pathname : null;
    n || (d = d.toLowerCase(), p = p ? p.toLowerCase() : null, f = f.toLowerCase()), p && x && (p = et(p, x) || p);
    const w = f !== "/" && f.endsWith("/") ? f.length - 1 : f.length;
    let S = d === f || !l && d.startsWith(f) && d.charAt(w) === "/",
        P = p != null && (p === f || !l && p.startsWith(f) && p.charAt(f.length) === "/"),
        b = {
            isActive: S,
            isPending: P,
            isTransitioning: C
        },
        D = S ? t : void 0,
        z;
    typeof r == "function" ? z = r(b) : z = [r, S ? "active" : null, P ? "pending" : null, C ? "transitioning" : null].filter(Boolean).join(" ");
    let F = typeof o == "function" ? o(b) : o;
    return y.createElement(cd, { ...c,
        "aria-current": D,
        className: z,
        ref: m,
        style: F,
        to: i,
        viewTransition: s
    }, typeof u == "function" ? u(b) : u)
});
tm.displayName = "NavLink";
var nm = y.forwardRef(({
    discover: e = "render",
    fetcherKey: t,
    navigate: n,
    reloadDocument: r,
    replace: l,
    state: o,
    method: i = Xr,
    action: s,
    onSubmit: u,
    relative: c,
    preventScrollReset: m,
    viewTransition: g,
    ...h
}, k) => {
    let v = am(),
        x = sm(s, {
            relative: c
        }),
        C = i.toLowerCase() === "get" ? "get" : "post",
        f = typeof s == "string" && ud.test(s),
        d = p => {
            if (u && u(p), p.defaultPrevented) return;
            p.preventDefault();
            let w = p.nativeEvent.submitter,
                S = (w == null ? void 0 : w.getAttribute("formmethod")) || i;
            v(w || p.currentTarget, {
                fetcherKey: t,
                method: S,
                navigate: n,
                replace: l,
                state: o,
                relative: c,
                preventScrollReset: m,
                viewTransition: g
            })
        };
    return y.createElement("form", {
        ref: k,
        method: C,
        action: x,
        onSubmit: r ? u : d,
        ...h,
        "data-discover": !f && e === "render" ? "true" : void 0
    })
});
nm.displayName = "Form";

function rm(e) {
    return `${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`
}

function dd(e) {
    let t = y.useContext(xn);
    return H(t, rm(e)), t
}

function lm(e, {
    target: t,
    replace: n,
    state: r,
    preventScrollReset: l,
    relative: o,
    viewTransition: i
} = {}) {
    let s = Il(),
        u = Bt(),
        c = yr(e, {
            relative: o
        });
    return y.useCallback(m => {
        if (Th(m, t)) {
            m.preventDefault();
            let g = n !== void 0 ? n : ur(u) === ur(c);
            s(e, {
                replace: g,
                state: r,
                preventScrollReset: l,
                relative: o,
                viewTransition: i
            })
        }
    }, [u, s, c, n, r, t, e, l, o, i])
}
var om = 0,
    im = () => `__${String(++om)}__`;

function am() {
    let {
        router: e
    } = dd("useSubmit"), {
        basename: t
    } = y.useContext(Ue), n = Eh();
    return y.useCallback(async (r, l = {}) => {
        let {
            action: o,
            method: i,
            encType: s,
            formData: u,
            body: c
        } = Bh(r, t);
        if (l.navigate === !1) {
            let m = l.fetcherKey || im();
            await e.fetch(m, n, l.action || o, {
                preventScrollReset: l.preventScrollReset,
                formData: u,
                body: c,
                formMethod: l.method || i,
                formEncType: l.encType || s,
                flushSync: l.flushSync
            })
        } else await e.navigate(l.action || o, {
            preventScrollReset: l.preventScrollReset,
            formData: u,
            body: c,
            formMethod: l.method || i,
            formEncType: l.encType || s,
            replace: l.replace,
            state: l.state,
            fromRouteId: n,
            flushSync: l.flushSync,
            viewTransition: l.viewTransition
        })
    }, [e, t, n])
}

function sm(e, {
    relative: t
} = {}) {
    let {
        basename: n
    } = y.useContext(Ue), r = y.useContext(nt);
    H(r, "useFormAction must be used inside a RouteContext");
    let [l] = r.matches.slice(-1), o = { ...yr(e || ".", {
            relative: t
        })
    }, i = Bt();
    if (e == null) {
        o.search = i.search;
        let s = new URLSearchParams(o.search),
            u = s.getAll("index");
        if (u.some(m => m === "")) {
            s.delete("index"), u.filter(g => g).forEach(g => s.append("index", g));
            let m = s.toString();
            o.search = m ? `?${m}` : ""
        }
    }
    return (!e || e === ".") && l.route.index && (o.search = o.search ? o.search.replace(/^\?/, "?index&") : "?index"), n !== "/" && (o.pathname = o.pathname === "/" ? n : Ge([n, o.pathname])), ur(o)
}

function um(e, {
    relative: t
} = {}) {
    let n = y.useContext(td);
    H(n != null, "`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");
    let {
        basename: r
    } = dd("useViewTransitionState"), l = yr(e, {
        relative: t
    });
    if (!n.isTransitioning) return !1;
    let o = et(n.currentLocation.pathname, r) || n.currentLocation.pathname,
        i = et(n.nextLocation.pathname, r) || n.nextLocation.pathname;
    return Nl(l.pathname, i) != null || Nl(l.pathname, o) != null
}
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var cm = {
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
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const dm = e => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase().trim(),
    $ = (e, t) => {
        const n = y.forwardRef(({
            color: r = "currentColor",
            size: l = 24,
            strokeWidth: o = 2,
            absoluteStrokeWidth: i,
            className: s = "",
            children: u,
            ...c
        }, m) => y.createElement("svg", {
            ref: m,
            ...cm,
            width: l,
            height: l,
            stroke: r,
            strokeWidth: i ? Number(o) * 24 / Number(l) : o,
            className: ["lucide", `lucide-${dm(e)}`, s].join(" "),
            ...c
        }, [...t.map(([g, h]) => y.createElement(g, h)), ...Array.isArray(u) ? u : [u]]));
        return n.displayName = `${e}`, n
    };
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const fm = $("ArrowRight", [
    ["path", {
        d: "M5 12h14",
        key: "1ays0h"
    }],
    ["path", {
        d: "m12 5 7 7-7 7",
        key: "xquz4c"
    }]
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const mi = $("Award", [
    ["circle", {
        cx: "12",
        cy: "8",
        r: "6",
        key: "1vp47v"
    }],
    ["path", {
        d: "M15.477 12.89 17 22l-5-3-5 3 1.523-9.11",
        key: "em7aur"
    }]
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const pm = $("Building", [
    ["rect", {
        width: "16",
        height: "20",
        x: "4",
        y: "2",
        rx: "2",
        ry: "2",
        key: "76otgf"
    }],
    ["path", {
        d: "M9 22v-4h6v4",
        key: "r93iot"
    }],
    ["path", {
        d: "M8 6h.01",
        key: "1dz90k"
    }],
    ["path", {
        d: "M16 6h.01",
        key: "1x0f13"
    }],
    ["path", {
        d: "M12 6h.01",
        key: "1vi96p"
    }],
    ["path", {
        d: "M12 10h.01",
        key: "1nrarc"
    }],
    ["path", {
        d: "M12 14h.01",
        key: "1etili"
    }],
    ["path", {
        d: "M16 10h.01",
        key: "1m94wz"
    }],
    ["path", {
        d: "M16 14h.01",
        key: "1gbofw"
    }],
    ["path", {
        d: "M8 10h.01",
        key: "19clt8"
    }],
    ["path", {
        d: "M8 14h.01",
        key: "6423bh"
    }]
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const va = $("Clock", [
    ["circle", {
        cx: "12",
        cy: "12",
        r: "10",
        key: "1mglay"
    }],
    ["polyline", {
        points: "12 6 12 12 16 14",
        key: "68esgv"
    }]
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const hm = $("Coffee", [
    ["path", {
        d: "M17 8h1a4 4 0 1 1 0 8h-1",
        key: "jx4kbh"
    }],
    ["path", {
        d: "M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z",
        key: "1bxrl0"
    }],
    ["line", {
        x1: "6",
        x2: "6",
        y1: "2",
        y2: "4",
        key: "1cr9l3"
    }],
    ["line", {
        x1: "10",
        x2: "10",
        y1: "2",
        y2: "4",
        key: "170wym"
    }],
    ["line", {
        x1: "14",
        x2: "14",
        y1: "2",
        y2: "4",
        key: "1c5f70"
    }]
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const en = $("Droplets", [
    ["path", {
        d: "M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z",
        key: "1ptgy4"
    }],
    ["path", {
        d: "M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97",
        key: "1sl1rz"
    }]
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const mm = $("Dumbbell", [
    ["path", {
        d: "m6.5 6.5 11 11",
        key: "f7oqzb"
    }],
    ["path", {
        d: "m21 21-1-1",
        key: "cpc6if"
    }],
    ["path", {
        d: "m3 3 1 1",
        key: "d3rpuf"
    }],
    ["path", {
        d: "m18 22 4-4",
        key: "1e32o6"
    }],
    ["path", {
        d: "m2 6 4-4",
        key: "189tqz"
    }],
    ["path", {
        d: "m3 10 7-7",
        key: "1bxui2"
    }],
    ["path", {
        d: "m14 21 7-7",
        key: "16x78n"
    }]
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const fd = $("Headphones", [
    ["path", {
        d: "M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3",
        key: "1xhozi"
    }]
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const gm = $("Heart", [
    ["path", {
        d: "M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z",
        key: "c3ymky"
    }]
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ym = $("Mail", [
    ["rect", {
        width: "20",
        height: "16",
        x: "2",
        y: "4",
        rx: "2",
        key: "18n3k1"
    }],
    ["path", {
        d: "m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7",
        key: "1ocrg3"
    }]
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const gi = $("MapPin", [
    ["path", {
        d: "M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z",
        key: "2oe9fu"
    }],
    ["circle", {
        cx: "12",
        cy: "10",
        r: "3",
        key: "ilqhr7"
    }]
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const vm = $("Menu", [
    ["line", {
        x1: "4",
        x2: "20",
        y1: "12",
        y2: "12",
        key: "1e0a9i"
    }],
    ["line", {
        x1: "4",
        x2: "20",
        y1: "6",
        y2: "6",
        key: "1owob3"
    }],
    ["line", {
        x1: "4",
        x2: "20",
        y1: "18",
        y2: "18",
        key: "yk5zj1"
    }]
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Hn = $("MessageCircle", [
    ["path", {
        d: "M7.9 20A9 9 0 1 0 4 16.1L2 22Z",
        key: "vv11sd"
    }]
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const zs = $("Moon", [
    ["path", {
        d: "M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",
        key: "a7tn18"
    }]
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const wo = $("Phone", [
    ["path", {
        d: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z",
        key: "foiqr5"
    }]
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const xm = $("Quote", [
    ["path", {
        d: "M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z",
        key: "4rm80e"
    }],
    ["path", {
        d: "M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z",
        key: "10za9r"
    }]
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const wm = $("Send", [
    ["path", {
        d: "m22 2-7 20-4-9-9-4Z",
        key: "1q3vgg"
    }],
    ["path", {
        d: "M22 2 11 13",
        key: "nzbqef"
    }]
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Vn = $("Shield", [
    ["path", {
        d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
        key: "oel41y"
    }]
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const km = $("Sparkles", [
    ["path", {
        d: "m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z",
        key: "17u4zn"
    }],
    ["path", {
        d: "M5 3v4",
        key: "bklmnn"
    }],
    ["path", {
        d: "M19 17v4",
        key: "iiml17"
    }],
    ["path", {
        d: "M3 5h4",
        key: "nem4j1"
    }],
    ["path", {
        d: "M17 19h4",
        key: "lbex7p"
    }]
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Nm = $("Star", [
    ["polygon", {
        points: "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2",
        key: "8f66p6"
    }]
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ms = $("Sun", [
    ["circle", {
        cx: "12",
        cy: "12",
        r: "4",
        key: "4exip2"
    }],
    ["path", {
        d: "M12 2v2",
        key: "tus03m"
    }],
    ["path", {
        d: "M12 20v2",
        key: "1lh1kg"
    }],
    ["path", {
        d: "m4.93 4.93 1.41 1.41",
        key: "149t6j"
    }],
    ["path", {
        d: "m17.66 17.66 1.41 1.41",
        key: "ptbguv"
    }],
    ["path", {
        d: "M2 12h2",
        key: "1t8f8n"
    }],
    ["path", {
        d: "M20 12h2",
        key: "1q8mjw"
    }],
    ["path", {
        d: "m6.34 17.66-1.41 1.41",
        key: "1m8zz5"
    }],
    ["path", {
        d: "m19.07 4.93-1.41 1.41",
        key: "1shlcs"
    }]
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const yi = $("Truck", [
    ["path", {
        d: "M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2",
        key: "wrbu53"
    }],
    ["path", {
        d: "M15 18H9",
        key: "1lyqi6"
    }],
    ["path", {
        d: "M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14",
        key: "lysw3i"
    }],
    ["circle", {
        cx: "17",
        cy: "18",
        r: "2",
        key: "332jqn"
    }],
    ["circle", {
        cx: "7",
        cy: "18",
        r: "2",
        key: "19iecd"
    }]
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const vi = $("Users", [
    ["path", {
        d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",
        key: "1yyitq"
    }],
    ["circle", {
        cx: "9",
        cy: "7",
        r: "4",
        key: "nufk8"
    }],
    ["path", {
        d: "M22 21v-2a4 4 0 0 0-3-3.87",
        key: "kshegd"
    }],
    ["path", {
        d: "M16 3.13a4 4 0 0 1 0 7.75",
        key: "1da9ce"
    }]
]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const pd = $("X", [
        ["path", {
            d: "M18 6 6 18",
            key: "1bl5f8"
        }],
        ["path", {
            d: "m6 6 12 12",
            key: "d8bk6v"
        }]
    ]),
    Sm = ({
        darkMode: e,
        setDarkMode: t
    }) => {
        const [n, r] = y.useState(!1), [l, o] = y.useState(!1);
        y.useEffect(() => {
            const s = () => {
                r(window.scrollY > 50)
            };
            return window.addEventListener("scroll", s), () => window.removeEventListener("scroll", s)
        }, []);
        const i = [{
            label: "Home",
            href: "/"
        }, {
            label: "Services",
            href: "/services"
        }, {
            label: "Branded Water",
            href: "/branded-water"
        }, {
            label: "About",
            href: "/about"
        }, {
            label: "Contact",
            href: "/contact"
        }];
        return a.jsx("nav", {
            className: `fixed top-4 left-4 right-4 z-50 transition-all duration-300 ${n?"bg-white/80 dark:bg-[#181e25]/90 backdrop-blur-md border border-white/20 dark:border-white/10 shadow-xl rounded-tl-2xl rounded-br-2xl":"bg-transparent"}`,
            children: a.jsxs("div", {
                className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
                children: [a.jsxs("div", {
                    className: "flex justify-between items-center h-16",
                    children: [a.jsx("div", {
                        className: "flex items-center",
                        children: a.jsx("div", {
                            className: "transform scale-150 origin-left",
                            children: a.jsx("img", {
                                src: "/images/logo.png",
                                alt: "Plenish Water Logo",
                                className: "w-10 h-10 object-contain hover:scale-110 transition-transform duration-200 rounded-tl-2xl rounded-br-2xl"
                            })
                        })
                    }), a.jsxs("div", {
                        className: "hidden md:flex items-center space-x-2",
                        children: [i.map(s => a.jsx("a", {
                            href: s.href,
                            className: "px-4 py-2 text-sm font-medium transition-all duration-200 rounded-tl-2xl rounded-br-2xl bg-white/30 dark:bg-[#232b36]/60 backdrop-blur-sm border border-white/20 dark:border-white/10 text-gray-900 dark:text-white hover:bg-white/60 dark:hover:bg-[#2a3441]",
                            children: s.label
                        }, s.label)), a.jsx("button", {
                            className: "bg-[#0D98BA] text-white px-6 py-2 rounded-tl-2xl rounded-br-2xl font-medium hover:bg-[#0D98BA]/90 transition-all duration-200 hover:scale-105 shadow-md",
                            children: "Get Quote"
                        }), a.jsx("button", {
                            className: "ml-2 p-2 border border-transparent hover:border-[#0D98BA] bg-white/30 dark:bg-[#222b36] text-[#0D98BA] dark:text-white transition-colors shadow-md rounded-tl-2xl rounded-br-2xl",
                            onClick: () => t(!e),
                            "aria-label": "Toggle dark mode",
                            children: e ? a.jsx(Ms, {
                                className: "w-5 h-5"
                            }) : a.jsx(zs, {
                                className: "w-5 h-5"
                            })
                        })]
                    }), a.jsx("button", {
                        className: "md:hidden p-2 hover:bg-white/10 dark:hover:bg-[#222b36]/30 transition-colors rounded-tl-2xl rounded-br-2xl",
                        onClick: () => o(!l),
                        children: l ? a.jsx(pd, {
                            className: "w-6 h-6 text-[#111111] dark:text-white"
                        }) : a.jsx(vm, {
                            className: "w-6 h-6 text-[#111111] dark:text-white"
                        })
                    })]
                }), l && a.jsx("div", {
                    className: "md:hidden absolute top-full left-0 right-0 bg-white/95 dark:bg-[#181e25]/95 backdrop-blur-md border border-white/20 dark:border-white/10 shadow-lg rounded-br-2xl rounded-tl-2xl",
                    children: a.jsxs("div", {
                        className: "px-4 py-4 space-y-2",
                        children: [i.map(s => a.jsx("a", {
                            href: s.href,
                            className: "block px-4 py-3 bg-white/30 dark:bg-[#232b36]/60 backdrop-blur-sm border border-white/20 dark:border-white/10 text-gray-900 dark:text-white hover:bg-white/60 dark:hover:bg-[#2a3441] transition-all duration-200 rounded-tl-2xl rounded-br-2xl",
                            onClick: () => o(!1),
                            children: s.label
                        }, s.label)), a.jsx("button", {
                            className: "w-full bg-[#0D98BA] text-white px-6 py-3 rounded-tl-2xl rounded-br-2xl font-medium hover:bg-[#0D98BA]/90 transition-all duration-200 shadow-md mt-2",
                            children: "Get Quote"
                        }), a.jsx("button", {
                            className: "w-full mt-2 p-3 border border-transparent hover:border-[#0D98BA] bg-white/30 dark:bg-[#222b36] text-[#0D98BA] dark:text-white transition-colors shadow-md flex items-center justify-center rounded-tl-2xl rounded-br-2xl",
                            onClick: () => t(!e),
                            "aria-label": "Toggle dark mode",
                            children: e ? a.jsxs(a.Fragment, {
                                children: [a.jsx(Ms, {
                                    className: "w-5 h-5 mr-2"
                                }), "Light Mode"]
                            }) : a.jsxs(a.Fragment, {
                                children: [a.jsx(zs, {
                                    className: "w-5 h-5 mr-2"
                                }), "Dark Mode"]
                            })
                        })]
                    })
                })]
            })
        })
    },
    jm = () => {
        const [e, t] = y.useState(!1), n = "+254745758216", r = "Hi! I'm interested in Plenish Water services. Can you help me?", l = () => {
            const o = `https://wa.me/${n}?text=${encodeURIComponent(r)}`;
            window.open(o, "_blank"), t(!1)
        };
        return a.jsxs(a.Fragment, {
            children: [a.jsx("div", {
                className: "fixed bottom-6 right-6 z-50",
                children: a.jsx("button", {
                    onClick: () => t(!e),
                    className: "w-14 h-14 bg-[#25D366] text-white rounded-full shadow-lg hover:shadow-xl flex items-center justify-center transition-all duration-300 hover:scale-110 animate-bounce-slow",
                    "aria-label": "WhatsApp Chat",
                    children: e ? a.jsx(pd, {
                        className: "w-6 h-6"
                    }) : a.jsx(Hn, {
                        className: "w-6 h-6"
                    })
                })
            }), e && a.jsxs("div", {
                className: "fixed bottom-24 right-6 z-50 w-80 bg-white/95 backdrop-blur-sm border border-white/20 rounded-2xl shadow-2xl animate-fade-in-up",
                children: [a.jsx("div", {
                    className: "p-4 border-b border-white/20",
                    children: a.jsxs("div", {
                        className: "flex items-center gap-3",
                        children: [a.jsx("div", {
                            className: "w-10 h-10 bg-[#25D366] rounded-full flex items-center justify-center",
                            children: a.jsx(Hn, {
                                className: "w-5 h-5 text-white"
                            })
                        }), a.jsxs("div", {
                            children: [a.jsx("h3", {
                                className: "font-semibold text-[#111111]",
                                children: "Plenish Water"
                            }), a.jsx("p", {
                                className: "text-sm text-[#111111]/60",
                                children: "Typically replies instantly"
                            })]
                        })]
                    })
                }), a.jsxs("div", {
                    className: "p-4",
                    children: [a.jsx("div", {
                        className: "bg-[#E8F5E8] rounded-lg p-3 mb-4",
                        children: a.jsx("p", {
                            className: "text-sm text-[#111111]",
                            children: "Hi there! 👋 How can we help you with your water supply needs today?"
                        })
                    }), a.jsxs("button", {
                        onClick: l,
                        className: "w-full bg-[#25D366] text-white px-4 py-3 rounded-lg font-medium hover:bg-[#25D366]/90 transition-all duration-200 hover:scale-105 flex items-center justify-center gap-2",
                        children: [a.jsx(Hn, {
                            className: "w-4 h-4"
                        }), "Start Chat"]
                    })]
                })]
            }), e && a.jsx("div", {
                className: "fixed inset-0 bg-black/10 z-40",
                onClick: () => t(!1)
            })]
        })
    },
    Cm = () => {
        const e = y.useRef(!1),
            t = y.useRef(null);
        y.useEffect(() => (document.body.style.overflow = "hidden", (() => {
            t.current && t.current.play().catch(l => {
                console.log("Autoplay prevented:", l)
            })
        })(), () => {
            document.body.style.overflow = ""
        }), []);
        const n = () => {
            e.current || (document.body.style.overflow = "", e.current = !0);
            const r = document.getElementById("services");
            r && r.scrollIntoView({
                behavior: "smooth"
            })
        };
        return a.jsxs("section", {
            className: "relative overflow-hidden",
            style: {
                height: "100vh",
                maxHeight: "-webkit-fill-available"
            },
            children: [a.jsxs("video", {
                ref: t,
                autoPlay: !0,
                muted: !0,
                loop: !0,
                playsInline: !0,
                className: "absolute inset-0 w-full h-full object-cover",
                children: [a.jsx("source", {
                    src: "/images/bg.mp4",
                    type: "video/mp4"
                }), "Your browser does not support the video tag."]
            }), a.jsx("div", {
                className: "absolute inset-0 bg-black/40"
            }), a.jsxs("div", {
                className: "relative z-10 h-full flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8",
                children: [a.jsx("div", {
                    className: "flex flex-col gap-6 items-center",
                    children: a.jsxs("div", {
                        className: "flex flex-col sm:flex-row gap-4 justify-center",
                        children: [a.jsx("a", {
                            href: "#contact",
                            className: "bg-cyan-600 hover:bg-cyan-700 text-white px-6 py-3 text-lg font-semibold transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 text-center rounded-lg",
                            children: "Get a Quote"
                        }), a.jsx("a", {
                            href: "#contact",
                            className: "bg-white/20 hover:bg-white/30 text-white px-6 py-3 text-lg font-semibold transition-all duration-300 border border-white/30 hover:scale-105 text-center rounded-lg",
                            children: "Contact Us"
                        })]
                    })
                }), a.jsx("button", {
                    onClick: n,
                    className: "absolute bottom-8 bg-white/80 rounded-full p-3 shadow-lg hover:bg-cyan-600 hover:text-white transition-colors duration-300",
                    "aria-label": "Scroll to services",
                    style: {
                        border: "none"
                    },
                    children: a.jsx("svg", {
                        xmlns: "http://www.w3.org/2000/svg",
                        className: "h-6 w-6",
                        fill: "none",
                        viewBox: "0 0 24 24",
                        stroke: "currentColor",
                        strokeWidth: 2,
                        children: a.jsx("path", {
                            strokeLinecap: "round",
                            strokeLinejoin: "round",
                            d: "M19 9l-7 7-7-7"
                        })
                    })
                })]
            })]
        })
    },
    Em = () => {
        const e = [{
                icon: yi,
                title: "Reliable Water Delivery",
                description: "Scheduled deliveries to your doorstep with our fleet of modern, sanitized vehicles."
            }, {
                icon: Vn,
                title: "Rigorous Purification",
                description: "Advanced 7-stage purification process including reverse osmosis and UV sterilization."
            }, {
                icon: va,
                title: "Transparent Pricing",
                description: "No hidden fees, no surprises. Clear, competitive pricing with flexible payment options."
            }, {
                icon: fd,
                title: "24/7 Customer Support",
                description: "Round-the-clock support team ready to assist with orders and deliveries."
            }],
            t = [{
                name: "Sarah Mitchell",
                role: "Event Coordinator",
                company: "Elegant Events Kenya",
                quote: "Plenish Water transformed our wedding events. The custom branded bottles were absolutely perfect, and the water quality is unmatched.",
                rating: 5,
                image: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=150"
            }, {
                name: "David Kimani",
                role: "Operations Manager",
                company: "TechHub Nairobi",
                quote: "Reliable delivery, exceptional purity, and outstanding customer service. Plenish Water has been our trusted partner for over 3 years.",
                rating: 5,
                image: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150"
            }, {
                name: "Grace Wanjiku",
                role: "Fitness Center Owner",
                company: "FitLife Gym",
                quote: "Our members love the premium feel of Plenish Water. The 24/7 support and consistent quality make them our go-to water supplier.",
                rating: 5,
                image: "https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=150"
            }],
            n = r => Array.from({
                length: 5
            }, (l, o) => a.jsx(Nm, {
                className: `w-5 h-5 ${o<r?"text-yellow-400 fill-current":"text-gray-300 dark:text-gray-600"}`
            }, o));
        return a.jsxs("div", {
            className: "min-h-screen bg-gradient-to-b from-[#F5FAFF] to-white dark:from-[#10151a] dark:to-[#181e25]",
            children: [a.jsx(Cm, {}), a.jsxs("section", {
                id: "services",
                className: "py-20 bg-gradient-to-b from-[#F5FAFF] to-white dark:from-[#10151a] dark:to-[#181e25] relative overflow-hidden",
                children: [a.jsx("div", {
                    className: "absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%220%200%20100%20100%22%20xmlns%3D%22http://www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%230D98BA%22%20fill-opacity%3D%220.02%22%3E%3Cpath%20d%3D%22M50%2050c0-5.5-4.5-10-10-10s-10%204.5-10%2010%204.5%2010%2010%2010%2010-4.5%2010-10zm10%200c0-5.5-4.5-10-10-10s-10%204.5-10%2010%204.5%2010%2010%2010%2010-4.5%2010-10z%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-30"
                }), a.jsxs("div", {
                    className: "relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
                    children: [a.jsxs("div", {
                        className: "text-center mb-16",
                        children: [a.jsxs("h2", {
                            className: "text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6",
                            children: ["Why Choose ", a.jsx("span", {
                                className: "text-[#0D98BA] dark:text-[#7DD3FC]",
                                children: "Plenish Water"
                            })]
                        }), a.jsx("p", {
                            className: "text-lg text-gray-700 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed",
                            children: "Experience the difference of truly premium water supply with our comprehensive range of services designed for your convenience."
                        })]
                    }), a.jsx("div", {
                        className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12",
                        children: e.map((r, l) => a.jsxs("div", {
                            className: "group bg-white/40 dark:bg-[#232b36]/60 backdrop-blur-sm border border-gray-200 dark:border-gray-700 rounded-2xl p-8 hover:bg-white/60 dark:hover:bg-[#2a3441] hover:border-gray-300 dark:hover:border-gray-600 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 animate-fade-in-up",
                            style: {
                                animationDelay: `${l*100}ms`
                            },
                            children: [a.jsx("div", {
                                className: "w-16 h-16 bg-gradient-to-br from-[#0D98BA] to-[#CFF4FC] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300",
                                children: a.jsx(r.icon, {
                                    className: "w-8 h-8 text-white"
                                })
                            }), a.jsx("h3", {
                                className: "text-xl font-bold text-gray-900 dark:text-white mb-4 group-hover:text-[#0D98BA] dark:group-hover:text-[#7DD3FC] transition-colors duration-200",
                                children: r.title
                            }), a.jsx("p", {
                                className: "text-gray-700 dark:text-gray-300 leading-relaxed",
                                children: r.description
                            })]
                        }, l))
                    }), a.jsx("div", {
                        className: "text-center",
                        children: a.jsxs("a", {
                            href: "/services",
                            className: "inline-flex items-center gap-2 bg-[#0D98BA] dark:bg-[#0D98BA]/90 text-white px-8 py-4 rounded-full font-semibold hover:bg-[#0D98BA]/90 transition-all duration-300 hover:scale-105",
                            children: ["View All Services", a.jsx(fm, {
                                className: "w-5 h-5"
                            })]
                        })
                    })]
                })]
            }), a.jsx("section", {
                className: "py-20 bg-gradient-to-b from-white to-[#F5FAFF] dark:from-[#10151a] dark:to-[#181e25] relative overflow-hidden",
                children: a.jsxs("div", {
                    className: "relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
                    children: [a.jsxs("div", {
                        className: "text-center mb-16",
                        children: [a.jsxs("h2", {
                            className: "text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6",
                            children: ["What Our ", a.jsx("span", {
                                className: "text-[#0D98BA] dark:text-[#7DD3FC]",
                                children: "Clients Say"
                            })]
                        }), a.jsx("p", {
                            className: "text-lg text-gray-700 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed",
                            children: "Don't just take our word for it. Here's what businesses and individuals across Nairobi say about Plenish Water."
                        })]
                    }), a.jsx("div", {
                        className: "grid grid-cols-1 md:grid-cols-3 gap-8",
                        children: t.map((r, l) => a.jsxs("div", {
                            className: "group relative bg-white/40 dark:bg-[#232b36]/60 backdrop-blur-sm border border-gray-200 dark:border-gray-700 rounded-2xl p-8 hover:bg-white/60 dark:hover:bg-[#2a3441] hover:border-gray-300 dark:hover:border-gray-600 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 animate-fade-in-up",
                            style: {
                                animationDelay: `${l*200}ms`
                            },
                            children: [a.jsx("div", {
                                className: "absolute top-6 right-6 w-8 h-8 bg-[#CFF4FC]/30 dark:bg-[#0D98BA]/20 rounded-full flex items-center justify-center",
                                children: a.jsx(xm, {
                                    className: "w-4 h-4 text-[#0D98BA] dark:text-[#7DD3FC]"
                                })
                            }), a.jsx("div", {
                                className: "flex items-center gap-1 mb-4",
                                children: n(r.rating)
                            }), a.jsxs("p", {
                                className: "text-gray-700 dark:text-gray-300 leading-relaxed mb-6 italic",
                                children: ['"', r.quote, '"']
                            }), a.jsxs("div", {
                                className: "flex items-center gap-4",
                                children: [a.jsx("div", {
                                    className: "w-12 h-12 rounded-full flex items-center justify-center bg-gradient-to-br from-[#0D98BA] to-[#CFF4FC] text-white font-bold text-lg",
                                    children: r.name.split(" ").map(o => o[0]).join("")
                                }), a.jsxs("div", {
                                    children: [a.jsx("h4", {
                                        className: "font-bold text-gray-900 dark:text-white group-hover:text-[#0D98BA] dark:group-hover:text-[#7DD3FC] transition-colors duration-200",
                                        children: r.name
                                    }), a.jsx("p", {
                                        className: "text-sm text-gray-600 dark:text-gray-400",
                                        children: r.role
                                    }), a.jsx("p", {
                                        className: "text-sm text-[#0D98BA] dark:text-[#7DD3FC] font-medium",
                                        children: r.company
                                    })]
                                })]
                            })]
                        }, l))
                    })]
                })
            })]
        })
    },
    bm = () => {
        const e = [{
                icon: yi,
                title: "Reliable Water Delivery",
                description: "Scheduled deliveries to your doorstep with our fleet of modern, sanitized vehicles. Never run out of pure water again.",
                features: ["Same-day delivery available", "Flexible scheduling", "GPS tracking", "SMS notifications"]
            }, {
                icon: Vn,
                title: "Rigorous Purification",
                description: "Advanced 7-stage purification process including reverse osmosis, UV sterilization, and mineral enhancement for optimal taste.",
                features: ["7-stage filtration", "UV sterilization", "Mineral enhancement", "Regular quality testing"]
            }, {
                icon: va,
                title: "Transparent Pricing",
                description: "No hidden fees, no surprises. Clear, competitive pricing with flexible payment options and bulk discounts.",
                features: ["No hidden charges", "Bulk discounts", "Flexible payment", "Price matching"]
            }, {
                icon: fd,
                title: "24/7 Customer Support",
                description: "Round-the-clock support team ready to assist with orders, deliveries, and any water-related concerns.",
                features: ["24/7 availability", "WhatsApp support", "Emergency delivery", "Technical assistance"]
            }, {
                icon: en,
                title: "Custom Branded Bottles",
                description: "Personalized water bottles for events, businesses, and special occasions with your logo and design.",
                features: ["Custom labeling", "Various bottle sizes", "Quick turnaround", "Design assistance"]
            }, {
                icon: mi,
                title: "Quality Assurance",
                description: "KEBS certified facility with ISO 9001:2015 standards. Every batch tested for purity and safety.",
                features: ["KEBS certified", "ISO 9001:2015", "Lab testing", "Quality reports"]
            }],
            t = Il();
        return a.jsxs("div", {
            className: "min-h-screen bg-gradient-to-b from-[#F5FAFF] to-white dark:from-[#10151a] dark:to-[#181e25]",
            children: [a.jsx("section", {
                className: "pt-24 pb-12",
                children: a.jsxs("div", {
                    className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center",
                    children: [a.jsxs("h1", {
                        className: "text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6",
                        children: ["Our ", a.jsx("span", {
                            className: "text-[#0D98BA] dark:text-[#7DD3FC]",
                            children: "Services"
                        })]
                    }), a.jsx("p", {
                        className: "text-lg text-gray-700 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed",
                        children: "Comprehensive water supply solutions designed to meet the unique needs of homes, businesses, and special events across Nairobi."
                    })]
                })
            }), a.jsx("section", {
                className: "py-20",
                children: a.jsx("div", {
                    className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
                    children: a.jsxs("div", {
                        className: "grid grid-cols-1 lg:grid-cols-2 gap-12 items-center",
                        children: [a.jsxs("div", {
                            className: "relative",
                            children: [a.jsx("div", {
                                className: "aspect-square rounded-3xl overflow-hidden",
                                children: a.jsx("img", {
                                    src: "/images/service.jpg",
                                    alt: "Water delivery service",
                                    className: "w-full h-full object-cover"
                                })
                            }), a.jsx("div", {
                                className: "absolute -bottom-6 -right-6 w-24 h-24 bg-white/40 dark:bg-[#232b36]/60 backdrop-blur-sm border border-gray-200 dark:border-gray-700 rounded-2xl flex items-center justify-center",
                                children: a.jsx(yi, {
                                    className: "w-12 h-12 text-[#0D98BA] dark:text-[#7DD3FC]"
                                })
                            })]
                        }), a.jsxs("div", {
                            children: [a.jsx("h2", {
                                className: "text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-6",
                                children: "Premium Water Services"
                            }), a.jsx("p", {
                                className: "text-gray-700 dark:text-gray-300 leading-relaxed mb-6",
                                children: "At Plenish Water, we offer comprehensive water solutions tailored to your needs. From reliable home delivery to premium bottled water for your business, we ensure quality and convenience in every drop."
                            }), a.jsx("p", {
                                className: "text-gray-700 dark:text-gray-300 leading-relaxed mb-6",
                                children: "Our services are designed with your satisfaction in mind, backed by rigorous quality control and exceptional customer support available around the clock."
                            }), a.jsxs("div", {
                                className: "flex items-center gap-4",
                                children: [a.jsx("div", {
                                    className: "w-12 h-12 bg-gradient-to-br from-[#0D98BA] to-[#CFF4FC] rounded-xl flex items-center justify-center",
                                    children: a.jsx(vi, {
                                        className: "w-6 h-6 text-white"
                                    })
                                }), a.jsxs("div", {
                                    children: [a.jsx("div", {
                                        className: "font-semibold text-gray-900 dark:text-white",
                                        children: "Serving Nairobi"
                                    }), a.jsx("div", {
                                        className: "text-sm text-gray-600 dark:text-gray-400",
                                        children: "Homes, businesses, and events across the region"
                                    })]
                                })]
                            })]
                        })]
                    })
                })
            }), a.jsx("section", {
                className: "py-20 bg-gradient-to-b from-white to-[#F5FAFF] dark:from-[#10151a] dark:to-[#181e25]",
                children: a.jsxs("div", {
                    className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
                    children: [a.jsxs("div", {
                        className: "text-center mb-16",
                        children: [a.jsx("h2", {
                            className: "text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4",
                            children: "Our Service Offerings"
                        }), a.jsx("p", {
                            className: "text-gray-700 dark:text-gray-300 max-w-2xl mx-auto",
                            children: "Quality water solutions designed for your convenience and satisfaction"
                        })]
                    }), a.jsx("div", {
                        className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8",
                        children: e.map((n, r) => a.jsxs("div", {
                            className: "group bg-white/40 dark:bg-[#232b36]/60 backdrop-blur-sm border border-gray-200 dark:border-gray-700 rounded-2xl p-8 hover:bg-white/60 dark:hover:bg-[#2a3441] hover:border-gray-300 dark:hover:border-gray-600 hover:shadow-xl hover:-translate-y-1 transition-all duration-300",
                            children: [a.jsx("div", {
                                className: "w-16 h-16 bg-gradient-to-br from-[#0D98BA] to-[#CFF4FC] rounded-2xl flex items-center justify-center mx-auto mb-6",
                                children: a.jsx(n.icon, {
                                    className: "w-8 h-8 text-white"
                                })
                            }), a.jsx("h3", {
                                className: "text-xl font-bold text-gray-900 dark:text-white mb-4 group-hover:text-[#0D98BA] dark:group-hover:text-[#7DD3FC] transition-colors duration-200",
                                children: n.title
                            }), a.jsx("p", {
                                className: "text-gray-700 dark:text-gray-300 leading-relaxed mb-6",
                                children: n.description
                            }), a.jsx("ul", {
                                className: "space-y-2",
                                children: n.features.map((l, o) => a.jsxs("li", {
                                    className: "flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400",
                                    children: [a.jsx("div", {
                                        className: "w-1.5 h-1.5 bg-[#0D98BA] dark:bg-[#7DD3FC] rounded-full"
                                    }), l]
                                }, o))
                            })]
                        }, r))
                    })]
                })
            }), a.jsx("section", {
                className: "py-20",
                children: a.jsxs("div", {
                    className: "max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center",
                    children: [a.jsx("h2", {
                        className: "text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-6",
                        children: "Ready to Experience Premium Water Service?"
                    }), a.jsx("p", {
                        className: "text-lg text-gray-700 dark:text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed",
                        children: "Join hundreds of satisfied customers who trust Plenish Water for their daily hydration needs."
                    }), a.jsx("button", {
                        className: "bg-gradient-to-r from-[#0D98BA] to-[#0D98BA]/90 text-white font-semibold py-3 px-8 rounded-full hover:shadow-lg transition-all duration-300 hover:scale-105",
                        onClick: () => t("/contact"),
                        children: "Get Started Today"
                    })]
                })
            })]
        })
    },
    Pm = () => {
        const e = [{
                icon: gm,
                title: "Weddings & Events",
                description: "Make your special day even more memorable with custom-labeled water bottles featuring your names, date, and design.",
                image: "https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg?auto=compress&cs=tinysrgb&w=600",
                features: ["Custom labels", "Various sizes", "Elegant packaging", "Fast delivery"]
            }, {
                icon: pm,
                title: "Corporate Events",
                description: "Enhance your brand presence at conferences, meetings, and corporate gatherings with professionally branded bottles.",
                image: "https://images.pexels.com/photos/1181396/pexels-photo-1181396.jpeg?auto=compress&cs=tinysrgb&w=600",
                features: ["Logo placement", "Brand colors", "Professional design", "Bulk orders"]
            }, {
                icon: mm,
                title: "Gyms & Fitness Centers",
                description: "Keep your members hydrated with branded bottles that reinforce your fitness brand and commitment to health.",
                image: "https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=600",
                features: ["Motivational quotes", "Gym branding", "Member rewards", "Subscription plans"]
            }, {
                icon: hm,
                title: "Hotels & Restaurants",
                description: "Provide guests with premium branded water that reflects your establishment's quality and attention to detail.",
                image: "https://images.pexels.com/photos/1579253/pexels-photo-1579253.jpeg?auto=compress&cs=tinysrgb&w=600",
                features: ["Guest amenities", "Table service", "Room service", "Event catering"]
            }],
            t = [{
                size: "245ml",
                description: "Perfect for events and giveaways"
            }, {
                size: "500ml",
                description: "Standard size for daily hydration"
            }, {
                size: "1L",
                description: "Family size for extended use"
            }],
            n = Il();
        return a.jsxs("div", {
            className: "min-h-screen bg-gradient-to-b from-white to-[#F5FAFF] dark:from-[#10151a] dark:to-[#181e25]",
            children: [a.jsxs("section", {
                className: "pt-24 pb-12 relative overflow-hidden",
                children: [a.jsx("div", {
                    className: "absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2280%22%20height%3D%2280%22%20viewBox%3D%220%200%2080%2080%22%20xmlns%3D%22http://www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23CFF4FC%22%20fill-opacity%3D%220.1%22%3E%3Cpath%20d%3D%22M40%2040c0-11-9-20-20-20s-20%209-20%2020%209%2020%2020%2020%2020-9%2020-20zm20%200c0-11-9-20-20-20s-20%209-20%2020%209%2020%2020%2020%2020-9%2020-20z%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-30"
                }), a.jsxs("div", {
                    className: "relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center",
                    children: [a.jsxs("div", {
                        className: "inline-flex items-center px-4 py-2 rounded-full bg-white/30 dark:bg-[#232b36]/60 backdrop-blur-sm border border-gray-200 dark:border-white/10 text-[#0D98BA] dark:text-[#7DD3FC] font-medium text-sm mb-8",
                        children: [a.jsx(km, {
                            className: "w-4 h-4 mr-2"
                        }), "Custom Branded Solutions"]
                    }), a.jsxs("h1", {
                        className: "text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6",
                        children: ["Custom ", a.jsx("span", {
                            className: "text-[#0D98BA] dark:text-[#7DD3FC]",
                            children: "Branded"
                        }), " Water Bottles"]
                    }), a.jsx("p", {
                        className: "text-lg text-gray-700 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed mb-8",
                        children: "Transform ordinary hydration into extraordinary brand experiences. Our custom-labeled water bottles help you make lasting impressions at events, in offices, and beyond."
                    }), a.jsxs("div", {
                        className: "flex flex-col sm:flex-row gap-4 justify-center",
                        children: [a.jsx("button", {
                            className: "bg-[#0D98BA] dark:bg-[#0D98BA]/90 text-white px-8 py-4 rounded-full font-semibold hover:bg-[#0D98BA]/90 transition-all duration-300 hover:scale-105 border border-gray-200 dark:border-transparent",
                            onClick: () => n("/contact"),
                            children: "Start Customizing"
                        }), a.jsx("button", {
                            className: "bg-white/30 dark:bg-[#232b36]/60 backdrop-blur-sm border border-gray-200 dark:border-white/10 text-gray-900 dark:text-white px-8 py-4 rounded-full font-semibold hover:bg-white/40 dark:hover:bg-[#232b36]/80 transition-all duration-300",
                            onClick: () => n("/about"),
                            children: "View Samples"
                        })]
                    })]
                })]
            }), a.jsx("section", {
                className: "py-20",
                children: a.jsxs("div", {
                    className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
                    children: [a.jsxs("div", {
                        className: "text-center mb-16",
                        children: [a.jsx("h2", {
                            className: "text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4",
                            children: "Perfect for Every Occasion"
                        }), a.jsx("p", {
                            className: "text-gray-700 dark:text-gray-300 max-w-2xl mx-auto",
                            children: "From intimate gatherings to large corporate events, our branded water bottles add a professional touch to any occasion."
                        })]
                    }), a.jsx("div", {
                        className: "grid grid-cols-1 md:grid-cols-2 gap-8",
                        children: e.map((r, l) => a.jsxs("div", {
                            className: "group bg-white/40 dark:bg-[#232b36]/60 backdrop-blur-sm border border-gray-200 dark:border-gray-700 rounded-2xl overflow-hidden hover:bg-white/60 dark:hover:bg-[#2a3441] hover:border-gray-300 dark:hover:border-gray-600 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300",
                            children: [a.jsx("div", {
                                className: "aspect-video overflow-hidden",
                                children: a.jsx("img", {
                                    src: r.image,
                                    alt: r.title,
                                    className: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                })
                            }), a.jsxs("div", {
                                className: "p-8",
                                children: [a.jsxs("div", {
                                    className: "flex items-center gap-3 mb-4",
                                    children: [a.jsx("div", {
                                        className: "w-12 h-12 bg-gradient-to-br from-[#0D98BA] to-[#CFF4FC] rounded-xl flex items-center justify-center",
                                        children: a.jsx(r.icon, {
                                            className: "w-6 h-6 text-white"
                                        })
                                    }), a.jsx("h3", {
                                        className: "text-xl font-bold text-gray-900 dark:text-white group-hover:text-[#0D98BA] dark:group-hover:text-[#7DD3FC] transition-colors duration-200",
                                        children: r.title
                                    })]
                                }), a.jsx("p", {
                                    className: "text-gray-700 dark:text-gray-300 leading-relaxed mb-6",
                                    children: r.description
                                }), a.jsx("div", {
                                    className: "grid grid-cols-2 gap-2",
                                    children: r.features.map((o, i) => a.jsxs("div", {
                                        className: "flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400",
                                        children: [a.jsx("div", {
                                            className: "w-1.5 h-1.5 bg-[#0D98BA] dark:bg-[#7DD3FC] rounded-full"
                                        }), o]
                                    }, i))
                                })]
                            })]
                        }, l))
                    })]
                })
            }), a.jsx("section", {
                className: "py-20 bg-gradient-to-b from-[#F5FAFF] to-white dark:from-[#10151a] dark:to-[#181e25]",
                children: a.jsxs("div", {
                    className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
                    children: [a.jsxs("div", {
                        className: "text-center mb-16",
                        children: [a.jsx("h2", {
                            className: "text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4",
                            children: "Choose Your Perfect Size"
                        }), a.jsx("p", {
                            className: "text-gray-700 dark:text-gray-300 max-w-2xl mx-auto",
                            children: "Multiple bottle sizes available to suit different occasions and budgets. All prices include custom labeling and design consultation."
                        })]
                    }), a.jsx("div", {
                        className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6",
                        children: t.map((r, l) => a.jsxs("div", {
                            className: "bg-white/40 dark:bg-[#232b36]/60 backdrop-blur-sm border border-gray-200 dark:border-gray-700 rounded-2xl p-6 text-center hover:bg-white/60 dark:hover:bg-[#2a3441] hover:border-gray-300 dark:hover:border-gray-600 hover:shadow-xl hover:-translate-y-1 transition-all duration-300",
                            children: [a.jsx("div", {
                                className: "w-16 h-16 bg-gradient-to-br from-[#0D98BA] to-[#CFF4FC] rounded-2xl flex items-center justify-center mx-auto mb-4",
                                children: a.jsx(en, {
                                    className: "w-8 h-8 text-white"
                                })
                            }), a.jsx("h3", {
                                className: "text-2xl font-bold text-gray-900 dark:text-white mb-2",
                                children: r.size
                            }), a.jsx("p", {
                                className: "text-sm text-gray-600 dark:text-gray-400",
                                children: r.description
                            })]
                        }, l))
                    }), a.jsxs("div", {
                        className: "text-center mt-12",
                        children: [a.jsx("p", {
                            className: "text-sm text-gray-600 dark:text-gray-400 mb-6",
                            children: "*Minimum order: 100 bottles. Bulk discounts available for orders over 500 bottles."
                        }), a.jsx("button", {
                            className: "bg-[#0D98BA] dark:bg-[#0D98BA]/90 text-white px-8 py-4 rounded-full font-semibold hover:bg-[#0D98BA]/90 transition-all duration-300 hover:scale-105 border border-gray-200 dark:border-transparent",
                            onClick: () => n("/contact"),
                            children: "Request Custom Quote"
                        })]
                    })]
                })
            })]
        })
    },
    Dm = () => {
        const e = [{
                icon: vi,
                value: "500+",
                label: "Happy Clients"
            }, {
                icon: en,
                value: "1M+",
                label: "Liters Delivered"
            }, {
                icon: mi,
                value: "15+",
                label: "Years Experience"
            }, {
                icon: Vn,
                value: "99.9%",
                label: "Purity Rate"
            }],
            t = [{
                name: "KEBS Certified",
                description: "Kenya Bureau of Standards approved facility"
            }, {
                name: "WHO Compliant",
                description: "Meets World Health Organization guidelines"
            }, {
                name: "ISO 9001:2015",
                description: "International quality management standards"
            }, {
                name: "HACCP Approved",
                description: "Hazard Analysis Critical Control Points certified"
            }],
            n = Il();
        return a.jsxs("div", {
            className: "min-h-screen bg-gradient-to-b from-[#F5FAFF] to-white dark:from-[#10151a] dark:to-[#181e25]",
            children: [a.jsx("section", {
                className: "pt-24 pb-12",
                children: a.jsxs("div", {
                    className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center",
                    children: [a.jsxs("h1", {
                        className: "text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6",
                        children: ["About ", a.jsx("span", {
                            className: "text-[#0D98BA] dark:text-[#7DD3FC]",
                            children: "Plenish Water"
                        })]
                    }), a.jsx("p", {
                        className: "text-lg text-gray-700 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed",
                        children: "At Plenish Water, we believe in providing not just water, but a commitment to purity, sustainability, and exceptional hydration. Based in Nairobi, we're dedicated to offering convenient and eco-conscious water solutions for homes and businesses across the region."
                    })]
                })
            }), a.jsx("section", {
                className: "py-12",
                children: a.jsx("div", {
                    className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
                    children: a.jsx("div", {
                        className: "grid grid-cols-2 lg:grid-cols-4 gap-8",
                        children: e.map((r, l) => a.jsxs("div", {
                            className: "bg-white/40 dark:bg-[#232b36]/60 backdrop-blur-sm border border-gray-200 dark:border-gray-700 rounded-2xl p-6 text-center hover:bg-white/60 dark:hover:bg-[#2a3441] hover:border-gray-300 dark:hover:border-gray-600 hover:shadow-xl hover:-translate-y-1 transition-all duration-300",
                            children: [a.jsx("div", {
                                className: "w-16 h-16 bg-gradient-to-br from-[#0D98BA] to-[#CFF4FC] rounded-2xl flex items-center justify-center mx-auto mb-4",
                                children: a.jsx(r.icon, {
                                    className: "w-8 h-8 text-white"
                                })
                            }), a.jsx("div", {
                                className: "text-3xl font-bold text-[#0D98BA] dark:text-[#7DD3FC] mb-2",
                                children: r.value
                            }), a.jsx("div", {
                                className: "text-sm text-gray-600 dark:text-gray-400 font-medium",
                                children: r.label
                            })]
                        }, l))
                    })
                })
            }), a.jsx("section", {
                className: "py-20",
                children: a.jsx("div", {
                    className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
                    children: a.jsxs("div", {
                        className: "grid grid-cols-1 lg:grid-cols-2 gap-12 items-center",
                        children: [a.jsxs("div", {
                            children: [a.jsx("h2", {
                                className: "text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-6",
                                children: "Our Story"
                            }), a.jsx("p", {
                                className: "text-gray-700 dark:text-gray-300 leading-relaxed mb-6",
                                children: "Plenish Water was founded on a simple premise: to make high-quality, great-tasting water accessible while minimizing environmental impact. We saw a need for a reliable and sustainable alternative to single-use plastics, and thus, our water refill services were born."
                            }), a.jsx("p", {
                                className: "text-gray-700 dark:text-gray-300 leading-relaxed mb-6",
                                children: "Complementing this, we also understood the demand for premium, branded bottled water for events, businesses, and personal use, where quality and aesthetics matter."
                            }), a.jsxs("div", {
                                className: "flex items-center gap-4",
                                children: [a.jsx("div", {
                                    className: "w-12 h-12 bg-gradient-to-br from-[#0D98BA] to-[#CFF4FC] rounded-xl flex items-center justify-center",
                                    children: a.jsx(gi, {
                                        className: "w-6 h-6 text-white"
                                    })
                                }), a.jsxs("div", {
                                    children: [a.jsx("div", {
                                        className: "font-semibold text-gray-900 dark:text-white",
                                        children: "Headquartered in Nairobi"
                                    }), a.jsx("div", {
                                        className: "text-sm text-gray-600 dark:text-gray-400",
                                        children: "Serving homes and businesses across the region"
                                    })]
                                })]
                            })]
                        }), a.jsxs("div", {
                            className: "relative",
                            children: [a.jsx("div", {
                                className: "aspect-square rounded-3xl overflow-hidden",
                                children: a.jsx("img", {
                                    src: "/images/about.jpg",
                                    alt: "Water purification facility",
                                    className: "w-full h-full object-cover"
                                })
                            }), a.jsx("div", {
                                className: "absolute -bottom-6 -right-6 w-24 h-24 bg-white/40 dark:bg-[#232b36]/60 backdrop-blur-sm border border-gray-200 dark:border-gray-700 rounded-2xl flex items-center justify-center",
                                children: a.jsx(en, {
                                    className: "w-12 h-12 text-[#0D98BA] dark:text-[#7DD3FC]"
                                })
                            })]
                        })]
                    })
                })
            }), a.jsx("section", {
                className: "py-20 bg-gradient-to-b from-white to-[#F5FAFF] dark:from-[#10151a] dark:to-[#181e25]",
                children: a.jsxs("div", {
                    className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
                    children: [a.jsxs("div", {
                        className: "text-center mb-16",
                        children: [a.jsx("h2", {
                            className: "text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4",
                            children: "What We Do"
                        }), a.jsx("p", {
                            className: "text-gray-700 dark:text-gray-300 max-w-2xl mx-auto",
                            children: "Delivering innovative water solutions that combine quality, convenience, and sustainability."
                        })]
                    }), a.jsxs("div", {
                        className: "grid grid-cols-1 md:grid-cols-2 gap-8",
                        children: [a.jsxs("div", {
                            className: "bg-white/40 dark:bg-[#232b36]/60 backdrop-blur-sm border border-gray-200 dark:border-gray-700 rounded-2xl p-8 hover:bg-white/60 dark:hover:bg-[#2a3441] hover:border-gray-300 dark:hover:border-gray-600 hover:shadow-xl transition-all duration-300",
                            children: [a.jsx("div", {
                                className: "w-16 h-16 bg-gradient-to-br from-[#0D98BA] to-[#CFF4FC] rounded-2xl flex items-center justify-center mb-6",
                                children: a.jsx(en, {
                                    className: "w-8 h-8 text-white"
                                })
                            }), a.jsx("h3", {
                                className: "text-2xl font-bold text-gray-900 dark:text-white mb-4",
                                children: "Water Refill Services"
                            }), a.jsx("p", {
                                className: "text-gray-700 dark:text-gray-300 mb-4",
                                children: "Our core mission is to promote a refill culture. We provide convenient and hygienic water refill options for individuals and organizations. Whether you need a regular delivery for your home dispenser or a bulk supply for your office, we ensure you always have access to clean, refreshing water without the waste."
                            })]
                        }), a.jsxs("div", {
                            className: "bg-white/40 dark:bg-[#232b36]/60 backdrop-blur-sm border border-gray-200 dark:border-gray-700 rounded-2xl p-8 hover:bg-white/60 dark:hover:bg-[#2a3441] hover:border-gray-300 dark:hover:border-gray-600 hover:shadow-xl transition-all duration-300",
                            children: [a.jsx("div", {
                                className: "w-16 h-16 bg-gradient-to-br from-[#0D98BA] to-[#CFF4FC] rounded-2xl flex items-center justify-center mb-6",
                                children: a.jsx(mi, {
                                    className: "w-8 h-8 text-white"
                                })
                            }), a.jsx("h3", {
                                className: "text-2xl font-bold text-gray-900 dark:text-white mb-4",
                                children: "Premium Bottled Water Branding"
                            }), a.jsx("p", {
                                className: "text-gray-700 dark:text-gray-300 mb-4",
                                children: "Beyond refills, we specialize in premium bottled water branding. We offer high-quality, custom-labeled bottled water perfect for:"
                            }), a.jsxs("ul", {
                                className: "text-gray-700 dark:text-gray-300 list-disc pl-5 space-y-2",
                                children: [a.jsx("li", {
                                    children: "Corporate Events: Elevate your brand with sophisticated, branded water bottles"
                                }), a.jsx("li", {
                                    children: "Hotels & Restaurants: Provide a premium experience for your guests"
                                }), a.jsx("li", {
                                    children: "Promotional Giveaways: A refreshing and memorable way to showcase your brand"
                                }), a.jsx("li", {
                                    children: "Personalized Occasions: From weddings to parties, make your event unique"
                                })]
                            })]
                        })]
                    })]
                })
            }), a.jsx("section", {
                className: "py-20 bg-gradient-to-b from-white to-[#F5FAFF] dark:from-[#10151a] dark:to-[#181e25]",
                children: a.jsxs("div", {
                    className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
                    children: [a.jsxs("div", {
                        className: "text-center mb-16",
                        children: [a.jsx("h2", {
                            className: "text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4",
                            children: "Our Commitment"
                        }), a.jsx("p", {
                            className: "text-gray-700 dark:text-gray-300 max-w-2xl mx-auto",
                            children: "The principles that guide everything we do at Plenish Water"
                        })]
                    }), a.jsxs("div", {
                        className: "grid grid-cols-1 md:grid-cols-3 gap-6",
                        children: [a.jsxs("div", {
                            className: "bg-white/40 dark:bg-[#232b36]/60 backdrop-blur-sm border border-gray-200 dark:border-gray-700 rounded-2xl p-8 text-center hover:bg-white/60 dark:hover:bg-[#2a3441] hover:border-gray-300 dark:hover:border-gray-600 hover:shadow-xl hover:-translate-y-1 transition-all duration-300",
                            children: [a.jsx("div", {
                                className: "w-16 h-16 bg-gradient-to-br from-[#0D98BA] to-[#CFF4FC] rounded-2xl flex items-center justify-center mx-auto mb-6",
                                children: a.jsx(Vn, {
                                    className: "w-8 h-8 text-white"
                                })
                            }), a.jsx("h3", {
                                className: "text-xl font-bold text-gray-900 dark:text-white mb-4",
                                children: "Purity"
                            }), a.jsx("p", {
                                className: "text-gray-700 dark:text-gray-300",
                                children: "We source our water responsibly and ensure it undergoes rigorous filtration processes to meet the highest standards of quality and taste."
                            })]
                        }), a.jsxs("div", {
                            className: "bg-white/40 dark:bg-[#232b36]/60 backdrop-blur-sm border border-gray-200 dark:border-gray-700 rounded-2xl p-8 text-center hover:bg-white/60 dark:hover:bg-[#2a3441] hover:border-gray-300 dark:hover:border-gray-600 hover:shadow-xl hover:-translate-y-1 transition-all duration-300",
                            children: [a.jsx("div", {
                                className: "w-16 h-16 bg-gradient-to-br from-[#0D98BA] to-[#CFF4FC] rounded-2xl flex items-center justify-center mx-auto mb-6",
                                children: a.jsx(en, {
                                    className: "w-8 h-8 text-white"
                                })
                            }), a.jsx("h3", {
                                className: "text-xl font-bold text-gray-900 dark:text-white mb-4",
                                children: "Sustainability"
                            }), a.jsx("p", {
                                className: "text-gray-700 dark:text-gray-300",
                                children: "We are passionate about reducing plastic waste. Our refill services are at the heart of this commitment, and we constantly explore eco-friendly packaging options for our bottled water."
                            })]
                        }), a.jsxs("div", {
                            className: "bg-white/40 dark:bg-[#232b36]/60 backdrop-blur-sm border border-gray-200 dark:border-gray-700 rounded-2xl p-8 text-center hover:bg-white/60 dark:hover:bg-[#2a3441] hover:border-gray-300 dark:hover:border-gray-600 hover:shadow-xl hover:-translate-y-1 transition-all duration-300",
                            children: [a.jsx("div", {
                                className: "w-16 h-16 bg-gradient-to-br from-[#0D98BA] to-[#CFF4FC] rounded-2xl flex items-center justify-center mx-auto mb-6",
                                children: a.jsx(vi, {
                                    className: "w-8 h-8 text-white"
                                })
                            }), a.jsx("h3", {
                                className: "text-xl font-bold text-gray-900 dark:text-white mb-4",
                                children: "Customer Satisfaction"
                            }), a.jsx("p", {
                                className: "text-gray-700 dark:text-gray-300",
                                children: "Your hydration is our priority. We strive to provide exceptional service, timely deliveries, and flexible solutions tailored to your needs."
                            })]
                        })]
                    })]
                })
            }), a.jsx("section", {
                className: "py-20",
                children: a.jsxs("div", {
                    className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
                    children: [a.jsxs("div", {
                        className: "text-center mb-16",
                        children: [a.jsx("h2", {
                            className: "text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4",
                            children: "Certifications & Compliance"
                        }), a.jsx("p", {
                            className: "text-gray-700 dark:text-gray-300 max-w-2xl mx-auto",
                            children: "Our commitment to quality is backed by rigorous certifications and compliance with international water safety standards."
                        })]
                    }), a.jsx("div", {
                        className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6",
                        children: t.map((r, l) => a.jsxs("div", {
                            className: "bg-white/40 dark:bg-[#232b36]/60 backdrop-blur-sm border border-gray-200 dark:border-gray-700 rounded-2xl p-6 text-center hover:bg-white/60 dark:hover:bg-[#2a3441] hover:border-gray-300 dark:hover:border-gray-600 hover:shadow-xl hover:-translate-y-1 transition-all duration-300",
                            children: [a.jsx("div", {
                                className: "w-16 h-16 bg-gradient-to-br from-[#0D98BA] to-[#CFF4FC] rounded-2xl flex items-center justify-center mx-auto mb-4",
                                children: a.jsx(Vn, {
                                    className: "w-8 h-8 text-white"
                                })
                            }), a.jsx("h3", {
                                className: "font-bold text-gray-900 dark:text-white mb-2",
                                children: r.name
                            }), a.jsx("p", {
                                className: "text-sm text-gray-600 dark:text-gray-400",
                                children: r.description
                            })]
                        }, l))
                    })]
                })
            }), a.jsx("section", {
                className: "py-20 bg-gradient-to-b from-[#F5FAFF] to-white dark:from-[#10151a] dark:to-[#181e25]",
                children: a.jsxs("div", {
                    className: "max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center",
                    children: [a.jsx("h2", {
                        className: "text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-6",
                        children: "Join the Plenish Water Family"
                    }), a.jsx("p", {
                        className: "text-lg text-gray-700 dark:text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed",
                        children: "Choose Plenish Water for a refreshing difference. Experience the convenience of our refill services and the elegance of our branded bottled water, all while contributing to a more sustainable future."
                    }), a.jsx("button", {
                        className: "bg-gradient-to-r from-[#0D98BA] to-[#0D98BA]/90 text-white font-semibold py-3 px-8 rounded-full hover:shadow-lg transition-all duration-300 hover:scale-105",
                        onClick: () => n("/contact"),
                        children: "Get in touch with us today"
                    })]
                })
            })]
        })
    },
    Fm = () => {
        const [e, t] = y.useState({
            name: "",
            email: "",
            phone: "",
            service: "",
            message: ""
        }), n = i => {
            const {
                name: s,
                value: u
            } = i.target;
            t({ ...e,
                [s]: u
            })
        }, r = i => {
            i.preventDefault();
            const u = `https://wa.me/254726248537?text=${`Hello, my name is ${e.name}.%0AEmail: ${e.email}%0APhone: ${e.phone}%0AService: ${e.service}%0A${e.message}`}`;
            window.open(u, "_blank")
        }, l = [{
            icon: wo,
            title: "Phone",
            details: ["+254 726 248537", "+254 745 758216"],
            description: "Call us for immediate assistance"
        }, {
            icon: ym,
            title: "Email",
            details: ["info@plenishwater.co.ke", "orders@plenishwater.co.ke"],
            description: "Send us your inquiries anytime"
        }, {
            icon: gi,
            title: "Location",
            details: ["Westlands, Nairobi", "Kenya"],
            description: "Visit our main office"
        }, {
            icon: va,
            title: "Business Hours",
            details: ["Mon - Sat: 7AM - 8PM", "Sun: 8AM - 6PM"],
            description: "We're here when you need us"
        }], o = [{
            value: "Home Water Delivery",
            label: "Home Water Delivery"
        }, {
            value: "Business Water Supply",
            label: "Business Water Supply"
        }, {
            value: "Custom Branded Bottles",
            label: "Custom Branded Bottles"
        }, {
            value: "Event Water Supply",
            label: "Event Water Supply"
        }, {
            value: "Emergency Delivery",
            label: "Emergency Delivery"
        }, {
            value: "Other",
            label: "Other"
        }];
        return a.jsxs("div", {
            className: "min-h-screen bg-gradient-to-b from-[#F5FAFF] to-white dark:from-[#10151a] dark:to-[#181e25]",
            children: [a.jsx("section", {
                className: "pt-24 pb-12",
                children: a.jsxs("div", {
                    className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center",
                    children: [a.jsxs("h1", {
                        className: "text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6",
                        children: ["Contact ", a.jsx("span", {
                            className: "text-[#0D98BA] dark:text-[#7DD3FC]",
                            children: "Us"
                        })]
                    }), a.jsx("p", {
                        className: "text-lg text-gray-700 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed",
                        children: "Have questions or need assistance? Reach out to our team for prompt and professional service."
                    })]
                })
            }), a.jsx("section", {
                className: "py-12",
                children: a.jsx("div", {
                    className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
                    children: a.jsxs("div", {
                        className: "grid grid-cols-1 lg:grid-cols-2 gap-12 items-center",
                        children: [a.jsxs("div", {
                            className: "relative",
                            children: [a.jsx("div", {
                                className: "aspect-square rounded-3xl overflow-hidden max-w-md shadow-xl",
                                children: a.jsx("img", {
                                    src: "/images/contact.jpg",
                                    alt: "Contact Plenish Water",
                                    className: "w-full h-full object-cover"
                                })
                            }), a.jsx("div", {
                                className: "absolute -bottom-4 -right-4 w-20 h-20 bg-white/40 dark:bg-[#232b36]/60 backdrop-blur-sm border border-gray-200 dark:border-gray-700 rounded-2xl flex items-center justify-center shadow-lg",
                                children: a.jsx(Hn, {
                                    className: "w-10 h-10 text-[#0D98BA] dark:text-[#7DD3FC]"
                                })
                            })]
                        }), a.jsxs("div", {
                            children: [a.jsx("h2", {
                                className: "text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-6",
                                children: "We're Here to Help"
                            }), a.jsx("p", {
                                className: "text-gray-700 dark:text-gray-300 leading-relaxed mb-6",
                                children: "At Plenish Water, we pride ourselves on exceptional customer service. Whether you have questions about our products, need delivery assistance, or want to discuss custom solutions, our team is ready to assist you."
                            }), a.jsx("p", {
                                className: "text-gray-700 dark:text-gray-300 leading-relaxed mb-6",
                                children: "Our customer support team is available 7 days a week to ensure you have access to clean, safe drinking water whenever you need it."
                            }), a.jsxs("div", {
                                className: "flex items-center gap-4",
                                children: [a.jsx("div", {
                                    className: "w-12 h-12 bg-gradient-to-br from-[#0D98BA] to-[#CFF4FC] rounded-xl flex items-center justify-center",
                                    children: a.jsx(wo, {
                                        className: "w-6 h-6 text-white"
                                    })
                                }), a.jsxs("div", {
                                    children: [a.jsx("div", {
                                        className: "font-semibold text-gray-900 dark:text-white",
                                        children: "24/7 Support"
                                    }), a.jsx("div", {
                                        className: "text-sm text-gray-600 dark:text-gray-400",
                                        children: "Emergency delivery available anytime"
                                    })]
                                })]
                            })]
                        })]
                    })
                })
            }), a.jsx("section", {
                className: "py-20 bg-gradient-to-b from-white to-[#F5FAFF] dark:from-[#10151a] dark:to-[#181e25]",
                children: a.jsxs("div", {
                    className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
                    children: [a.jsxs("div", {
                        className: "text-center mb-16",
                        children: [a.jsx("h2", {
                            className: "text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4",
                            children: "Contact Information"
                        }), a.jsx("p", {
                            className: "text-gray-700 dark:text-gray-300 max-w-2xl mx-auto",
                            children: "Multiple ways to reach our dedicated team"
                        })]
                    }), a.jsx("div", {
                        className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8",
                        children: l.map((i, s) => a.jsxs("div", {
                            className: "group bg-white/40 dark:bg-[#232b36]/60 backdrop-blur-sm border border-gray-200 dark:border-gray-700 rounded-2xl p-8 hover:bg-white/60 dark:hover:bg-[#2a3441] hover:border-gray-300 dark:hover:border-gray-600 hover:shadow-xl hover:-translate-y-1 transition-all duration-300",
                            children: [a.jsx("div", {
                                className: "w-16 h-16 bg-gradient-to-br from-[#0D98BA] to-[#CFF4FC] rounded-2xl flex items-center justify-center mx-auto mb-6",
                                children: a.jsx(i.icon, {
                                    className: "w-8 h-8 text-white"
                                })
                            }), a.jsx("h3", {
                                className: "text-xl font-bold text-gray-900 dark:text-white mb-4 group-hover:text-[#0D98BA] dark:group-hover:text-[#7DD3FC] transition-colors duration-200",
                                children: i.title
                            }), a.jsx("ul", {
                                className: "space-y-2 mb-6",
                                children: i.details.map((u, c) => a.jsx("li", {
                                    className: "text-[#0D98BA] dark:text-[#7DD3FC] font-medium",
                                    children: u
                                }, c))
                            }), a.jsx("p", {
                                className: "text-sm text-gray-600 dark:text-gray-400",
                                children: i.description
                            })]
                        }, s))
                    })]
                })
            }), a.jsx("section", {
                className: "py-20",
                children: a.jsx("div", {
                    className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
                    children: a.jsxs("div", {
                        className: "grid grid-cols-1 lg:grid-cols-2 gap-12",
                        children: [a.jsxs("div", {
                            className: "bg-white/40 dark:bg-[#232b36]/60 backdrop-blur-sm border border-gray-200 dark:border-gray-700 rounded-3xl p-8",
                            children: [a.jsx("h2", {
                                className: "text-3xl font-bold text-gray-900 dark:text-white mb-6",
                                children: "Send Us a Message"
                            }), a.jsx("p", {
                                className: "text-gray-700 dark:text-gray-300 mb-8",
                                children: "Fill out the form below and we'll get back to you within 24 hours."
                            }), a.jsxs("form", {
                                onSubmit: r,
                                className: "space-y-6",
                                children: [a.jsxs("div", {
                                    className: "grid grid-cols-1 md:grid-cols-2 gap-6",
                                    children: [a.jsxs("div", {
                                        children: [a.jsx("label", {
                                            className: "block text-sm font-medium text-gray-900 dark:text-white mb-2",
                                            children: "Full Name *"
                                        }), a.jsx("input", {
                                            type: "text",
                                            name: "name",
                                            value: e.name,
                                            onChange: n,
                                            required: !0,
                                            className: "w-full px-4 py-3 bg-white/30 dark:bg-[#232b36]/60 backdrop-blur-sm border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0D98BA] focus:border-transparent transition-all duration-200",
                                            placeholder: "Enter your full name"
                                        })]
                                    }), a.jsxs("div", {
                                        children: [a.jsx("label", {
                                            className: "block text-sm font-medium text-gray-900 dark:text-white mb-2",
                                            children: "Email Address *"
                                        }), a.jsx("input", {
                                            type: "email",
                                            name: "email",
                                            value: e.email,
                                            onChange: n,
                                            required: !0,
                                            className: "w-full px-4 py-3 bg-white/30 dark:bg-[#232b36]/60 backdrop-blur-sm border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0D98BA] focus:border-transparent transition-all duration-200",
                                            placeholder: "Enter your email"
                                        })]
                                    })]
                                }), a.jsxs("div", {
                                    className: "grid grid-cols-1 md:grid-cols-2 gap-6",
                                    children: [a.jsxs("div", {
                                        children: [a.jsx("label", {
                                            className: "block text-sm font-medium text-gray-900 dark:text-white mb-2",
                                            children: "Phone Number"
                                        }), a.jsx("input", {
                                            type: "tel",
                                            name: "phone",
                                            value: e.phone,
                                            onChange: n,
                                            className: "w-full px-4 py-3 bg-white/30 dark:bg-[#232b36]/60 backdrop-blur-sm border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0D98BA] focus:border-transparent transition-all duration-200",
                                            placeholder: "+254 726 248537 or +254 745 758216"
                                        })]
                                    }), a.jsxs("div", {
                                        children: [a.jsx("label", {
                                            className: "block text-sm font-medium text-gray-900 dark:text-white mb-2",
                                            children: "Service Type"
                                        }), a.jsxs("select", {
                                            name: "service",
                                            value: e.service,
                                            onChange: n,
                                            className: "w-full px-4 py-3 bg-white/30 dark:bg-[#232b36]/60 backdrop-blur-sm border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0D98BA] focus:border-transparent transition-all duration-200",
                                            children: [a.jsx("option", {
                                                value: "",
                                                children: "Select a service"
                                            }), o.map((i, s) => a.jsx("option", {
                                                value: i.value,
                                                children: i.label
                                            }, s))]
                                        })]
                                    })]
                                }), a.jsxs("div", {
                                    children: [a.jsx("label", {
                                        className: "block text-sm font-medium text-gray-900 dark:text-white mb-2",
                                        children: "Message *"
                                    }), a.jsx("textarea", {
                                        name: "message",
                                        value: e.message,
                                        onChange: n,
                                        required: !0,
                                        rows: 5,
                                        className: "w-full px-4 py-3 bg-white/30 dark:bg-[#232b36]/60 backdrop-blur-sm border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0D98BA] focus:border-transparent transition-all duration-200 resize-none",
                                        placeholder: "Tell us about your water supply needs..."
                                    })]
                                }), a.jsxs("button", {
                                    type: "submit",
                                    className: "w-full bg-gradient-to-r from-[#0D98BA] to-[#0D98BA]/90 text-white font-semibold py-3 px-8 rounded-full hover:shadow-lg transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2",
                                    children: [a.jsx(wm, {
                                        className: "w-5 h-5"
                                    }), "Send Message"]
                                })]
                            })]
                        }), a.jsxs("div", {
                            className: "space-y-8",
                            children: [a.jsx("div", {
                                className: "bg-white/40 dark:bg-[#232b36]/60 backdrop-blur-sm border border-gray-200 dark:border-gray-700 rounded-3xl overflow-hidden h-80",
                                children: a.jsx("div", {
                                    className: "h-full flex items-center justify-center",
                                    children: a.jsxs("div", {
                                        className: "text-center",
                                        children: [a.jsx(gi, {
                                            className: "w-16 h-16 text-[#0D98BA] dark:text-[#7DD3FC] mx-auto mb-4"
                                        }), a.jsx("h3", {
                                            className: "text-xl font-bold text-gray-900 dark:text-white mb-2",
                                            children: "Our Location"
                                        }), a.jsxs("p", {
                                            className: "text-gray-700 dark:text-gray-300",
                                            children: ["Westlands, Nairobi", a.jsx("br", {}), "Kenya"]
                                        })]
                                    })
                                })
                            }), a.jsxs("div", {
                                className: "bg-white/40 dark:bg-[#232b36]/60 backdrop-blur-sm border border-gray-200 dark:border-gray-700 rounded-3xl p-8",
                                children: [a.jsx("h3", {
                                    className: "text-xl font-bold text-gray-900 dark:text-white mb-6",
                                    children: "Quick Contact Options"
                                }), a.jsxs("div", {
                                    className: "space-y-4",
                                    children: [a.jsxs("button", {
                                        className: "w-full bg-[#25D366] text-white px-6 py-4 rounded-xl font-semibold hover:bg-[#25D366]/90 transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2",
                                        onClick: () => window.open("https://wa.me/254726248537", "_blank"),
                                        children: [a.jsx(Hn, {
                                            className: "w-5 h-5"
                                        }), "WhatsApp Chat"]
                                    }), a.jsxs("button", {
                                        className: "w-full bg-white/30 dark:bg-[#232b36]/60 backdrop-blur-sm border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white px-6 py-4 rounded-xl font-semibold hover:bg-white/40 dark:hover:bg-[#2a3441] transition-all duration-300 flex items-center justify-center gap-2",
                                        onClick: () => window.open("tel:+254726248537"),
                                        children: [a.jsx(wo, {
                                            className: "w-5 h-5"
                                        }), "Call Now"]
                                    })]
                                }), a.jsx("div", {
                                    className: "mt-6 p-4 bg-[#0D98BA]/10 dark:bg-[#0D98BA]/20 rounded-xl",
                                    children: a.jsxs("p", {
                                        className: "text-sm text-gray-700 dark:text-gray-300 text-center",
                                        children: [a.jsx("strong", {
                                            children: "Emergency Delivery:"
                                        }), " Available 24/7 for urgent water supply needs"]
                                    })
                                })]
                            })]
                        })]
                    })
                })
            }), a.jsx("section", {
                className: "py-20 bg-gradient-to-b from-[#F5FAFF] to-white dark:from-[#10151a] dark:to-[#181e25]",
                children: a.jsxs("div", {
                    className: "max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center",
                    children: [a.jsx("h2", {
                        className: "text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-6",
                        children: "Frequently Asked Questions"
                    }), a.jsx("p", {
                        className: "text-lg text-gray-700 dark:text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed",
                        children: "Quick answers to common questions about our services"
                    }), a.jsx("div", {
                        className: "space-y-6",
                        children: [{
                            question: "What areas do you deliver to?",
                            answer: "We deliver throughout Nairobi and surrounding areas including Westlands, Karen, Kilimani, Lavington, and more. Contact us to confirm delivery to your specific location."
                        }, {
                            question: "How pure is your water?",
                            answer: "Our water undergoes a rigorous 7-stage purification process and maintains a 99.9% purity rate. We're KEBS certified and WHO compliant."
                        }, {
                            question: "What's the minimum order for branded bottles?",
                            answer: "The minimum order for custom branded bottles is 100 units. We offer bulk discounts for orders over 500 bottles."
                        }, {
                            question: "Do you offer emergency delivery?",
                            answer: "Yes, we provide 24/7 emergency delivery services for urgent water supply needs at a small additional fee."
                        }].map((i, s) => a.jsxs("div", {
                            className: "bg-white/40 dark:bg-[#232b36]/60 backdrop-blur-sm border border-gray-200 dark:border-gray-700 rounded-2xl p-8 hover:bg-white/60 dark:hover:bg-[#2a3441] hover:border-gray-300 dark:hover:border-gray-600 hover:shadow-xl hover:-translate-y-1 transition-all duration-300",
                            children: [a.jsx("h3", {
                                className: "text-xl font-bold text-gray-900 dark:text-white mb-4 group-hover:text-[#0D98BA] dark:group-hover:text-[#7DD3FC] transition-colors duration-200",
                                children: i.question
                            }), a.jsx("p", {
                                className: "text-gray-700 dark:text-gray-300",
                                children: i.answer
                            })]
                        }, s))
                    })]
                })
            })]
        })
    };

function _m() {
    const [e, t] = y.useState(() => typeof window < "u" ? localStorage.getItem("theme") === "dark" : !1);
    return y.useEffect(() => {
        e ? (document.documentElement.classList.add("dark"), localStorage.setItem("theme", "dark")) : (document.documentElement.classList.remove("dark"), localStorage.setItem("theme", "light"))
    }, [e]), a.jsx(em, {
        children: a.jsxs("div", {
            className: "min-h-screen font-inter bg-[#F5FAFF] dark:bg-[#10151a] transition-colors",
            children: [a.jsx(Sm, {
                darkMode: e,
                setDarkMode: t
            }), a.jsxs(_h, {
                children: [a.jsx($t, {
                    path: "/",
                    element: a.jsx(Em, {})
                }), a.jsx($t, {
                    path: "/services",
                    element: a.jsx(bm, {})
                }), a.jsx($t, {
                    path: "/branded-water",
                    element: a.jsx(Pm, {})
                }), a.jsx($t, {
                    path: "/about",
                    element: a.jsx(Dm, {})
                }), a.jsx($t, {
                    path: "/contact",
                    element: a.jsx(Fm, {})
                })]
            }), a.jsx(jm, {}), a.jsx("footer", {
                className: "bg-[#111111] dark:bg-[#181e25] text-white dark:text-white py-12 transition-colors",
                children: a.jsxs("div", {
                    className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
                    children: [a.jsxs("div", {
                        className: "grid grid-cols-1 md:grid-cols-4 gap-8",
                        children: [a.jsxs("div", {
                            className: "col-span-1 md:col-span-2",
                            children: [a.jsx("div", {
                                className: "flex items-center space-x-2 mb-4",
                                children: a.jsx("img", {
                                    src: "/images/logo.png",
                                    alt: "Plenish Water Logo",
                                    className: "w-10 h-10 object-contain"
                                })
                            }), a.jsx("p", {
                                className: "text-white/70 dark:text-white/80 mb-4 max-w-md",
                                children: "Premium water supply solutions for homes, businesses, and events. Trusted by 500+ clients across Nairobi for reliable, pure water delivery."
                            }), a.jsxs("div", {
                                className: "flex space-x-4",
                                children: [a.jsx("div", {
                                    className: "w-2 h-2 bg-[#0D98BA] rounded-full"
                                }), a.jsx("span", {
                                    className: "text-sm text-white/60 dark:text-white/70",
                                    children: "KEBS Certified • WHO Compliant • ISO 9001:2015"
                                })]
                            })]
                        }), a.jsxs("div", {
                            children: [a.jsx("h3", {
                                className: "font-semibold mb-4",
                                children: "Services"
                            }), a.jsxs("ul", {
                                className: "space-y-2 text-white/70 dark:text-white/80",
                                children: [a.jsx("li", {
                                    children: a.jsx("a", {
                                        href: "/services",
                                        className: "hover:text-[#0D98BA] transition-colors",
                                        children: "Home Delivery"
                                    })
                                }), a.jsx("li", {
                                    children: a.jsx("a", {
                                        href: "/services",
                                        className: "hover:text-[#0D98BA] transition-colors",
                                        children: "Business Supply"
                                    })
                                }), a.jsx("li", {
                                    children: a.jsx("a", {
                                        href: "/branded-water",
                                        className: "hover:text-[#0D98BA] transition-colors",
                                        children: "Branded Bottles"
                                    })
                                }), a.jsx("li", {
                                    children: a.jsx("a", {
                                        href: "/services",
                                        className: "hover:text-[#0D98BA] transition-colors",
                                        children: "Event Supply"
                                    })
                                })]
                            })]
                        }), a.jsxs("div", {
                            children: [a.jsx("h3", {
                                className: "font-semibold mb-4",
                                children: "Contact"
                            }), a.jsxs("ul", {
                                className: "space-y-2 text-white/70 dark:text-white/80",
                                children: [a.jsx("li", {
                                    children: "+254 726 248537"
                                }), a.jsx("li", {
                                    children: "+254 745 758216"
                                }), a.jsx("li", {
                                    children: "info@plenishwater.co.ke"
                                }), a.jsx("li", {
                                    children: "Westlands, Nairobi"
                                }), a.jsx("li", {
                                    children: "Mon - Sat: 7AM - 8PM"
                                })]
                            })]
                        })]
                    }), a.jsxs("div", {
                        className: "border-t border-white/10 dark:border-white/20 mt-8 pt-8 text-center text-white/60 dark:text-white/70",
                        children: [a.jsx("p", {
                            children: "© 2024 Plenish Water. All rights reserved. | Privacy Policy | Terms of Service"
                        }), a.jsxs("div", {
                            className: "mt-4 flex items-center justify-center gap-2",
                            children: [a.jsx("span", {
                                className: "text-sm",
                                children: "Developed and maintained by"
                            }), a.jsx("a", {
                                href: "https://astraronix.vercel.app/",
                                target: "_blank",
                                rel: "noopener noreferrer",
                                className: "hover:opacity-80 transition-opacity",
                                children: a.jsx("img", {
                                    src: "https://i.imgur.com/T7mH4Ly.png",
                                    alt: "Astraronix Solutions",
                                    className: "h-6 object-contain"
                                })
                            })]
                        })]
                    })]
                })
            })]
        })
    })
}
Yc(document.getElementById("root")).render(a.jsx(y.StrictMode, {
    children: a.jsx(_m, {})
}));